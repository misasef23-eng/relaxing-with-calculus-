// =========================================================================
// 11-input.js — Xử lý Chuột, Cảm ứng, Phím tắt PC (WASD + Chuột trái bắn / RTS) & Điều khiển Camera
// =========================================================================
'use strict';

// =========================================================================
// UNIFIED TOUCH & MOUSE INPUT
// =========================================================================
const input = { mode: 'none', startScreen: { x: 0, y: 0 }, lastScreen: { x: 0, y: 0 }, moved: false, drawUnit: null, pinchStartDist: 0, pinchStartZoom: 1, pinchLastCenter: { x: 0, y: 0 } };

function findUnitAt(wx, wy, rad = 26) {
    for (const u of state.squad) { if (u.alive && dist(wx, wy, u.x, u.y) <= rad) return u; }
    return null;
}

function appendSmoothWaypoint(u, wx, wy) {
    const last = u.waypoints.length > 0 ? u.waypoints[u.waypoints.length - 1] : { x: u.x, y: u.y };
    if (dist(last.x, last.y, wx, wy) >= 28) u.waypoints.push({ x: clamp(wx, 18, WORLD_W - 18), y: clamp(wy, 18, WORLD_H - 18) });
}

function handleQuickTap(wx, wy, append = false) {
    if (!state || state.gameOver) return;
    sfx.init();
    if (state.targetingSupport) { executeSupportStrike(state.targetingSupport, wx, wy); return; }
    const u = getSelectedUnit();
    if (state.targetingEmpGrenade && u && u.alive) { executeEmpGrenadeThrow(u, wx, wy); return; }
    if (state.targetingUgl && u && u.alive) { executeUglFire(u, wx, wy); return; }
    if (state.targetingFreeFire) { executeFreeFireOrder(wx, wy); return; }
    if (state.targetingMine && u && u.alive) { executePlantMine(u, wx, wy); return; }
    if (state.targetingTandem && u && u.alive) { executeTandemShot(u, wx, wy); return; }
    if (state.targetingLaw && u && u.alive) { executeLawShot(u, wx, wy); return; }
    if (state.targetingGrenade && u && u.alive) { executeGrenadeThrow(u, wx, wy); return; }
    if (state.targetingSkill && u && u.alive) { executeTargetedSkill(u, wx, wy); return; }
    const hitUnit = findUnitAt(wx, wy, 24);
    if (hitUnit) { selectUnit(hitUnit.id); return; }
    if (u && u.alive) {
        // Check if clicking directly on a revealed alive enemy OR active Camera -> toggle in firing priority queue!
        const zoomScale = 1 / Math.min(1, camera.zoom || 1);
        let hitTarget = null, bestHitD = Infinity;
        for (const e of state.enemies) {
            const hitR = Math.min(46, Math.max(24, (e.role === 'apc' ? 32 : 26) * zoomScale));
            if (e.alive && !e.moleDisguised && (!state.fogEnabled || isPointRevealed(e.x, e.y, e.intelTimer))) {
                const d = dist(wx, wy, e.x, e.y);
                if (d <= hitR && d < bestHitD) { bestHitD = d; hitTarget = e; }
            }
        }
        for (const c of state.cameras) {
            const hitR = Math.min(44, Math.max(24, 26 * zoomScale));
            if (c.active && (!state.fogEnabled || isPointRevealed(c.x, c.y))) {
                const d = dist(wx, wy, c.x, c.y);
                if (d <= hitR && d < bestHitD) { bestHitD = d; hitTarget = c; }
            }
        }
        for (const sh of (state.sharks || [])) {
            const hitR = Math.min(44, Math.max(24, 26 * zoomScale));
            if (sh.alive && (!state.fogEnabled || isPointRevealed(sh.x, sh.y))) {
                const d = dist(wx, wy, sh.x, sh.y);
                if (d <= hitR && d < bestHitD) { bestHitD = d; hitTarget = sh; }
            }
        }
        if (!hitTarget && !u.isVehicle) {
            for (const drop of (state.lootDrops || [])) {
                if (!drop.pickedWeapon && dist(wx, wy, drop.x, drop.y) <= 26) {
                    if (dist(u.x, u.y, drop.x, drop.y) <= 68) {
                        equipLootDrop(u, drop);
                    } else {
                        u.waypoints = findSmartPath(u, u.x, u.y, drop.x, drop.y);
                        showToast(`🏃 ${u.name} đang chạy tới nhặt ${drop.short} (đến gần bấm R hoặc click để đổi súng)!`, 'amber');
                    }
                    return;
                }
            }
        }
        if (hitTarget) {
            const idx = u.targetQueue.indexOf(hitTarget.id);
            if (idx >= 0) {
                u.targetQueue.splice(idx, 1);
                sfx.click();
                showToast(`✕ Đã bỏ mục tiêu khỏi hàng đợi bắn của ${u.name}.`, 'amber');
            } else {
                u.targetQueue.push(hitTarget.id);
                sfx.waypoint();
                const orderNum = u.targetQueue.length;
                const isCam = hitTarget.baseAngle !== undefined;
                addFloatingText(hitTarget.x, hitTarget.y - 26, isCam ? `📹 BẮN CAM #${orderNum}` : `🎯 ƯU TIÊN #${orderNum}`, isCam ? '#38bdf8' : '#f87171');
                showToast(u.stance === 'stealth'
                    ? `🎯 Đã xếp ${isCam ? 'Camera' : 'mục tiêu'} #${orderNum} cho ${u.name} (bật 🎯 Bắn [E] để khai hỏa).`
                    : `🎯 Đã xếp ${isCam ? 'Camera' : 'mục tiêu'} ưu tiên #${orderNum} cho ${u.name}!`, 'amber');
            }
            updateHUD();
            return;
        }
                        const group = getSelectedUnits();
        const gx = clamp(wx, 22, WORLD_W - 22), gy = clamp(wy, 22, WORLD_H - 22);
        // TB1: Click vehicle to board entire selected group, or drive / click target to shoot if inside!
        if (state.mission && state.mission.isTrainingRange && state.trainingVehicles) {
            const clickedVeh = state.trainingVehicles.find(v => dist(wx, wy, v.x, v.y) <= 46);
            const outsideGrp = group.filter(gu => !gu.inVehicleId && !gu.isVehicle);
            if (clickedVeh && outsideGrp.length > 0) {
                const nearList = outsideGrp.filter(gu => dist(gu.x, gu.y, clickedVeh.x, clickedVeh.y) <= 175);
                if (nearList.length > 0) {
                    boardUnitsIntoVehicle(nearList, clickedVeh);
                    return;
                } else {
                    outsideGrp.forEach(gu => { gu.waypoints = findSmartPath(gu, gu.x, gu.y, clickedVeh.x, clickedVeh.y); });
                    showToast(`🏃 ${outsideGrp.length} chiến sĩ đang chạy ra xe ${clickedVeh.name} — tới nơi nhấn [O] hoặc click xe để lên!`, 'amber');
                    sfx.waypoint(); updateHUD(); return;
                }
            }
            const av = getActivePlayerVehicle();
            if (av) {
                if (!append || av.waypoints.length === 0) av.waypoints = [{ x: gx, y: gy }];
                else av.waypoints.push({ x: gx, y: gy });
                sfx.waypoint(); updateHUD(); return;
            }
        }
        if (group.length > 1) {
            const cols = Math.ceil(Math.sqrt(group.length));
            const spacing = 30;
            group.forEach((gu, idx) => {
                gu.pendingDemoTask = null;
                const row = Math.floor(idx / cols), col = idx % cols;
                const ox = (col - (cols - 1) / 2) * spacing;
                const oy = (row - (Math.ceil(group.length / cols) - 1) / 2) * spacing;
                const tx = clamp(gx + ox, 22, WORLD_W - 22);
                const ty = clamp(gy + oy, 22, WORLD_H - 22);
                if (!append || gu.waypoints.length === 0) gu.waypoints = findSmartPath(gu, gu.x, gu.y, tx, ty);
                else {
                    const last = gu.waypoints[gu.waypoints.length - 1];
                    gu.waypoints.push(...findSmartPath(gu, last.x, last.y, tx, ty));
                }
            });
        } else {
            u.pendingDemoTask = null;
            if (!append || u.waypoints.length === 0) {
                u.waypoints = findSmartPath(u, u.x, u.y, gx, gy);
            } else {
                const last = u.waypoints[u.waypoints.length - 1];
                u.waypoints.push(...findSmartPath(u, last.x, last.y, gx, gy));
            }
        }
        sfx.waypoint(); updateHUD();
    }
}

canvas.addEventListener('mousedown', (e) => {
    if (!state || state.gameOver) return;
    hideUnitTooltip(); sfx.init();
    const w = screenToWorld(e.clientX, e.clientY); mouseWorld = w;
    input.startScreen = { x: e.clientX, y: e.clientY }; input.lastScreen = { x: e.clientX, y: e.clientY }; input.moved = false;
    if (e.button === 2) { input.mode = 'pan'; return; }
    if (e.button === 0) {
        if (state.targetingVehFire) {
            const av = getActivePlayerVehicle();
            if (av) { fireVehicleWeaponAt(av, w.x, w.y); }
            state.targetingVehFire = false; updateHUD(); input.mode = 'none'; return;
        }
        if (state.targetingTb1Battery) {
            fireTb1ArtilleryPitAt(state.targetingTb1Battery, w.x, w.y);
            state.targetingTb1Battery = null; updateHUD(); input.mode = 'none'; return;
        }
        if (state.mission && state.mission.isTrainingRange && !state.targetingSupport && !state.targetingGrenade && !state.targetingEmpGrenade && !state.targetingUgl && !state.targetingLaw && !state.targetingTandem && !state.targetingMine && !state.targetingSkill && !state.targetingFreeFire) {
            if (w.x >= 3520 && w.x <= 3840 && w.y >= 2305 && w.y <= 2535) {
                const cmdNpcs = (state.tb1GarrisonNpcs || []).filter(n => n.x >= 3525 && n.x <= 3835 && n.y >= 2370 && n.y <= 2530 && n.chat);
                const nearPav = state.squad.some(u => u.alive && dist(u.x, u.y, 3670, 2450) <= 230);
                if (cmdNpcs.length > 0 && nearPav) {
                    state.tb1CmdChatIdx = ((state.tb1CmdChatIdx || 0) + 1) % cmdNpcs.length;
                    sfx.click();
                    input.mode = 'none';
                    return;
                }
            }
            // Click any nearby Garrison NPC (lính canh, anh nuôi, kỹ thuật...) to strike up a 2-way banter chat!
            const clickedNpc = (state.tb1GarrisonNpcs || []).find(n => dist(w.x, w.y, n.x, n.y) <= 28 && !(n.x >= 3525 && n.x <= 3835 && n.y >= 2370 && n.y <= 2530));
            if (clickedNpc) {
                const nearSq = state.squad.find(u => u.alive && !u.inVehicleId && dist(u.x, u.y, clickedNpc.x, clickedNpc.y) <= 185);
                if (nearSq) {
                    triggerTb1NpcBanter(clickedNpc, nearSq);
                    input.mode = 'none';
                    return;
                } else {
                    showToast(`💬 Hãy đưa chiến sĩ lại gần ${clickedNpc.name} để tán gẫu nhé!`, 'emerald');
                }
            }
        }
        if (state.targetingSupport) { executeSupportStrike(state.targetingSupport, w.x, w.y); input.mode = 'none'; return; }
        if (state.targetingEmpGrenade) { executeEmpGrenadeThrow(getSelectedUnit(), w.x, w.y); input.mode = 'none'; return; }
    if (state.targetingUgl) { executeUglFire(getSelectedUnit(), w.x, w.y); input.mode = 'none'; return; }
    if (state.targetingFreeFire) { executeFreeFireOrder(w.x, w.y); input.mode = 'none'; return; }
            if (state.targetingMine) { executePlantMine(getSelectedUnit(), w.x, w.y); input.mode = 'none'; return; }
            if (state.targetingTandem) { executeTandemShot(getSelectedUnit(), w.x, w.y); input.mode = 'none'; return; }
            if (state.targetingLaw) { executeLawShot(getSelectedUnit(), w.x, w.y); input.mode = 'none'; return; }
    if (state.targetingGrenade) { executeGrenadeThrow(getSelectedUnit(), w.x, w.y); input.mode = 'none'; return; }
        if (state.targetingSkill) { executeTargetedSkill(getSelectedUnit(), w.x, w.y); input.mode = 'none'; return; }
        const hitUnit = findUnitAt(w.x, w.y, 26);
        if (controlMode === 'basic') {
            // Cmd/Ctrl + Drag on map = Mouse Box-Select (Shift is dedicated to Sprint so Shift+Click ALWAYS shoots cleanly!)
            if ((e.ctrlKey || e.metaKey) && !hitUnit) {
                input.mode = 'marquee';
                input.marqueeStart = { x: w.x, y: w.y };
                input.marqueeEnd = { x: w.x, y: w.y };
            } else if (hitUnit && (e.ctrlKey || e.metaKey) && hitUnit.id !== state.selectedId) {
                toggleWasdTeammateById(hitUnit.id);
                input.mode = 'none';
            } else if (hitUnit && !e.shiftKey && hitUnit.id !== state.selectedId) {
                selectUnit(hitUnit.id);
                applyWasdGroupUI();
                sfx.click();
                input.mode = 'none';
            } else {
                wasdMouseFire = true;
                input.mode = 'none';
                if (state.paused) { state.paused = false; updateHUD(); }
                // Instant responsive volley from ALL active WASD group members (or occupied vehicle)!
                const av = (typeof getActivePlayerVehicle === 'function') ? getActivePlayerVehicle() : null;
                if (av) {
                    av.turretAngle = Math.atan2(w.y - av.y, w.x - av.x);
                    if (av.cannonCd <= 0) { fireVehicleWeaponAt(av, w.x, w.y); wasdCrosshairBloom = 1.0; }
                } else {
                    fireWasdActiveGroupAt(w.x, w.y);
                }
            }
        } else if (hitUnit) {
            if (e.shiftKey) { toggleUnitInSelection(hitUnit.id); input.mode = 'none'; }
            else { selectUnit(hitUnit.id); input.mode = 'draw'; input.drawUnit = hitUnit; hitUnit.waypoints = []; }
        } else {
            input.mode = 'marquee';
            input.marqueeStart = { x: w.x, y: w.y };
            input.marqueeEnd = { x: w.x, y: w.y };
        }
    }
});

window.addEventListener('mousemove', (e) => {
    if (state && state.mission && state.mission.isTrainingRange && state.trainingVehicles && !tb1VehInfoPinned) {
        const mw = screenToWorld(e.clientX, e.clientY);
        const hov = state.trainingVehicles.find(v => dist(mw.x, mw.y, v.x, v.y) <= 44);
        if (hov) {
            if (tb1VehInfoActiveId !== hov.id) renderTb1VehicleInfoCard(hov.id, false);
        } else if (tb1VehInfoActiveId) {
            closeTb1VehicleInfoCard();
        }
        if (!tb1UavInfoPinned && typeof TB1_EXHIBITS !== 'undefined') {
            const exHov = TB1_EXHIBITS.find(ex => mw.x >= ex.box.x && mw.x <= ex.box.x + ex.box.w && mw.y >= ex.box.y && mw.y <= ex.box.y + ex.box.h);
            if (exHov) {
                if (tb1UavInfoActiveId !== exHov.id) renderTb1UavInfoCard(exHov.id, false);
            } else if (tb1UavInfoActiveId) {
                closeTb1UavInfoCard();
            }
        }
    }
    if (!state) return;
    const w = screenToWorld(e.clientX, e.clientY); mouseWorld = w;
    if (input.mode === 'none') return;
    const dx = e.clientX - input.lastScreen.x, dy = e.clientY - input.lastScreen.y;
    if (dist(e.clientX, e.clientY, input.startScreen.x, input.startScreen.y) > 8) input.moved = true;
    if (input.mode === 'draw' && input.drawUnit && input.moved) appendSmoothWaypoint(input.drawUnit, w.x, w.y);
    else if (input.mode === 'marquee') { input.marqueeEnd = { x: w.x, y: w.y }; }
    else if (input.mode === 'pan' && input.moved) { camera.x -= dx / camera.zoom; camera.y -= dy / camera.zoom; clampCamera(); }
    input.lastScreen = { x: e.clientX, y: e.clientY };
});

window.addEventListener('mouseup', (e) => {
    if (e.button === 0) wasdMouseFire = false;
    if (!state || input.mode === 'none') return;
    const w = screenToWorld(e.clientX, e.clientY);
    if (!input.moved) {
        if (e.button === 2) {
            if (state.targetingSkill || state.targetingSupport || state.targetingGrenade || state.targetingLaw) { state.targetingSkill = false; state.targetingSupport = null; state.targetingGrenade = false; state.targetingLaw = false; sfx.click(); updateHUD(); }
            else { const u = getSelectedUnit(); if (u && u.waypoints.length > 0) { u.waypoints.pop(); sfx.click(); } }
        } else if (e.button === 0 && controlMode !== 'basic' && (input.mode === 'pan' || input.mode === 'marquee')) handleQuickTap(w.x, w.y, e.shiftKey);
    } else if (input.mode === 'marquee' && input.marqueeStart && input.marqueeEnd) {
        const minX = Math.min(input.marqueeStart.x, input.marqueeEnd.x);
        const maxX = Math.max(input.marqueeStart.x, input.marqueeEnd.x);
        const minY = Math.min(input.marqueeStart.y, input.marqueeEnd.y);
        const maxY = Math.max(input.marqueeStart.y, input.marqueeEnd.y);
        const picked = state.squad.filter(u => u.alive && u.x >= minX && u.x <= maxX && u.y >= minY && u.y <= maxY);
        if (picked.length > 0) {
            state.selectedIds = picked.map(u => u.id);
            state.selectedId = picked[0].id;
            state.targetingSkill = false; state.targetingGrenade = false; state.targetingLaw = false; state.targetingTandem = false; state.targetingMine = false; state.targetingEmpGrenade = false; state.targetingUgl = false; state.targetingFreeFire = false; state.targetingSupport = null;
            sfx.click();
            if (picked.length > 1) showToast(`👥 Đã gom nhóm ${picked.length} đặc nhiệm — Click bản đồ để di chuyển cùng hướng!`, 'emerald');
            updateHUD();
        }
    } else if (input.mode === 'draw') sfx.waypoint();
    input.mode = 'none'; input.drawUnit = null;
});

canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (!state) return;
    // 1. Trackpad pinch-to-zoom (browsers set e.ctrlKey = true)
    if (e.ctrlKey) {
        const factor = Math.exp(-e.deltaY * 0.01);
        zoomAt(e.clientX, e.clientY, factor);
        return;
    }
    // 2. Physical mouse wheel vs Trackpad 2-finger pan heuristic (Figma/Maps style)
    const isDiscreteMouse = (e.deltaMode !== 0) || (e.deltaX === 0 && (Math.abs(e.deltaY) >= 48 || (typeof e.wheelDeltaY === 'number' && e.wheelDeltaY !== 0 && e.wheelDeltaY % 120 === 0)));
    if (isDiscreteMouse) {
        zoomAt(e.clientX, e.clientY, e.deltaY < 0 ? 1.12 : 0.89);
    } else {
        // Trackpad 2-finger swipe -> smooth Pan
        camera.x += e.deltaX / camera.zoom;
        camera.y += e.deltaY / camera.zoom;
        clampCamera();
    }
}, { passive: false });

// Safari macOS native trackpad pinch gesture fallback
let gestureBaseZoom = 1;
canvas.addEventListener('gesturestart', (e) => { e.preventDefault(); gestureBaseZoom = camera.zoom; }, { passive: false });
canvas.addEventListener('gesturechange', (e) => {
    e.preventDefault();
    const target = clamp(gestureBaseZoom * e.scale, camera.minZoom, camera.maxZoom);
    zoomAt(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, target / camera.zoom);
}, { passive: false });
canvas.addEventListener('gestureend', (e) => { e.preventDefault(); }, { passive: false });
canvas.addEventListener('contextmenu', (e) => e.preventDefault());

canvas.addEventListener('touchstart', (e) => {
    if (!state || state.gameOver) return;
    e.preventDefault(); hideUnitTooltip(); sfx.init();
    if (input.longPressTimer) { clearTimeout(input.longPressTimer); input.longPressTimer = null; }
    if (e.touches.length === 2) {
        const t1 = e.touches[0], t2 = e.touches[1];
        input.mode = 'pinch'; input.pinchStartDist = dist(t1.clientX, t1.clientY, t2.clientX, t2.clientY);
        input.pinchStartZoom = camera.zoom; input.pinchLastCenter = { x: (t1.clientX + t2.clientX) / 2, y: (t1.clientY + t2.clientY) / 2 }; return;
    }
    if (e.touches.length === 1) {
        const t = e.touches[0], w = screenToWorld(t.clientX, t.clientY); mouseWorld = w;
        input.startScreen = { x: t.clientX, y: t.clientY }; input.lastScreen = { x: t.clientX, y: t.clientY }; input.moved = false;
        if (state.targetingVehFire) {
            const av = getActivePlayerVehicle();
            if (av) { fireVehicleWeaponAt(av, w.x, w.y); }
            state.targetingVehFire = false; updateHUD(); input.mode = 'none'; return;
        }
        if (state.targetingTb1Battery) {
            fireTb1ArtilleryPitAt(state.targetingTb1Battery, w.x, w.y);
            state.targetingTb1Battery = null; updateHUD(); input.mode = 'none'; return;
        }
        if (state.mission && state.mission.isTrainingRange && !state.targetingSupport && !state.targetingGrenade && !state.targetingEmpGrenade && !state.targetingUgl && !state.targetingLaw && !state.targetingTandem && !state.targetingMine && !state.targetingSkill && !state.targetingFreeFire) {
            if (w.x >= 3520 && w.x <= 3840 && w.y >= 2305 && w.y <= 2535) {
                const cmdNpcs = (state.tb1GarrisonNpcs || []).filter(n => n.x >= 3525 && n.x <= 3835 && n.y >= 2370 && n.y <= 2530 && n.chat);
                const nearPav = state.squad.some(u => u.alive && dist(u.x, u.y, 3670, 2450) <= 230);
                if (cmdNpcs.length > 0 && nearPav) {
                    state.tb1CmdChatIdx = ((state.tb1CmdChatIdx || 0) + 1) % cmdNpcs.length;
                    sfx.click();
                    input.mode = 'none';
                    return;
                }
            }
            // Click any nearby Garrison NPC (lính canh, anh nuôi, kỹ thuật...) to strike up a 2-way banter chat!
            const clickedNpc = (state.tb1GarrisonNpcs || []).find(n => dist(w.x, w.y, n.x, n.y) <= 28 && !(n.x >= 3525 && n.x <= 3835 && n.y >= 2370 && n.y <= 2530));
            if (clickedNpc) {
                const nearSq = state.squad.find(u => u.alive && !u.inVehicleId && dist(u.x, u.y, clickedNpc.x, clickedNpc.y) <= 185);
                if (nearSq) {
                    triggerTb1NpcBanter(clickedNpc, nearSq);
                    input.mode = 'none';
                    return;
                } else {
                    showToast(`💬 Hãy đưa chiến sĩ lại gần ${clickedNpc.name} để tán gẫu nhé!`, 'emerald');
                }
            }
        }
        if (state.targetingSupport) { executeSupportStrike(state.targetingSupport, w.x, w.y); input.mode = 'none'; return; }
        if (state.targetingEmpGrenade) { executeEmpGrenadeThrow(getSelectedUnit(), w.x, w.y); input.mode = 'none'; return; }
    if (state.targetingUgl) { executeUglFire(getSelectedUnit(), w.x, w.y); input.mode = 'none'; return; }
    if (state.targetingFreeFire) { executeFreeFireOrder(w.x, w.y); input.mode = 'none'; return; }
            if (state.targetingMine) { executePlantMine(getSelectedUnit(), w.x, w.y); input.mode = 'none'; return; }
            if (state.targetingTandem) { executeTandemShot(getSelectedUnit(), w.x, w.y); input.mode = 'none'; return; }
            if (state.targetingLaw) { executeLawShot(getSelectedUnit(), w.x, w.y); input.mode = 'none'; return; }
    if (state.targetingGrenade) { executeGrenadeThrow(getSelectedUnit(), w.x, w.y); input.mode = 'none'; return; }
        if (state.targetingSkill) { executeTargetedSkill(getSelectedUnit(), w.x, w.y); input.mode = 'none'; return; }
        const hitUnit = findUnitAt(w.x, w.y, 32 / Math.max(0.7, camera.zoom));
        if (hitUnit) { selectUnit(hitUnit.id); input.mode = 'draw'; input.drawUnit = hitUnit; hitUnit.waypoints = []; }
        else {
            input.mode = 'pan';
            // Long-press (320ms) on empty ground activates Touch Marquee Box Selection!
            input.longPressTimer = setTimeout(() => {
                if (input.mode === 'pan' && !input.moved) {
                    const sw = screenToWorld(input.startScreen.x, input.startScreen.y);
                    input.mode = 'marquee';
                    input.moved = true;
                    input.marqueeStart = { x: sw.x, y: sw.y };
                    input.marqueeEnd = { x: sw.x, y: sw.y };
                    if (navigator.vibrate) try { navigator.vibrate(18); } catch (_) {}
                    sfx.click();
                    addFloatingText(sw.x, sw.y - 16, '👥 KÉO KHUNG CHỌN NHÓM', '#34d399');
                }
            }, 320);
        }
    }
}, { passive: false });

canvas.addEventListener('touchmove', (e) => {
    if (!state) return; e.preventDefault();
    if (e.touches.length === 2 && input.mode === 'pinch') {
        const t1 = e.touches[0], t2 = e.touches[1], curDist = dist(t1.clientX, t1.clientY, t2.clientX, t2.clientY);
        const center = { x: (t1.clientX + t2.clientX) / 2, y: (t1.clientY + t2.clientY) / 2 };
        if (input.pinchStartDist > 10) zoomAt(center.x, center.y, clamp(input.pinchStartZoom * (curDist / input.pinchStartDist), camera.minZoom, camera.maxZoom) / camera.zoom);
        camera.x -= (center.x - input.pinchLastCenter.x) / camera.zoom; camera.y -= (center.y - input.pinchLastCenter.y) / camera.zoom; clampCamera();
        input.pinchLastCenter = center; return;
    }
    if (e.touches.length === 1 && (input.mode === 'draw' || input.mode === 'pan' || input.mode === 'marquee')) {
        const t = e.touches[0], w = screenToWorld(t.clientX, t.clientY); mouseWorld = w;
        const dx = t.clientX - input.lastScreen.x, dy = t.clientY - input.lastScreen.y;
        if (dist(t.clientX, t.clientY, input.startScreen.x, input.startScreen.y) > 10) {
            input.moved = true;
            if (input.longPressTimer) { clearTimeout(input.longPressTimer); input.longPressTimer = null; }
        }
        if (input.mode === 'draw' && input.drawUnit && input.moved) appendSmoothWaypoint(input.drawUnit, w.x, w.y);
        else if (input.mode === 'marquee') { input.marqueeEnd = { x: w.x, y: w.y }; }
        else if (input.mode === 'pan' && input.moved) { camera.x -= dx / camera.zoom; camera.y -= dy / camera.zoom; clampCamera(); }
        input.lastScreen = { x: t.clientX, y: t.clientY };
    }
}, { passive: false });

canvas.addEventListener('touchend', (e) => {
    if (!state) return;
    if (input.longPressTimer) { clearTimeout(input.longPressTimer); input.longPressTimer = null; }
    if (e.touches.length === 0) {
        if (input.mode === 'marquee' && input.marqueeStart && input.marqueeEnd) {
            const minX = Math.min(input.marqueeStart.x, input.marqueeEnd.x);
            const maxX = Math.max(input.marqueeStart.x, input.marqueeEnd.x);
            const minY = Math.min(input.marqueeStart.y, input.marqueeEnd.y);
            const maxY = Math.max(input.marqueeStart.y, input.marqueeEnd.y);
            const picked = state.squad.filter(u => u.alive && u.x >= minX && u.x <= maxX && u.y >= minY && u.y <= maxY);
            if (picked.length > 0) {
                state.selectedIds = picked.map(u => u.id);
                state.selectedId = picked[0].id;
                state.targetingSkill = false; state.targetingGrenade = false; state.targetingLaw = false; state.targetingTandem = false; state.targetingMine = false; state.targetingEmpGrenade = false; state.targetingUgl = false; state.targetingFreeFire = false; state.targetingSupport = null;
                sfx.click();
                if (picked.length > 1) showToast(`👥 Đã gom nhóm ${picked.length} đặc nhiệm — Chạm bản đồ để di chuyển cùng hướng!`, 'emerald');
                updateHUD();
            }
        } else if (!input.moved && input.mode === 'pan') handleQuickTap(screenToWorld(input.startScreen.x, input.startScreen.y).x, screenToWorld(input.startScreen.x, input.startScreen.y).y);
        else if (input.mode === 'draw' && input.moved) sfx.waypoint();
        input.mode = 'none'; input.drawUnit = null;
    }
}, { passive: false });

miniCanvas.addEventListener('pointerdown', (e) => {
    if (!state) return;
    const rect = miniCanvas.getBoundingClientRect();
    camera.x = ((e.clientX - rect.left) / rect.width) * WORLD_W;
    camera.y = ((e.clientY - rect.top) / rect.height) * WORLD_H; clampCamera();
});

window.addEventListener('keydown', (e) => {
    if (!state || !document.getElementById('modal-dossier').classList.contains('hidden') || !document.getElementById('modal-deploy').classList.contains('hidden') || !document.getElementById('modal-armory').classList.contains('hidden')) return;
    if (e.key === 'Shift') { wasdKeys.shift = true; return; }
    if (e.key === 'Tab' && controlMode === 'basic') { e.preventDefault(); sfx.click(); cycleWasdFollowMode(); return; }
    if (e.key.toLowerCase() === 'm' && controlMode === 'basic') { cycleWasdFormation(); return; }
    if (e.code === 'Space') { e.preventDefault(); togglePause(); }
    else if (/^Digit[0-9]$/.test(e.code)) {
        const digitKey = e.code.slice(5);
        if (e.metaKey || e.ctrlKey || e.shiftKey) {
            e.preventDefault();
            const tu = state.squad.find(s => s.key === digitKey && s.alive);
            if (tu) {
                if (controlMode === 'basic') toggleWasdTeammateById(tu.id);
                else toggleUnitInSelection(tu.id);
            }
        } else {
            selectUnitByKey(digitKey);
            if (controlMode === 'basic') {
                applyWasdGroupUI();
                const pop = document.getElementById('wasd-group-popover');
                if (pop && !pop.classList.contains('hidden')) renderWasdGroupPopover();
            }
        }
    }
    else if (e.key.toLowerCase() === 'q') toggleFreeFireTargeting();
    else if (e.key.toLowerCase() === 'e') {
        const u = getSelectedUnit();
        if (u && u.alive) setSelectedStance(u.stance === 'fire' ? 'stealth' : 'fire');
    }
    else if (e.key.toLowerCase() === 'f') activateSelectedSkill();
    else if (e.key.toLowerCase() === 'g') toggleGrenadeTargeting();
    else if (e.key === '+' || e.key === '=') useFirstAidKit();
    else if (e.key.toLowerCase() === 'l') toggleLawTargeting();
    else if (e.key.toLowerCase() === 'j') toggleTandemTargeting();
    else if (e.key.toLowerCase() === 'y') toggleEmpGrenadeTargeting();
    else if (e.key.toLowerCase() === 'u') toggleUglTargeting();
    else if (e.key.toLowerCase() === 'k') toggleFreeFireTargeting();
    else if (controlMode === 'basic' && ['w', 'a', 's', 'd'].includes(e.key.toLowerCase()) && !e.ctrlKey && !e.metaKey) {
        const k = e.key.toLowerCase();
        wasdKeys[k] = true;
        // Also steer occupied TB1 armored vehicle seamlessly with WASD!
        if (typeof getActivePlayerVehicle === 'function' && getActivePlayerVehicle()) {
            if (k === 'w') driveKeys.up = true;
            if (k === 's') driveKeys.down = true;
            if (k === 'a') driveKeys.left = true;
            if (k === 'd') driveKeys.right = true;
        }
        if (state.paused) { state.paused = false; updateHUD(); }
    }
    else if (e.key.toLowerCase() === 'a' && (controlMode !== 'basic' || e.ctrlKey || e.metaKey)) {
        if (e.ctrlKey || e.metaKey) e.preventDefault();
        selectAllUnits();
    }
    else if (e.key.toLowerCase() === 'n') toggleNvg();
    else if (e.key.toLowerCase() === 'b') {
        const u = getSelectedUnit();
        if (u) attemptWallBoostOrRoofBreach(u);
    }
    else if (e.key.toLowerCase() === 't') {
        const u = getSelectedUnit();
        if (u && u.alive && !u.isVehicle) {
            if (!switchUnitWeapon(u)) showToast('🔫 Đang mang 1 khẩu súng cá nhân — nhặt thêm súng khác từ địch để cầm 2 khẩu!', 'amber');
        }
    }
    else if (e.key.toLowerCase() === 'r') {
        const u = getSelectedUnit();
        if (u && u.alive && !u.isVehicle) {
            const drop = (state.lootDrops || []).find(d => !d.pickedWeapon && dist(u.x, u.y, d.x, d.y) <= 68);
            if (drop) equipLootDrop(u, drop);
            else showToast('📦 Hãy di chuyển sát xác địch để nhặt súng (R)!', 'amber');
        }
    }
    else if (e.key.toLowerCase() === 'c') clearSelectedPath();
    else if (e.key.toLowerCase() === 'h') { bottomCollapsed = !bottomCollapsed; applyHudCollapse(); sfx.click(); }
    else if (e.key.toLowerCase() === 'z') toggleSupportTargeting('uav');
    else if (e.key.toLowerCase() === 'x') toggleSupportTargeting('artillery');
    else if (e.key.toLowerCase() === 'v') toggleSupportTargeting('cas');
    else if (e.key.toLowerCase() === 'p') toggleSupportTargeting('s125');
    else if (e.key.toLowerCase() === 'o') toggleBoardNearestVehicle();
    else if (e.key.toLowerCase() === 'i') { if (isNearTb1Memorial()) openTb1Memorial(); }
    else if (e.key === 'ArrowUp') { driveKeys.up = true; if (state && state.mission && state.mission.isTrainingRange) e.preventDefault(); }
    else if (e.key === 'ArrowDown') { driveKeys.down = true; if (state && state.mission && state.mission.isTrainingRange) e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { driveKeys.left = true; if (state && state.mission && state.mission.isTrainingRange) e.preventDefault(); }
    else if (e.key === 'ArrowRight') { driveKeys.right = true; if (state && state.mission && state.mission.isTrainingRange) e.preventDefault(); }
    else if (e.key === 'Escape') { state.targetingSkill = false; state.targetingGrenade = false; state.targetingLaw = false; state.targetingTandem = false; state.targetingMine = false; state.targetingEmpGrenade = false; state.targetingUgl = false; state.targetingFreeFire = false; state.targetingSupport = null; updateHUD(); }
});

