// =========================================================================
// 05-state-and-loader.js — Trạng thái game (state), Camera, Viewport Culling, Eco Mode, WASD/Đội hình & loadMission()
// =========================================================================
'use strict';

// --- RUNTIME GAME STATE ---
let state = null;
let currentMissionIdx = 0;
let pendingMissionIdx = 1;
let selectedDeployIds = ['leader', 'sniper', 'demo', 'comms', 'medic', 'scout'];
let deployFogOverride = false;
let deployNightOverride = false;
let mouseWorld = { x: WORLD_W / 2, y: WORLD_H / 2 };
let lastFrameTime = 0;
let weatherParticles = [];
let objCollapsed = true;
let mapCollapsed = false;
let bottomCollapsed = false;
let instCollapsed = false;
let tooltipUnitId = null;
let tooltipPinned = false;
let longPressTimer = null;

// --- VIEWPORT COORDINATE CONVERSIONS ---
function getViewSize() {
    const wrap = document.getElementById('game-wrapper');
    const w = (wrap && wrap.clientWidth) ? wrap.clientWidth : window.innerWidth;
    const h = (wrap && wrap.clientHeight) ? wrap.clientHeight : window.innerHeight;
    return { w, h };
}

const IS_TOUCH_MOBILE = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || '')
    || (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
let ecoMode = (typeof profile !== 'undefined' && typeof profile.ecoMode === 'boolean') ? profile.ecoMode : IS_TOUCH_MOBILE;

function applyEcoModeUI() {
    document.body.classList.toggle('eco-mode', !!ecoMode);
    const btn = document.getElementById('btn-eco-mode');
    if (btn) {
        btn.classList.toggle('active-emerald', !!ecoMode);
        btn.classList.toggle('active-amber', !ecoMode);
        btn.textContent = ecoMode ? '36 FPS' : '60 FPS';
        btn.title = ecoMode
            ? 'Đang ở 36 FPS (Tiết kiệm pin • Mát máy điện thoại — bấm để chuyển lên 60 FPS)'
            : 'Đang ở 60 FPS (Mượt tối đa — bấm để chuyển về 36 FPS tiết kiệm pin)';
    }
}

function toggleEcoMode() {
    ecoMode = !ecoMode;
    if (typeof profile !== 'undefined') {
        profile.ecoMode = ecoMode;
        if (typeof saveProfile === 'function') saveProfile();
    }
    applyEcoModeUI();
    resizeCanvas();
    if (typeof showToast === 'function') {
        showToast(
            ecoMode
                ? '🟢 Đã chuyển sang 36 FPS (Tiết kiệm pin, mát máy — mọi hoạt động thao trường vẫn chạy 100%!)'
                : '🟠 Đã chuyển sang 60 FPS (Độ mượt & nét tối đa).',
            ecoMode ? 'emerald' : 'amber'
        );
    }
}

// PC Control Mode: 'basic' (direct WASD movement + mouse) vs 'advanced' (tactical RTS waypoint/marquee)
let controlMode = (typeof profile !== 'undefined' && (profile.controlMode === 'basic' || profile.controlMode === 'advanced'))
    ? profile.controlMode
    : (IS_TOUCH_MOBILE ? 'advanced' : 'basic');
const wasdKeys = { w: false, a: false, s: false, d: false, shift: false };
let wasdMouseFire = false;
let wasdCrosshairBloom = 0;
let wasdFollowMode = (typeof profile !== 'undefined' && ['all', 'duo', 'solo'].includes(profile.wasdFollowMode))
    ? profile.wasdFollowMode : 'all';
const WASD_FORMATIONS = [
    { id: 'file', icon: '👣', short: 'Dẫm bước', name: 'Hàng dọc — Dẫm bước chân người đi trước (qua cầu/khe hẹp không vướng)' },
    { id: 'col2', icon: '✌️', short: 'Hàng đôi (2)', name: 'Đội hình 2 cột song song (hành quân đường nhựa & tác chiến đô thị)' },
    { id: 'tri3', icon: '🔱', short: 'Tam giác (3)', name: 'Đội hình Mũi nhọn 3 người (tối đa hỏa lực phía trước & bọc sườn)' },
    { id: 'line', icon: '⚔️', short: 'Hàng ngang', name: 'Dàn hàng ngang đồng loạt khai hỏa (xung phong trận địa)' },
    { id: 'ring', icon: '🛡️', short: 'Vòng bảo vệ', name: 'Vòng tròn 360° cảnh giới xung quanh chỉ huy' }
];
let wasdFormation = (typeof profile !== 'undefined' && WASD_FORMATIONS.some(f => f.id === profile.wasdFormation))
    ? profile.wasdFormation : 'file';
let wasdPilotTrail = [];
let wasdPilotTrailUid = null;
let wasdPilotMoveAng = 0;

function applyWasdFormationUI() {
    const fb = document.getElementById('btn-wasd-formation');
    const fi = document.getElementById('wasd-form-icon');
    const ft = document.getElementById('wasd-form-text');
    const meta = WASD_FORMATIONS.find(f => f.id === wasdFormation) || WASD_FORMATIONS[0];
    if (fb && fi && ft) {
        fb.classList.toggle('hidden', controlMode !== 'basic');
        fi.textContent = meta.icon;
        ft.textContent = meta.short;
        fb.title = `Đội hình hiện tại: ${meta.name} (Bấm hoặc nhấn M để đổi)`;
    }
    const strip = document.getElementById('wasd-formation-btns');
    if (strip) {
        strip.innerHTML = WASD_FORMATIONS.map(f => {
            const act = f.id === wasdFormation;
            const cls = act
                ? 'bg-cyan-500/30 border-cyan-300 text-cyan-100'
                : 'bg-slate-900/80 border-slate-700 text-slate-400 hover:border-cyan-500/60 hover:text-slate-200';
            return `<button type="button" data-wasd-form="${f.id}" class="px-2 py-0.5 rounded-md border text-[10px] font-bold flex items-center gap-1 transition ${cls}" title="${f.name}"><span>${f.icon}</span><span>${f.short}</span></button>`;
        }).join('');
        strip.querySelectorAll('[data-wasd-form]').forEach(b => {
            b.addEventListener('click', () => {
                setWasdFormation(b.getAttribute('data-wasd-form'));
            });
        });
    }
}

function setWasdFormation(formId) {
    const meta = WASD_FORMATIONS.find(f => f.id === formId);
    if (!meta) return;
    wasdFormation = meta.id;
    if (typeof profile !== 'undefined') {
        profile.wasdFormation = wasdFormation;
        if (typeof saveProfile === 'function') saveProfile();
    }
    applyWasdFormationUI();
    sfx.click();
    if (typeof showToast === 'function') {
        showToast(`${meta.icon} Đội hình: ${meta.name}`, 'cyan');
    }
}

function cycleWasdFormation() {
    const idx = WASD_FORMATIONS.findIndex(f => f.id === wasdFormation);
    const next = WASD_FORMATIONS[(idx + 1) % WASD_FORMATIONS.length];
    setWasdFormation(next.id);
}

function sampleTrailAtDist(trail, targetDist) {
    if (!trail || trail.length === 0) return null;
    let acc = 0;
    for (let i = trail.length - 1; i > 0; i--) {
        const a = trail[i], b = trail[i - 1];
        const seg = Math.hypot(a.x - b.x, a.y - b.y);
        if (acc + seg >= targetDist && seg > 0.001) {
            const t = (targetDist - acc) / seg;
            return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
        }
        acc += seg;
    }
    return trail[0];
}

function applyWasdGroupUI() {
    const gb = document.getElementById('btn-wasd-group');
    const gi = document.getElementById('wasd-group-icon');
    const gt = document.getElementById('wasd-group-text');
    if (!gb || !gi || !gt) return;
    const isBasic = controlMode === 'basic';
    gb.classList.toggle('hidden', !isBasic);
    const customCnt = (state && state.selectedIds && state.selectedIds.length > 1) ? state.selectedIds.length : 0;
    if (customCnt > 1) {
        gi.textContent = '🎯';
        gt.textContent = `Nhóm (${customCnt})`;
        gb.classList.remove('active-amber');
        gb.classList.add('active-emerald');
    } else if (wasdFollowMode === 'solo') {
        gi.textContent = '👤';
        gt.textContent = 'Đi đơn (1)';
        gb.classList.remove('active-emerald');
        gb.classList.add('active-amber');
    } else if (wasdFollowMode === 'duo') {
        gi.textContent = '👥';
        gt.textContent = 'Đi đôi (2)';
        gb.classList.remove('active-amber');
        gb.classList.add('active-emerald');
    } else {
        gi.textContent = '👥';
        gt.textContent = 'Cả đội';
        gb.classList.remove('active-amber');
        gb.classList.add('active-emerald');
    }
    applyWasdFormationUI();
}

function cycleWasdFollowMode() {
    // Clear custom multi-selection so preset mode applies cleanly
    if (state && state.selectedId) state.selectedIds = [state.selectedId];
    wasdFollowMode = wasdFollowMode === 'all' ? 'duo' : (wasdFollowMode === 'duo' ? 'solo' : 'all');
    if (typeof profile !== 'undefined') {
        profile.wasdFollowMode = wasdFollowMode;
        if (typeof saveProfile === 'function') saveProfile();
    }
    applyWasdGroupUI();
    if (typeof showToast === 'function') {
        const msg = wasdFollowMode === 'solo'
            ? '👤 WASD Đi đơn (1 người): Chỉ chiến sĩ đang chọn di chuyển — đồng đội ở lại giữ chốt!'
            : (wasdFollowMode === 'duo'
                ? '👥 WASD Đi đôi (2 người): Chiến sĩ đang chọn + 1 đồng đội gần nhất tiến cùng nhau!'
                : '👥 WASD Cả đội: Toàn bộ tiểu đội bám đội hình theo sau bạn!');
        showToast(msg, wasdFollowMode === 'solo' ? 'amber' : 'emerald');
    }
}

function renderWasdGroupPopover() {
    const box = document.getElementById('wasd-group-members');
    if (!box || !state || !state.squad) return;
    const pilot = getSelectedUnit() || state.squad.find(s => s.alive);
    const hasCustom = !!(state.selectedIds && state.selectedIds.length > 1);
    const alive = state.squad.filter(s => s.alive && !s.isVehicle);
    box.innerHTML = alive.map(u => {
        const isPilot = pilot && u.id === pilot.id;
        const isActive = isPilot
            || (hasCustom && state.selectedIds.includes(u.id))
            || (!hasCustom && wasdFollowMode === 'all');
        const cls = isPilot
            ? 'bg-amber-500/30 border-amber-300 text-amber-100'
            : (isActive ? 'bg-emerald-500/25 border-emerald-400 text-emerald-100' : 'bg-slate-900/80 border-slate-700 text-slate-400 hover:border-emerald-500/60 hover:text-slate-200');
        const mark = isPilot ? '★' : (isActive ? '✓' : '+');
        return `<button type="button" data-wasd-uid="${u.id}" class="px-2 py-1 rounded-lg border text-[10.5px] font-bold flex items-center gap-1 transition ${cls}">
            <span class="font-mono-tech text-[9.5px] opacity-80">[${u.key || '?'}]</span>
            <span>${u.name}</span>
            <span class="font-mono-tech text-[10px]">${mark}</span>
        </button>`;
    }).join('');
    box.querySelectorAll('[data-wasd-uid]').forEach(btn => {
        btn.addEventListener('click', () => {
            const uid = btn.getAttribute('data-wasd-uid');
            toggleWasdTeammateById(uid);
        });
    });
}

function toggleWasdTeammateById(uid) {
    if (!state || !state.squad) return;
    const target = state.squad.find(s => s.id === uid && s.alive);
    const pilot = getSelectedUnit() || state.squad.find(s => s.alive);
    if (!target || !pilot) return;
    if (target.id === pilot.id) {
        // Clicking current pilot switches to solo (only pilot moves)
        state.selectedIds = [pilot.id];
        wasdFollowMode = 'solo';
        applyWasdGroupUI();
        renderWasdGroupPopover();
        sfx.click();
        showToast(`👤 Chỉ mình ${pilot.name} di chuyển — đồng đội giữ chốt!`, 'amber');
        return;
    }
    // Start from current pilot if we were in default 'all' / 'duo' / 'solo' preset
    if (!state.selectedIds || state.selectedIds.length <= 1) {
        state.selectedIds = [pilot.id, target.id];
        wasdFollowMode = 'solo'; // Custom subgroup overrides preset
        sfx.click();
        showToast(`🤝 Đã ghép nhóm: ${pilot.name} + ${target.name} (2 người đi cùng)!`, 'emerald');
    } else {
        const idx = state.selectedIds.indexOf(target.id);
        if (idx >= 0) {
            state.selectedIds.splice(idx, 1);
            if (state.selectedIds.length === 1) wasdFollowMode = 'solo';
            sfx.click();
            showToast(`🛑 ${target.name} tách nhóm ở lại giữ chốt (còn ${state.selectedIds.length} người).`, 'amber');
        } else {
            state.selectedIds.push(target.id);
            sfx.click();
            showToast(`🤝 ${target.name} đã nhập nhóm đi cùng (${state.selectedIds.length} người)!`, 'emerald');
        }
    }
    state.selectedId = pilot.id;
    applyWasdGroupUI();
    renderWasdGroupPopover();
    updateHUD();
}

function getActiveWasdGroup() {
    if (!state || !state.squad) return [];
    const pilot = getSelectedUnit() || state.squad.find(s => s.alive && !s.underArrest);
    if (!pilot || !pilot.alive) return [];
    const hasCustom = !!(state.selectedIds && state.selectedIds.length > 1);
    if (hasCustom) {
        return state.squad.filter(s => s.alive && !s.underArrest && !s.inVehicleId && (s.id === pilot.id || state.selectedIds.includes(s.id)));
    }
    if (wasdFollowMode === 'all') {
        return state.squad.filter(s => s.alive && !s.underArrest && !s.inVehicleId && !s.isVehicle);
    }
    if (wasdFollowMode === 'duo') {
        const cands = state.squad.filter(s => s.alive && !s.underArrest && !s.inVehicleId && !s.isVehicle && s.id !== pilot.id);
        cands.sort((a, b) => dist(a.x, a.y, pilot.x, pilot.y) - dist(b.x, b.y, pilot.x, pilot.y));
        return cands.length > 0 ? [pilot, cands[0]] : [pilot];
    }
    return [pilot];
}

function fireWasdActiveGroupAt(tx, ty) {
    const grp = getActiveWasdGroup();
    let firedAny = false;
    for (const m of grp) {
        if (!m || !m.alive || m.underArrest || m.isSwimming || m.isClimbing || m.fireCd > 0) continue;
        const mannedNestB = m.mannedNestId ? (state.mgNests || []).find(n => n.id === m.mannedNestId && n.ammo > 0) : null;
        const hasAmmoB = mannedNestB || m.isVehicle || (m.ammo == null || m.ammo > 0);
        if (hasAmmoB && !checkTb1CommandPavilionFire(tx, ty, m)) {
            m.angle = Math.atan2(ty - m.y, tx - m.x);
            fireUnitWeapon(m, { x: tx, y: ty, isFreeFirePoint: true }, false);
            firedAny = true;
        }
    }
    if (firedAny) wasdCrosshairBloom = Math.min(1.0, wasdCrosshairBloom + 0.45);
    return firedAny;
}

function toggleWasdGroupPopover() {
    const pop = document.getElementById('wasd-group-popover');
    if (!pop) return;
    const willShow = pop.classList.contains('hidden');
    pop.classList.toggle('hidden', !willShow);
    if (willShow) renderWasdGroupPopover();
}

function applyControlModeUI() {
    const btn = document.getElementById('btn-ctrl-mode');
    const isBasic = controlMode === 'basic';
    if (btn) {
        btn.classList.toggle('active-emerald', isBasic);
        btn.classList.toggle('active-amber', !isBasic);
        btn.innerHTML = isBasic ? '🎮 CƠ BẢN (WASD)' : '🧭 NÂNG CAO (RTS)';
        btn.title = isBasic
            ? 'Chế độ CƠ BẢN (Bắn súng trực tiếp): W/A/S/D đi & lái xe • Giữ Chuột Trái ngắm bắn • Tab đổi Cả đội/Đi đôi/Đi đơn!'
            : 'Chế độ NÂNG CAO (Chiến thuật RTS): Click/kéo vẽ lộ trình từng người • Quét hộp chọn nhóm • Phím A chọn cả đội.';
    }
    // Hide Stance (Ẩn/Bắn) & Free-Fire (Bắn áp chế) buttons in WASD mode since Left-Click fires directly!
    const btnFF = document.getElementById('btn-free-fire');
    const btnSt = document.getElementById('btn-stance-toggle');
    if (btnFF) btnFF.classList.toggle('hidden', isBasic);
    if (btnSt) btnSt.classList.toggle('hidden', isBasic);
    const pop = document.getElementById('wasd-group-popover');
    if (pop && !isBasic) pop.classList.add('hidden');
    applyWasdGroupUI();
    if (typeof canvas !== 'undefined' && canvas) {
        canvas.style.cursor = isBasic ? 'crosshair' : 'default';
    }
}

function toggleControlMode() {
    controlMode = (controlMode === 'basic') ? 'advanced' : 'basic';
    wasdKeys.w = wasdKeys.a = wasdKeys.s = wasdKeys.d = wasdKeys.shift = false;
    wasdMouseFire = false;
    if (typeof profile !== 'undefined') {
        profile.controlMode = controlMode;
        if (typeof saveProfile === 'function') saveProfile();
    }
    applyControlModeUI();
    if (typeof showToast === 'function') {
        showToast(
            controlMode === 'basic'
                ? '🎮 Chế độ CƠ BẢN (WASD + Chuột Trái Bắn): WASD di chuyển/lái xe • Di chuột ngắm • Giữ Chuột Trái khai hỏa • Đồng đội tự theo sau!'
                : '🧭 Chế độ NÂNG CAO (Chiến Thuật RTS): Click/kéo vẽ đường từng chiến sĩ & quét hộp chọn nhóm!',
            controlMode === 'basic' ? 'emerald' : 'amber'
        );
    }
}

const _viewBounds = { minX: -1e6, maxX: 1e6, minY: -1e6, maxY: 1e6 };
function updateViewBounds(vw, vh) {
    const z = Math.max(0.15, camera.zoom || 1);
    const hw = (vw / 2) / z;
    const hh = (vh / 2) / z;
    _viewBounds.minX = camera.x - hw;
    _viewBounds.maxX = camera.x + hw;
    _viewBounds.minY = camera.y - hh;
    _viewBounds.maxY = camera.y + hh;
}
function isInView(x, y, pad = 120) {
    return (x + pad >= _viewBounds.minX) && (x - pad <= _viewBounds.maxX)
        && (y + pad >= _viewBounds.minY) && (y - pad <= _viewBounds.maxY);
}

function resizeCanvas() {
    const maxDpr = ecoMode ? 1.25 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const { w, h } = getViewSize();
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    clampCamera();
}

function resetCamera(focusOnSquad = false) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const fitZoom = Math.min(w / WORLD_W, h / WORLD_H) * 0.95;
    camera.minZoom = Math.min(0.36, fitZoom * 0.85);
    if (focusOnSquad && state && WORLD_W > 1500 && fitZoom < 0.72) {
        camera.zoom = clamp(0.74, camera.minZoom, camera.maxZoom);
        const s0 = state.squad[0] || state.mission.squadSpawns[0];
        camera.x = lerp(s0.x, WORLD_W / 2, 0.28);
        camera.y = lerp(s0.y, WORLD_H / 2, 0.28);
    } else {
        camera.zoom = clamp(fitZoom, camera.minZoom, camera.maxZoom);
        camera.x = WORLD_W / 2;
        camera.y = WORLD_H / 2;
    }
    clampCamera();
}

function clampCamera() {
    const halfW = (window.innerWidth / 2) / camera.zoom;
    const halfH = (window.innerHeight / 2) / camera.zoom;
    const padX = 360, padY = 340;
    if (halfW * 2 >= WORLD_W + padX * 2) camera.x = WORLD_W / 2;
    else camera.x = clamp(camera.x, halfW - padX, WORLD_W + padX - halfW);
    if (halfH * 2 >= WORLD_H + padY * 2) camera.y = WORLD_H / 2;
    else camera.y = clamp(camera.y, halfH - padY, WORLD_H + padY - halfH);
}

function screenToWorld(sx, sy) {
    return {
        x: (sx - window.innerWidth / 2) / camera.zoom + camera.x,
        y: (sy - window.innerHeight / 2) / camera.zoom + camera.y
    };
}

function zoomAt(screenX, screenY, factor) {
    const before = screenToWorld(screenX, screenY);
    camera.zoom = clamp(camera.zoom * factor, camera.minZoom, camera.maxZoom);
    const after = screenToWorld(screenX, screenY);
    camera.x += (before.x - after.x);
    camera.y += (before.y - after.y);
    clampCamera();
}

// --- INITIALIZE MISSION WITH DEPLOYED SQUAD & UPGRADES ---
function loadMission(idx, deployIds = null, fogChoice = null, nightChoice = null) {
    currentMissionIdx = idx;
    const m = MISSIONS[idx];
    const diff = m.isTutorial ? DIFFICULTIES.normal : DIFFICULTIES[currentDifficulty];
    pruneExpiredJailSentences();
    let activeIds = (m.isTutorial || !deployIds || deployIds.length === 0)
        ? ['leader', 'sniper', 'demo', 'comms', 'medic']
        : deployIds.slice();
    activeIds = activeIds.filter(id => !getUnitJailInfo(id));
    if (activeIds.length === 0) {
        const unjailed = SQUAD_TEMPLATES.filter(t => !t.defenseOnly && !t.recruitOnly && !getUnitJailInfo(t.id)).map(t => t.id);
        activeIds = unjailed.length > 0 ? unjailed.slice(0, 2).concat(['recruit1', 'recruit2']) : ['recruit1', 'recruit2'];
    }
    const fogEnabled = m.isTutorial ? false : (m.fogOfWar ? true : !!fogChoice);
    const nightMode = m.isTutorial ? false : (m.weather === 'night' ? true : !!nightChoice);

    WORLD_W = m.worldW || 1400;
    WORLD_H = m.worldH || 900;
    terrainCanvas.width = WORLD_W;
    terrainCanvas.height = WORLD_H;
    fogCanvas.width = Math.ceil(WORLD_W / FOG_SCALE);
    fogCanvas.height = Math.ceil(WORLD_H / FOG_SCALE);

    // Apply permanent Armory upgrades to deployed operators
    const up = profile.upgrades;
    const hpBonus = up.armor * 25;
    const dmgMult = 1 + up.firepower * 0.14;
    const spdMult = 1 + up.mobility * 0.12;
    const rngMult = 1 + up.optics * 0.12;
    const cdMult = Math.max(0.5, 1 - up.tacticalCd * 0.15);

    const order = SQUAD_TEMPLATES.map(x => x.id);
    activeIds.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    const deployedSquad = activeIds.map((uid, slotIdx) => {
        const tpl = SQUAD_TEMPLATES.find(t => t.id === uid);
        const baseSp = m.squadSpawns[slotIdx % m.squadSpawns.length];
        let sp = { x: baseSp.x, y: baseSp.y };
        if (slotIdx >= m.squadSpawns.length) {
            const ring = Math.floor(slotIdx / m.squadSpawns.length);
            const ang = (slotIdx * 2.39996) % (Math.PI * 2);
            sp = {
                x: clamp(Math.round(baseSp.x + Math.cos(ang) * (36 * ring)), 80, WORLD_W - 80),
                y: clamp(Math.round(baseSp.y + Math.sin(ang) * (36 * ring)), 80, WORLD_H - 80)
            };
        }
        const maxHp = Math.round((tpl.hp + (m.isTutorial ? 0 : hpBonus)) * (m.historical1979 ? 0.85 : 1.0));
        return {
            ...tpl,
            x: sp.x, y: sp.y, angle: -Math.PI / 2,
            hp: maxHp, maxHp,
            ...(() => {
                const lo = profile.loadout || { weapon: 'default', perUnit: {}, suppressor: true, acog: false, extMag: false };
                const perUnitChoice = (lo.perUnit && lo.perUnit[tpl.id]) ? lo.perUnit[tpl.id] : lo.weapon;
                const rawSpec = (!m.isTutorial && perUnitChoice && perUnitChoice !== 'default' && WEAPON_CATALOG[perUnitChoice]) ? WEAPON_CATALOG[perUnitChoice] : null;
                const pistolRestricted = ['sniper', 'sniper2', 'mg', 'at', 'at2'].includes(tpl.id);
                const wSpec = (rawSpec && rawSpec.isPistol && pistolRestricted) ? null : rawSpec;
                const wSpdMult = (wSpec && wSpec.speedMult) ? wSpec.speedMult : 1.0;
                const lawCfg = (lo && typeof lo.lawPerUnit === 'number') ? lo.lawPerUnit : 1;
                const lawWtMult = m.isTutorial ? 1.0 : (lawCfg === 0 ? 1.04 : Math.max(0.88, 1.0 - Math.max(0, lawCfg - 1) * 0.03));
                const baseSpd = Math.round(tpl.speed * (m.isTutorial ? 1 : spdMult) * lawWtMult);
                const baseStealthSpd = Math.round(tpl.stealthSpeed * (m.isTutorial ? 1 : spdMult) * (m.historical1979 ? 1.16 : 1.0));
                const baseRange = wSpec ? wSpec.range : tpl.range;
                const baseDmg = wSpec ? wSpec.damage : tpl.damage;
                const baseRate = wSpec ? wSpec.fireRate : tpl.fireRate;
                const baseAmmo = wSpec ? wSpec.ammo : (tpl.id === 'mg' ? 120 : (tpl.id === 'sniper' || tpl.id === 'sniper2' ? 32 : 64));
                const acogMult = (!m.isTutorial && lo.acog && !(wSpec && wSpec.isPistol)) ? 1.18 : 1.0;
                const magMult = (!m.isTutorial && lo.extMag) ? 1.5 : 1.0;
                const maxAmmo = Math.round(baseAmmo * magMult);
                const primaryW = {
                    name: wSpec ? wSpec.name : tpl.weapon,
                    short: wSpec ? wSpec.short : tpl.weapon.split(' ').slice(-1)[0],
                    key: wSpec ? wSpec.key : tpl.id,
                    range: Math.round(baseRange * (m.isTutorial ? 1 : rngMult) * acogMult * (m.historical1979 ? 0.84 : 1.0)),
                    damage: Math.round(baseDmg * (m.isTutorial ? 1 : dmgMult) * (m.historical1979 ? 0.86 : 1.0)),
                    fireRate: baseRate,
                    armorPiercing: !!(wSpec && wSpec.armorPiercing),
                    isPistol: !!(wSpec && wSpec.isPistol),
                    speedMult: wSpdMult,
                    isRocket: false,
                    ammo: maxAmmo, maxAmmo
                };
                return {
                    baseSpeed: baseSpd,
                    baseStealthSpeed: baseStealthSpd,
                    speed: Math.round(baseSpd * wSpdMult),
                    stealthSpeed: Math.round(baseStealthSpd * wSpdMult),
                    isPistol: primaryW.isPistol,
                    weapon: primaryW.name,
                    weaponKey: primaryW.key,
                    range: primaryW.range,
                    damage: primaryW.damage,
                    fireRate: primaryW.fireRate,
                    hasSuppressor: m.isTutorial ? true : !!lo.suppressor,
                    armorPiercingDefault: primaryW.armorPiercing,
                    hasUgl: !!(wSpec ? wSpec.hasUgl : tpl.hasUgl),
                    uglAmmo: wSpec ? (wSpec.uglAmmo || 0) : (tpl.uglAmmo || 0),
                    uglMaxAmmo: wSpec ? (wSpec.uglAmmo || 0) : (tpl.uglAmmo || 0),
                    hasRpg: false,
                    ammo: primaryW.ammo, maxAmmo: primaryW.maxAmmo,
                    weapons: [primaryW],
                    activeWeaponIdx: 0,
                    firstAidKits: (() => {
                        if (m.isTutorial) return 0;
                        const raw = (profile.loadout && typeof profile.loadout.firstAidPerUnit === 'number') ? profile.loadout.firstAidPerUnit : 1;
                        return Math.max(0, Math.min(2, Math.round(raw)));
                    })()
                };
            })(),
            fireCd: 0,
            stance: m.isDefense ? 'fire' : 'stealth', waypoints: [], targetQueue: [],
            skillCd: 0, skillMaxCd: Math.max(3, Math.round(tpl.skillMaxCd * (m.isTutorial ? 1 : cdMult))),
            inCover: false, behindSandbag: false, onVantage: false, mannedNestId: null, freeFireTarget: null, onRoof: false, isClimbing: false, isSwimming: false, isLoader: !!tpl.isLoader, isScout: !!tpl.isScout, svgFallback: tpl.svgFallback || tpl.id, grenades: tpl.isLoader ? 4 : (tpl.id.startsWith('at') ? 3 : 2), lawAmmo: (() => { const cfg = (profile.loadout && typeof profile.loadout.lawPerUnit === 'number') ? profile.loadout.lawPerUnit : 1; if (cfg === 0) return 0; if (tpl.isLoader || tpl.id.startsWith('at')) return Math.min(6, cfg + 1); if (tpl.id === 'leader' || tpl.id.startsWith('demo') || tpl.id === 'assault') return cfg; return Math.max(0, cfg - 1); })(), empGrenades: 3, mines: tpl.id.startsWith('demo') ? 4 : 0, tunnelCd: 0, alive: true, bodyStatus: null, carrierId: null, carryingId: null, shotsFromSpot: 0, lastShotPos: null, shotDecayTimer: 0,
            actionText: 'Sẵn sàng', pendingDemoTask: null
        };
    });

    // Apply First Aid Kit weight & ammo trade-offs (1 kit: -10% speed, -20% ammo; 2 kits: -18% speed, -35% ammo)
    for (const u of deployedSquad) {
        if (u.isVehicle) continue;
        const kits = Math.max(0, Math.min(2, u.firstAidKits || 0));
        u.firstAidKits = kits;
        u.maxFirstAidKits = 2;
        if (kits > 0) {
            const ammoMult = kits >= 2 ? 0.65 : 0.80;
            const spdPen = kits >= 2 ? 0.82 : 0.90;
            if (!m.isTrainingRange && u.weapons && u.weapons[0]) {
                u.weapons[0].ammo = Math.max(12, Math.round(u.weapons[0].ammo * ammoMult));
                u.weapons[0].maxAmmo = Math.max(12, Math.round(u.weapons[0].maxAmmo * ammoMult));
                u.ammo = u.weapons[0].ammo;
                u.maxAmmo = u.weapons[0].maxAmmo;
            }
            if (!u.baseSpeed) u.baseSpeed = u.speed;
            if (!u.baseStealthSpeed) u.baseStealthSpeed = u.stealthSpeed;
            u.speed = Math.round(u.baseSpeed * spdPen);
            u.stealthSpeed = Math.round(u.baseStealthSpeed * spdPen);
        }
    }

    // Deploy Controllable Allied Insertion Speedboats (XUỒNG A & XUỒNG B) on ocean assault maps!
    if (m.insertionBoats && m.insertionBoats.length > 0) {
        const boatHp = 440 + hpBonus * 2;
        m.insertionBoats.forEach((ib, bIdx) => {
            const bId = bIdx === 0 ? 'boat_a' : 'boat_b';
            const bKey = String(7 + bIdx);
            const bName = bIdx === 0 ? 'XUỒNG A' : 'XUỒNG B';
            deployedSquad.push({
                id: bId, key: bKey, name: bName, role: 'Xuồng Cao Tốc Đổ Bộ (Chở quân & Súng 12.7mm)',
                weapon: 'Đại liên 12.7mm gắn mũi xuồng',
                isVehicle: true, isAlliedBoat: true,
                x: ib.x, y: ib.y, angle: bIdx === 0 ? 0.35 : -0.35,
                hp: boatHp, maxHp: boatHp,
                speed: Math.round(152 * spdMult), stealthSpeed: Math.round(98 * spdMult),
                range: Math.round(295 * rngMult), damage: Math.round(38 * dmgMult),
                fireRate: 0.34, fireCd: 0,
                stance: 'stealth', waypoints: [], targetQueue: [],
                skillName: 'Tăng tốc', skillCd: 0, skillMaxCd: Math.max(8, Math.round(14 * cdMult)),
                turboTimer: 0,
                skillDesc: 'Kích hoạt động cơ phản lực tăng +65% tốc độ xuồng trong 5 giây để vượt vòng vây Cano địch!',
                passive: 'Chở theo tự động mọi chiến sĩ đứng trên sàn xuồng! Chiến sĩ trên xuồng bắn súng & dùng kỹ năng bình thường.',
                color: bIdx === 0 ? '#34d399' : '#38bdf8',
                inCover: false, behindSandbag: false, onVantage: false, isSwimming: false,
                grenades: 0, lawAmmo: 0, mines: 0, tunnelCd: 0, alive: true,
                bodyStatus: null, carrierId: null, carryingId: null, shotsFromSpot: 0, lastShotPos: null, shotDecayTimer: 0,
                actionText: 'Sẵn sàng chở quân', pendingDemoTask: null
            });
        });
    }

    // Deploy Allied Armored Vehicle [6] if mission includes armored support
    if (m.alliedApcSpawn) {
        const apcHp = 650 + hpBonus * 2;
        deployedSquad.push({
            id: 'apc', key: m.isDefense ? '0' : '6', name: 'BỌC THÉP', role: 'Xe Chiến Đấu Bộ Binh (IFV 8×8)',
            weapon: 'Pháo tự động 30mm xuyên giáp + Tên lửa AT',
            isVehicle: true,
            x: m.alliedApcSpawn.x, y: m.alliedApcSpawn.y, angle: -Math.PI / 4,
            hp: apcHp, maxHp: apcHp,
            speed: Math.round(92 * spdMult), stealthSpeed: Math.round(64 * spdMult),
            range: Math.round(350 * rngMult), damage: Math.round(58 * dmgMult),
            fireRate: 0.42, fireCd: 0,
            stance: 'fire', waypoints: [], targetQueue: [],
            skillName: 'Tên lửa AT', skillCd: 0, skillMaxCd: Math.max(7, Math.round(14 * cdMult)),
            skillDesc: 'Phóng Tên lửa Chống Tăng dẫn đường (tầm 440m, 270 DMG) phá hủy Xe Bọc Thép địch & mục tiêu!',
            passive: 'Giáp nặng 650 HP, pháo 30mm xuyên giáp xe địch. Lưu ý: KHÔNG thể bơi nước sâu hay chui hầm, sợ lính Chống Tăng AT!',
            color: '#a3e635', inCover: false, behindSandbag: false, onVantage: false, isSwimming: false, grenades: 0, tunnelCd: 0, alive: true, bodyStatus: null, carrierId: null, carryingId: null, shotsFromSpot: 0, lastShotPos: null, shotDecayTimer: 0,
            actionText: 'Sẵn sàng', pendingDemoTask: null
        });
    }

    // Guarantee at least 1 free UAV on Fog of War missions if commander ran out
    if (fogEnabled && profile.supports.uav < 1) {
        profile.supports.uav = 1;
        saveProfile();
    }

    state = {
        mission: m,
        diff,
        fogEnabled,
        nightMode,
        nvgOn: false,
        deployedCount: deployedSquad.length,
        paused: true,
        speed: 1,
        time: 0,
        gameOver: false,
        victory: false,
        selectedId: deployedSquad[0].id,
        selectedIds: [deployedSquad[0].id],
        targetingSkill: false,
        targetingGrenade: false,
        targetingLaw: false,
        targetingTandem: false,
        targetingMine: false,
        targetingEmpGrenade: false,
        targetingUgl: false,
        targetingFreeFire: false,
        mines: [],
        lawRockets: [],
        discardedTubes: [],
        samSites: [],
        samMissiles: [],
        casAtgms: [],
        friendlySams: [],
        trainingVehicles: m.isTrainingRange ? [
            { id: 'tb1_bmp1', name: 'BMP-1', type: 'bmp1', capacity: 8, occupants: [], weaponIdx: 0, weapons: [
                { id: 'cannon', label: '💥 73mm Grom', kind: 'cannon', dmg: 210, blastR: 78, range: 540, cd: 1.35, speed: 780, isTandem: false },
                { id: 'mg', label: '🔫 7.62mm PKT', kind: 'mg', dmg: 38, blastR: 0, range: 440, cd: 0.14, speed: 1050, isTandem: false },
                { id: 'atgm', label: '🚀 9M14 Malyutka', kind: 'atgm', dmg: 680, blastR: 92, range: 780, cd: 2.4, speed: 460, isTandem: false }
            ], x: 760, y: 3120, angle: 0, turretAngle: 0, speed: 0, maxSpeed: 155, turnRate: 2.3, amphibious: true, waterSpeed: 92, tracked: true, climbPower: 0.85, cannonCd: 0, waypoints: [], terrainState: 'road', color: '#4d6b45' },
            { id: 'tb1_xcb01', name: 'XCB-01 (VN)', type: 'xcb01', capacity: 8, occupants: [], weaponIdx: 0, weapons: [
                { id: 'cannon', label: '💥 73mm Grom', kind: 'cannon', dmg: 235, blastR: 84, range: 560, cd: 1.25, speed: 800, isTandem: false },
                { id: 'mg', label: '🔫 12.7mm NSV', kind: 'mg', dmg: 72, blastR: 16, range: 510, cd: 0.18, speed: 1120, isTandem: false },
                { id: 'atgm', label: '🚀 CTV-2 Tandem', kind: 'atgm', dmg: 980, blastR: 102, range: 840, cd: 2.3, speed: 520, isTandem: true }
            ], x: 920, y: 3120, angle: 0, turretAngle: 0, speed: 0, maxSpeed: 172, turnRate: 2.6, amphibious: true, waterSpeed: 108, tracked: true, climbPower: 0.94, cannonCd: 0, waypoints: [], terrainState: 'road', color: '#3f6239' },
            { id: 'tb1_stryker', name: 'M1126 Stryker', type: 'stryker', capacity: 9, occupants: [], weaponIdx: 0, weapons: [
                { id: 'mg', label: '🔫 12.7mm M2HB', kind: 'mg', dmg: 76, blastR: 18, range: 540, cd: 0.16, speed: 1150, isTandem: false },
                { id: 'cannon', label: '💥 40mm Mk-19', kind: 'cannon', dmg: 155, blastR: 66, range: 500, cd: 0.55, speed: 680, isTandem: false },
                { id: 'atgm', label: '🚀 Javelin Tandem', kind: 'atgm', dmg: 990, blastR: 98, range: 840, cd: 2.4, speed: 540, isTandem: true }
            ], x: 1080, y: 3120, angle: 0, turretAngle: 0, speed: 0, maxSpeed: 225, turnRate: 3.1, amphibious: false, waterSpeed: 58, tracked: false, climbPower: 0.72, cannonCd: 0, waypoints: [], terrainState: 'road', color: '#6b7565' },
            { id: 'tb1_zbd05', name: 'ZBD-05', type: 'zbd05', capacity: 8, occupants: [], weaponIdx: 0, weapons: [
                { id: 'cannon', label: '💥 Pháo 30mm', kind: 'cannon', dmg: 125, blastR: 54, range: 560, cd: 0.34, speed: 920, isTandem: false },
                { id: 'mg', label: '🔫 7.62mm Đồng trục', kind: 'mg', dmg: 38, blastR: 0, range: 440, cd: 0.14, speed: 1050, isTandem: false },
                { id: 'atgm', label: '🚀 HJ-73C Tandem', kind: 'atgm', dmg: 920, blastR: 96, range: 800, cd: 2.4, speed: 490, isTandem: true }
            ], x: 840, y: 3270, angle: 0, turretAngle: 0, speed: 0, maxSpeed: 168, turnRate: 2.4, amphibious: true, waterSpeed: 142, tracked: true, climbPower: 0.82, cannonCd: 0, waypoints: [], terrainState: 'road', color: '#4c6670' },
            { id: 'tb1_t90s', name: 'T-90S (MBT)', type: 't90s', capacity: 3, occupants: [], weaponIdx: 0, weapons: [
                { id: 'cannon', label: '💥 Pháo 125mm', kind: 'cannon', dmg: 490, blastR: 118, range: 700, cd: 1.85, speed: 980, isTandem: true },
                { id: 'mg', label: '🔫 12.7mm Kord', kind: 'mg', dmg: 78, blastR: 18, range: 540, cd: 0.16, speed: 1150, isTandem: false },
                { id: 'atgm', label: '🚀 9M119 Refleks', kind: 'atgm', dmg: 1080, blastR: 106, range: 900, cd: 2.5, speed: 620, isTandem: true }
            ], x: 1020, y: 3270, angle: 0, turretAngle: 0, speed: 0, maxSpeed: 148, turnRate: 1.9, amphibious: false, waterSpeed: 64, tracked: true, climbPower: 1.0, cannonCd: 0, waypoints: [], terrainState: 'road', color: '#3f523a' }
        ] : [],
        vehProjectiles: [],
        targetingVehFire: false,
        targetingTb1Battery: null,
        vehCamLock: true,
        tb1BarieGates: [],
        tb1ArtilleryPits: m.isTrainingRange ? [
            { id: 'pit_155', x: 4920, y: 2920, lbl: 'PHÁO LỰU 155mm #1', shortLbl: 'Pháo 155mm', type: 'howitzer', angle: -2.35, recoil: 0, cd: 0, maxCd: 1.8, salvoCount: 1, spread: 18, dmg: 240, blastR: 138, speed: 780, kind: 'cannon', isTandem: false },
            { id: 'pit_grad', x: 5160, y: 2880, lbl: 'BM-21 GRAD (6 ROCKET)', shortLbl: 'BM-21 Grad', type: 'mlrs', angle: -2.35, recoil: 0, cd: 0, maxCd: 2.6, salvoCount: 6, spread: 175, dmg: 120, blastR: 98, speed: 690, kind: 'atgm', isTandem: false },
            { id: 'pit_tos', x: 5400, y: 2880, lbl: 'TOS-1A NHIỆT ÁP (4 QUẢ)', shortLbl: 'TOS-1A', type: 'tos', angle: -2.35, recoil: 0, cd: 0, maxCd: 2.8, salvoCount: 4, spread: 135, dmg: 175, blastR: 128, speed: 650, kind: 'atgm', isTandem: true },
            { id: 'pit_himars', x: 5640, y: 2920, lbl: 'M142 HIMARS (GPS)', shortLbl: 'HIMARS', type: 'himars', angle: -2.35, recoil: 0, cd: 0, maxCd: 2.4, salvoCount: 2, spread: 34, dmg: 270, blastR: 132, speed: 840, kind: 'atgm', isTandem: true }
        ] : [],
        tb1ArtyAutoSeqIdx: 0,
        tb1ArtyAutoTimer: 1.6,
        tb1ArtyPendingSalvo: [],
        tb1AutoArtyShells: [],
        tb1DustClouds: [],
        firePatches: [],
        tb1Checkpoints: m.tb1Checkpoints ? m.tb1Checkpoints.map(c => ({ ...c, done: false })) : [],
        memorialReadOnce: false,
        tb1MpSquad: [],
        tb1GarrisonNpcs: m.isTrainingRange ? [
            // Đài Chỉ Huy & Bia Tưởng Niệm (Đồi 180m)
            // Hàng trên (Ban công Bắc & khán đài quan sát hướng bãi tác xạ): giãn cách đều ~65px
            { name: '🎖️ TÁC CHIẾN', role: 'comms', shiftGroup: 'day', postPos: [3572, 2404], villaPos: [2010, 3648], x: 3572, y: 2404, angle: -1.5, baseAngle: -1.5, anim: 'still', chat: 'Đang cập nhật sa bàn & báo cáo tọa độ mục tiêu!' },
            { name: '⭐ CHÍNH ỦY', role: 'commander', shiftGroup: 'day', postPos: [3636, 2404], villaPos: [2280, 3642], x: 3636, y: 2404, angle: -1.5, baseAngle: -1.5, anim: 'scan', chat: 'Giữ vững kỷ luật, đảm bảo an toàn tuyệt đối!' },
            { name: '⭐ TƯ LỆNH', role: 'commander', shiftGroup: 'day', postPos: [3700, 2404], villaPos: [2340, 3642], x: 3700, y: 2404, angle: -1.6, baseAngle: -1.6, anim: 'scan', chat: 'Toàn trường bắn thực hành đúng ý định tác chiến!' },
            { name: '🎖️ KHÔNG QUÂN', role: 'commander', shiftGroup: 'day', postPos: [3762, 2404], villaPos: [2400, 3642], x: 3762, y: 2404, angle: -0.9, baseAngle: -0.9, anim: 'scan', chat: 'Biên đội Su-30, B-52, Tu-160 đã vào tuyến ném bom!' },
            // Hàng dưới (Ban công VIP & sa bàn): so le gọn gàng, không đè chữ
            { name: '🎖️ PHÁO BINH', role: 'commander', shiftGroup: 'day', postPos: [3566, 2472], villaPos: [2620, 3648], x: 3566, y: 2472, angle: -0.9, baseAngle: -0.9, anim: 'scan', chat: 'Pháo phản lực BM-21, TOS-1A, HIMARS sẵn sàng!' },
            // Vệ binh hộ tống kíp Chỉ huy Ca Ngày (đi cùng đoàn kiểm tra khi giao ca)
            { name: '🛡️ VỆ BINH CHỈ HUY #1', role: 'guard', shiftGroup: 'day', postPos: [3546, 2442], villaPos: [2240, 3635], x: 3546, y: 2442, angle: -1.5, baseAngle: -1.5, anim: 'scan', chat: 'Vệ binh hộ tống Tư lệnh & Chính ủy đi kiểm tra thao trường!' },
            { name: '🛡️ VỆ BINH CHỈ HUY #2', role: 'guard', shiftGroup: 'day', postPos: [3792, 2442], villaPos: [2440, 3635], x: 3792, y: 2442, angle: -1.5, baseAngle: -1.5, anim: 'scan', chat: 'Bảo vệ an toàn tuyệt đối cho đoàn Chỉ huy!' },
            // Kíp Chỉ huy Ca Đêm + Vệ binh đang nghỉ ngơi tại Khu Biệt Thự Chỉ Huy (sẵn sàng ra Đài Quan Sát thay ca khi chuyển Đêm!)
            { name: '⭐ PHÓ TƯ LỆNH (CA ĐÊM)', role: 'commander', shiftGroup: 'night', postPos: [3700, 2404], villaPos: [2340, 3644], x: 2340, y: 3644, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Đang nghỉ dưỡng sức tại Biệt thự — sẵn sàng lên Đài trực ca đêm!' },
            { name: '⭐ PHÓ CHÍNH ỦY (CA ĐÊM)', role: 'commander', shiftGroup: 'night', postPos: [3636, 2404], villaPos: [2265, 3646], x: 2265, y: 3646, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Chuẩn bị đi thăm hỏi, động viên bộ đội trước khi nhận ca đêm!' },
            { name: '🎖️ TRỰC BAN ĐÊM', role: 'comms', shiftGroup: 'night', postPos: [3572, 2404], villaPos: [2040, 3648], x: 2040, y: 3648, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Sẵn sàng tiếp nhận sa bàn tác chiến ban đêm!' },
            { name: '🎖️ CHỈ HUY PHÒNG KHÔNG', role: 'commander', shiftGroup: 'night', postPos: [3762, 2404], villaPos: [2640, 3648], x: 2640, y: 3648, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Kiểm tra trực chiến radar & tên lửa phòng không ban đêm!' },
            { name: '🛡️ VỆ BINH CA ĐÊM #1', role: 'guard', shiftGroup: 'night', postPos: [3546, 2442], villaPos: [2215, 3632], x: 2215, y: 3632, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Hộ tống kíp Chỉ huy Ca Đêm đi kiểm tra các khu vực!' },
            { name: '🛡️ VỆ BINH CA ĐÊM #2', role: 'guard', shiftGroup: 'night', postPos: [3792, 2442], villaPos: [2465, 3632], x: 2465, y: 3632, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Sẵn sàng tháp tùng Chỉ huy lên Đài Quan Sát!' },
            { name: '🎖️ TĂNG-TG', role: 'commander', x: 3618, y: 2508, angle: -2.2, baseAngle: -2.2, anim: 'scan', chat: 'Theo dõi đội hình XCB-01, BMP-1 vượt sông!' },
            { name: '⭐ THAM MƯU TRƯỞNG', role: 'commander', x: 3676, y: 2476, angle: -1.3, baseAngle: -1.3, anim: 'scan', chat: 'Hiệp đồng chặt giữa bộ binh, tăng thiết giáp & pháo!' },
            { name: '🎖️ TRỢ LÝ', role: 'commander', x: 3726, y: 2510, angle: -1.6, baseAngle: -1.6, anim: 'scan', chat: 'Ghi nhận kết quả bắn đạn thật các đơn vị!' },
            { name: '🎖️ THAM MƯU', role: 'comms', x: 3772, y: 2474, angle: -1.1, baseAngle: -1.1, anim: 'scan', chat: 'Các khu vực tác xạ đều đạt yêu cầu!' },
            // 2 Chiến sĩ gác chân cầu thang Nam (giãn rộng đều 2 bên)
            { name: '🛡️ GÁC ĐÀI CHỈ HUY', role: 'guard', x: 3530, y: 2610, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'guard', chat: 'Chào đồng chí! Khu vực Đài Chỉ Huy!' },
            { name: '🛡️ GÁC ĐÀI CHỈ HUY', role: 'guard', x: 3672, y: 2610, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'guard', chat: 'Giữ nghiêm kỷ luật khu vực quan sát!' },
            { name: '🕯️ TIÊU BINH', role: 'guard', x: 3428, y: 2450, angle: Math.PI, baseAngle: Math.PI, anim: 'still', chat: 'Kính cẩn tưởng nhớ 06 đồng đội E102...' },
            // Đỉnh cao 500m & Tháp Công sự
            { name: '🔭 QUAN SÁT ĐIỂM CAO', role: 'spotter', x: 1165, y: 418, angle: 0.4, baseAngle: 0.4, anim: 'scan', chat: 'Đỉnh 500m quan sát rõ toàn trường bắn!' },
            { name: '🔭 QUAN SÁT ĐIỂM CAO', role: 'spotter', x: 1205, y: 438, angle: 0.8, baseAngle: 0.8, anim: 'scan', chat: 'Tầm nhìn rất thoáng, báo tọa độ rõ!' },
            { name: '📻 ĐIỀU PHỐI CÔNG SỰ', role: 'comms', x: 2230, y: 1600, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'scan', chat: 'Khu hầm hào sẵn sàng diễn tập!' },
            // Khu Hậu Cần — Bếp Hoàng Cầm & Trạm Quân Y
            { name: '🍲 ANH NUÔI', role: 'cook', x: 1465, y: 2942, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'cook', chat: 'Bếp Hoàng Cầm không khói, sắp xong cơm!' },
            { name: '🍲 ANH NUÔI', role: 'cook', x: 1545, y: 2942, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'cook', chat: 'Tập xong qua ăn cơm nóng nhé đồng chí!' },
            { name: '➕ QUÂN Y TRỰC', role: 'medic', x: 1642, y: 2812, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'guard', chat: 'Trạm Quân Y dã chiến trực 24/7!' },
            // Huấn luyện Quân Y dã chiến (Phía Nam Bếp Hoàng Cầm): Bác sĩ hướng dẫn, 2 chiến sĩ tập băng bó/CPR & Tổ tải thương chạy cáng!
            { name: '🎓 BÁC SĨ QUÂN Y', role: 'commander', x: 1642, y: 3252, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Chú ý 10 phút vàng! Ga-rô cầm máu, cố định nẹp rồi chuyển ngay thương binh lên xe UAZ!' },
            { name: '🩹 TẬP BĂNG BÓ #1', role: 'medic_drill', x: 1586, y: 3202, angle: 0, baseAngle: 0, anim: 'cook', chat: 'Đang thực hành băng ép cầm máu động mạch & ghi giờ đặt ga-rô!' },
            { name: '💓 TẬP SƠ CỨU CPR #2', role: 'medic_drill', x: 1696, y: 3202, angle: Math.PI, baseAngle: Math.PI, anim: 'cook', chat: 'Thực hành ép tim ngoài lồng ngực 30:2 và kiểm tra đường thở cho thương binh!' },
            { name: '🚑 TỔ TẢI THƯƠNG', role: 'stretcher_lead', x: 1442, y: 3294, angle: 0, baseAngle: 0, anim: 'patrol', speed: 42, wpIdx: 1, wpDir: 1, pauseT: 1.6, waypoints: [[1442, 3294], [1642, 3296], [1786, 3292], [1786, 3240]], chat: 'Tải thương khẩn cấp! Giữ cáng thật cân bằng đưa thương binh vào xe cứu thương UAZ!' },
            // Chiến sĩ Pháo binh Khu G tự chăm sóc Vườn Tăng Gia & Giàn Bầu Mướp leo!
            { name: '🌱 TƯỚI RAU KHU G', role: 'cook', x: 5475, y: 3692, angle: 0, baseAngle: 0, anim: 'patrol', speed: 24, wpIdx: 1, wpDir: 1, pauseT: 1.8, waypoints: [[5446, 3688], [5540, 3688], [5540, 3732], [5446, 3732]], chat: 'Rau cải, rau muống với rau dền anh em Khu G tự trồng xanh mướt mắt luôn!' },
            { name: '🥒 HÁI BẦU MƯỚP', role: 'logistics', x: 5512, y: 3632, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'cook', chat: 'Giàn bầu mướp leo bằng tre sai trĩu quả, chiều nay có canh bầu nấu cá sông!' },
            // Tuyến huấn luyện bắn súng chống tăng B41/RPG Khu F1: 2 xạ thủ B41, 2 sĩ quan hướng dẫn & 2 kỹ thuật thay bia tăng!
            { name: '🚀 XẠ THỦ B41 #1', role: 'at_trainee', x: 4120, y: 2326, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'guard', chat: 'Đang lấy lượng đón bằng thước ngắm quang học PGO-7 vào bia xe tăng di động!' },
            { name: '🚩 SĨ QUAN HƯỚNG DẪN AT #1', role: 'range_instructor', x: 4162, y: 2334, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Kiểm tra an toàn vùng phụt lửa phía sau! Đón trước 1 thân xe rồi bóp cò B41!' },
            { name: '🚀 XẠ THỦ B41 #2', role: 'at_trainee', x: 4700, y: 2326, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'guard', chat: 'Bia xe tăng chạy ray tốc độ cao khó phết, nhưng bắn đón chuẩn là nổ tung ngay!' },
            { name: '🚩 SĨ QUAN HƯỚNG DẪN AT #2', role: 'range_instructor', x: 4742, y: 2334, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Giữ chắc ống phóng trên vai, hễ hạ hết 2 bia xe tăng là ngừng bắn để tổ kỹ thuật ra thay!' },
            { name: '🔧 THAY BIA TĂNG #1', role: 'at_target_setter', setterId: 'at_set_1', x: 3870, y: 1455, homeX: 3870, homeY: 1455, angle: 0, baseAngle: 0, anim: 'guard', chat: 'Chờ bắn hỏng hết 2 bia xe tăng là tôi chạy dọc đường ray ra dựng tấm bia thép mới ngay!' },
            { name: '🔧 THAY BIA TĂNG #2', role: 'at_target_setter', setterId: 'at_set_2', x: 4960, y: 1455, homeX: 4960, homeY: 1455, angle: Math.PI, baseAngle: Math.PI, anim: 'guard', chat: 'Tôi phụ trách đầu ray phía Đông — hai anh em thay bia xe tăng nhanh gọn lắm!' },
            // Tổ Tải Đạn B41 đi đúng hàng dọc theo đường mòn ra khỏi Khu G (KHÔNG cắt ngang trận địa pháo!) rồi mới tiến vào cổng Nam Khu F1!
            { name: '📦 TẢI ĐẠN B41 #1', role: 'ammo_hauler', x: 5240, y: 3226, angle: Math.PI, baseAngle: Math.PI, anim: 'patrol', speed: 48, wpIdx: 1, wpDir: 1, pauseT: 1.5, waypoints: [[5525, 3230], [5060, 3225], [4685, 3190], [4685, 2625], [4400, 2460], [4400, 2376], [4120, 2372]], chat: 'Hành quân tải đạn B41 theo hàng dọc bám đúng đường mòn ra khỏi Khu G — tuyệt đối không cắt ngang trận địa pháo!' },
            { name: '📦 TẢI ĐẠN B41 #2', role: 'ammo_hauler', x: 5340, y: 3228, angle: Math.PI, baseAngle: Math.PI, anim: 'patrol', speed: 48, wpIdx: 1, wpDir: 1, pauseT: 1.5, waypoints: [[5525, 3230], [5060, 3225], [4685, 3190], [4685, 2625], [4400, 2460], [4400, 2372]], chat: 'Đi đều bước theo đội hình hàng dọc — mang hòm đạn B41 tới tuyến chống tăng Khu F1!' },
            { name: '📦 TẢI ĐẠN B41 #3', role: 'ammo_hauler', x: 5440, y: 3229, angle: Math.PI, baseAngle: Math.PI, anim: 'patrol', speed: 48, wpIdx: 1, wpDir: 1, pauseT: 1.5, waypoints: [[5525, 3230], [5060, 3225], [4685, 3190], [4685, 2625], [4400, 2460], [4400, 2376], [4700, 2372]], chat: 'Giữ đúng cự ly hàng dọc, giao đủ đạn cho cả 3 bệ bắn VT-4, MBT-2000 và ZBD-04!' },
            // Tổ Tải Đạn RPK đi theo hàng dọc từ Trạm Cấp Phát Vũ Khí (Khu A) bám đường mòn qua cổng Nam vào sau tuyến bắn Bộ Binh!
            { name: '📦 TẢI ĐẠN RPK #1', role: 'ammo_hauler', x: 780, y: 2740, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'patrol', speed: 46, wpIdx: 2, wpDir: 1, pauseT: 1.5, waypoints: [[640, 2955], [780, 2955], [780, 2620], [780, 2436], [420, 2432]], chat: 'Tải đạn 7.62mm RPK theo hàng dọc từ Trạm Vũ Khí bám đường mòn lên tiếp tế sau Bệ bắn #1!' },
            { name: '📦 TẢI ĐẠN RPK #2', role: 'ammo_hauler', x: 780, y: 2825, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'patrol', speed: 46, wpIdx: 2, wpDir: 1, pauseT: 1.5, waypoints: [[640, 2955], [780, 2955], [780, 2620], [780, 2436], [600, 2432]], chat: 'Đi đúng hành lang phía sau bệ bắn RPK — giữ nghiêm kỷ luật an toàn thao trường!' },
            { name: '📦 TẢI ĐẠN RPK #3', role: 'ammo_hauler', x: 780, y: 2910, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'patrol', speed: 46, wpIdx: 2, wpDir: 1, pauseT: 1.5, waypoints: [[640, 2955], [780, 2955], [780, 2620], [780, 2436], [1080, 2432]], chat: 'Tiếp hòm đạn RPK đan xen đạn vạch đường lên Bệ bắn #4 cho chiến sĩ bắn đêm!' },
            { name: '➕ QUÂN Y TRỰC', role: 'medic', x: 1722, y: 2812, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'still', chat: 'Đủ cơ số thuốc & cáng cứu thương!' },
            // Sở Chỉ Huy, Bãi Xe, Bãi Trực Thăng & Doanh trại (SW)
            { name: '🔧 KỸ THUẬT XE', role: 'tech', x: 920, y: 3040, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'pace', homeX: 920, homeY: 3040, paceR: 55, chat: '5 xe thiết giáp đã đổ đầy dầu, sẵn sàng!' },
            { name: '🚁 DẪN ĐƯỜNG LZ', role: 'comms', x: 540, y: 3530, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'scan', chat: 'Bãi đáp H1-H2 gió ổn định, an toàn!' },
            { name: '🛡️ GÁC DOANH TRẠI', role: 'guard', x: 960, y: 3555, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'pace', homeX: 960, homeY: 3555, paceR: 48, chat: 'Doanh trại Tiểu đoàn an toàn!' },
            // Trận địa Pháo Chi Viện & Trạm Radar (SE - Khu G)
            { name: '🎯 PHÁO THỦ TRỰC', role: 'tech', x: 5160, y: 2955, angle: -2.35, baseAngle: -2.35, anim: 'scan', chat: 'Khẩu đội BM-21 Grad chờ lệnh bắn!' },
            { name: '🎯 PHÁO THỦ TRỰC', role: 'tech', x: 5640, y: 2992, angle: -2.35, baseAngle: -2.35, anim: 'scan', chat: 'Tổ hợp HIMARS nạp đủ đạn GMLRS!' },
            { name: '📡 TRẮC THỦ RADAR', role: 'comms', x: 5920, y: 3228, angle: -1.8, baseAngle: -1.8, anim: 'scan', chat: 'Radar TB1 đang quét không phận!' },
            // Bảo vệ Kho Đạn Pháo & Rocket + Kho Tên Lửa & Bom Tập (Khu G - SE)
            { name: '🛡️ GÁC KHO ĐẠN', role: 'guard', x: 5510, y: 3235, angle: Math.PI, baseAngle: Math.PI, anim: 'guard', chat: 'Khu vực Kho Đạn Pháo & Rocket — cấm lửa!' },
            { name: '🛡️ GÁC KHO TÊN LỬA', role: 'guard', x: 5510, y: 3385, angle: Math.PI, baseAngle: Math.PI, anim: 'guard', chat: 'Kho Tên lửa & Bom tập canh gác 24/24!' },
            { name: '🛡️ TUẦN TRA KHO ĐẠN', role: 'guard', x: 5660, y: 3155, angle: 0, baseAngle: 0, anim: 'pace', homeX: 5660, homeY: 3155, paceR: 95, chat: 'Kiểm tra niêm phong kho đạn an toàn!' },
            { name: '📋 THỦ KHO QUÂN KHÍ', role: 'tech', x: 5660, y: 3475, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Đủ cơ số đạn 155mm, BM-21, TOS-1A, HIMARS!' },
            // Bảo vệ Kho Xăng Dầu (SW) & Sân đỗ C-295M (East)
            { name: '🛡️ GÁC KHO XĂNG DẦU', role: 'guard', x: 1210, y: 3452, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'guard', chat: 'Kho xăng dầu thiết giáp — tuyệt đối cấm lửa!' },
            { name: '🛡️ GÁC SÂN ĐỖ C-295M', role: 'guard', x: 5555, y: 2195, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'pace', homeX: 5555, homeY: 2195, paceR: 75, chat: 'Mô hình C-295M sẵn sàng cho bài tập đổ bộ!' },
            { name: '🎯 HUẤN LUYỆN VIÊN CQB', role: 'commander', x: 2415, y: 3258, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Khu đô thị CQB: Phá tường yếu, quét sạch từng phòng!' },
            // Cán bộ quân khí & 2 lính gác Trạm Cấp Phát Vũ Khí TB1 (640, 2865)
            { name: '🎖️ CÁN BỘ QUÂN KHÍ', role: 'tech', x: 640, y: 2825, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'scan', chat: 'Mời đồng chí chọn súng & phụ kiện tại trạm!' },
            { name: '🛡️ GÁC TRẠM VŨ KHÍ', role: 'guard', x: 545, y: 2958, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'guard', chat: 'Trạm Cấp Phát Vũ Khí TB1 bảo vệ 24/24!' },
            { name: '🛡️ GÁC TRẠM VŨ KHÍ', role: 'guard', x: 735, y: 2958, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'guard', chat: 'Lưới chống UAV & bao cát sẵn sàng!' },
            // Lính gác & Đảm bảo kỹ thuật đi tuần dọc đường mòn, đường chính, khu tập & khu bếp
            { name: '🛡️ TUẦN TRA ĐƯỜNG MÒN', role: 'guard', x: 1180, y: 3120, angle: -0.7, baseAngle: -0.7, anim: 'patrol', speed: 46, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[1180, 3120], [1390, 2940], [1620, 2660], [1640, 2320], [1640, 1620]], chat: 'Tuần tra tuyến đường mòn trục Bắc–Nam!' },
            { name: '🔧 ĐẢM BẢO KỸ THUẬT', role: 'tech', x: 1120, y: 3260, angle: 0, baseAngle: 0, anim: 'patrol', speed: 40, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[1120, 3260], [1180, 3120], [1390, 2940], [1210, 3550]], chat: 'Đang kiểm tra kỹ thuật bãi xe & kho xăng dầu!' },
            { name: '📦 HẬU CẦN ĐẠN', role: 'logistics', x: 640, y: 2975, angle: 0, baseAngle: 0, anim: 'patrol', speed: 42, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[640, 2975], [920, 2680], [1220, 2560], [1420, 2760]], chat: 'Tiếp đạn từ Trạm Vũ Khí sang tuyến tập!' },
            { name: '🛡️ TUẦN TRA BÃI BẮN', role: 'guard', x: 860, y: 2480, angle: 0.2, baseAngle: 0.2, anim: 'patrol', speed: 48, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[860, 2480], [1220, 2560], [1400, 2760], [1100, 2300]], chat: 'Kiểm tra an toàn hành lang trường bắn bộ binh!' },
            { name: '🛡️ TUẦN TRA ĐƯỜNG CHÍNH', role: 'guard', x: 1580, y: 3420, angle: 0, baseAngle: 0, anim: 'patrol', speed: 52, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[1580, 3420], [2180, 3420], [2780, 3420], [3380, 3420]], chat: 'Tuần tra dọc đường trường Khu B1!' },
            { name: '🔧 KỸ THUẬT ĐƯỜNG LÁI', role: 'tech', x: 3380, y: 3420, angle: -0.3, baseAngle: -0.3, anim: 'patrol', speed: 44, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[3380, 3420], [3860, 3280], [4180, 3120], [4320, 2920]], chat: 'Kiểm tra cọc tiêu đường cua Slalom!' },
            { name: '🍲 TIẾP PHẨM BẾP', role: 'logistics', x: 1415, y: 2720, angle: 0, baseAngle: 0, anim: 'patrol', speed: 36, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[1415, 2720], [1780, 2720], [1810, 3040], [1415, 3040]], chat: 'Vận chuyển lương thực quanh khu Bếp Hoàng Cầm!' },
            { name: '🛡️ GÁC KHU HẬU CẦN', role: 'guard', x: 1360, y: 2650, angle: 1.5, baseAngle: 1.5, anim: 'patrol', speed: 44, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[1360, 2650], [1360, 3120], [1875, 3120]], chat: 'Bảo vệ vòng ngoài khu hậu cần & quân y!' },
            { name: '🔧 KỸ THUẬT MÁY BAY', role: 'tech', x: 240, y: 3460, angle: 0, baseAngle: 0, anim: 'patrol', speed: 38, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[240, 3460], [760, 3460], [760, 3760], [240, 3760]], chat: 'Bảo dưỡng trực thăng Mi-171 tại bãi đáp!' },
            { name: '🔧 KỸ THUẬT THIẾT GIÁP', role: 'tech', x: 580, y: 3160, angle: 0, baseAngle: 0, anim: 'patrol', speed: 42, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[580, 3160], [1080, 3160], [1140, 3680]], chat: 'Đảm bảo kỹ thuật cho 5 xe tăng thiết giáp!' },
            { name: '🛡️ TUẦN TRA ĐỒI CHỈ HUY', role: 'guard', x: 3340, y: 2220, angle: 1.2, baseAngle: 1.2, anim: 'patrol', speed: 45, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[3340, 2220], [3440, 2580], [3600, 2630], [3760, 2700]], chat: 'Tuần tra chân đồi Sở Chỉ Huy TB1!' },
            { name: '🛡️ TUẦN TRA BỜ SÔNG', role: 'guard', x: 2740, y: 2200, angle: 0, baseAngle: 0, anim: 'patrol', speed: 44, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[2740, 2200], [3000, 2200], [3000, 1850], [2740, 1850]], chat: 'Cảnh giới bến bơi sông Lục Nam!' },
            { name: '🛡️ TUẦN TRA LÀNG CQB', role: 'guard', x: 2380, y: 2690, angle: 0, baseAngle: 0, anim: 'patrol', speed: 46, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[2380, 2690], [2950, 2690], [2950, 3120], [2380, 3120]], chat: 'Kiểm tra an toàn thao trường đô thị CQB!' },
            { name: '🔧 KỸ THUẬT C-295M', role: 'tech', x: 5260, y: 1420, angle: 0, baseAngle: 0, anim: 'patrol', speed: 40, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[5260, 1420], [5960, 1420], [5960, 2180], [5260, 2180]], chat: 'Kiểm tra khung mô hình máy bay vận tải C-295M!' },
            { name: '🛡️ TUẦN TRA KHU G', role: 'guard', x: 4780, y: 2780, angle: 0, baseAngle: 0, anim: 'patrol', speed: 48, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[4780, 2780], [5760, 2780], [5760, 3120], [4780, 3120]], chat: 'Cảnh giới vòng ngoài trận địa pháo Khu G!' },
            { name: '📦 ĐẢM BẢO ĐẠN PHÁO', role: 'logistics', x: 5520, y: 3220, angle: -2.4, baseAngle: -2.4, anim: 'patrol', speed: 44, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[5520, 3220], [5400, 3020], [5160, 3020], [4920, 3040]], chat: 'Chuyển đạn pháo 155mm & rocket lên ụ bắn!' },
            { name: '📡 KỸ THUẬT RADAR', role: 'tech', x: 5820, y: 3220, angle: 0, baseAngle: 0, anim: 'patrol', speed: 38, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[5820, 3220], [6010, 3220], [6010, 3390], [5820, 3390]], chat: 'Hiệu chỉnh trạm radar cảnh giới Khu G!' },
            { name: '🛡️ TUẦN TRA ĐƯỜNG G-H', role: 'guard', x: 5620, y: 2720, angle: -1.57, baseAngle: -1.57, anim: 'patrol', speed: 48, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[5620, 2720], [5620, 2260]], chat: 'Tuần tra tuyến nối Khu Pháo G sang Khu C-295M!' },
            { name: '📡 KỸ SƯ UAV VIETTEL', role: 'tech', x: 860, y: 2880, angle: 0, baseAngle: 0, anim: 'patrol', speed: 36, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[860, 2880], [1072, 2880], [1280, 2880], [1280, 3010], [860, 3010]], chat: 'Kiểm tra kỹ thuật Heron, MQ-9, UAV Viettel & Tổ hợp VCM-B 1000km!' },
            { name: '🛡️ GÁC KHU UAV', role: 'guard', x: 822, y: 2998, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'scan', chat: 'Khu vực trưng bày & bảo dưỡng UAV TB1!' },
            { name: '☕ PHA CHẾ CÀ PHÊ', role: 'cook', x: 2562, y: 498, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'cook', chat: 'Cà phê phin dã chiến dưới lưới ngụy trang, mời anh em nghỉ tay!' },
            { name: '🎣 CHIẾN SĨ CÂU CÁ', role: 'guard', x: 3092, y: 650, angle: 0, baseAngle: 0, anim: 'scan', chat: 'Cá sông Lục Nam cắn câu rồi, chiều nay cải thiện bữa tối!' },
            { name: '🛡️ GÁC KHU CẮM TRẠI', role: 'guard', x: 2450, y: 650, angle: Math.PI, baseAngle: Math.PI, anim: 'patrol', speed: 38, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[2450, 440], [2450, 860], [2920, 860], [2920, 440]], chat: 'Khu cắm trại & cà phê vẫn có rào thép gai, bao cát & lưới chống UAV!' },
            { name: '🚩 AN TOÀN TRƯỜNG BẮN', role: 'commander', x: 304, y: 2376, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Kiểm tra cờ đỏ an toàn & bệ bao cát trước khi khai hỏa!' },
            // Cán bộ dẫn bắn (mũ cối, băng tay đỏ–vàng, bộ đàm, cầm cờ đỏ) & Chiến sĩ tập bắn RPK trên bệ bao cát phủ tăng bạt!
            { name: '🚩 DẪN BẮN #1', role: 'range_instructor', x: 444, y: 2384, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Nín thở nhẹ, giữ chắc đường ngắm cơ bản — thấy cờ đỏ phất lên là điểm xạ!' },
            { name: '🎯 TẬP BẮN RPK #1', role: 'shooter_trainee', x: 410, y: 2382, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'guard', chat: 'Rõ thưa cán bộ! Chân chống RPK đã tì chắc lên bệ bao cát phủ tăng bạt!' },
            { name: '🚩 DẪN BẮN #2', role: 'range_instructor', x: 624, y: 2384, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Chỉnh lại vai tì báng súng, bóp cò êm tay kẻo giật nòng nhé chiến sĩ!' },
            { name: '🎯 TẬP BẮN RPK #2', role: 'shooter_trainee', x: 590, y: 2382, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'guard', chat: 'Đang lấy đường ngắm vào bia số 4 cự ly 200m!' },
            { name: '🚩 DẪN BẮN #3', role: 'range_instructor', x: 1104, y: 2386, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'patrol', speed: 30, wpIdx: 1, wpDir: 1, pauseT: 2.2, waypoints: [[1104, 2386], [1338, 2386]], chat: 'Bệ bắn #4 và #5 kiểm tra an toàn súng, hết đạn nhớ tháo hộp tiếp đạn trước khi đứng dậy!' },
            { name: '🎯 TẬP BẮN RPK #3', role: 'shooter_trainee', x: 1070, y: 2382, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'guard', chat: 'Có cán bộ dẫn bắn kèm ngay bên cạnh nên bắn điểm xạ rất chắc tay!' },
            { name: '🔧 LÍNH DỰNG BIA #1', role: 'target_setter', setterId: 'setter_1', x: 332, y: 2390, homeX: 332, homeY: 2390, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'guard', chat: 'Hễ hạ sạch bia là hai anh em tôi chạy ra dựng lại toàn bộ Bia Số 4 trong tích tắc!' },
            { name: '🔧 LÍNH DỰNG BIA #2', role: 'target_setter', setterId: 'setter_2', x: 1380, y: 2390, homeX: 1380, homeY: 2390, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'guard', chat: 'Tôi phụ trách cánh Đông — phối hợp cùng đồng đội dựng lại bia cực nhanh!' },
            { name: '🥬 CHIẾN SĨ TĂNG GIA', role: 'cook', x: 655, y: 1296, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'patrol', speed: 28, wpIdx: 0, wpDir: 1, pauseT: 0, waypoints: [[555, 1296], [765, 1296]], chat: 'Vườn rau sạch trên đồi chắn đạn, xanh mướt phục vụ anh em!' },
            { name: '🐟 CHĂM SÓC AO CÁ', role: 'logistics', x: 1032, y: 1375, angle: Math.PI, baseAngle: Math.PI, anim: 'cook', chat: 'Ao cá tăng gia trên đồi đá — chiều nay có cá tươi cải thiện!' },
            { name: '🛡️ GÁC CỔNG BIỆT THỰ (TÂY)', role: 'guard', noFlashlight: true, x: 2268, y: 3540, angle: Math.PI, baseAngle: Math.PI, anim: 'patrol', speed: 42, wpIdx: 1, wpDir: 1, pauseT: 0, waypoints: [[2268, 3540], [1920, 3540], [2268, 3540]], chat: 'Tuần tra Cổng Chính & tường rào Bắc Khu Biệt Thự 24/7!' },
            { name: '🛡️ GÁC CỔNG BIỆT THỰ (ĐÔNG)', role: 'guard', noFlashlight: true, x: 2412, y: 3540, angle: 0, baseAngle: 0, anim: 'patrol', speed: 42, wpIdx: 1, wpDir: 1, pauseT: 0, waypoints: [[2412, 3540], [2760, 3540], [2412, 3540]], chat: 'Kiểm soát an ninh vòng ngoài Khu Biệt Thự Chỉ Huy 24/7!' },
            { name: '🛡️ TUẦN TRA SÂN TRONG (TÂY)', role: 'guard', noFlashlight: true, x: 1885, y: 3622, angle: 0, baseAngle: 0, anim: 'patrol', speed: 46, wpIdx: 1, wpDir: 1, pauseT: 0, waypoints: [[1885, 3622], [2290, 3622], [2175, 3878], [1885, 3878]], chat: 'Tuần tra sân trong quanh Biệt Thự Chỉ Huy #1!' },
            { name: '🛡️ TUẦN TRA SÂN TRONG (ĐÔNG)', role: 'guard', noFlashlight: true, x: 2795, y: 3622, angle: Math.PI, baseAngle: Math.PI, anim: 'patrol', speed: 46, wpIdx: 1, wpDir: 1, pauseT: 0, waypoints: [[2795, 3622], [2390, 3622], [2505, 3878], [2795, 3878]], chat: 'Tuần tra sân trong quanh Biệt Thự Chỉ Huy #2!' },
            { name: '🛡️ TUẦN TRA VÒNG NGOÀI (NAM)', role: 'guard', x: 1880, y: 3940, angle: 0, baseAngle: 0, anim: 'patrol', speed: 48, wpIdx: 1, wpDir: 1, pauseT: 0, waypoints: [[1880, 3940], [2340, 3940], [2800, 3940]], chat: 'Cảnh giới hàng rào dây thép gai phía Nam Khu Biệt Thự!' },
            // Tốp lính gác tuần tra vòng ngoài Khu F1 (Tác xạ MLRS) & Khu F2 (Bãi Ném Bom B-52 / Tu-160)
            { name: '🛡️ TUẦN TRA KHU F1 (TÂY)', role: 'guard', x: 3690, y: 2340, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'patrol', speed: 48, wpIdx: 1, wpDir: 1, pauseT: 0, waypoints: [[3690, 2340], [3690, 1820], [3690, 1250]], chat: 'Cảnh giới hành lang phía Tây bãi tác xạ MLRS Khu F1!' },
            { name: '🛡️ TUẦN TRA KHU F1 (BẮC–ĐÔNG)', role: 'guard', x: 3780, y: 1225, angle: 0, baseAngle: 0, anim: 'patrol', speed: 50, wpIdx: 1, wpDir: 1, pauseT: 0, waypoints: [[3780, 1225], [4440, 1225], [5110, 1225], [5110, 1820], [5110, 2380]], chat: 'Tuần tra tuyến ngăn cách giữa Khu F1 và Bãi Ném Bom F2!' },
            { name: '🛡️ TUẦN TRA BÃI BOM F2 (TÂY)', role: 'guard', x: 4045, y: 1050, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'patrol', speed: 48, wpIdx: 1, wpDir: 1, pauseT: 0, waypoints: [[4045, 1050], [4045, 640], [4045, 220]], chat: 'Kiểm tra an toàn vòng ngoài phía Tây bãi ném bom B-52!' },
            { name: '🛡️ TUẦN TRA BÃI BOM F2 (BẮC)', role: 'guard', x: 4140, y: 175, angle: 0, baseAngle: 0, anim: 'patrol', speed: 52, wpIdx: 1, wpDir: 1, pauseT: 0, waypoints: [[4140, 175], [5080, 175], [6040, 175]], chat: 'Cảnh giới vòng rào phía Bắc Khu F2!' },
            { name: '🛡️ TUẦN TRA BÃI BOM F2 (ĐÔNG)', role: 'guard', x: 6105, y: 260, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'patrol', speed: 50, wpIdx: 1, wpDir: 1, pauseT: 0, waypoints: [[6105, 260], [6105, 700], [6105, 1135], [5480, 1135]], chat: 'Tuần tra rìa Đông–Nam Khu F2 tiếp giáp sân C-295M!' },
            // Lính đứng canh bên trong hầm dã chiến & dưới các tấm lưới ngụy trang chống UAV
            { name: '🛡️ GÁC HẦM CHỈ HUY', role: 'guard', x: 2045, y: 1615, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'scan', chat: 'Canh gác trong Hầm Chỉ Huy dưới lưới ngụy trang chống UAV!' },
            { name: '🛡️ GÁC CÔNG SỰ BÊ TÔNG', role: 'guard', x: 2465, y: 1615, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'scan', chat: 'Công sự bê tông kiên cố — sẵn sàng trực chiến!' },
            { name: '🛡️ GÁC HẦM CỐI 82mm', role: 'guard', x: 1920, y: 2382, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Trực chiến tại hầm hào & trận địa cối 82mm!' },
            { name: '🛡️ GÁC HẦM TRÚ ẨN', role: 'guard', x: 2490, y: 2382, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Hầm trú ẩn đào dã chiến an toàn tuyệt đối!' },
            { name: '🛡️ GÁC Ụ SÚNG NGỤY TRANG', role: 'guard', x: 1750, y: 2030, angle: Math.PI, baseAngle: Math.PI, anim: 'scan', chat: 'Canh gác ụ súng dưới lưới ngụy trang phía Tây!' },
            { name: '🛡️ GÁC CHỐT NGỤY TRANG', role: 'guard', x: 2710, y: 2030, angle: 0, baseAngle: 0, anim: 'scan', chat: 'Chốt gác ngụy trang cảnh giới bờ sông Lục Nam!' },
            { name: '🛡️ GÁC LÁN VEN ĐƯỜNG', role: 'guard', x: 2205, y: 3281, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'scan', chat: 'Chốt ngụy trang kiểm soát tuyến Đường Trường B1!' },
            { name: '🛡️ GÁC CHỐT KIỂM SOÁT', role: 'guard', x: 2842, y: 3569, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Kiểm soát an toàn cầu Sông Lục Nam!' },
            { name: '🛡️ GÁC Ụ ĐƯỜNG CUA', role: 'guard', x: 4445, y: 3118, angle: Math.PI, baseAngle: Math.PI, anim: 'scan', chat: 'Trực gác ụ ngụy trang theo dõi bài lái Đường Cua Slalom!' },
            { name: '🛡️ GÁC CHÂN NÚI', role: 'guard', x: 1428, y: 1412, angle: -Math.PI / 4, baseAngle: -Math.PI / 4, anim: 'scan', chat: 'Trạm gác chân núi Khu E bảo vệ đường lên Đỉnh 500m!' },
            { name: '🎣 CÂU CÁ BỜ ĐÔNG', role: 'logistics', x: 3322, y: 1384, angle: Math.PI, baseAngle: Math.PI, anim: 'scan', chat: 'Góc bờ Đông sông Lục Nam yên tĩnh, cá chép cắn câu đều lắm!' },
            // Lính canh & Trắc thủ trực chiến tại Trạm Radar Căn Cứ và Trạm Thông Tin Liên Lạc (dưới lưới ngụy trang!)
            { name: '📡 TRẮC THỦ RADAR', role: 'tech', x: 3588, y: 1712, angle: Math.PI, baseAngle: Math.PI, anim: 'scan', chat: 'Trạm Radar Căn Cứ đã lên bờ, ngụy trang lưới chống UAV kín mít!' },
            { name: '🛡️ GÁC TRẠM RADAR', role: 'guard', x: 3502, y: 1690, angle: Math.PI, baseAngle: Math.PI, anim: 'patrol', speed: 36, wpIdx: 1, wpDir: 1, pauseT: 0, waypoints: [[3502, 1645], [3502, 1755]], chat: 'Bảo vệ 24/7 khu vực Trạm Radar Căn Cứ bờ Đông!' },
            { name: '📻 CHIẾN SĨ THÔNG TIN', role: 'comms', x: 3590, y: 1945, angle: Math.PI, baseAngle: Math.PI, anim: 'scan', chat: 'Trạm Thông Tin Liên Lạc đảm bảo sóng thông suốt toàn TB1!' },
            { name: '🛡️ GÁC TRẠM THÔNG TIN', role: 'guard', x: 3502, y: 1930, angle: Math.PI, baseAngle: Math.PI, anim: 'patrol', speed: 36, wpIdx: 1, wpDir: 1, pauseT: 0, waypoints: [[3502, 1875], [3502, 1985]], chat: 'Cảnh giới Trạm Thông Tin Liên Lạc — tuyệt đối không để lộ vị trí!' },
            // Tổ Trinh sát & Gác Điểm Cao 500m (Đỉnh Núi Đá Khu E)
            { name: '🔭 TRINH SÁT ĐỈNH 500m', role: 'spotter', x: 1218, y: 416, angle: 0.4, baseAngle: 0.4, anim: 'scan', chat: 'Từ Điểm Cao 500m bao quát toàn bộ Trường bắn TB1 và sông Lục Nam!' },
            { name: '🛡️ GÁC ĐỈNH 500m', role: 'guard', x: 1138, y: 446, angle: 1.5, baseAngle: 1.5, anim: 'scan', chat: 'Chúc mừng anh em chinh phục Điểm Cao 500m! Gió trên này mát lắm!' },
            // Chiến sĩ nghỉ ngơi, uống cà phê, ngồi lửa trại & câu cá tại Khu Cắm Trại Đông Khu E
            { name: '☕ NGHỈ UỐNG CÀ PHÊ', role: 'cook', x: 2525, y: 552, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Ly cà phê phin giữa thao trường ngon hết sẩy anh em ạ!' },
            { name: '☕ NGHỈ UỐNG CÀ PHÊ', role: 'logistics', x: 2665, y: 552, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Tập xong ngồi dưới lưới chống UAV hóng gió sông mát thật!' },
            { name: '🎸 HÁT LỬA TRẠI', role: 'cook', x: 2612, y: 725, angle: 0, baseAngle: 0, anim: 'cook', chat: 'Hành quân xa dẫu có nhiều gian khổ... anh em hát theo nào!' },
            { name: '🏕️ CHIẾN SĨ CẮM TRẠI', role: 'logistics', x: 2678, y: 725, angle: Math.PI, baseAngle: Math.PI, anim: 'scan', chat: 'Ngồi sưởi lửa trại nghe đàn guitar quên hết mệt mỏi!' },
            { name: '🏕️ CHIẾN SĨ CẮM TRẠI', role: 'tech', x: 2645, y: 758, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Tối nay trực xong nhớ chừa cho tôi phần cá nướng nhé!' },
            { name: '🎣 CHIẾN SĨ CÂU CÁ #2', role: 'logistics', x: 3092, y: 676, angle: 0, baseAngle: 0, anim: 'scan', chat: 'Sông Lục Nam nhiều cá trôi với cá chép lắm, giật mỏi tay!' },
            // Tổ Huấn Luyện Bơi Vượt Sông Lục Nam (1 HLV trên bờ + 3 chiến sĩ đang bơi thực tế có phao cam & sóng nước!)
            { name: '📣 HLV BƠI VƯỢT SÔNG', role: 'commander', x: 3022, y: 2135, angle: 0.25, baseAngle: 0.25, anim: 'scan', chat: 'Giữ nhịp thở đều, quạt tay mạnh vào — tuyệt đối không bỏ phao tập bơi!' },
            { name: '🏊 HỌC BƠI #1', role: 'swimmer', x: 3115, y: 2150, angle: 0, baseAngle: 0, anim: 'patrol', speed: 24, wpIdx: 1, wpDir: 1, pauseT: 0, waypoints: [[3115, 2150], [3225, 2150]], chat: 'Bơi ếch vượt sông Lục Nam nước mát rượi luôn đồng chí ơi!' },
            { name: '🏊 HỌC BƠI #2', role: 'swimmer', x: 3220, y: 2205, angle: Math.PI, baseAngle: Math.PI, anim: 'patrol', speed: 22, wpIdx: 1, wpDir: 1, pauseT: 0, waypoints: [[3220, 2205], [3110, 2205]], chat: 'May mà có phao cam quân dụng đeo hông, bơi sang bờ kia khỏe re!' },
            { name: '🏊 HỌC BƠI #3', role: 'swimmer', x: 3125, y: 790, angle: 0.3, baseAngle: 0.3, anim: 'patrol', speed: 23, wpIdx: 1, wpDir: 1, pauseT: 0, waypoints: [[3125, 790], [3225, 830]], chat: 'Tập bơi gần bến câu cá vừa rèn thể lực vừa canh cá cắn câu!' },
            // Giám khảo Tháp Lái Xe Slalom & Tổ Huấn Luyện Binh Chủng Hóa Học (Phòng Hóa CBRN)
            { name: '🚩 GIÁM KHẢO LÁI XE', role: 'commander', x: 3829, y: 3162, angle: 0.4, baseAngle: 0.4, anim: 'scan', chat: 'Bấm giờ bài 2 Đường Cua Slalom — ôm cua gọn đừng chạm cọc tiêu nhé!' },
            { name: '☣️ TRINH SÁT HÓA HỌC #1', role: 'cbrn_recon', x: 3720, y: 3832, angle: 0, baseAngle: 0, anim: 'patrol', speed: 36, wpIdx: 1, wpDir: 1, pauseT: 1.8, waypoints: [[3720, 3832], [3980, 3826], [4260, 3838]], chat: 'Máy đo phóng xạ DP-5V báo 0.42 R/h — đánh dấu ranh giới vùng nhiễm độc!' },
            { name: '☢️ ĐO PHÓNG XẠ #2', role: 'cbrn_recon', x: 4260, y: 3856, angle: Math.PI, baseAngle: Math.PI, anim: 'patrol', speed: 34, wpIdx: 1, wpDir: 1, pauseT: 2.0, waypoints: [[4260, 3856], [3980, 3852], [3720, 3856]], chat: 'Đang lấy mẫu đất nhiễm chất độc hóa học giả định và cắm cờ tam giác vàng!' },
            // Bài tập 1: Đeo mặt nạ phòng độc vượt Buồng Khí Độc CS -> chạy sang Giàn Phun Tẩy Xạ!
            { name: '🎓 HLV BUỒNG KHÍ CS', role: 'commander', x: 3742, y: 3738, angle: -2.2, baseAngle: -2.2, anim: 'scan', chat: 'Kiểm tra kín mặt nạ MV-5! Vào buồng khí độc CS giữ nhịp thở đều rồi ra giàn phun tẩy xạ!' },
            { name: '🎭 TẬP KHÍ ĐỘC CS #1', role: 'cbrn_hazmat', x: 3690, y: 3732, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'patrol', speed: 42, wpIdx: 1, wpDir: 1, pauseT: 2.2, waypoints: [[3690, 3732], [3690, 3648], [3690, 3732], [3910, 3726], [3910, 3655], [3910, 3726]], chat: 'Đã đeo kín mặt nạ phòng độc — vào buồng khí CS rồi sang giàn phun khử độc!' },
            { name: '🎭 TẬP KHÍ ĐỘC CS #2', role: 'cbrn_hazmat', x: 3910, y: 3655, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'patrol', speed: 40, wpIdx: 1, wpDir: 1, pauseT: 2.0, waypoints: [[3910, 3655], [3910, 3726], [3690, 3732], [3690, 3648], [3690, 3732], [3910, 3726]], chat: 'Qua giàn phun tẩy xạ mát rượi — khử sạch hơi cay CS trong 5 giây!' },
            // Bài tập 2: Vận hành vòi phun áp lực từ xe tiêu độc ARS-14
            { name: '🚿 PHUN TIÊU ĐỘC ARS-14', role: 'cbrn_decon', x: 4058, y: 3668, angle: Math.PI, baseAngle: Math.PI, anim: 'scan', chat: 'Phun dung dịch tiêu độc áp lực cao từ xe ARS-14 rửa sạch xe thiết giáp & bộ binh!' },
            // Bài tập 3: Luyện mặc khí tài phòng da L1 & đeo mặt nạ bấm giờ trước Kho Khí Tài
            { name: '🎓 HLV KHÍ TÀI L1', role: 'commander', x: 4338, y: 3752, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Báo động hóa học! 9 giây đeo mặt nạ, 3 phút mặc kín bộ khí tài phòng da L1!' },
            { name: '🦺 TẬP KHÍ TÀI L1 #1', role: 'cbrn_hazmat', x: 4306, y: 3726, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'cook', chat: 'Đang bấm giờ mặc kín bộ khí tài phòng da L1 & kiểm tra van thở mặt nạ!' },
            { name: '🦺 TẬP KHÍ TÀI L1 #2', role: 'cbrn_hazmat', x: 4370, y: 3726, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'cook', chat: 'Mặt nạ kín khít, găng tay cao su xong — sẵn sàng vào vùng nhiễm độc!' },
            { name: '🚿 TIÊU ĐỘC PHÒNG HÓA', role: 'logistics', x: 3972, y: 3670, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'scan', chat: 'Xe tiêu độc ARS-14 và giàn phun tẩy xạ sẵn sàng rửa sạch xe thiết giáp!' },
            { name: '🛡️ GÁC KHU PHÒNG HÓA', role: 'guard', x: 3944, y: 3570, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Khu vực huấn luyện Phòng Hóa CBRN — đeo mặt nạ phòng độc trước khi vào buồng CS!' },
            // Tổ Gác Tiêu Chuẩn 3 Người — Trạm Gác Đông Nam Khu G (hầm hào, bao cát, lưới ngụy trang, rào thép gai!)
            { name: '🛡️ TỔ TRƯỞNG GÁC ĐÔNG NAM', role: 'guard', x: 5842, y: 3616, angle: 0.75, baseAngle: 0.75, anim: 'scan', chat: 'Tổ gác tiêu chuẩn 3 người trực 24/24 chốt chặn góc Đông Nam Khu G!' },
            { name: '🛡️ GÁC HẦM HÀO ĐÔNG NAM', role: 'guard', x: 5992, y: 3618, angle: 0.35, baseAngle: 0.35, anim: 'scan', chat: 'Công sự hầm hào, bao cát 2 lớp và lưới chống UAV sẵn sàng cảnh giới!' },
            { name: '🛡️ TUẦN TRA GÓC ĐÔNG NAM', role: 'guard', x: 5668, y: 3722, angle: 0, baseAngle: 0, anim: 'patrol', speed: 40, wpIdx: 1, wpDir: 1, pauseT: 1.5, waypoints: [[5668, 3722], [5840, 3736], [6012, 3728], [5840, 3736]], chat: 'Tuần tra dọc chiến hào zic-zac và hàng rào dây thép gai phía Nam Khu G!' },
            // Tổ Gác Tiêu Chuẩn 3 Người — Trạm Gác Tây Bắc Chân Núi (hầm hào, bao cát 2 lớp, lưới ngụy trang, rào thép gai!)
            { name: '🛡️ TỔ TRƯỞNG GÁC TÂY BẮC', role: 'guard', x: 280, y: 1024, angle: -2.4, baseAngle: -2.4, anim: 'scan', chat: 'Tổ gác 3 người chốt giữ chân núi Tây Bắc — kiểm soát chặt vành đai phía Tây Đỉnh 500m!' },
            { name: '🛡️ GÁC HẦM HÀO TÂY BẮC', role: 'guard', x: 412, y: 1026, angle: -1.9, baseAngle: -1.9, anim: 'scan', chat: 'Công sự ngụy trang chân núi kín đáo, quan sát tốt cả sườn núi lẫn khu tăng gia!' },
            { name: '🛡️ TUẦN TRA CHÂN NÚI TÂY BẮC', role: 'guard', x: 136, y: 1098, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'patrol', speed: 40, wpIdx: 1, wpDir: 1, pauseT: 1.5, waypoints: [[136, 1098], [136, 944], [322, 948], [448, 940]], chat: 'Tuần tra dọc chiến hào zic-zac và hàng rào dây thép gai góc Tây Bắc chân núi!' },
            // 2 Chỉ huy điều phối tập lái xe tăng T-54B & xe bọc thép BMP-1 vượt 3 hầm hào chống tăng Khu D!
            { name: '🚩 CHỈ HUY LÁI TĂNG', role: 'range_instructor', x: 1978, y: 2138, angle: 0, baseAngle: 0, anim: 'scan', chat: 'T-54B giữ đều ga số 1, lấy thẳng vuông góc thành hào chống tăng rồi mới vượt!' },
            { name: '🚩 ĐIỀU PHỐI VƯỢT HÀO', role: 'range_instructor', x: 2482, y: 1962, angle: Math.PI, baseAngle: Math.PI, anim: 'scan', chat: 'BMP-1 chú ý giữ tốc độ ổn định, không đánh lái gấp khi xích đang bắc ngang miệng hào!' },
            // Huấn luyện thao tác kíp pháo thủ trên cả 4 ụ pháo Khu G (155mm, BM-21, TOS-1A, HIMARS)
            { name: '🚩 KHẨU ĐỘI TRƯỞNG PHÁO', role: 'range_instructor', x: 5280, y: 2992, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'scan', chat: 'Chú ý! Hướng 28-40, tầm 155! Kíp pháo thủ thao tác quay tầm & nạp đạn khẩn trương!' },
            { name: '🎯 PHÁO THỦ 155mm', role: 'arty_crew', x: 4892, y: 2928, angle: -0.3, baseAngle: -0.3, anim: 'cook', chat: 'Đang lấy phần tử bắn, quay tầm – hướng trên pháo lựu 155mm!' },
            { name: '🔧 NẠP ĐẠN 155mm', role: 'arty_loader', x: 4950, y: 2956, angle: -2.2, baseAngle: -2.2, anim: 'patrol', speed: 28, wpIdx: 1, wpDir: 1, pauseT: 1.3, waypoints: [[4954, 2962], [4930, 2932]], chat: 'Ôm đạn pháo 155mm nạp vào khóa nòng — chuẩn bị khai hỏa!' },
            { name: '🎯 TRẮC THỦ BM-21', role: 'arty_crew', x: 5130, y: 2884, angle: 0.1, baseAngle: 0.1, anim: 'cook', chat: 'Đang hiệu chỉnh góc tầm giàn phóng 40 nòng BM-21 Grad!' },
            { name: '🚀 NẠP ROCKET GRAD', role: 'arty_loader', x: 5192, y: 2926, angle: -2.1, baseAngle: -2.1, anim: 'patrol', speed: 28, wpIdx: 1, wpDir: 1, pauseT: 1.4, waypoints: [[5196, 2934], [5172, 2894]], chat: 'Huấn luyện nạp quả rocket 122mm vào ống phóng BM-21 đúng quy trình an toàn!' },
            { name: '🎯 TRẮC THỦ TOS-1A', role: 'arty_crew', x: 5370, y: 2884, angle: 0.1, baseAngle: 0.1, anim: 'cook', chat: 'Kiểm tra bệ phóng tên lửa nhiệt áp TOS-1A & góc bắn!' },
            { name: '🔥 NẠP ĐẠN TOS-1A', role: 'arty_loader', x: 5432, y: 2926, angle: -2.1, baseAngle: -2.1, anim: 'patrol', speed: 26, wpIdx: 1, wpDir: 1, pauseT: 1.5, waypoints: [[5436, 2934], [5412, 2894]], chat: 'Nạp đạn nhiệt áp 220mm lên bệ TOS-1A — thao tác chuẩn xác!' },
            { name: '📡 KỸ THUẬT HIMARS', role: 'arty_crew', x: 5610, y: 2926, angle: 0.1, baseAngle: 0.1, anim: 'cook', chat: 'Đang nhập tọa độ GPS mục tiêu vào hệ thống điều khiển hỏa lực M142 HIMARS!' },
            // Tổ Huấn Luyện Tải Đạn Pháo & Rocket (chạy tiếp tế liên tục từ Kho Đạn lên 4 ụ pháo!)
            { name: '📦 TẢI ĐẠN PHÁO #1', role: 'ammo_hauler', x: 5520, y: 3220, angle: -2.4, baseAngle: -2.4, anim: 'patrol', speed: 46, wpIdx: 1, wpDir: 1, pauseT: 1.4, waypoints: [[5530, 3230], [5260, 3120], [4955, 2972]], chat: 'Huấn luyện tải hòm đạn pháo 155mm từ Kho Đạn lên ụ bắn số 1!' },
            { name: '📦 TẢI ĐẠN ROCKET #2', role: 'ammo_hauler', x: 5390, y: 3060, angle: -2.1, baseAngle: -2.1, anim: 'patrol', speed: 48, wpIdx: 1, wpDir: 1, pauseT: 1.4, waypoints: [[5530, 3230], [5340, 3040], [5192, 2942]], chat: 'Tiếp đạn rocket 122mm cho khẩu đội BM-21 Grad không để gián đoạn hỏa lực!' },
            { name: '📦 TẢI ĐẠN TÊN LỬA #3', role: 'ammo_hauler', x: 5550, y: 3090, angle: -1.4, baseAngle: -1.4, anim: 'patrol', speed: 46, wpIdx: 1, wpDir: 1, pauseT: 1.4, waypoints: [[5530, 3230], [5560, 3055], [5432, 2942], [5635, 2975]], chat: 'Vận chuyển đạn nhiệt áp TOS-1A & pod đạn HIMARS từ kho ra trận địa!' },
            // Đoàn 1: Sĩ quan hướng dẫn & 3 Học viên UAV / Tên lửa nghiên cứu tại Khu Trưng Bày UAV & VCM-B (Đông Bắc Khu A)
            { name: '🎓 SĨ QUAN HƯỚNG DẪN UAV', role: 'commander', leaderId: 'tour_uav', x: 910, y: 2862, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'patrol', speed: 34, wpIdx: 1, wpDir: 1, pauseT: 3.0, waypoints: [[910, 2862], [1072, 2862], [1235, 2862], [1235, 3008], [1072, 3008], [910, 3008]], chat: 'Các đồng chí học viên ghi chép kỹ thông số Heron 1, MQ-9, VU-MALE, VU-R70, VU-C2 và tổ hợp VCM-B 1000km!' },
            { name: '📘 HỌC VIÊN UAV #1', role: 'cadet', followLeader: 'tour_uav', formOffX: -22, formOffY: 16, x: 888, y: 2878, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'follow', chat: 'Ghi chép cấu hình cánh nâng & cảm biến quang điện tử trên UAV Viettel VU-MALE!' },
            { name: '📘 HỌC VIÊN UAV #2', role: 'cadet', followLeader: 'tour_uav', formOffX: 0, formOffY: 22, x: 910, y: 2884, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'follow', chat: 'Tổ hợp tên lửa đất đối biển VCM-B 8×8 của Viettel thiết kế rất gọn và hiện đại!' },
            { name: '📘 HỌC VIÊN UAV #3', role: 'cadet', followLeader: 'tour_uav', formOffX: 22, formOffY: 16, x: 932, y: 2878, angle: -Math.PI / 2, baseAngle: -Math.PI / 2, anim: 'follow', chat: 'So sánh trực quan sải cánh MQ-9 Reaper và IAI Heron 1 ngoài thực địa dễ hiểu hẳn!' },
            // Đoàn 2: Giảng viên & 3 Học viên Trường Sĩ Quan Không Quân nghiên cứu Trực thăng Ka-28 & Mi-171 (Tây Nam Khu A)
            { name: '✈️ GIẢNG VIÊN SQ KHÔNG QUÂN', role: 'commander', leaderId: 'tour_af', x: 280, y: 3532, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'patrol', speed: 34, wpIdx: 1, wpDir: 1, pauseT: 3.2, waypoints: [[280, 3532], [280, 3732], [455, 3518], [652, 3532], [652, 3732]], chat: 'Đoàn học viên Trường Sĩ Quan Không Quân chú ý cấu trúc cánh quạt đồng trục Ka-28 và khoang vận tải Mi-171!' },
            { name: '✈️ HV SQ KHÔNG QUÂN #1', role: 'cadet', followLeader: 'tour_af', formOffX: -24, formOffY: -12, x: 256, y: 3520, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'follow', chat: 'Cụm cánh quạt đồng trục ngược chiều của Ka-28 Săn ngầm giúp máy bay rất gọn khi đỗ tàu!' },
            { name: '✈️ HV SQ KHÔNG QUÂN #2', role: 'cadet', followLeader: 'tour_af', formOffX: 0, formOffY: -20, x: 280, y: 3512, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'follow', chat: 'Đang nghiên cứu hệ thống động cơ đôi TV3-117 và càng đáp của trực thăng đa năng Mi-171!' },
            { name: '✈️ HV SQ KHÔNG QUÂN #3', role: 'cadet', followLeader: 'tour_af', formOffX: 24, formOffY: -12, x: 304, y: 3520, angle: Math.PI / 2, baseAngle: Math.PI / 2, anim: 'follow', chat: 'Đi thực tế thao trường TB1 cùng giảng viên Trường Sĩ Quan Không Quân quá bổ ích!' }
        ] : [],
        artLoadout: (document.getElementById('art-loadout-select') && document.getElementById('art-loadout-select').value) || 'art_155',
        casLoadout: (document.getElementById('cas-loadout-select') && document.getElementById('cas-loadout-select').value) || 'su30_bomb',
        targetingSupport: null, // 'uav' | 'artillery' | 'cas'
        alarmsCount: 0,
        reinforcementWavesCalled: 0,
        maxReinforcementWaves: 2,
        isDefense: !!m.isDefense,
        defenseType: m.defenseType || null,
        defenseWave: m.isDefense ? 1 : 0,
        defenseTotalWaves: m.totalWaves || 0,
        defenseWaveTimer: m.isDefense ? 12 : 0,
        defenseSurviveTarget: (m.defenseType === 'survive') ? (defenseSurviveMins * 60) : 0,
        defenseVip: m.defenseVip ? { ...m.defenseVip, captureProgress: 0, maxCapture: 6.5, abducted: false } : null,
        defenseSpawnSeq: 1,
        traitorsRevealed: false,
        carrierSunk: false,
        antiShipMissiles: [],
        flagPole: m.flagPole ? { ...m.flagPole, progress: 0, raised: false } : null,
        shakeTimer: 0,
        shakeIntensity: 0,
        walls: m.walls.map(w => ({ ...w })),
        c4Targets: (m.c4Targets || []).map(t => ({ ...t, destroyed: false })),
        intels: (m.intels || []).map(it => ({ ...it, hacked: false, progress: 0 })),
        breakers: (m.breakers || []).map(b => ({ ...b, disabled: false })),
        cameras: (m.cameras || []).map(c => ({ ...c, angle: c.baseAngle, active: true, empTimer: 0, suspicion: 0, alertTimer: 0 })),
        lasers: (m.lasers || []).map(l => ({ ...l, active: true, empTimer: 0, alertCd: 0 })),
        barrels: (m.barrels || []).map(b => ({ ...b, exploded: false })),
        tunnels: (m.tunnels || []).map(t => ({ ...t })),
        vantagePoints: (m.vantagePoints || []).map(v => ({ ...v, ropeDeployed: false, ropeAngle: Math.PI * 0.62 })),
        mgNests: (() => {
            if (m.mgNests && m.mgNests.length) {
                return m.mgNests.map(n => ({
                    ...n, angle: n.angle != null ? n.angle : -Math.PI / 2,
                    gunnerId: null, ammo: n.maxAmmo || 240, maxAmmo: n.maxAmmo || 240, muzzleFlash: 0
                }));
            }
            if (m.isDefense && m.extraction) {
                // Auto-deploy 4 sandbagged 12.7mm emplacements around the defense perimeter for other defense maps (OP-17, 18, 19, 23, 31)!
                const cx = m.extraction.x, cy = m.extraction.y;
                const offs = [
                    { dx: -240, dy: -220, ang: -Math.PI * 0.75, lbl: 'Ụ 12.7mm TÂY BẮC' },
                    { dx: 240,  dy: -220, ang: -Math.PI * 0.25, lbl: 'Ụ 12.7mm ĐÔNG BẮC' },
                    { dx: -240, dy: 220,  ang: Math.PI * 0.75,  lbl: 'Ụ 12.7mm TÂY NAM' },
                    { dx: 240,  dy: 220,  ang: Math.PI * 0.25,  lbl: 'Ụ 12.7mm ĐÔNG NAM' }
                ];
                return offs.map((o, idx) => ({
                    id: `mg_auto_${m.id}_${idx}`,
                    x: clamp(cx + o.dx, 140, (m.worldW || 1400) - 140),
                    y: clamp(cy + o.dy, 140, (m.worldH || 900) - 140),
                    angle: o.ang, label: o.lbl,
                    gunnerId: null, ammo: 240, maxAmmo: 240, muzzleFlash: 0
                }));
            }
            return [];
        })(),
        baseStations: (() => {
            if (m.isTutorial) return [];
            // Curated iconic coordinates for mega island & airfield maps (OP-29..OP-35)
            const curated = {
                29: [
                    { type: 'radar', x: 3420, y: 1980, label: '📡 TRẠM RADAR ĐÔNG A3' },
                    { type: 'comms', x: 1560, y: 2240, label: '📻 TRẠM THÔNG TIN LIÊN LẠC A3' }
                ],
                30: [
                    { type: 'radar', x: 1520, y: 1380, label: '📡 TRẠM RADAR ĐẢO A4' },
                    { type: 'comms', x: 3120, y: 1560, label: '📻 TRẠM THÔNG TIN LIÊN LẠC A4' }
                ],
                31: [
                    { type: 'radar', x: 1540, y: 1360, label: '📡 TRẠM RADAR PHÒNG THỦ A5' },
                    { type: 'comms', x: 2940, y: 1540, label: '📻 TRẠM THÔNG TIN LIÊN LẠC A5' }
                ],
                32: [
                    { type: 'radar', x: 1740, y: 780,  label: '📡 TRẠM RADAR SÂN BAY SLATINA' },
                    { type: 'comms', x: 3320, y: 1260, label: '📻 TRẠM THÔNG TIN LIÊN LẠC SLATINA' }
                ],
                33: [
                    { type: 'radar', x: 2910, y: 810,  label: '📡 TRẠM RADAR VÒNG CUNG A6' },
                    { type: 'comms', x: 1340, y: 3050, label: '📻 TRẠM THÔNG TIN LIÊN LẠC A6' }
                ],
                34: [
                    { type: 'radar', x: 2560, y: 980,  label: '📡 TRẠM RADAR PHÁO ĐÀI A7' },
                    { type: 'comms', x: 3820, y: 1840, label: '📻 TRẠM THÔNG TIN LIÊN LẠC A7' }
                ],
                35: [
                    { type: 'radar', x: 1340, y: 1780, label: '📡 TRẠM RADAR PHÒNG KHÔNG A8' },
                    { type: 'comms', x: 3470, y: 1140, label: '📻 TRẠM THÔNG TIN LIÊN LẠC A8' }
                ],
                36: [
                    { type: 'radar', x: 4480, y: 960,  label: '📡 TRẠM RADAR CAO NGUYÊN ZAGROS' },
                    { type: 'comms', x: 5120, y: 1860, label: '📻 TRẠM THÔNG TIN LIÊN LẠC ZAGROS' }
                ],
                37: [
                    { type: 'radar', x: 5480, y: 1580, label: '📡 TRẠM RADAR CẢNH GIỚI SƠN TÂY' },
                    { type: 'comms', x: 5620, y: 2660, label: '📻 TRẠM THÔNG TIN LIÊN LẠC SƠN TÂY' }
                ],
                38: [
                    { type: 'radar', x: 6860, y: 1280, label: '📡 TRẠM RADAR CẢNH GIỚI PHUKET' },
                    { type: 'comms', x: 5240, y: 1460, label: '📻 TRẠM THÔNG TIN HỘI NGHỊ APEC' }
                ],
                39: [
                    { type: 'radar', x: 3120, y: 920,  label: '📡 TRẠM RADAR TẦM XA HẠM ĐỘI PLB' },
                    { type: 'comms', x: 5040, y: 1440, label: '📻 TRẠM THÔNG TIN VỆ TINH HẠM ĐỘI PLB' }
                ]
            };
            if (curated[m.id]) return curated[m.id].map(s => ({ ...s }));
            // Smart dry-land, off-runway placement for all other islands & military bases (OP-01..OP-28)!
            const ww = m.worldW || 1400, wh = m.worldH || 900;
            const isDryValid = (x, y) => {
                if (x < 120 || x > ww - 120 || y < 120 || y > wh - 120) return false;
                if (m.islandPoly && !pointInPoly(x, y, m.islandPoly)) return false;
                if (m.lagoonPoly && pointInPoly(x, y, m.lagoonPoly)) return false;
                if (typeof isOnRunwayOrApron === 'function' && isOnRunwayOrApron(m, x, y, 70)) return false;
                return true;
            };
            const pickSpot = (prefX, prefY, avoid) => {
                for (let r = 0; r <= 720; r += 45) {
                    const steps = r === 0 ? 1 : 16;
                    for (let k = 0; k < steps; k++) {
                        const a = (k * Math.PI * 2) / steps;
                        const cx = Math.round(prefX + Math.cos(a) * r);
                        const cy = Math.round(prefY + Math.sin(a) * r);
                        if (!isDryValid(cx, cy)) continue;
                        if (avoid && Math.hypot(cx - avoid.x, cy - avoid.y) < 220) continue;
                        return { x: cx, y: cy };
                    }
                }
                return { x: Math.round(ww * 0.5), y: Math.round(wh * 0.5) };
            };
            const anchor = (m.floors && m.floors.length) ? { x: m.floors[0].x + m.floors[0].w * 0.5, y: m.floors[0].y } : { x: ww * 0.52, y: wh * 0.45 };
            const pRadar = pickSpot(anchor.x - 180, Math.max(150, anchor.y - 120), null);
            const pComms = pickSpot(anchor.x + 220, Math.min(wh - 150, anchor.y + 110), pRadar);
            if (m.isTrainingRange) {
                return [
                    { type: 'radar', x: 3560, y: 1690, label: '📡 TRẠM RADAR CĂN CỨ' },
                    { type: 'comms', x: 3565, y: 1930, label: '📻 TRẠM THÔNG TIN LIÊN LẠC' }
                ];
            }
            return [
                { type: 'radar', x: pRadar.x, y: pRadar.y, label: '📡 TRẠM RADAR CĂN CỨ' },
                { type: 'comms', x: pComms.x, y: pComms.y, label: '📻 TRẠM THÔNG TIN LIÊN LẠC' }
            ];
        })(),
        lootDrops: [],
        nightLights: (() => {
            const lights = [];
            const isNearSquadOrLz = (x, y) => {
                if (!m.isDefense) {
                    if ((m.squadSpawns || []).some(sp => Math.hypot(x - sp.x, y - sp.y) < 340)) return true;
                    if (m.extraction && Math.hypot(x - m.extraction.x, y - m.extraction.y) < 250) return true;
                }
                return false;
            };
            const nearExisting = (x, y, minD = 120) => lights.some(l => Math.hypot(x - l.x, y - l.y) < minD);
            const hasEnemyNearby = (x, y, rad = 260) => (m.enemies || []).some(e => Math.hypot(x - e.x, y - e.y) < rad);

            // 1. Enemy Fortress / Compound Interior Warm Lamps (anchored to enemy objectives, boss, breakers & enemy-held buildings!)
            const enemyAnchors = [
                ...(m.hostages || []),
                ...(m.c4Targets || []),
                ...(m.intels || []),
                ...(m.breakers || []),
                ...(m.enemies || []).filter(e => e.isBoss)
            ];
            for (const pt of enemyAnchors) {
                if (isNearSquadOrLz(pt.x, pt.y) || nearExisting(pt.x, pt.y, 130)) continue;
                lights.push({ type: 'lamp', x: pt.x, y: pt.y, r: 175 });
            }
            // Enemy-occupied building floors (strictly excluding friendly spawn/extraction buildings)
            for (const fl of (m.floors || [])) {
                const cx = fl.x + fl.w * 0.5, cy = fl.y + fl.h * 0.5;
                if (isNearSquadOrLz(cx, cy)) continue;
                if (!nearExisting(cx, cy, 130)) {
                    lights.push({ type: 'lamp', x: cx, y: cy, r: Math.max(150, Math.min(230, Math.max(fl.w, fl.h) * 0.58)) });
                }
            }

            // 2. Enemy Watchtower & Security Camera Perimeter Floodlights (only near enemy territory!)
            for (const vp of (m.vantagePoints || [])) {
                if (isNearSquadOrLz(vp.x, vp.y)) continue;
                if (/CHÒI|THÁP|MÁI|QUAN SÁT/i.test(vp.label || '') && hasEnemyNearby(vp.x, vp.y, 260) && !nearExisting(vp.x, vp.y, 130)) {
                    lights.push({ type: 'floodlight', x: vp.x, y: vp.y, r: 185 });
                }
            }
            for (const cam of (m.cameras || [])) {
                if (isNearSquadOrLz(cam.x, cam.y) || nearExisting(cam.x, cam.y, 130)) continue;
                lights.push({ type: 'floodlight', x: cam.x, y: cam.y, r: 155 });
            }

            // 3. Flickering Campfires beside outer lone enemy guard posts
            let fires = 0;
            for (const e of (m.enemies || [])) {
                if (fires >= 5) break;
                if (e.role === 'apc' || e.role === 'patrol_boat' || e.role === 'landing_ship' || e.role === 'speed_boat' || e.role === 'amphib_zbd' || e.role === 'robodog' || e.role === 'turret' || e.role === 'bomber' || e.role === 'mole' || e.isBoss) continue;
                if (isNearSquadOrLz(e.x, e.y) || nearExisting(e.x, e.y, 155)) continue;
                const insideFloor = (m.floors || []).some(fl => e.x >= fl.x - 16 && e.x <= fl.x + fl.w + 16 && e.y >= fl.y - 16 && e.y <= fl.y + fl.h + 16);
                if (insideFloor) continue;
                lights.push({ type: 'campfire', x: e.x + 22, y: e.y + 16, r: 128, phase: fires * 1.7 });
                fires++;
            }
            return lights;
        })(),
        sharks: (() => {
            const list = [];
            if (!m.historical1979 && m.terrain !== 'sontay_1970' && m.riverPoints && m.riverPoints.length >= 2) {
                // Keep strictly interior river points inside map bounds so sharks never leave the map or get stuck on borders
                let pts = m.riverPoints.filter(p => p.x >= 45 && p.x <= WORLD_W - 45 && p.y >= 45 && p.y <= WORLD_H - 45);
                if (pts.length < 2) {
                    pts = m.riverPoints.map(p => ({ x: clamp(p.x, 55, WORLD_W - 55), y: clamp(p.y, 55, WORLD_H - 55) }));
                }
                // Pick deep-water spawn indices strictly clear of shallowFord rocks & bridges
                const deepIndices = pts.map((p, idx) => idx).filter(idx => {
                    const p = pts[idx];
                    const onBr = isPointOnBridge(m, p.x, p.y);
                    const onFd = m.shallowFord && Math.hypot(p.x - m.shallowFord.x, p.y - m.shallowFord.y) < (m.shallowFord.r + 35);
                    return !onBr && !onFd;
                });
                const i1 = deepIndices.length > 0 ? deepIndices[0] : (pts.length > 2 ? 1 : 0);
                list.push({ id: 'shark_1', path: pts, segIdx: i1, dir: 1, x: pts[i1].x, y: pts[i1].y, angle: 0, speed: 64, hp: 95, maxHp: 95, alive: true, biteCd: 0 });
                if (deepIndices.length >= 3) {
                    const i2 = deepIndices[deepIndices.length - 1];
                    list.push({ id: 'shark_2', path: pts, segIdx: i2, dir: -1, x: pts[i2].x, y: pts[i2].y, angle: Math.PI, speed: 58, hp: 95, maxHp: 95, alive: true, biteCd: 0 });
                }
            } else if (m.harborWater) {
                const hw = m.harborWater;
                const x1 = clamp(hw.x + 55, 55, WORLD_W - 55), x2 = clamp(hw.x + hw.w - 55, 55, WORLD_W - 55);
                const y1 = clamp(hw.y + hw.h * 0.42, 55, WORLD_H - 55), y2 = clamp(hw.y + hw.h * 0.78, 55, WORLD_H - 55);
                const pts = [{ x: x1, y: y1 }, { x: x2, y: y1 }, { x: x2, y: y2 }, { x: x1, y: y2 }];
                list.push({ id: 'shark_h1', path: pts, segIdx: 0, dir: 1, x: pts[0].x, y: pts[0].y, angle: 0, speed: 62, hp: 95, maxHp: 95, alive: true, biteCd: 0 });
            } else if (m.islandZone) {
                const iz = m.islandZone;
                const rx = Math.min(iz.rx + 75, WORLD_W / 2 - 55);
                const ry = Math.min(iz.ry + 65, WORLD_H / 2 - 55);
                const pts = [];
                for (let i = 0; i < 12; i++) {
                    const a = (i / 12) * Math.PI * 2;
                    pts.push({ x: clamp(iz.cx + Math.cos(a) * rx, 50, WORLD_W - 50), y: clamp(iz.cy + Math.sin(a) * ry, 50, WORLD_H - 50) });
                }
                list.push({ id: 'shark_i1', path: pts, segIdx: 0, dir: 1, loop: true, x: pts[0].x, y: pts[0].y, angle: 0, speed: 68, hp: 95, maxHp: 95, alive: true, biteCd: 0 });
            }
            return list;
        })(),
        hostages: (m.hostages || []).map(h => ({ ...h, label: h.label || h.name || 'CON TIN', rescued: false, extracted: false, rescueProgress: 0, followingId: null, angle: Math.PI / 2 })),
        squad: (m.isTrainingRange ? deployedSquad.map(u => (u.isVehicle ? u : { ...u, hasUgl: true, grenades: 99, empGrenades: 99, uglAmmo: 99, lawAmmo: 99, mines: 99, reserveAmmo: 999 })) : deployedSquad),
        enemies: m.enemies.map((e, i) => {
            const rt = createEnemyRuntime(e, i, diff);
            if (nightMode && !rt.nvg && rt.role !== 'robodog') rt.visionRange = Math.round(rt.visionRange * 0.78);
            return rt;
        }),
        uavs: [],
        enemyUavs: [],
        enemyReconCd: 0,
        artilleries: [],
        casStrikes: [],
        bullets: [],
        effects: [],
        c4s: [],
        grenades: [],
        decoys: [],
        floatingTexts: []
    };

    initWeather(m.weather);
    renderMissionTerrain(m);
    resetCamera(true);
    buildSquadCards();
    hideUnitTooltip();
    instCollapsed = false;
    document.getElementById('inst-body').classList.remove('hidden');
    document.getElementById('btn-toggle-inst').textContent = '▲';

    if (window.innerWidth < 768) {
        mapCollapsed = true;
        objCollapsed = true;
        applyHudCollapse();
    }

    document.getElementById('modal-dossier').classList.add('hidden');
    document.getElementById('modal-deploy').classList.add('hidden');
    document.getElementById('modal-deploy').classList.remove('flex');
    document.getElementById('modal-end').classList.add('hidden');
    document.getElementById('modal-end').classList.remove('flex');
    document.getElementById('game-hud').classList.remove('hidden');
    // Ensure every defense-map squad member spawns cleanly on dry land
    if (m.isDefense) {
        for (let si = 0; si < state.squad.length; si++) {
            const u = state.squad[si];
            if (u.isVehicle) continue;
            if (isPointInDeepWater(u.x, u.y)) {
                const bsp = m.squadSpawns[si % m.squadSpawns.length];
                u.x = bsp.x; u.y = bsp.y;
            }
        }
    }
    // Deploy Enemy SAM Air-Defense Batteries on CAS-enabled maps (Layered S-300 / Buk / S-125 on US/NATO vs Russia/Soviet-aligned theaters!)
    if (!m.isTutorial && !m.historical1979) {
        const isRuSovietTheater = (m.samDoctrine === 'ru_soviet');
        if (isRuSovietTheater) {
            // Upgrade ~55% of enemy APCs into T-90S / T-90M MBTs with active Kontakt-5/Relikt ERA + spawn extra T-90 armored platoon!
            let t90Idx = 0;
            for (const en of state.enemies) {
                if (en.alive && en.role === 'apc' && (++t90Idx % 2 === 1)) {
                    const isM = (t90Idx % 4 === 1);
                    en.role = 't90';
                    en.t90Model = isM ? 'T-90M' : 'T-90S';
                    en.eraActive = true;
                    en.hp = isM ? 860 : 760; en.maxHp = en.hp;
                    en.damage = Math.round((isM ? 56 : 50) * diff.dmgMult);
                    en.speed = 46; en.chaseSpeed = 58;
                    en.name = `${en.t90Model} (ERA) #${Math.ceil(t90Idx / 2)}`;
                }
            }
            const extraT90Target = WORLD_W >= 7000 ? 8 : (WORLD_W >= 4000 ? 6 : 4);
            let addedT90 = 0;
            const spRef = (state.squad && state.squad[0]) ? state.squad[0] : { x: 200, y: 200 };
            for (const en of state.enemies.slice()) {
                if (addedT90 >= extraT90Target) break;
                if (!en.alive || en.moleDisguised || en.role === 'turret' || en.role === 't90') continue;
                if (dist(en.x, en.y, spRef.x, spRef.y) < 720) continue;
                const tx = clamp(en.x + 65, 160, WORLD_W - 160);
                const ty = clamp(en.y - 55, 160, WORLD_H - 160);
                if (isPointInDeepWater(tx, ty)) continue;
                const inFloor = (m.floors || []).some(fl => tx >= fl.x - 24 && tx <= fl.x + fl.w + 24 && ty >= fl.y - 24 && ty <= fl.y + fl.h + 24);
                if (inFloor) continue;
                if (state.enemies.some(o => o.role === 't90' && dist(o.x, o.y, tx, ty) < 420)) continue;
                addedT90++;
                const isM = (addedT90 % 2 === 1);
                const tank = createEnemyRuntime({
                    id: `t90_${m.id}_${addedT90}`,
                    role: 't90', t90Model: isM ? 'T-90M' : 'T-90S', eraActive: true,
                    name: `${isM ? 'XE TĂNG T-90M PRORYV' : 'XE TĂNG T-90S'} (ERA) #${addedT90}`,
                    x: tx, y: ty, hp: isM ? 860 : 760,
                    visionRange: 340, fov: 1.18,
                    patrol: [{ x: tx, y: ty }, { x: clamp(tx + (addedT90 % 2 ? 220 : -220), 160, WORLD_W - 160), y: ty }],
                    lookAngle: 1.57
                }, 800 + addedT90, diff);
                state.enemies.push(tank);
            }
        }
        const ruSamNames = ['S-300PMU PHÒNG KHÔNG', 'BUK-M2E PHÒNG KHÔNG', 'S-125 PECHORA'];
        const samCount = isRuSovietTheater ? 3 : ((WORLD_W >= 2900) ? 2 : 1);
        const sp0 = (state.squad && state.squad[0]) ? state.squad[0] : { x: 200, y: 200 };
        const anchors = [];
        if (m.samSites && m.samSites.length > 0) {
            m.samSites.forEach((s, idx) => anchors.push({ x: s.x, y: s.y, label: s.label || `PHÒNG KHÔNG SAM-${idx + 1}` }));
        } else {
            // Pick tactical enemy-side positions away from squad spawn, water, and walls
            const candidates = [];
            for (const e of state.enemies) {
                if (e.alive && !e.moleDisguised && dist(e.x, e.y, sp0.x, sp0.y) >= 560) {
                    candidates.push({ x: clamp(e.x + 48, 120, WORLD_W - 120), y: clamp(e.y - 36, 120, WORLD_H - 120) });
                }
            }
            candidates.push(
                { x: Math.round(WORLD_W * 0.72), y: Math.round(WORLD_H * 0.28) },
                { x: Math.round(WORLD_W * 0.62), y: Math.round(WORLD_H * 0.68) },
                { x: Math.round(WORLD_W * 0.48), y: Math.round(WORLD_H * 0.32) },
                { x: Math.round(WORLD_W * 0.80), y: Math.round(WORLD_H * 0.52) }
            );
            for (const c of candidates) {
                if (anchors.length >= samCount) break;
                if (dist(c.x, c.y, sp0.x, sp0.y) < 520) continue;
                if (anchors.some(a => dist(a.x, a.y, c.x, c.y) < 380)) continue;
                if (isPointInDeepWater(c.x, c.y)) continue;
                const insideFloor = (m.floors || []).some(fl => c.x >= fl.x - 16 && c.x <= fl.x + fl.w + 16 && c.y >= fl.y - 16 && c.y <= fl.y + fl.h + 16);
                if (insideFloor) continue;
                const samLbl = isRuSovietTheater ? ruSamNames[anchors.length % ruSamNames.length] : `PHÒNG KHÔNG SAM-${anchors.length + 1}`;
                anchors.push({ x: c.x, y: c.y, label: samLbl });
            }
        }
        state.samSites = anchors.map((a, idx) => {
            const upLbl = (a.label || '').toUpperCase();
            const samHp = upLbl.includes('S-300') ? 340 : (upLbl.includes('BUK') ? 290 : (upLbl.includes('S-125') ? 240 : 260));
            return {
            id: `sam_${m.id}_${idx + 1}`,
            x: a.x, y: a.y,
            hp: samHp, maxHp: samHp,
            alive: true,
            radarAngle: idx * 1.8,
            label: a.label
            };
        });
    }
    document.getElementById('btn-close-dossier').classList.remove('hidden');

    updateHUD();
    if (m.isTutorial) {
        showToast('🎓 Chào mừng tới Trại Huấn Luyện! Hãy làm theo hướng dẫn phía trên.', 'emerald');
    } else if (fogEnabled) {
        showToast(`🌫️ ${m.code}: MÙ THÔNG TIN! Bấm [Z] gọi 🛸 UAV Trinh Sát để quét căn cứ địch!`, 'cyan');
    } else {
        showToast(`📋 ${m.code}: Triển khai ${deployedSquad.length} đặc nhiệm (×${(SQUAD_SIZE_MULT[deployedSquad.length] || 1)} thưởng)!`, 'amber');
    }
}

function createEnemyRuntime(e, idx, diff) {
    const role = e.role || (e.isBoss ? 'boss' : 'rifle');
    const baseDmg = e.damage != null ? e.damage
        : role === 't90' ? 54 : role === 'boss' ? 34 : (role === 'apc' || role === 'amphib_zbd') ? 32 : role === 'landing_ship' ? 36 : (role === 'patrol_boat' || role === 'speed_boat') ? 26 : role === 'turret' ? 22 : role === 'robodog' ? 19 : role === 'at' ? 58 : role === 'sniper' ? 46 : role === 'heavy' ? 24 : role === 'officer' ? 20 : 19;
    return {
        id: e.id || `en_${idx}_${Math.floor(Math.random() * 9999)}`,
        role, t90Model: e.t90Model || (role === 't90' ? 'T-90M' : ''), eraActive: (role === 't90') ? (e.eraActive !== false) : false, nvg: !!e.nvg, isBoss: !!e.isBoss || role === 'boss', name: e.name || '',
        moleDisguised: !!e.moleDisguised,
                isDummyTarget: !!e.isDummyTarget, isMovingTarget: !!e.isMovingTarget, isAtTankTarget: !!e.isAtTankTarget, atModel: e.atModel || 'vt4', railMinX: e.railMinX, railMaxX: e.railMaxX, railSpeed: e.railSpeed || 0, railDir: e.railDir || 1, railLabel: e.railLabel || '', isMovingTarget: !!e.isMovingTarget, isAtTankTarget: !!e.isAtTankTarget, atModel: e.atModel || 'vt4', railMinX: e.railMinX, railMaxX: e.railMaxX, railSpeed: e.railSpeed || 0, railDir: e.railDir || 1, railLabel: e.railLabel || '', isTraitorSci: !!e.isTraitorSci, isCarrierCrew: !!e.isCarrierCrew, cargoZbd: e.cargoZbd || 0, cargoTroops: e.cargoTroops || 0, beachTarget: e.beachTarget ? { ...e.beachTarget } : null, deployedCargo: false, betrayAt: e.betrayAt || 0, isBomber: role === 'bomber',
        x: e.x, y: e.y, angle: e.lookAngle || 0, targetAngle: e.lookAngle || 0,
        hp: e.hp, maxHp: e.hp, alive: true, corpseFound: false,
        intelTimer: 0,
        visionRange: Math.round((e.visionRange || 200) * diff.visionMult),
        fov: e.fov || 1.05,
        patrol: e.patrol || [{ x: e.x, y: e.y }], patrolIdx: 0, waitTimer: 0,
        suspicion: 0, alertState: 'patrol', investigatePos: null, investigateTimer: 0,
        fireCd: 0, radioProgress: 0, radioCalled: false, jammedTimer: 0, empTimer: 0,
        speed: role === 'turret' ? 0 : (role === 'robodog' ? 96 : (role === 'speed_boat' ? 114 : (role === 'landing_ship' ? 28 : (role === 'patrol_boat' ? 76 : (role === 't90' ? 46 : ((role === 'apc' || role === 'amphib_zbd') ? 52 : (role === 'heavy' ? 42 : (role === 'boss' ? 68 : 58)))))))),
        chaseSpeed: role === 'turret' ? 0 : (role === 'robodog' ? 118 : (role === 'speed_boat' ? 128 : (role === 'landing_ship' ? 30 : (role === 'patrol_boat' ? 98 : (role === 't90' ? 58 : ((role === 'apc' || role === 'amphib_zbd') ? 66 : (role === 'heavy' ? 56 : (role === 'boss' ? 88 : 80)))))))),
        damage: Math.round(baseDmg * diff.dmgMult)
    };
}

// --- FOG OF WAR & VISIBILITY ---
function getTerrainVisionMult() {
    const m = state && state.mission;
    if (!m) return 1.0;
    const t = m.terrain || '';
    let mult = 1.0;
    if (['airfield', 'utapao', 'hoangsa', 'atoll_a3', 'atoll_a4', 'atoll_a5', 'atoll_a6', 'atoll_a7', 'atoll_a8', 'iran_desert', 'phuket_apec_2027', 'plb_naval_port', 'caracas_blackout', 'moscow_coup_fortress', 'kabul_devi_shakti', 'slatina', 'desert', 'spacex'].includes(t)) mult = 1.18;
    else if (['jungle', 'cambodia', 'night'].includes(t)) mult = 0.82;
    if ((m.weather === 'rain' || m.weather === 'sand') && !(state.nightMode && state.nvgOn)) mult *= 0.9;
    return mult;
}

function getSquadFogRadius(u) {
    const opticsBonus = (state && state.mission && !state.mission.isTutorial) ? (profile.upgrades.optics * 60) : 0;
    const tMult = getTerrainVisionMult();
    let base;
    if (u.isScout) {
        base = Math.round(460 * tMult) + opticsBonus;
        if (u.onVantage || u.onRoof) base = Math.round(base * 1.42);
    } else {
        base = Math.round(((u.onVantage || u.onRoof) ? 390 : 285) * tMult) + opticsBonus;
    }
    const dustMult = (u && u.inDustCloud) ? 0.55 : 1.0;
    const finalR = (state && state.nightMode && state.nvgOn) ? Math.round(base * 1.32) : base;
    return Math.round(finalR * dustMult);
}

function getScoutBinocRange(u) {
    const opticsBonus = (state && state.mission && !state.mission.isTutorial) ? (profile.upgrades.optics * 110) : 0;
    const tMult = getTerrainVisionMult();
    let base = Math.round(1150 * tMult) + opticsBonus;
    if (u && (u.onVantage || u.onRoof)) base = Math.round(base * 1.4);
    const dustMult = (u && u.inDustCloud) ? 0.55 : 1.0;
    const finalR = (state && state.nightMode && state.nvgOn) ? Math.round(base * 1.2) : base;
    return Math.round(finalR * dustMult);
}

function isPointRevealed(x, y, intelTimer = 0) {
    if (!state || !state.fogEnabled) return true;
    if (intelTimer > 0) return true;
    for (const u of state.squad) {
        if (!u.alive) continue;
        // Active narrow-beam real-time Binoculars observation zone!
        if (u.isScout && u.binocTarget && dist(x, y, u.binocTarget.x, u.binocTarget.y) <= u.binocTarget.radius) {
            return true;
        }
        const d = dist(x, y, u.x, u.y);
        const r = getSquadFogRadius(u);
        if (d > r) continue;
        // Close acoustic/proximity awareness (<=170m) or elevated vantage ignores low obstacles;
        // beyond 170m, real-time optics require clear Line-of-Sight past solid walls & mountain peaks!
        if (d <= 170 || u.onVantage || u.onRoof || hasLineOfSight(u.x, u.y, x, y, true, false)) return true;
    }
    for (const uav of state.uavs) {
        if (dist(x, y, uav.cx, uav.cy) <= uav.radius) return true;
    }
    return false;
}

// --- TERRAIN COLLISION & LOS HELPERS ---
function isPointOnBridge(m, x, y) {
    const list = m.bridges ? m.bridges : (m.bridge ? [m.bridge] : []);
    for (const b of list) {
        const dx = x - b.cx, dy = y - b.cy;
        const c = Math.cos(-b.angle), s = Math.sin(-b.angle);
        const lx = dx * c - dy * s, ly = dx * s + dy * c;
        if (Math.abs(lx) <= b.length / 2 + 5 && Math.abs(ly) <= b.width / 2 - 4) return true;
    }
    return false;
}

function isPointInShallowFord(m, x, y) {
    return m.shallowFord ? dist(x, y, m.shallowFord.x, m.shallowFord.y) <= m.shallowFord.r : false;
}

function pointInPoly(x, y, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const xi = poly[i].x, yi = poly[i].y, xj = poly[j].x, yj = poly[j].y;
        if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi + 1e-9) + xi)) inside = !inside;
    }
    return inside;
}

function isPointInDeepWater(x, y) {
    // Live controllable Allied Speedboats act as moving solid combat decks!
    if (state && state.squad) {
        for (const u of state.squad) {
            if (u.alive && u.isAlliedBoat && dist(x, y, u.x, u.y) <= 78) return false;
        }
    }
    return isTerrainDeepWater(x, y);
}

function isTerrainDeepWater(x, y) {
    const m = state.mission;
    if (m.islandPoly) {
        if (m.carrierRect) {
            const cr = m.carrierRect;
            if (x >= cr.x && x <= cr.x + cr.w && y >= cr.y && y <= cr.y + cr.h) return false;
        }
        if (m.pierPolys) {
            for (const pp of m.pierPolys) {
                if (pointInPoly(x, y, pp)) return false;
            }
        }
        if (!pointInPoly(x, y, m.islandPoly)) return true;
        if (m.lagoonPoly && pointInPoly(x, y, m.lagoonPoly)) return true;
        return false;
    }
    if (m.trenchWater) {
        const tw = m.trenchWater;
        if (x >= tw.x && x <= tw.x + tw.w && y >= tw.y && y <= tw.y + tw.h) return true;
    }
    if (m.lakeRect) {
        const lk = m.lakeRect;
        if (x >= lk.x && x <= lk.x + lk.w && y >= lk.y && y <= lk.y + lk.h) return true;
    }
    if (m.riverPoints) {
        if (isPointOnBridge(m, x, y) || isPointInShallowFord(m, x, y)) return false;
        for (let i = 0; i < m.riverPoints.length - 1; i++) {
            const p1 = m.riverPoints[i], p2 = m.riverPoints[i + 1];
            if (pointToSegDist(x, y, p1.x, p1.y, p2.x, p2.y) < (p1.w + p2.w) * 0.25) return true;
        }
    }
    if (m.harborWater) {
        const hw = m.harborWater;
        if (y <= hw.yMax) {
            const onPier = x >= hw.pierX && x <= hw.pierX + hw.pierW && y >= hw.pierY && y <= hw.pierY + hw.pierH;
            if (!onPier) return true;
        }
    }
    if (m.fountain && dist(x, y, m.fountain.x, m.fountain.y) < m.fountain.r + 4) return true;
    if (m.islandZone) {
        const iz = m.islandZone;
        const onIsland = ((x - iz.cx) * (x - iz.cx)) / (iz.rx * iz.rx) + ((y - iz.cy) * (y - iz.cy)) / (iz.ry * iz.ry) <= 1.0;
        const onShoal = dist(x, y, iz.shoalX, iz.shoalY) <= iz.shoalR;
        if (!onIsland && !onShoal) return true;
    }
    return false;
}

function isPointInCover(x, y) {
    for (const c of (state.mission.coverZones || [])) { if (dist(x, y, c.x, c.y) < c.r - 4) return true; }
    for (const tr of (state.mission.trees || [])) { if (dist(x, y, tr.x, tr.y) < (tr.r || 42) - 2) return true; }
    for (const cn of (state.mission._camoNets || [])) {
        if (x >= cn.x && x <= cn.x + cn.w && y >= cn.y && y <= cn.y + cn.h) return true;
    }
    return false;
}

function breachBarbedWireAt(x, y, cutR = 32, isVehicleRam = false) {
    let breached = 0;
    const nextWalls = [];
    for (const w of state.walls) {
        if (w.type === 'fence' && pointToSegDist(x, y, w.x1, w.y1, w.x2, w.y2) <= cutR) {
            const dx = w.x2 - w.x1, dy = w.y2 - w.y1;
            const lenSq = dx * dx + dy * dy;
            if (lenSq < 1) { breached++; continue; }
            const fx0 = w.x1 - x, fy0 = w.y1 - y;
            const b = 2 * (fx0 * dx + fy0 * dy);
            const c = fx0 * fx0 + fy0 * fy0 - cutR * cutR;
            const disc = Math.max(0, b * b - 4 * lenSq * c);
            const sqrtD = Math.sqrt(disc);
            const t1 = Math.max(0, Math.min(1, (-b - sqrtD) / (2 * lenSq)));
            const t2 = Math.max(0, Math.min(1, (-b + sqrtD) / (2 * lenSq)));
            if (t2 > t1) {
                breached++;
                const midT = (t1 + t2) * 0.5;
                const mx = w.x1 + dx * midT, my = w.y1 + dy * midT;
                state.effects.push({ type: 'spark', x: mx, y: my, r: 3, maxR: isVehicleRam ? 34 : 18, life: 0.36, maxLife: 0.36, color: isVehicleRam ? '#fbbf24' : '#e2e8f0' });
                const segLen = Math.sqrt(lenSq);
                if (t1 * segLen >= 14) {
                    nextWalls.push({ ...w, id: `${w.id || 'fw'}_L${Math.floor(t1 * 100)}`, x2: w.x1 + dx * t1, y2: w.y1 + dy * t1 });
                }
                if ((1 - t2) * segLen >= 14) {
                    nextWalls.push({ ...w, id: `${w.id || 'fw'}_R${Math.floor(t2 * 100)}`, x1: w.x1 + dx * t2, y1: w.y1 + dy * t2 });
                }
                continue;
            }
        }
        nextWalls.push(w);
    }
    if (breached > 0) state.walls = nextWalls;
    return breached;
}

function isNearSandbag(x, y) {
    for (const w of state.walls) { if (w.type === 'sandbag' && pointToSegDist(x, y, w.x1, w.y1, w.x2, w.y2) < 34) return true; }
    return false;
}

function isOnVantage(x, y) {
    for (const vp of state.vantagePoints) { if (dist(x, y, vp.x, vp.y) <= vp.r) return true; }
    return false;
}

function rayCircleHitT(x1, y1, x2, y2, cx, cy, r) {
    const dx = x2 - x1, dy = y2 - y1;
    const fx = x1 - cx, fy = y1 - cy;
    const a = dx * dx + dy * dy;
    if (a < 1e-6) return null;
    // If ray starts inside the obstacle, don't immediately self-block
    if (fx * fx + fy * fy <= r * r) return null;
    const b = 2 * (fx * dx + fy * dy);
    const c = fx * fx + fy * fy - r * r;
    const disc = b * b - 4 * a * c;
    if (disc < 0) return null;
    const sq = Math.sqrt(disc);
    const t = (-b - sq) / (2 * a);
    if (t >= 0.001 && t <= 1.0) return t;
    return null;
}

function castRayT(x1, y1, x2, y2, isBullet = false, blockSandbags = false) {
    let minT = 1.0;
    // 1. Solid walls, containers, weak walls, and optionally sandbags (when target crouches in stealth)
    for (const w of state.walls) {
        const blocks = w.blocksSight || (blockSandbags && w.type === 'sandbag');
        if (!blocks) continue;
        const hit = segIntersect(x1, y1, x2, y2, w.x1, w.y1, w.x2, w.y2);
        if (hit && hit.t > 0.002 && hit.t < minT) minT = hit.t;
    }
    // 1.5 Mountain cliffs & rock outcrops (block both vision and bullets!)
    for (const mt of (state.mission.mountains || [])) {
        const mr = mt.r || ((mt.rx + mt.ry) * 0.5) || 70;
        const t = rayCircleHitT(x1, y1, x2, y2, mt.x, mt.y, mr * 0.82);
        if (t !== null && t < minT) minT = t;
    }
    // 2. Dense trees (block vision; trunk blocks bullets)
    for (const tr of (state.mission.trees || [])) {
        const r = isBullet ? tr.r * 0.28 : tr.r * 0.62;
        const t = rayCircleHitT(x1, y1, x2, y2, tr.x, tr.y, r);
        if (t !== null && t < minT) minT = t;
    }
    // 3. Terrain cover props: boulders, crates, hedges, dense bushes block vision across them
    for (const cv of (state.mission.coverZones || [])) {
        const solidProp = (cv.style === 'crates' || cv.style === 'snowrock');
        if (isBullet && !solidProp) continue; // Bullets can pass through bushes/hedges, but not rocks/crates
        const r = solidProp ? cv.r * 0.72 : (cv.style === 'hedge' ? cv.r * 0.68 : cv.r * 0.62);
        const t = rayCircleHitT(x1, y1, x2, y2, cv.x, cv.y, r);
        if (t !== null && t < minT) minT = t;
    }
    return minT;
}

function hasLineOfSight(x1, y1, x2, y2, isBullet = false, blockSandbags = false) {
    return castRayT(x1, y1, x2, y2, isBullet, blockSandbags) >= 0.999;
}

// Exact sampled polyline of the TB1 Mountain Switchback Trail (foot 1540,1280 -> Đỉnh 500m 1180,420)
const TB1_MOUNTAIN_TRAIL_PTS = (() => {
    const segs = [
        [[1540, 1280], [1920, 960], [1660, 760]],
        [[1660, 760], [1320, 680], [920, 820]],
        [[920, 820], [660, 640], [860, 480]],
        [[860, 480], [1020, 390], [1180, 420]]
    ];
    const pts = [];
    for (const [p0, p1, p2] of segs) {
        for (let s = 0; s <= 10; s++) {
            const t = s / 10, mt = 1 - t;
            pts.push({
                x: mt * mt * p0[0] + 2 * mt * t * p1[0] + t * t * p2[0],
                y: mt * mt * p0[1] + 2 * mt * t * p1[1] + t * t * p2[1]
            });
        }
    }
    return pts;
})();

function isBlockedByTb1MountainCliff(x, y) {
    const mt = state && state.mission && state.mission.tb1MountainZone;
    if (!mt) return false;
    const dx = (x - mt.cx) / mt.rx, dy = (y - mt.cy) / mt.ry;
    if (dx * dx + dy * dy > 0.88) return false; // Outside steep mountain slopes
    if (dist(x, y, mt.summitX, mt.summitY) <= 148) return false; // Summit plateau is passable
    for (let i = 0; i < TB1_MOUNTAIN_TRAIL_PTS.length - 1; i++) {
        const a = TB1_MOUNTAIN_TRAIL_PTS[i], b = TB1_MOUNTAIN_TRAIL_PTS[i + 1];
        if (pointToSegDist(x, y, a.x, a.y, b.x, b.y) <= 56) return false; // On mountain trail!
    }
    return true; // Steep cliff face — must stay on trail!
}

function isPointInSolidBuilding(x, y, radius = 11) {
    for (const b of (state && state.mission && state.mission.solidBuildings ? state.mission.solidBuildings : [])) {
        if (x >= b.x - radius && x <= b.x + b.w + radius && y >= b.y - radius && y <= b.y + b.h + radius) return true;
    }
    return false;
}

function isBlockedForVehicle(x, y, radius = 24) {
    if (isBlockedByTb1MountainCliff(x, y)) return true;
    if (isPointInSolidBuilding(x, y, radius)) return true;
    for (const mt of (state && state.mission && state.mission.mountains ? state.mission.mountains : [])) {
        if (dist(x, y, mt.x, mt.y) < mt.r * 0.86 + radius) return true;
    }
    for (const w of (state ? state.walls : [])) {
        // Armored vehicles CAN smash through barbed-wire fences, but CANNOT pass through solid walls/weak_walls/sandbags!
        if (!w.blocksMove || w.type === 'fence') continue;
        if (pointToSegDist(x, y, w.x1, w.y1, w.x2, w.y2) < radius + 2) return true;
    }
    return false;
}

function canMoveTo(x, y, radius = 11, allowWater = false) {
    if (x < radius || x > WORLD_W - radius || y < radius || y > WORLD_H - radius) return false;
    if (!allowWater && isPointInDeepWater(x, y)) return false;
    if (isPointInSolidBuilding(x, y, radius)) return false;
    for (const mt of (state.mission.mountains || [])) {
        if (dist(x, y, mt.x, mt.y) < mt.r * 0.84 + radius) return false;
    }
    for (const w of state.walls) {
        if (!w.blocksMove || w.type === 'fence') continue;
        if (pointToSegDist(x, y, w.x1, w.y1, w.x2, w.y2) < radius + 2) return false;
    }
    return true;
}

function segCrossesBlockingWall(x1, y1, x2, y2) {
    for (const w of state.walls) {
        if (!w.blocksMove) continue;
        if (segIntersect(x1, y1, x2, y2, w.x1, w.y1, w.x2, w.y2)) return true;
    }
    return false;
}

// Fast Stealth-Aware A* Pathfinder (routes around walls/mountains & avoids enemy vision cones!)
function findSmartPath(u, startX, startY, goalX, goalY) {
    const CELL = 36;
    const cols = Math.ceil(WORLD_W / CELL);
    const rows = Math.ceil(WORLD_H / CELL);
    const rad = u.isVehicle ? 18 : 11;
    const allowWater = !u.isVehicle;

    const toCell = (x, y) => [clamp(Math.floor(x / CELL), 0, cols - 1), clamp(Math.floor(y / CELL), 0, rows - 1)];
    const cellCenter = (cx, cy) => [clamp((cx + 0.5) * CELL, 18, WORLD_W - 18), clamp((cy + 0.5) * CELL, 18, WORLD_H - 18)];

    const [scx, scy] = toCell(startX, startY);
    let [gcx, gcy] = toCell(goalX, goalY);

    // If exact goal cell is blocked (e.g. clicking on a wall/target), snap to nearest walkable neighbor
    if (!canMoveTo(goalX, goalY, rad, allowWater)) {
        let bestG = null, bestD = Infinity;
        for (let r = 1; r <= 3; r++) {
            for (let dy = -r; dy <= r; dy++) {
                for (let dx = -r; dx <= r; dx++) {
                    const nx = gcx + dx, ny = gcy + dy;
                    if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
                    const [px, py] = cellCenter(nx, ny);
                    if (canMoveTo(px, py, rad, allowWater)) {
                        const d = dist(px, py, goalX, goalY);
                        if (d < bestD) { bestD = d; bestG = [nx, ny, px, py]; }
                    }
                }
            }
            if (bestG) break;
        }
        if (bestG) { gcx = bestG[0]; gcy = bestG[1]; goalX = bestG[2]; goalY = bestG[3]; }
        else return [{ x: clamp(goalX, 18, WORLD_W - 18), y: clamp(goalY, 18, WORLD_H - 18) }];
    }

    // Collect revealed alive enemies & active cameras for stealth avoidance cost
    const threats = [];
    for (const e of state.enemies) {
        if (e.alive && isPointRevealed(e.x, e.y, e.intelTimer)) threats.push(e);
    }
    const activeCams = state.cameras.filter(c => c.active && !(c.empTimer > 0) && isPointRevealed(c.x, c.y));
    const activeLasers = state.lasers.filter(l => l.active && !(l.empTimer > 0) && isPointRevealed((l.x1 + l.x2) / 2, (l.y1 + l.y2) / 2));

    const cellDanger = (px, py) => {
        let pen = 0;
        if (allowWater && isPointInDeepWater(px, py)) pen += 1.6;
        for (const e of threats) {
            const d = dist(px, py, e.x, e.y);
            if (d < 85) pen += 10;
            else if (d < e.visionRange + 15) {
                const ang = Math.atan2(py - e.y, px - e.x);
                if (Math.abs(normAngle(ang - e.angle)) <= e.fov * 0.56) {
                    pen += 18;
                } else if (d < 130) {
                    pen += 4;
                }
            }
        }
        for (const c of activeCams) {
            const d = dist(px, py, c.x, c.y);
            if (d < c.range + 10) {
                const ang = Math.atan2(py - c.y, px - c.x);
                if (Math.abs(normAngle(ang - c.angle)) <= c.fov * 0.65) pen += 16;
            }
        }
        for (const l of activeLasers) {
            if (pointToSegDist(px, py, l.x1, l.y1, l.x2, l.y2) < 22) pen += 28;
        }
        if (!u.isVehicle && u.stance === 'stealth' && isPointInCover(px, py)) pen -= 0.25;
        if (!u.isVehicle && isPointInDeepWater(px, py) && !isPointOnBridge(state.mission, px, py)) pen += 24;
        return pen;
    };

    const total = cols * rows;
    const gScore = new Float32Array(total);
    gScore.fill(1e9);
    const cameFrom = new Int32Array(total);
    cameFrom.fill(-1);
    const closed = new Uint8Array(total);

    const startIdx = scy * cols + scx;
    const goalIdx = gcy * cols + gcx;
    gScore[startIdx] = 0;

    // Lightweight binary min-heap for fast A*
    const heap = [{ idx: startIdx, f: Math.hypot(gcx - scx, gcy - scy) }];
    const pushHeap = (node) => {
        heap.push(node);
        let i = heap.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p].f <= heap[i].f) break;
            const tmp = heap[p]; heap[p] = heap[i]; heap[i] = tmp; i = p;
        }
    };
    const popHeap = () => {
        const top = heap[0], last = heap.pop();
        if (heap.length > 0) {
            heap[0] = last;
            let i = 0;
            while (true) {
                let l = (i << 1) + 1, r = l + 1, sm = i;
                if (l < heap.length && heap[l].f < heap[sm].f) sm = l;
                if (r < heap.length && heap[r].f < heap[sm].f) sm = r;
                if (sm === i) break;
                const tmp = heap[i]; heap[i] = heap[sm]; heap[sm] = tmp; i = sm;
            }
        }
        return top;
    };

    const dirs = [[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[-1,1,1.414],[1,-1,1.414],[-1,-1,1.414]];
    let found = false, expanded = 0;
    while (heap.length > 0 && expanded < 2600) {
        const cur = popHeap();
        if (closed[cur.idx]) continue;
        closed[cur.idx] = 1;
        expanded++;
        if (cur.idx === goalIdx) { found = true; break; }

        const cx = cur.idx % cols, cy = (cur.idx / cols) | 0;
        const [px, py] = cellCenter(cx, cy);
        for (let d = 0; d < 8; d++) {
            const nx = cx + dirs[d][0], ny = cy + dirs[d][1];
            if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
            const nIdx = ny * cols + nx;
            if (closed[nIdx]) continue;
            const [npx, npy] = cellCenter(nx, ny);
            if (!canMoveTo(npx, npy, rad, allowWater)) continue;
            if (segCrossesBlockingWall(px, py, npx, npy)) continue;

            const stepCost = Math.max(0.4, dirs[d][2] + cellDanger(npx, npy));
            const tentativeG = gScore[cur.idx] + stepCost;
            if (tentativeG < gScore[nIdx]) {
                cameFrom[nIdx] = cur.idx;
                gScore[nIdx] = tentativeG;
                pushHeap({ idx: nIdx, f: tentativeG + Math.hypot(gcx - nx, gcy - ny) });
            }
        }
    }

    if (!found) return [{ x: clamp(goalX, 18, WORLD_W - 18), y: clamp(goalY, 18, WORLD_H - 18) }];

    // Reconstruct grid path
    const raw = [];
    let cur = goalIdx;
    while (cur !== -1 && cur !== startIdx) {
        const cx = cur % cols, cy = (cur / cols) | 0;
        const [px, py] = cellCenter(cx, cy);
        raw.push({ x: px, y: py });
        cur = cameFrom[cur];
    }
    raw.reverse();
    if (raw.length > 0) raw[raw.length - 1] = { x: clamp(goalX, 18, WORLD_W - 18), y: clamp(goalY, 18, WORLD_H - 18) };
    else raw.push({ x: clamp(goalX, 18, WORLD_W - 18), y: clamp(goalY, 18, WORLD_H - 18) });

    // Light path simplification (skip collinear intermediate cells while keeping detours intact)
    if (raw.length <= 2) return raw;
    const smooth = [raw[0]];
    for (let i = 1; i < raw.length - 1; i++) {
        const a = smooth[smooth.length - 1], b = raw[i], c = raw[i + 1];
        const ang1 = Math.atan2(b.y - a.y, b.x - a.x);
        const ang2 = Math.atan2(c.y - b.y, c.x - b.x);
        if (Math.abs(normAngle(ang2 - ang1)) > 0.14 || dist(a.x, a.y, c.x, c.y) > 130) {
            smooth.push(b);
        }
    }
    smooth.push(raw[raw.length - 1]);
    return smooth;
}

