// =========================================================================
// 10-renderer.js — Vòng lặp render(), vẽ nhân vật, xe, hiệu ứng, ánh sáng cháy ban đêm, khói bụi & sương mù
// =========================================================================
'use strict';

// =========================================================================
function render() {
    const vw = window.innerWidth, vh = window.innerHeight;
    ctx.fillStyle = '#070a08'; ctx.fillRect(0, 0, vw, vh);
    if (!state) return;

    ctx.save();
    ctx.translate(vw / 2, vh / 2);
    if (state.shakeTimer > 0) {
        const mag = state.shakeIntensity * (state.shakeTimer / 0.55);
        ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }
    ctx.scale(camera.zoom, camera.zoom);
    ctx.translate(-camera.x, -camera.y);
    updateViewBounds(vw, vh);

    ctx.drawImage(terrainCanvas, 0, 0);
    drawWaterAndProps();
    drawSharks();
    drawVantageAndTunnels();
    drawExtractionZone();
    drawStructuresAndObjectives();
    drawLasers();
    drawVisionCones();
    drawWaypoints();
    drawSkillOverlay();
    drawSupportTargetingOverlay();
    drawBarrels();
    drawNightLightProps();
    drawLootDrops();
    drawHostages();
    drawEnemies();
    drawCameras();
    drawBaseStations();
    drawMgNests();
    drawTrainingVehicles();
    drawSquad();
    drawC4AndDecoys();
    drawBulletsAndEffects();
    drawInteractiveCover();
    if (state.tb1RangeBullets && state.tb1RangeBullets.length && !state.nightMode) {
        ctx.save(); ctx.lineCap = 'round';
        for (const rb of state.tb1RangeBullets) {
            const tail = rb.isTracer ? 44 : 24;
            const tx = rb.x - Math.cos(rb.angle) * tail, ty = rb.y - Math.sin(rb.angle) * tail;
            if (rb.isTracer) {
                ctx.strokeStyle = rb.tracerColor === '#4ade80' ? 'rgba(74, 222, 128, 0.45)' : 'rgba(255, 90, 54, 0.45)';
                ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(rb.x, rb.y); ctx.lineTo(tx, ty); ctx.stroke();
            }
            ctx.strokeStyle = rb.isTracer ? '#fef9c3' : 'rgba(253, 224, 71, 0.78)';
            ctx.lineWidth = rb.isTracer ? 2.1 : 1.5;
            ctx.beginPath(); ctx.moveTo(rb.x, rb.y); ctx.lineTo(tx, ty); ctx.stroke();
        }
        ctx.restore();
    }
    if (state.tb1AtRockets && state.tb1AtRockets.length) {
        ctx.save();
        for (const rk of state.tb1AtRockets) {
            ctx.save(); ctx.translate(rk.x, rk.y); ctx.rotate(rk.angle);
            // Fiery orange-yellow rocket exhaust plume
            ctx.fillStyle = 'rgba(251, 146, 60, 0.88)';
            ctx.beginPath(); ctx.moveTo(-4, -3); ctx.lineTo(-26, 0); ctx.lineTo(-4, 3); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#fef08a';
            ctx.beginPath(); ctx.moveTo(-4, -1.6); ctx.lineTo(-15, 0); ctx.lineTo(-4, 1.6); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#4d6b22'; ctx.fillRect(-4, -2.2, 12, 4.4);
            ctx.restore();
        }
        ctx.restore();
    }
    // Render burning incendiary / thermobaric ground fire patches (TOS-1A, ATGM, barrels)
    if (state.firePatches && state.firePatches.length) {
        const nowMs = performance.now();
        ctx.save();
        for (const fp of state.firePatches) {
            if (!isInView(fp.x, fp.y, fp.r + 70)) continue;
            const lifeFrac = clamp(fp.life / Math.min(2.5, fp.maxLife), 0, 1);
            // Scorched ground char ring
            ctx.fillStyle = `rgba(24, 18, 14, ${(0.42 * lifeFrac).toFixed(3)})`;
            ctx.beginPath(); ctx.arc(fp.x, fp.y, fp.r * 0.72, 0, Math.PI * 2); ctx.fill();
            // Flickering flame tongues & glowing coals
            for (const fl of fp.flames) {
                const flick = 0.78 + 0.32 * Math.sin(nowMs * 0.018 + fl.phase);
                const fr = fl.r * flick * (0.45 + 0.55 * lifeFrac);
                const fx = fp.x + fl.ox + Math.sin(nowMs * 0.012 + fl.phase) * 2.5;
                const fy = fp.y + fl.oy - Math.abs(Math.cos(nowMs * 0.015 + fl.phase)) * 3.5;
                const fg = ctx.createRadialGradient(fx, fy, 1, fx, fy, fr * 1.45);
                fg.addColorStop(0, `rgba(255, 251, 214, ${(0.92 * lifeFrac).toFixed(3)})`);
                fg.addColorStop(0.38, fp.isThermo ? `rgba(249, 115, 22, ${(0.82 * lifeFrac).toFixed(3)})` : `rgba(251, 146, 60, ${(0.76 * lifeFrac).toFixed(3)})`);
                fg.addColorStop(0.75, `rgba(220, 38, 38, ${(0.42 * lifeFrac).toFixed(3)})`);
                fg.addColorStop(1, 'rgba(185, 28, 28, 0)');
                ctx.fillStyle = fg;
                ctx.beginPath(); ctx.arc(fx, fy, fr * 1.45, 0, Math.PI * 2); ctx.fill();
            }
        }
        ctx.restore();
    }

    // Render flying sequential Khu G artillery shells & rockets (arcing into Khu F1/F2)
    if (state.tb1AutoArtyShells && state.tb1AutoArtyShells.length) {
        ctx.save();
        for (const sh of state.tb1AutoArtyShells) {
            if (sh.trail && sh.trail.length >= 2) {
                ctx.strokeStyle = sh.pitType === 'howitzer'
                    ? 'rgba(226, 232, 240, 0.45)'
                    : (sh.pitType === 'tos' ? 'rgba(251, 146, 60, 0.65)' : 'rgba(253, 224, 71, 0.58)');
                ctx.lineWidth = sh.pitType === 'howitzer' ? 2.2 : 3.2;
                ctx.beginPath();
                ctx.moveTo(sh.trail[0].x, sh.trail[0].y);
                for (let k = 1; k < sh.trail.length; k++) ctx.lineTo(sh.trail[k].x, sh.trail[k].y);
                ctx.stroke();
            }
            ctx.save();
            ctx.translate(sh.x, sh.y);
            ctx.rotate(sh.ang);
            if (sh.pitType !== 'howitzer') {
                // Rocket exhaust flame
                ctx.fillStyle = sh.pitType === 'tos' ? 'rgba(249, 115, 22, 0.92)' : 'rgba(251, 191, 36, 0.92)';
                ctx.beginPath(); ctx.moveTo(-4, -3.5); ctx.lineTo(-24, 0); ctx.lineTo(-4, 3.5); ctx.closePath(); ctx.fill();
                ctx.fillStyle = '#fef9c3';
                ctx.beginPath(); ctx.moveTo(-4, -1.8); ctx.lineTo(-14, 0); ctx.lineTo(-4, 1.8); ctx.closePath(); ctx.fill();
            }
            ctx.fillStyle = sh.pitType === 'howitzer' ? '#fde047' : '#e2e8f0';
            ctx.fillRect(-5, -2.2, 12, 4.4);
            ctx.restore();
        }
        ctx.restore();
    }

    // Render billowing post-fire artillery blast dust clouds OVER units/vehicles (reduces visibility inside!)
    if (state.tb1DustClouds && state.tb1DustClouds.length) {
        const nowMs = performance.now();
        ctx.save();
        for (const dc of state.tb1DustClouds) {
            if (!isInView(dc.x, dc.y, dc.radius + 90)) continue;
            const age = dc.maxLife - dc.life;
            const expandFrac = clamp(age / 1.15, 0.15, 1.0);
            const fadeOut = clamp(dc.life / Math.min(2.6, dc.maxLife), 0, 1);
            const fadeIn = clamp(age / 0.22, 0, 1);
            const alpha = fadeIn * fadeOut;
            if (alpha <= 0.01) continue;

            // Soft sandy core haze covering the blast zone
            const coreR = dc.radius * (0.45 + 0.55 * expandFrac);
            const cg = ctx.createRadialGradient(dc.x, dc.y, coreR * 0.12, dc.x, dc.y, coreR);
            cg.addColorStop(0, `rgba(176, 150, 112, ${(0.44 * alpha).toFixed(3)})`);
            cg.addColorStop(0.62, `rgba(154, 130, 96, ${(0.30 * alpha).toFixed(3)})`);
            cg.addColorStop(1, 'rgba(138, 116, 84, 0)');
            ctx.fillStyle = cg;
            ctx.beginPath(); ctx.arc(dc.x, dc.y, coreR, 0, Math.PI * 2); ctx.fill();

            // Billowing layered dust puffs drifting outward
            for (const pf of dc.puffs) {
                const distOut = pf.maxDist * expandFrac;
                const sway = Math.sin(nowMs * 0.0014 + pf.phase) * 6;
                const px = dc.x + Math.cos(pf.ang) * distOut + pf.driftX * (age * 0.28) + sway;
                const py = dc.y + Math.sin(pf.ang) * distOut + pf.driftY * (age * 0.28);
                const pr = pf.baseR * (0.68 + 0.52 * expandFrac);
                ctx.globalAlpha = alpha * 0.85;
                ctx.fillStyle = pf.color;
                ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fill();
            }
            ctx.globalAlpha = 1;
        }
        ctx.restore();
    }

    drawWeatherAndLighting();
    if (state.fogEnabled) drawFogOfWar();
    drawActiveSupports();
    drawUnitLocatorOverlay();
    if (input.mode === 'marquee' && input.moved && input.marqueeStart && input.marqueeEnd) {
        const mx = Math.min(input.marqueeStart.x, input.marqueeEnd.x);
        const my = Math.min(input.marqueeStart.y, input.marqueeEnd.y);
        const mw = Math.abs(input.marqueeEnd.x - input.marqueeStart.x);
        const mh = Math.abs(input.marqueeEnd.y - input.marqueeStart.y);
        ctx.save();
        ctx.fillStyle = 'rgba(52, 211, 153, 0.14)';
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2 / camera.zoom;
        ctx.setLineDash([6 / camera.zoom, 4 / camera.zoom]);
        ctx.fillRect(mx, my, mw, mh);
        ctx.strokeRect(mx, my, mw, mh);
        ctx.setLineDash([]);
        ctx.restore();
    }
    // Draw crisp Tactical Twin-Stick Crosshair & faint aim sightline in Basic (WASD) Mode
    if (controlMode === 'basic' && mouseWorld && !state.targetingSupport && !state.targetingGrenade && !state.targetingEmpGrenade && !state.targetingUgl && !state.targetingLaw && !state.targetingTandem && !state.targetingMine && !state.targetingSkill && !state.targetingFreeFire && !state.targetingTb1Battery && !state.targetingVehFire) {
        const av = (typeof getActivePlayerVehicle === 'function') ? getActivePlayerVehicle() : null;
        const pu = getSelectedUnit();
        const srcX = av ? av.x : (pu && pu.alive ? pu.x : null);
        const srcY = av ? av.y : (pu && pu.alive ? pu.y : null);
        if (srcX != null && srcY != null) {
            const mx = mouseWorld.x, my = mouseWorld.y;
            const ang = Math.atan2(my - srcY, mx - srcX);
            const gap = 8 + wasdCrosshairBloom * 10;
            const arm = 9;
            ctx.save();
            // Faint tactical laser/aim sightline
            ctx.strokeStyle = wasdMouseFire ? 'rgba(251, 191, 36, 0.34)' : 'rgba(52, 211, 153, 0.22)';
            ctx.lineWidth = 1.2 / camera.zoom;
            ctx.setLineDash([7 / camera.zoom, 6 / camera.zoom]);
            ctx.beginPath();
            ctx.moveTo(srcX + Math.cos(ang) * 18, srcY + Math.sin(ang) * 18);
            ctx.lineTo(mx, my);
            ctx.stroke();
            ctx.setLineDash([]);
            // Crisp 4-arm crosshair reticle
            const invZ = 1 / Math.max(0.45, camera.zoom);
            const g = gap * invZ, a = arm * invZ;
            ctx.strokeStyle = wasdMouseFire ? '#fbbf24' : '#34d399';
            ctx.lineWidth = 2 * invZ;
            ctx.beginPath();
            ctx.moveTo(mx - g - a, my); ctx.lineTo(mx - g, my);
            ctx.moveTo(mx + g, my); ctx.lineTo(mx + g + a, my);
            ctx.moveTo(mx, my - g - a); ctx.lineTo(mx, my - g);
            ctx.moveTo(mx, my + g); ctx.lineTo(mx, my + g + a);
            ctx.stroke();
            ctx.fillStyle = wasdMouseFire ? '#fef08a' : '#a7f3d0';
            ctx.beginPath(); ctx.arc(mx, my, 2 * invZ, 0, Math.PI * 2); ctx.fill();
            // Compact ammo / sprint readout beside crosshair
            const ammoTxt = av ? (av.weapons[av.weaponIdx || 0]?.label || 'XE') : (state.mission && state.mission.isTrainingRange ? '∞' : (pu && typeof pu.ammo === 'number' ? `${pu.ammo}` : '∞'));
            ctx.font = `800 ${Math.round(10 * invZ)}px "JetBrains Mono", monospace`;
            ctx.fillStyle = wasdMouseFire ? '#fde68a' : '#d1fae5';
            ctx.textAlign = 'left';
            ctx.fillText(wasdKeys.shift ? `${ammoTxt} ⚡` : ammoTxt, mx + (g + a + 4), my + 3 * invZ);
            ctx.restore();
        }
    }
    drawTutorialBeacon();
    updateSpotlightUI();
    drawFloatingTexts();

    ctx.strokeStyle = state.paused ? 'rgba(245, 158, 11, 0.5)' : 'rgba(52, 211, 153, 0.25)';
    ctx.lineWidth = 5 / camera.zoom;
    ctx.strokeRect(0, 0, WORLD_W, WORLD_H);
    ctx.restore();

    // Artillery Blast Dust Haze screen vignette when selected soldier is standing inside a dust cloud
    const selDustU = getSelectedUnit();
    if (selDustU && selDustU.alive && selDustU.inDustCloud) {
        const dInt = clamp(selDustU.dustDensity || 0.5, 0.18, 1);
        ctx.save();
        const dg = ctx.createRadialGradient(vw / 2, vh / 2, Math.min(vw, vh) * 0.16, vw / 2, vh / 2, Math.max(vw, vh) * 0.68);
        dg.addColorStop(0, `rgba(172, 146, 108, ${(0.09 * dInt).toFixed(3)})`);
        dg.addColorStop(0.58, `rgba(154, 128, 92, ${(0.24 * dInt).toFixed(3)})`);
        dg.addColorStop(1, `rgba(112, 92, 64, ${(0.48 * dInt).toFixed(3)})`);
        ctx.fillStyle = dg;
        ctx.fillRect(0, 0, vw, vh);
        // Compact dust visibility warning pill at top-center
        const dustTxt = '💨 KHÓI BỤI MÙ MỊT • TẦM NHÌN GIẢM 45%';
        ctx.font = '800 11px "JetBrains Mono", monospace';
        const dw = ctx.measureText(dustTxt).width + 24;
        const dx = (vw - dw) / 2;
        const dy = 74;
        ctx.fillStyle = 'rgba(41, 32, 20, 0.86)';
        ctx.strokeStyle = 'rgba(217, 179, 120, 0.82)';
        ctx.lineWidth = 1.4;
        drawRoundRect(ctx, dx, dy, dw, 24, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fde68a';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(dustTxt, vw / 2, dy + 12);
        ctx.restore();
    }

    // Blast Tinnitus / Concussion screen edge pulse when selected soldier is ringing
    const selTinU = getSelectedUnit();
    if (selTinU && selTinU.alive && selTinU.tinnitusTimer > 0) {
        const tInt = clamp(selTinU.tinnitusIntensity || 0.3, 0.08, 1);
        const pulse = 0.75 + 0.25 * Math.sin(performance.now() * 0.025);
        ctx.save();
        const rg = ctx.createRadialGradient(vw / 2, vh / 2, Math.min(vw, vh) * 0.22, vw / 2, vh / 2, Math.max(vw, vh) * 0.65);
        rg.addColorStop(0, 'rgba(255, 250, 235, 0)');
        rg.addColorStop(1, `rgba(254, 240, 195, ${(0.28 * tInt * pulse).toFixed(3)})`);
        ctx.fillStyle = rg;
        ctx.fillRect(0, 0, vw, vh);
        // Compact status pill at top-center below edge
        const lbl = `👂 ${selTinU.name} ĐANG BỊ Ù TAI (${selTinU.tinnitusTimer.toFixed(1)}s)`;
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        const bw = Math.max(190, lbl.length * 7 + 20);
        ctx.fillStyle = 'rgba(28, 25, 23, 0.82)';
        ctx.strokeStyle = `rgba(253, 224, 71, ${(0.5 + 0.4 * pulse).toFixed(2)})`;
        ctx.lineWidth = 1.5;
        ctx.fillRect(vw / 2 - bw / 2, 46, bw, 22);
        ctx.strokeRect(vw / 2 - bw / 2, 46, bw, 22);
        ctx.fillStyle = '#fef08a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(lbl, vw / 2, 57);
        ctx.restore();
    }

    // Subtle warm tactical diorama vignette & top-left atmospheric light
    ctx.save();
    const vig = ctx.createRadialGradient(vw * 0.48, vh * 0.46, Math.min(vw, vh) * 0.34, vw * 0.5, vh * 0.5, Math.max(vw, vh) * 0.72);
    vig.addColorStop(0, 'rgba(255, 240, 200, 0.03)');
    vig.addColorStop(0.7, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(1, 'rgba(4, 8, 6, 0.38)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, vw, vh);
    if (state.nvgOn) {
        // Tactical NVG green phosphor tint, subtle CRT scanlines & ocular edge vignette
        ctx.fillStyle = 'rgba(16, 185, 85, 0.08)';
        ctx.fillRect(0, 0, vw, vh);
        ctx.fillStyle = 'rgba(0, 20, 8, 0.14)';
        for (let sy = 0; sy < vh; sy += 4) ctx.fillRect(0, sy, vw, 1.2);
        const nvig = ctx.createRadialGradient(vw * 0.5, vh * 0.5, Math.min(vw, vh) * 0.36, vw * 0.5, vh * 0.5, Math.max(vw, vh) * 0.68);
        nvig.addColorStop(0, 'rgba(0, 0, 0, 0)');
        nvig.addColorStop(0.78, 'rgba(2, 24, 10, 0.25)');
        nvig.addColorStop(1, 'rgba(1, 10, 4, 0.72)');
        ctx.fillStyle = nvig;
        ctx.fillRect(0, 0, vw, vh);
        ctx.fillStyle = 'rgba(74, 222, 128, 0.75)';
        ctx.font = 'bold 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillText('NVG GPNVG-18 // ON [N]', vw - 16, vh - 10);
    }
    ctx.restore();

    if (!mapCollapsed) renderMinimap();
    if (typeof updateContextualActionBubble === 'function') updateContextualActionBubble();
}

function drawFogOfWar() {
    const fw = fogCanvas.width, fh = fogCanvas.height;
    fogCtx.globalCompositeOperation = 'source-over';
    fogCtx.clearRect(0, 0, fw, fh);
    fogCtx.fillStyle = 'rgba(5, 10, 8, 0.84)';
    fogCtx.fillRect(0, 0, fw, fh);

    fogCtx.globalCompositeOperation = 'destination-out';
    const punch = (wx, wy, wr) => {
        const cx = wx / FOG_SCALE, cy = wy / FOG_SCALE, r = wr / FOG_SCALE;
        const grad = fogCtx.createRadialGradient(cx, cy, r * 0.45, cx, cy, r);
        grad.addColorStop(0, 'rgba(0,0,0,1)');
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        fogCtx.fillStyle = grad;
        fogCtx.beginPath(); fogCtx.arc(cx, cy, r, 0, Math.PI * 2); fogCtx.fill();
    };
    for (const u of state.squad) {
        if (!u.alive) continue;
        punch(u.x, u.y, getSquadFogRadius(u));
        if (u.isScout && u.binocTarget) {
            punch(u.binocTarget.x, u.binocTarget.y, u.binocTarget.radius);
        }
    }
    for (const uav of state.uavs) { punch(uav.cx, uav.cy, uav.radius); }
    // Keep extraction zone faintly visible
    const ex = state.mission.extraction;
    punch(ex.x, ex.y, ex.r + 75);

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(fogCanvas, 0, 0, WORLD_W, WORLD_H);
    ctx.restore();
}

function drawSupportTargetingOverlay() {
    if (!state.targetingSupport) return;
    const mx = mouseWorld.x, my = mouseWorld.y;
    ctx.save();
    if (state.targetingSupport === 's125') {
        ctx.fillStyle = 'rgba(16, 185, 129, 0.08)';
        ctx.beginPath(); ctx.arc(mx, my, 580, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.85)'; ctx.lineWidth = 2; ctx.setLineDash([10, 6]);
        ctx.beginPath(); ctx.arc(mx, my, 580, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.45)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(mx, my, 1100, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#6ee7b7'; ctx.font = 'bold 12px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('🚀 TRIỂN KHAI S-125-2TM (PHÒNG KHÔNG 1100m • HỎA LỰC 580m)', mx, my - 24);
    } else if (state.targetingSupport === 'uav') {
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.9)'; ctx.fillStyle = 'rgba(34, 211, 238, 0.1)';
        ctx.lineWidth = 2.5; ctx.setLineDash([10, 6]);
        ctx.beginPath(); ctx.arc(mx, my, 410, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#67e8f9'; ctx.font = 'bold 13px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('🛸 CHỌN VÙNG QUÉT UAV (410m)', mx, my - 12);
    } else if (state.targetingSupport === 'artillery') {
        ctx.strokeStyle = 'rgba(251, 146, 60, 0.95)'; ctx.fillStyle = 'rgba(239, 68, 68, 0.14)';
        ctx.lineWidth = 2.5; ctx.setLineDash([8, 5]);
        const aMetaOv = getArtilleryMeta((document.getElementById('art-loadout-select') && document.getElementById('art-loadout-select').value) || state.artLoadout || 'art_155'); ctx.beginPath(); ctx.arc(mx, my, aMetaOv.radius, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#fdba74'; ctx.font = 'bold 13px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('💥 VÙNG PHÁO BINH (5 QUẢ)', mx, my - 12);
    } else if (state.targetingSupport === 'cas') {
        const mode = state.casLoadout || 'su30_bomb';
        if (mode === 'su30_bomb') {
            // Su-30MK2 KAB-500: Precision laser-guided circular blast zone (outer r=165, lethal core r=75)
            ctx.fillStyle = 'rgba(249, 115, 22, 0.14)'; ctx.strokeStyle = 'rgba(251, 146, 60, 0.95)'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.arc(mx, my, 165, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = 'rgba(239, 68, 68, 0.24)'; ctx.strokeStyle = 'rgba(248, 113, 113, 0.95)'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
            ctx.beginPath(); ctx.arc(mx, my, 75, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
            ctx.strokeStyle = 'rgba(254, 240, 138, 0.9)'; ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(mx - 22, my); ctx.lineTo(mx + 22, my);
            ctx.moveTo(mx, my - 22); ctx.lineTo(mx, my + 22);
            ctx.stroke();
            ctx.fillStyle = '#fdba74'; ctx.font = 'bold 12px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText('🎯 SU-30MK2 • BOM DẪN ĐƯỜNG KAB-500 (TÂM NỔ CỰC MẠNH)', mx, my - 174);
        } else if (mode === 'su30_atgm') {
            // Su-30MK2 Kh-29T ATGM: Wide cyan radar acquisition circle (r=340) + live lock-on brackets on top 2 armored targets!
            ctx.fillStyle = 'rgba(56, 189, 248, 0.08)'; ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)'; ctx.lineWidth = 2; ctx.setLineDash([10, 6]);
            ctx.beginPath(); ctx.arc(mx, my, 340, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
            const locks = [
                ...state.enemies.filter(e => e.alive && !e.moleDisguised && dist(e.x, e.y, mx, my) <= 340)
                    .sort((a, b) => {
                        const sc = (x) => (x.role === 'apc' ? 320 : (x.isBoss ? 220 : (x.role === 'heavy' ? 140 : 40))) - dist(x.x, x.y, mx, my) * 0.2;
                        return sc(b) - sc(a);
                    }),
                ...(state.samSites || []).filter(s => s.alive && dist(s.x, s.y, mx, my) <= 340)
            ].slice(0, 2);
            locks.forEach((lk, idx) => {
                ctx.fillStyle = 'rgba(56, 189, 248, 0.22)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.2;
                ctx.beginPath(); ctx.arc(lk.x, lk.y, 62, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2;
                ctx.strokeRect(lk.x - 16, lk.y - 16, 32, 32);
                ctx.fillStyle = '#fde047'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
                ctx.fillText(`LOCK #${idx + 1}`, lk.x, lk.y - 22);
            });
            ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 12px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText(`🚀 SU-30MK2 • 2× KH-29T ATGM (ĐÃ KHÓA ${locks.length}/2 MỤC TIÊU GIÁP)`, mx, my - 350);
        } else {
            // Su-22M3 Carpet Bombing: Wide 720x150px corridor with 10 staggered FAB-250 bomb impact previews!
            ctx.translate(mx, my); ctx.rotate(-0.22);
            ctx.fillStyle = 'rgba(239, 68, 68, 0.14)'; ctx.strokeStyle = 'rgba(248, 113, 113, 0.95)'; ctx.lineWidth = 2.5;
            ctx.fillRect(-360, -75, 720, 150); ctx.strokeRect(-360, -75, 720, 150);
            ctx.strokeStyle = 'rgba(251, 146, 60, 0.72)'; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
            for (let k = 0; k < 10; k++) {
                const bx = -305 + k * 68;
                const by = (k % 2 === 0 ? -24 : 24);
                ctx.beginPath(); ctx.arc(bx, by, 42, 0, Math.PI * 2); ctx.stroke();
            }
            ctx.setLineDash([]);
            ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 13px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText('💣 SU-22M3 • RẢI THẢM 10 QUẢ BOM FAB-250 (PHỦ RỘNG TOÀN TUYẾN) ➔', 0, -84);
        }
    }
    ctx.restore();
}

function drawActiveSupports() {
    const t = performance.now() * 0.004;
    // Hostile Enemy Counter-Recon UAVs (Crimson radar scan!)
    for (const eu of (state.enemyUavs || [])) {
        if (eu.deployDelay > 0) continue;
        ctx.save();
        if (!eu.arriving) {
            ctx.fillStyle = 'rgba(239, 68, 68, 0.08)';
            ctx.strokeStyle = 'rgba(248, 113, 113, 0.72)'; ctx.lineWidth = 2.2; ctx.setLineDash([8, 6]);
            ctx.beginPath(); ctx.arc(eu.cx, eu.cy, eu.radius, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.setLineDash([]);
            const sw = (t * 1.8) % (Math.PI * 2);
            ctx.strokeStyle = 'rgba(239, 68, 68, 0.85)'; ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.moveTo(eu.cx, eu.cy); ctx.lineTo(eu.cx + Math.cos(sw) * eu.radius, eu.cy + Math.sin(sw) * eu.radius); ctx.stroke();
        } else {
            ctx.strokeStyle = 'rgba(248, 113, 113, 0.45)'; ctx.lineWidth = 1.6; ctx.setLineDash([6, 6]);
            ctx.beginPath(); ctx.moveTo(eu.x, eu.y); ctx.lineTo(eu.cx, eu.cy); ctx.stroke(); ctx.setLineDash([]);
        }
        ctx.translate(eu.x, eu.y); ctx.rotate(eu.arriving ? eu.orbitAngle : (eu.orbitAngle + Math.PI / 2));
        ctx.fillStyle = '#450a0a'; ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(15, 0); ctx.lineTo(-9, -16); ctx.lineTo(-5, 0); ctx.lineTo(-9, 16); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
        ctx.save(); ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 10.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(eu.arriving ? '🛸 UAV ĐỊCH ĐANG TỚI...' : `🚨 UAV TRINH SÁT ĐỊCH (${Math.ceil(eu.life)}s)`, eu.x, eu.y - 20);
        ctx.restore();
    }

    // Active UAVs
    for (const uav of state.uavs) {
        ctx.save();
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.55)'; ctx.lineWidth = 2; ctx.setLineDash([10, 8]);
        ctx.beginPath(); ctx.arc(uav.cx, uav.cy, uav.radius, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        // Rotating radar sweep line
        const sw = (t * 1.4) % (Math.PI * 2);
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.7)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(uav.cx, uav.cy); ctx.lineTo(uav.cx + Math.cos(sw) * uav.radius, uav.cy + Math.sin(sw) * uav.radius); ctx.stroke();
        // Drone icon (Distinct MQ-9 Reaper Long-Wing V-Tail Silhouette vs Recon UAV)
        ctx.translate(uav.x, uav.y); ctx.rotate(uav.orbitAngle + Math.PI / 2);
        if (uav.isMq9) {
            // Ground shadow
            ctx.fillStyle = 'rgba(0,0,0,0.35)';
            ctx.fillRect(-3, -28 + 10, 8, 56);
            // Slender fuselage + EO/IR sensor nose ball
            ctx.fillStyle = '#334155'; ctx.strokeStyle = '#2dd4bf'; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(14, -3.5); ctx.lineTo(-18, -2.5); ctx.lineTo(-22, 0); ctx.lineTo(-18, 2.5); ctx.lineTo(14, 3.5); ctx.closePath(); ctx.fill(); ctx.stroke();
            // High-aspect-ratio long straight Reaper wings
            ctx.fillStyle = '#475569';
            ctx.fillRect(-2, -30, 7, 60); ctx.strokeRect(-2, -30, 7, 60);
            // V-Tail stabilizers
            ctx.beginPath(); ctx.moveTo(-14, -2); ctx.lineTo(-21, -11); ctx.lineTo(-18, -11); ctx.lineTo(-11, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(-14, 2); ctx.lineTo(-21, 11); ctx.lineTo(-18, 11); ctx.lineTo(-11, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
            // Underwing Hellfire pylons
            if ((uav.hellfiresLeft || 0) > 0) {
                ctx.fillStyle = '#fbbf24';
                ctx.fillRect(1, -14, 6, 2.2); ctx.fillRect(1, 11.8, 6, 2.2);
            }
            // Rear pusher prop blur
            ctx.strokeStyle = 'rgba(226, 232, 240, 0.7)'; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(-23, -6); ctx.lineTo(-23, 6); ctx.stroke();
        } else {
            ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-10, -18); ctx.lineTo(-6, 0); ctx.lineTo(-10, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        ctx.restore();
        ctx.save(); ctx.fillStyle = uav.isMq9 ? '#5eead4' : '#67e8f9'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(uav.isMq9 ? `🛸 MQ-9 REAPER ${Math.ceil(uav.life)}s • 🔥${uav.hellfiresLeft || 0}× HELLFIRE` : `🛸 UAV ${Math.ceil(uav.life)}s`, uav.cx, uav.cy - 10); ctx.restore();
    }

    // Incoming Artillery warnings
    for (const art of state.artilleries) {
        ctx.save();
        const pulse = 0.5 + 0.5 * Math.sin(t * 4);
        ctx.strokeStyle = `rgba(239, 68, 68, ${0.55 + pulse * 0.45})`;
        ctx.fillStyle = 'rgba(239, 68, 68, 0.14)';
        ctx.lineWidth = 3; ctx.setLineDash([10, 6]);
        ctx.beginPath(); ctx.arc(art.x, art.y, art.radius, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 13px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(art.delay > 0 ? `💥 PHÁO ĐẾN SAU ${art.delay.toFixed(1)}s` : `💥 ĐANG DỘI PHÁO (${art.shellsLeft})`, art.x, art.y);
        ctx.restore();
    }

    // Friendly Deployed S-125-2TM Pechora Air-Defense Batteries
    for (const fs of (state.friendlySams || [])) {
        if (!fs.alive) continue;
        ctx.save();
        ctx.translate(fs.x, fs.y);
        const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.005);
        // Green Air-Defense radar ring
        ctx.strokeStyle = `rgba(52, 211, 153, ${0.22 + pulse * 0.18})`; ctx.lineWidth = 1.6; ctx.setLineDash([8, 6]);
        ctx.beginPath(); ctx.arc(0, 0, 115, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        // Concrete octagon pad + 5P73 4-rail S-125-2TM Pechora pedestal
        ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#14532d'; ctx.strokeStyle = '#86efac'; ctx.lineWidth = 1.5;
        ctx.fillRect(-15, -12, 30, 24); ctx.strokeRect(-15, -12, 30, 24);
        // 4 Angled V-601P Missiles on rails (draw remaining ammo!)
        for (let k = 0; k < 4; k++) {
            const oy = -7.5 + k * 5;
            ctx.fillStyle = '#475569'; ctx.fillRect(-12, oy - 1.2, 22, 2.4);
            if (k < fs.ammo) {
                ctx.fillStyle = '#e2e8f0'; ctx.fillRect(-10, oy - 1.5, 19, 3);
                ctx.fillStyle = '#34d399'; ctx.fillRect(9, oy - 1.5, 4, 3);
            }
        }
        // Rotating SNR-125 "Low Blow" radar dish + sweep beam
        ctx.save();
        ctx.rotate(fs.radarAngle || 0);
        ctx.fillStyle = 'rgba(52, 211, 153, 0.18)';
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 72, -0.32, 0.32); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(0, 0, 9, -0.95, 0.95); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = '#6ee7b7'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`🚀 S-125-2TM (${fs.ammo}/4 V-601P)`, 0, -32);
        ctx.restore();
    }

    // Enemy SAM Air-Defense Batteries
    for (const s of (state.samSites || [])) {
        ctx.save();
        ctx.translate(s.x, s.y);
        if (!s.alive) {
            ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
            ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 2; ctx.stroke();
            ctx.fillStyle = '#94a3b8'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText('💀 SAM ĐÃ PHÁ', 0, -28);
            ctx.restore();
            continue;
        }
        // Faint pulsing AA warning ring
        const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.005);
        ctx.strokeStyle = `rgba(239, 68, 68, ${0.18 + pulse * 0.16})`; ctx.lineWidth = 1.5; ctx.setLineDash([6, 6]);
        ctx.beginPath(); ctx.arc(0, 0, 105, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        // Concrete octagon pad
        ctx.fillStyle = '#334155'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Tracked TELAR chassis
        ctx.fillStyle = '#3f4f32'; ctx.strokeStyle = '#1e2918'; ctx.lineWidth = 1.5;
        ctx.fillRect(-16, -11, 32, 22); ctx.strokeRect(-16, -11, 32, 22);
        // Distinct Russian/Soviet SAM Silhouettes: S-300 (4 giant canisters), Buk (4 open white 9M38 missiles + dome), S-125 (4-rail V-601)
        const uLbl = (s.label || '').toUpperCase();
        if (uLbl.includes('S-300')) {
            // Long 8x8 MAZ-543 Heavy TEL + 4 large cylindrical S-300 launch canisters
            ctx.fillStyle = '#365314'; ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 1.4;
            ctx.fillRect(-20, -11, 40, 22); ctx.strokeRect(-20, -11, 40, 22);
            for (let k = -7.5; k <= 7.5; k += 5) {
                ctx.fillStyle = '#4d7c0f'; ctx.fillRect(-16, k - 1.8, 28, 3.6);
                ctx.fillStyle = '#f8fafc'; ctx.fillRect(12, k - 1.8, 5, 3.6);
            }
        } else if (uLbl.includes('BUK')) {
            // Tracked GM-569 Buk TELAR with 4 open white 9M38/9M317 missiles + front Fire Dome radar
            ctx.fillStyle = '#3f6212'; ctx.strokeStyle = '#bef264'; ctx.lineWidth = 1.3;
            ctx.fillRect(-17, -12, 34, 24); ctx.strokeRect(-17, -12, 34, 24);
            for (let k = -7.5; k <= 7.5; k += 5) {
                ctx.fillStyle = '#f8fafc'; ctx.fillRect(-12, k - 1.3, 20, 2.6);
                ctx.fillStyle = '#f97316'; ctx.fillRect(8, k - 1.3, 4.5, 2.6);
            }
            ctx.fillStyle = '#eab308'; ctx.beginPath(); ctx.arc(13, 0, 4, 0, Math.PI * 2); ctx.fill();
        } else if (uLbl.includes('S-125')) {
            // 5P73 S-125 Pechora 4-rail angled launcher with red-tipped V-601 missiles
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
            ctx.strokeRect(-14, -10, 28, 20);
            for (let k = -7; k <= 7; k += 4.6) {
                ctx.fillStyle = '#cbd5e1'; ctx.fillRect(-12, k - 1.3, 21, 2.6);
                ctx.fillStyle = '#ef4444'; ctx.fillRect(9, k - 1.3, 4.5, 2.6);
            }
        } else {
            for (let k = -6; k <= 6; k += 4) {
                ctx.fillStyle = '#64748b'; ctx.fillRect(-10, k - 1.5, 18, 3);
                ctx.fillStyle = '#f8fafc'; ctx.fillRect(8, k - 1.5, 4, 3);
            }
        }
        // Rotating green radar dish + sweep beam
        ctx.save();
        ctx.rotate(s.radarAngle || 0);
        ctx.fillStyle = 'rgba(34, 197, 94, 0.16)';
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 62, -0.32, 0.32); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(0, 0, 8, -0.9, 0.9); ctx.stroke();
        ctx.restore();
        // HP bar & label
        const pct = clamp(s.hp / s.maxHp, 0, 1);
        ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(-20, 28, 40, 5);
        ctx.fillStyle = '#ef4444'; ctx.fillRect(-20, 28, 40 * pct, 5);
        ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`📡 ${s.label} (50% CHẶN CAS)`, 0, -32);
        ctx.restore();
    }

    // Active SAM Interceptor Missiles & Su-30MK2 ATGMs
    for (const sm of (state.samMissiles || [])) {
        ctx.save(); ctx.translate(sm.x, sm.y); ctx.rotate(sm.angle || 0);
        ctx.fillStyle = 'rgba(239, 68, 68, 0.9)';
        ctx.beginPath(); ctx.moveTo(-6, -3); ctx.lineTo(-28, 0); ctx.lineTo(-6, 3); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(-6, -2, 16, 4);
        ctx.restore();
    }
    for (const msl of (state.casAtgms || [])) {
        ctx.save(); ctx.translate(msl.x, msl.y); ctx.rotate(msl.angle || 0);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.9)';
        ctx.beginPath(); ctx.moveTo(-6, -3); ctx.lineTo(-24, 0); ctx.lineTo(-6, 3); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fbbf24'; ctx.fillRect(-5, -2.2, 14, 4.4);
        ctx.restore();
    }

    // Active CAS Strikes (Su-30MK2 & Su-22M3)
    for (const cas of state.casStrikes) {
        ctx.save();
        const ang = Math.atan2(cas.y2 - cas.y1, cas.x2 - cas.x1);
        ctx.strokeStyle = cas.loadout === 'su30_atgm' ? 'rgba(56, 189, 248, 0.8)' : 'rgba(248, 113, 113, 0.78)';
        ctx.lineWidth = 2.5; ctx.setLineDash([12, 8]);
        if (cas.loadout === 'su30_bomb') {
            ctx.beginPath(); ctx.arc(cas.cx, cas.cy, 165, 0, Math.PI * 2); ctx.stroke();
        } else if (cas.loadout === 'su30_atgm') {
            ctx.beginPath(); ctx.arc(cas.cx, cas.cy, 340, 0, Math.PI * 2); ctx.stroke();
        } else {
            ctx.beginPath(); ctx.moveTo(cas.x1, cas.y1); ctx.lineTo(cas.x2, cas.y2); ctx.stroke();
        }
        ctx.setLineDash([]);
        if (cas.delay > 0) {
            ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 13px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText(`✈️ ${cas.aircraft} (${cas.delay.toFixed(1)}s)`, cas.cx, cas.cy - 14);
        } else {
            ctx.translate(cas.jetX, cas.jetY); ctx.rotate(ang);
            if (cas.aircraft === 'B-52 Stratofortress') {
                // B-52 Stratofortress Giant 8-Engine Swept-Wing Strategic Bomber!
                ctx.fillStyle = 'rgba(0,0,0,0.44)';
                ctx.beginPath(); ctx.moveTo(64, 24); ctx.lineTo(-12, -74); ctx.lineTo(-26, -68); ctx.lineTo(-10, 24); ctx.lineTo(-26, 116); ctx.lineTo(-12, 122); ctx.closePath(); ctx.fill();
                // 4 Twin-Engine Pods under long swept wings (8 jet exhausts!)
                ctx.fillStyle = '#334155';
                [-52, -28, 28, 52].forEach(py => {
                    ctx.fillRect(-6, py - 4, 18, 8);
                    ctx.fillStyle = 'rgba(251, 146, 60, 0.72)';
                    ctx.fillRect(-16, py - 2.5, 10, 5);
                    ctx.fillStyle = '#334155';
                });
                // Long cylindrical fuselage + massive swept wings + tall tailplane
                ctx.fillStyle = '#475569'; ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(64, -5); ctx.lineTo(68, 0); ctx.lineTo(64, 5);
                ctx.lineTo(14, 7); ctx.lineTo(-14, 76); ctx.lineTo(-28, 70); ctx.lineTo(-12, 8);
                ctx.lineTo(-56, 6); ctx.lineTo(-66, 26); ctx.lineTo(-74, 22); ctx.lineTo(-64, 0);
                ctx.lineTo(-74, -22); ctx.lineTo(-66, -26); ctx.lineTo(-56, -6);
                ctx.lineTo(-12, -8); ctx.lineTo(-28, -70); ctx.lineTo(-14, -76); ctx.lineTo(14, -7);
                ctx.closePath(); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#0f172a'; ctx.fillRect(46, -4, 9, 8);
            } else if (cas.aircraft === 'Tu-160 Blackjack') {
                // Tu-160 Blackjack ("White Swan / Thiên Nga Trắng") Giant Supersonic Variable-Sweep Strategic Bomber!
                ctx.fillStyle = 'rgba(0,0,0,0.42)';
                ctx.beginPath(); ctx.moveTo(74, 22); ctx.lineTo(-14, -68); ctx.lineTo(-34, -56); ctx.lineTo(-14, 22); ctx.lineTo(-34, 100); ctx.lineTo(-14, 112); ctx.closePath(); ctx.fill();
                // 4 Blazing Supersonic Afterburners (2 twin nacelles)
                ctx.fillStyle = 'rgba(251, 146, 60, 0.95)';
                [-18, -11, 11, 18].forEach(ay => {
                    ctx.beginPath(); ctx.moveTo(-44, ay - 2.5); ctx.lineTo(-76, ay); ctx.lineTo(-44, ay + 2.5); ctx.closePath(); ctx.fill();
                });
                // Pure White Supersonic Blended Fuselage & Swept Wings
                ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.2;
                ctx.beginPath();
                ctx.moveTo(72, 0); ctx.lineTo(36, -6); ctx.lineTo(14, -14);
                ctx.lineTo(-18, -68); ctx.lineTo(-34, -60); ctx.lineTo(-20, -18);
                ctx.lineTo(-50, -12); ctx.lineTo(-60, -28); ctx.lineTo(-68, -22); ctx.lineTo(-56, 0);
                ctx.lineTo(-68, 22); ctx.lineTo(-60, 28); ctx.lineTo(-50, 12);
                ctx.lineTo(-20, 18); ctx.lineTo(-34, 60); ctx.lineTo(-18, 68);
                ctx.lineTo(14, 14); ctx.lineTo(36, 6);
                ctx.closePath(); ctx.fill(); ctx.stroke();
                // Dark supersonic cockpit windscreen & red VKS wing stars
                ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.ellipse(44, 0, 8, 3.2, 0, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#ef4444';
                ctx.beginPath(); ctx.arc(-18, -44, 3.2, 0, Math.PI * 2); ctx.arc(-18, 44, 3.2, 0, Math.PI * 2); ctx.fill();
            } else if (cas.aircraft === 'Su-34 Fullback') {
                // Su-34 Fullback "Duckbill" Twin-Engine Heavy Strike Fighter (Turquoise-Blue VKS Camo + Wide Nose + Canards + Twin Tails)
                ctx.fillStyle = 'rgba(0,0,0,0.46)';
                ctx.beginPath(); ctx.moveTo(50, 18); ctx.lineTo(-10, -44); ctx.lineTo(-24, -36); ctx.lineTo(-8, 18); ctx.lineTo(-24, 72); ctx.lineTo(-10, 80); ctx.closePath(); ctx.fill();
                // Twin fierce afterburners
                ctx.fillStyle = 'rgba(251, 146, 60, 0.92)';
                ctx.beginPath(); ctx.moveTo(-36, -8); ctx.lineTo(-62, -5); ctx.lineTo(-36, -2); ctx.closePath(); ctx.fill();
                ctx.beginPath(); ctx.moveTo(-36, 2); ctx.lineTo(-62, 5); ctx.lineTo(-36, 8); ctx.closePath(); ctx.fill();
                // Flattened Duckbill Fuselage & Swept Wings
                ctx.fillStyle = '#0e7490'; ctx.strokeStyle = '#67e8f9'; ctx.lineWidth = 2.2;
                ctx.beginPath();
                ctx.moveTo(46, -4); ctx.lineTo(48, 0); ctx.lineTo(46, 4); // iconic wide duckbill radome!
                ctx.lineTo(22, 8); ctx.lineTo(14, 18); ctx.lineTo(6, 10); // right canard
                ctx.lineTo(-10, 44); ctx.lineTo(-24, 38); ctx.lineTo(-18, 12);
                ctx.lineTo(-36, 20); ctx.lineTo(-40, 7); ctx.lineTo(-30, 0);
                ctx.lineTo(-40, -7); ctx.lineTo(-36, -20); ctx.lineTo(-18, -12);
                ctx.lineTo(-24, -38); ctx.lineTo(-10, -44); ctx.lineTo(6, -10);
                ctx.lineTo(14, -18); ctx.lineTo(22, -8); // left canard
                ctx.closePath(); ctx.fill(); ctx.stroke();
                // Wide side-by-side armored cockpit canopy
                ctx.fillStyle = '#bae6fd'; ctx.beginPath(); ctx.ellipse(22, 0, 9, 4.5, 0, 0, Math.PI * 2); ctx.fill();
            } else if (cas.aircraft === 'Su-22M3') {
                // Su-22M3 Swept-Wing Fitter Silhouette (Olive-tan + single fiery afterburner)
                ctx.fillStyle = 'rgba(0,0,0,0.42)';
                ctx.beginPath(); ctx.moveTo(42, 16); ctx.lineTo(-6, -34); ctx.lineTo(-18, -28); ctx.lineTo(-6, 16); ctx.lineTo(-18, 60); ctx.lineTo(-6, 66); ctx.closePath(); ctx.fill();
                // Afterburner flame
                ctx.fillStyle = 'rgba(251, 146, 60, 0.9)';
                ctx.beginPath(); ctx.moveTo(-34, -4); ctx.lineTo(-56, 0); ctx.lineTo(-34, 4); ctx.closePath(); ctx.fill();
                // Airframe
                ctx.fillStyle = '#57534e'; ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(38, 0); ctx.lineTo(14, -6); ctx.lineTo(-4, -36); ctx.lineTo(-16, -32); ctx.lineTo(-14, -7);
                ctx.lineTo(-32, -16); ctx.lineTo(-36, 0); ctx.lineTo(-32, 16); ctx.lineTo(-14, 7);
                ctx.lineTo(-16, 32); ctx.lineTo(-4, 36); ctx.lineTo(14, 6);
                ctx.closePath(); ctx.fill(); ctx.stroke();
            } else if (cas.aircraft === 'B-2 Spirit' || cas.loadout === 'b2_spirit') {
                // B-2 Spirit Strategic Stealth Flying-Wing Bomber (Matte Charcoal-Obsidian RAM + Iconic W-Sawtooth Trailing Edge, Zero Tail!)
                ctx.fillStyle = 'rgba(0,0,0,0.46)';
                ctx.beginPath();
                ctx.moveTo(46, 22); ctx.lineTo(-10, -64); ctx.lineTo(-18, -54); ctx.lineTo(4, -22); ctx.lineTo(-10, -4); ctx.lineTo(6, 22);
                ctx.lineTo(-10, 48); ctx.lineTo(4, 66); ctx.lineTo(-18, 98); ctx.lineTo(-10, 108);
                ctx.closePath(); ctx.fill();
                // Flying-Wing Airframe (NW sunlit graphite -> SE deep matte obsidian)
                const b2g = ctx.createLinearGradient(0, -84, 0, 84);
                b2g.addColorStop(0, '#323942'); b2g.addColorStop(0.48, '#1e2329'); b2g.addColorStop(1, '#111418');
                ctx.fillStyle = b2g; ctx.strokeStyle = '#525e6d'; ctx.lineWidth = 1.8;
                ctx.beginPath();
                ctx.moveTo(34, 0);        // Sharp stealth nose
                ctx.lineTo(-22, -86);     // Left swept leading edge
                ctx.lineTo(-30, -76);     // Left clipped wingtip
                ctx.lineTo(-8, -44);      // Outer W-tooth notch
                ctx.lineTo(-22, -26);     // Inner W-tooth peak
                ctx.lineTo(-6, 0);        // Center beaver-tail notch
                ctx.lineTo(-22, 26);      // Inner W-tooth peak (right)
                ctx.lineTo(-8, 44);       // Outer W-tooth notch (right)
                ctx.lineTo(-30, 76);      // Right clipped wingtip
                ctx.lineTo(-22, 86);      // Right swept leading edge
                ctx.closePath(); ctx.fill(); ctx.stroke();
                // Dorsal serrated engine intakes & recessed low-IR exhaust troughs
                ctx.fillStyle = '#0f1318'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.1;
                [-15, 15].forEach(iy => {
                    ctx.beginPath(); ctx.roundRect(-6, iy - 5, 18, 10, 3); ctx.fill(); ctx.stroke();
                    ctx.fillStyle = 'rgba(251, 146, 60, 0.24)'; // subtle muffled thermal exhaust glow
                    ctx.fillRect(-13, iy - 3.5, 7, 7);
                    ctx.fillStyle = '#0f1318';
                });
                // Subtle RAM panel seam lines + 4-pane dark stealth cockpit windscreen
                ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)'; ctx.lineWidth = 1;
                ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(-14, -56); ctx.moveTo(22, 0); ctx.lineTo(-14, 56); ctx.stroke();
                ctx.fillStyle = '#090d12'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1;
                ctx.beginPath(); ctx.moveTo(25, 0); ctx.lineTo(15, -7); ctx.lineTo(11, 0); ctx.lineTo(15, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
            } else if (cas.aircraft === 'F-35 Lightning II' || cas.loadout === 'f35_jdam') {
                // F-35 Lightning II Stealth Strike Fighter (Have-Glass Dark Gunmetal + Trapezoidal Wings + Single F135 Exhaust + Gold Canopy)
                ctx.fillStyle = 'rgba(0,0,0,0.42)';
                ctx.beginPath(); ctx.moveTo(42, 16); ctx.lineTo(-8, -22); ctx.lineTo(-20, -14); ctx.lineTo(-28, 16); ctx.lineTo(-20, 46); ctx.lineTo(-8, 54); ctx.closePath(); ctx.fill();
                // Single blazing F135 afterburner
                ctx.fillStyle = 'rgba(251, 146, 60, 0.92)';
                ctx.beginPath(); ctx.moveTo(-29, -4); ctx.lineTo(-52, 0); ctx.lineTo(-29, 4); ctx.closePath(); ctx.fill();
                const f35g = ctx.createLinearGradient(0, -34, 0, 34);
                f35g.addColorStop(0, '#475569'); f35g.addColorStop(0.5, '#334155'); f35g.addColorStop(1, '#1e293b');
                ctx.fillStyle = f35g; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.moveTo(36, 0); ctx.lineTo(14, -6); ctx.lineTo(-4, -32); ctx.lineTo(-16, -28); ctx.lineTo(-14, -10);
                ctx.lineTo(-28, -18); ctx.lineTo(-32, -8); ctx.lineTo(-29, 0);
                ctx.lineTo(-32, 8); ctx.lineTo(-28, 18); ctx.lineTo(-14, 10);
                ctx.lineTo(-16, 28); ctx.lineTo(-4, 32); ctx.lineTo(14, 6);
                ctx.closePath(); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.ellipse(14, 0, 7.5, 3.2, 0, 0, Math.PI * 2); ctx.fill();
            } else if (cas.aircraft === 'F-22 Raptor' || cas.loadout === 'f22_intercept') {
                // F-22 Raptor Twin-Engine Stealth Air-Superiority Fighter (Metallic Titanium Slate + Diamond Wings + Twin Thrust-Vectoring Nozzles)
                ctx.fillStyle = 'rgba(0,0,0,0.44)';
                ctx.beginPath(); ctx.moveTo(46, 16); ctx.lineTo(-8, -28); ctx.lineTo(-22, -20); ctx.lineTo(-30, 16); ctx.lineTo(-22, 52); ctx.lineTo(-8, 60); ctx.closePath(); ctx.fill();
                // Twin crisp blue-white Mach diamond afterburners
                ctx.fillStyle = 'rgba(186, 230, 253, 0.92)';
                ctx.beginPath(); ctx.moveTo(-31, -6.5); ctx.lineTo(-54, -4); ctx.lineTo(-31, -1.5); ctx.closePath(); ctx.fill();
                ctx.beginPath(); ctx.moveTo(-31, 1.5); ctx.lineTo(-54, 4); ctx.lineTo(-31, 6.5); ctx.closePath(); ctx.fill();
                const f22g = ctx.createLinearGradient(0, -38, 0, 38);
                f22g.addColorStop(0, '#64748b'); f22g.addColorStop(0.5, '#475569'); f22g.addColorStop(1, '#273240');
                ctx.fillStyle = f22g; ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.7;
                ctx.beginPath();
                ctx.moveTo(40, 0); ctx.lineTo(16, -7); ctx.lineTo(-6, -38); ctx.lineTo(-18, -32); ctx.lineTo(-15, -11);
                ctx.lineTo(-30, -21); ctx.lineTo(-34, -9); ctx.lineTo(-29, 0);
                ctx.lineTo(-34, 9); ctx.lineTo(-30, 21); ctx.lineTo(-15, 11);
                ctx.lineTo(-18, 32); ctx.lineTo(-6, 38); ctx.lineTo(16, 7);
                ctx.closePath(); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#eab308'; ctx.beginPath(); ctx.ellipse(16, 0, 8.5, 3.4, 0, 0, Math.PI * 2); ctx.fill();
            } else if (cas.aircraft === 'MQ-9 Reaper' || cas.loadout === 'mq9_reaper') {
                // MQ-9 Reaper MALE UCAV (Long Slender Straight Wings + Bulbous SATCOM Nose + V-Tail + Rear Turboprop)
                ctx.fillStyle = 'rgba(0,0,0,0.36)';
                ctx.beginPath(); ctx.moveTo(34, 16); ctx.lineTo(2, -46); ctx.lineTo(-4, -46); ctx.lineTo(-28, 16); ctx.lineTo(-4, 78); ctx.lineTo(2, 78); ctx.closePath(); ctx.fill();
                ctx.fillStyle = '#94a3b8'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.5;
                // Slender fuselage & bulbous nose
                ctx.beginPath(); ctx.roundRect(-28, -4.2, 58, 8.4, 4); ctx.fill(); ctx.stroke();
                // High-aspect straight wings
                ctx.fillRect(-4, -62, 9, 124); ctx.strokeRect(-4, -62, 9, 124);
                // Upward V-tail
                ctx.beginPath(); ctx.moveTo(-22, -3); ctx.lineTo(-32, -16); ctx.lineTo(-28, 0); ctx.lineTo(-32, 16); ctx.lineTo(-22, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
                // Rear propeller disc blur
                ctx.strokeStyle = 'rgba(226, 232, 240, 0.72)'; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.moveTo(-30, -8); ctx.lineTo(-30, 8); ctx.stroke();
            } else {
                // Su-30MK2 Flanker Twin-Engine Delta-Canard Silhouette (Realistic VPAF Blue-Grey Camo + Twin Amber Afterburners)
                ctx.fillStyle = 'rgba(0,0,0,0.45)';
                ctx.beginPath(); ctx.moveTo(46, 18); ctx.lineTo(-10, -40); ctx.lineTo(-22, -32); ctx.lineTo(-8, 18); ctx.lineTo(-22, 68); ctx.lineTo(-10, 76); ctx.closePath(); ctx.fill();
                // Twin amber-orange afterburners
                ctx.fillStyle = 'rgba(251, 146, 60, 0.9)';
                ctx.beginPath(); ctx.moveTo(-34, -7); ctx.lineTo(-54, -4); ctx.lineTo(-34, -1); ctx.closePath(); ctx.fill();
                ctx.beginPath(); ctx.moveTo(-34, 1); ctx.lineTo(-54, 4); ctx.lineTo(-34, 7); ctx.closePath(); ctx.fill();
                // Airframe (realistic military slate blue-grey, zero neon cyan!)
                ctx.fillStyle = '#3b4c5e'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.8;
                ctx.beginPath();
                ctx.moveTo(42, 0); ctx.lineTo(18, -5); ctx.lineTo(12, -15); ctx.lineTo(4, -8);
                ctx.lineTo(-10, -40); ctx.lineTo(-22, -34); ctx.lineTo(-16, -10);
                ctx.lineTo(-34, -18); ctx.lineTo(-36, -6); ctx.lineTo(-28, 0);
                ctx.lineTo(-36, 6); ctx.lineTo(-34, 18); ctx.lineTo(-16, 10);
                ctx.lineTo(-22, 34); ctx.lineTo(-10, 40); ctx.lineTo(4, 8);
                ctx.lineTo(12, 15); ctx.lineTo(18, 5);
                ctx.closePath(); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.ellipse(20, 0, 7.5, 2.8, 0, 0, Math.PI * 2); ctx.fill();
            }
        }
        ctx.restore();
    }
}

function drawWaterAndProps() {
    const m = state.mission, t = performance.now() * 0.0006;
    if (m.riverPoints) {
        ctx.save(); ctx.strokeStyle = 'rgba(180, 230, 215, 0.22)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
        for (let i = 0; i < m.riverPoints.length - 1; i++) {
            const p1 = m.riverPoints[i], p2 = m.riverPoints[i + 1];
            for (let k = 0; k < 2; k++) {
                const frac = (t * 0.5 + i * 0.27 + k * 0.5) % 1;
                const wx = lerp(p1.x, p2.x, frac), wy = lerp(p1.y, p2.y, frac);
                if (isPointOnBridge(m, wx, wy)) continue;
                const ang = Math.atan2(p2.y - p1.y, p2.x - p1.x);
                ctx.beginPath(); ctx.moveTo(wx - Math.cos(ang) * 10, wy - Math.sin(ang) * 10); ctx.lineTo(wx + Math.cos(ang) * 10, wy + Math.sin(ang) * 10); ctx.stroke();
            }
        }
        if (m.shallowFord) {
            ctx.fillStyle = 'rgba(207, 250, 254, 0.65)'; ctx.font = 'bold 11px Inter'; ctx.textAlign = 'center';
            ctx.fillText('SÔNG CẠN (LỘI QUA)', m.shallowFord.x, m.shallowFord.y + 46);
        }
        ctx.restore();
    }
    if (m.hqBuilding) {
        const rx = m.hqBuilding.x + 125, ry = m.hqBuilding.y + 32;
        ctx.save(); ctx.translate(rx, ry);
        ctx.fillStyle = '#333'; ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill();
        ctx.rotate(t * 2.5); ctx.strokeStyle = '#d1d5db'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.stroke(); ctx.restore();
    }
    if (m.harborWater) {
        ctx.save(); ctx.strokeStyle = 'rgba(125,211,252,0.16)'; ctx.lineWidth = 2;
        for (let i = 0; i < 16; i++) {
            const wx = ((i * 145 + t * 65) % WORLD_W), wy = 28 + (i % 5) * 38;
            if (wx > m.harborWater.pierX && wx < m.harborWater.pierX + m.harborWater.pierW && wy > m.harborWater.pierY) continue;
            ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + 24, wy); ctx.stroke();
        }
        ctx.restore();
    }
}

function drawJaggedPoly(c, cx, cy, rx, ry, seed, sides = 11) {
    c.beginPath();
    for (let i = 0; i < sides; i++) {
        const a = (i / sides) * Math.PI * 2;
        const n = Math.sin(seed * 0.37 + i * 2.71) * 0.14 + Math.cos(seed * 0.19 - i * 4.13) * 0.09;
        const px = cx + Math.cos(a) * rx * (1 + n);
        const py = cy + Math.sin(a) * ry * (1 + n);
        if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
}

function drawRopeLadder(c, x1, y1, x2, y2, deployed) {
    const len = Math.hypot(x2 - x1, y2 - y1);
    const ang = Math.atan2(y2 - y1, x2 - x1);
    c.save(); c.translate(x1, y1); c.rotate(ang);
    if (!deployed) {
        // Subtle iron anchor piton & climb hint before deployment
        c.fillStyle = '#cbd5e1'; c.beginPath(); c.arc(0, 0, 3.2, 0, Math.PI * 2); c.fill();
        c.strokeStyle = 'rgba(251, 191, 36, 0.45)'; c.lineWidth = 1.5; c.setLineDash([4, 4]);
        c.beginPath(); c.moveTo(0, 0); c.lineTo(len, 0); c.stroke(); c.setLineDash([]);
        c.restore(); return;
    }
    // Cast shadow of rope ladder
    c.strokeStyle = 'rgba(0,0,0,0.45)'; c.lineWidth = 11;
    c.beginPath(); c.moveTo(2, 3); c.lineTo(len + 2, 3); c.stroke();
    // Twin braided ropes
    c.strokeStyle = '#d6b376'; c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(0, -5); c.lineTo(len, -5);
    c.moveTo(0, 5); c.lineTo(len, 5);
    c.stroke();
    // Horizontal wooden rungs
    c.strokeStyle = '#7c4a21'; c.lineWidth = 2.6;
    for (let d = 5; d < len - 3; d += 7) {
        c.beginPath(); c.moveTo(d, -5.8); c.lineTo(d, 5.8); c.stroke();
    }
    // Top anchor pitons
    c.fillStyle = '#e2e8f0';
    c.beginPath(); c.arc(0, -5, 2.3, 0, Math.PI * 2); c.arc(0, 5, 2.3, 0, Math.PI * 2); c.fill();
    c.restore();
}

function drawVantageAndTunnels() {
    const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.005);
    for (const vp of state.vantagePoints) {
        const isTower = /CHÒI|THÁP|MÁI/i.test(vp.label || '');
        const vSeed = Math.floor(vp.x * 11 + vp.y * 5);
        ctx.save();
        if (vp.hideRock) {
            // Clean elevated observation deck without rock polygon clutter
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.28 + pulse * 0.25})`;
            ctx.lineWidth = 2; ctx.setLineDash([8, 6]);
            ctx.beginPath(); ctx.arc(vp.x, vp.y, vp.r, 0, Math.PI * 2); ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
            continue;
        } else if (isTower) {
            // Square timber/steel watchtower platform with corner posts & parapet
            const s = vp.r * 1.48;
            ctx.fillStyle = 'rgba(0,0,0,0.5)';
            ctx.fillRect(vp.x - s / 2 + 8, vp.y - s / 2 + 10, s, s);
            ctx.fillStyle = '#4b3f30'; ctx.strokeStyle = '#1b1610'; ctx.lineWidth = 2.6;
            ctx.fillRect(vp.x - s / 2, vp.y - s / 2, s, s); ctx.strokeRect(vp.x - s / 2, vp.y - s / 2, s, s);
            // Wooden deck planks
            ctx.strokeStyle = 'rgba(20,16,10,0.45)'; ctx.lineWidth = 1.2;
            for (let py = vp.y - s / 2 + 9; py < vp.y + s / 2; py += 9) {
                ctx.beginPath(); ctx.moveTo(vp.x - s / 2, py); ctx.lineTo(vp.x + s / 2, py); ctx.stroke();
            }
            // Tactical cyan elevation rim
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.45 + pulse * 0.35})`; ctx.lineWidth = 2;
            ctx.strokeRect(vp.x - s / 2 + 3, vp.y - s / 2 + 3, s - 6, s - 6);
        } else {
            // Jagged multi-tiered rocky peak cliff plateau (not a plain circle!)
            drawJaggedPoly(ctx, vp.x + 8, vp.y + 10, vp.r * 1.08, vp.r * 0.96, vSeed, 11);
            ctx.fillStyle = 'rgba(0,0,0,0.48)'; ctx.fill();

            // Steep outer cliff slope
            drawJaggedPoly(ctx, vp.x, vp.y, vp.r * 1.06, vp.r * 0.96, vSeed, 11);
            ctx.fillStyle = '#474e45'; ctx.fill();
            ctx.strokeStyle = '#161a16'; ctx.lineWidth = 2.6; ctx.stroke();

            // Mid granite ledge
            drawJaggedPoly(ctx, vp.x - 2, vp.y - 2, vp.r * 0.82, vp.r * 0.75, vSeed + 13, 10);
            ctx.fillStyle = '#646d61'; ctx.fill();
            ctx.strokeStyle = 'rgba(20,24,20,0.6)'; ctx.lineWidth = 1.5; ctx.stroke();

            // Sunlit flat tactical rock summit
            drawJaggedPoly(ctx, vp.x - 3, vp.y - 3, vp.r * 0.56, vp.r * 0.52, vSeed + 29, 9);
            ctx.fillStyle = '#879182'; ctx.fill();
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.48 + pulse * 0.38})`; ctx.lineWidth = 2; ctx.stroke();
        }

        // Draw Rope Ladder draped down cliff edge (deployed or anchor hint)
        const rAng = vp.ropeAngle != null ? vp.ropeAngle : Math.PI * 0.62;
        const rx1 = vp.x + Math.cos(rAng) * (vp.r * 0.58);
        const ry1 = vp.y + Math.sin(rAng) * (vp.r * 0.58);
        const rx2 = vp.x + Math.cos(rAng) * (vp.r + 24);
        const ry2 = vp.y + Math.sin(rAng) * (vp.r + 24);
        drawRopeLadder(ctx, rx1, ry1, rx2, ry2, !!vp.ropeDeployed);

        ctx.fillStyle = 'rgba(186, 230, 253, 0.78)'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(vp.ropeDeployed ? `▲ ${vp.label} [🪜]` : `▲ ${vp.label}`, vp.x, vp.y - vp.r - 9);
        ctx.restore();
    }
    for (const tun of state.tunnels) {
        ctx.save();
        ctx.strokeStyle = state.paused ? 'rgba(56, 189, 248, 0.36)' : 'rgba(56, 189, 248, 0.14)';
        ctx.lineWidth = 2.5; ctx.setLineDash([8, 8]);
        ctx.beginPath(); ctx.moveTo(tun.ax, tun.ay); ctx.lineTo(tun.bx, tun.by); ctx.stroke();
        ctx.setLineDash([]);
        const drawH = (hx, hy) => {
            ctx.fillStyle = '#0f172a'; ctx.strokeStyle = `rgba(45, 212, 191, ${0.55 + pulse * 0.45})`; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.arc(hx, hy, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#2dd4bf'; ctx.font = 'bold 12px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🕳', hx, hy + 1);
            ctx.fillStyle = '#5eead4'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.fillText(tun.label, hx, hy - 24);
        };
        drawH(tun.ax, tun.ay); drawH(tun.bx, tun.by);
        ctx.restore();
    }
}

function normGunType(name) {
    return String(name || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/DICH|CHIEN|THUAT|762MM|545MM|556MM|NATO|SMG|DRAGUNOV|SUNGLUC|SUNGTRUONG|GIAMTHANH/g, '');
}

function switchUnitWeapon(u, targetIdx = null) {
    if (!u || !u.alive || u.isVehicle || !u.weapons || u.weapons.length < 2) return false;
    // Save current ammo into active slot first
    if (u.weapons[u.activeWeaponIdx]) u.weapons[u.activeWeaponIdx].ammo = u.ammo;
    const nextIdx = (targetIdx !== null) ? targetIdx : ((u.activeWeaponIdx + 1) % u.weapons.length);
    u.activeWeaponIdx = nextIdx;
    const w = u.weapons[nextIdx];
    u.weapon = w.name;
    u.damage = w.damage;
    u.range = w.range;
    u.fireRate = w.fireRate;
    u.armorPiercingDefault = !!w.armorPiercing;
    u.hasRpg = !!w.isRocket;
    u.ammo = w.ammo;
    u.maxAmmo = w.maxAmmo;
    u.isPistol = !!w.isPistol;
    const swMult = w.speedMult || 1.0;
    const faPen = (u.firstAidKits || 0) >= 2 ? 0.82 : ((u.firstAidKits || 0) === 1 ? 0.90 : 1.0);
    if (u.baseSpeed) u.speed = Math.round(u.baseSpeed * swMult * faPen);
    if (u.baseStealthSpeed) u.stealthSpeed = Math.round(u.baseStealthSpeed * swMult * faPen);
    sfx.click();
    addFloatingText(u.x, u.y - 24, `🔄 ${w.short} (${w.ammo})${w.isPistol ? ' 🏃+' + Math.round((swMult - 1) * 100) + '% TỐC' : ''}`, '#fde047');
    updateHUD();
    return true;
}

function recalcUnitFirstAidWeight(u) {
    if (!u || u.isVehicle) return;
    const curW = (u.weapons && u.weapons[u.activeWeaponIdx]) ? u.weapons[u.activeWeaponIdx] : null;
    const swMult = (curW && curW.speedMult) ? curW.speedMult : 1.0;
    const faPen = (u.firstAidKits || 0) >= 2 ? 0.82 : ((u.firstAidKits || 0) === 1 ? 0.90 : 1.0);
    if (u.baseSpeed) u.speed = Math.round(u.baseSpeed * swMult * faPen);
    if (u.baseStealthSpeed) u.stealthSpeed = Math.round(u.baseStealthSpeed * swMult * faPen);
}

function useFirstAidKit() {
    const u = getSelectedUnit();
    if (!u || !u.alive || u.isVehicle) return;
    if (u.inVehicleId) { showToast('🩹 Rời khỏi xe trước khi tự băng bó bằng Túi Cứu Thương!', 'amber'); return; }
    if (u.isSwimming) { showToast('🩹 Đang bơi không thể dùng Túi Cứu Thương!', 'amber'); return; }
    const kits = u.firstAidKits || 0;
    if (kits <= 0) { showToast(`🩹 ${u.name} đã hết Túi Cứu Thương — hãy gọi Quân Y hỗ trợ!`, 'amber'); return; }
    if (u.hp >= u.maxHp) { showToast(`🩹 ${u.name} đang đầy máu (100% HP)!`, 'emerald'); return; }
    const healAmt = Math.round(u.maxHp * 0.75);
    u.hp = Math.min(u.maxHp, u.hp + healAmt);
    u.firstAidKits = kits - 1;
    recalcUnitFirstAidWeight(u);
    if (typeof sfx !== 'undefined') (sfx.heal ? sfx.heal() : sfx.click());
    state.effects.push({ type: 'heal', x: u.x, y: u.y, r: 8, maxR: 46, life: 0.45, maxLife: 0.45 });
    addFloatingText(u.x, u.y - 26, `🩹 +${healAmt} HP (+75%)`, '#4ade80');
    if (u.firstAidKits === 0) {
        showToast(`🩹 ${u.name} đã dùng hết Túi Cứu Thương — phục hồi 100% tốc độ chạy & đã có thể nhặt vũ khí địch!`, 'emerald');
    } else {
        showToast(`🩹 ${u.name} dùng 1 Túi Cứu Thương (+75% HP, còn ${u.firstAidKits} túi • nhẹ bớt tải trọng!).`, 'emerald');
    }
    updateHUD();
}

function equipLootDrop(u, drop) {
    if (!u || !u.alive || u.isVehicle || u.inVehicleId || !drop || drop.pickedWeapon) return false;
    if ((u.firstAidKits || 0) > 0) {
        if (typeof sfx !== 'undefined' && sfx.click) sfx.click();
        addFloatingText(u.x, u.y - 28, '🩹 CÒN TÚI CỨU THƯƠNG — KHÔNG NHẶT ĐƯỢC SÚNG!', '#fda4af');
        showToast(`🩹 ${u.name} đang mang ${u.firstAidKits} Túi Cứu Thương nên không thể nhặt vũ khí địch (bảo toàn vai trò Quân Y!).`, 'amber');
        return false;
    }
    if (!u.weapons || u.weapons.length === 0) {
        u.weapons = [{ name: u.weapon, short: u.weapon, damage: u.damage, range: u.range, fireRate: u.fireRate, armorPiercing: !!u.armorPiercingDefault, isRocket: !!u.hasRpg, ammo: u.ammo || 60, maxAmmo: u.maxAmmo || 60 }];
        u.activeWeaponIdx = 0;
    }
    if (u.weapons[u.activeWeaponIdx]) u.weapons[u.activeWeaponIdx].ammo = u.ammo;

    const dropNorm = normGunType(drop.short || drop.weaponName);
    const sameIdx = u.weapons.findIndex(w => {
        const wn = normGunType(w.short || w.name);
        return wn === dropNorm || (dropNorm.length >= 3 && (wn.includes(dropNorm) || dropNorm.includes(wn)));
    });

    drop.pickedWeapon = true;
    drop.pickedAmmo = true;
    if (sameIdx >= 0) {
        // Same weapon as personal/carried gun -> DO NOT count as 2nd gun, only add ammo!
        const w = u.weapons[sameIdx];
        w.ammo = Math.min(w.maxAmmo + 45, w.ammo + drop.ammo);
        if (sameIdx === u.activeWeaponIdx) u.ammo = w.ammo;
        sfx.click();
        addFloatingText(u.x, u.y - 26, `📦 +${drop.ammo} ĐẠN ${w.short}`, '#fbbf24');
        showToast(`📦 ${drop.short} trùng súng đang mang — đã nạp thêm +${drop.ammo} đạn cho ${u.name}!`, 'amber');
        updateHUD();
        return true;
    }

    const newGun = {
        name: drop.weaponName,
        short: drop.short,
        damage: Math.round(drop.damage * (1 + profile.upgrades.firepower * 0.14)),
        range: Math.round(drop.range * (1 + profile.upgrades.optics * 0.12)),
        fireRate: drop.fireRate,
        armorPiercing: !!drop.armorPiercing,
        isRocket: !!drop.isRocket,
        ammo: drop.ammo * 2,
        maxAmmo: drop.ammo * 2
    };
    if (u.weapons.length < 2) {
        u.weapons.push(newGun);
        switchUnitWeapon(u, 1);
        showToast(`🔫 ${u.name} đang mang 2 khẩu (${u.weapons[0].short} & ${newGun.short}) — bấm T để đổi súng!`, 'emerald');
    } else {
        // Replace secondary looted slot (index 1), always keeping personal primary gun in slot 0
        u.weapons[1] = newGun;
        switchUnitWeapon(u, 1);
        showToast(`🔫 ${u.name} đổi khẩu phụ sang ${newGun.short} (giữ khẩu chính ${u.weapons[0].short} — bấm T đổi)!`, 'emerald');
    }
    return true;
}

function drawNightLightProps() {
    const now = performance.now();
    for (const l of (state.nightLights || [])) {
        if (!isInView(l.x, l.y, (l.r || 120) + 90)) continue;
        if (state.fogEnabled && !isPointRevealed(l.x, l.y)) continue;
        ctx.save(); ctx.translate(l.x, l.y);
        if (l.type === 'campfire') {
            const flick = Math.sin(now * 0.015 + (l.phase || 0)) * 2.2;
            // Stone ring
            ctx.fillStyle = '#3f3f46'; ctx.strokeStyle = '#18181b'; ctx.lineWidth = 1.2;
            for (let i = 0; i < 7; i++) {
                const a = (i / 7) * Math.PI * 2;
                ctx.beginPath(); ctx.arc(Math.cos(a) * 9, Math.sin(a) * 9, 2.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            }
            // Crossed charred logs
            ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2.6;
            ctx.beginPath(); ctx.moveTo(-7, -5); ctx.lineTo(7, 5); ctx.moveTo(7, -5); ctx.lineTo(-7, 5); ctx.stroke();
            // Flickering orange/gold flame core
            ctx.fillStyle = 'rgba(249, 115, 22, 0.88)';
            ctx.beginPath(); ctx.arc(0, 0, 5.5 + flick * 0.4, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(254, 240, 138, 0.95)';
            ctx.beginPath(); ctx.arc(flick * 0.25, -0.5, 2.8 + flick * 0.2, 0, Math.PI * 2); ctx.fill();
            // Tiny rising ember spark
            const spY = -((now * 0.02 + (l.phase || 0) * 10) % 14);
            ctx.fillStyle = 'rgba(253, 186, 116, 0.85)';
            ctx.beginPath(); ctx.arc(Math.sin(now * 0.01 + (l.phase || 0)) * 3.5, spY, 1.3, 0, Math.PI * 2); ctx.fill();
        } else if (l.type === 'floodlight') {
            ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            if (state.nightMode) {
                ctx.fillStyle = '#fef9c3';
                ctx.beginPath(); ctx.arc(0, 0, 2.8, 0, Math.PI * 2); ctx.fill();
            }
        } else if (l.type === 'lamp' && state.nightMode) {
            ctx.fillStyle = 'rgba(254, 243, 199, 0.9)';
            ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
    }
}

function drawLootDrops() {
    const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.006);
    for (const d of (state.lootDrops || [])) {
        if (d.pickedWeapon) continue;
        if (state.fogEnabled && !isPointRevealed(d.x, d.y)) continue;
        ctx.save(); ctx.translate(d.x, d.y);
        ctx.fillStyle = `rgba(251, 191, 36, ${0.15 + pulse * 0.2})`;
        ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#292524'; ctx.strokeStyle = d.isRocket ? '#fb923c' : '#fbbf24'; ctx.lineWidth = 1.6;
        drawRoundRect(ctx, -9, -5, 18, 10, 3); ctx.fill(); ctx.stroke();
        // Mini rifle silhouette
        ctx.fillStyle = '#fde047'; ctx.fillRect(-6, -1.5, 12, 2.5);
        ctx.fillStyle = '#fef08a'; ctx.font = 'bold 8.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`🔫 ${d.short}`, 0, -10);
        ctx.restore();
    }
}

function drawBarrels() {
    for (const b of state.barrels) {
        if (!b.exploded && !isPointRevealed(b.x, b.y)) continue;
        ctx.save();
        if (b.exploded) { ctx.fillStyle = 'rgba(20, 18, 16, 0.65)'; ctx.beginPath(); ctx.arc(b.x, b.y, 20, 0, Math.PI * 2); ctx.fill(); ctx.restore(); continue; }
        ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.arc(b.x + 3, b.y + 4, 12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(b.x, b.y, 11.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fef08a'; ctx.font = 'bold 10px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🔥', b.x, b.y + 0.5);
        ctx.restore();
    }
}

function drawLasers() {
    const pulse = 0.55 + 0.45 * Math.sin(performance.now() * 0.015);
    for (const l of state.lasers) {
        if (!isPointRevealed((l.x1 + l.x2) / 2, (l.y1 + l.y2) / 2)) continue;
        ctx.save();
        ctx.fillStyle = '#1e293b'; ctx.strokeStyle = l.active ? '#ef4444' : '#6b7280'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(l.x1, l.y1, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(l.x2, l.y2, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (l.active && !(l.empTimer > 0)) {
            ctx.strokeStyle = `rgba(239, 68, 68, ${0.35 + pulse * 0.35})`; ctx.lineWidth = 7;
            ctx.beginPath(); ctx.moveTo(l.x1, l.y1); ctx.lineTo(l.x2, l.y2); ctx.stroke();
            ctx.strokeStyle = '#fca5a5'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(l.x1, l.y1); ctx.lineTo(l.x2, l.y2); ctx.stroke();
        }
        ctx.restore();
    }
}

function drawExtractionZone() {
    const ex = state.mission.extraction, pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.005);
    ctx.save();
    ctx.strokeStyle = `rgba(52, 211, 153, ${0.42 + pulse * 0.4})`; ctx.lineWidth = 2.5; ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.arc(ex.x, ex.y, ex.r, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    ctx.translate(ex.x, ex.y);
    if (ex.type === 'apc' || ex.type === 'van') {
        ctx.rotate(ex.type === 'apc' ? -0.15 : 0);
        ctx.fillStyle = 'rgba(0,0,0,0.42)'; ctx.fillRect(-30, -14, 66, 36);
        ctx.fillStyle = ex.type === 'apc' ? '#4d5c43' : '#1e293b';
        drawRoundRect(ctx, -32, -18, 64, 34, 6); ctx.fill();
        ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#0f172a'; ctx.fillRect(14, -12, 9, 22);
    } else if (ex.type === 'boat') {
        ctx.fillStyle = '#334155';
        ctx.beginPath(); ctx.moveTo(34, 0); ctx.lineTo(-26, -15); ctx.lineTo(-32, 0); ctx.lineTo(-26, 15); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.5; ctx.stroke();
    }
    ctx.restore();
    ctx.save(); ctx.fillStyle = '#6ee7b7'; ctx.font = 'bold 10.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText(ex.label, ex.x, ex.y + ex.r + 15); ctx.restore();

    // Render Enemy Aircraft Carrier (OP-29) with 3 J-20 fighters OR burning sinking wreck!
    if (state.mission.carrierRect) {
        const cr = state.mission.carrierRect;
        ctx.save();
        ctx.translate(cr.x, cr.y);
        // Sea wake around carrier hull
        ctx.fillStyle = 'rgba(186, 230, 253, 0.22)';
        ctx.beginPath(); ctx.ellipse(cr.w * 0.5, cr.h * 0.5, cr.w * 0.53, cr.h * 0.56, 0, 0, Math.PI * 2); ctx.fill();
        // Steel angled flight deck hull
        ctx.fillStyle = state.carrierSunk ? '#1c1917' : '#334155';
        ctx.strokeStyle = state.carrierSunk ? '#ef4444' : '#cbd5e1';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(85, 22); ctx.lineTo(cr.w - 30, 22); ctx.lineTo(cr.w, cr.h * 0.5);
        ctx.lineTo(cr.w - 30, cr.h - 22); ctx.lineTo(85, cr.h - 22); ctx.lineTo(0, cr.h * 0.65); ctx.lineTo(0, cr.h * 0.35);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Angled flight deck runway markings
        ctx.strokeStyle = state.carrierSunk ? 'rgba(239,68,68,0.35)' : 'rgba(250, 204, 21, 0.72)';
        ctx.lineWidth = 3; ctx.setLineDash([28, 22]);
        ctx.beginPath(); ctx.moveTo(95, cr.h * 0.52); ctx.lineTo(cr.w - 110, cr.h * 0.44); ctx.stroke();
        ctx.setLineDash([]);
        // Starboard Island Superstructure (top-right side of deck)
        ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.5;
        ctx.fillRect(cr.w * 0.62, 34, 155, 68); ctx.strokeRect(cr.w * 0.62, 34, 155, 68);
        // 3 Parked J-20 Stealth Fighters on Deck!
        if (!state.carrierSunk) {
            [[240, 115], [470, 115], [260, 290]].forEach(([jx, jy]) => {
                ctx.save(); ctx.translate(jx, jy); ctx.rotate(0.12);
                ctx.fillStyle = '#475569'; ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.moveTo(38, 0); ctx.lineTo(14, -6); ctx.lineTo(8, -15); ctx.lineTo(2, -7);
                ctx.lineTo(-14, -30); ctx.lineTo(-26, -24); ctx.lineTo(-22, -8);
                ctx.lineTo(-34, -12); ctx.lineTo(-34, 12); ctx.lineTo(-22, 8);
                ctx.lineTo(-26, 24); ctx.lineTo(-14, 30); ctx.lineTo(2, 7); ctx.lineTo(8, 15); ctx.lineTo(14, 6);
                ctx.closePath(); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#38bdf8'; ctx.fillRect(10, -2.5, 12, 5);
                ctx.restore();
            });
        } else {
            // Burning sinking craters & smoke plumes on carrier
            const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.01);
            [[260, 180], [580, 220], [880, 185], [1060, 240]].forEach(([fx, fy]) => {
                ctx.fillStyle = `rgba(239, 68, 68, ${0.45 + pulse * 0.35})`;
                ctx.beginPath(); ctx.arc(fx, fy, 46 + pulse * 10, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = 'rgba(253, 224, 71, 0.72)';
                ctx.beginPath(); ctx.arc(fx, fy, 18, 0, Math.PI * 2); ctx.fill();
            });
        }
        ctx.fillStyle = state.carrierSunk ? '#fca5a5' : '#fef08a';
        ctx.font = '900 18px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(state.carrierSunk ? '🔥 TÀU SÂN BAY ĐỊCH ĐÃ BỊ ĐÁNH CHÌM!' : '🚢 TÀU SÂN BAY ĐỊCH (HQ-19 & TIÊM KÍCH J-20)', cr.w * 0.5, cr.h + 26);
        ctx.restore();
    }

    // Render VNA Flagpole on Island (OP-29)
    if (state.flagPole) {
        const fp = state.flagPole;
        ctx.save(); ctx.translate(fp.x, fp.y);
        ctx.fillStyle = '#334155'; ctx.strokeStyle = fp.raised ? '#facc15' : '#94a3b8'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(0, -34); ctx.stroke();
        if (fp.raised) {
            const wave = Math.sin(performance.now() * 0.008) * 3;
            ctx.fillStyle = '#dc2626';
            ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(38, -32 + wave); ctx.lineTo(38, -10 + wave); ctx.lineTo(0, -12); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#facc15'; ctx.font = 'bold 14px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText('★', 19, -22 + wave * 0.5);
        } else if (fp.progress > 0) {
            ctx.strokeStyle = '#facc15'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(0, 0, 27, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * fp.progress); ctx.stroke();
        }
        ctx.fillStyle = fp.raised ? '#86efac' : '#fde047';
        ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(fp.raised ? '🇻🇳 CỜ VNA ĐÃ TUNG BAY!' : '🚩 TREO CỜ VNA (TIẾN LẠI GẦN)', 0, -44);
        ctx.restore();
    }

    // Render roaring Anti-Ship Missiles streaking toward the Aircraft Carrier
    for (const msl of (state.antiShipMissiles || [])) {
        if (msl.delay > 0) continue;
        ctx.save(); ctx.translate(msl.x, msl.y); ctx.rotate(msl.angle || 0);
        ctx.fillStyle = 'rgba(251, 146, 60, 0.92)';
        ctx.beginPath(); ctx.moveTo(-8, -4.5); ctx.lineTo(-42, 0); ctx.lineTo(-8, 4.5); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(-8, -3, 22, 6);
        ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.moveTo(14, -3); ctx.lineTo(22, 0); ctx.lineTo(14, 3); ctx.closePath(); ctx.fill();
        ctx.restore();
    }
}

function drawStructuresAndObjectives() {
    for (const t of state.c4Targets) {
        if (!t.destroyed && !isPointRevealed(t.x, t.y)) continue;
        ctx.save();
        if (t.isB52) {
            ctx.translate(t.x, t.y);
            if (!t.destroyed) {
                // Massive top-down B-52 Stratofortress strategic bomber (8 engines, swept wings!)
                ctx.fillStyle = 'rgba(0,0,0,0.48)';
                ctx.beginPath(); ctx.ellipse(10, 12, 130, 88, 0, 0, Math.PI * 2); ctx.fill();
                // Swept main wings (olive-drab SEA camo)
                ctx.fillStyle = '#3f4a36'; ctx.strokeStyle = '#141812'; ctx.lineWidth = 2.4;
                ctx.beginPath();
                ctx.moveTo(0, -18); ctx.lineTo(-145, -62); ctx.lineTo(-140, -82); ctx.lineTo(0, -48);
                ctx.lineTo(140, -82); ctx.lineTo(145, -62); ctx.closePath();
                ctx.fill(); ctx.stroke();
                // 4 Twin-Engine Pods (8 engines total!)
                ctx.fillStyle = '#1f2428';
                [-105, -55, 55, 105].forEach(ex => { ctx.fillRect(ex - 7, -42, 14, 24); });
                // Tail stabilizers
                ctx.fillStyle = '#36402e';
                ctx.beginPath();
                ctx.moveTo(0, -108); ctx.lineTo(-54, -126); ctx.lineTo(-50, -138); ctx.lineTo(0, -122);
                ctx.lineTo(50, -138); ctx.lineTo(54, -126); ctx.closePath();
                ctx.fill(); ctx.stroke();
                // Long narrow strategic fuselage
                ctx.fillStyle = '#4b5542';
                drawRoundRect(ctx, -14, -134, 28, 225, 12); ctx.fill(); ctx.stroke();
                // Cockpit glass & C4 bomb-bay highlight
                ctx.fillStyle = '#0f172a'; ctx.fillRect(-7, 68, 14, 9);
                const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.008);
                ctx.strokeStyle = `rgba(249, 115, 22, ${0.5 + pulse * 0.45})`; ctx.lineWidth = 2.2;
                ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.stroke();
                ctx.fillStyle = '#fdba74'; ctx.font = 'bold 10.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
                ctx.fillText(`[C4] ✈️ ${t.label}`, 0, 108);
            } else {
                // Scorched B-52 wreckage crater
                ctx.fillStyle = 'rgba(18, 14, 12, 0.9)'; ctx.beginPath(); ctx.ellipse(0, 0, 115, 78, 0, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#292524'; ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = 'rgba(234, 88, 12, 0.55)'; ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#86efac'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
                ctx.fillText(`✓ ĐÃ PHÁ HỦY ${t.label}`, 0, 96);
            }
        } else if (t.isJ20) {
            ctx.translate(t.x, t.y);
            const ang = (t.angle !== undefined) ? t.angle : -0.98;
            if (!t.destroyed) {
                ctx.save();
                ctx.rotate(ang);
                // Ground shadow
                ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
                ctx.beginPath(); ctx.ellipse(-4, 8, 48, 30, 0, 0, Math.PI * 2); ctx.fill();
                // Stealth delta main wings (Chengdu J-20 dark radar-absorbent grey)
                ctx.fillStyle = '#334155'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.8;
                ctx.beginPath();
                ctx.moveTo(12, 0); ctx.lineTo(-18, -32); ctx.lineTo(-28, -28); ctx.lineTo(-24, -8);
                ctx.lineTo(-24, 8); ctx.lineTo(-28, 28); ctx.lineTo(-18, 32); ctx.closePath();
                ctx.fill(); ctx.stroke();
                // Signature J-20 forward canards
                ctx.fillStyle = '#475569';
                ctx.beginPath();
                ctx.moveTo(24, -4); ctx.lineTo(10, -16); ctx.lineTo(6, -12); ctx.lineTo(14, -4); ctx.closePath();
                ctx.moveTo(24, 4); ctx.lineTo(10, 16); ctx.lineTo(6, 12); ctx.lineTo(14, 4); ctx.closePath();
                ctx.fill(); ctx.stroke();
                // Angular stealth fuselage nose-to-tail
                ctx.fillStyle = '#475569';
                ctx.beginPath();
                ctx.moveTo(46, 0); ctx.lineTo(24, -8); ctx.lineTo(-36, -9); ctx.lineTo(-42, -5);
                ctx.lineTo(-42, 5); ctx.lineTo(-36, 9); ctx.lineTo(24, 8); ctx.closePath();
                ctx.fill(); ctx.stroke();
                // Twin canted V-tail fins & afterburner nozzles
                ctx.fillStyle = '#1e293b';
                ctx.fillRect(-44, -8, 7, 5); ctx.fillRect(-44, 3, 7, 5);
                ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
                ctx.beginPath(); ctx.moveTo(-26, -7); ctx.lineTo(-39, -15); ctx.moveTo(-26, 7); ctx.lineTo(-39, 15); ctx.stroke();
                // Golden stealth cockpit canopy
                ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.1;
                ctx.beginPath(); ctx.ellipse(21, 0, 10, 3.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                // Red PLB wing markings
                ctx.fillStyle = '#dc2626';
                ctx.fillRect(-17, -23, 6, 3); ctx.fillRect(-17, 20, 6, 3);
                ctx.restore();
                // Pulsing target ring & label
                const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.008 + t.x * 0.01);
                ctx.strokeStyle = `rgba(249, 115, 22, ${0.42 + pulse * 0.45})`; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.stroke();
                ctx.fillStyle = '#fdba74'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
                ctx.fillText(`✈️ ${t.label}`, 0, 44);
            } else {
                // Scorched burning J-20 wreckage crater
                ctx.fillStyle = 'rgba(18, 14, 12, 0.9)';
                ctx.beginPath(); ctx.ellipse(0, 0, 44, 32, ang, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#292524';
                ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill();
                const flick = 0.5 + 0.5 * Math.sin(performance.now() * 0.014 + t.y);
                ctx.fillStyle = `rgba(234, 88, 12, ${0.45 + flick * 0.4})`;
                ctx.beginPath(); ctx.arc(0, 0, 11 + flick * 4, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#86efac'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
                ctx.fillText(`🔥 ĐÃ PHÁ ${t.label}`, 0, 40);
            }
        } else if (!t.destroyed) {
            ctx.fillStyle = '#3f3425'; ctx.strokeStyle = '#f97316'; ctx.lineWidth = 2;
            ctx.fillRect(t.x - 24, t.y - 18, 48, 36); ctx.strokeRect(t.x - 24, t.y - 18, 48, 36);
            const blink = Math.sin(performance.now() * 0.009) > 0;
            ctx.fillStyle = blink ? '#ef4444' : '#7f1d1d'; ctx.beginPath(); ctx.arc(t.x + 14, t.y - 10, 3.5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fdba74'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText(`[C4] ${t.label}`, t.x, t.y - 24);
        } else {
            ctx.fillStyle = '#1c1917'; ctx.beginPath(); ctx.arc(t.x, t.y, 28, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#44403c'; ctx.beginPath(); ctx.arc(t.x, t.y, 14, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
    }
    for (const it of state.intels) {
        if (it.hacked || !isPointRevealed(it.x, it.y)) continue;
        ctx.save();
        const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.007);
        ctx.strokeStyle = `rgba(56,189,248,${0.45 + pulse * 0.5})`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(it.x, it.y, 18, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#0ea5e9'; ctx.fillRect(it.x - 10, it.y - 8, 20, 16);
        ctx.fillStyle = '#e0f2fe'; ctx.fillRect(it.x - 6, it.y - 4, 12, 8);
        if (it.progress > 0) { ctx.strokeStyle = '#34d399'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(it.x, it.y, 23, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * it.progress); ctx.stroke(); }
        ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(it.label, it.x, it.y - 24); ctx.restore();
    }
    for (const b of state.breakers) {
        if (!b.disabled && !isPointRevealed(b.x, b.y)) continue;
        ctx.save();
        ctx.fillStyle = b.disabled ? '#374151' : '#1e293b'; ctx.strokeStyle = b.disabled ? '#6b7280' : '#facc15'; ctx.lineWidth = 2;
        ctx.fillRect(b.x - 13, b.y - 13, 26, 26); ctx.strokeRect(b.x - 13, b.y - 13, 26, 26);
        ctx.fillStyle = b.disabled ? '#6b7280' : '#facc15'; ctx.font = 'bold 13px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('⚡', b.x, b.y + 1);
        ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.fillText(b.disabled ? 'ĐÃ NGẮT ĐIỆN' : b.label, b.x, b.y - 20); ctx.restore();
    }
                for (const w of state.walls) {
        if (w.type === 'hq' || w.type === 'container') continue;
        ctx.save(); ctx.lineCap = 'square';
        const wLen = Math.hypot(w.x2 - w.x1, w.y2 - w.y1);
        const wAng = Math.atan2(w.y2 - w.y1, w.x2 - w.x1);
        if (w.type === 'wall') {
            // Dramatic directional architectural shadow
            ctx.strokeStyle = 'rgba(0,0,0,0.48)'; ctx.lineWidth = 13;
            ctx.beginPath(); ctx.moveTo(w.x1 + 5, w.y1 + 7); ctx.lineTo(w.x2 + 5, w.y2 + 7); ctx.stroke();
            // Dark ink outer casing
            ctx.strokeStyle = '#171917'; ctx.lineWidth = 11.5;
            ctx.beginPath(); ctx.moveTo(w.x1, w.y1); ctx.lineTo(w.x2, w.y2); ctx.stroke();
            // Weathered concrete top surface
            ctx.strokeStyle = state.mission.terrain === 'snow' ? '#7c8ea3' : '#969184'; ctx.lineWidth = 8;
            ctx.beginPath(); ctx.moveTo(w.x1, w.y1); ctx.lineTo(w.x2, w.y2); ctx.stroke();
            // Sunlit top-left architectural bevel highlight
            ctx.strokeStyle = 'rgba(255,250,235,0.28)'; ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.moveTo(w.x1 - 1.5, w.y1 - 1.5); ctx.lineTo(w.x2 - 1.5, w.y2 - 1.5); ctx.stroke();
        } else if (w.type === 'sandbag') {
            // TB1-Standard 2-Layer Staggered Military Sandbag Parapet with cast shadow & NW highlight
            const bagCount = Math.max(2, Math.round(wLen / 17));
            const nx = -(w.y2 - w.y1) / Math.max(1, wLen), ny = (w.x2 - w.x1) / Math.max(1, wLen);
            for (let layer = 0; layer < 2; layer++) {
                const off = (layer === 0 ? -3.6 : 3.6);
                const stagger = layer * 0.42;
                for (let bi = 0; bi < bagCount; bi++) {
                    const t = Math.min(0.98, (bi + 0.5 + stagger) / bagCount);
                    const bx = w.x1 + (w.x2 - w.x1) * t + nx * off;
                    const by = w.y1 + (w.y2 - w.y1) * t + ny * off;
                    ctx.save(); ctx.translate(bx, by); ctx.rotate(wAng);
                    ctx.fillStyle = 'rgba(0,0,0,0.38)';
                    ctx.beginPath(); ctx.ellipse(2.6, 3.8, 8.8, 4.8, 0, 0, Math.PI * 2); ctx.fill();
                    ctx.fillStyle = (bi + layer) % 2 === 0 ? '#9c8460' : '#89724f';
                    ctx.strokeStyle = '#2b2216'; ctx.lineWidth = 1.4;
                    ctx.beginPath(); ctx.ellipse(0, 0, 8.6, 4.7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                    ctx.fillStyle = 'rgba(248, 236, 206, 0.28)';
                    ctx.beginPath(); ctx.ellipse(-1.5, -1.3, 4.8, 1.9, 0, 0, Math.PI * 2); ctx.fill();
                    ctx.restore();
                }
            }
        } else if (w.type === 'weak_wall') {
            ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 12;
            ctx.beginPath(); ctx.moveTo(w.x1 + 4, w.y1 + 5); ctx.lineTo(w.x2 + 4, w.y2 + 5); ctx.stroke();
            ctx.strokeStyle = '#291c0d'; ctx.lineWidth = 11;
            ctx.beginPath(); ctx.moveTo(w.x1, w.y1); ctx.lineTo(w.x2, w.y2); ctx.stroke();
            ctx.strokeStyle = '#d97706'; ctx.lineWidth = 7.5; ctx.setLineDash([10, 5]);
            ctx.beginPath(); ctx.moveTo(w.x1, w.y1); ctx.lineTo(w.x2, w.y2); ctx.stroke(); ctx.setLineDash([]);
            ctx.fillStyle = '#fde047'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText('TƯỜNG YẾU [C4]', (w.x1 + w.x2) / 2, (w.y1 + w.y2) / 2 - 11);
        } else if (w.type === 'fence') {
            // Perimeter barbed wire coils like reference image
            ctx.strokeStyle = 'rgba(0,0,0,0.32)'; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.moveTo(w.x1 + 3, w.y1 + 4); ctx.lineTo(w.x2 + 3, w.y2 + 4); ctx.stroke();
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(w.x1, w.y1); ctx.lineTo(w.x2, w.y2); ctx.stroke();
            const coils = Math.max(3, Math.floor(wLen / 13));
            ctx.strokeStyle = 'rgba(203, 213, 225, 0.72)'; ctx.lineWidth = 1.2;
            for (let ci = 0; ci < coils; ci++) {
                const t = (ci + 0.5) / coils;
                const cx = w.x1 + (w.x2 - w.x1) * t, cy = w.y1 + (w.y2 - w.y1) * t;
                ctx.beginPath(); ctx.arc(cx, cy, 4.2, 0, Math.PI * 2); ctx.stroke();
            }
        }
        ctx.restore();
    }
}

function drawCone(ox, oy, angle, fov, range, colorStart, colorEnd) {
    const halfFov = fov * 0.5;
    const rays = 60;
    const angles = [];
    for (let i = 0; i <= rays; i++) {
        angles.push(-halfFov + (fov * i) / rays);
    }
    // Inject exact wall endpoint angles inside the FOV for razor-sharp wall corners (zero wall bleeding!)
    for (const w of state.walls) {
        if (!w.blocksSight) continue;
        const pts = [[w.x1, w.y1], [w.x2, w.y2]];
        for (const [px, py] of pts) {
            if (dist(ox, oy, px, py) > range + 20) continue;
            const rel = normAngle(Math.atan2(py - oy, px - ox) - angle);
            if (rel > -halfFov && rel < halfFov) {
                angles.push(rel - 0.0008, rel, rel + 0.0008);
            }
        }
    }
    angles.sort((a, b) => a - b);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    for (let i = 0; i < angles.length; i++) {
        const a = angle + angles[i];
        const rx = ox + Math.cos(a) * range;
        const ry = oy + Math.sin(a) * range;
        const minT = castRayT(ox, oy, rx, ry, false, false);
        ctx.lineTo(ox + (rx - ox) * minT, oy + (ry - oy) * minT);
    }
    ctx.closePath();
    const grad = ctx.createRadialGradient(ox, oy, 8, ox, oy, range);
    grad.addColorStop(0, colorStart); grad.addColorStop(1, colorEnd);
    ctx.fillStyle = grad; ctx.fill(); ctx.restore();
}

function drawVisionCones() {
    for (const c of state.cameras) {
        if (!c.active || c.empTimer > 0 || !isPointRevealed(c.x, c.y)) continue;
        const alerting = c.suspicion > 15 || c.alertTimer > 0;
        drawCone(c.x, c.y, c.angle, c.fov, c.range, alerting ? 'rgba(239,68,68,0.42)' : 'rgba(56,189,248,0.28)', alerting ? 'rgba(239,68,68,0.03)' : 'rgba(56,189,248,0.02)');
    }
    for (const e of state.enemies) {
        if (!e.alive || e.moleDisguised || (e.empTimer > 0) || !isInView(e.x, e.y, (e.visionRange || 260) + 40) || !isPointRevealed(e.x, e.y, e.intelTimer)) continue;
        let c1 = 'rgba(234, 179, 8, 0.24)', c2 = 'rgba(234, 179, 8, 0.02)';
        if (e.role === 'sniper' && e.alertState === 'patrol') { c1 = 'rgba(244, 63, 94, 0.26)'; c2 = 'rgba(244, 63, 94, 0.03)'; }
        if (e.alertState === 'combat') { c1 = 'rgba(239,68,68,0.44)'; c2 = 'rgba(239,68,68,0.04)'; }
        else if (e.alertState === 'investigate' || e.alertState === 'take_cover' || e.suspicion > 15) { c1 = 'rgba(249,115,22,0.36)'; c2 = 'rgba(249,115,22,0.03)'; }
        drawCone(e.x, e.y, e.angle, e.fov, e.visionRange, c1, c2);
        if (e.role === 'sniper') {
            const rx = e.x + Math.cos(e.angle) * e.visionRange, ry = e.y + Math.sin(e.angle) * e.visionRange;
            const minT = castRayT(e.x, e.y, rx, ry, false, false);
            ctx.save(); ctx.strokeStyle = 'rgba(244, 63, 94, 0.55)'; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.lineTo(e.x + (rx - e.x) * minT, e.y + (ry - e.y) * minT); ctx.stroke(); ctx.restore();
        }
    }
}

function drawWaypoints() {
    for (const u of state.squad) {
        if (!u.alive || u.waypoints.length === 0) continue;
        const isSel = u.id === state.selectedId || (state.selectedIds && state.selectedIds.includes(u.id));
        ctx.save();
        // Dark halo under dashed line for high readability on any terrain
        ctx.strokeStyle = 'rgba(0,0,0,0.52)'; ctx.lineWidth = isSel ? 5.2 : 3.6; ctx.setLineDash([9, 6]); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(u.x, u.y); for (const wp of u.waypoints) ctx.lineTo(wp.x, wp.y); ctx.stroke();
        ctx.strokeStyle = isSel ? '#38bdf8' : 'rgba(56, 189, 248, 0.65)'; ctx.lineWidth = isSel ? 2.8 : 1.9;
        ctx.beginPath(); ctx.moveTo(u.x, u.y); for (const wp of u.waypoints) ctx.lineTo(wp.x, wp.y); ctx.stroke();
        ctx.setLineDash([]);
        // Directional tactical arrowhead at final waypoint
        const lastWp = u.waypoints[u.waypoints.length - 1];
        const prevWp = u.waypoints.length >= 2 ? u.waypoints[u.waypoints.length - 2] : { x: u.x, y: u.y };
        const tipAng = Math.atan2(lastWp.y - prevWp.y, lastWp.x - prevWp.x);
        ctx.save(); ctx.translate(lastWp.x, lastWp.y); ctx.rotate(tipAng);
        ctx.fillStyle = isSel ? '#38bdf8' : 'rgba(56, 189, 248, 0.8)';
        ctx.strokeStyle = '#08131a'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-6, -6); ctx.lineTo(-3, 0); ctx.lineTo(-6, 6); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();
        ctx.restore();
    }

    
}

function drawSkillOverlay() {
    // Contextual Co-op Wall Boost / Roof Breach indicator (makes vaulting effortless!)
    if (!state.targetingLaw && !state.targetingGrenade && !state.targetingSkill && !state.targetingSupport) {
        const selU = getSelectedUnit();
        const opp = selU ? findWallBoostOpportunity(selU) : null;
        if (opp && opp.mode === 'vault') {
            const pulse = 0.55 + 0.45 * Math.sin(performance.now() * 0.008);
            ctx.save();
            // Glowing cyan-emerald highlight along the climbable wall
            ctx.strokeStyle = `rgba(34, 211, 238, ${0.6 + pulse * 0.35})`;
            ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(opp.wall.x1, opp.wall.y1); ctx.lineTo(opp.wall.x2, opp.wall.y2); ctx.stroke();
            // Dashed link to buddy + safe landing marker on the other side
            ctx.strokeStyle = 'rgba(52, 211, 153, 0.75)'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
            ctx.beginPath(); ctx.moveTo(selU.x, selU.y); ctx.lineTo(opp.buddy.x, opp.buddy.y); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(selU.x, selU.y); ctx.lineTo(opp.spotU.x, opp.spotU.y); ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = `rgba(52, 211, 153, ${0.28 + pulse * 0.25})`; ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(opp.spotU.x, opp.spotU.y, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#67e8f9'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText('🧗 BẤM [B] VƯỢT TƯỜNG', opp.cp.x, opp.cp.y - 16);
            ctx.restore();
        } else if (opp && opp.mode === 'breach_roof') {
            ctx.save();
            ctx.fillStyle = '#fde047'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText('💥 BẤM [B] PHÁ NÓC XUỐNG', selU.x, selU.y - 34);
            ctx.restore();
        }
    }
    if (state.targetingLaw) {
        const u = getSelectedUnit();
        if (u && u.alive) {
            ctx.save();
            ctx.strokeStyle = 'rgba(239, 68, 68, 0.85)'; ctx.fillStyle = 'rgba(239, 68, 68, 0.06)';
            ctx.lineWidth = 2; ctx.setLineDash([8, 5]);
            ctx.beginPath(); ctx.arc(u.x, u.y, 370, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            if (dist(u.x, u.y, mouseWorld.x, mouseWorld.y) <= 370) {
                ctx.strokeStyle = 'rgba(251, 146, 60, 0.85)'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
                ctx.beginPath(); ctx.moveTo(u.x, u.y); ctx.lineTo(mouseWorld.x, mouseWorld.y); ctx.stroke();
                ctx.fillStyle = 'rgba(239, 68, 68, 0.22)'; ctx.strokeStyle = 'rgba(248, 113, 113, 0.95)';
                ctx.setLineDash([]);
                ctx.beginPath(); ctx.arc(mouseWorld.x, mouseWorld.y, 118, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            }
            ctx.restore();
        }
        return;
    }
    if (state.targetingGrenade) {
        const u = getSelectedUnit();
        if (u && u.alive) {
            ctx.save();
            ctx.strokeStyle = 'rgba(251, 146, 60, 0.85)'; ctx.fillStyle = 'rgba(251, 146, 60, 0.08)';
            ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
            ctx.beginPath(); ctx.arc(u.x, u.y, 145, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            if (dist(u.x, u.y, mouseWorld.x, mouseWorld.y) <= 145) {
                ctx.fillStyle = 'rgba(239, 68, 68, 0.18)'; ctx.strokeStyle = 'rgba(248, 113, 113, 0.9)';
                ctx.setLineDash([]);
                ctx.beginPath(); ctx.arc(mouseWorld.x, mouseWorld.y, 102, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            }
            ctx.restore();
        }
    }
    if (state.targetingUgl) {
        const u = getSelectedUnit();
        if (u && u.alive) {
            ctx.save();
            ctx.strokeStyle = 'rgba(245, 158, 11, 0.88)'; ctx.fillStyle = 'rgba(245, 158, 11, 0.06)';
            ctx.lineWidth = 2.2; ctx.setLineDash([9, 5]);
            ctx.beginPath(); ctx.arc(u.x, u.y, 480, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            if (dist(u.x, u.y, mouseWorld.x, mouseWorld.y) <= 480) {
                ctx.strokeStyle = 'rgba(251, 146, 60, 0.9)'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
                ctx.beginPath(); ctx.moveTo(u.x, u.y); ctx.lineTo(mouseWorld.x, mouseWorld.y); ctx.stroke();
                ctx.fillStyle = 'rgba(239, 68, 68, 0.22)'; ctx.strokeStyle = 'rgba(251, 146, 60, 0.95)';
                ctx.setLineDash([]);
                ctx.beginPath(); ctx.arc(mouseWorld.x, mouseWorld.y, 108, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            }
            ctx.restore();
        }
    }
    // Draw active Free-Fire suppressive vectors for all firing units
    for (const fu of state.squad) {
        if (!fu.alive || !fu.freeFireTarget) continue;
        ctx.save();
        ctx.strokeStyle = 'rgba(251, 146, 60, 0.55)'; ctx.lineWidth = 2; ctx.setLineDash([7, 6]);
        ctx.beginPath(); ctx.moveTo(fu.x, fu.y); ctx.lineTo(fu.freeFireTarget.x, fu.freeFireTarget.y); ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(fu.freeFireTarget.x, fu.freeFireTarget.y, 14, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(fu.freeFireTarget.x - 19, fu.freeFireTarget.y); ctx.lineTo(fu.freeFireTarget.x + 19, fu.freeFireTarget.y);
        ctx.moveTo(fu.freeFireTarget.x, fu.freeFireTarget.y - 19); ctx.lineTo(fu.freeFireTarget.x, fu.freeFireTarget.y + 19);
        ctx.stroke();
        ctx.restore();
    }
    if (state.targetingFreeFire) {
        const units = getSelectedUnits().filter(u => u.alive && !u.isSwimming);
        ctx.save();
        for (const u of units) {
            ctx.strokeStyle = 'rgba(249, 115, 22, 0.85)'; ctx.lineWidth = 2.2; ctx.setLineDash([8, 5]);
            ctx.beginPath(); ctx.moveTo(u.x, u.y); ctx.lineTo(mouseWorld.x, mouseWorld.y); ctx.stroke();
        }
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(249, 115, 22, 0.16)'; ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(mouseWorld.x, mouseWorld.y, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fed7aa'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('🔥 CLICK ĐỂ BẮN ÁP CHẾ HƯỚNG NÀY', mouseWorld.x, mouseWorld.y - 26);
        ctx.restore();
    }
    if (!state.targetingSkill) return;
    const u = getSelectedUnit();
    if (!u || !u.alive) return;
    ctx.save();
    if (u.id === 'leader') {
        ctx.strokeStyle = 'rgba(251,191,36,0.75)'; ctx.fillStyle = 'rgba(251,191,36,0.08)'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.arc(u.x, u.y, 290, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (u.id === 'sniper' || u.id === 'sniper2') {
        const maxRange = (u.onVantage ? u.range * 1.3 : u.range) + 55;
        ctx.strokeStyle = 'rgba(56,189,248,0.7)'; ctx.lineWidth = 1.8; ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.arc(u.x, u.y, maxRange, 0, Math.PI * 2); ctx.stroke();
        const clear = hasLineOfSight(u.x, u.y, mouseWorld.x, mouseWorld.y, true, false);
        ctx.strokeStyle = clear ? 'rgba(56,189,248,0.85)' : 'rgba(239,68,68,0.65)'; ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(u.x, u.y); ctx.lineTo(mouseWorld.x, mouseWorld.y); ctx.stroke();
        ctx.strokeStyle = 'rgba(251,146,60,0.85)'; ctx.lineWidth = 2;
        for (const brl of state.barrels) { if (!brl.exploded && isPointRevealed(brl.x, brl.y) && dist(u.x, u.y, brl.x, brl.y) <= maxRange) { ctx.beginPath(); ctx.arc(brl.x, brl.y, 20, 0, Math.PI * 2); ctx.stroke(); } }
    } else if (u.id === 'apc') {
        ctx.strokeStyle = 'rgba(163,230,53,0.8)'; ctx.fillStyle = 'rgba(163,230,53,0.06)'; ctx.lineWidth = 2; ctx.setLineDash([8, 5]);
        ctx.beginPath(); ctx.arc(u.x, u.y, 440, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
    } else if (u.id === 'demo') {
        const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.01);
        ctx.strokeStyle = `rgba(251,146,60,${0.5 + pulse * 0.5})`; ctx.lineWidth = 3;
        for (const w of state.walls) { if (w.type === 'weak_wall') { ctx.beginPath(); ctx.arc((w.x1 + w.x2) / 2, (w.y1 + w.y2) / 2, 32, 0, Math.PI * 2); ctx.stroke(); } }
        for (const t of state.c4Targets) { if (!t.destroyed && isPointRevealed(t.x, t.y)) { ctx.beginPath(); ctx.arc(t.x, t.y, 36, 0, Math.PI * 2); ctx.stroke(); } }
        for (const b of state.breakers) { if (!b.disabled && isPointRevealed(b.x, b.y)) { ctx.beginPath(); ctx.arc(b.x, b.y, 30, 0, Math.PI * 2); ctx.stroke(); } }
    }
    ctx.restore();
}

function drawHostages() {
    if (state.defenseVip && !state.defenseVip.abducted) {
        const vip = state.defenseVip;
        ctx.save(); ctx.translate(vip.x, vip.y);
        const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.007);
        const danger = vip.captureProgress > 0;
        ctx.strokeStyle = danger ? `rgba(239,68,68,${0.6 + pulse * 0.4})` : `rgba(250,204,21,${0.45 + pulse * 0.45})`;
        ctx.lineWidth = danger ? 3.2 : 2.2;
        ctx.beginPath(); ctx.arc(0, 0, 22 + pulse * 3, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#ca8a04'; ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(0, 0, 6.5, 0, Math.PI * 2); ctx.fill();
        if (danger) {
            ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 4.5;
            ctx.beginPath(); ctx.arc(0, 0, 27, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (vip.captureProgress / vip.maxCapture)); ctx.stroke();
        }
        ctx.fillStyle = danger ? '#fca5a5' : '#fde047';
        ctx.font = 'bold 10.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(danger ? '🚨 ĐANG BỊ BẮT CÓC!' : '👨‍💼 YẾU NHÂN', 0, -28);
        ctx.restore();
    }
    for (const h of state.hostages) {
        if (h.extracted || (!h.rescued && !isPointRevealed(h.x, h.y))) continue;
        ctx.save(); ctx.translate(h.x, h.y);
        const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.006);
        const inDanger = (h.dangerProgress || 0) > 0;
        const outerCol = inDanger ? '#ef4444' : (h.vipType === 'teacher' ? '#10b981' : (h.vipType === 'student' ? '#38bdf8' : '#eab308'));
        const innerCol = inDanger ? '#fca5a5' : (h.vipType === 'teacher' ? '#a7f3d0' : (h.vipType === 'student' ? '#bae6fd' : '#fef08a'));
        const ringRgba = inDanger ? `rgba(239,68,68,${0.55 + pulse * 0.45})` : (h.vipType === 'teacher' ? `rgba(16,185,129,${0.4 + pulse * 0.5})` : (h.vipType === 'student' ? `rgba(56,189,248,${0.4 + pulse * 0.5})` : `rgba(250,204,21,${0.4 + pulse * 0.5})`));
        ctx.strokeStyle = ringRgba; ctx.lineWidth = inDanger ? 3 : 2; ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = outerCol; ctx.beginPath(); ctx.arc(0, 0, 10.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = innerCol; ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, Math.PI * 2); ctx.fill();
        if (!h.rescued && h.rescueProgress > 0) { ctx.strokeStyle = '#34d399'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(0, 0, 22, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * h.rescueProgress); ctx.stroke(); }
        if (inDanger) { ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 25, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, h.dangerProgress / 7.5)); ctx.stroke(); }
        ctx.fillStyle = inDanger ? '#fca5a5' : innerCol; ctx.font = 'bold 10px Inter'; ctx.textAlign = 'center';
        ctx.fillText(inDanger ? `🚨 NGUY HIỂM! ${h.label}` : (h.rescued ? `${h.label} (ĐANG SƠ TÁN)` : h.label), 0, -22);
        ctx.restore();
    }
}

function drawCameras() {
    for (const c of state.cameras) {
        if (!isPointRevealed(c.x, c.y)) continue;
        ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.angle);
        ctx.fillStyle = c.active ? '#1e293b' : '#4b5563'; ctx.strokeStyle = c.active ? '#38bdf8' : '#6b7280'; ctx.lineWidth = 1.5;
        ctx.fillRect(-7, -5, 14, 10); ctx.strokeRect(-7, -5, 14, 10);
        ctx.fillStyle = c.active ? (c.suspicion > 15 ? '#ef4444' : '#38bdf8') : '#374151'; ctx.beginPath(); ctx.arc(7, 0, 3, 0, Math.PI * 2); ctx.fill();
        if (c.destroyed) {
            ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.moveTo(-6, -6); ctx.lineTo(6, 6); ctx.moveTo(6, -6); ctx.lineTo(-6, 6); ctx.stroke();
        }
        ctx.restore();
    }
}

function drawTacticalVehicle(x, y, angle, isPlayer) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
    // Deep ground drop shadow
    ctx.fillStyle = 'rgba(0,0,0,0.48)';
    drawRoundRect(ctx, -22, -12, 54, 36, 7); ctx.fill();
    // 4 Tire arches
    ctx.fillStyle = '#111613';
    ctx.fillRect(-20, -20, 12, 4); ctx.fillRect(9, -20, 12, 4);
    ctx.fillRect(-20, 16, 12, 4); ctx.fillRect(9, 16, 12, 4);
    // Armored hull with khaki/olive gradient & dark ink outline
    const hg = ctx.createLinearGradient(-26, -17, 26, 17);
    if (isPlayer) { hg.addColorStop(0, '#627350'); hg.addColorStop(1, '#36422c'); }
    else { hg.addColorStop(0, '#595349'); hg.addColorStop(1, '#332f29'); }
    ctx.fillStyle = hg;
    ctx.strokeStyle = '#101410'; ctx.lineWidth = 2.4;
    drawRoundRect(ctx, -26, -17, 52, 34, 6); ctx.fill(); ctx.stroke();
    // Armor plate seam lines & windshield slit
    ctx.strokeStyle = isPlayer ? 'rgba(190,242,100,0.42)' : 'rgba(248,113,113,0.45)'; ctx.lineWidth = 1.2;
    ctx.strokeRect(-22, -13, 44, 26);
    ctx.fillStyle = '#18242b'; ctx.fillRect(14, -10, 5, 20);
    // Headlights
    ctx.fillStyle = '#fef08a'; ctx.fillRect(24, -13, 2.5, 5); ctx.fillRect(24, 8, 2.5, 5);
    // Roof turret & autocannon barrel
    ctx.fillStyle = '#1a201a'; ctx.fillRect(4, -2.6, 28, 5.2);
    ctx.fillStyle = isPlayer ? '#46543a' : '#423c35';
    ctx.strokeStyle = '#101410'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(-2, 0, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.beginPath(); ctx.arc(-4.5, -2.5, 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
}

function drawTacticalSoldier(angle, opts) {
    const { vestColor, helmetColor, accentColor, weaponKind, hasShield, hasNvg, isMedic, isBoss, whiteScarfAk, scale = 1 } = opts;
    ctx.save(); ctx.scale(scale, scale);
    // Directional ground contact shadow
    ctx.fillStyle = 'rgba(0,0,0,0.46)';
    ctx.beginPath(); ctx.ellipse(3.5, 4.5, 10.5, 12.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.rotate(angle);
    // Arms gripping weapon
    ctx.fillStyle = vestColor; ctx.strokeStyle = '#0c110d'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.ellipse(4.5, 6.2, 5.2, 2.6, -0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(5.5, -4.5, 4.5, 2.4, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Detailed weapon silhouette
    if (weaponKind === 'rpg') {
        ctx.fillStyle = '#9a3412'; ctx.strokeStyle = '#111'; ctx.lineWidth = 1.1;
        ctx.fillRect(-8, 4, 26, 4.2); ctx.strokeRect(-8, 4, 26, 4.2);
        ctx.fillStyle = '#ea580c'; ctx.beginPath(); ctx.moveTo(18, 3); ctx.lineTo(24, 6.1); ctx.lineTo(18, 9.2); ctx.closePath(); ctx.fill();
    } else if (weaponKind === 'sniper') {
        ctx.fillStyle = '#181f26'; ctx.fillRect(3, 1.5, 23, 3.2);
        ctx.fillStyle = '#475569'; ctx.fillRect(7, 0.8, 7, 1.6);
        ctx.fillStyle = '#0f172a'; ctx.fillRect(24, 1.8, 4, 2.6);
    } else if (weaponKind === 'mg') {
        ctx.fillStyle = '#1f2937'; ctx.fillRect(2, 1.2, 19, 4.4);
        ctx.fillStyle = '#4d5d42'; ctx.fillRect(6, 5.2, 5.5, 4.2);
    } else if (whiteScarfAk) {
        // Iconic Wooden-Stock AK-47 with Curved Banana Magazine!
        ctx.fillStyle = '#92400e'; ctx.fillRect(1, 1.8, 6.5, 3.4);      // wood buttstock
        ctx.fillStyle = '#111827'; ctx.fillRect(7, 1.8, 9.5, 3.2);      // gunmetal receiver
        ctx.fillStyle = '#b45309'; ctx.fillRect(11.5, 1.6, 5.2, 3.5);   // wood handguard
        ctx.fillStyle = '#1f2937'; ctx.fillRect(16.5, 2.3, 6.5, 2.1);   // AK barrel + gas tube
        ctx.fillStyle = '#374151';
        ctx.beginPath(); ctx.moveTo(10, 4.8); ctx.quadraticCurveTo(13, 9.2, 14.5, 8.6); ctx.lineTo(12.2, 4.8); ctx.closePath(); ctx.fill(); // curved AK mag
    } else {
        ctx.fillStyle = '#111827'; ctx.fillRect(4, 1.8, 16, 3.2);
        ctx.fillStyle = '#374151'; ctx.fillRect(17, 2.1, 4, 2.5);
    }
    if (hasShield) {
        ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1.6;
        ctx.fillRect(8.5, -11.5, 4.5, 23); ctx.strokeRect(8.5, -11.5, 4.5, 23);
    }
    // Shoulders & tactical plate carrier
    ctx.fillStyle = vestColor; ctx.strokeStyle = '#0a0f0b'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(-0.5, 0, 8.2, 11.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Accent shoulder patch / tactical backpack
    ctx.fillStyle = accentColor;
    ctx.fillRect(-7.5, -5.5, 3.8, 11);
    if (isMedic) {
        ctx.fillStyle = '#fff'; ctx.fillRect(-7.2, -2.5, 3.2, 5);
        ctx.fillStyle = '#ef4444'; ctx.fillRect(-6.2, -2, 1.2, 4); ctx.fillRect(-7, -0.6, 2.8, 1.2);
    }
    if (whiteScarfAk) {
        // Flowing white shoulder scarf / keffiyeh drape (khăn trắng choàng vai)
        ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.ellipse(-2.5, 0, 7.2, 10.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#f1f5f9';
        ctx.beginPath(); ctx.moveTo(-6, -5); ctx.lineTo(-12.5, -2.5); ctx.lineTo(-11.5, 4.5); ctx.lineTo(-5.5, 5); ctx.closePath(); ctx.fill(); ctx.stroke();
        // White headwrap / turban with dark woven agal headband
        ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(1.2, 0, isBoss ? 6.8 : 6.0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = isBoss ? '#b45309' : '#1e293b'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(1.2, 0, isBoss ? 4.4 : 3.8, 0, Math.PI * 2); ctx.stroke();
    } else {
        // Tactical helmet with sunlit top-left highlight
        ctx.fillStyle = helmetColor; ctx.strokeStyle = '#0a0f0b'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(1.2, 0, isBoss ? 6.4 : 5.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.beginPath(); ctx.arc(-0.4, -1.6, 2.5, 0, Math.PI * 2); ctx.fill();
    }
    if (hasNvg) {
        ctx.fillStyle = '#4ade80';
        ctx.beginPath(); ctx.arc(5.5, -2.1, 1.6, 0, Math.PI * 2); ctx.arc(5.5, 2.1, 1.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
}

function drawBiaSo4Target(c, x, y, scale = 1.0, knockedDown = false, hpRatio = 1.0) {
    c.save();
    c.translate(x, y);
    c.scale(scale, knockedDown ? scale * 0.42 : scale);
    if (knockedDown) {
        c.globalAlpha = 0.72;
        c.translate(0, -14);
    }
    // Ground drop shadow & wooden mounting stakes
    c.fillStyle = 'rgba(0, 0, 0, 0.42)';
    c.fillRect(-15, knockedDown ? -16 : 11, 34, knockedDown ? 32 : 8);
    if (!knockedDown) {
        c.fillStyle = '#5c4028';
        c.fillRect(-11, 13, 3.5, 7); c.fillRect(7.5, 13, 3.5, 7);
    }
    // White painted wooden target board frame + kraft-tan paper sheet
    c.fillStyle = '#e7e5e4'; c.strokeStyle = '#334155'; c.lineWidth = 1.4;
    c.fillRect(-16, -18, 32, 33); c.strokeRect(-16, -18, 32, 33);
    c.fillStyle = '#c8a679';
    c.fillRect(-13.5, -15.5, 27, 28);
    // Iconic Bia So 4 dark charcoal-black helmeted soldier head & shoulders silhouette!
    c.fillStyle = '#1c1b19';
    c.beginPath();
    c.moveTo(-13, 12.5);
    c.lineTo(-13, -3.5);
    c.lineTo(-6.5, -5.5);
    c.lineTo(-5.2, -13.5);
    c.quadraticCurveTo(0, -16.5, 5.2, -13.5);
    c.lineTo(6.5, -5.5);
    c.lineTo(13, -3.5);
    c.lineTo(13, 12.5);
    c.closePath(); c.fill();
    // Concentric kraft-tan scoring rings (10, 9, 8, 7) centered on chest/chin
    c.strokeStyle = '#c8a679'; c.lineWidth = 0.85;
    [3.2, 6.2, 9.4, 12.6].forEach(rr => {
        c.beginPath(); c.arc(0, -0.5, rr, 0, Math.PI * 2); c.stroke();
    });
    // Stylized eyes/face & diagonal rifle highlight (matching real Bia So 4!)
    c.fillStyle = '#c8a679';
    c.fillRect(-3.6, -5.6, 2.5, 1.3); c.fillRect(1.1, -5.6, 2.5, 1.3);
    c.beginPath(); c.arc(0, -1.0, 1.5, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#c8a679'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(-6, 11); c.lineTo(11, 2); c.stroke();
    // Square black/tan tape patches (miếng dán vá lỗ đạn) + bullet holes when damaged!
    c.fillStyle = '#111827'; c.fillRect(-1.5, -2.5, 2.6, 2.6);
    c.fillStyle = '#d6b48a'; c.fillRect(1.2, 1.5, 2.4, 2.4);
    if (hpRatio < 0.75 || knockedDown) {
        c.fillStyle = '#09090b';
        [[-3, 1], [3, -3], [0, 3], [5, 0]].forEach(([hx, hy]) => {
            c.beginPath(); c.arc(hx, hy, 1.2, 0, Math.PI * 2); c.fill();
        });
    }
    c.restore();
}

function drawEnemies() {
    for (const e of state.enemies) {
        if (!isInView(e.x, e.y, 130)) continue;
        if (!isPointRevealed(e.x, e.y, e.intelTimer)) continue;
        if (e.isAtTankTarget) {
            // 2.5D Moving Rail-Mounted Armor Silhouette Targets: VT-4, MBT-2000 & ZBD-04!
            ctx.save(); ctx.translate(e.x, e.y);
            // Heavy 4-wheel steel rail bogie
            ctx.fillStyle = '#334155'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.4;
            ctx.fillRect(-32, 8, 64, 10); ctx.strokeRect(-32, 8, 64, 10);
            ctx.fillStyle = '#94a3b8';
            [-23, 23].forEach(wx => { ctx.beginPath(); ctx.arc(wx, 17, 3.5, 0, Math.PI * 2); ctx.fill(); });
            if (!e.alive) {
                ctx.globalAlpha = 0.58; ctx.scale(1, 0.42); ctx.translate(0, -16);
            }
            ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(-34, -16, 72, 30);
            const mdl = e.atModel || 'vt4';
            if (mdl === 'vt4') {
                // VT-4 MBT: Angular arrowhead ERA wedge turret, bustle rack, 125mm gun with bore evacuator, olive-sand camo board
                ctx.fillStyle = '#5c5a3e'; ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.7;
                ctx.beginPath();
                ctx.moveTo(-32, 10); ctx.lineTo(-32, -3); ctx.lineTo(-20, -3);
                ctx.lineTo(-22, -12); ctx.lineTo(-15, -16); ctx.lineTo(10, -16); ctx.lineTo(20, -8); // wedge turret + rear bustle
                ctx.lineTo(24, -4); ctx.lineTo(32, 1); ctx.lineTo(30, 10);
                ctx.closePath(); ctx.fill(); ctx.stroke();
                // ERA side skirt blocks
                ctx.fillStyle = '#3d3c28'; ctx.fillRect(-26, 2, 52, 5);
                // 125mm smoothbore barrel + bore evacuator
                ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3.2;
                ctx.beginPath(); ctx.moveTo(16, -11); ctx.lineTo(42, -11); ctx.stroke();
                ctx.fillStyle = '#475569'; ctx.fillRect(26, -13.5, 7, 5);
            } else if (mdl === 'mbt2000') {
                // MBT-2000 (Al-Khalid): Low-profile chamfered turret, stepped front ERA cheek, rear fuel drum, dark olive-slate board
                ctx.fillStyle = '#364535'; ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.7;
                ctx.beginPath();
                ctx.moveTo(-31, 10); ctx.lineTo(-34, 2); ctx.lineTo(-31, -4); ctx.lineTo(-16, -4);
                ctx.lineTo(-13, -14); ctx.lineTo(11, -14); ctx.lineTo(16, -5);
                ctx.lineTo(29, -3); ctx.lineTo(31, 10);
                ctx.closePath(); ctx.fill(); ctx.stroke();
                // Roadwheel track skirt strip + stepped ERA blocks
                ctx.fillStyle = '#1f2920'; ctx.fillRect(-26, 3, 52, 5);
                ctx.fillStyle = '#4b5d47'; ctx.fillRect(10, -12, 5, 7);
                // 125mm gun barrel
                ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.moveTo(14, -9.5); ctx.lineTo(39, -9.5); ctx.stroke();
            } else {
                // ZBD-04 Amphibious IFV: Sharp sloped boat-bow glacis, high rear troop hull, compact BMP-3 turret + dual 100mm/30mm barrels!
                ctx.fillStyle = '#2f4b4a'; ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.7;
                ctx.beginPath();
                ctx.moveTo(-30, 10); ctx.lineTo(-30, -8); ctx.lineTo(-12, -8);
                ctx.lineTo(-8, -16); ctx.lineTo(8, -16); ctx.lineTo(13, -7);
                ctx.lineTo(24, -5); ctx.lineTo(33, 3); ctx.lineTo(28, 10); // sharp amphibious bow!
                ctx.closePath(); ctx.fill(); ctx.stroke();
                // Lower track guard + twin 100mm & 30mm coaxial barrels!
                ctx.fillStyle = '#1e3333'; ctx.fillRect(-26, 3, 50, 5);
                ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2.8;
                ctx.beginPath(); ctx.moveTo(10, -11); ctx.lineTo(31, -11); ctx.stroke();
                ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.moveTo(10, -13.5); ctx.lineTo(35, -13.5); ctx.stroke();
            }
            // Bright white-red bullseye aiming diamond on hull center!
            ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(7.5, -0.5); ctx.lineTo(0, 7); ctx.lineTo(-7.5, -0.5); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(0, -0.5, 3.2, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
            if (e.alive) {
                const hpPct = clamp(e.hp / Math.max(1, e.maxHp || 240), 0, 1);
                ctx.save();
                ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(e.x - 24, e.y - 26, 48, 4.5);
                ctx.fillStyle = hpPct > 0.5 ? '#22c55e' : '#f59e0b'; ctx.fillRect(e.x - 24, e.y - 26, 48 * hpPct, 4.5);
                ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 8.8px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
                ctx.fillText(e.railLabel || '🎯 BIA TĂNG DI ĐỘNG', e.x, e.y + 30);
                ctx.restore();
            }
            continue;
        }
        const isTb1BiaSo4 = !!(state.mission && state.mission.isTrainingRange && e.isDummyTarget && e.role === 'rifle' && e.x < 1480 && e.y > 1680 && e.y < 2360);
        if (isTb1BiaSo4) {
            if (e.isMovingTarget) {
                // Steel rail trolley base riding on the horizontal track
                ctx.save();
                ctx.fillStyle = '#334155'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.2;
                ctx.fillRect(e.x - 17, e.y + 8, 34, 8); ctx.strokeRect(e.x - 17, e.y + 8, 34, 8);
                ctx.fillStyle = '#94a3b8';
                ctx.beginPath(); ctx.arc(e.x - 11, e.y + 15, 3, 0, Math.PI * 2); ctx.arc(e.x + 11, e.y + 15, 3, 0, Math.PI * 2); ctx.fill();
                ctx.restore();
            }
            drawBiaSo4Target(ctx, e.x, e.y, 1.05, !e.alive, (e.hp || 0) / Math.max(1, e.maxHp || 90));
            if (e.alive) {
                const hpPct = clamp(e.hp / Math.max(1, e.maxHp || 90), 0, 1);
                ctx.save();
                ctx.fillStyle = 'rgba(0,0,0,0.68)'; ctx.fillRect(e.x - 16, e.y - 26, 32, 4);
                ctx.fillStyle = hpPct > 0.5 ? '#22c55e' : '#f59e0b'; ctx.fillRect(e.x - 16, e.y - 26, 32 * hpPct, 4);
                ctx.fillStyle = e.isMovingTarget ? '#fbbf24' : '#fef08a';
                ctx.font = 'bold 8.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
                ctx.fillText(e.isMovingTarget ? (e.railLabel || '⚡ BIA DI ĐỘNG') : 'BIA SỐ 4', e.x, e.y + 26);
                ctx.restore();
            }
            continue;
        }
        if (!e.alive) {
            ctx.save(); ctx.translate(e.x, e.y);
            ctx.fillStyle = 'rgba(127,29,29,0.45)'; ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(239,68,68,0.5)'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(-5, -5); ctx.lineTo(5, 5); ctx.moveTo(5, -5); ctx.lineTo(-5, 5); ctx.stroke();
            ctx.restore(); continue;
        }
        const isHeavy = e.role === 'heavy', isSniper = e.role === 'sniper', isOfficer = e.role === 'officer', isApc = e.role === 'apc', isAt = e.role === 'at', isBomber = e.role === 'bomber', isMole = e.role === 'mole', isDog = e.role === 'robodog';
        ctx.save(); ctx.translate(e.x, e.y);
        if (e.role === 't90') {
            // Authentic T-90S / T-90M Main Battle Tank with Kontakt-5 / Relikt ERA blocks & Shtora-1 red IR dazzler eyes!
            ctx.rotate(e.angle);
            // Heavy shadow & tracked hull
            ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(-24, -15, 50, 34);
            ctx.fillStyle = '#1f291c'; ctx.fillRect(-25, -17, 50, 6); ctx.fillRect(-25, 11, 50, 6); // tracks
            ctx.fillStyle = e.t90Model === 'T-90M' ? '#365314' : '#3f4f32';
            ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
            ctx.fillRect(-23, -13, 46, 26); ctx.strokeRect(-23, -13, 46, 26);
            // Kontakt-5 / Relikt ERA brick blocks on front glacis & side skirts (visually blown off when stripped!)
            if (e.eraActive) {
                ctx.fillStyle = '#eab308'; ctx.strokeStyle = '#713f12'; ctx.lineWidth = 1;
                for (let ey = -10; ey <= 7; ey += 5.5) { ctx.fillRect(19, ey, 4.5, 4); ctx.strokeRect(19, ey, 4.5, 4); }
                for (let ex = -14; ex <= 10; ex += 8) {
                    ctx.fillRect(ex, -15.5, 6, 3); ctx.fillRect(ex, 12.5, 6, 3);
                }
            }
            // Angular T-90 welded turret
            ctx.fillStyle = e.t90Model === 'T-90M' ? '#4d7c0f' : '#4b5e3b';
            ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.moveTo(14, -6); ctx.lineTo(6, -11); ctx.lineTo(-12, -10); ctx.lineTo(-14, 0); ctx.lineTo(-12, 10); ctx.lineTo(6, 11); ctx.lineTo(14, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
            // Shtora-1 red IR dazzler eyes on T-90S turret cheeks
            if (e.t90Model !== 'T-90M') {
                ctx.fillStyle = '#ef4444';
                ctx.beginPath(); ctx.arc(11, -5.5, 2.2, 0, Math.PI * 2); ctx.arc(11, 5.5, 2.2, 0, Math.PI * 2); ctx.fill();
            }
            // Long 125mm smoothbore main cannon with bore evacuator
            ctx.fillStyle = '#1e293b'; ctx.fillRect(12, -2.2, 28, 4.4);
            ctx.fillStyle = '#475569'; ctx.fillRect(22, -3.2, 8, 6.4);
            ctx.restore();
            // HP bar + ERA badge
            const hpPct = clamp(e.hp / (e.maxHp || 800), 0, 1);
            ctx.save();
            ctx.fillStyle = 'rgba(0,0,0,0.75)'; ctx.fillRect(e.x - 24, e.y - 26, 48, 5);
            ctx.fillStyle = e.eraActive ? '#facc15' : '#ef4444'; ctx.fillRect(e.x - 24, e.y - 26, 48 * hpPct, 5);
            ctx.fillStyle = e.eraActive ? '#fde047' : '#fca5a5';
            ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText(e.eraActive ? `🛡️ ${e.t90Model || 'T-90'} [ERA]` : `🔥 ${e.t90Model || 'T-90'} (MẤT ERA)`, e.x, e.y - 31);
            ctx.restore();
        } else if (isApc) {
            ctx.restore();
            drawTacticalVehicle(e.x, e.y, e.angle, false);
            ctx.save(); ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText('🚙 XE BỌC THÉP', e.x, e.y - 26); ctx.restore();
        } else if (e.role === 'patrol_boat') {
            ctx.rotate(e.angle);
            const tNow = performance.now() * 0.008;
            const wPulse = 0.5 + 0.5 * Math.sin(tNow + e.x * 0.02);
            // Animated V-shaped white foaming water wakes behind stern
            ctx.strokeStyle = `rgba(186, 230, 253, ${0.42 + wPulse * 0.32})`; ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(-22, -6); ctx.lineTo(-46 - wPulse * 10, -18);
            ctx.moveTo(-22, 6); ctx.lineTo(-46 - wPulse * 10, 18);
            ctx.stroke();
            ctx.fillStyle = `rgba(224, 242, 254, ${0.28 + wPulse * 0.22})`;
            ctx.beginPath(); ctx.ellipse(-28, 0, 10 + wPulse * 4, 5, 0, 0, Math.PI * 2); ctx.fill();
            // Hull shadow
            ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
            ctx.beginPath(); ctx.moveTo(32, 3); ctx.lineTo(12, -13); ctx.lineTo(-24, -12); ctx.lineTo(-24, 16); ctx.lineTo(12, 17); ctx.closePath(); ctx.fill();
            // Sleek naval gunboat hull
            ctx.fillStyle = '#475569'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(31, 0); ctx.lineTo(11, -12); ctx.lineTo(-24, -11); ctx.lineTo(-24, 11); ctx.lineTo(11, 12); ctx.closePath();
            ctx.fill(); ctx.stroke();
            // Inner deck & armored pilot cabin
            ctx.fillStyle = '#334155'; ctx.fillRect(-19, -7.5, 28, 15);
            ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.2;
            drawRoundRect(ctx, -11, -6.5, 16, 13, 2.5); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#38bdf8'; ctx.fillRect(1, -5, 4, 10); // tinted bridge glass
            // Bow mounted twin heavy machine-gun turret
            ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(14, 0, 4.2, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(14, -1.6); ctx.lineTo(27, -1.6); ctx.moveTo(14, 1.6); ctx.lineTo(27, 1.6); ctx.stroke();
            // Red/cyan marine patrol strobe
            ctx.fillStyle = Math.sin(tNow * 2) > 0 ? '#ef4444' : '#38bdf8';
            ctx.beginPath(); ctx.arc(-4, 0, 2.4, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
            ctx.save(); ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText('🚤 CANO TUẦN TRA', e.x, e.y - 22); ctx.restore();
        } else if (e.role === 'amphib_zbd') {
            ctx.restore();
            if (isPointInDeepWater(e.x, e.y)) {
                const wp = 0.5 + 0.5 * Math.sin(performance.now() * 0.01 + e.x * 0.02);
                ctx.save(); ctx.translate(e.x, e.y); ctx.rotate(e.angle);
                ctx.strokeStyle = `rgba(186, 230, 253, ${0.48 + wp * 0.3})`; ctx.lineWidth = 3;
                ctx.beginPath(); ctx.moveTo(-20, -10); ctx.lineTo(-42 - wp * 8, -20); ctx.moveTo(-20, 10); ctx.lineTo(-42 - wp * 8, 20); ctx.stroke();
                ctx.restore();
            }
            drawTacticalVehicle(e.x, e.y, e.angle, false);
            ctx.save(); ctx.fillStyle = '#fde047'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText('🌊 ZBD-05 LỘI NƯỚC', e.x, e.y - 26); ctx.restore();
        } else if (e.role === 'speed_boat') {
            ctx.rotate(e.angle);
            const tNow = performance.now() * 0.012;
            const wp = 0.5 + 0.5 * Math.sin(tNow + e.y * 0.03);
            ctx.strokeStyle = `rgba(224, 242, 254, ${0.55 + wp * 0.35})`; ctx.lineWidth = 3.2;
            ctx.beginPath(); ctx.moveTo(-18, -5); ctx.lineTo(-46 - wp * 12, -18); ctx.moveTo(-18, 5); ctx.lineTo(-46 - wp * 12, 18); ctx.stroke();
            ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(10, -10); ctx.lineTo(-20, -9); ctx.lineTo(-20, 9); ctx.lineTo(10, 10); ctx.closePath();
            ctx.fill(); ctx.stroke();
            if (!e.deployedCargo) {
                ctx.fillStyle = '#dc2626';
                [-8, 0, 8].forEach(tx => { ctx.beginPath(); ctx.arc(tx, 0, 3.2, 0, Math.PI * 2); ctx.fill(); });
            }
            ctx.restore();
            ctx.save(); ctx.fillStyle = '#fdba74'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText(e.deployedCargo ? '🚤 XUỒNG CAO TỐC' : '🚤 XUỒNG ĐỔ BỘ (3 LÍNH)', e.x, e.y - 20); ctx.restore();
        } else if (e.role === 'landing_ship') {
            ctx.rotate(e.angle);
            const tNow = performance.now() * 0.006;
            const wp = 0.5 + 0.5 * Math.sin(tNow);
            // Massive stern foaming wakes
            ctx.strokeStyle = `rgba(186, 230, 253, ${0.42 + wp * 0.3})`; ctx.lineWidth = 5;
            ctx.beginPath(); ctx.moveTo(-58, -16); ctx.lineTo(-105 - wp * 14, -36); ctx.moveTo(-58, 16); ctx.lineTo(-105 - wp * 14, 36); ctx.stroke();
            // Hull shadow
            ctx.fillStyle = 'rgba(0,0,0,0.48)';
            ctx.fillRect(-58, -20, 118, 46);
            // Heavy amphibious LST naval hull
            ctx.fillStyle = '#475569'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(62, -16); ctx.lineTo(62, 16); ctx.lineTo(44, 22); ctx.lineTo(-58, 22); ctx.lineTo(-58, -22); ctx.lineTo(44, -22); ctx.closePath();
            ctx.fill(); ctx.stroke();
            // Hinged bow landing ramp
            ctx.fillStyle = e.deployedCargo ? '#94a3b8' : '#334155';
            ctx.fillRect(58, -15, e.deployedCargo ? 18 : 6, 30);
            // Open well deck carrying 6 visible ZBD-05 silhouettes before beaching!
            ctx.fillStyle = '#1e293b'; ctx.fillRect(-36, -15, 86, 30);
            if (!e.deployedCargo) {
                ctx.fillStyle = '#4d7c0f'; ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 1;
                [[-24, -10], [4, -10], [32, -10], [-24, 3], [4, 3], [32, 3]].forEach(([zx, zy]) => {
                    ctx.fillRect(zx, zy, 18, 9); ctx.strokeRect(zx, zy, 18, 9);
                });
            }
            // Rear armored bridge superstructure
            ctx.fillStyle = '#64748b'; ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.6;
            ctx.fillRect(-56, -16, 18, 32); ctx.strokeRect(-56, -16, 18, 32);
            ctx.restore();
            // Bold pulsing HP bar & urgent warning label!
            const hpPct = Math.max(0, e.hp / (e.maxHp || 1350));
            ctx.save();
            ctx.fillStyle = 'rgba(15, 23, 42, 0.85)'; ctx.fillRect(e.x - 54, e.y - 44, 108, 9);
            ctx.fillStyle = hpPct > 0.4 ? '#ef4444' : '#f97316'; ctx.fillRect(e.x - 52, e.y - 42, Math.round(104 * hpPct), 5);
            ctx.fillStyle = '#fca5a5'; ctx.font = '900 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText(e.deployedCargo ? '🚢 TÀU ĐỔ BỘ (ĐÃ ĐỔ 6 ZBD!)' : '🚨 TÀU ĐỔ BỘ ĐỊCH (CHỞ 6 XE ZBD — BẮN CHÌM NGAY!)', e.x, e.y - 50);
            ctx.restore();
        } else if (e.isTraitorSci && e.moleDisguised) {
            // Disguised SpaceX scientist in white lab coat (until Elon Musk reveals them!)
            ctx.fillStyle = 'rgba(0,0,0,0.32)'; ctx.beginPath(); ctx.arc(2, 3, 10, 0, Math.PI * 2); ctx.fill();
            ctx.rotate(e.angle);
            ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.ellipse(0, 0, 8.5, 10.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#d9a077'; ctx.beginPath(); ctx.arc(1.5, 0, 5, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
            ctx.save(); ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText('🥼 KỸ SƯ SPACEX', e.x, e.y - 16); ctx.restore();
            continue;
        } else if (e.isTraitorSci && !e.moleDisguised) {
            // REVEALED Bribed Traitor Scientist with pulsing red target ring!
            const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.012);
            ctx.strokeStyle = `rgba(239,68,68,${0.55 + pulse * 0.45})`; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.arc(0, 0, 17 + pulse * 3, 0, Math.PI * 2); ctx.stroke();
            drawTacticalSoldier(e.angle, { vestColor: '#e2e8f0', helmetColor: '#991b1b', accentColor: '#ef4444', weaponKind: 'rifle', scale: 1.05 });
            ctx.restore();
            ctx.save(); ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText(`🕵️ ${e.name}`, e.x, e.y - 22); ctx.restore();
            continue;
        } else if (isMole && e.moleDisguised) {
            ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.arc(2, 3, 11, 0, Math.PI * 2); ctx.fill();
            ctx.rotate(e.angle);
            ctx.fillStyle = '#1d4ed8'; ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.ellipse(0, 0, 9, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#e5b887'; ctx.beginPath(); ctx.arc(2, 0, 5.2, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#1e3a8a'; ctx.fillRect(-3, -4, 6, 8);
            ctx.restore();
            ctx.save(); ctx.fillStyle = '#93c5fd'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText('👮 CẢNH SÁT', e.x, e.y - 16); ctx.restore();
            continue;
        } else if (e.role === 'turret') {
            const disabled = e.empTimer > 0;
            const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.012);
            // Reinforced octagonal steel/concrete turret pillbox base
            ctx.fillStyle = 'rgba(0,0,0,0.48)'; ctx.beginPath(); ctx.arc(3, 4, 18, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#27272a'; ctx.strokeStyle = disabled ? '#22d3ee' : '#71717a'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.rotate(e.angle);
            // Rotating armored twin-barrel automated gun head
            ctx.fillStyle = disabled ? '#1e293b' : '#3f3f46';
            ctx.strokeStyle = disabled ? '#22d3ee' : (e.alertState === 'combat' ? '#ef4444' : '#f97316');
            ctx.lineWidth = 1.8;
            drawRoundRect(ctx, -10, -9, 20, 18, 4); ctx.fill(); ctx.stroke();
            // Twin automatic rotary gun barrels
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.moveTo(9, -3.5); ctx.lineTo(25, -3.5); ctx.moveTo(9, 3.5); ctx.lineTo(25, 3.5); ctx.stroke();
            // Red optical targeting sensor (turns dead cyan when EMP'd!)
            ctx.fillStyle = disabled ? '#0891b2' : (e.alertState === 'combat' ? '#ef4444' : '#f97316');
            ctx.beginPath(); ctx.arc(4, 0, 3.4, 0, Math.PI * 2); ctx.fill();
            // Laser sightline when operational
            if (!disabled) {
                ctx.strokeStyle = `rgba(239, 68, 68, ${0.28 + pulse * 0.28})`; ctx.lineWidth = 1.2;
                ctx.beginPath(); ctx.moveTo(25, 0); ctx.lineTo(105, 0); ctx.stroke();
            } else {
                // EMP electric sparks!
                ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 1.6;
                ctx.beginPath(); ctx.moveTo(-12, -8); ctx.lineTo(-4, -2); ctx.lineTo(-10, 6); ctx.moveTo(10, -10); ctx.lineTo(4, -3); ctx.lineTo(12, 5); ctx.stroke();
            }
            ctx.restore();
            ctx.save(); ctx.fillStyle = disabled ? '#22d3ee' : '#fca5a5'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText(disabled ? `⚡ Ụ SÚNG TÊ LIỆT (${Math.ceil(e.empTimer)}s)` : '🔫 Ụ SÚNG TỰ ĐỘNG', e.x, e.y - 23); ctx.restore();
            continue;
        } else if (isDog) {
            const disabled = e.empTimer > 0;
            const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.012);
            ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.ellipse(3, 4, 13, 9, e.angle, 0, Math.PI * 2); ctx.fill();
            ctx.rotate(e.angle);
            // 4 articulated robotic legs
            ctx.fillStyle = '#334155'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.2;
            ctx.fillRect(-10, -10, 5, 4); ctx.fillRect(5, -10, 5, 4);
            ctx.fillRect(-10, 6, 5, 4); ctx.fillRect(5, 6, 5, 4);
            // Matte titanium chassis
            ctx.fillStyle = disabled ? '#1e293b' : '#475569';
            ctx.strokeStyle = disabled ? '#22d3ee' : (e.alertState === 'combat' ? '#ef4444' : '#f59e0b');
            ctx.lineWidth = 1.8;
            drawRoundRect(ctx, -11, -6.5, 22, 13, 3.5); ctx.fill(); ctx.stroke();
            // Back-mounted autonomous automatic rifle turret!
            ctx.fillStyle = '#0f172a'; ctx.fillRect(-5, -3.5, 11, 7);
            ctx.strokeStyle = disabled ? '#22d3ee' : '#e2e8f0'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(5, 0); ctx.lineTo(20, 0); ctx.stroke();
            if (disabled) {
                ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.moveTo(-9, -7); ctx.lineTo(-2, 0); ctx.lineTo(-8, 7); ctx.stroke();
            }
            // Front glowing optical scanner bar
            ctx.fillStyle = disabled ? '#0891b2' : (e.alertState === 'combat' ? '#ef4444' : '#38bdf8');
            ctx.fillRect(8, -4, 3.2, 8);
            // Top mini-turret / beacon
            ctx.fillStyle = disabled ? '#22d3ee' : `rgba(239,68,68,${0.4 + pulse * 0.6})`;
            ctx.beginPath(); ctx.arc(-2, 0, 2.8, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
            ctx.save(); ctx.fillStyle = disabled ? '#67e8f9' : '#fbbf24'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText(disabled ? `🤖⚡ TÊ LIỆT ${Math.ceil(e.empTimer)}s` : '🤖 CHÓ ROBOT', e.x, e.y - 17); ctx.restore();
            continue;
        } else if (isBomber) {
            const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.018);
            ctx.fillStyle = `rgba(239,68,68,${0.18 + pulse * 0.28})`; ctx.beginPath(); ctx.arc(0, 0, 18 + pulse * 5, 0, Math.PI * 2); ctx.fill();
            ctx.rotate(e.angle);
            ctx.fillStyle = '#7f1d1d'; ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.ellipse(0, 0, 9.5, 11.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#ef4444'; ctx.fillRect(-4, -5, 8, 10);
            ctx.restore();
            ctx.save(); ctx.fillStyle = '#fca5a5'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText('💣 CẢM TỬ', e.x, e.y - 17); ctx.restore();
            continue;
        } else {
            const isIranMilitia = state.mission && state.mission.enemyFaction === 'iran_militia';
            drawTacticalSoldier(e.angle, {
                vestColor: isIranMilitia ? (e.isBoss ? '#78350f' : (isHeavy ? '#57534e' : '#6b5b3e')) : (e.isBoss ? '#7f1d1d' : (isHeavy ? '#475569' : (isAt ? '#9a3412' : (isSniper ? '#581c87' : (isOfficer ? '#a16207' : '#991b1b'))))),
                helmetColor: isIranMilitia ? '#ffffff' : (e.isBoss ? '#1c1917' : (isHeavy ? '#1e293b' : (isOfficer ? '#78350f' : '#3b1515'))),
                accentColor: isIranMilitia ? '#f8fafc' : (e.isBoss ? '#fbbf24' : (isHeavy ? '#cbd5e1' : (isAt ? '#fb923c' : (isSniper ? '#f43f5e' : (isOfficer ? '#fde047' : '#ef4444'))))),
                weaponKind: isAt ? 'rpg' : (isSniper ? 'sniper' : (isHeavy ? 'mg' : 'rifle')),
                hasShield: isHeavy,
                hasNvg: !!e.nvg,
                isBoss: !!e.isBoss,
                whiteScarfAk: isIranMilitia,
                scale: e.isBoss ? 1.24 : (isHeavy ? 1.15 : 1.0)
            });
            ctx.restore();

            if (e.isBoss) { ctx.save(); ctx.fillStyle = '#facc15'; ctx.font = 'bold 11px Inter'; ctx.textAlign = 'center'; ctx.fillText(`★ ${e.name}`, e.x, e.y - 25); ctx.restore(); }
            else if (isHeavy || isSniper || isOfficer || isAt) {
                ctx.save(); ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
                ctx.fillStyle = isHeavy ? '#e2e8f0' : (isAt ? '#fdba74' : (isSniper ? '#fda4af' : '#fde047'));
                ctx.fillText(isHeavy ? '🛡 GIÁP' : (isAt ? '🚀 CHỐNG TĂNG' : (isSniper ? '🎯 TỈA' : '📡 SĨ QUAN')), e.x, e.y - 22); ctx.restore();
            }
        }
        if (isOfficer && e.radioProgress > 0 && !e.radioCalled) {
            ctx.save(); ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.arc(e.x, e.y, 22, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * e.radioProgress); ctx.stroke(); ctx.restore();
        }
        if (e.alertState === 'take_cover') {
            ctx.save();
            if (!e.coverCalled && e.coverRadioTimer > 0) {
                const pct = clamp(1 - e.coverRadioTimer / (e.coverRadioMax || 3.4), 0, 1);
                const pulse = 0.55 + 0.45 * Math.sin(performance.now() * 0.015);
                ctx.strokeStyle = `rgba(249, 115, 22, ${0.55 + pulse * 0.45})`;
                ctx.lineWidth = 3.2;
                ctx.beginPath();
                ctx.arc(e.x, e.y, 22, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct);
                ctx.stroke();
                ctx.fillStyle = '#fb923c';
                ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
                ctx.textAlign = 'center';
                ctx.fillText(`📡 CHI VIỆN ${e.coverRadioTimer.toFixed(1)}s`, e.x, e.y - 44);
            } else {
                ctx.fillStyle = '#fdba74';
                ctx.font = 'bold 9px "JetBrains Mono", monospace';
                ctx.textAlign = 'center';
                ctx.fillText('🛡 ĐANG ẨN NẤP', e.x, e.y - 44);
            }
            ctx.restore();
        }
        if (e.hp < e.maxHp) {
            ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(e.x - 14, e.y - 18, 28, 4);
            ctx.fillStyle = isHeavy ? '#94a3b8' : '#ef4444'; ctx.fillRect(e.x - 14, e.y - 18, 28 * (e.hp / e.maxHp), 4);
        }
        if (e.suspicion > 5 || e.alertState === 'combat') {
            ctx.save(); ctx.font = 'bold 14px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            if (e.alertState === 'combat') { ctx.fillStyle = '#ef4444'; ctx.fillText('!', e.x, e.y - 34); }
            else { ctx.fillStyle = '#fbbf24'; ctx.fillText('?', e.x, e.y - 34); ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(e.x - 12, e.y - 31, 24, 3); ctx.fillStyle = '#f59e0b'; ctx.fillRect(e.x - 12, e.y - 31, 24 * (e.suspicion / 100), 3); }
            ctx.restore();
        }
    }
}

// Shared Global Crenellated / Zigzag Military Trench Renderer (Chiến hào gấp khúc chữ chi 90° chống sóng xung kích cho MỌI bản đồ!)
function drawCrenellatedTrenches(tCtx, trenches, bayLen = 68, amp = 22) {
    if (!trenches || !trenches.length) return;
    for (const tr of trenches) {
        const zpts = [];
        for (let i = 0; i < tr.length - 1; i++) {
            const a = tr[i], b = tr[i + 1];
            const dx = b.x - a.x, dy = b.y - a.y;
            const segLen = Math.hypot(dx, dy);
            if (segLen < 1) continue;
            const ux = dx / segLen, uy = dy / segLen;
            const nx = -uy, ny = ux;
            const steps = Math.max(2, Math.round(segLen / bayLen));
            const stepL = segLen / steps;
            if (i === 0) zpts.push({ x: a.x, y: a.y });
            for (let s = 0; s < steps; s++) {
                const side = (s % 2 === 0) ? 1 : -1;
                const d0 = s * stepL;
                const d1 = d0 + stepL * 0.22;
                const d2 = d0 + stepL * 0.78;
                const d3 = (s + 1) * stepL;
                zpts.push({ x: a.x + ux * d1 + nx * side * amp, y: a.y + uy * d1 + ny * side * amp });
                zpts.push({ x: a.x + ux * d2 + nx * side * amp, y: a.y + uy * d2 + ny * side * amp });
                zpts.push({ x: a.x + ux * d3, y: a.y + uy * d3 });
            }
        }
        if (zpts.length < 2) continue;
        tCtx.save();
        tCtx.strokeStyle = '#8b7355'; tCtx.lineWidth = 26; tCtx.lineCap = 'square'; tCtx.lineJoin = 'miter'; tCtx.miterLimit = 3;
        tCtx.beginPath(); zpts.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y)); tCtx.stroke();
        tCtx.strokeStyle = '#5c4028'; tCtx.lineWidth = 16; tCtx.stroke();
        tCtx.strokeStyle = '#241a10'; tCtx.lineWidth = 9.5; tCtx.stroke();
        tCtx.strokeStyle = 'rgba(214, 184, 134, 0.42)'; tCtx.lineWidth = 4.5; tCtx.setLineDash([3, 7]); tCtx.stroke();
        tCtx.setLineDash([]);
        tCtx.restore();
    }
}

// Animated Military Base Infrastructure: 📡 TRẠM RADAR & 📻 TRẠM THÔNG TIN LIÊN LẠC!
function drawBaseStations() {
    const stations = state.baseStations || [];
    if (!stations.length) return;
    const t = performance.now() * 0.001;
    for (const st of stations) {
        if (state.fogEnabled && !isPointRevealed(st.x, st.y, 0)) continue;
        ctx.save();
        ctx.translate(st.x, st.y);
        if (st.type === 'radar') {
            // Octagonal concrete radar pad
            ctx.fillStyle = 'rgba(0,0,0,0.34)';
            ctx.beginPath(); ctx.arc(4, 5, 42, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#64748b'; ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2.5;
            ctx.beginPath();
            for (let k = 0; k < 8; k++) {
                const a = (k * Math.PI) / 4 + Math.PI / 8;
                const px = Math.cos(a) * 38, py = Math.sin(a) * 38;
                k === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
            }
            ctx.closePath(); ctx.fill(); ctx.stroke();
            // Live rotating green radar sweep cone
            const sweep = (t * 1.45) % (Math.PI * 2);
            ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 56, sweep, sweep + 0.65); ctx.closePath(); ctx.fill();
            // White geodesic radome dome + rotating parabolic bar
            ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.save(); ctx.rotate(sweep);
            ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(16, 0); ctx.stroke();
            ctx.fillStyle = '#10b981'; ctx.beginPath(); ctx.arc(15, 0, 3.2, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
            // Label pill
            ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            const tw = ctx.measureText(st.label).width + 10;
            ctx.fillStyle = 'rgba(15, 23, 42, 0.86)'; ctx.fillRect(-tw / 2, -54, tw, 15);
            ctx.fillStyle = '#6ee7b7'; ctx.fillText(st.label, 0, -43);
        } else {
            // 📻 Communications Station: Hardened comms bunker + lattice radio mast + twin microwave dishes + pulsing cyan waves!
            const waveR = 16 + ((t * 28) % 44);
            const waveAlpha = Math.max(0, 0.62 - (waveR - 16) / 72);
            ctx.strokeStyle = `rgba(56, 189, 248, ${waveAlpha})`; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(0, 0, waveR, 0, Math.PI * 2); ctx.stroke();
            // Reinforced comms concrete pad & bunker
            ctx.fillStyle = 'rgba(0,0,0,0.34)'; ctx.fillRect(-30, -24, 66, 54);
            ctx.fillStyle = '#334155'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
            ctx.fillRect(-32, -26, 64, 52); ctx.strokeRect(-32, -26, 64, 52);
            // Steel lattice radio tower X-frame
            ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(-16, -16); ctx.lineTo(16, 16); ctx.moveTo(16, -16); ctx.lineTo(-16, 16);
            ctx.stroke();
            ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.6;
            ctx.strokeRect(-14, -14, 28, 28);
            // Twin white microwave relay dishes
            ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.arc(-20, 0, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.beginPath(); ctx.arc(20, 0, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            // Blinking red aviation warning light on top of mast
            const blink = Math.sin(t * 5.2) > 0;
            ctx.fillStyle = blink ? '#ef4444' : '#7f1d1d';
            ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
            // Label pill
            ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            const tw = ctx.measureText(st.label).width + 10;
            ctx.fillStyle = 'rgba(15, 23, 42, 0.86)'; ctx.fillRect(-tw / 2, -48, tw, 15);
            ctx.fillStyle = '#7dd3fc'; ctx.fillText(st.label, 0, -37);
        }
        ctx.restore();
    }
}

function drawMgNests() {
    const nests = state.mgNests || [];
    if (!nests.length) return;
    const pulse = 0.55 + 0.45 * Math.sin(state.time * 4.5);
    for (const n of nests) {
        const occupied = !!n.gunnerId;
        ctx.save();
        ctx.translate(n.x, n.y);

        // Sandbagged circular parapet base
        ctx.fillStyle = 'rgba(0,0,0,0.34)';
        ctx.beginPath(); ctx.arc(3, 4, 27, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#57534e'; ctx.strokeStyle = '#292524'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Individual sandbags arranged around the 12.7mm gun pit
        for (let k = 0; k < 10; k++) {
            const ba = (k * Math.PI * 2) / 10;
            ctx.save();
            ctx.rotate(ba);
            ctx.fillStyle = k % 2 === 0 ? '#a89f81' : '#92876b';
            ctx.strokeStyle = '#44403c'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.roundRect(16, -6, 9, 12, 3); ctx.fill(); ctx.stroke();
            ctx.restore();
        }

        // Interior wooden floor & green 12.7mm ammo box
        ctx.fillStyle = '#3f3b32';
        ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#365314'; ctx.strokeStyle = '#84cc16'; ctx.lineWidth = 1;
        ctx.fillRect(-12, 6, 9, 6); ctx.strokeRect(-12, 6, 9, 6);

        // Interactive highlight ring (pulsing amber when empty so player sees where to send troops, emerald when manned)
        ctx.strokeStyle = occupied ? 'rgba(52, 211, 153, 0.85)' : `rgba(250, 204, 21, ${0.42 + pulse * 0.45})`;
        ctx.lineWidth = occupied ? 2.4 : 2;
        ctx.setLineDash(occupied ? [] : [5, 4]);
        ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);

        // Rotating Heavy 12.7mm NSV / DShK Machine Gun Assembly
        ctx.save();
        ctx.rotate(n.angle);
        // Tripod legs
        ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(-10, -9);
        ctx.moveTo(0, 0); ctx.lineTo(-10, 9);
        ctx.moveTo(0, 0); ctx.lineTo(12, 0);
        ctx.stroke();
        // Armored steel gun shield
        ctx.fillStyle = '#475569'; ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.4;
        ctx.fillRect(3, -10, 4, 20); ctx.strokeRect(3, -10, 4, 20);
        // Receiver & long heavy 12.7mm barrel + muzzle brake
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-7, -3.5, 16, 7);
        ctx.fillStyle = '#334155';
        ctx.fillRect(8, -2, 18, 4);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(24, -3, 4, 6);
        // Brass 12.7mm belt box on side
        ctx.fillStyle = '#ca8a04';
        ctx.fillRect(-2, 4, 7, 4);
        // Muzzle flash when firing
        if (n.muzzleFlash > 0) {
            ctx.fillStyle = '#fef08a';
            ctx.beginPath();
            ctx.moveTo(28, 0); ctx.lineTo(44, -6); ctx.lineTo(38, 0); ctx.lineTo(44, 6);
            ctx.closePath(); ctx.fill();
        }
        ctx.restore();

        // Tactical label & ammo readout
        ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        const tag = occupied ? `🔥 12.7mm (${n.ammo}/${n.maxAmmo})` : `🔫 12.7mm [TRỐNG]`;
        const tw = ctx.measureText(tag).width + 10;
        ctx.fillStyle = occupied ? 'rgba(6, 78, 59, 0.88)' : 'rgba(28, 25, 23, 0.85)';
        ctx.fillRect(-tw / 2, -43, tw, 14);
        ctx.fillStyle = occupied ? '#6ee7b7' : '#fde047';
        ctx.fillText(tag, 0, -33);

        ctx.restore();
    }
}

function drawSquad() {
    // Render fallen comrades awaiting recovery ("Không bỏ lại đồng đội")
    for (const f of state.squad) {
        if (f.alive || f.isVehicle || f.bodyStatus !== 'fallen') continue;
        const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.006);
        ctx.save(); ctx.translate(f.x, f.y);
        ctx.strokeStyle = `rgba(253, 224, 71, ${0.45 + pulse * 0.5})`; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(30, 41, 59, 0.9)'; ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = f.color; ctx.lineWidth = 1.8; ctx.stroke();
        ctx.fillStyle = '#fef08a'; ctx.font = 'bold 11px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('🕊', 0, 0.5);
        ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
        ctx.fillText(`ĐƯA ${f.name} VỀ`, 0, -24);
        ctx.restore();
    }
    for (const u of state.squad) {
        if (!u.alive || u.inVehicleId) continue;
        const isSel = u.id === state.selectedId || (state.selectedIds && state.selectedIds.includes(u.id));
        const effRange = u.onVantage ? u.range * 1.3 : u.range;
        if (u.isCliffClimbing && state.mission && state.mission.tb1MountainZone) {
            const mt = state.mission.tb1MountainZone;
            const rAng = Math.atan2(mt.summitY - u.y, mt.summitX - u.x);
            const rx2 = u.x + Math.cos(rAng) * 76, ry2 = u.y + Math.sin(rAng) * 76;
            ctx.save();
            ctx.strokeStyle = '#d6b97a'; ctx.lineWidth = 2.2; ctx.setLineDash([5, 3]);
            ctx.beginPath(); ctx.moveTo(u.x, u.y); ctx.lineTo(rx2, ry2); ctx.stroke(); ctx.setLineDash([]);
            ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(rx2, ry2, 3.5, 0, Math.PI * 2); ctx.fill();
            ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText('🧗 LEO DÂY', u.x, u.y - 24);
            ctx.restore();
        }
        ctx.save(); ctx.translate(u.x, u.y);

        if (u.isScout && u.binocTarget) {
            const bt = u.binocTarget;
            const dx = bt.x - u.x, dy = bt.y - u.y;
            ctx.save();
            // Faint directional sightline from Scout to observed binoculars zone
            ctx.strokeStyle = 'rgba(45, 212, 191, 0.28)'; ctx.lineWidth = 1.6; ctx.setLineDash([8, 8]);
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(dx, dy); ctx.stroke();
            ctx.setLineDash([]);
            // Sleek narrow binoculars optical viewport reticle at target
            ctx.translate(dx, dy);
            ctx.strokeStyle = 'rgba(45, 212, 191, 0.82)'; ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.arc(0, 0, bt.radius, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = 'rgba(94, 234, 212, 0.35)'; ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(-24, 0); ctx.lineTo(-8, 0); ctx.moveTo(8, 0); ctx.lineTo(24, 0);
            ctx.moveTo(0, -24); ctx.lineTo(0, -8); ctx.moveTo(0, 8); ctx.lineTo(0, 24);
            ctx.stroke();
            ctx.fillStyle = '#5eead4'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText('🔭 ỐNG NHÒM (THỜI GIAN THỰC • 195m)', 0, -bt.radius - 8);
            ctx.restore();
        }
        if (u.isScout && isSel && state.targetingSkill) {
            const br = getScoutBinocRange(u);
            ctx.save();
            ctx.strokeStyle = 'rgba(45, 212, 191, 0.62)'; ctx.lineWidth = 2.2; ctx.setLineDash([14, 10]);
            ctx.beginPath(); ctx.arc(0, 0, br, 0, Math.PI * 2); ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = '#5eead4'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText(`🔭 TẦM ỐNG NHÒM TỐI ĐA: ${br}m — CLICK ĐIỂM CẦN NHÒM`, 0, -br + 20);
            ctx.restore();
        }
        if (isSel) { ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 0, u.isVehicle ? 30 : 17, 0, Math.PI * 2); ctx.stroke(); }
        if (u.isAlliedBoat) {
            ctx.rotate(u.angle);
            const tNow = performance.now() * 0.01;
            const moving = u.waypoints && u.waypoints.length > 0;
            const turbo = u.turboTimer > 0;
            const wp = 0.5 + 0.5 * Math.sin(tNow + u.x * 0.02);
            // Animated V-wake behind stern when moving or idling
            ctx.strokeStyle = turbo ? `rgba(56, 189, 248, ${0.65 + wp * 0.3})` : `rgba(224, 242, 254, ${moving ? 0.52 + wp * 0.3 : 0.22})`;
            ctx.lineWidth = turbo ? 5 : (moving ? 3.5 : 2);
            const wakeLen = turbo ? 68 : (moving ? 48 : 26);
            ctx.beginPath();
            ctx.moveTo(-34, -12); ctx.lineTo(-34 - wakeLen - wp * 10, -28);
            ctx.moveTo(-34, 12); ctx.lineTo(-34 - wakeLen - wp * 10, 28);
            ctx.stroke();
            // Inflatable RHIB tactical assault boat shadow + hull (generous deck for squad!)
            ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
            drawRoundRect(ctx, -40, -21, 86, 46, 18); ctx.fill();
            ctx.fillStyle = '#1e293b'; ctx.strokeStyle = u.color; ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(46, 0); ctx.lineTo(24, -22); ctx.lineTo(-38, -20); ctx.lineTo(-42, -14);
            ctx.lineTo(-42, 14); ctx.lineTo(-38, 20); ctx.lineTo(24, 22); ctx.closePath();
            ctx.fill(); ctx.stroke();
            // Non-slip inner tactical deck
            ctx.fillStyle = '#24342b';
            drawRoundRect(ctx, -32, -14, 58, 28, 8); ctx.fill();
            // Pilot console & bow 12.7mm MG mount
            ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.2;
            ctx.fillRect(-10, -8, 12, 16); ctx.strokeRect(-10, -8, 12, 16);
            ctx.fillStyle = '#38bdf8'; ctx.fillRect(0, -6, 3.5, 12);
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(24, 0); ctx.lineTo(42, 0); ctx.stroke();
            // Twin outboard engines at stern
            ctx.fillStyle = '#334155';
            ctx.fillRect(-46, -11, 7, 7); ctx.fillRect(-46, 4, 7, 7);
            ctx.restore();
            // Label & HP bar
            ctx.save(); ctx.fillStyle = u.color; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText(`[${u.key}] 🚤 ${u.name}${turbo ? ' ⚡TURBO' : ''}`, u.x, u.y - 30);
            ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(u.x - 22, u.y + 26, 44, 4.5);
            ctx.fillStyle = u.hp > u.maxHp * 0.4 ? '#34d399' : '#ef4444'; ctx.fillRect(u.x - 22, u.y + 26, 44 * (u.hp / u.maxHp), 4.5);
            ctx.restore();
            continue;
        }
        if (u.isVehicle) {
            ctx.restore();
            drawTacticalVehicle(u.x, u.y, u.angle, true);
            ctx.save(); ctx.fillStyle = '#bef264'; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText(`${u.key} [🚙 BỌC THÉP]`, u.x, u.y - 27);
            ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(u.x - 18, u.y + 22, 36, 4.5);
            ctx.fillStyle = u.hp > u.maxHp * 0.4 ? '#84cc16' : '#ef4444'; ctx.fillRect(u.x - 18, u.y + 22, 36 * (u.hp / u.maxHp), 4.5);
            ctx.restore();
            continue;
        }
        if (u.isSwimming) {
            const rip = (performance.now() * 0.002 + u.x) % 1;
            ctx.strokeStyle = `rgba(125, 211, 252, ${0.72 - rip * 0.6})`; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.arc(0, 0, 10 + rip * 14, 0, Math.PI * 2); ctx.stroke();
            ctx.rotate(u.angle);
            ctx.fillStyle = '#0e7490'; ctx.strokeStyle = u.color; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.ellipse(0, 0, 7.5, 9.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#111c16'; ctx.beginPath(); ctx.arc(1, 0, 5.2, 0, Math.PI * 2); ctx.fill();
        } else {
            if (u.lawAmmo > 0) {
                ctx.save();
                ctx.rotate(u.angle);
                ctx.fillStyle = '#3f5332'; ctx.strokeStyle = '#182414'; ctx.lineWidth = 1.1;
                ctx.fillRect(-9.5, -11, 5.2, 22); ctx.strokeRect(-9.5, -11, 5.2, 22);
                ctx.fillStyle = '#eab308'; ctx.fillRect(-9.5, -6, 5.2, 2.5);
                ctx.fillStyle = '#ef4444'; ctx.fillRect(-9.5, 5, 5.2, 2.5);
                ctx.restore();
            }
            const wKind = (u.id === 'sniper' || u.id === 'sniper2') ? 'sniper' : (u.id === 'mg' ? 'mg' : 'rifle');
            drawTacticalSoldier(u.angle, {
                vestColor: u.stance === 'stealth' ? '#2c543c' : '#558464',
                helmetColor: '#244732',
                accentColor: u.color,
                weaponKind: wKind,
                isMedic: u.id === 'medic',
                hasNvg: !!(state.nvgOn || state.nightMode),
                scale: u.id === 'mg' ? 1.12 : 1.0
            });
        }
        ctx.restore();

        ctx.save(); ctx.fillStyle = u.isSwimming ? '#67e8f9' : u.color; ctx.font = 'bold 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        const ammoTag = (!u.isVehicle && typeof u.ammo === 'number' && u.ammo <= 12) ? ` 🔫${u.ammo}` : '';
        const tag = (u.carryingId ? `${u.key} [🫡 CÕNG ĐỒNG ĐỘI]` : (u.isSwimming ? `${u.key} [🏊 BƠI]` : (u.onRoof ? `${u.key} [🏠 NÓC NHÀ]` : (u.isClimbing ? `${u.key} [🪜 LEO DÂY]` : (u.onVantage ? `${u.key} [▲CAO]` : ((u.inCover && u.stance === 'stealth') ? `${u.key} [ẨN]` : (u.behindSandbag ? `${u.key} [🛡]` : u.key))))))) + ammoTag;
        ctx.fillText(tag, u.x, u.y - 21);
        ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(u.x - 12, u.y + 15, 24, 3.5);
        ctx.fillStyle = u.hp > u.maxHp * 0.4 ? '#22c55e' : '#ef4444'; ctx.fillRect(u.x - 12, u.y + 15, 24 * (u.hp / u.maxHp), 3.5);
        ctx.restore();
    }
}

function drawC4AndDecoys() {
    // Draw planned mine-laying waypoints (pendingMines)
    for (const su of state.squad) {
        if (!su.alive || !su.pendingMines || !su.pendingMines.length) continue;
        su.pendingMines.forEach((pm, idx) => {
            ctx.save();
            ctx.strokeStyle = 'rgba(250, 204, 21, 0.78)'; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]);
            ctx.beginPath(); ctx.arc(pm.x, pm.y, 12, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
            ctx.fillStyle = 'rgba(250, 204, 21, 0.22)'; ctx.fill();
            ctx.fillStyle = '#fef08a'; ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText(`MÌN #${idx + 1}`, pm.x, pm.y - 15);
            ctx.restore();
        });
    }
    // Draw authentic military top-down landmines (TM-62 / ribbed pressure-plate casing + radial lugs + blinking fuze)
    for (const mn of (state.mines || [])) {
        if (!mn.armed) continue;
        ctx.save();
        const isIgnited = mn.chainFuse !== undefined;
        const mp = 0.5 + 0.5 * Math.sin(performance.now() * (isIgnited ? 0.045 : 0.007) + mn.x * 0.02);
        // Subtle tactical armed sensor ring (flashes bright orange-red when chain-reaction ignited!)
        ctx.strokeStyle = isIgnited ? `rgba(239, 68, 68, ${0.65 + mp * 0.35})` : `rgba(163, 230, 53, ${0.28 + mp * 0.32})`;
        ctx.lineWidth = isIgnited ? 2.4 : 1.4; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.arc(mn.x, mn.y, isIgnited ? 16 : 13, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        // 6 Radial metallic prongs / lugs
        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.6;
        for (let k = 0; k < 6; k++) {
            const a = (k * Math.PI) / 3;
            ctx.beginPath(); ctx.moveTo(mn.x + Math.cos(a) * 5, mn.y + Math.sin(a) * 5);
            ctx.lineTo(mn.x + Math.cos(a) * 10.5, mn.y + Math.sin(a) * 10.5); ctx.stroke();
        }
        // Dark olive-steel ribbed mine casing
        ctx.fillStyle = '#2d401c'; ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(mn.x, mn.y, 7.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Metallic center pressure plate & armed red LED
        ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.arc(mn.x, mn.y, 3.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = (isIgnited || mp > 0.55) ? '#ef4444' : '#7f1d1d';
        ctx.beginPath(); ctx.arc(mn.x, mn.y, 1.8, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }
    for (const c4 of state.c4s) {
        ctx.save(); const blink = Math.sin(performance.now() * 0.025) > 0;
        ctx.fillStyle = '#1f2937'; ctx.fillRect(c4.x - 7, c4.y - 5, 14, 10);
        ctx.fillStyle = blink ? '#ef4444' : '#7f1d1d'; ctx.beginPath(); ctx.arc(c4.x, c4.y, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fb923c'; ctx.font = 'bold 12px "JetBrains Mono", monospace'; ctx.textAlign = 'center'; ctx.fillText(`C4 ${c4.timer.toFixed(1)}s`, c4.x, c4.y - 12); ctx.restore();
    }
    for (const t of (state.discardedTubes || [])) {
        ctx.save();
        ctx.translate(t.x, t.y);
        ctx.rotate(t.angle);
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.fillRect(-10, -2, 22, 6);
        ctx.fillStyle = '#3f4f32'; ctx.strokeStyle = '#1e2918'; ctx.lineWidth = 1.1;
        ctx.fillRect(-11, -3, 22, 5.2); ctx.strokeRect(-11, -3, 22, 5.2);
        ctx.fillStyle = '#111827';
        ctx.fillRect(-12, -3.2, 2.5, 5.6);
        ctx.fillRect(9.5, -3.2, 2.5, 5.6);
        ctx.fillStyle = '#ca8a04';
        ctx.fillRect(-2, -3, 3, 5.2);
        if (t.smokeTimer > 0) {
            const a = Math.min(0.45, t.smokeTimer * 0.12);
            ctx.fillStyle = `rgba(203,213,225,${a})`;
            ctx.beginPath(); ctx.arc(14 + (4.5 - t.smokeTimer) * 2.5, -1, 4 + (4.5 - t.smokeTimer) * 1.2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
    }
    for (const r of (state.lawRockets || [])) {
        ctx.save();
        ctx.translate(r.x, r.y);
        ctx.rotate(r.angle);
        // Fiery exhaust trail
        ctx.fillStyle = 'rgba(251, 146, 60, 0.85)';
        ctx.beginPath(); ctx.moveTo(-6, -3); ctx.lineTo(-24, 0); ctx.lineTo(-6, 3); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(254, 240, 138, 0.95)';
        ctx.beginPath(); ctx.moveTo(-5, -1.8); ctx.lineTo(-15, 0); ctx.lineTo(-5, 1.8); ctx.closePath(); ctx.fill();
        // Warhead body
        ctx.fillStyle = '#4d5d3b'; ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 0.8;
        ctx.fillRect(-6, -2.5, 13, 5); ctx.strokeRect(-6, -2.5, 13, 5);
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.moveTo(7, -2.5); ctx.lineTo(12, 0); ctx.lineTo(7, 2.5); ctx.closePath(); ctx.fill();
        ctx.restore();
    }
    for (const g of state.grenades) {
        ctx.save();
        const arcH = Math.sin(g.progress * Math.PI) * 28;
        ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.arc(g.x, g.y, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#365314'; ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(g.x, g.y - arcH, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (g.progress >= 1) {
            ctx.strokeStyle = 'rgba(239, 68, 68, 0.65)'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
            ctx.beginPath(); ctx.arc(g.x, g.y, 102, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        }
        ctx.restore();
    }
    for (const d of state.decoys) { ctx.save(); ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(d.x, d.y, 4, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
}

function drawBulletsAndEffects() {
    for (const b of state.bullets) {
        ctx.save(); ctx.strokeStyle = b.color; ctx.lineWidth = b.armorPiercing ? 3.2 : 2.4;
        ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x - b.vx * 0.02, b.y - b.vy * 0.02); ctx.stroke(); ctx.restore();
    }
    for (const fx of state.effects) {
        const prog = 1 - fx.life / fx.maxLife; ctx.save();
        if (fx.type === 'explosion') {
            const r = lerp(fx.r, fx.maxR, prog), grad = ctx.createRadialGradient(fx.x, fx.y, 4, fx.x, fx.y, r);
            grad.addColorStop(0, `rgba(254,240,138,${1 - prog})`); grad.addColorStop(0.45, `rgba(249,115,22,${(1 - prog) * 0.85})`); grad.addColorStop(1, 'rgba(28,25,23,0)');
            ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(fx.x, fx.y, r, 0, Math.PI * 2); ctx.fill();
        } else if (fx.type === 'noise' || fx.type === 'heal') {
            const r = lerp(fx.r, fx.maxR, prog);
            ctx.strokeStyle = fx.type === 'heal' ? `rgba(52,211,153,${1 - prog})` : (fx.color || `rgba(251,191,36,${1 - prog})`);
            ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(fx.x, fx.y, r, 0, Math.PI * 2); ctx.stroke();
        } else if (fx.type === 'muzzle') { ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(fx.x, fx.y, 6, 0, Math.PI * 2); ctx.fill(); }
        else { ctx.fillStyle = fx.type === 'hit' ? `rgba(239,68,68,${1 - prog})` : `rgba(253,224,71,${1 - prog})`; ctx.beginPath(); ctx.arc(fx.x, fx.y, 7 * (1 - prog), 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
    }
}

function drawInteractiveCover() {
    for (const c of (state.mission.coverZones || [])) {
        if (!isInView(c.x, c.y, (c.r || 42) + 40)) continue;
        let inside = false;
        for (const u of state.squad) { if (u.alive && dist(u.x, u.y, c.x, c.y) < c.r + 4) { inside = true; break; } }
        drawCanopy(ctx, c.x, c.y, c.r, inside ? 0.42 : 0.94, c.style);
    }
    // Overhead tree canopy pass across ALL maps whenever any unit/enemy/vehicle stands underneath a tree!
    for (const tr of (state.mission.trees || [])) {
        const trR = tr.r || 42;
        if (!isInView(tr.x, tr.y, trR + 40)) continue;
        let playerUnder = false, anyUnder = false;
        for (const u of state.squad) {
            if (u.alive && !u.inVehicleId && dist(u.x, u.y, tr.x, tr.y) < trR + 4) { playerUnder = true; anyUnder = true; break; }
        }
        if (!anyUnder) {
            for (const e of (state.enemies || [])) {
                if (e.alive && dist(e.x, e.y, tr.x, tr.y) < trR + 2) { anyUnder = true; break; }
            }
        }
        if (!anyUnder) {
            for (const v of (state.trainingVehicles || [])) {
                if (dist(v.x, v.y, tr.x, tr.y) < trR + 8) { anyUnder = true; break; }
            }
        }
        if (anyUnder) {
            drawCanopy(ctx, tr.x, tr.y, trR, playerUnder ? 0.46 : 0.92, tr._resolvedStyle || tr.style || 'bush');
        }
    }
}

function drawWeatherAndLighting() {
    const w = state.mission.weather;
    if (w === 'snow') {
        ctx.save(); for (const p of weatherParticles) { ctx.fillStyle = `rgba(255,255,255,${p.alpha})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); } ctx.restore();
    } else if (w === 'rain') {
        ctx.save(); ctx.lineWidth = 1.2; for (const p of weatherParticles) { ctx.strokeStyle = `rgba(186,230,253,${p.alpha})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 4, p.y + p.len); ctx.stroke(); } ctx.restore();
    }
    if (state.nightMode) {
        if (state.nvgOn) {
            // Authentic military green-phosphor Night Vision Goggles (NVG) world brightening tint
            ctx.save();
            ctx.fillStyle = 'rgba(18, 115, 58, 0.22)';
            ctx.fillRect(0, 0, WORLD_W, WORLD_H);
            ctx.restore();
        } else {
            // Deep atmospheric moonlight darkness (slightly gentler on TB1 so lit zones pop vividly!)
            ctx.save();
            ctx.fillStyle = (state.mission && state.mission.isTrainingRange) ? 'rgba(5, 12, 24, 0.45)' : 'rgba(4, 10, 20, 0.56)';
            ctx.fillRect(0, 0, WORLD_W, WORLD_H);
            // Realistic night illumination: watchtower floodlights, building lamps, flickering campfires & subtle squad glow
            const now = performance.now();
            ctx.globalCompositeOperation = 'lighter';
            if (state.mission && state.mission.isTrainingRange) {
                const drawGlow = (gx, gy, gr, c0, c1) => {
                    const rg = ctx.createRadialGradient(gx, gy, Math.max(6, gr * 0.08), gx, gy, gr);
                    rg.addColorStop(0, c0);
                    rg.addColorStop(0.55, c1);
                    rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
                    ctx.fillStyle = rg;
                    ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill();
                };
                // 1) KHU A: ĐÈN CAO ÁP CÔNG SUẤT LỚN (High-mast bright floodlights illuminating Motor Pool, UAV/VCM-B, Armory, Helipads & Barracks)
                [
                    [640, 2865, 290], [1072, 2875, 310], [880, 3150, 340],
                    [440, 3620, 340], [970, 3660, 280], [1210, 3620, 260]
                ].forEach(([lx, ly, lr]) => {
                    drawGlow(lx, ly, lr, 'rgba(255, 252, 232, 0.44)', 'rgba(253, 230, 138, 0.17)');
                });
                // 2) ĐÀI TƯỞNG NIỆM & ĐÀI CHỈ HUY: ĐÈN CAO ÁP MÀU ẤM CÚNG (Warm solemn golden floodlights)
                drawGlow(3465, 2450, 265, 'rgba(255, 237, 179, 0.52)', 'rgba(251, 191, 36, 0.22)');
                drawGlow(3665, 2445, 275, 'rgba(254, 240, 199, 0.46)', 'rgba(245, 158, 11, 0.18)');
                // 3) BIỆT THỰ NGHỈ NGƠI CHỈ HUY (Nam Khu B1): Đèn sân vườn ấm & đèn cổng 24/7
                [
                    [2025, 3745, 210], [2340, 3745, 245], [2655, 3745, 210],
                    [2340, 3575, 175]
                ].forEach(([lx, ly, lr]) => {
                    drawGlow(lx, ly, lr, 'rgba(254, 243, 199, 0.44)', 'rgba(251, 191, 36, 0.16)');
                });
                // 3.5) ĐÈN ĐƯỜNG CAO ÁP DỌC ĐƯỜNG NHỰA KHU B1, CẦU SÔNG LỤC NAM & ĐƯỜNG CUA SLALOM KHU B2
                [[1460, 3374], [1700, 3466], [1940, 3374], [2180, 3466], [2420, 3374], [2660, 3466], [2900, 3374], [3065, 3466], [3265, 3374], [3460, 3466], [3680, 3374], [4026, 3434], [4272, 3287], [4265, 2989], [4048, 2973], [3673, 3001], [3587, 2845], [3866, 2604], [4178, 2589]].forEach(([sx, sy]) => {
                    drawGlow(sx, sy, 155, 'rgba(255, 232, 156, 0.44)', 'rgba(245, 158, 11, 0.16)');
                    ctx.fillStyle = 'rgba(254, 249, 195, 0.92)';
                    ctx.beginPath(); ctx.arc(sx, sy, 4, 0, Math.PI * 2); ctx.fill();
                });
                // 3.6) ĐÈN CHỚP CẢNH BÁO NHẤP NHÁY TRÊN 8 CỌC TIÊU SLALOM KHU B2
                [[3900,3352],[4198,3373],[4301,3048],[4114,2995],[3750,2902],[3587,2950],[3815,2736],[4057,2570]].forEach(([cx, cy], ci) => {
                    const wave = 0.5 + 0.5 * Math.sin(now * 0.0075 - ci * 0.7);
                    if (wave > 0.35) {
                        const a = (wave - 0.35) / 0.65;
                        drawGlow(cx, cy, 42 + a * 26, `rgba(254, 202, 202, ${0.35 + a * 0.42})`, `rgba(239, 68, 68, ${0.15 + a * 0.25})`);
                    }
                });
                // 4) ĐÈN SỢI ĐỐT ẤM (Incandescent warm amber bulbs: Quán Cà Phê, Bến Câu Cá, Bếp Hoàng Cầm, CQB, Công Sự, Khu G, C-295M, Trường Bắn, Núi Tăng Gia)
                [
                    [2530, 495, 135], [2655, 495, 135], [2595, 565, 125], // Quán Cà Phê
                    [2975, 650, 125], [3085, 650, 130],                   // Bến Câu Cá Sông Lục Nam
                    [3360, 1385, 115],                                    // Điểm Câu Cá Bờ Đông Sông Lục Nam
                    [3560, 1690, 145], [3565, 1930, 140],                 // Trạm Radar Căn Cứ & Trạm Thông Tin Liên Lạc
                    [1180, 420, 185],                                     // Trạm Quan Sát & Mốc Đỉnh 500m Khu E
                    [3829, 3162, 130], [3690, 3640, 145], [4017, 3665, 165], [4337, 3645, 140], // Tháp Lái Xe & Khu Phòng Hóa CBRN
                    [1508, 2905, 175], [1690, 2790, 150],                 // Bếp Hoàng Cầm & Hậu Cần
                    [1475, 3198, 165], [1642, 3212, 175], [1788, 3200, 165], // Lán Quân Y, Bãi Sơ Cứu & Xe Cứu Thương UAZ (Nam Bếp Hoàng Cầm)
                    [304, 2380, 145], [820, 2390, 165],                   // Trường Bắn Bộ Binh
                    [655, 1375, 155], [925, 1375, 155],                   // Vườn Rau & Ao Cá Tăng Gia
                    [2045, 1615, 170], [2465, 1615, 170],                 // Khu Công Sự D
                    [2540, 2860, 165], [2805, 2960, 165],                 // Làng Đô Thị CQB
                    [5040, 2900, 185], [5520, 2900, 185], [5660, 3260, 175], [5920, 3300, 175], // Khu G Pháo, Kho Đạn & Radar
                    [5740, 3556, 210], [5842, 3622, 180], [5990, 3625, 165], [5840, 3730, 155], // Trạm Gác Tiêu Chuẩn Đông Nam Khu G
                    [5496, 3675, 155], [5936, 2842, 145], // Vườn Tăng Gia & Giàn Bầu Mướp Leo Khu G
                    [190, 970, 210], [280, 1026, 180], [412, 1028, 165], [140, 1020, 155], // Trạm Gác Tiêu Chuẩn Tây Bắc Chân Núi
                    [5620, 1810, 240],                                    // Khu H C-295M trung tâm
                    // Hành lang đường mòn Đông Bắc & trục nối Khu G - Khu H
                    [3480, 520, 195], [3780, 420, 200], [3620, 920, 195], [3920, 1120, 195],
                    [5620, 2380, 185], [5620, 2600, 185]
                ].forEach(([lx, ly, lr]) => {
                    drawGlow(lx, ly, lr, 'rgba(255, 215, 128, 0.38)', 'rgba(245, 158, 11, 0.14)');
                });
                // 4.5) ĐÈN PHA CAO ÁP KHU ĐÔNG BẮC (Khu F2 Bãi Ném Bom, Khu F1 Pháo Phản Lực & 4 Góc Sân Đỗ Khu H C-295M)
                [
                    // Khu F2 (Bãi Ném Bom Rải Thảm B-52 / Tu-160)
                    [4220, 232, 285], [4760, 232, 295], [5400, 232, 295], [5960, 232, 285],
                    [4220, 1088, 285], [4760, 1088, 295], [5400, 1088, 295], [5960, 1088, 285],
                    [4115, 650, 275], [6065, 650, 275], [4620, 650, 260], [5120, 650, 260], [5620, 650, 260],
                    // Khu F1 (Tác Xạ Pháo Phản Lực BM-21 • TOS-1A • HIMARS)
                    [3765, 1305, 275], [4400, 1295, 285], [5055, 1305, 275],
                    [3765, 2395, 275], [4400, 2405, 285], [5055, 2395, 275],
                    [3760, 1860, 270], [5060, 1860, 270], [4410, 1850, 280],
                    // Khu H (4 góc sân đỗ C-295M)
                    [5275, 1435, 260], [5945, 1435, 260], [5275, 2165, 260], [5945, 2165, 260]
                ].forEach(([lx, ly, lr]) => {
                    drawGlow(lx, ly, lr, 'rgba(255, 248, 216, 0.46)', 'rgba(253, 224, 71, 0.18)');
                });
                // Lõi bóng đèn pha sáng rực trên các cột đèn Đông Bắc
                [
                    [4220, 232], [4760, 232], [5400, 232], [5960, 232],
                    [4220, 1088], [4760, 1088], [5400, 1088], [5960, 1088],
                    [4115, 650], [6065, 650],
                    [3765, 1305], [4400, 1295], [5055, 1305],
                    [3765, 2395], [4400, 2405], [5055, 2395],
                    [3760, 1860], [5060, 1860],
                    [5275, 1435], [5945, 1435], [5275, 2165], [5945, 2165],
                    [3480, 520], [3780, 420], [3620, 920], [3920, 1120], [5620, 2380], [5620, 2600]
                ].forEach(([px, py]) => {
                    ctx.fillStyle = 'rgba(254, 252, 232, 0.95)';
                    ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill();
                });
                // 5) ĐỐT CỦI SƯỞI ẤM & LỬA TRẠI BẬP BÙNG (Flickering wood campfires & braziers across TB1!)
                [
                    [2645, 725, 155],  // Lửa trại Khu Cắm Trại & Cà Phê
                    [2910, 690, 115],  // Bếp củi sưởi ấm Bến Câu Cá
                    [1635, 2965, 130], // Đốt củi sưởi ấm Bếp Hoàng Cầm
                    [790, 2435, 125],  // Đốt củi sưởi ấm Trường Bắn Bộ Binh
                    [2220, 2350, 135], // Đốt củi sưởi ấm Khu Công Sự D
                    [2660, 2915, 130], // Đốt củi sưởi ấm Làng CQB
                    [5120, 3560, 145], // Đốt củi sưởi ấm Bãi Thể Lực Khu G
                    [5340, 2120, 135]  // Đốt củi sưởi ấm Khu C-295M
                ].forEach(([fx, fy, fr], fi) => {
                    const fl = 1 + Math.sin(now * 0.014 + fi * 1.7) * 0.1 + Math.cos(now * 0.023 + fi) * 0.05;
                    drawGlow(fx, fy, fr * fl, 'rgba(255, 178, 72, 0.52)', 'rgba(234, 88, 12, 0.22)');
                });
                // 5.5) ĐÈN PIN SOI CỦA TỐP GÁC ĐÊM 2 NGƯỜI (1 cầm súng + 1 cầm đèn pin soi quét đường tuần tra!)
                for (const npc of (state.tb1GarrisonNpcs || [])) {
                    if (npc.role !== 'guard' || npc.noFlashlight) continue;
                    const backA = npc.angle + Math.PI;
                    const sideA = npc.angle + Math.PI / 2;
                    const bx = npc.x + Math.cos(backA) * 16 + Math.cos(sideA) * 13;
                    const by = npc.y + Math.sin(backA) * 16 + Math.sin(sideA) * 13;
                    const sweepA = npc.angle + Math.sin(now * 0.0028 + npc.x * 0.03) * 0.34;
                    ctx.save();
                    ctx.translate(bx, by);
                    ctx.rotate(sweepA);
                    const fg = ctx.createRadialGradient(14, 4, 3, 72, 4, 128);
                    fg.addColorStop(0, 'rgba(254, 252, 232, 0.56)');
                    fg.addColorStop(0.5, 'rgba(254, 240, 138, 0.22)');
                    fg.addColorStop(1, 'rgba(254, 240, 138, 0)');
                    ctx.fillStyle = fg;
                    ctx.beginPath();
                    ctx.moveTo(12, 2);
                    ctx.lineTo(138, -36);
                    ctx.lineTo(138, 44);
                    ctx.lineTo(12, 8);
                    ctx.closePath();
                    ctx.fill();
                    ctx.restore();
                }
                // 6) ĐÈN PHA ĐÔI XE THIẾT GIÁP (Twin headlight cones on occupied vehicles)
                for (const dv of (state.tb1DrillVehicles || [])) {
                    if (dv.type === 't90s') {
                        // Iconic glowing crimson Shtora-1 IR dazzler cones in Night Mode!
                        ctx.save(); ctx.translate(dv.x, dv.y); ctx.rotate(dv.turretAngle);
                        [-5.5, 5.5].forEach(sy => {
                            const rg = ctx.createRadialGradient(16, sy, 2, 72, sy, 92);
                            rg.addColorStop(0, 'rgba(255, 35, 35, 0.78)');
                            rg.addColorStop(0.45, 'rgba(220, 38, 38, 0.28)');
                            rg.addColorStop(1, 'rgba(220, 38, 38, 0)');
                            ctx.fillStyle = rg;
                            ctx.beginPath(); ctx.moveTo(15, sy - 2); ctx.lineTo(132, sy - 24); ctx.lineTo(132, sy + 24); ctx.lineTo(15, sy + 2); ctx.closePath(); ctx.fill();
                        });
                        ctx.restore();
                    }
                    ctx.save(); ctx.translate(dv.x, dv.y); ctx.rotate(dv.angle);
                    const dhg = ctx.createRadialGradient(22, 0, 6, 110, 0, 145);
                    dhg.addColorStop(0, 'rgba(254, 249, 195, 0.52)');
                    dhg.addColorStop(0.55, 'rgba(253, 224, 71, 0.20)');
                    dhg.addColorStop(1, 'rgba(253, 224, 71, 0)');
                    ctx.fillStyle = dhg;
                    ctx.beginPath(); ctx.moveTo(20, -10); ctx.lineTo(195, -55); ctx.lineTo(195, 55); ctx.lineTo(20, 10); ctx.closePath(); ctx.fill();
                    ctx.restore();
                }
                for (const v of (state.trainingVehicles || [])) {
                    if (!v.occupants || v.occupants.length === 0) continue;
                    ctx.save();
                    ctx.translate(v.x, v.y);
                    ctx.rotate(v.angle);
                    const hg = ctx.createRadialGradient(26, 0, 8, 125, 0, 165);
                    hg.addColorStop(0, 'rgba(254, 249, 195, 0.55)');
                    hg.addColorStop(0.55, 'rgba(253, 224, 71, 0.22)');
                    hg.addColorStop(1, 'rgba(253, 224, 71, 0)');
                    ctx.fillStyle = hg;
                    ctx.beginPath(); ctx.moveTo(22, -12); ctx.lineTo(225, -68); ctx.lineTo(225, 68); ctx.lineTo(22, 12); ctx.closePath(); ctx.fill();
                    ctx.restore();
                }
                // 7) ĐẠN BẮN ĐÊM TRƯỜNG BẮN BỘ BINH (Đan xen đạn thường & đạn vạch đường phát sáng rực trong đêm + chớp lửa đầu nòng!)
                for (const npc of (state.tb1GarrisonNpcs || [])) {
                    if (npc.role === 'shooter_trainee' && npc._muzzleT > 0) {
                        const mx = npc.x + Math.cos(npc.angle) * 24, my = npc.y + Math.sin(npc.angle) * 24;
                        drawGlow(mx, my, 92, 'rgba(254, 240, 138, 0.62)', 'rgba(249, 115, 22, 0.24)');
                    }
                }
                if (state.tb1RangeBullets && state.tb1RangeBullets.length) {
                    ctx.save(); ctx.lineCap = 'round';
                    for (const rb of state.tb1RangeBullets) {
                        const tail = rb.isTracer ? 74 : 26;
                        const tx = rb.x - Math.cos(rb.angle) * tail, ty = rb.y - Math.sin(rb.angle) * tail;
                        if (rb.isTracer) {
                            // Luminous night tracer halo + white-hot core!
                            ctx.strokeStyle = rb.tracerColor === '#4ade80' ? 'rgba(74, 222, 128, 0.44)' : 'rgba(255, 90, 54, 0.48)';
                            ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(rb.x, rb.y); ctx.lineTo(tx, ty); ctx.stroke();
                            ctx.strokeStyle = rb.tracerColor;
                            ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(rb.x, rb.y); ctx.lineTo(rb.x - Math.cos(rb.angle) * 54, rb.y - Math.sin(rb.angle) * 54); ctx.stroke();
                            ctx.strokeStyle = '#ffffff';
                            ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(rb.x, rb.y); ctx.lineTo(rb.x - Math.cos(rb.angle) * 24, rb.y - Math.sin(rb.angle) * 24); ctx.stroke();
                        } else {
                            // Subtle dim amber normal bullet in darkness
                            ctx.strokeStyle = 'rgba(251, 191, 36, 0.42)';
                            ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(rb.x, rb.y); ctx.lineTo(tx, ty); ctx.stroke();
                        }
                    }
                    ctx.restore();
                }
            } else if (state.mission.terrain === 'sontay_1970') {
                // TB1-STYLE TIERED NIGHT LIGHTING FOR OP-37 SƠN TÂY BARRACKS (Respecting Fog of War!)
                const drawStGlow = (lx, ly, r, c0, c1) => {
                    if (state.fogEnabled && !isPointRevealed(lx, ly)) return;
                    const g = ctx.createRadialGradient(lx, ly, 4, lx, ly, r);
                    g.addColorStop(0, c0); g.addColorStop(0.5, c1); g.addColorStop(1, 'rgba(0,0,0,0)');
                    ctx.fillStyle = g;
                    ctx.beginPath(); ctx.arc(lx, ly, r, 0, Math.PI * 2); ctx.fill();
                };
                // 1) High-Mast Warm-White Floodlights: 4 Watchtowers Trại Sơn Tây, Doanh Trại Nam & 3 Cụm Đông
                [
                    [4180, 1780, 255], [5060, 1780, 255], [4180, 2520, 255], [5060, 2520, 255], // Trại Sơn Tây
                    [4156, 3126, 235], [5244, 3126, 235], [4156, 3524, 235], [5244, 3524, 235], [4770, 3142, 220], // Doanh Trại Nam
                    [5736, 1136, 225], [6304, 1136, 225], [5736, 1464, 225], [6304, 1464, 225], // Kho SAM-2 Đông Bắc
                    [5876, 2016, 240], [6524, 2016, 240], [5876, 2424, 240], [6524, 2424, 240], // Sở Chỉ Huy Đông
                    [5796, 3036, 225], [6364, 3036, 225], [5796, 3364, 225], [6364, 3364, 225]  // Kho Hậu Cần Đông Nam
                ].forEach(([lx, ly, lr]) => {
                    drawStGlow(lx, ly, lr, 'rgba(255, 248, 216, 0.44)', 'rgba(253, 224, 71, 0.16)');
                    if (!state.fogEnabled || isPointRevealed(lx, ly)) {
                        ctx.fillStyle = 'rgba(254, 252, 232, 0.92)';
                        ctx.beginPath(); ctx.arc(lx, ly, 4.2, 0, Math.PI * 2); ctx.fill();
                    }
                });
                // 2) Warm Incandescent Amber Bulbs at River Bridges, Village Patrol & Barracks Courtyards
                [
                    [2100, 2265, 165], [2160, 3265, 165], [3130, 2015, 175], // Cầu Sông Con, Bến Đò, Làng Sơn Tây
                    [4490, 3305, 185], [5000, 3340, 175], [6210, 2225, 200]  // Trường Kỹ Thuật, Cơ Động, HQ Đông
                ].forEach(([lx, ly, lr]) => {
                    drawStGlow(lx, ly, lr, 'rgba(255, 215, 128, 0.36)', 'rgba(245, 158, 11, 0.13)');
                });
                // 3) Flickering Firelight: Crashed HH-3E "Banana One" & Bếp Hoàng Cầm Doanh Trại Nam
                [[4624, 2140, 145], [4181, 3288, 125]].forEach(([fx, fy, fr], fi) => {
                    const fl = 1 + Math.sin(now * 0.015 + fi * 1.9) * 0.11 + Math.cos(now * 0.025 + fi) * 0.05;
                    drawStGlow(fx, fy, fr * fl, 'rgba(255, 170, 68, 0.56)', 'rgba(234, 88, 12, 0.24)');
                });
            } else if (state.mission && state.mission._dnaLights && state.mission._dnaLights.length) {
                // UNIVERSAL TB1-STYLE TIERED NIGHT LIGHTING ACROSS ALL CAMPAIGN MAPS (Respecting Fog of War!)
                for (let li = 0; li < state.mission._dnaLights.length; li++) {
                    const l = state.mission._dnaLights[li];
                    if (state.fogEnabled && !isPointRevealed(l.x, l.y)) continue;
                    if (l.kind === 'fire') {
                        const fl = 1 + Math.sin(now * 0.015 + li * 1.7) * 0.10 + Math.cos(now * 0.024 + li) * 0.05;
                        const rr = l.r * fl;
                        const g = ctx.createRadialGradient(l.x, l.y, 4, l.x, l.y, rr);
                        g.addColorStop(0, 'rgba(255, 170, 68, 0.54)'); g.addColorStop(0.45, 'rgba(234, 88, 12, 0.22)'); g.addColorStop(1, 'rgba(0,0,0,0)');
                        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(l.x, l.y, rr, 0, Math.PI * 2); ctx.fill();
                    } else if (l.kind === 'flood') {
                        const g = ctx.createRadialGradient(l.x, l.y, 5, l.x, l.y, l.r);
                        g.addColorStop(0, 'rgba(255, 248, 216, 0.42)'); g.addColorStop(0.5, 'rgba(253, 224, 71, 0.15)'); g.addColorStop(1, 'rgba(0,0,0,0)');
                        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2); ctx.fill();
                        ctx.fillStyle = 'rgba(254, 252, 232, 0.90)';
                        ctx.beginPath(); ctx.arc(l.x, l.y, 3.8, 0, Math.PI * 2); ctx.fill();
                    } else {
                        const g = ctx.createRadialGradient(l.x, l.y, 5, l.x, l.y, l.r);
                        g.addColorStop(0, 'rgba(255, 215, 128, 0.34)'); g.addColorStop(0.5, 'rgba(245, 158, 11, 0.12)'); g.addColorStop(1, 'rgba(0,0,0,0)');
                        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2); ctx.fill();
                    }
                }
            }
            for (const l of (state.nightLights || [])) {
                if (state.fogEnabled && !isPointRevealed(l.x, l.y)) continue;
                if (l.type === 'campfire') {
                    const flick = 1 + Math.sin(now * 0.014 + (l.phase || 0)) * 0.09 + Math.cos(now * 0.023 + (l.phase || 0)) * 0.05;
                    const rr = l.r * flick;
                    const g = ctx.createRadialGradient(l.x, l.y, 4, l.x, l.y, rr);
                    g.addColorStop(0, 'rgba(255, 165, 65, 0.58)');
                    g.addColorStop(0.42, 'rgba(234, 88, 12, 0.28)');
                    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
                    ctx.fillStyle = g;
                    ctx.beginPath(); ctx.arc(l.x, l.y, rr, 0, Math.PI * 2); ctx.fill();
                } else if (l.type === 'floodlight') {
                    const g = ctx.createRadialGradient(l.x, l.y, 8, l.x, l.y, l.r);
                    g.addColorStop(0, 'rgba(254, 249, 195, 0.52)');
                    g.addColorStop(0.45, 'rgba(253, 224, 71, 0.22)');
                    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
                    ctx.fillStyle = g;
                    ctx.beginPath(); ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2); ctx.fill();
                } else {
                    const g = ctx.createRadialGradient(l.x, l.y, 6, l.x, l.y, l.r);
                    g.addColorStop(0, 'rgba(254, 215, 130, 0.42)');
                    g.addColorStop(0.5, 'rgba(217, 119, 6, 0.16)');
                    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
                    ctx.fillStyle = g;
                    ctx.beginPath(); ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2); ctx.fill();
                }
            }

            // === DYNAMIC NIGHT ILLUMINATION FOR INCENDIARY / THERMOBARIC FIRES, EXPLOSIONS & ROCKETS (ALL 44 MAPS) ===
            const drawFireGlow = (gx, gy, gr, c0, c1, c2) => {
                if (!isInView(gx, gy, gr + 40)) return;
                const rg = ctx.createRadialGradient(gx, gy, Math.max(4, gr * 0.06), gx, gy, gr);
                rg.addColorStop(0, c0);
                rg.addColorStop(0.42, c1);
                if (c2) rg.addColorStop(0.76, c2);
                rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.fillStyle = rg;
                ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill();
            };

            // 1) Blazing ground fire patches (TOS-1A thermobaric infernos & incendiary craters)
            for (const fp of (state.firePatches || [])) {
                const lifeFrac = clamp(fp.life / Math.min(2.6, fp.maxLife), 0, 1);
                const flick = 0.90 + 0.14 * Math.sin(now * 0.017 + fp.phase) + 0.07 * Math.cos(now * 0.029 + fp.phase);
                const glowR = fp.r * (fp.isThermo ? 3.5 : 2.9) * flick * (0.55 + 0.45 * lifeFrac);
                drawFireGlow(
                    fp.x, fp.y, glowR,
                    `rgba(255, 245, 195, ${(0.68 * lifeFrac).toFixed(3)})`,
                    `rgba(249, 115, 22, ${(0.44 * lifeFrac).toFixed(3)})`,
                    `rgba(220, 38, 38, ${(0.18 * lifeFrac).toFixed(3)})`
                );
            }

            // 2) Active explosive fireballs (TOS-1A thermobaric, artillery, ATGM, LAW, C4, grenades)
            for (const ef of (state.effects || [])) {
                if (ef.type !== 'explosion') continue;
                const prog = clamp(ef.life / Math.max(0.05, ef.maxLife), 0, 1);
                const baseR = (ef.maxR || 75) * (ef.isThermo ? 3.8 : 3.1) * (0.45 + 0.65 * Math.sin((1 - prog) * Math.PI * 0.85));
                drawFireGlow(
                    ef.x, ef.y, Math.max(95, baseR),
                    `rgba(255, 252, 225, ${(0.88 * prog).toFixed(3)})`,
                    ef.isThermo ? `rgba(249, 115, 22, ${(0.62 * prog).toFixed(3)})` : `rgba(251, 146, 60, ${(0.52 * prog).toFixed(3)})`,
                    `rgba(220, 38, 38, ${(0.24 * prog).toFixed(3)})`
                );
            }

            // 3) Khu G Artillery / MLRS / TOS-1A muzzle flash illumination in darkness
            for (const pit of (state.tb1ArtilleryPits || [])) {
                if (pit.muzzleFlash > 0) {
                    const mf = clamp(pit.muzzleFlash / 0.28, 0, 1.2);
                    const flashR = (pit.type === 'howitzer' || pit.type === 'tos') ? 285 * mf : 225 * mf;
                    drawFireGlow(
                        pit.x, pit.y, Math.max(80, flashR),
                        `rgba(255, 250, 215, ${(0.82 * mf).toFixed(3)})`,
                        `rgba(249, 115, 22, ${(0.48 * mf).toFixed(3)})`,
                        `rgba(234, 88, 12, ${(0.18 * mf).toFixed(3)})`
                    );
                }
            }

            // 4) Flying fiery rockets & shells streaking across the night sky (TOS-1A, Grad, HIMARS, 155mm, B41, LAW/Tandem, ATGM)
            for (const sh of (state.tb1AutoArtyShells || [])) {
                const isTos = sh.pitType === 'tos';
                drawFireGlow(
                    sh.x, sh.y, isTos ? 145 : (sh.pitType === 'howitzer' ? 88 : 115),
                    isTos ? 'rgba(255, 245, 200, 0.80)' : 'rgba(254, 240, 138, 0.68)',
                    isTos ? 'rgba(249, 115, 22, 0.46)' : 'rgba(251, 146, 60, 0.34)',
                    isTos ? 'rgba(220, 38, 38, 0.18)' : null
                );
            }
            for (const rk of (state.tb1AtRockets || [])) {
                drawFireGlow(rk.x, rk.y, 105, 'rgba(255, 248, 210, 0.74)', 'rgba(249, 115, 22, 0.38)', 'rgba(220, 38, 38, 0.14)');
            }
            for (const lr of (state.lawRockets || [])) {
                drawFireGlow(lr.x, lr.y, lr.isTandem ? 128 : 105, 'rgba(255, 248, 210, 0.78)', 'rgba(249, 115, 22, 0.42)', 'rgba(220, 38, 38, 0.16)');
            }
            for (const pr of (state.vehProjectiles || [])) {
                if (pr.kind === 'atgm' || pr.kind === 'cannon') {
                    drawFireGlow(pr.x, pr.y, pr.isThermo ? 148 : 112, 'rgba(255, 248, 210, 0.76)', 'rgba(249, 115, 22, 0.42)', 'rgba(220, 38, 38, 0.16)');
                }
            }

            ctx.restore();
        }
    }
}

function drawUnitLocatorOverlay() {
    const u = getSelectedUnit();
    if (!u || !u.alive) return;
    const now = performance.now();
    const rawEffRange = u.onVantage ? u.range * 1.3 : u.range;
    const effRange = u.inDustCloud ? Math.round(rawEffRange * 0.55) : rawEffRange;
    const isPinging = !!(state.unitPing && state.unitPing.id === u.id && (now - state.unitPing.startedAt) < state.unitPing.duration);

    // Firing range circle for selected operator (visible both live & paused, highlighted on 1-9/0 select)
    if (!state.targetingSkill && !state.targetingSupport && !state.targetingGrenade && !state.targetingLaw) {
        ctx.save(); ctx.translate(u.x, u.y);
        ctx.fillStyle = u.inDustCloud ? 'rgba(180, 145, 95, 0.075)' : (u.onVantage ? 'rgba(56, 189, 248, 0.045)' : (isPinging ? 'rgba(251, 191, 36, 0.055)' : 'rgba(255, 255, 255, 0.025)'));
        ctx.beginPath(); ctx.arc(0, 0, effRange, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = u.inDustCloud ? 'rgba(217, 179, 120, 0.72)' : (u.onVantage ? 'rgba(56, 189, 248, 0.55)' : (isPinging ? u.color : 'rgba(255, 255, 255, 0.28)'));
        ctx.globalAlpha = (isPinging || u.inDustCloud) ? 0.78 : 0.45;
        ctx.lineWidth = (isPinging || u.inDustCloud) ? 2.0 : 1.35;
        ctx.setLineDash([7, 5]);
        ctx.beginPath(); ctx.arc(0, 0, effRange, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        // Crisp range badge at top of range ring
        ctx.globalAlpha = (isPinging || u.inDustCloud) ? 0.95 : 0.65;
        const rLbl = u.inDustCloud
            ? `TẦM BẮN ${Math.round(effRange)}m 💨 MÙ BỤI (-45%)`
            : (u.onVantage ? `TẦM BẮN ${Math.round(effRange)}m ▲CAO` : `TẦM BẮN ${Math.round(effRange)}m`);
        ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
        const rw = ctx.measureText(rLbl).width + 12;
        ctx.fillStyle = 'rgba(9, 13, 11, 0.78)';
        drawRoundRect(ctx, -rw / 2, -effRange - 10, rw, 16, 4); ctx.fill();
        ctx.fillStyle = u.onVantage ? '#7dd3fc' : '#fef08a';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(rLbl, 0, -effRange - 2);
        ctx.restore();
    }

    // Always-on-top subtle X-ray beacon when selected operator is hidden under trees/bushes
    if (u.inCover && !u.isVehicle) {
        const pulse = 0.5 + 0.5 * Math.sin(now * 0.008);
        ctx.save(); ctx.translate(u.x, u.y);
        ctx.strokeStyle = u.color; ctx.lineWidth = 2.2; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.arc(0, 0, 17 + pulse * 2.5, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(9, 13, 11, 0.82)';
        drawRoundRect(ctx, -22, -35, 44, 15, 4); ctx.fill();
        ctx.strokeStyle = u.color; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.fillStyle = u.color; ctx.font = 'bold 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(`[${u.key}] ẨN`, 0, -27.5);
        ctx.restore();
    }

    // High-visibility Radar Ping + Bouncing Overhead Pointer on key 1-9/0 selection (works even while Paused!)
    if (state.unitPing && state.unitPing.id === u.id) {
        const elapsed = now - state.unitPing.startedAt;
        if (elapsed < state.unitPing.duration) {
            const t = elapsed / state.unitPing.duration;
            const fade = t < 0.72 ? 1 : (1 - (t - 0.72) / 0.28);
            ctx.save(); ctx.translate(u.x, u.y);

            // 2 staggered expanding radar rings above all foliage
            for (let k = 0; k < 2; k++) {
                const kt = (t * 1.6 + k * 0.45) % 1;
                const r = (u.isVehicle ? 26 : 16) + kt * 72;
                ctx.globalAlpha = (1 - kt) * fade * 0.92;
                ctx.strokeStyle = k === 0 ? '#fbbf24' : u.color;
                ctx.lineWidth = 3.2 - kt * 1.6;
                ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
            }

            // Crisp 4-way target crosshair brackets
            const br = (u.isVehicle ? 34 : 24) + Math.sin(elapsed * 0.015) * 3;
            ctx.globalAlpha = fade;
            ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.6;
            for (let i = 0; i < 4; i++) {
                const a = i * Math.PI / 2;
                ctx.beginPath();
                ctx.moveTo(Math.cos(a) * (br - 6), Math.sin(a) * (br - 6));
                ctx.lineTo(Math.cos(a) * (br + 7), Math.sin(a) * (br + 7));
                ctx.stroke();
            }

            // Bouncing overhead locator pill + arrow (never hidden by trees!)
            const bob = Math.sin(elapsed * 0.014) * 5;
            const py = (u.isVehicle ? -50 : -42) + bob;
            ctx.fillStyle = 'rgba(9, 13, 11, 0.92)';
            ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 1.8;
            const label = `[${u.key}] ${u.name}`;
            ctx.font = '900 11px "JetBrains Mono", monospace';
            const tw = Math.max(76, ctx.measureText(label).width + 18);
            drawRoundRect(ctx, -tw / 2, py - 18, tw, 20, 6); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#fef08a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(label, 0, py - 8);
            // Downward pointer triangle
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath(); ctx.moveTo(-6, py + 2); ctx.lineTo(6, py + 2); ctx.lineTo(0, py + 10); ctx.closePath(); ctx.fill();

            ctx.restore();
        } else {
            state.unitPing = null;
        }
    }

    // Target Priority Queue (#1 -> #2 -> #3) drawn ABOVE all trees/canopies so player always sees exact firing order!
    if (u.targetQueue && u.targetQueue.length > 0) {
        ctx.save();
        let prevX = u.x, prevY = u.y;
        u.targetQueue.forEach((tid, idx) => {
            const tgt = state.enemies.find(x => x.id === tid && x.alive && !x.moleDisguised)
                || state.cameras.find(x => x.id === tid && x.active);
            if (!tgt) return;
            const isCam = tgt.baseAngle !== undefined;
            ctx.strokeStyle = idx === 0 ? 'rgba(248, 113, 113, 0.92)' : 'rgba(251, 191, 36, 0.65)';
            ctx.lineWidth = idx === 0 ? 2.4 : 1.7;
            ctx.setLineDash([6, 5]);
            ctx.beginPath(); ctx.moveTo(prevX, prevY); ctx.lineTo(tgt.x, tgt.y); ctx.stroke();
            ctx.setLineDash([]);

            ctx.strokeStyle = idx === 0 ? '#ef4444' : '#f59e0b';
            ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.arc(tgt.x, tgt.y, tgt.role === 'apc' ? 28 : 20, 0, Math.PI * 2); ctx.stroke();

            const bx = tgt.x + 17, by = tgt.y - 17;
            ctx.fillStyle = idx === 0 ? '#dc2626' : '#d97706';
            ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.4; ctx.stroke();
            ctx.fillStyle = '#fff'; ctx.font = '900 10px "JetBrains Mono", monospace';
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(`#${idx + 1}`, bx, by + 0.5);

            // Helpful status tag on #1 so user immediately sees if Stealth or Out-of-Range/Blocked
            if (idx === 0) {
                let statusLbl = '';
                if (u.stance !== 'fire') statusLbl = 'BẤM E ĐỂ BẮN';
                else if (dist(u.x, u.y, tgt.x, tgt.y) > effRange) statusLbl = 'NGOÀI TẦM';
                else if (!(isCam ? castRayT(u.x, u.y, tgt.x, tgt.y, true, false) >= 0.92 : hasLineOfSight(u.x, u.y, tgt.x, tgt.y, true, false))) statusLbl = 'KHUẤT TƯỜNG';
                if (statusLbl) {
                    ctx.font = 'bold 9px "JetBrains Mono", monospace';
                    const sw = ctx.measureText(statusLbl).width + 10;
                    ctx.fillStyle = 'rgba(9, 13, 11, 0.86)';
                    drawRoundRect(ctx, tgt.x - sw / 2, tgt.y + 22, sw, 14, 4); ctx.fill();
                    ctx.fillStyle = u.stance !== 'fire' ? '#fde047' : '#fca5a5';
                    ctx.fillText(statusLbl, tgt.x, tgt.y + 29.5);
                }
            }
            prevX = tgt.x; prevY = tgt.y;
        });
        ctx.restore();
    }
}

function drawFloatingTexts() {
    ctx.save(); ctx.font = 'bold 12px Inter'; ctx.textAlign = 'center';
    for (const ft of state.floatingTexts) {
        ctx.globalAlpha = clamp(ft.life / ft.maxLife, 0, 1);
        ctx.fillStyle = '#000'; ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
        ctx.fillStyle = ft.color; ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.restore();
}

let spotlightDismissed = (function(){ try { return localStorage.getItem('sb_spotlight_dismissed') === '1'; } catch(e){ return false; } })();

function getSpotlightStep() {
    if (!state || !state.mission || !state.mission.isSpotlightTutorial || spotlightDismissed || state.gameOver) return null;
    // Never dim the main menu / deploy / armory / guide modals! Only activate spotlight inside live TUT-00 gameplay!
    for (const mid of ['modal-dossier', 'modal-deploy', 'modal-armory', 'modal-guide']) {
        const mel = document.getElementById(mid);
        if (mel && !mel.classList.contains('hidden')) return null;
    }
    const leader = state.squad.find(u => u.id === 'leader' && u.alive) || state.squad.find(u => u.alive);
    if (!leader) return null;
    if (!state._spStep) state._spStep = 1;
    const aliveEnemies = state.enemies.filter(e => e.alive).length;

    // Auto-advance interactive steps reliably (even if player jumps ahead!)
    if (state._spStep === 1 && (state._spSelectedClicked || (leader.waypoints && leader.waypoints.length > 0))) state._spStep = 2;
    if (state._spStep === 2 && leader.waypoints && leader.waypoints.length > 0) state._spStep = 3;
    if (state._spStep === 3 && !state.paused) state._spStep = 4;
    if (state._spStep === 4 && leader.stance === 'fire') state._spStep = 5;
    if (state._spStep === 5 && activeHudTray === 'weapons') state._spStep = 6;

    if (state._spStep === 1) {
        return {
            step: 1, badge: 'BƯỚC 1/6',
            title: 'Chọn chiến sĩ [1] CHỈ HUY',
            desc: 'Bấm vào thẻ sáng bên dưới (hoặc phím 1) để chọn đặc nhiệm của bạn.',
            targetElId: 'card-leader'
        };
    }
    if (state._spStep === 2) {
        return {
            step: 2, badge: 'BƯỚC 2/6',
            title: 'Vẽ đường ẩn nấp vào bụi cây',
            desc: 'Click thẳng vào vùng sáng tròn trên bản đồ để ra lệnh di chuyển tới bụi cây.',
            worldPt: { x: 290, y: 560, r: 58 }
        };
    }
    if (state._spStep === 3) {
        return {
            step: 3, badge: 'BƯỚC 3/6',
            title: 'Bấm THỰC THI để bắt đầu chạy',
            desc: 'Game đang tạm dừng để lên kế hoạch — bấm nút vàng sáng (hoặc Space) để đội bắt đầu hành động!',
            targetElId: 'btn-fab-play'
        };
    }
    if (state._spStep === 4) {
        return {
            step: 4, badge: 'BƯỚC 4/6',
            title: 'Chuyển sang chế độ BẮN [E]',
            desc: 'Mặc định lính đang Ẩn nấp (không tự nổ súng). Bấm nút sáng này (hoặc phím E) để mở khóa BẮN hạ mục tiêu!',
            targetElId: 'btn-stance-toggle'
        };
    }
    if (state._spStep === 5) {
        return {
            step: 5, badge: 'BƯỚC 5/6',
            title: 'Mở khay VŨ KHÍ (Lựu đạn / 40mm / Mìn)',
            desc: 'Bấm vào nút VŨ KHÍ đang sáng để xem kho lựu đạn [G], EMP [Y], súng phóng lựu [U]...',
            targetElId: 'btn-grp-weapons'
        };
    }
    return {
        step: 6, badge: 'BƯỚC 6/6 • HOÀN TẤT',
        title: aliveEnemies > 0 ? `Hạ ${aliveEnemies} mục tiêu & rút về LZ!` : 'Đưa lính vào vòng LZ xanh để tốt nghiệp!',
        desc: 'Bạn đã nắm đủ mọi thao tác cơ bản! Hãy hoàn tất bài tập hoặc vào Trường bắn TB1 để thử xe thiết giáp & B-52.',
        noDim: true
    };
}

function updateSpotlightUI() {
    const ov = document.getElementById('spotlight-overlay');
    const hole = document.getElementById('spotlight-hole');
    const box = document.getElementById('spotlight-callout');
    if (!ov || !hole || !box) return;
    const sp = getSpotlightStep();
    if (!sp) {
        ov.classList.add('hidden');
        return;
    }
    ov.classList.remove('hidden');
    document.getElementById('spotlight-step-badge').textContent = sp.badge;
    document.getElementById('spotlight-title').textContent = sp.title;
    document.getElementById('spotlight-desc').textContent = sp.desc;

    if (sp.noDim) {
        hole.classList.add('hidden');
        box.style.left = '50%';
        box.style.top = '58px';
        box.style.transform = 'translateX(-50%)';
        return;
    }

    let rect = null;
    if (sp.targetElId) {
        const el = document.getElementById(sp.targetElId);
        if (el && el.getBoundingClientRect) {
            const r = el.getBoundingClientRect();
            if (r.width > 0 && r.height > 0) rect = { x: r.left - 6, y: r.top - 6, w: r.width + 12, h: r.height + 12 };
        }
    } else if (sp.worldPt) {
        const vw = window.innerWidth, vh = window.innerHeight;
        const sx = (sp.worldPt.x - camera.x) * camera.zoom + vw / 2;
        const sy = (sp.worldPt.y - camera.y) * camera.zoom + vh / 2;
        const sr = Math.max(46, sp.worldPt.r * camera.zoom);
        rect = { x: sx - sr, y: sy - sr, w: sr * 2, h: sr * 2, round: true };
    }

    if (rect) {
        hole.classList.remove('hidden');
        hole.style.left = `${Math.round(rect.x)}px`;
        hole.style.top = `${Math.round(rect.y)}px`;
        hole.style.width = `${Math.round(rect.w)}px`;
        hole.style.height = `${Math.round(rect.h)}px`;
        hole.style.borderRadius = rect.round ? '9999px' : '14px';

        // Smart callout placement: above target if target is in lower half, below if in upper half!
        const vw = window.innerWidth, vh = window.innerHeight;
        const cw = Math.min(310, vw - 24);
        const cx = clamp(rect.x + rect.w / 2 - cw / 2, 12, Math.max(12, vw - cw - 12));
        const aboveY = rect.y - 118;
        const belowY = rect.y + rect.h + 14;
        const cy = aboveY >= 14 ? aboveY : Math.min(vh - 120, belowY);
        box.style.transform = 'none';
        box.style.left = `${Math.round(cx)}px`;
        box.style.top = `${Math.round(cy)}px`;
    }
}

function drawTutorialBeacon() {
    const tut = getTutorialStep();
    if (!tut || !tut.target) return;
    const { x, y, label } = tut.target, t = performance.now() * 0.005, pulse = 0.5 + 0.5 * Math.sin(t * 1.4), bounce = Math.sin(t * 2.2) * 7;
    ctx.save();
    ctx.strokeStyle = `rgba(52, 211, 153, ${0.45 + pulse * 0.5})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 24 + pulse * 14, 0, Math.PI * 2); ctx.stroke();
    const ay = y - 48 + bounce;
    ctx.fillStyle = '#fbbf24'; ctx.strokeStyle = '#090d0b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, ay + 14); ctx.lineTo(x - 11, ay); ctx.lineTo(x - 4, ay); ctx.lineTo(x - 4, ay - 12); ctx.lineTo(x + 4, ay - 12); ctx.lineTo(x + 4, ay); ctx.lineTo(x + 11, ay); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    const tw = ctx.measureText(label).width + 16;
    drawRoundRect(ctx, x - tw / 2, ay - 34, tw, 19, 6); ctx.fillStyle = 'rgba(9, 13, 11, 0.9)'; ctx.fill(); ctx.strokeStyle = '#34d399'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#6ee7b7'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, x, ay - 24); ctx.restore();
}

function renderMinimap() {
    const mw = miniCanvas.width, mh = miniCanvas.height, sx = mw / WORLD_W, sy = mh / WORLD_H;
    miniCtx.clearRect(0, 0, mw, mh);
    miniCtx.drawImage(terrainCanvas, 0, 0, mw, mh);
    miniCtx.fillStyle = state.fogEnabled ? 'rgba(0, 0, 0, 0.55)' : 'rgba(0, 0, 0, 0.24)';
    miniCtx.fillRect(0, 0, mw, mh);

    miniCtx.strokeStyle = 'rgba(226, 232, 240, 0.55)'; miniCtx.lineWidth = 1;
    for (const w of state.walls) { if (w.type === 'hq' || w.type === 'container') continue; miniCtx.beginPath(); miniCtx.moveTo(w.x1 * sx, w.y1 * sy); miniCtx.lineTo(w.x2 * sx, w.y2 * sy); miniCtx.stroke(); }
    for (const uav of state.uavs) {
        miniCtx.strokeStyle = 'rgba(34, 211, 238, 0.9)'; miniCtx.lineWidth = 1.2;
        miniCtx.beginPath(); miniCtx.arc(uav.cx * sx, uav.cy * sy, uav.radius * sx, 0, Math.PI * 2); miniCtx.stroke();
    }
    const ex = state.mission.extraction;
    miniCtx.fillStyle = '#34d399'; miniCtx.fillRect(ex.x * sx - 3, ex.y * sy - 3, 6, 6);
    for (const h of state.hostages) { if (!h.extracted && isPointRevealed(h.x, h.y)) { miniCtx.fillStyle = '#facc15'; miniCtx.beginPath(); miniCtx.arc(h.x * sx, h.y * sy, 3, 0, Math.PI * 2); miniCtx.fill(); } }
    for (const it of state.intels) { if (!it.hacked && isPointRevealed(it.x, it.y)) { miniCtx.fillStyle = '#38bdf8'; miniCtx.fillRect(it.x * sx - 2.5, it.y * sy - 2.5, 5, 5); } }
    for (const e of state.enemies) {
        if (!e.alive || !isPointRevealed(e.x, e.y, e.intelTimer)) continue;
        miniCtx.fillStyle = e.isBoss ? '#f97316' : (e.role === 'officer' ? '#fde047' : '#ef4444');
        miniCtx.beginPath(); miniCtx.arc(e.x * sx, e.y * sy, e.isBoss ? 3.5 : 2, 0, Math.PI * 2); miniCtx.fill();
    }
    for (const u of state.squad) {
        if (!u.alive) continue;
        miniCtx.fillStyle = u.id === state.selectedId ? '#fbbf24' : '#38bdf8';
        miniCtx.beginPath(); miniCtx.arc(u.x * sx, u.y * sy, 3, 0, Math.PI * 2); miniCtx.fill();
    }
    const tl = screenToWorld(0, 0), br = screenToWorld(window.innerWidth, window.innerHeight);
    miniCtx.strokeStyle = 'rgba(251,191,36,0.75)'; miniCtx.lineWidth = 1;
    miniCtx.strokeRect(tl.x * sx, tl.y * sy, (br.x - tl.x) * sx, (br.y - tl.y) * sy);
}

