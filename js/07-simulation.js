// =========================================================================
// 07-simulation.js — Vòng lặp update(dt), AI địch, di chuyển & đội hình WASD, đạn, khói bụi, lửa cháy & mục tiêu
// =========================================================================
'use strict';

function update(dt) {
    if (!state || state.gameOver) return;
    if (state.shakeTimer > 0) state.shakeTimer = Math.max(0, state.shakeTimer - dt);
    updateWeather(dt);
    if (state.paused) return;

    const simDt = dt * state.speed;
    state.time += simDt;

    updateSupports(simDt);
    updateC4s(simDt);
    updateGrenades(simDt);
    updateLawRockets(simDt);
    updateDecoys(simDt);
    updateDustClouds(simDt);
    updateTrainingVehicles(simDt);
    updateSquad(simDt);
    updateLasers(simDt);
    updateHostages(simDt);
    updateIntels(simDt);
    updateCameras(simDt);
    if (state.isDefense) updateDefense(simDt);
    updateSharks(simDt);
    updateEnemies(simDt);
    updateBullets(simDt);
    updateEffects(simDt);
    checkMissionCompletion();
}

function updateSupports(dt) {
    if (state.enemyReconCd > 0) state.enemyReconCd = Math.max(0, state.enemyReconCd - dt);
    // 0. Hostile Enemy Counter-Recon UAVs (hunt down long-range free-fire shooters!)
    for (let i = (state.enemyUavs || []).length - 1; i >= 0; i--) {
        const eu = state.enemyUavs[i];
        if (eu.spottedCooldown > 0) eu.spottedCooldown = Math.max(0, eu.spottedCooldown - dt);
        if (eu.deployDelay > 0) {
            eu.deployDelay = Math.max(0, eu.deployDelay - dt);
            continue;
        }
        if (eu.arriving) {
            const ang = Math.atan2(eu.cy - eu.y, eu.cx - eu.x);
            eu.orbitAngle = ang;
            const step = 135 * dt;
            if (dist(eu.x, eu.y, eu.cx, eu.cy) <= 105 + step) {
                eu.arriving = false;
                eu.orbitAngle = Math.atan2(eu.y - eu.cy, eu.x - eu.cx);
            } else {
                eu.x += Math.cos(ang) * step;
                eu.y += Math.sin(ang) * step;
            }
        } else {
            eu.life -= dt;
            eu.orbitAngle += dt * 1.45;
            eu.x = eu.cx + Math.cos(eu.orbitAngle) * 105;
            eu.y = eu.cy + Math.sin(eu.orbitAngle) * 105;
            // Scan for any squad member who didn't relocate!
            if (eu.spottedCooldown <= 0) {
                const caught = state.squad.find(u => u.alive && dist(u.x, u.y, eu.cx, eu.cy) <= eu.radius);
                if (caught) {
                    eu.spottedCooldown = 3.5;
                    eu.cx = caught.x; eu.cy = caught.y;
                    let alerted = 0;
                    for (const e of state.enemies) {
                        if (e.alive && !e.moleDisguised && (!e.empTimer || e.empTimer <= 0) && dist(e.x, e.y, caught.x, caught.y) <= 1150) {
                            alertEnemyToPos(e, caught.x, caught.y, 95);
                            alerted++;
                        }
                    }
                    addFloatingText(caught.x, caught.y - 30, '🚨 UAV ĐỊCH ĐÃ KHÓA VỊ TRÍ!', '#ef4444');
                    if (alerted > 0) showToast(`🛸 UAV trinh sát địch đã phát hiện ${caught.name} — ${alerted} địch đang áp sát truy kích!`, 'red');
                }
            }
            if (eu.life <= 0) {
                state.enemyUavs.splice(i, 1);
            }
        }
    }

    // 1. UAV Recon drones
    for (let i = state.uavs.length - 1; i >= 0; i--) {
        const uav = state.uavs[i];
        uav.life -= dt;
        uav.orbitAngle += dt * 1.35;
        uav.x = uav.cx + Math.cos(uav.orbitAngle) * 115;
        uav.y = uav.cy + Math.sin(uav.orbitAngle) * 115;
        // Tag enemies inside UAV radius for 10s
        for (const e of state.enemies) {
            if (e.alive && dist(e.x, e.y, uav.cx, uav.cy) <= uav.radius) {
                e.intelTimer = Math.max(e.intelTimer, 10);
            }
        }
        // MQ-9 Reaper UCAV: Auto-locks & fires up to 4 precision AGM-114 Hellfire missiles!
        if (uav.isMq9 && (uav.hellfiresLeft || 0) > 0) {
            uav.fireCd = Math.max(0, (uav.fireCd || 0) - dt);
            if (uav.fireCd <= 0) {
                const candidates = [
                    ...(state.samSites || []).filter(s => s.alive && dist(s.x, s.y, uav.cx, uav.cy) <= uav.radius + 40).map(s => ({ obj: s, x: s.x, y: s.y, prio: 600 - dist(s.x, s.y, uav.cx, uav.cy) * 0.2, isSam: true })),
                    ...state.enemies.filter(e => e.alive && !e.moleDisguised && dist(e.x, e.y, uav.cx, uav.cy) <= uav.radius + 40).map(e => ({
                        obj: e, x: e.x, y: e.y,
                        prio: (e.role === 'landing_ship' ? 580 : ((e.role === 'apc' || e.role === 'amphib_zbd' || e.role === 'patrol_boat' || e.role === 'speed_boat') ? 480 : (e.role === 'turret' || e.role === 'robodog' ? 380 : (e.isBoss ? 350 : (e.role === 'officer' || e.role === 'sniper' ? 240 : 120))))) - dist(e.x, e.y, uav.cx, uav.cy) * 0.2,
                        isSam: false
                    }))
                ].sort((a, b) => b.prio - a.prio);
                if (candidates.length > 0) {
                    const pick = candidates[0];
                    uav.hellfiresLeft--;
                    uav.fireCd = 2.6;
                    sfx.shellWhistle();
                    state.casAtgms.push({
                        x: uav.x, y: uav.y, tx: pick.x, ty: pick.y,
                        target: pick.isSam ? null : pick.obj,
                        angle: Math.atan2(pick.y - uav.y, pick.x - uav.x),
                        speed: 740, isHellfire: true
                    });
                    addFloatingText(uav.x, uav.y - 22, `🎯 MQ-9 HELLFIRE (${uav.hellfiresLeft} CÒN)!`, '#2dd4bf');
                } else {
                    uav.fireCd = 0.6;
                }
            }
        }
        if (uav.life <= 0) {
            state.uavs.splice(i, 1);
            showToast(uav.isMq9 ? '🛸 MQ-9 Reaper đã hoàn tất tuần tra & rời khu vực.' : '🛸 UAV Trinh Sát đã hết nhiên liệu và rời khu vực.', 'amber');
        }
    }

    // 1.5 Friendly S-125-2TM Pechora Air-Defense Batteries (Auto-intercepts Enemy UAVs & engages heavy threats!)
    for (let i = (state.friendlySams || []).length - 1; i >= 0; i--) {
        const fs = state.friendlySams[i];
        if (!fs.alive) continue;
        fs.radarAngle = (fs.radarAngle || 0) + dt * 3.1;
        fs.fireCd = Math.max(0, (fs.fireCd || 0) - dt);
        if (fs.fireCd <= 0 && fs.ammo > 0) {
            // Priority 1: Intercept Hostile Enemy Counter-Recon UAVs within 1100m!
            const euIdx = (state.enemyUavs || []).findIndex(eu => dist(fs.x, fs.y, eu.x, eu.y) <= 1100);
            if (euIdx >= 0) {
                const eu = state.enemyUavs[euIdx];
                fs.ammo--;
                fs.fireCd = 1.6;
                sfx.shellWhistle();
                state.samMissiles.push({
                    x: fs.x, y: fs.y, tx: eu.x, ty: eu.y,
                    friendly: true, angle: Math.atan2(eu.y - fs.y, eu.x - fs.x),
                    speed: 980, life: 1.4
                });
                triggerHeavyBlast(eu.x, eu.y, 70, 0, 0, false, false);
                state.enemyUavs.splice(euIdx, 1);
                addFloatingText(fs.x, fs.y - 28, '🚀 S-125 BẮN HẠ UAV ĐỊCH!', '#34d399');
                showToast('🚀 Tổ hợp phòng không S-125-2TM đã phóng V-601P bắn hạ UAV trinh sát địch!', 'emerald');
                continue;
            }
            // Priority 2: Secondary surface-to-surface radar-guided strike on Enemy Armor / SAMs / Turrets within 580m
            const gTargets = [
                ...(state.samSites || []).filter(s => s.alive && dist(fs.x, fs.y, s.x, s.y) <= 580 && isPointRevealed(s.x, s.y)).map(s => ({ obj: s, x: s.x, y: s.y, prio: 500, isSam: true })),
                ...state.enemies.filter(e => e.alive && !e.moleDisguised && (e.role === 'apc' || e.role === 'amphib_zbd' || e.role === 'landing_ship' || e.role === 'patrol_boat' || e.role === 'turret') && dist(fs.x, fs.y, e.x, e.y) <= 580 && isPointRevealed(e.x, e.y, e.intelTimer)).map(e => ({ obj: e, x: e.x, y: e.y, prio: 420 - dist(fs.x, fs.y, e.x, e.y) * 0.2, isSam: false }))
            ].sort((a, b) => b.prio - a.prio);
            if (gTargets.length > 0) {
                const gt = gTargets[0];
                fs.ammo--;
                fs.fireCd = 2.8;
                sfx.shellWhistle();
                state.casAtgms.push({
                    x: fs.x, y: fs.y, tx: gt.x, ty: gt.y,
                    target: gt.isSam ? null : gt.obj,
                    angle: Math.atan2(gt.y - fs.y, gt.x - fs.x),
                    speed: 820, isS125: true
                });
                addFloatingText(fs.x, fs.y - 26, `🚀 S-125 PHÓNG V-601P (${fs.ammo}/4)!`, '#34d399');
            }
        }
    }

    // 2. Artillery & Rocket MLRS Barrages (155mm, BM-21 Grad, TOS-1A Thermobaric, M142 HIMARS GMLRS)
    for (let i = state.artilleries.length - 1; i >= 0; i--) {
        const art = state.artilleries[i];
        art.delay -= dt;
        if (art.delay <= 0) {
            art.shellTimer -= dt;
            if (art.shellTimer <= 0 && art.shellsLeft > 0) {
                art.shellsLeft--;
                art.shellTimer = art.interval || 0.36;
                let sx, sy;
                if (art.isGuided) {
                    // HIMARS GMLRS: GPS-guided lock onto highest-priority SAM, T-90, APC, or Turret within tight radius!
                    const prio = [
                        ...(state.samSites || []).filter(s => s.alive && dist(s.x, s.y, art.x, art.y) <= art.radius + 80),
                        ...state.enemies.filter(e => e.alive && !e.moleDisguised && dist(e.x, e.y, art.x, art.y) <= art.radius + 80)
                            .sort((a, b) => ((b.role === 't90' ? 600 : (b.role === 'apc' ? 400 : (b.role === 'turret' ? 320 : 100))) - (a.role === 't90' ? 600 : (a.role === 'apc' ? 400 : (a.role === 'turret' ? 320 : 100)))))
                    ];
                    if (prio.length > 0) {
                        const pick = prio[art.shellsLeft % Math.min(prio.length, 3)];
                        sx = pick.x + (Math.random() - 0.5) * 18;
                        sy = pick.y + (Math.random() - 0.5) * 18;
                    } else {
                        const ang = Math.random() * Math.PI * 2;
                        const rad = Math.random() * Math.max(20, art.radius - 16);
                        sx = art.x + Math.cos(ang) * rad; sy = art.y + Math.sin(ang) * rad;
                    }
                } else {
                    // High-dispersion MLRS (BM-21 Grad / TOS-1A) or 155mm scatter across radius!
                    const ang = Math.random() * Math.PI * 2;
                    const rad = Math.sqrt(Math.random()) * Math.max(30, art.radius - 20);
                    sx = art.x + Math.cos(ang) * rad; sy = art.y + Math.sin(ang) * rad;
                }
                triggerHeavyBlast(sx, sy, art.blastR || 118, art.dmg || 240, art.isThermo ? 680 : 520, true, true);
                if (art.isThermo) {
                    state.effects.push({ type: 'noise', x: sx, y: sy, r: 14, maxR: 145, life: 0.52, maxLife: 0.52, color: 'rgba(249,115,22,0.78)' });
                    state.effects.push({ type: 'explosion', x: sx, y: sy, r: 18, maxR: 155, life: 0.78, maxLife: 0.78, isThermo: true });
                    spawnIncendiaryFire(sx, sy, 86, 11.5, true);
                }
                if (art.isGuided || art.isThermo) {
                    for (const en of state.enemies) {
                        if (en.alive && en.role === 't90' && dist(sx, sy, en.x, en.y) <= (art.blastR || 118) + 20) {
                            damageEnemy(en, art.isGuided ? 520 : 340, null, false, true, false);
                        }
                    }
                }
            }
            if (art.shellsLeft <= 0) state.artilleries.splice(i, 1);
        }
    }

    // 2.5 Rotate Enemy SAM Radars & Update SAM Interceptor Missiles + Su-30MK2 ATGMs
    for (const s of (state.samSites || [])) {
        if (s.alive) s.radarAngle = (s.radarAngle || 0) + dt * 2.4;
    }
    for (let i = (state.samMissiles || []).length - 1; i >= 0; i--) {
        const sm = state.samMissiles[i];
        sm.life -= dt;
        const tx = sm.casRef ? sm.casRef.jetX : sm.tx;
        const ty = sm.casRef ? sm.casRef.jetY : sm.ty;
        const ang = Math.atan2(ty - sm.y, tx - sm.x);
        sm.angle = ang;
        const step = sm.speed * dt;
        if (dist(sm.x, sm.y, tx, ty) <= step + 18 || sm.life <= 0) {
            state.effects.push({ type: 'explosion', x: sm.x, y: sm.y, r: 8, maxR: 48, life: 0.4, maxLife: 0.4 });
            state.samMissiles.splice(i, 1);
        } else {
            sm.x += Math.cos(ang) * step;
            sm.y += Math.sin(ang) * step;
        }
    }
    for (let i = (state.casAtgms || []).length - 1; i >= 0; i--) {
        const msl = state.casAtgms[i];
        const tx = (msl.target && msl.target.alive) ? msl.target.x : msl.tx;
        const ty = (msl.target && msl.target.alive) ? msl.target.y : msl.ty;
        const ang = Math.atan2(ty - msl.y, tx - msl.x);
        msl.angle = ang;
        const step = msl.speed * dt;
        if (dist(msl.x, msl.y, tx, ty) <= step + 14) {
            // Surgical small-radius splash (r=62) + devastating +420 anti-armor HEAT punch!
            triggerHeavyBlast(tx, ty, 62, 180, 420, true, true);
            for (const e of state.enemies) {
                if (e.alive && !e.moleDisguised && (e.role === 't90' || e.role === 'apc' || e.role === 'amphib_zbd' || e.role === 'patrol_boat' || e.role === 'landing_ship' || e.role === 'speed_boat' || e.role === 'heavy' || e.isBoss) && dist(tx, ty, e.x, e.y) <= 95) {
                    damageEnemy(e, e.role === 't90' ? (msl.isKh101 ? 980 : 620) : ((e.role === 'apc' || e.role === 'amphib_zbd' || e.role === 'patrol_boat' || e.role === 'landing_ship' || e.role === 'speed_boat') ? 460 : 220), null, false, true, !!msl.isKh101);
                }
            }
            damageSamSitesInRadius(tx, ty, 78, 220);
            addFloatingText(tx, ty - 26, msl.isHellfire ? '🎯 AGM-114 HELLFIRE!' : (msl.isS125 ? '🚀 S-125 V-601P!' : (msl.isKh101 ? '🦢 KH-101 HÀNH TRÌNH!' : (msl.isKh59 ? '⚡ KH-59M XUYÊN BOONG-KE!' : '🚀 KH-29T XUYÊN GIÁP!'))), msl.isHellfire ? '#2dd4bf' : (msl.isS125 ? '#34d399' : '#fbbf24'));
            state.casAtgms.splice(i, 1);
        } else {
            msl.x += Math.cos(ang) * step;
            msl.y += Math.sin(ang) * step;
        }
    }

    // 3. CAS Strikes (Su-30MK2 Precision Bomb / ATGM & Su-22M3 Carpet Bombing) + 50% SAM Intercept Check!
    for (let i = state.casStrikes.length - 1; i >= 0; i--) {
        const cas = state.casStrikes[i];
        cas.delay -= dt;
        if (cas.delay <= 0) {
            if (!cas.started) {
                cas.started = true;
                sfx.jetPass();
                const activeSams = (state.samSites || []).filter(s => s.alive && !s.isTrainingSam);
                const s125Bonus = (state.friendlySams || []).some(fs => fs.alive) ? 0.15 : 0;
                const iChance = Math.max(0.02, (cas.interceptChance != null ? cas.interceptChance : 0.5) - s125Bonus);
                if (activeSams.length > 0 && Math.random() < iChance) {
                    cas.intercepted = true;
                    // Nearest active SAM fires an interceptor missile!
                    const shooter = activeSams.slice().sort((a, b) => dist(a.x, a.y, cas.cx, cas.cy) - dist(b.x, b.y, cas.cx, cas.cy))[0];
                    state.samMissiles.push({
                        x: shooter.x, y: shooter.y, tx: cas.cx, ty: cas.cy,
                        casRef: cas, angle: Math.atan2(cas.cy - shooter.y, cas.cx - shooter.x),
                        speed: 780, life: 1.35
                    });
                    sfx.alarm();
                    addFloatingText(shooter.x, shooter.y - 26, '🚀 SAM KHAI HỎA!', '#ef4444');
                    addFloatingText(cas.cx, cas.cy - 28, `🚨 ${cas.aircraft} BỊ SAM ĐÁNH CHẶN!`, '#ef4444');
                    showToast(`🚨 PHÒNG KHÔNG SAM ĐÁNH CHẶN! Không kích ${cas.aircraft} THẤT BẠI (${Math.round(iChance * 100)}% rủi ro khi chưa phá SAM)!`, 'red');
                } else if (activeSams.length > 0) {
                    showToast(`✈️ ${cas.aircraft} cơ động né tên lửa SAM thành công — đang cắt bom/phóng đạn!`, 'amber');
                }
            }
            const runDur = cas.loadout === 'b52_carpet' ? 1.65 : (cas.loadout === 'tu160_swan' ? 1.28 : (cas.loadout === 'b2_spirit' ? 1.45 : (cas.loadout === 'su34_supercas' ? 1.18 : (cas.loadout === 'su22_carpet' ? 1.15 : (cas.loadout === 'f22_intercept' ? 0.72 : 0.85)))));
            cas.progress += dt / runDur;
            const curX = lerp(cas.x1, cas.x2, clamp(cas.progress, 0, 1));
            const curY = lerp(cas.y1, cas.y2, clamp(cas.progress, 0, 1)) - (cas.intercepted ? Math.max(0, cas.progress - 0.25) * 140 : 0);
            cas.jetX = curX; cas.jetY = curY;

            if (cas.intercepted) {
                // Pop bright decoy flares while aborting run
                cas.burstCd -= dt;
                if (cas.burstCd <= 0 && cas.progress <= 1.0) {
                    cas.burstCd = 0.14;
                    state.effects.push({ type: 'noise', x: curX, y: curY, r: 4, maxR: 22, life: 0.35, maxLife: 0.35, color: 'rgba(253,224,71,0.85)' });
                }
            } else if (cas.loadout === 'su30_bomb') {
                // Su-30MK2 Precision Guided KAB-500 Bomb right on designated (cx, cy)
                if (!cas.payloadReleased && cas.progress >= 0.48) {
                    cas.payloadReleased = true;
                    triggerHeavyBlast(cas.cx, cas.cy, 165, 380, 650, true, true);
                    addFloatingText(cas.cx, cas.cy - 28, '💣 SU-30MK2: BOM KAB-500!', '#fb923c');
                }
            } else if (cas.loadout === 'mq9_reaper') {
                // MQ-9 Reaper UCAV enters loiter orbit: clears Fog of War (440m) for 16s & fires 4 AGM-114 Hellfires!
                if (!cas.payloadReleased && cas.progress >= 0.35) {
                    cas.payloadReleased = true;
                    sfx.uavPing();
                    state.uavs.push({
                        cx: cas.cx, cy: cas.cy, x: cas.cx + 125, y: cas.cy,
                        orbitAngle: 0, radius: 440, life: 16, maxLife: 16,
                        isMq9: true, hellfiresLeft: 4, fireCd: 0.9
                    });
                    addFloatingText(cas.cx, cas.cy - 28, '🛸 MQ-9 REAPER VÀO QUỸ ĐẠO (4× HELLFIRE)!', '#2dd4bf');
                    showToast('🛸 MQ-9 Reaper đã vào vùng tác chiến! Đang quét sương mù 440m & tự khóa 4 tên lửa Hellfire!', 'cyan');
                }
            } else if (cas.loadout === 'su34_supercas') {
                // Su-34 Fullback SUPER CAS: Phase A fires 2x Kh-59M/Kh-31P precision missiles at SAMs/Armor, Phase B drops 6x heavy FAB-500 UMPK glide bombs!
                if (!cas.payloadReleased && cas.progress >= 0.16) {
                    cas.payloadReleased = true;
                    const prioTargets = [
                        ...(state.samSites || []).filter(s => s.alive && dist(s.x, s.y, cas.cx, cas.cy) <= 480),
                        ...state.enemies.filter(e => e.alive && !e.moleDisguised && dist(e.x, e.y, cas.cx, cas.cy) <= 480)
                            .sort((a, b) => {
                                const sc = (x) => (x.role === 'landing_ship' ? 600 : ((x.role === 'apc' || x.role === 'amphib_zbd' || x.role === 'patrol_boat') ? 440 : (x.role === 'turret' ? 360 : (x.isBoss ? 320 : 100)))) - dist(x.x, x.y, cas.cx, cas.cy) * 0.2;
                                return sc(b) - sc(a);
                            })
                    ];
                    for (let k = 0; k < 2; k++) {
                        const tgt = prioTargets[k] || prioTargets[0] || null;
                        const tx = tgt ? tgt.x : cas.cx + (k === 0 ? -70 : 70);
                        const ty = tgt ? tgt.y : cas.cy + (k === 0 ? -25 : 25);
                        state.casAtgms.push({
                            x: curX + (k === 0 ? -14 : 14), y: curY + (k === 0 ? -10 : 10),
                            tx, ty, target: (tgt && tgt.role) ? tgt : null,
                            angle: Math.atan2(ty - curY, tx - curX),
                            speed: 760, isKh59: true
                        });
                    }
                    addFloatingText(curX, curY - 28, '⚡ SU-34 FULLBACK: 2× KH-59M + 6× FAB-500!', '#38bdf8');
                }
                cas.burstCd -= dt;
                if (cas.burstCd <= 0 && cas.bombsDropped < 6 && cas.progress >= 0.12 && cas.progress <= 0.96) {
                    cas.burstCd = 0.095;
                    cas.bombsDropped++;
                    const perpAng = Math.atan2(cas.y2 - cas.y1, cas.x2 - cas.x1) + Math.PI / 2;
                    const lateral = (cas.bombsDropped % 2 === 0 ? -1 : 1) * (24 + Math.random() * 38);
                    const bx = curX + Math.cos(perpAng) * lateral;
                    const by = curY + Math.sin(perpAng) * lateral;
                    triggerHeavyBlast(bx, by, 145, 340, 740, true, true);
                    damageSamSitesInRadius(bx, by, 155, 420);
                }
            } else if (cas.loadout === 'f35_jdam') {
                // F-35 Lightning II Stealth: 3 Precision Guided GBU-39/JDAM bombs + direct SAM suppression!
                if (!cas.payloadReleased && cas.progress >= 0.44) {
                    cas.payloadReleased = true;
                    [[0, 0], [-65, -42], [68, 40]].forEach(([ox, oy]) => {
                        triggerHeavyBlast(cas.cx + ox, cas.cy + oy, 155, 420, 720, true, true);
                    });
                    damageSamSitesInRadius(cas.cx, cas.cy, 220, 600);
                    addFloatingText(cas.cx, cas.cy - 30, '✈️ F-35 TÀNG HÌNH: 3× BOM JDAM!', '#38bdf8');
                }
            } else if (cas.loadout === 'f22_intercept') {
                // F-22 Raptor Air Superiority: Sweeps 650m destroying up to 3 J-20/Su-30 jets, Hostile UAVs & SAM sites + 2 air-to-ground precision missiles!
                if (!cas.payloadReleased && cas.progress >= 0.34) {
                    cas.payloadReleased = true;
                    let jetsKilled = 0, uavsKilled = 0, samsKilled = 0;
                    // Destroy hostile Enemy Recon UAVs immediately!
                    for (let ui = (state.enemyUavs || []).length - 1; ui >= 0; ui--) {
                        const eu = state.enemyUavs[ui];
                        if (dist(eu.x, eu.y, cas.cx, cas.cy) <= 750) {
                            triggerHeavyBlast(eu.x, eu.y, 60, 0, 0, false, false);
                            state.enemyUavs.splice(ui, 1);
                            uavsKilled++;
                        }
                    }
                    // Destroy up to 3 J-20 / parked enemy fighters within 650m!
                    const jets = (state.c4Targets || []).filter(t => !t.destroyed && t.isJ20 && dist(t.x, t.y, cas.cx, cas.cy) <= 650)
                        .sort((a, b) => dist(a.x, a.y, cas.cx, cas.cy) - dist(b.x, b.y, cas.cx, cas.cy)).slice(0, 3);
                    jets.forEach(jt => {
                        jt.destroyed = true;
                        triggerHeavyBlast(jt.x, jt.y, 115, 220, 420, true, true);
                        addFloatingText(jt.x, jt.y - 28, '🦅 F-22 HẠ TIÊM KÍCH ĐỊCH!', '#818cf8');
                        jetsKilled++;
                    });
                    // Destroy up to 2 SAM sites within 520m!
                    const sams = (state.samSites || []).filter(s => s.alive && dist(s.x, s.y, cas.cx, cas.cy) <= 520).slice(0, 2);
                    sams.forEach(sm => {
                        damageSamSitesInRadius(sm.x, sm.y, 45, 999);
                        triggerHeavyBlast(sm.x, sm.y, 95, 180, 360, true, true);
                        samsKilled++;
                    });
                    // Also fire 2 precision homing missiles at nearest high-value armor/boats
                    const armors = state.enemies.filter(e => e.alive && !e.moleDisguised && dist(e.x, e.y, cas.cx, cas.cy) <= 460)
                        .sort((a, b) => ((b.role === 'landing_ship' ? 500 : (b.role === 'apc' || b.role === 'amphib_zbd' ? 300 : 80)) - (a.role === 'landing_ship' ? 500 : (a.role === 'apc' || a.role === 'amphib_zbd' ? 300 : 80)))).slice(0, 2);
                    armors.forEach((tgt, k) => {
                        state.casAtgms.push({ x: curX + (k ? 12 : -12), y: curY, tx: tgt.x, ty: tgt.y, target: tgt, angle: Math.atan2(tgt.y - curY, tgt.x - curX), speed: 740 });
                    });
                    addFloatingText(cas.cx, cas.cy - 30, '🦅 F-22 RAPTOR ĐÁNH CHẶN TOÀN DIỆN!', '#a5b4fc');
                    showToast(`🦅 F-22 Raptor quét không phận: hạ ${jetsKilled} tiêm kích J-20, ${uavsKilled} UAV địch & ${samsKilled} dàn SAM!`, 'cyan');
                    updateHUD();
                }
            } else if (cas.loadout === 'b52_carpet') {
                // B-52 Stratofortress Strategic Carpet Bombing: 20 heavy Mk-82/M117 iron bombs across 1200m corridor!
                cas.burstCd -= dt;
                while (cas.burstCd <= 0 && cas.bombsDropped < 20 && cas.progress >= 0.04 && cas.progress <= 0.98) {
                    cas.burstCd += 0.065;
                    cas.bombsDropped++;
                    const perpAng = Math.atan2(cas.y2 - cas.y1, cas.x2 - cas.x1) + Math.PI / 2;
                    const lateral = (cas.bombsDropped % 2 === 0 ? -1 : 1) * (22 + Math.random() * 68);
                    const bx = curX + Math.cos(perpAng) * lateral;
                    const by = curY + Math.sin(perpAng) * lateral;
                    triggerHeavyBlast(bx, by, 122, 295, 760, true, true);
                    damageSamSitesInRadius(bx, by, 130, 440);
                }
            } else if (cas.loadout === 'tu160_swan') {
                // Tu-160 Blackjack ("White Swan") Supersonic Strategic Bomber: Fires 4x Kh-101 Cruise Missiles (Tandem AP!) + 10x Heavy Thermobaric Bombs!
                if (!cas.payloadReleased && cas.progress >= 0.12) {
                    cas.payloadReleased = true;
                    const prioTargets = [
                        ...(state.samSites || []).filter(s => s.alive && dist(s.x, s.y, cas.cx, cas.cy) <= 680),
                        ...state.enemies.filter(e => e.alive && !e.moleDisguised && dist(e.x, e.y, cas.cx, cas.cy) <= 680)
                            .sort((a, b) => {
                                const sc = (x) => (x.role === 't90' ? 700 : (x.role === 'landing_ship' ? 620 : ((x.role === 'apc' || x.role === 'amphib_zbd') ? 450 : (x.role === 'turret' ? 350 : 100)))) - dist(x.x, x.y, cas.cx, cas.cy) * 0.15;
                                return sc(b) - sc(a);
                            })
                    ];
                    for (let k = 0; k < 4; k++) {
                        const tgt = prioTargets[k] || prioTargets[0] || null;
                        const tx = tgt ? tgt.x : cas.cx + (k - 1.5) * 90;
                        const ty = tgt ? tgt.y : cas.cy + (k % 2 ? 40 : -40);
                        state.casAtgms.push({
                            x: curX + (k - 1.5) * 10, y: curY + (k % 2 ? 8 : -8),
                            tx, ty, target: (tgt && tgt.role) ? tgt : null,
                            angle: Math.atan2(ty - curY, tx - curX),
                            speed: 840, isKh101: true
                        });
                    }
                    addFloatingText(curX, curY - 30, '🦢 TU-160 THIÊN NGA TRẮNG: 4× KH-101 + 10 BOM!', '#f8fafc');
                }
                cas.burstCd -= dt;
                if (cas.burstCd <= 0 && cas.bombsDropped < 10 && cas.progress >= 0.08 && cas.progress <= 0.96) {
                    cas.burstCd = 0.072;
                    cas.bombsDropped++;
                    const perpAng = Math.atan2(cas.y2 - cas.y1, cas.x2 - cas.x1) + Math.PI / 2;
                    const lateral = (cas.bombsDropped % 2 === 0 ? -1 : 1) * (28 + Math.random() * 52);
                    const bx = curX + Math.cos(perpAng) * lateral;
                    const by = curY + Math.sin(perpAng) * lateral;
                    triggerHeavyBlast(bx, by, 132, 320, 820, true, true);
                    damageSamSitesInRadius(bx, by, 150, 540);
                }
            } else if (cas.loadout === 'b2_spirit') {
                // B-2 Spirit Strategic Stealth Bomber: Drops 14 massive heavy bombs across a 960x220m corridor!
                cas.burstCd -= dt;
                if (cas.burstCd <= 0 && cas.bombsDropped < 14 && cas.progress >= 0.04 && cas.progress <= 0.98) {
                    cas.burstCd = 0.078;
                    cas.bombsDropped++;
                    const perpAng = Math.atan2(cas.y2 - cas.y1, cas.x2 - cas.x1) + Math.PI / 2;
                    const lateral = (cas.bombsDropped % 2 === 0 ? -1 : 1) * (32 + Math.random() * 56);
                    const jx = curX + Math.cos(perpAng) * lateral;
                    const jy = curY + Math.sin(perpAng) * lateral;
                    triggerHeavyBlast(jx, jy, 118, 290, 780, true, true);
                    damageSamSitesInRadius(jx, jy, 130, 520);
                }
            } else if (cas.loadout === 'su30_atgm') {
                // Su-30MK2 Fires 2 Homing Kh-29T Anti-Tank Missiles locking onto APCs / SAMs / Boss / Heavy!
                if (!cas.payloadReleased && cas.progress >= 0.28) {
                    cas.payloadReleased = true;
                    const prioTargets = [
                        ...state.enemies.filter(e => e.alive && !e.moleDisguised && dist(e.x, e.y, cas.cx, cas.cy) <= 380)
                            .sort((a, b) => {
                                const score = (x) => (x.role === 'landing_ship' ? 500 : ((x.role === 'apc' || x.role === 'amphib_zbd' || x.role === 'patrol_boat' || x.role === 'speed_boat') ? 320 : (x.isBoss ? 220 : (x.role === 'heavy' ? 140 : 50)))) - dist(x.x, x.y, cas.cx, cas.cy) * 0.2;
                                return score(b) - score(a);
                            }),
                        ...(state.samSites || []).filter(s => s.alive && dist(s.x, s.y, cas.cx, cas.cy) <= 380)
                    ];
                    for (let k = 0; k < 2; k++) {
                        const tgt = prioTargets[k] || prioTargets[0] || null;
                        const tx = tgt ? tgt.x : cas.cx + (k === 0 ? -36 : 36);
                        const ty = tgt ? tgt.y : cas.cy + (k === 0 ? -18 : 18);
                        state.casAtgms.push({
                            x: curX + (k === 0 ? -12 : 12), y: curY + (k === 0 ? -12 : 12),
                            tx, ty, target: tgt,
                            angle: Math.atan2(ty - curY, tx - curX),
                            speed: 620
                        });
                    }
                    addFloatingText(curX, curY - 24, '🚀 SU-30MK2 PHÓNG 2 TÊN LỬA AT!', '#38bdf8');
                }
            } else {
                // Su-22M3 Wide Carpet Bombing — drops 10 staggered FAB-250 bombs across the 720x150px strip!
                cas.burstCd -= dt;
                if (cas.burstCd <= 0 && cas.bombsDropped < 10 && cas.progress >= 0.05 && cas.progress <= 0.98) {
                    cas.burstCd = 0.072;
                    cas.bombsDropped++;
                    const perpAng = Math.atan2(cas.y2 - cas.y1, cas.x2 - cas.x1) + Math.PI / 2;
                    const lateral = (cas.bombsDropped % 2 === 0 ? -1 : 1) * (24 + Math.random() * 34);
                    const jx = curX + Math.cos(perpAng) * lateral;
                    const jy = curY + Math.sin(perpAng) * lateral;
                    triggerHeavyBlast(jx, jy, 88, 195, 580, true, true);
                }
            }
            if (cas.progress >= 1.25) state.casStrikes.splice(i, 1);
        }
    }
}

function damageSamSitesInRadius(x, y, r, dmg) {
    if (!state.samSites) return;
    for (const s of state.samSites) {
        if (!s.alive) continue;
        if (dist(x, y, s.x, s.y) <= r) {
            s.hp -= dmg;
            addFloatingText(s.x, s.y - 24, `📡 -${Math.round(dmg)}`, '#fb923c');
            if (s.hp <= 0) {
                s.alive = false; s.hp = 0;
                state.effects.push({ type: 'explosion', x: s.x, y: s.y, r: 10, maxR: 75, life: 0.5, maxLife: 0.5 });
                const rem = state.samSites.filter(k => k.alive).length;
                if (rem === 0) {
                    sfx.hackDone();
                    showToast(`💥 Đã phá hủy ${s.label}! Toàn bộ Phòng không SAM đã bị xóa sổ — CAS đạt 100% thành công!`, 'emerald');
                } else {
                    showToast(`💥 Đã phá hủy ${s.label}! Còn ${rem} trận địa SAM phòng không.`, 'amber');
                }
                updateHUD();
            }
        }
    }
}

function triggerHeavyBlast(x, y, radius, damage, noiseR, breaksWalls, breaksTargets = breaksWalls, canBreakEra = true) {
    sfx.explosion();
    state.shakeTimer = Math.max(state.shakeTimer, 0.45);
    state.shakeIntensity = Math.max(state.shakeIntensity, 12);
    state.effects.push({ type: 'explosion', x, y, r: 12, maxR: radius, life: 0.58, maxLife: 0.58 });
    state.effects.push({ type: 'noise', x, y, r: 16, maxR: noiseR, life: 0.85, maxLife: 0.85, color: 'rgba(239,68,68,0.6)' });

    // Exact partial barbed-wire breaching: blasts only blow away the section of fence inside the blast radius!
    let breachedFences = 0;
    const nextWalls = [];
    const cutR = radius + 8;
    for (const w of state.walls) {
        if (w.type === 'fence' && pointToSegDist(x, y, w.x1, w.y1, w.x2, w.y2) <= cutR) {
            const dx = w.x2 - w.x1, dy = w.y2 - w.y1;
            const lenSq = dx * dx + dy * dy;
            if (lenSq < 1) { breachedFences++; continue; }
            const fx0 = w.x1 - x, fy0 = w.y1 - y;
            const b = 2 * (fx0 * dx + fy0 * dy);
            const c = fx0 * fx0 + fy0 * fy0 - cutR * cutR;
            const disc = Math.max(0, b * b - 4 * lenSq * c);
            const sqrtD = Math.sqrt(disc);
            const t1 = Math.max(0, Math.min(1, (-b - sqrtD) / (2 * lenSq)));
            const t2 = Math.max(0, Math.min(1, (-b + sqrtD) / (2 * lenSq)));
            if (t2 > t1) {
                breachedFences++;
                const midT = (t1 + t2) * 0.5;
                state.effects.push({ type: 'spark', x: w.x1 + dx * midT, y: w.y1 + dy * midT, r: 4, maxR: 30, life: 0.42, maxLife: 0.42, color: '#fbbf24' });
                const segLen = Math.sqrt(lenSq);
                if (t1 * segLen >= 16) {
                    nextWalls.push({ ...w, id: `${w.id || 'fw'}_L${Math.floor(t1 * 100)}`, x2: w.x1 + dx * t1, y2: w.y1 + dy * t1 });
                }
                if ((1 - t2) * segLen >= 16) {
                    nextWalls.push({ ...w, id: `${w.id || 'fw'}_R${Math.floor(t2 * 100)}`, x1: w.x1 + dx * t2, y1: w.y1 + dy * t2 });
                }
                continue;
            }
        }
        if (breaksWalls && w.type === 'weak_wall') {
            const mx = (w.x1 + w.x2) / 2, my = (w.y1 + w.y2) / 2;
            if (dist(x, y, mx, my) <= radius + 12) continue;
        }
        nextWalls.push(w);
    }
    state.walls = nextWalls;

    // Blast Concussion / Ear-Ringing (Ù tai sóng xung kích) per squad member based on role, stamina/HP, armor & distance!
    const earRange = radius * 2.5 + 105;
    const selUnitNow = getSelectedUnit();
    for (const su of state.squad) {
        if (!su.alive || su.isVehicle) continue;
        const dEar = dist(x, y, su.x, su.y);
        if (dEar >= earRange) continue;
        const distFactor = Math.pow(Math.max(0, 1 - dEar / earRange), 1.25);
        // Role & physical blast-hardening factor
        let roleMult = 0.92;
        if (['demo', 'demo2', 'at', 'at2', 'mg'].includes(su.id)) roleMult = 0.60; // Công binh / Chống tăng / Đại liên lì đòn, quen thuốc nổ
        else if (['leader', 'assault2'].includes(su.id)) roleMult = 0.78;          // Chỉ huy / Đột kích thể lực cao
        else if (['sniper', 'sniper2', 'scout', 'comms'].includes(su.id)) roleMult = 1.15; // Tai nghe nhạy / Bắn tỉa / Liên lạc dễ bị ù tai
        else if (['medic', 'loader1', 'loader2'].includes(su.id)) roleMult = 1.05;
        // Stamina / Current HP fatigue factor (wounded soldiers suffer stronger ear-ringing)
        const hpRatio = clamp((su.hp || 100) / Math.max(1, su.maxHp || 100), 0.15, 1.0);
        const staminaMult = 1.0 + (1.0 - hpRatio) * 0.32;
        // Armored vehicle cabin dampens shockwave by 65%
        const vehMult = su.inVehicleId ? 0.35 : 1.0;
        const yieldMult = damage >= 260 ? 1.18 : (damage >= 160 ? 1.0 : 0.85);
        const intensity = clamp(distFactor * roleMult * staminaMult * vehMult * yieldMult, 0, 1);
        if (intensity >= 0.16) {
            const dur = 1.5 + intensity * 4.6;
            su.tinnitusTimer = Math.max(su.tinnitusTimer || 0, dur);
            su.tinnitusMaxDur = Math.max(su.tinnitusMaxDur || dur, dur);
            su.tinnitusIntensity = Math.max(su.tinnitusIntensity || 0, intensity);
            if (selUnitNow && selUnitNow.id === su.id) {
                sfx.tinnitus(intensity, dur);
                addFloatingText(su.x, su.y - 32, `👂 Ù TAI (${dur.toFixed(1)}s)!`, '#fde68a');
            }
        }
    }

    // Staggered domino chain-reaction detonation: blasts ignite nearby mines with a realistic ripple delay (0.12s - 0.28s)!
    if (state.mines && state.mines.length > 0) {
        for (const mn of state.mines) {
            if (mn.armed && !mn.detonated && mn.chainFuse === undefined) {
                const md = dist(x, y, mn.x, mn.y);
                if (md <= radius + 22) {
                    mn.chainFuse = 0.12 + (md / Math.max(1, radius + 22)) * 0.16;
                }
            }
        }
    }
    if (breachedFences > 0) {
        addFloatingText(x, y - 30, `✂️💥 PHÁ ${breachedFences} DÂY THÉP GAI MỞ ĐƯỜNG!`, '#34d399');
        showToast(`✂️💥 Vụ nổ đã xé toạc ${breachedFences} hàng rào dây thép gai — đã mở đường đột kích!`, 'emerald');
    }
    if (breaksTargets) {
        for (const t of state.c4Targets) {
            if (!t.destroyed && dist(x, y, t.x, t.y) <= radius + 12) {
                t.destroyed = true;
                showToast(`💥 Đã phá hủy ${t.label}!`, 'emerald');
            }
        }
    }
    for (const b of state.barrels) {
        if (!b.exploded && dist(x, y, b.x, b.y) <= radius) detonateBarrel(b);
    }
    for (const c of state.cameras) {
        if (c.active && dist(x, y, c.x, c.y) <= radius) destroyCamera(c);
    }
    damageSamSitesInRadius(x, y, radius + 24, damage + (breaksWalls ? 110 : 0));
    for (const e of state.enemies) {
        if (!e.alive) continue;
        const d = dist(x, y, e.x, e.y);
        if (d <= radius) {
            if (!canBreakEra && e.role === 't90' && (e.eraCharges || 0) > 0) {
                addFloatingText(e.x, e.y - 34, `🛡️ ERA T-90 CHẶN ĐỨNG! (Còn ${e.eraCharges} lớp)`, '#38bdf8');
                state.effects.push({ type: 'spark', x: e.x, y: e.y, r: 4, maxR: 22, life: 0.3, maxLife: 0.3, color: '#38bdf8' });
            } else {
                damageEnemy(e, damage, null, false, true);
            }
        }
        else if (d <= noiseR) alertEnemyToPos(e, x, y, 78);
    }
    for (const u of state.squad) {
        if (u.alive && dist(x, y, u.x, u.y) <= radius * 0.78) {
            u.hp = Math.max(1, u.hp - 55);
            addFloatingText(u.x, u.y - 18, '-55 (HỎA LỰC ĐỒNG MINH)', '#f87171');
        }
    }
    updateHUD();
}

function initWeather(weatherType) {
    weatherParticles = [];
    if (weatherType === 'snow') {
        for (let i = 0; i < 180; i++) weatherParticles.push({ x: Math.random() * WORLD_W, y: Math.random() * WORLD_H, vx: -20 - Math.random() * 26, vy: 42 + Math.random() * 52, r: 1.5 + Math.random() * 2.5, alpha: 0.35 + Math.random() * 0.5 });
    } else if (weatherType === 'rain') {
        for (let i = 0; i < 240; i++) weatherParticles.push({ x: Math.random() * WORLD_W, y: Math.random() * WORLD_H, vx: -95 - Math.random() * 40, vy: 420 + Math.random() * 180, len: 12 + Math.random() * 12, alpha: 0.22 + Math.random() * 0.3 });
    }
}

function updateWeather(dt) {
    for (const p of weatherParticles) {
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.y > WORLD_H) { p.y = -10; p.x = Math.random() * WORLD_W; }
        if (p.x < 0) p.x += WORLD_W;
    }
}

function emitNoise(x, y, radius, alertSus = 45, showRing = false) {
    if (showRing) state.effects.push({ type: 'noise', x, y, r: 8, maxR: radius, life: 0.55, maxLife: 0.55, color: 'rgba(251,191,36,0.45)' });
    for (const e of state.enemies) {
        if (e.alive && dist(x, y, e.x, e.y) <= radius) alertEnemyToPos(e, x, y, alertSus);
    }
}

function detonateBarrel(b) {
    if (b.exploded) return;
    b.exploded = true;
    triggerHeavyBlast(b.x, b.y, 120, 210, 390, false);
    addFloatingText(b.x, b.y - 20, '💥 BÙM!', '#fb923c');
}

function updateC4s(dt) {
    // Tick staggered domino chain-reaction landmine fuses
    if (state.mines && state.mines.length > 0) {
        const readyDetonate = [];
        state.mines = state.mines.filter(mn => {
            if (mn.chainFuse !== undefined) {
                mn.chainFuse -= dt;
                if (mn.chainFuse <= 0) {
                    mn.detonated = true;
                    readyDetonate.push(mn);
                    return false;
                }
            }
            return true;
        });
        for (const mn of readyDetonate) {
            addFloatingText(mn.x, mn.y - 22, '💥 NỔ DÂY CHUYỀN!', '#fb923c');
            triggerHeavyBlast(mn.x, mn.y, 118, 285, 620, true, true);
        }
    }
    // Real-Time Terrain-Aware Recon & Binoculars Tracking by alive Scouts (Lính Trinh Sát)
    for (const u of state.squad) {
        if (!u.isScout) continue;
        if (!u.alive || u.isSwimming || (u.waypoints && u.waypoints.length > 0)) {
            u.binocTarget = null;
        }
        if (!u.alive) continue;
        const sr = getSquadFogRadius(u);
        for (const e of state.enemies) {
            if (!e.alive) continue;
            const inBinoc = !!(u.binocTarget && dist(e.x, e.y, u.binocTarget.x, u.binocTarget.y) <= u.binocTarget.radius);
            if (inBinoc) {
                e.intelTimer = Math.max(e.intelTimer || 0, 0.35);
                continue;
            }
            const d = dist(u.x, u.y, e.x, e.y);
            if (d <= sr && (d <= 170 || u.onVantage || u.onRoof || hasLineOfSight(u.x, u.y, e.x, e.y, true, false))) {
                e.intelTimer = Math.max(e.intelTimer || 0, 0.35);
            }
        }
    }
    // Planted Anti-Tank / Anti-Personnel Landmines detonation check!
    if (state.mines && state.mines.length > 0) {
        for (let mi = state.mines.length - 1; mi >= 0; mi--) {
            const mn = state.mines[mi];
            if (!mn.armed) continue;
            const triggerEnemy = state.enemies.find(e => e.alive && !e.moleDisguised && dist(mn.x, mn.y, e.x, e.y) <= (e.role === 'apc' || e.role === 'amphib_zbd' ? 42 : 34));
            if (triggerEnemy) {
                mn.armed = false;
                state.mines.splice(mi, 1);
                addFloatingText(mn.x, mn.y - 26, '💥 MÌN CHỐNG TĂNG NỔ!', '#f97316');
                triggerHeavyBlast(mn.x, mn.y, 124, 290, 440, false, false);
                // Extra armor-piercing punch against ZBD-05 / APCs!
                for (const en of state.enemies) {
                    if (en.alive && (en.role === 'apc' || en.role === 'amphib_zbd') && dist(mn.x, mn.y, en.x, en.y) <= 78) {
                        damageEnemy(en, 240, null, false, true);
                    }
                }
            }
        }
    }
    for (let i = state.c4s.length - 1; i >= 0; i--) {
        const c4 = state.c4s[i];
        const prev = Math.ceil(c4.timer);
        c4.timer -= dt;
        if (Math.ceil(c4.timer) < prev && Math.ceil(c4.timer) > 0) sfx.c4Beep();
        if (c4.timer <= 0) {
            if (c4.kind === 'weak_wall') {
                state.walls = state.walls.filter(w => w.id !== c4.targetId);
                showToast('💥 Đã phá sập tường yếu!', 'amber');
            } else if (c4.kind === 'c4_target') {
                const tgt = state.c4Targets.find(t => t.id === c4.targetId);
                if (tgt) { tgt.destroyed = true; showToast(`💥 Đã phá hủy ${tgt.label}!`, 'emerald'); }
            }
            triggerHeavyBlast(c4.x, c4.y, 125, 280, 380, false);
            state.c4s.splice(i, 1);
        }
    }
}

function updateGrenades(dt) {
    for (let i = state.grenades.length - 1; i >= 0; i--) {
        const g = state.grenades[i];
        if (g.progress < 1) {
            g.progress = Math.min(1, g.progress + dt / (g.flightDur || 0.55));
            g.x = lerp(g.x1, g.x2, g.progress);
            g.y = lerp(g.y1, g.y2, g.progress);
        } else {
            g.fuse -= dt;
            if (g.fuse <= 0) {
            if (g.isEmp) {
                sfx.powerDown();
                const empR = 175;
                state.effects.push({ type: 'noise', x: g.x2, y: g.y2, r: 10, maxR: empR, life: 0.85, maxLife: 0.85, color: 'rgba(34, 211, 238, 0.92)' });
                let hitCnt = 0;
                for (const c of state.cameras) { if (c.active && dist(g.x2, g.y2, c.x, c.y) <= empR) { c.empTimer = Math.max(c.empTimer || 0, 12); hitCnt++; } }
                for (const l of state.lasers) { if (l.active && dist(g.x2, g.y2, (l.x1 + l.x2) / 2, (l.y1 + l.y2) / 2) <= empR) { l.empTimer = Math.max(l.empTimer || 0, 12); hitCnt++; } }
                for (const en of state.enemies) {
                    if (!en.alive || dist(g.x2, g.y2, en.x, en.y) > empR) continue;
                    if (en.role === 'turret' || en.role === 'robodog') {
                        en.empTimer = Math.max(en.empTimer || 0, 12); en.alertState = 'patrol'; en.suspicion = 0; hitCnt++;
                        addFloatingText(en.x, en.y - 26, en.role === 'turret' ? '🔫⚡ Ụ SÚNG TÊ LIỆT 12s!' : '🤖⚡ CHÓ ROBOT TÊ LIỆT 12s!', '#22d3ee');
                    } else if (en.role === 'officer') {
                        en.radioProgress = 0; en.jammedTimer = Math.max(en.jammedTimer || 0, 12); hitCnt++;
                        addFloatingText(en.x, en.y - 24, '📡 MẤT SÓNG 12s!', '#22d3ee');
                    }
                }
                addFloatingText(g.x2, g.y2 - 18, '⚡ LỰU ĐẠN EMP!', '#22d3ee');
                if (hitCnt > 0) showToast(`⚡ Lựu đạn EMP đã chế áp ${hitCnt} mục tiêu điện tử trong 12 giây!`, 'cyan');
            } else if (g.isUgl40) {
                triggerHeavyBlast(g.x2, g.y2, 108, 175, 220, true, true, false);
                addFloatingText(g.x2, g.y2 - 22, '💥 PHÓNG LỰU 40mm!', '#fb923c');
            } else {
                triggerHeavyBlast(g.x2, g.y2, 102, 195, 340, false, true, false);
            }
            state.grenades.splice(i, 1);
            }
        }
    }
}

function detonateLawRocket(r) {
    // 1) Process T-90S/T-90M tanks FIRST so ERA 2-shot rule vs Tandem 1-shot rule works cleanly!
    let hitT90 = false;
    for (const e of state.enemies) {
        if (!e.alive || e.moleDisguised || e.role !== 't90') continue;
        if (dist(r.x, r.y, e.x, e.y) <= 145) {
            hitT90 = true;
            const wasEra = !!e.eraActive;
            const atDmg = r.isTandem ? 980 : 880;
            damageEnemy(e, atDmg, r.shooter || null, false, true, !!r.isTandem);
            if (!e.alive) {
                state.kills++;
                triggerHeavyBlast(e.x, e.y, 115, 140, 420, false, false);
                showToast(r.isTandem && wasEra
                    ? `🎯 ĐẦU ĐẠN 2 TẦNG TANDEM: Tầng 1 phá ERA — Tầng 2 hạ gục ${e.t90Model || 'T-90'} chỉ trong 1 phát!`
                    : `🔥 Đã bắn cháy xe tăng ${e.t90Model || 'T-90'}!`, 'emerald');
            }
        }
    }
    // 2) Standard blast against infantry, walls, C4 targets & non-T90 vehicles
    triggerHeavyBlast(r.x, r.y, 118, hitT90 ? 110 : 250, 440, true, true);
    // Billowing post-blast anti-tank dust & charred smoke cloud (reduces visibility inside!)
    spawnTb1ArtilleryDust(
        r.x, r.y, r.angle || 0,
        r.isTandem ? 1.18 : 0.96,
        r.isTandem ? 138 : 116,
        r.isTandem ? 7.6 : 6.6,
        'atgm'
    );
    spawnIncendiaryFire(r.x, r.y, r.isTandem ? 54 : 38, r.isTandem ? 7.0 : 5.0, !!r.isTandem);
    for (const e of state.enemies) {
        if (!e.alive || e.moleDisguised) continue;
        if ((e.role === 'apc' || e.role === 'amphib_zbd' || e.role === 'patrol_boat' || e.role === 'landing_ship' || e.role === 'speed_boat') && dist(r.x, r.y, e.x, e.y) <= 145) {
            const bonus = r.isTandem ? 480 : 240;
            e.hp -= bonus;
            addFloatingText(e.x, e.y - 28, r.isTandem ? `🎯 TANDEM -${bonus}!` : '💥 XUYÊN GIÁP -240!', r.isTandem ? '#38bdf8' : '#f87171');
            if (e.hp <= 0) {
                e.alive = false; e.hp = 0; state.kills++;
                triggerHeavyBlast(e.x, e.y, 95, 110, 360, false, false);
                showToast(r.isTandem ? '🎯 Đã tiêu diệt Thiết giáp địch bằng đạn 2 tầng Tandem!' : '🔥 Đã tiêu diệt Xe Bọc Thép địch bằng súng chống tăng LAW!', 'emerald');
            }
        }
    }
    if (!hitT90) addFloatingText(r.x, r.y - 24, r.isTandem ? '🎯 BÙM! ĐẦU ĐẠN 2 TẦNG!' : '💥 BÙM! XUYÊN GIÁP!', r.isTandem ? '#38bdf8' : '#f87171');
    updateHUD();
}

function updateLawRockets(dt) {
    if (state.discardedTubes) {
        for (const t of state.discardedTubes) {
            if (t.smokeTimer > 0) t.smokeTimer = Math.max(0, t.smokeTimer - dt);
        }
    }
    if (!state.lawRockets) return;
    for (let i = state.lawRockets.length - 1; i >= 0; i--) {
        const r = state.lawRockets[i];
        const step = r.speed * dt;
        const ox = r.x, oy = r.y;
        const rem = dist(r.x, r.y, r.tx, r.ty);
        let hit = false;
        if (step >= rem) {
            r.x = r.tx; r.y = r.ty; hit = true;
        } else {
            r.x += Math.cos(r.angle) * step;
            r.y += Math.sin(r.angle) * step;
        }
        // Check wall collision (stops on solid/weak walls; breaches weak_wall on impact)
        for (const w of state.walls) {
            if (w.type === 'sandbag' || w.type === 'fence') continue;
            if (segIntersect(ox, oy, r.x, r.y, w.x1, w.y1, w.x2, w.y2)) {
                hit = true; break;
            }
        }
        // Check direct hit on enemy APC or enemy soldier
        if (!hit) {
            for (const e of state.enemies) {
                if (!e.alive || e.moleDisguised) continue;
                const hitR = e.role === 'landing_ship' ? 52 : ((e.role === 'apc' || e.role === 't90' || e.role === 'amphib_zbd' || e.role === 'patrol_boat' || e.role === 'speed_boat') ? 30 : 14);
                if (pointToSegDist(e.x, e.y, ox, oy, r.x, r.y) <= hitR) {
                    r.x = e.x; r.y = e.y; hit = true; break;
                }
            }
        }
        if (hit) {
            detonateLawRocket(r);
            state.lawRockets.splice(i, 1);
        }
    }
}

function updateDecoys(dt) {
    for (let i = state.decoys.length - 1; i >= 0; i--) {
        state.decoys[i].life -= dt;
        if (state.decoys[i].life <= 0) state.decoys.splice(i, 1);
    }
}

function spawnIncendiaryFire(x, y, radius = 58, duration = 9.0, isThermo = false) {
    if (!state) return;
    state.firePatches = state.firePatches || [];
    if (state.firePatches.length >= 28) state.firePatches.shift();
    const flames = [];
    const cnt = isThermo ? 9 : 6;
    for (let i = 0; i < cnt; i++) {
        const a = (i / cnt) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
        const d = (i === 0) ? 0 : radius * (0.22 + Math.random() * 0.58);
        flames.push({
            ox: Math.cos(a) * d,
            oy: Math.sin(a) * d,
            r: (isThermo ? 14 : 9) + Math.random() * (isThermo ? 14 : 9),
            phase: Math.random() * Math.PI * 2
        });
    }
    state.firePatches.push({
        x, y, r: radius, life: duration, maxLife: duration,
        isThermo: !!isThermo, phase: Math.random() * Math.PI * 2, flames
    });
}

function updateDustClouds(dt) {
    if (!state) return;
    state.firePatches = state.firePatches || [];
    for (let i = state.firePatches.length - 1; i >= 0; i--) {
        state.firePatches[i].life -= dt;
        if (state.firePatches[i].life <= 0) state.firePatches.splice(i, 1);
    }
    state.tb1DustClouds = state.tb1DustClouds || [];
    for (let i = state.tb1DustClouds.length - 1; i >= 0; i--) {
        const dc = state.tb1DustClouds[i];
        dc.life -= dt;
        if (dc.life <= 0) state.tb1DustClouds.splice(i, 1);
    }
    for (const u of (state.squad || [])) {
        let maxD = 0;
        if (u.alive && state.tb1DustClouds.length) {
            for (const dc of state.tb1DustClouds) {
                const d = dist(u.x, u.y, dc.x, dc.y);
                if (d <= dc.radius) {
                    const lifeFrac = clamp(dc.life / Math.min(2.2, dc.maxLife), 0, 1);
                    const edgeFrac = clamp(1 - (d / dc.radius) * 0.55, 0.25, 1);
                    const dens = lifeFrac * edgeFrac;
                    if (dens > maxD) maxD = dens;
                }
            }
        }
        u.dustDensity = maxD;
        u.inDustCloud = maxD > 0.16;
    }
    for (const n of (state.tb1GarrisonNpcs || [])) {
        let inD = false;
        if (state.tb1DustClouds.length) {
            for (const dc of state.tb1DustClouds) {
                if (dc.life > 0.6 && dist(n.x, n.y, dc.x, dc.y) <= dc.radius) { inD = true; break; }
            }
        }
        n.inDustCloud = inD;
    }
}

function updateLasers(dt) {
    for (const l of state.lasers) {
        if (l.empTimer > 0) { l.empTimer = Math.max(0, l.empTimer - dt); continue; }
        if (!l.active) continue;
        if (l.alertCd > 0) l.alertCd = Math.max(0, l.alertCd - dt);
        for (const u of state.squad) {
            if (u.alive && pointToSegDist(u.x, u.y, l.x1, l.y1, l.x2, l.y2) < 12 && l.alertCd <= 0) {
                l.alertCd = 4.5; if (state.mission && state.mission.isTrainingRange) continue; state.alarmsCount++; sfx.alarm();
                addFloatingText(u.x, u.y - 24, '⚡ CHẠM TIA LASER!', '#ef4444');
                showToast('🚨 Chạm cổng Laser an ninh! Địch quanh khu vực đang báo động!', 'red');
                emitNoise(u.x, u.y, 440, 100, true);
                updateHUD();
            }
        }
    }
}

function updateSquad(dt) {
    // Update fixed 12.7mm MG nests (decay muzzle flash, release dead/departed gunners, auto-mount nearby operators)
    for (const nest of (state.mgNests || [])) {
        if (nest.muzzleFlash > 0) nest.muzzleFlash = Math.max(0, nest.muzzleFlash - dt);
        if (nest.gunnerId) {
            const g = state.squad.find(x => x.id === nest.gunnerId);
            if (!g || !g.alive || g.isVehicle || dist(g.x, g.y, nest.x, nest.y) > 44) {
                if (g && g.mannedNestId === nest.id) g.mannedNestId = null;
                nest.gunnerId = null;
            }
        }
    }
    for (const u of state.squad) {
        if (!u.alive) continue;
        if (u.fireCd > 0) u.fireCd = Math.max(0, u.fireCd - dt);
        if (u.underArrest) { u.waypoints = []; u.freeFireTarget = null; continue; }
        if (u.inVehicleId) {
            const tv = (state.trainingVehicles || []).find(v => v.id === u.inVehicleId);
            if (tv) {
                if (controlMode === 'basic' && u.id === state.selectedId && mouseWorld && typeof mouseWorld.x === 'number') {
                    tv.turretAngle = Math.atan2(mouseWorld.y - tv.y, mouseWorld.x - tv.x);
                    if (wasdMouseFire && tv.cannonCd <= 0) {
                        fireVehicleWeaponAt(tv, mouseWorld.x, mouseWorld.y);
                        wasdCrosshairBloom = 1.0;
                    }
                }
                u.x = tv.x; u.y = tv.y; u.angle = tv.turretAngle; u.waypoints = [];
                continue;
            } else {
                u.inVehicleId = null;
            }
        }
        // Auto-plant planned mines when soldier reaches each scheduled spot!
        if (u.pendingMines && u.pendingMines.length > 0 && !u.isVehicle && !u.inVehicleId) {
            const isFreeM = !!(state.mission && state.mission.isTrainingRange);
            for (let pi = u.pendingMines.length - 1; pi >= 0; pi--) {
                const pm = u.pendingMines[pi];
                if (dist(u.x, u.y, pm.x, pm.y) <= 36) {
                    u.pendingMines.splice(pi, 1);
                    if (isFreeM || (u.mines && u.mines > 0)) {
                        if (!isFreeM) u.mines--;
                        state.mines.push({ id: `mine_${Date.now()}_${Math.random()}`, x: pm.x, y: pm.y, armed: true, ownerId: u.id });
                        sfx.click();
                        addFloatingText(pm.x, pm.y - 18, '✳️ ĐÃ CÀI MÌN!', '#34d399');
                        updateHUD();
                    }
                }
            }
        }
        if (state.mission && state.mission.isTrainingRange && !u.isVehicle) {
            u.hasUgl = true;
            u.grenades = 99;
            u.empGrenades = 99;
            u.uglAmmo = 99;
            u.lawAmmo = 99;
            u.mines = 99;
            if (typeof u.ammo === 'number') {
                u.ammo = u.maxAmmo || u.magSize || 90;
                if (u.weapons && u.weapons[u.activeWeaponIdx]) u.weapons[u.activeWeaponIdx].ammo = u.ammo;
            }
            if (u.reserveAmmo !== undefined) u.reserveAmmo = 999;
            if (u.skillCd > 1.5) u.skillCd = 1.5;
        }
        if (u.shotsFromSpot > 0) {
            u.shotDecayTimer -= dt;
            if (u.shotDecayTimer <= 0 || (u.lastShotPos && dist(u.x, u.y, u.lastShotPos.x, u.lastShotPos.y) > 70)) {
                u.shotsFromSpot = 0;
                u.lastShotPos = null;
            }
        }
        if (u.skillCd > 0) u.skillCd = Math.max(0, u.skillCd - dt);
        if (u.tinnitusTimer > 0) {
            u.tinnitusTimer = Math.max(0, u.tinnitusTimer - dt);
            u.tinnitusIntensity = u.tinnitusMaxDur ? clamp((u.tinnitusTimer / u.tinnitusMaxDur) * (u.tinnitusIntensity || 0.5), 0, 1) : 0;
            if (u.tinnitusTimer <= 0) u.tinnitusIntensity = 0;
        }
        if (u.tunnelCd > 0) u.tunnelCd = Math.max(0, u.tunnelCd - dt);

        if (!u.isVehicle && !canMoveTo(u.x, u.y, 11, true)) nudgeUnitOutOfWall(u);
        u.isSwimming = !u.isVehicle && isPointInDeepWater(u.x, u.y);
        u.behindSandbag = !u.isSwimming && isNearSandbag(u.x, u.y);
        u.inCover = !u.isSwimming && (isPointInCover(u.x, u.y) || (u.behindSandbag && u.stance === 'stealth'));
        u.onVantage = !u.isSwimming && isOnVantage(u.x, u.y);
        u.isClimbing = false;
        const onCliffNow = !u.isVehicle && !u.inVehicleId && !u.isSwimming && isBlockedByTb1MountainCliff(u.x, u.y);
        if (onCliffNow && !u.isCliffClimbing) {
            sfx.click();
            addFloatingText(u.x, u.y - 24, '🧗 THẢ DÂY LEO VÁCH NÚI!', '#fde047');
        }
        u.isCliffClimbing = onCliffNow;
        if (!u.isVehicle && !u.isSwimming) {
            for (const vp of state.vantagePoints) {
                const dv = dist(u.x, u.y, vp.x, vp.y);
                if (dv >= vp.r * 0.66 && dv <= vp.r + 24) {
                    u.isClimbing = true;
                    if (!vp.ropeDeployed) {
                        vp.ropeDeployed = true;
                        vp.ropeAngle = Math.atan2(u.y - vp.y, u.x - vp.x);
                        sfx.click();
                        addFloatingText(u.x, u.y - 22, '🪜 THẢ THANG DÂY!', '#fde047');
                    }
                    break;
                }
            }
            // Auto-collect ammo from nearby fallen enemy loot drops
            for (const drop of (state.lootDrops || [])) {
                if (!drop.pickedAmmo && dist(u.x, u.y, drop.x, drop.y) < 38) {
                    drop.pickedAmmo = true;
                    const gain = drop.ammo || 20;
                    u.ammo = Math.min((u.maxAmmo || 90) + 30, (u.ammo || 0) + gain);
                    if (u.weapons && u.weapons[u.activeWeaponIdx]) u.weapons[u.activeWeaponIdx].ammo = u.ammo;
                    sfx.click();
                    addFloatingText(u.x, u.y - 24, `+${gain} ĐẠN (${drop.short})`, '#fbbf24');
                    updateHUD();
                }
            }
        }

        if (u.turboTimer > 0) u.turboTimer = Math.max(0, u.turboTimer - dt);

        if (wasdCrosshairBloom > 0) wasdCrosshairBloom = Math.max(0, wasdCrosshairBloom - dt * 4.5);

        // === FULL TOP-DOWN TACTICAL SHOOTER MODE (CƠ BẢN: WASD + MOUSE AIM + LEFT-CLICK FIRE + SMART AI FOLLOW) ===
        const pilotUnit = (controlMode === 'basic') ? (getSelectedUnit() || state.squad.find(s => s.alive && !s.underArrest)) : null;
        const isPilot = !!(pilotUnit && u.id === pilotUnit.id);
        const wasdDx = (wasdKeys.d ? 1 : 0) - (wasdKeys.a ? 1 : 0);
        const wasdDy = (wasdKeys.s ? 1 : 0) - (wasdKeys.w ? 1 : 0);

        if (controlMode === 'basic' && isPilot && !u.inVehicleId) {
            // 1) Continuous 360° Mouse Aiming
            if (mouseWorld && typeof mouseWorld.x === 'number') {
                u.angle = Math.atan2(mouseWorld.y - u.y, mouseWorld.x - u.x);
            }
            // 2) Direct WASD Movement + Shift Sprint
            if (wasdDx !== 0 || wasdDy !== 0) {
                const invLen = (wasdDx !== 0 && wasdDy !== 0) ? 0.70710678 : 1;
                const vx = wasdDx * invLen;
                const vy = wasdDy * invLen;
                const inFordW = isPointInShallowFord(state.mission, u.x, u.y);
                const waterMultW = u.isSwimming ? 0.52 : (inFordW ? 0.68 : 1);
                const climbMultW = u.isCliffClimbing ? 0.34 : (u.isClimbing ? 0.46 : 1);
                const carryMultW = u.carryingId ? 0.72 : 1;
                const sprintMultW = (wasdKeys.shift && !u.isSwimming && !u.isClimbing && !u.carryingId) ? 1.28 : 1.0;
                const turboMultW = (u.isAlliedBoat && u.turboTimer > 0) ? 1.65 : 1;
                const tinMultW = (u.tinnitusTimer > 0) ? Math.max(0.78, 1 - (u.tinnitusIntensity || 0) * 0.22) : 1;
                const baseMoveSpd = (u.stance === 'stealth' && !wasdKeys.shift) ? u.stealthSpeed : u.speed;
                const spdW = baseMoveSpd * waterMultW * climbMultW * carryMultW * sprintMultW * turboMultW * tinMultW;

                u.waypoints = [];
                const nx = clamp(u.x + vx * spdW * dt, 20, WORLD_W - 20);
                const ny = clamp(u.y + vy * spdW * dt, 20, WORLD_H - 20);
                if (u.isAlliedBoat) {
                    const okBoat = (bx, by) => bx > 45 && bx < WORLD_W - 45 && by > 45 && by < WORLD_H - 45 && isTerrainDeepWater(bx, by);
                    const prevX = u.x, prevY = u.y;
                    if (okBoat(nx, ny)) { u.x = nx; u.y = ny; }
                    else if (okBoat(nx, u.y)) u.x = nx;
                    else if (okBoat(u.x, ny)) u.y = ny;
                    const mdx = u.x - prevX, mdy = u.y - prevY;
                    if (Math.abs(mdx) > 1e-4 || Math.abs(mdy) > 1e-4) {
                        for (const ally of state.squad) {
                            if (!ally.alive || ally.isVehicle) continue;
                            if (dist(ally.x, ally.y, prevX, prevY) <= 58) { ally.x += mdx; ally.y += mdy; }
                        }
                    }
                } else {
                    const rad = u.isVehicle ? 18 : 11;
                    if (canMoveTo(nx, ny, rad, true)) { u.x = nx; u.y = ny; }
                    else if (canMoveTo(nx, u.y, rad, true)) { u.x = nx; }
                    else if (canMoveTo(u.x, ny, rad, true)) { u.y = ny; }
                }
                wasdPilotMoveAng = Math.atan2(vy, vx);
                if (wasdPilotTrailUid !== u.id) {
                    wasdPilotTrailUid = u.id;
                    wasdPilotTrail = [{ x: u.x, y: u.y }];
                } else {
                    const lastPt = wasdPilotTrail[wasdPilotTrail.length - 1];
                    if (!lastPt || Math.hypot(u.x - lastPt.x, u.y - lastPt.y) >= 10) {
                        wasdPilotTrail.push({ x: u.x, y: u.y });
                        if (wasdPilotTrail.length > 72) wasdPilotTrail.shift();
                    }
                }
            }
            // 3) Hold Left-Click to Fire ALL active WASD group members together toward cursor!
            if (wasdMouseFire && mouseWorld) {
                fireWasdActiveGroupAt(mouseWorld.x, mouseWorld.y);
            }
            // 4) Smooth Camera Follow with Subtle Mouse Look-Ahead (when not right-click panning)
            if (input.mode !== 'pan') {
                let lookOffX = 0, lookOffY = 0;
                if (mouseWorld && typeof mouseWorld.x === 'number') {
                    lookOffX = clamp((mouseWorld.x - u.x) * 0.13, -110, 110);
                    lookOffY = clamp((mouseWorld.y - u.y) * 0.13, -85, 85);
                }
                const camTx = u.x + lookOffX;
                const camTy = u.y + lookOffY;
                camera.x += (camTx - camera.x) * Math.min(1, dt * 6.0);
                camera.y += (camTy - camera.y) * Math.min(1, dt * 6.0);
                clampCamera();
            }
        } else if (controlMode === 'basic' && pilotUnit && !isPilot && !u.inVehicleId && !u.isVehicle && u.waypoints.length === 0) {
            // Smart AI Teammate Auto-Follow respecting selected group size: Cả đội / Đi đôi (2) / Đi đơn (1) / Custom Shift+Click!
            const hasCustomSubgroup = !!(state.selectedIds && state.selectedIds.length > 1);
            let followers = [];
            if (hasCustomSubgroup) {
                followers = state.squad.filter(s => s.alive && !s.inVehicleId && !s.isVehicle && s.id !== pilotUnit.id && state.selectedIds.includes(s.id));
            } else if (wasdFollowMode === 'all') {
                followers = state.squad.filter(s => s.alive && !s.inVehicleId && !s.isVehicle && s.id !== pilotUnit.id);
            } else if (wasdFollowMode === 'duo') {
                // Pick the 1 closest living teammate to form a tight 2-man fireteam with the WASD pilot!
                const cands = state.squad.filter(s => s.alive && !s.inVehicleId && !s.isVehicle && s.id !== pilotUnit.id);
                if (cands.length > 0) {
                    cands.sort((a, b) => dist(a.x, a.y, pilotUnit.x, pilotUnit.y) - dist(b.x, b.y, pilotUnit.x, pilotUnit.y));
                    followers = [cands[0]];
                }
            } // 'solo' => followers stays [] so teammates hold position!
            const fIdx = followers.indexOf(u);
            if (fIdx >= 0) {
                const fwdAng = wasdPilotMoveAng || pilotUnit.angle || 0;
                const backAng = fwdAng + Math.PI;
                const rightAng = fwdAng + Math.PI / 2;
                let fx = pilotUnit.x, fy = pilotUnit.y;

                if (wasdFormation === 'file') {
                    // 1) HÀNG DỌC — DẪM BƯỚC CHÂN NGƯỜI ĐI TRƯỚC (Follow exact breadcrumb footsteps!)
                    const stepDist = (fIdx + 1) * 34;
                    const pt = (wasdPilotTrailUid === pilotUnit.id && wasdPilotTrail.length >= 2)
                        ? sampleTrailAtDist(wasdPilotTrail, stepDist)
                        : null;
                    if (pt) {
                        fx = pt.x; fy = pt.y;
                    } else {
                        fx = pilotUnit.x + Math.cos(backAng) * stepDist;
                        fy = pilotUnit.y + Math.sin(backAng) * stepDist;
                    }
                } else if (wasdFormation === 'col2') {
                    // 2) HÀNG ĐÔI — ĐỘI HÌNH 2 CỘT SONG SONG
                    // Pilot leads Left column; fIdx=0 is Right column beside/slightly back; fIdx=1 Left row 2, fIdx=2 Right row 2...
                    const isRight = (fIdx % 2 === 0);
                    const row = Math.floor((fIdx + 1) / 2);
                    const backOff = (fIdx === 0) ? 16 : (row * 38 + (isRight ? 10 : 0));
                    const sideOff = isRight ? 28 : -4;
                    fx = pilotUnit.x + Math.cos(backAng) * backOff + Math.cos(rightAng) * sideOff;
                    fy = pilotUnit.y + Math.sin(backAng) * backOff + Math.sin(rightAng) * sideOff;
                } else if (wasdFormation === 'tri3') {
                    // 3) TAM GIÁC 3 NGƯỜI / MŨI NHỌN (Compact 3-man tactical fireteam triangles!)
                    const squadGrp = Math.floor(fIdx / 2); // 0 = first triangle wingmen (fIdx 0,1), 1 = second triangle (fIdx 2,3)...
                    const sideSign = (fIdx % 2 === 0) ? -1 : 1;
                    const backOff = 36 + squadGrp * 46;
                    const sideOff = sideSign * (30 + (squadGrp > 0 ? 12 : 0));
                    fx = pilotUnit.x + Math.cos(backAng) * backOff + Math.cos(rightAng) * sideOff;
                    fy = pilotUnit.y + Math.sin(backAng) * backOff + Math.sin(rightAng) * sideOff;
                } else if (wasdFormation === 'line') {
                    // 4) HÀNG NGANG — DÀN HÀNG BẮN ĐỒNG LOẠT
                    const sideSign = (fIdx % 2 === 0) ? 1 : -1;
                    const tier = Math.floor(fIdx / 2) + 1;
                    const sideOff = sideSign * tier * 34;
                    const backOff = tier * 6;
                    fx = pilotUnit.x + Math.cos(backAng) * backOff + Math.cos(rightAng) * sideOff;
                    fy = pilotUnit.y + Math.sin(backAng) * backOff + Math.sin(rightAng) * sideOff;
                } else if (wasdFormation === 'ring') {
                    // 5) VÒNG TRÒN BẢO VỆ 360° QUANH CHỈ HUY
                    const totalF = Math.max(1, followers.length);
                    const ringAng = fwdAng + Math.PI + ((fIdx - (totalF - 1) / 2) * (Math.PI * 2 / Math.max(totalF + 1, 3)));
                    fx = pilotUnit.x + Math.cos(ringAng) * 48;
                    fy = pilotUnit.y + Math.sin(ringAng) * 48;
                }

                fx = clamp(fx, 24, WORLD_W - 24);
                fy = clamp(fy, 24, WORLD_H - 24);

                // Smart Anti-Snag Fallback: if a flank slot is inside a wall/barbed wire (e.g. narrow bridge!),
                // smoothly tuck onto the leader's safe breadcrumb footstep until past the obstacle!
                if (wasdFormation !== 'file' && !canMoveTo(fx, fy, 12, true)) {
                    const safePt = (wasdPilotTrailUid === pilotUnit.id && wasdPilotTrail.length >= 2)
                        ? sampleTrailAtDist(wasdPilotTrail, (fIdx + 1) * 32)
                        : { x: pilotUnit.x, y: pilotUnit.y };
                    if (safePt) { fx = safePt.x; fy = safePt.y; }
                }

                const df = dist(u.x, u.y, fx, fy);
                const stopThreshold = (wasdFormation === 'file') ? 12 : 16;
                if (df > stopThreshold) {
                    const fa = Math.atan2(fy - u.y, fx - u.x);
                    const catchUpBoost = df > 110 ? 1.25 : 1.06;
                    const fSpd = Math.min(u.speed * (wasdKeys.shift ? 1.28 : catchUpBoost), df * 4.2);
                    const nx = u.x + Math.cos(fa) * fSpd * dt;
                    const ny = u.y + Math.sin(fa) * fSpd * dt;
                    if (canMoveTo(nx, ny, 11, true)) { u.x = nx; u.y = ny; }
                    else if (canMoveTo(nx, u.y, 11, true)) { u.x = nx; }
                    else if (canMoveTo(u.x, ny, 11, true)) { u.y = ny; }
                    if (!wasdMouseFire) u.angle = fa;
                }
                if (wasdMouseFire && mouseWorld && typeof mouseWorld.x === 'number') {
                    u.angle = Math.atan2(mouseWorld.y - u.y, mouseWorld.x - u.x);
                }
            }
        } else if (u.waypoints.length > 0) {
            const wp = u.waypoints[0];
            const d = dist(u.x, u.y, wp.x, wp.y);
            const inFord = isPointInShallowFord(state.mission, u.x, u.y);
            const waterMult = u.isSwimming ? 0.52 : (inFord ? 0.68 : 1);
            const climbMult = u.isCliffClimbing ? 0.34 : (u.isClimbing ? 0.46 : 1);
            const carryMult = u.carryingId ? 0.72 : 1;
            const turboMult = (u.isAlliedBoat && u.turboTimer > 0) ? 1.65 : 1;
            const tinMult = (u.tinnitusTimer > 0) ? Math.max(0.78, 1 - (u.tinnitusIntensity || 0) * 0.22) : 1;
            const spd = (u.stance === 'stealth' ? u.stealthSpeed : u.speed) * waterMult * climbMult * carryMult * turboMult * tinMult;
            if (d < 10) u.waypoints.shift();
            else if (u.isAlliedBoat) {
                // Controllable Allied Speedboat glides strictly on water & carries deck crew smoothly!
                const ang = Math.atan2(wp.y - u.y, wp.x - u.x);
                u.angle = ang;
                const nx = u.x + Math.cos(ang) * spd * dt, ny = u.y + Math.sin(ang) * spd * dt;
                const prevX = u.x, prevY = u.y;
                const okBoat = (bx, by) => bx > 45 && bx < WORLD_W - 45 && by > 45 && by < WORLD_H - 45 && isTerrainDeepWater(bx, by);
                if (okBoat(nx, ny)) { u.x = nx; u.y = ny; }
                else if (okBoat(nx, u.y)) u.x = nx;
                else if (okBoat(u.x, ny)) u.y = ny;
                else { u.waypoints.shift(); }
                const mdx = u.x - prevX, mdy = u.y - prevY;
                if (Math.abs(mdx) > 1e-4 || Math.abs(mdy) > 1e-4) {
                    for (const ally of state.squad) {
                        if (!ally.alive || ally.isVehicle) continue;
                        if (ally.waypoints.length === 0 && dist(ally.x, ally.y, prevX, prevY) <= 78) {
                            ally.x = clamp(ally.x + mdx, 40, WORLD_W - 40);
                            ally.y = clamp(ally.y + mdy, 40, WORLD_H - 40);
                        }
                    }
                }
            } else {
                const ang = Math.atan2(wp.y - u.y, wp.x - u.x);
                u.angle = ang;
                const probeX = u.x + Math.cos(ang) * 16, probeY = u.y + Math.sin(ang) * 16;
                const hitFence = !u.isVehicle && state.walls.find(w => w.type === 'fence' && pointToSegDist(probeX, probeY, w.x1, w.y1, w.x2, w.y2) <= 15);
                if (hitFence) {
                    u.cuttingWire = true;
                    u.wireCutProgress = (u.wireCutProgress || 0) + dt;
                    if (Math.random() < dt * 3.5) {
                        sfx.click(false);
                        state.effects.push({ type: 'spark', x: probeX, y: probeY, r: 2, maxR: 11, life: 0.22, maxLife: 0.22, color: '#fde047' });
                    }
                    if (u.wireCutProgress >= 1.85) {
                        breachBarbedWireAt(probeX, probeY, 28, false);
                        u.wireCutProgress = 0;
                        u.cuttingWire = false;
                        sfx.click();
                        addFloatingText(probeX, probeY - 22, '✂️ ĐÃ CẮT THÔNG RÀO THÉP GAI!', '#86efac');
                    } else {
                        // Crawl slowly while cutting through wire
                        const slowSpd = spd * 0.14;
                        const sx = u.x + Math.cos(ang) * slowSpd * dt, sy = u.y + Math.sin(ang) * slowSpd * dt;
                        if (canMoveTo(sx, sy, 11, true)) { u.x = sx; u.y = sy; }
                        continue;
                    }
                } else {
                    u.cuttingWire = false;
                    u.wireCutProgress = 0;
                }
                const nx = u.x + Math.cos(ang) * spd * dt, ny = u.y + Math.sin(ang) * spd * dt;
                if (!Number.isFinite(nx) || !Number.isFinite(ny)) { u.waypoints.shift(); continue; }
                const rad = u.isVehicle ? 18 : 11, allowW = !u.isVehicle;
                if (canMoveTo(nx, ny, rad, allowW)) { u.x = nx; u.y = ny; }
                else if (canMoveTo(nx, u.y, rad, allowW)) u.x = nx;
                else if (canMoveTo(u.x, ny, rad, allowW)) u.y = ny;
                else {
                    // Hit an obstacle -> automatically compute a smart detour to final destination!
                    const finalWp = u.waypoints[u.waypoints.length - 1];
                    const detour = findSmartPath(u, u.x, u.y, finalWp.x, finalWp.y);
                    if (detour.length > 0 && dist(u.x, u.y, detour[0].x, detour[0].y) > 8) {
                        u.waypoints = detour;
                    } else {
                        u.waypoints.shift();
                    }
                }
            }
        }

        // Carry Fallen Comrade Home ("Không bỏ lại đồng đội")
        if (!u.isVehicle) {
            if (!u.carryingId) {
                for (const fallen of state.squad) {
                    if (!fallen.alive && !fallen.isVehicle && fallen.bodyStatus === 'fallen' && dist(u.x, u.y, fallen.x, fallen.y) < 36) {
                        fallen.bodyStatus = 'carried';
                        fallen.carrierId = u.id;
                        u.carryingId = fallen.id;
                        sfx.heal();
                        addFloatingText(u.x, u.y - 24, `🫡 CÕNG ${fallen.name}`, '#fde047');
                        showToast(`🫡 ${u.name} đã cõng thi thể ${fallen.name}! Hãy đưa đồng đội về ${state.mission.extraction.label}!`, 'amber');
                        break;
                    }
                }
            } else {
                const carried = state.squad.find(x => x.id === u.carryingId);
                if (carried) {
                    carried.x = u.x; carried.y = u.y;
                    const ex = state.mission.extraction;
                    if (dist(u.x, u.y, ex.x, ex.y) <= ex.r + 14) {
                        carried.bodyStatus = 'recovered';
                        carried.carrierId = null;
                        u.carryingId = null;
                        sfx.hackDone();
                        addFloatingText(u.x, u.y - 26, `🎖️ ĐÃ ĐƯA ${carried.name} VỀ NHÀ!`, '#6ee7b7');
                        showToast(`🎖️ Tri ân đồng đội! Đã đưa ${carried.name} về ${ex.label} an toàn (+$150 Danh Dự)!`, 'emerald');
                        updateHUD();
                    }
                }
            }
        }

        // Auto-man Fixed 12.7mm Heavy MG Emplacement when an infantry operator moves right up to it!
        if (!u.isVehicle && !u.isSwimming && !u.mannedNestId && u.waypoints.length === 0) {
            for (const nest of (state.mgNests || [])) {
                if (!nest.gunnerId && dist(u.x, u.y, nest.x, nest.y) <= 38) {
                    nest.gunnerId = u.id;
                    u.mannedNestId = nest.id;
                    u.x = nest.x - Math.cos(nest.angle) * 10;
                    u.y = nest.y - Math.sin(nest.angle) * 10;
                    if (state.mission.isDefense) u.stance = 'fire';
                    sfx.click();
                    addFloatingText(nest.x, nest.y - 26, `🔫 ${u.name} VÀO Ụ 12.7mm!`, '#facc15');
                    showToast(`🔫 ${u.name} đã vào vị trí điều khiển ${nest.label} (Đạn 12.7mm xuyên giáp, tầm 640m)!`, 'emerald');
                    break;
                }
            }
        }

        // Tunnel traversal (infantry only — vehicles cannot enter tunnels)
        if (!u.isVehicle && u.tunnelCd <= 0) {
            for (const tun of state.tunnels) {
                const nearA = dist(u.x, u.y, tun.ax, tun.ay) < 23;
                const nearB = dist(u.x, u.y, tun.bx, tun.by) < 23;
                if (nearA || nearB) {
                    const dx = nearA ? tun.bx : tun.ax, dy = nearA ? tun.by : tun.ay;
                    if (!Number.isFinite(dx) || !Number.isFinite(dy)) continue;
                    u.x = dx; u.y = dy; u.tunnelCd = 3.2; u.waypoints = [];
                    sfx.tunnel();
                    addFloatingText(dx, dy - 22, `🕳 ${tun.label}!`, '#38bdf8');
                    for (const h of state.hostages) {
                        if (h.rescued && !h.extracted && h.followingId === u.id) { h.x = dx + 14; h.y = dy + 10; }
                    }
                    break;
                }
            }
        }

        // Breakers (any unit can disable if Demo isn't deployed, Demo/Medic instant)
        for (const b of state.breakers) {
            const hasDemo = state.squad.some(s => s.id === 'demo' && s.alive);
            if (!b.disabled && dist(u.x, u.y, b.x, b.y) < 36 && (u.id === 'demo' || u.id === 'comms' || u.id === 'medic' || !hasDemo)) {
                disableBreaker(b, u);
            }
        }

        if (u.id === 'demo' && u.pendingDemoTask) {
            const task = u.pendingDemoTask;
            if (dist(u.x, u.y, task.x, task.y) < 44) {
                if (task.kind === 'breaker') {
                    const b = state.breakers.find(br => br.id === task.targetId);
                    if (b && !b.disabled) disableBreaker(b, u);
                } else plantC4(u, task);
                u.pendingDemoTask = null; u.waypoints = [];
            }
        }

        // Stealth Kill (infantry only, not while swimming, and cannot knife an enemy APC)
        if (!u.isSwimming && !u.isVehicle) for (const e of state.enemies) {
            if (e.role === 'apc' || e.role === 'amphib_zbd' || e.role === 'patrol_boat' || e.role === 'landing_ship' || e.role === 'speed_boat' || e.moleDisguised) continue;
            if (!e.alive) continue;
            const d = dist(u.x, u.y, e.x, e.y);
            if (d < 34 && hasLineOfSight(u.x, u.y, e.x, e.y)) {
                const angToU = Math.atan2(u.y - e.y, u.x - e.x);
                const fromBehind = Math.abs(normAngle(angToU - e.angle)) > 1.2;
                if (e.role === 'heavy' && !fromBehind) continue;
                if (e.alertState !== 'combat' || fromBehind) {
                    sfx.stealthKill();
                    if (e.isBoss) {
                        damageEnemy(e, 140, u, true, true);
                        addFloatingText(e.x, e.y - 22, 'ĐÂM LÉN -140!', '#fbbf24');
                        u.x -= Math.cos(angToU) * 16; u.y -= Math.sin(angToU) * 16;
                    } else {
                        damageEnemy(e, 999, u, true, true);
                        addFloatingText(e.x, e.y - 20, 'HẠ GỤC LÉN!', '#34d399');
                    }
                    break;
                }
            }
        }

        // Prune dead enemies & destroyed cameras from target priority queue
        if (u.targetQueue && u.targetQueue.length > 0) {
            u.targetQueue = u.targetQueue.filter(tid => {
                const en = state.enemies.find(x => x.id === tid);
                if (en) return en.alive;
                const cam = state.cameras.find(x => x.id === tid);
                if (cam) return cam.active;
                const sh = (state.sharks || []).find(x => x.id === tid);
                return sh && sh.alive;
            });
        }

        // Auto-fire in Fire stance (strictly respects targetQueue order #1 -> #2 -> #3, including Cameras!)
        const mannedNest = u.mannedNestId ? (state.mgNests || []).find(n => n.id === u.mannedNestId && n.ammo > 0) : null;
        if (!u.isSwimming && !u.isClimbing && (u.stance === 'fire' || !!u.freeFireTarget) && u.fireCd <= 0 && (mannedNest || u.isVehicle || (u.ammo == null || u.ammo > 0))) {
            const baseEffRng = mannedNest ? 640 : (u.onVantage ? u.range * 1.3 : (u.onRoof ? u.range * 1.25 : u.range));
            const effRange = u.inDustCloud ? Math.round(baseEffRng * 0.55) : baseEffRng;
            let best = null;
            if (u.stance === 'fire' && u.targetQueue && u.targetQueue.length > 0) {
                // Strict priority order: ALWAYS fire at #1 first; never randomly shoot unqueued enemies!
                const tid = u.targetQueue[0];
                const prio = state.enemies.find(x => x.id === tid && x.alive && !x.moleDisguised)
                    || state.cameras.find(x => x.id === tid && x.active)
                    || (state.sharks || []).find(x => x.id === tid && x.alive);
                if (prio && (!state.fogEnabled || isPointRevealed(prio.x, prio.y, prio.intelTimer || 0))) {
                    const isCam = prio.baseAngle !== undefined;
                    const inRng = dist(u.x, u.y, prio.x, prio.y) <= effRange;
                    // Cameras mounted on wall corners use 0.92 ray tolerance so the wall they're bolted to never blocks shots
                    const losOk = isCam
                        ? castRayT(u.x, u.y, prio.x, prio.y, true, false) >= 0.92
                        : hasLineOfSight(u.x, u.y, prio.x, prio.y, true, false);
                    if (inRng && losOk) best = prio;
                }
            } else if (u.stance === 'fire') {
                let bestD = effRange;
                for (const e of state.enemies) {
                    if (!e.alive || e.moleDisguised || e.empTimer > 0 || !isPointRevealed(e.x, e.y, e.intelTimer)) continue;
                    const d = dist(u.x, u.y, e.x, e.y);
                    if (d <= bestD && hasLineOfSight(u.x, u.y, e.x, e.y, true, false)) { bestD = d; best = e; }
                }
            }
            if (!best && u.freeFireTarget) {
                best = { x: u.freeFireTarget.x, y: u.freeFireTarget.y, isFreeFirePoint: true };
            }
            if (best) fireUnitWeapon(u, best, false);
        }
        if (!u.isVehicle && !u.mannedNestId && typeof u.ammo === 'number' && u.ammo <= 0) {
            u.freeFireTarget = null;
        }
    }
}

function destroyCamera(c) {
    if (!c || !c.active) return;
    c.active = false;
    c.destroyed = true;
    sfx.armorClink();
    state.effects.push({ type: 'spark', x: c.x, y: c.y, life: 0.35, maxLife: 0.35 });
    addFloatingText(c.x, c.y - 20, '💥 CAMERA HỎNG!', '#38bdf8');
    showToast('📹 Đã bắn hỏng Camera an ninh!', 'emerald');
    if (!state.mission.isTutorial) emitNoise(c.x, c.y, 145, 50, false);
    updateHUD();
}

function disableBreaker(b, u) {
    b.disabled = true; sfx.powerDown();
    if (b.isCityPowerGrid) {
        const gridBreakers = state.breakers.filter(x => x.isCityPowerGrid);
        const doneCnt = gridBreakers.filter(x => x.disabled).length;
        addFloatingText(b.x, b.y - 24, `⚡ ĐÃ CẮT TRẠM ĐIỆN (${doneCnt}/${gridBreakers.length})!`, '#38bdf8');
        if (doneCnt >= gridBreakers.length && !state.cityBlackout) {
            state.cityBlackout = true;
            let camsOff = 0, lasersOff = 0;
            for (const c of state.cameras) { if (c.active) { c.active = false; camsOff++; } }
            for (const l of state.lasers) { if (l.active) { l.active = false; lasersOff++; } }
            for (const en of state.enemies) {
                if (en.alive && !en._blackoutApplied) {
                    en._blackoutApplied = true;
                    en.visionRange = Math.max(120, Math.round(en.visionRange * 0.75));
                }
            }
            showToast(`🌑 LƯỚI ĐIỆN TOÀN KHU VỰC ĐÃ SẬP HOÀN TOÀN! Tắt sạch ${camsOff} Camera, ${lasersOff} Laser & giảm 25% tầm nhìn địch!`, 'emerald');
        } else {
            showToast(`⚡ ${u.name} đã cắt ${b.label} (${doneCnt}/${gridBreakers.length})! Hãy cắt nốt trạm còn lại để đánh sập lưới điện cả thành phố!`, 'amber');
        }
        updateHUD();
        return;
    }
    let camsOff = 0, lasersOff = 0;
    for (const c of state.cameras) { if (c.active && (!b.zone || c.zone === b.zone)) { c.active = false; camsOff++; } }
    for (const l of state.lasers) { if (l.active && (!b.zone || l.zone === b.zone)) { l.active = false; lasersOff++; } }
    addFloatingText(b.x, b.y - 20, 'ĐÃ CẮT ĐIỆN!', '#38bdf8');
    showToast(`⚡ ${u.name} đã cắt ${b.label}! Tắt ${camsOff} Camera & ${lasersOff} Laser!`, 'emerald');
    updateHUD();
}

function computeLeadPoint(sx, sy, target, projSpeed) {
    if (!target || !projSpeed) return { x: target ? target.x : sx, y: target ? target.y : sy };
    let tvx = 0, tvy = 0;
    if (target.isMovingTarget && target.railSpeed > 0 && !state.tb1RangeCeasefire) {
        tvx = target.railSpeed * (target.railDir || 1);
        tvy = 0;
    } else if (typeof target._vx === 'number' && typeof target._vy === 'number') {
        tvx = target._vx; tvy = target._vy;
    }
    if (Math.hypot(tvx, tvy) < 4) return { x: target.x, y: target.y };
    // 2-step ballistic intercept solver (handles rail bounce cleanly too!)
    let lx = target.x, ly = target.y;
    for (let it = 0; it < 2; it++) {
        const tof = Math.min(1.2, Math.hypot(lx - sx, ly - sy) / projSpeed);
        lx = target.x + tvx * tof;
        ly = target.y + tvy * tof;
        if (target.isMovingTarget && target.railMinX !== undefined && target.railMaxX !== undefined) {
            if (lx > target.railMaxX) lx = target.railMaxX - (lx - target.railMaxX);
            else if (lx < target.railMinX) lx = target.railMinX + (target.railMinX - lx);
            lx = clamp(lx, target.railMinX, target.railMaxX);
        }
    }
    return { x: lx, y: ly };
}

function fireUnitWeapon(u, target, isSnipeSkill = false) {
    const mannedNest = (!isSnipeSkill && u.mannedNestId) ? (state.mgNests || []).find(n => n.id === u.mannedNestId && n.ammo > 0) : null;
    const isLootRpgPre = !isSnipeSkill && !!u.hasRpg;
    const projSpd = mannedNest ? 1180 : (isLootRpgPre ? 580 : 1040);
    const leadPt = computeLeadPoint(u.x, u.y, target, projSpd);
    u.angle = Math.atan2(leadPt.y - u.y, leadPt.x - u.x);
    if (mannedNest) {
        // FIXED 12.7mm HEAVY MACHINE GUN (NSV / DShK): High-velocity AP rounds, 640m range, rapid fire!
        mannedNest.angle = u.angle;
        mannedNest.muzzleFlash = 0.09;
        if (!(state.mission && state.mission.isTrainingRange)) mannedNest.ammo = Math.max(0, mannedNest.ammo - 1);
        u.fireCd = 0.16;
        const dmg127 = Math.round(46 * (1 + (state.mission.isTutorial ? 0 : profile.upgrades.firepower * 0.1)));
        sfx.sniperShot();
        const mx = mannedNest.x + Math.cos(u.angle) * 24, my = mannedNest.y + Math.sin(u.angle) * 24;
        state.bullets.push({
            x: mx, y: my,
            vx: Math.cos(u.angle) * 1180, vy: Math.sin(u.angle) * 1180,
            fromPlayer: true, damage: dmg127, armorPiercing: true,
            isRocket: false, blastR: 0, shooter: u, life: 0.72, color: '#f59e0b'
        });
        state.effects.push({ type: 'muzzle', x: mx, y: my, life: 0.09, maxLife: 0.09 });
        if (mannedNest.ammo === 0) {
            addFloatingText(mannedNest.x, mannedNest.y - 28, '⚠️ Ụ 12.7mm HẾT ĐẠN!', '#ef4444');
            showToast(`⚠️ ${mannedNest.label} đã hết đạn 12.7mm! Đưa Tổ Tải Đạn [F] lại gần để tiếp đạn!`, 'amber');
        }
        emitNoise(mannedNest.x, mannedNest.y, 260, 55, false);
        return;
    }
    u.fireCd = u.fireRate * (u.isCliffClimbing ? 2.25 : 1);
    const vantageMult = u.onVantage ? 1.22 : 1.0;
    const dmg = Math.round((isSnipeSkill ? 195 * (1 + profile.upgrades.firepower * 0.1) : u.damage) * vantageMult);
    if (u.id === 'sniper' || isSnipeSkill) sfx.sniperShot(); else sfx.silencedShot();

    if (!u.isVehicle && !isSnipeSkill && typeof u.ammo === 'number' && !(state.mission && state.mission.isTrainingRange)) {
        u.ammo = Math.max(0, u.ammo - 1);
        if (u.weapons && u.weapons[u.activeWeaponIdx]) u.weapons[u.activeWeaponIdx].ammo = u.ammo;
        if (u.ammo === 0) {
            addFloatingText(u.x, u.y - 26, '⚠️ HẾT ĐẠN!', '#ef4444');
            showToast(`⚠️ ${u.name} đã HẾT ĐẠN! Di chuyển lại gần xác địch để nhặt đạn hoặc bấm R đổi súng địch!`, 'red');
        }
    }
    const isLootRpg = !isSnipeSkill && !!u.hasRpg;
    const tinSpread = (u.tinnitusTimer > 0) ? (u.tinnitusIntensity || 0) * 0.22 : 0;
    const shotAng = u.angle + (u.isCliffClimbing ? (Math.random() - 0.5) * 0.34 : 0) + (tinSpread ? (Math.random() - 0.5) * tinSpread : 0);
    state.bullets.push({
        x: u.x + Math.cos(shotAng) * 14, y: u.y + Math.sin(shotAng) * 14,
        vx: Math.cos(shotAng) * (isLootRpg ? 580 : 1040), vy: Math.sin(shotAng) * (isLootRpg ? 580 : 1040),
        fromPlayer: true, damage: dmg, armorPiercing: isSnipeSkill || !!u.isVehicle || !!u.armorPiercingDefault,
        isRocket: isLootRpg, blastR: isLootRpg ? 88 : 0,
        shooter: u, life: isLootRpg ? 0.95 : 0.78,
        color: isLootRpg ? '#fb923c' : (u.isVehicle ? '#a3e635' : (isSnipeSkill ? '#38bdf8' : '#fef08a'))
    });
    state.effects.push({ type: 'muzzle', x: u.x + Math.cos(u.angle) * 16, y: u.y + Math.sin(u.angle) * 16, life: 0.08, maxLife: 0.08 });

    if (!state.mission.isTutorial && !state.mission.isTrainingRange) {
        const supMult = Math.max(0.28, 1 - profile.upgrades.suppressor * 0.24);
        const closeNoiseR = ((u.id === 'sniper' || isSnipeSkill || u.isVehicle) ? 155 : 105) * supMult;
        emitNoise(u.x, u.y, closeNoiseR, 45, false);

        // Acoustic triangulation by terrain: 3 shots in bush/cover, 2 behind sandbag/vantage or open (1 in open on Nightmare / vehicle)
        if (!u.lastShotPos || dist(u.x, u.y, u.lastShotPos.x, u.lastShotPos.y) > 70) {
            u.shotsFromSpot = 1;
            u.lastShotPos = { x: u.x, y: u.y };
        } else {
            u.shotsFromSpot++;
        }
        u.shotDecayTimer = 8.5;

        const threshold = u.isVehicle ? 1
            : u.inCover ? 3
            : (u.behindSandbag || u.onVantage) ? 2
            : (state.diff.id === 'nightmare' ? 1 : 2);

        const isFreeFire = !!(target && target.isFreeFirePoint);
        const fireAng = Math.atan2(target.y - u.y, target.x - u.x);
        const firingTowardEnemy = !isFreeFire || state.enemies.some(e => {
            if (!e.alive || e.moleDisguised) return false;
            if (dist(e.x, e.y, target.x, target.y) <= 380) return true;
            const dE = dist(u.x, u.y, e.x, e.y);
            if (dE > 1800) return false;
            const aE = Math.atan2(e.y - u.y, e.x - u.x);
            return Math.abs(normAngle(aE - fireAng)) <= 0.49; // ±28° suppression cone toward enemy!
        });
        const detectRadius = ((isFreeFire && firingTowardEnemy) ? 760 : (isFreeFire ? 180 : ((u.id === 'sniper' || isSnipeSkill || u.isVehicle) ? 620 : 480))) * (0.85 + 0.15 * supMult);

        if (u.shotsFromSpot >= threshold) {
            let spotter = null, bestD = detectRadius;
            for (const e of state.enemies) {
                if (!e.alive) continue;
                const d = dist(u.x, u.y, e.x, e.y);
                if (d <= bestD) { bestD = d; spotter = e; }
            }
            if (spotter) {
                u.shotsFromSpot = 0;
                const sx = u.x, sy = u.y;
                state.effects.push({ type: 'noise', x: sx, y: sy, r: 12, maxR: 260, life: 0.9, maxLife: 0.9, color: 'rgba(249, 115, 22, 0.85)' });
                addFloatingText(spotter.x, spotter.y - 26, '👂 NGHE TIẾNG SÚNG! GỌI ĐỒNG ĐỘI!', '#fb923c');
                addFloatingText(sx, sy - 24, '⚠ LỘ VỊ TRÍ BẮN!', '#f87171');
                alertEnemyToPos(spotter, sx, sy, 80);
                let rallied = 0;
                for (const ally of state.enemies) {
                    if (!ally.alive || ally === spotter) continue;
                    if (dist(spotter.x, spotter.y, ally.x, ally.y) <= 380 || dist(sx, sy, ally.x, ally.y) <= 360) {
                        alertEnemyToPos(ally, sx, sy, 68);
                        rallied++;
                        if (rallied >= 3) break;
                    }
                }
                showToast(`📡 Địch đã định vị tiếng súng của ${u.name} và gọi ${rallied + 1} lính tiến tới kiểm tra — Hãy đổi vị trí ngay!`, 'red');
            } else if (firingTowardEnemy && u.shotsFromSpot >= ((u.isVehicle || u.mannedNestId) ? 4 : 6) && (state.enemyReconCd || 0) <= 0 && state.enemies.some(e => e.alive && !e.moleDisguised)) {
                // Shooter is firing from long range! Enemy HQ triangulates gunfire bearing & launches Counter-Recon UAV + Robot Dog!
                u.shotsFromSpot = 0;
                state.enemyReconCd = 38;
                const sx = u.x, sy = u.y;
                const launcher = state.enemies.filter(e => e.alive && !e.moleDisguised)
                    .sort((a, b) => dist(a.x, a.y, sx, sy) - dist(b.x, b.y, sx, sy))[0];
                const lx = launcher ? launcher.x : WORLD_W / 2;
                const ly = launcher ? launcher.y : WORLD_H / 2;
                state.enemyUavs.push({
                    x: lx, y: ly, cx: sx, cy: sy,
                    radius: 235, life: 12, deployDelay: 4.5, arriving: true,
                    orbitAngle: Math.atan2(sy - ly, sx - lx),
                    spottedCooldown: 0
                });
                // Also dispatch nearest alive Robot Dog (if any on map) to sprint & scout the shooter's firing spot!
                const scoutDog = state.enemies.filter(e => e.alive && e.role === 'robodog' && (!e.empTimer || e.empTimer <= 0))
                    .sort((a, b) => dist(a.x, a.y, sx, sy) - dist(b.x, b.y, sx, sy))[0];
                if (scoutDog) {
                    alertEnemyToPos(scoutDog, sx, sy, 100);
                    addFloatingText(scoutDog.x, scoutDog.y - 26, '🤖 CHÓ ROBOT TRUY DẤU!', '#fb923c');
                }
                sfx.alarm();
                addFloatingText(sx, sy - 28, '🛸 ĐỊCH CỬ UAV TRINH SÁT VỊ TRÍ BẮN!', '#f87171');
                showToast(`🚨 Địch nghe tiếng súng từ xa — đang cử 🛸 UAV trinh sát${scoutDog ? ' & 🤖 Chó Robot' : ''} tới truy dấu vị trí bắn! Hãy cơ động đổi chỗ!`, 'red');
            }
        } else {
            addFloatingText(u.x, u.y - 24, `⚠ LỘ SÚNG (${u.shotsFromSpot}/${threshold})`, '#fbbf24');
        }
    }
}

function updateHostages(dt) {
    const ex = state.mission.extraction;
    for (const h of state.hostages) {
        if (h.extracted) continue;
        // Defense Evacuation Protection Check: if enemies close in on an un-evacuated VIP/Civilian without defenders nearby!
        if (state.isDefense && h.vipType) {
            const threat = state.enemies.find(e => e.alive && !e.moleDisguised && dist(e.x, e.y, h.x, h.y) < 46);
            if (threat) {
                const prevSec = Math.floor(h.dangerProgress || 0);
                h.dangerProgress = (h.dangerProgress || 0) + dt;
                if (Math.floor(h.dangerProgress) > prevSec && prevSec % 2 === 0) {
                    sfx.alarm();
                    showToast(`🚨 KHẨN CẤP: Địch đang áp sát bắt giữ ${h.label}! Hãy ứng cứu ngay!`, 'red');
                }
                if (h.dangerProgress >= 7.5) {
                    showToast(`💀 ${h.label} ĐÃ BỊ ĐỊCH BẮT GIỮ! Nhiệm vụ bảo vệ thất bại!`, 'red');
                    endGame(false);
                    return;
                }
            } else if (h.dangerProgress > 0) {
                h.dangerProgress = Math.max(0, h.dangerProgress - dt * 0.9);
            }
        }
        if (!h.rescued) {
            let rescuer = null;
            for (const u of state.squad) { if (u.alive && dist(u.x, u.y, h.x, h.y) < 42) { rescuer = u; break; } }
            if (rescuer) {
                h.rescueProgress = Math.min(1, h.rescueProgress + dt * (state.isDefense ? 1.15 : (rescuer.id === 'medic' ? 0.9 : 0.38)));
                if (h.rescueProgress >= 1) {
                    h.rescued = true; h.followingId = rescuer.id; sfx.heal();
                    if (h.isElonMusk && state.mission.hasTraitorRevealTwist && !state.traitorsRevealed) {
                        state.traitorsRevealed = true;
                        const traitors = state.enemies.filter(e => e.alive && e.isTraitorSci);
                        traitors.forEach(tr => {
                            tr.moleDisguised = false;
                            tr.intelTimer = 999;
                            tr.alertState = 'investigate';
                            addFloatingText(tr.x, tr.y - 28, `🕵️ LỘ DIỆN: ${tr.name}!`, '#ef4444');
                        });
                        sfx.alarm();
                        addFloatingText(h.x, h.y - 26, '🚀 ELON MUSK CHỈ ĐIỂM 3 NỘI GIÁN!', '#fbbf24');
                        showToast(`🕵️ ELON MUSK báo khẩn: ${traitors.map(t => t.name.split(' (')[0]).join(', ')} đã bị mua chuộc! Hãy truy lùng & tiêu diệt cả 3 kẻ phản bội!`, 'red');
                    } else {
                        showToast(`💛 Đã giải cứu ${h.label}! Hộ tống về ${ex.label}!`, 'amber');
                        addFloatingText(h.x, h.y - 22, 'ĐÃ GIẢI CỨU!', '#fbbf24');
                    }
                    updateHUD();
                }
            }
        } else {
            let leader = state.squad.find(u => u.id === h.followingId && u.alive) || state.squad.find(u => u.alive);
            if (leader) {
                h.followingId = leader.id;
                if (dist(h.x, h.y, leader.x, leader.y) > 28) {
                    const ang = Math.atan2(leader.y - h.y, leader.x - h.x);
                    h.angle = ang;
                    const hSpd = isPointInDeepWater(h.x, h.y) ? 52 : 96;
                    const nx = h.x + Math.cos(ang) * hSpd * dt, ny = h.y + Math.sin(ang) * hSpd * dt;
                    if (canMoveTo(nx, ny, 10, true)) { h.x = nx; h.y = ny; }
                    else if (canMoveTo(nx, h.y, 10, true)) h.x = nx;
                    else if (canMoveTo(h.x, ny, 10, true)) h.y = ny;
                }
            }
            if (dist(h.x, h.y, ex.x, ex.y) < ex.r) {
                h.extracted = true; sfx.hackDone();
                showToast(`✅ ${h.label} đã lên ${ex.label} an toàn!`, 'emerald');
                updateHUD();
            }
        }
    }
}

function updateIntels(dt) {
    // 1. Update VNA Flag Pole hoisting
    if (state.flagPole && !state.flagPole.raised) {
        const fp = state.flagPole;
        const raiser = state.squad.find(u => u.alive && !u.isVehicle && dist(u.x, u.y, fp.x, fp.y) < 52);
        if (raiser) {
            fp.progress = Math.min(1, fp.progress + dt * 0.42);
            if (fp.progress >= 1) {
                fp.raised = true;
                sfx.victory();
                addFloatingText(fp.x, fp.y - 34, '🇻🇳 ĐÃ TREO CỜ VNA TRÊN ĐẢO!', '#facc15');
                showToast('🇻🇳 ĐÃ TREO THÀNH CÔNG QUỐC KỲ VNA TRÊN ĐẢO A3!', 'emerald');
                updateHUD();
            }
        }
    }

    // 2. Update Anti-Ship Missiles flying from A2 into the Enemy Aircraft Carrier
    if (state.antiShipMissiles && state.antiShipMissiles.length > 0) {
        for (let i = state.antiShipMissiles.length - 1; i >= 0; i--) {
            const msl = state.antiShipMissiles[i];
            if (msl.delay > 0) { msl.delay -= dt; continue; }
            const ang = Math.atan2(msl.ty - msl.y, msl.tx - msl.x);
            msl.angle = ang;
            const step = msl.speed * dt;
            if (dist(msl.x, msl.y, msl.tx, msl.ty) <= step + 18) {
                triggerHeavyBlast(msl.tx, msl.ty, 180, 320, 700, false, false);
                addFloatingText(msl.tx, msl.ty - 32, '💥 TÊN LỬA CHỐNG HẠM TRÚNG ĐÍCH!', '#fb923c');
                state.antiShipMissiles.splice(i, 1);
                if (state.antiShipMissiles.length === 0 && !state.carrierSunk) {
                    state.carrierSunk = true;
                    // Destroy any remaining SAM battery on the sinking carrier
                    if (state.mission.carrierRect && state.samSites) {
                        const cr = state.mission.carrierRect;
                        for (const s of state.samSites) {
                            if (s.alive && s.x >= cr.x && s.x <= cr.x + cr.w && s.y >= cr.y && s.y <= cr.y + cr.h) {
                                s.alive = false; s.hp = 0;
                            }
                        }
                    }
                    sfx.explosion();
                    addFloatingText(3810, 320, '🔥 TÀU SÂN BAY ĐỊCH ĐÃ BỊ BẮN CHÌM!', '#facc15');
                    showToast('🔥 TÀU SÂN BAY ĐỊCH (HQ-19 & J-20) ĐÃ BỐC CHÁY VÀ CHÌM XUỐNG BIỂN!', 'emerald');
                    updateHUD();
                }
            } else {
                msl.x += Math.cos(ang) * step;
                msl.y += Math.sin(ang) * step;
            }
        }
    }

    // 3. Intel & Anti-Ship Missile Battery Hacking
    for (const it of state.intels) {
        if (it.hacked) continue;
        let hacker = null;
        for (const u of state.squad) { if (u.alive && dist(u.x, u.y, it.x, it.y) < 46) { hacker = u; break; } }
        if (hacker) {
            if (it.isAntiShipBattery) {
                const crewAlive = state.enemies.filter(e => e.alive && e.isCarrierCrew).length;
                if (crewAlive > 0) {
                    if (!it._warnCd || state.time - it._warnCd > 3.5) {
                        it._warnCd = state.time;
                        sfx.alarm();
                        addFloatingText(it.x, it.y - 26, `⚠️ CÒN ${crewAlive} LÍNH PHÒNG THỦ TÀU SÂN BAY!`, '#ef4444');
                        showToast(`⚠️ Phòng thủ Tàu Sân Bay còn ${crewAlive} lính trực chiến! Hãy tiếp cận Tàu Sân Bay tiêu diệt sạch trước khi phóng tên lửa chống hạm!`, 'red');
                    }
                    continue;
                }
            }
            it.progress = Math.min(1, it.progress + dt * ((hacker.id === 'comms' || hacker.id === 'medic') ? 0.9 : 0.35));
            if (it.progress >= 1) {
                it.hacked = true; sfx.hackDone();
                if (it.isAntiShipBattery && state.mission.carrierRect) {
                    const cr = state.mission.carrierRect;
                    sfx.shellWhistle();
                    for (let k = 0; k < 4; k++) {
                        state.antiShipMissiles.push({
                            x: it.x, y: it.y,
                            tx: cr.x + 220 + k * 260, ty: cr.y + 160 + (k % 2) * 80,
                            angle: Math.atan2(cr.y - it.y, cr.x - it.x),
                            speed: 980, delay: k * 0.28
                        });
                    }
                    addFloatingText(it.x, it.y - 28, '🚀 KHAI HỎA 4 TÊN LỬA CHỐNG HẠM!', '#facc15');
                    showToast('🚀 ĐÃ HACK THÀNH CÔNG! 4 quả Tên lửa Chống Hạm đang lao thẳng tới Tàu Sân Bay địch!', 'amber');
                } else if (it.isAirDefJammer) {
                    state.airDefJammed = true;
                    let jammedSams = 0;
                    for (const sam of (state.samSites || [])) {
                        if (!sam.destroyed) { sam.destroyed = true; sam.jammed = true; jammedSams++; }
                    }
                    addFloatingText(it.x, it.y - 28, `📡 ĐÃ GÂY NHIỄU ${jammedSams} TỔ HỢP SAM!`, '#38bdf8');
                    showToast(`📡 ĐÃ GÂY NHIỄU TOÀN BỘ PHÒNG KHÔNG CARACAS! ${jammedSams} tổ hợp S-300VM/Buk tê liệt — không kích & trực thăng rút quân an toàn!`, 'emerald');
                } else if (it.isCommsJammer) {
                    state.commsJammed = true;
                    state.reinforcementWavesCalled = state.maxReinforcementWaves;
                    state.enemyReconCd = 999;
                    for (const en of state.enemies) {
                        if (en.alive) { en.jammedTimer = Math.max(en.jammedTimer || 0, 90); en.radioProgress = 0; }
                    }
                    addFloatingText(it.x, it.y - 28, '📻 ĐÃ PHÁ SÓNG LIÊN LẠC ĐỊCH!', '#38bdf8');
                    showToast('📻 ĐÃ GÂY NHIỄU HỆ THỐNG LIÊN LẠC CARACAS! Địch mất hoàn toàn sóng bộ đàm, không thể gọi tiếp viện hay UAV!', 'emerald');
                } else {
                    addFloatingText(it.x, it.y - 22, 'ĐÃ THU THẬP!', '#38bdf8');
                    showToast(`💾 Đã thu thập ${it.label}!`, 'emerald');
                }
                updateHUD();
            }
        }
    }
}

function updateCameras(dt) {
    for (const c of state.cameras) {
        if (c.empTimer > 0) { c.empTimer = Math.max(0, c.empTimer - dt); c.suspicion = 0; continue; }
        if (!c.active) continue;
        c.angle = c.baseAngle + Math.sin(state.time * c.sweepSpeed) * (c.sweepArc * 0.5);
        if (c.alertTimer > 0) c.alertTimer = Math.max(0, c.alertTimer - dt);
        let spotted = null;
        for (const u of state.squad) {
            if (!u.alive) continue;
            const d = dist(c.x, c.y, u.x, u.y);
            const effR = (u.inCover && u.stance === 'stealth') ? c.range * 0.3 : c.range;
            if (d > effR) continue;
            const ang = Math.atan2(u.y - c.y, u.x - c.x);
            if (Math.abs(normAngle(ang - c.angle)) <= c.fov * 0.5 && hasLineOfSight(c.x, c.y, u.x, u.y, false, u.stance === 'stealth')) { spotted = u; break; }
        }
        if (spotted) {
            c.suspicion = Math.min(100, c.suspicion + 115 * state.diff.susMult * dt);
            if (c.suspicion >= 100 && c.alertTimer <= 0) {
                c.alertTimer = 4.5; if (state.mission && state.mission.isTrainingRange) continue; state.alarmsCount++; sfx.alarm();
                addFloatingText(c.x, c.y - 20, 'CAMERA BÁO ĐỘNG!', '#ef4444');
                showToast('📹 Camera an ninh phát hiện đặc nhiệm! Địch đang kéo tới!', 'red');
                emitNoise(spotted.x, spotted.y, 400, 90, true);
                updateHUD();
            }
        } else {
            c.suspicion = Math.max(0, c.suspicion - 32 * dt);
        }
    }
}

function alertEnemyToPos(e, x, y, sus = 45) {
    if (!e.alive || (state && state.mission && state.mission.isTrainingRange)) return;
    e.investigatePos = { x, y }; e.investigateTimer = 8.5;
    e.suspicion = Math.min(100, Math.max(e.suspicion, sus));
    if (e.alertState !== 'combat') e.alertState = 'investigate';
}

function spawnReinforcements(targetX, targetY) {
    const spawns = state.mission.reinforcementSpawns;
    if (!spawns || spawns.length === 0 || state.reinforcementWavesCalled >= state.maxReinforcementWaves) return;
    state.reinforcementWavesCalled++;
    let bestSp = spawns[0], bestD = Infinity;
    for (const sp of spawns) { const d = dist(sp.x, sp.y, targetX, targetY); if (d < bestD) { bestD = d; bestSp = sp; } }
    const count = state.diff.reinforceSize;
    for (let i = 0; i < count; i++) {
        const role = i === 0 ? 'heavy' : 'rifle';
        const en = createEnemyRuntime({
            role, x: clamp(bestSp.x + (i - 1) * 26, 30, WORLD_W - 30), y: clamp(bestSp.y + (i % 2) * 24, 30, WORLD_H - 30),
            hp: role === 'heavy' ? 220 : 115, visionRange: 220, fov: 1.1, patrol: [{ x: targetX, y: targetY }],
            lookAngle: Math.atan2(targetY - bestSp.y, targetX - bestSp.x)
        }, 900 + i, state.diff);
        en.alertState = 'investigate'; en.suspicion = 85; en.investigatePos = { x: targetX, y: targetY }; en.investigateTimer = 14;
        state.enemies.push(en);
    }
    sfx.alarm();
    showToast(`🚨 SĨ QUAN ĐÃ GỌI TIẾP VIỆN! ${count} quân địch mới đang tràn vào!`, 'red');
    updateHUD();
}

function spawnDefenseWave(waveNum) {
    const m = state.mission;
    if (m.isAmphibiousDefense) {
        const focusTarget = m.defenseFocus ? { x: m.defenseFocus.x, y: m.defenseFocus.y } : { x: m.extraction.x, y: m.extraction.y };
        const curAlive = state.enemies.filter(e => e.alive).length;
        if (curAlive >= (m.isMultiFrontAmphibious ? 56 : 42)) return;
        if (m.isMultiFrontAmphibious) {
            const northBeaches = [{ x: 1840, y: 1200 }, { x: 2980, y: 920 }, { x: 4220, y: 960 }, { x: 5480, y: 1240 }];
            const southBeaches = [{ x: 1980, y: 2480 }, { x: 3260, y: 2620 }, { x: 4580, y: 2920 }, { x: 5760, y: 3080 }];
            // 4 High-Speed Assault Boats (2 North + 2 South)
            for (let b = 0; b < 4; b++) {
                const isNorth = b % 2 === 0;
                const bt = isNorth ? northBeaches[(waveNum + b) % northBeaches.length] : southBeaches[(waveNum + b) % southBeaches.length];
                const sx = clamp(bt.x + (Math.random() - 0.5) * 420, 400, WORLD_W - 400);
                const sy = isNorth ? (160 + Math.random() * 240) : (WORLD_H - 180 - Math.random() * 240);
                const sb = createEnemyRuntime({
                    id: `sb35_w${waveNum}_${state.defenseSpawnSeq++}`,
                    role: 'speed_boat', name: `XUỒNG CAO TỐC ${isNorth ? 'BẮC' : 'NAM'} #${waveNum}`,
                    x: sx, y: sy, hp: 240, cargoTroops: 3, beachTarget: bt,
                    visionRange: 330, fov: 1.2, patrol: [bt], lookAngle: Math.atan2(bt.y - sy, bt.x - sx)
                }, state.defenseSpawnSeq, state.diff);
                sb.intelTimer = 18;
                state.enemies.push(sb);
            }
            // 3 Amphibious ZBD-05s from North & South
            for (let z = 0; z < 3; z++) {
                const isNorth = (waveNum + z) % 2 === 0;
                const bt = isNorth ? northBeaches[(waveNum + z) % northBeaches.length] : southBeaches[(waveNum + z) % southBeaches.length];
                const zx = clamp(bt.x + (Math.random() - 0.5) * 320, 500, WORLD_W - 500);
                const zy = isNorth ? (200 + Math.random() * 220) : (WORLD_H - 220 - Math.random() * 220);
                const az = createEnemyRuntime({
                    id: `azbd35_w${waveNum}_${state.defenseSpawnSeq++}`,
                    role: 'amphib_zbd', name: `ZBD-05 LỘI NƯỚC ${isNorth ? 'BẮC' : 'NAM'}`,
                    x: zx, y: zy, hp: 540, visionRange: 320, fov: 1.2,
                    patrol: [bt, { x: focusTarget.x + (Math.random() - 0.5) * 240, y: focusTarget.y + (Math.random() - 0.5) * 160 }],
                    lookAngle: Math.atan2(bt.y - zy, bt.x - zx)
                }, state.defenseSpawnSeq, state.diff);
                az.intelTimer = 18;
                state.enemies.push(az);
            }
            // Every wave launches 1 Heavy Landing Ship (2 on wave 3, 5, 7...!)
            const lstCnt = waveNum >= 3 && waveNum % 2 === 1 ? 2 : 1;
            for (let l = 0; l < lstCnt; l++) {
                const isNorth = (waveNum + l) % 2 === 0;
                const bt = isNorth ? { x: 2780 + Math.random() * 1800, y: 940 } : { x: 3040 + Math.random() * 2000, y: 2860 };
                const lx = bt.x + (Math.random() - 0.5) * 260;
                const ly = isNorth ? 190 : (WORLD_H - 210);
                const lst = createEnemyRuntime({
                    id: `lst35_w${waveNum}_${state.defenseSpawnSeq++}`,
                    role: 'landing_ship', name: `TÀU ĐỔ BỘ ${isNorth ? 'BẮC' : 'NAM'} #${waveNum} (6 XE ZBD!)`,
                    x: lx, y: ly, hp: 1550, cargoZbd: 6, beachTarget: bt,
                    visionRange: 390, fov: 1.3, patrol: [bt], lookAngle: Math.atan2(bt.y - ly, bt.x - lx)
                }, state.defenseSpawnSeq, state.diff);
                lst.intelTimer = 30;
                state.enemies.push(lst);
            }
            sfx.alarm();
            showToast(`🚨 ĐỢT ĐỔ BỘ KÉP BẮC–NAM #${waveNum}: ${lstCnt} TÀU ĐỔ BỘ (CHỞ ${lstCnt * 6} ZBD) + 3 ZBD LỘI NƯỚC + 4 XUỒNG CAO TỐC!`, 'red');
            return;
        }
        // 1) Spawn 3-4 High-Speed Assault Boats from NW Ocean
        const boatCount = Math.min(4, 2 + Math.floor(waveNum / 2));
        const beachSpots = [{ x: 1460, y: 1060 }, { x: 1760, y: 970 }, { x: 2060, y: 990 }, { x: 2340, y: 1010 }];
        for (let b = 0; b < boatCount; b++) {
            const sx = 180 + Math.random() * 680, sy = 140 + Math.random() * 520;
            const bt = beachSpots[(waveNum + b) % beachSpots.length];
            const sb = createEnemyRuntime({
                id: `sb_w${waveNum}_${state.defenseSpawnSeq++}`,
                role: 'speed_boat', name: `XUỒNG CAO TỐC ĐỢT ${waveNum}`,
                x: sx, y: sy, hp: 220, cargoTroops: 3, beachTarget: bt,
                visionRange: 320, fov: 1.2, patrol: [bt], lookAngle: Math.atan2(bt.y - sy, bt.x - sx)
            }, state.defenseSpawnSeq, state.diff);
            sb.intelTimer = 15;
            state.enemies.push(sb);
        }
        // 2) Spawn 2 Amphibious ZBD-05 APCs swimming from NW Ocean
        for (let z = 0; z < 2; z++) {
            const zx = 240 + Math.random() * 560, zy = 200 + Math.random() * 440;
            const bt = beachSpots[(waveNum + z + 1) % beachSpots.length];
            const az = createEnemyRuntime({
                id: `azbd_w${waveNum}_${state.defenseSpawnSeq++}`,
                role: 'amphib_zbd', name: `ZBD-05 LỘI NƯỚC ĐỢT ${waveNum}`,
                x: zx, y: zy, hp: 480, visionRange: 310, fov: 1.2,
                patrol: [bt, { x: focusTarget.x + (Math.random() - 0.5) * 180, y: focusTarget.y + (Math.random() - 0.5) * 180 }],
                lookAngle: Math.atan2(bt.y - zy, bt.x - zx)
            }, state.defenseSpawnSeq, state.diff);
            az.intelTimer = 15;
            state.enemies.push(az);
        }
        // 3) Every even wave (or wave 2, 4, 6...), launch a MASSIVE ENEMY LANDING SHIP carrying 6 ZBD-05s!
        if (waveNum % 2 === 0) {
            const lx = 220 + Math.random() * 260, ly = 190 + Math.random() * 220;
            const bt = { x: 1680 + Math.random() * 340, y: 970 };
            const lst = createEnemyRuntime({
                id: `lst_w${waveNum}_${state.defenseSpawnSeq++}`,
                role: 'landing_ship', name: `TÀU ĐỔ BỘ HẠNG NẶNG #${waveNum} (CHỞ 6 XE ZBD!)`,
                x: lx, y: ly, hp: 1350, cargoZbd: 6, beachTarget: bt,
                visionRange: 380, fov: 1.3, patrol: [bt], lookAngle: Math.atan2(bt.y - ly, bt.x - lx)
            }, state.defenseSpawnSeq, state.diff);
            lst.intelTimer = 30;
            state.enemies.push(lst);
            sfx.alarm();
            showToast(`🚨 CẢNH BÁO ĐỢT ${waveNum}: TÀU ĐỔ BỘ (CHỞ 6 XE ZBD-05) + ${boatCount} XUỒNG CAO TỐC TẤN CÔNG TỪ TÂY BẮC!`, 'red');
        } else {
            sfx.alarm();
            showToast(`🌊 ĐỢT ĐỔ BỘ #${waveNum} (TÂY BẮC): 2 ZBD-05 LỘI NƯỚC & ${boatCount} XUỒNG CAO TỐC ĐANG LAO VÀO BỜ!`, 'red');
        }
        return;
    }
    const spawns = m.waveSpawns || [{ x: 100, y: 100, dir: 'BẮC' }];
    const count = Math.min(12, 4 + Math.floor(waveNum * 1.4) + (currentDifficulty === 'nightmare' ? 2 : 0));
    const aliveCap = 36;
    const curAlive = state.enemies.filter(e => e.alive && !e.moleDisguised).length;
    const toSpawn = Math.max(0, Math.min(count, aliveCap - curAlive));
    if (toSpawn <= 0) return;

    const focusTarget = state.defenseVip
        ? { x: state.defenseVip.x, y: state.defenseVip.y }
        : { x: m.extraction.x, y: m.extraction.y };

    for (let i = 0; i < toSpawn; i++) {
        const sp = spawns[(waveNum + i) % spawns.length];
        const ox = clamp(sp.x + (Math.random() - 0.5) * 90, 60, WORLD_W - 60);
        const oy = clamp(sp.y + (Math.random() - 0.5) * 90, 60, WORLD_H - 60);
        let role = 'rifle';
        const r = Math.random();
        if (m.hasBombers && r < 0.24) role = 'bomber';
        else if (m.hasBreachAt && r < 0.42) role = 'at';
        else if (waveNum >= 2 && r < 0.56) role = 'heavy';
        else if (waveNum >= 2 && r < 0.70) role = 'sniper';
        else if (waveNum >= 3 && r < 0.78) role = 'at';

        const baseHp = role === 'heavy' ? 195 : (role === 'at' ? 125 : (role === 'bomber' ? 88 : (role === 'sniper' ? 95 : 100)));
        const hp = Math.round(baseHp * (state.diff.enemyHpMult || 1));
        const vr = role === 'sniper' ? 370 : (role === 'at' ? 290 : (role === 'bomber' ? 300 : 245));
        const ang = Math.atan2(focusTarget.y - oy, focusTarget.x - ox);
        const spawned = createEnemyRuntime({
            id: `def_${waveNum}_${state.defenseSpawnSeq++}`,
            role, x: ox, y: oy, hp, visionRange: vr, fov: 1.25, lookAngle: ang,
            patrol: [{ x: ox, y: oy }, { x: focusTarget.x + (Math.random() - 0.5) * 80, y: focusTarget.y + (Math.random() - 0.5) * 80 }]
        }, state.defenseSpawnSeq, state.diff);
        spawned.alertState = 'investigate';
        spawned.suspicion = 65;
        spawned.investigatePos = { x: focusTarget.x + (Math.random() - 0.5) * 60, y: focusTarget.y + (Math.random() - 0.5) * 60 };
        spawned.investigateTimer = 28;
        spawned.intelTimer = 8;
        if (role === 'bomber') spawned.speed = 116;
        state.enemies.push(spawned);
    }
    sfx.alarm();
    if (state.defenseType === 'waves') {
        showToast(`🌊 ĐỢT TẤN CÔNG ${waveNum}/${state.defenseTotalWaves}: ${toSpawn} quân địch đổ bộ từ tứ phía!`, 'red');
    } else {
        showToast(`🌊 ĐỢT ĐỊCH #${waveNum}: ${toSpawn} phiến quân đang tràn vào căn cứ!`, 'red');
    }
}

function updateDefense(dt) {
    // 1. Bribed Local Police Mole betrayal check (OP-19)
    for (const e of state.enemies) {
        if (e.alive && e.moleDisguised && e.betrayAt > 0 && state.time >= e.betrayAt) {
            e.moleDisguised = false;
            e.alertState = 'combat';
            e.suspicion = 100;
            sfx.alarm();
            addFloatingText(e.x, e.y - 26, '⚠️ NỘI GIÁN PHẢN BỘI!', '#ef4444');
            showToast(`🚨 ${e.name || 'Cảnh sát địa phương'} ĐÃ PHẢN BỘI — nổ súng ngay trong căn cứ!`, 'red');
            state.effects.push({ type: 'noise', x: e.x, y: e.y, r: 10, maxR: 220, life: 0.85, maxLife: 0.85, color: 'rgba(239,68,68,0.9)' });
        }
    }

    // 1b. Amphibious Landing Ships & Speedboats beaching logic (OP-31 Chiến Dịch A5!)
    if (state.mission.isAmphibiousDefense) {
        const hqPt = { x: state.mission.extraction.x, y: state.mission.extraction.y };
        for (const e of [...state.enemies]) {
            if (!e.alive || e.deployedCargo || !e.beachTarget) continue;
            const dBeach = dist(e.x, e.y, e.beachTarget.x, e.beachTarget.y);
            if (e.role === 'landing_ship' && dBeach < 92) {
                e.deployedCargo = true;
                const zCount = e.cargoZbd || 6;
                sfx.alarm();
                addFloatingText(e.x, e.y - 44, `🚨 ĐỔ BỘ ${zCount} XE ZBD-05!`, '#ef4444');
                showToast(`🚨 TÀU ĐỔ BỘ ĐỊCH ĐÃ CẬP BỜ TÂY BẮC — ${zCount} XE BỌC THÉP ZBD-05 ĐÃ TRÀN LÊN ĐẢO!`, 'red');
                for (let z = 0; z < zCount; z++) {
                    const ox = e.beachTarget.x + (z - 2.5) * 58;
                    const dirSign = (hqPt.y >= e.beachTarget.y) ? 1 : -1;
                    const oy = e.beachTarget.y + dirSign * (85 + (z % 2) * 48);
                    const zbd = createEnemyRuntime({
                        id: `zbd_lst_${state.defenseSpawnSeq++}`,
                        role: 'apc', name: `XE BỌC THÉP ZBD-05 (ĐỔ BỘ #${z + 1})`,
                        x: ox, y: oy, hp: 520, visionRange: 315, fov: 1.2,
                        patrol: [{ x: ox, y: oy + 120 }, { x: hqPt.x + (Math.random() - 0.5) * 220, y: hqPt.y + (Math.random() - 0.5) * 180 }],
                        lookAngle: Math.PI / 2
                    }, state.defenseSpawnSeq, state.diff);
                    zbd.alertState = 'investigate';
                    zbd.investigatePos = { x: hqPt.x + (Math.random() - 0.5) * 180, y: hqPt.y + (Math.random() - 0.5) * 180 };
                    zbd.investigateTimer = 45;
                    zbd.intelTimer = 18;
                    state.enemies.push(zbd);
                }
            } else if (e.role === 'speed_boat' && dBeach < 95) {
                e.deployedCargo = true;
                const tCount = e.cargoTroops || 3;
                addFloatingText(e.x, e.y - 28, `🚤 ĐỔ ${tCount} LÍNH THỦY ĐÁNH BỘ!`, '#fb923c');
                const roles = ['rifle', 'heavy', 'at'];
                for (let t = 0; t < tCount; t++) {
                    const rRole = roles[t % roles.length];
                    const ox = e.beachTarget.x + (t - 1) * 42;
                    const dirSign = (hqPt.y >= e.beachTarget.y) ? 1 : -1;
                    const oy = e.beachTarget.y + dirSign * 78;
                    const marine = createEnemyRuntime({
                        id: `mar_sb_${state.defenseSpawnSeq++}`,
                        role: rRole, x: ox, y: oy,
                        hp: rRole === 'heavy' ? 205 : (rRole === 'at' ? 135 : 110),
                        visionRange: rRole === 'at' ? 290 : 255, fov: 1.2,
                        patrol: [{ x: ox, y: oy + 100 }, { x: hqPt.x + (Math.random() - 0.5) * 200, y: hqPt.y + (Math.random() - 0.5) * 200 }],
                        lookAngle: Math.PI / 2
                    }, state.defenseSpawnSeq, state.diff);
                    marine.alertState = 'investigate';
                    marine.investigatePos = { x: hqPt.x + (Math.random() - 0.5) * 160, y: hqPt.y + (Math.random() - 0.5) * 160 };
                    marine.investigateTimer = 40;
                    state.enemies.push(marine);
                }
            }
        }
    }

    // 2. Wave spawner
    state.defenseWaveTimer -= dt;
    if (state.defenseType === 'waves') {
        if (state.defenseWaveTimer <= 0 && state.defenseWave < state.defenseTotalWaves) {
            state.defenseWave++;
            spawnDefenseWave(state.defenseWave);
            state.defenseWaveTimer = state.mission.waveInterval || 34;
        }
    } else if (state.defenseType === 'survive') {
        if (state.defenseWaveTimer <= 0 && state.time < state.defenseSurviveTarget - 5) {
            state.defenseWave++;
            spawnDefenseWave(state.defenseWave);
            state.defenseWaveTimer = Math.max(14, (state.mission.waveInterval || 22) - Math.min(6, state.defenseWave * 0.5));
        }
    }

    // 3. VIP capture check (OP-17)
    if (state.defenseVip && !state.defenseVip.abducted) {
        const vip = state.defenseVip;
        const capturer = state.enemies.find(e => e.alive && !e.moleDisguised && dist(e.x, e.y, vip.x, vip.y) < 52);
        if (capturer) {
            const prevFloor = Math.floor(vip.captureProgress);
            vip.captureProgress += dt;
            if (Math.floor(vip.captureProgress) > prevFloor && prevFloor % 2 === 0) {
                sfx.alarm();
                showToast('🚨 CẢNH BÁO: Địch đang bắt cóc YẾU NHÂN tại Dinh thự!', 'red');
            }
            if (vip.captureProgress >= vip.maxCapture) {
                vip.abducted = true;
                showToast('💀 YẾU NHÂN ĐÃ BỊ BẮT CÓC! Nhiệm vụ thất bại!', 'red');
                endGame(false);
            }
        } else if (vip.captureProgress > 0) {
            vip.captureProgress = Math.max(0, vip.captureProgress - dt * 0.8);
        }
    }
}

function updateSharks(dt) {
    for (const sh of (state.sharks || [])) {
        if (!sh.alive) continue;
        if (sh.biteCd > 0) sh.biteCd = Math.max(0, sh.biteCd - dt);
        // Check for swimming prey nearby -> lunge toward swimmer!
        let prey = null, bestD = 155;
        for (const u of state.squad) {
            if (u.alive && !u.isVehicle && u.isSwimming) {
                const d = dist(sh.x, sh.y, u.x, u.y);
                if (d < bestD) { bestD = d; prey = u; }
            }
        }
        if (prey) {
            const ang = Math.atan2(prey.y - sh.y, prey.x - sh.x);
            sh.angle = ang;
            sh.x += Math.cos(ang) * (sh.speed * 1.38) * dt;
            sh.y += Math.sin(ang) * (sh.speed * 1.38) * dt;
            if (bestD < 32 && sh.biteCd <= 0) {
                sh.biteCd = 0.85;
                prey.hp = Math.max(0, prey.hp - 44);
                sfx.enemyShot();
                addFloatingText(prey.x, prey.y - 24, '🦈 CÁ MẬP CẮN -44!', '#ef4444');
                showToast(`🦈 ${prey.name} bị CÁ MẬP tấn công dưới sông! Hãy bắn cá mập trước hoặc chờ nó bơi xa!`, 'red');
                if (prey.hp <= 0) {
                    prey.alive = false; prey.bodyStatus = 'fallen';
                    addFloatingText(prey.x, prey.y - 28, '💀 HY SINH!', '#ef4444');
                }
                updateHUD();
            }
        } else if (sh.path && sh.path.length >= 2) {
            const tgt = sh.path[sh.segIdx];
            const d = dist(sh.x, sh.y, tgt.x, tgt.y);
            if (d < 18) {
                if (sh.loop) {
                    sh.segIdx = (sh.segIdx + 1) % sh.path.length;
                } else {
                    sh.segIdx += sh.dir;
                    if (sh.segIdx >= sh.path.length) { sh.segIdx = Math.max(0, sh.path.length - 2); sh.dir = -1; }
                    else if (sh.segIdx < 0) { sh.segIdx = Math.min(sh.path.length - 1, 1); sh.dir = 1; }
                }
            } else {
                const ang = Math.atan2(tgt.y - sh.y, tgt.x - sh.x);
                const nx = clamp(sh.x + Math.cos(ang) * sh.speed * dt, 38, WORLD_W - 38);
                const ny = clamp(sh.y + Math.sin(ang) * sh.speed * dt, 38, WORLD_H - 38);
                const hitsShallow = state.mission.shallowFord && dist(nx, ny, state.mission.shallowFord.x, state.mission.shallowFord.y) < (state.mission.shallowFord.r + 14);
                if (hitsShallow && !sh.loop) {
                    sh.dir = -sh.dir;
                    sh.segIdx = clamp(sh.segIdx + sh.dir, 0, sh.path.length - 1);
                    sh.angle = ang + Math.PI;
                } else {
                    sh.angle = ang;
                    sh.x = nx; sh.y = ny;
                }
            }
        }
    }
}

function drawSharks() {
    const now = performance.now();
    for (const sh of (state.sharks || [])) {
        if (!sh.alive) continue;
        if (state.fogEnabled && !isPointRevealed(sh.x, sh.y)) continue;
        if (isPointOnBridge(state.mission, sh.x, sh.y)) continue;
        const wag = Math.sin(now * 0.011 + sh.x * 0.05) * 4;
        ctx.save(); ctx.translate(sh.x, sh.y); ctx.rotate(sh.angle);
        // Trailing V-wake water ripples
        ctx.strokeStyle = 'rgba(207, 250, 254, 0.34)'; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(4, 0); ctx.lineTo(-24, -12);
        ctx.moveTo(4, 0); ctx.lineTo(-24, 12);
        ctx.stroke();
        // Underwater dark shark body silhouette
        ctx.fillStyle = 'rgba(15, 28, 36, 0.72)';
        ctx.beginPath();
        ctx.moveTo(18, 0);
        ctx.quadraticCurveTo(4, -8, -14, -3 + wag * 0.3);
        ctx.lineTo(-23, -8 + wag);
        ctx.lineTo(-18, wag * 0.6);
        ctx.lineTo(-23, 8 + wag);
        ctx.lineTo(-14, 3 + wag * 0.3);
        ctx.quadraticCurveTo(4, 8, 18, 0);
        ctx.closePath(); ctx.fill();
        // Pectoral fins
        ctx.beginPath(); ctx.moveTo(4, -5); ctx.lineTo(-4, -14); ctx.lineTo(-5, -4); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(4, 5); ctx.lineTo(-4, 14); ctx.lineTo(-5, 4); ctx.closePath(); ctx.fill();
        // Dorsal fin breaking the surface
        ctx.fillStyle = '#334155'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(-5, -3); ctx.lineTo(-7, 0); ctx.lineTo(-5, 3); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();
        // Label & HP bar if damaged
        ctx.save();
        ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('🦈 CÁ MẬP', sh.x, sh.y - 16);
        if (sh.hp < sh.maxHp) {
            ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(sh.x - 14, sh.y + 13, 28, 3.5);
            ctx.fillStyle = '#38bdf8'; ctx.fillRect(sh.x - 14, sh.y + 13, 28 * (sh.hp / sh.maxHp), 3.5);
        }
        ctx.restore();
    }
}

function closestPointOnSeg(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1;
    const lenSq = dx * dx + dy * dy || 1;
    const t = clamp(((px - x1) * dx + (py - y1) * dy) / lenSq, 0, 1);
    return { x: x1 + t * dx, y: y1 + t * dy };
}

function isSpotMovable(x, y, allowWater = false) {
    if (!canMoveTo(x, y, 12, allowWater)) return false;
    // Verify at least 1 nearby step is also free so unit can NEVER get boxed in a micro-corner!
    const dirs = [[14, 0], [-14, 0], [0, 14], [0, -14], [10, 10], [-10, 10], [10, -10], [-10, -10]];
    return dirs.some(([dx, dy]) => canMoveTo(x + dx, y + dy, 11, allowWater));
}

function findSafeVaultSpot(px, py, nx, ny, txDir, tyDir, wall, excludeSpot = null) {
    const dists = [28, 34, 42, 52, 64, 78];
    const tangents = excludeSpot ? [18, -18, 30, -30, 0, 44, -44] : [0, 16, -16, 28, -28, 42, -42];
    for (const allowWater of [false, true]) {
        for (const d of dists) {
            for (const t of tangents) {
                const cx = clamp(px + nx * d + txDir * t, 24, WORLD_W - 24);
                const cy = clamp(py + ny * d + tyDir * t, 24, WORLD_H - 24);
                if (wall && pointToSegDist(cx, cy, wall.x1, wall.y1, wall.x2, wall.y2) < 19) continue;
                if (excludeSpot && dist(cx, cy, excludeSpot.x, excludeSpot.y) < 14) continue;
                if (isSpotMovable(cx, cy, allowWater)) return { x: cx, y: cy };
            }
        }
    }
    return null;
}

function nudgeUnitOutOfWall(u) {
    if (!u || !u.alive || u.isVehicle || canMoveTo(u.x, u.y, 11, true)) return;
    for (let r = 10; r <= 60; r += 8) {
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            const cx = clamp(u.x + Math.cos(a) * r, 24, WORLD_W - 24);
            const cy = clamp(u.y + Math.sin(a) * r, 24, WORLD_H - 24);
            if (isSpotMovable(cx, cy, true)) { u.x = cx; u.y = cy; return; }
        }
    }
}

function findWallBoostOpportunity(u) {
    if (!u || !u.alive || u.isVehicle || u.isSwimming) return null;
    if (u.onRoof) return { mode: 'breach_roof' };

    // Find closest alive infantry teammate within generous 155px (prefer another selected unit!)
    const buddies = state.squad
        .filter(s => s.alive && !s.isVehicle && !s.isSwimming && s.id !== u.id && dist(u.x, u.y, s.x, s.y) <= 155)
        .sort((a, b) => {
            const aSel = (state.selectedIds && state.selectedIds.includes(a.id)) ? -40 : 0;
            const bSel = (state.selectedIds && state.selectedIds.includes(b.id)) ? -40 : 0;
            return (dist(u.x, u.y, a.x, a.y) + aSel) - (dist(u.x, u.y, b.x, b.y) + bSel);
        });
    if (buddies.length === 0) return { mode: 'need_buddy' };
    const buddy = buddies[0];

    // Find nearest climbable wall within generous 88px (skip fences if a climbable wall exists)
    let bestW = null, bestD = 88, nearestFence = null, bestFenceD = 64;
    for (const w of state.walls) {
        if (!w.blocksMove) continue;
        const d = pointToSegDist(u.x, u.y, w.x1, w.y1, w.x2, w.y2);
        if (w.type === 'fence') {
            if (d < bestFenceD) { bestFenceD = d; nearestFence = w; }
        } else if (d < bestD) {
            bestD = d; bestW = w;
        }
    }
    if (!bestW) {
        if (nearestFence) return { mode: 'fence_blocked', wall: nearestFence };
        return { mode: 'need_wall' };
    }

    // Compute closest point ON the wall and unit normal pointing FROM u ACROSS the wall
    const cp = closestPointOnSeg(u.x, u.y, bestW.x1, bestW.y1, bestW.x2, bestW.y2);
    const wx = bestW.x2 - bestW.x1, wy = bestW.y2 - bestW.y1;
    const wLen = Math.hypot(wx, wy) || 1;
    const txDir = wx / wLen, tyDir = wy / wLen;
    let nx = -tyDir, ny = txDir;
    if ((cp.x - u.x) * nx + (cp.y - u.y) * ny < 0) { nx = -nx; ny = -ny; }

    const spotU = findSafeVaultSpot(cp.x, cp.y, nx, ny, txDir, tyDir, bestW, null);
    if (!spotU) return { mode: 'landing_blocked', wall: bestW };
    const spotBuddy = findSafeVaultSpot(cp.x, cp.y, nx, ny, txDir, tyDir, bestW, spotU) || spotU;

    return { mode: 'vault', wall: bestW, buddy, cp, nx, ny, spotU, spotBuddy };
}

function attemptWallBoostOrRoofBreach(u) {
    if (!u || !u.alive || u.isVehicle || u.isSwimming) return false;
    const opp = findWallBoostOpportunity(u);
    if (!opp) return false;

    // Case 1: Already on a roof -> Breach roof hatch & drop inside safely!
    if (opp.mode === 'breach_roof') {
        u.onRoof = false;
        nudgeUnitOutOfWall(u);
        sfx.explosion(0.45);
        state.effects.push({ type: 'noise', x: u.x, y: u.y, r: 8, maxR: 130, life: 0.6, maxLife: 0.6, color: 'rgba(251,191,36,0.75)' });
        addFloatingText(u.x, u.y - 26, '💥 PHÁ NÓC TRÈO XUỐNG!', '#fbbf24');
        for (const ally of state.squad) {
            if (ally.alive && ally.id !== u.id && ally.onRoof && dist(u.x, u.y, ally.x, ally.y) <= 130) {
                ally.onRoof = false;
                nudgeUnitOutOfWall(ally);
                addFloatingText(ally.x, ally.y - 22, '🪢 TUỘT XUỐNG!', '#38bdf8');
            }
        }
        showToast(`💥 ${u.name} đã phá nóc nhà tuột thẳng vào bên trong!`, 'emerald');
        updateHUD();
        return true;
    }

    if (opp.mode === 'need_buddy') {
        showToast('🧗 Cần có ít nhất 1 đồng đội đứng trong vòng 155m để công kênh vượt tường!', 'amber');
        return false;
    }
    if (opp.mode === 'fence_blocked') {
        sfx.click();
        addFloatingText(u.x, u.y - 24, '⚠️ DÂY THÉP GAI!', '#ef4444');
        showToast('⚠️ Bức tường này có DÂY THÉP GAI — không thể trèo qua!', 'red');
        return false;
    }
    if (opp.mode === 'need_wall') {
        showToast('🧗 Hãy đưa đặc nhiệm lại gần tường (trong 88m) — tường sẽ phát sáng xanh khi sẵn sàng bấm B!', 'amber');
        return false;
    }
    if (opp.mode === 'landing_blocked') {
        showToast('⚠️ Phía bên kia tường bị kẹt góc/vật cản — hãy dịch sang đoạn tường thoáng hơn một chút!', 'amber');
        return false;
    }

    const { buddy, spotU, spotBuddy } = opp;
    const inBuilding = (state.mission.floors || []).some(fl => spotU.x >= fl.x && spotU.x <= fl.x + fl.w && spotU.y >= fl.y && spotU.y <= fl.y + fl.h)
        || (state.mission.hqBuilding && spotU.x >= state.mission.hqBuilding.x && spotU.x <= state.mission.hqBuilding.x + state.mission.hqBuilding.w && spotU.y >= state.mission.hqBuilding.y && spotU.y <= state.mission.hqBuilding.y + state.mission.hqBuilding.h);

    u.x = spotU.x; u.y = spotU.y; u.waypoints = [];
    buddy.x = spotBuddy.x; buddy.y = spotBuddy.y; buddy.waypoints = [];
    nudgeUnitOutOfWall(u);
    nudgeUnitOutOfWall(buddy);
    sfx.click();

    if (inBuilding) {
        u.onRoof = true; buddy.onRoof = true;
        addFloatingText(u.x, u.y - 26, '🏠 LÊN NÓC NHÀ! (+25% TẦM)', '#38bdf8');
        showToast(`🧗 ${u.name} & ${buddy.name} đã công kênh lên NÓC NHÀ! Bấm B lần nữa để phá nóc tuột xuống!`, 'cyan');
    } else {
        addFloatingText(u.x, u.y - 26, '🧗 VƯỢT TƯỜNG THÀNH CÔNG!', '#34d399');
        showToast(`🧗 ${u.name} & ${buddy.name} đã công kênh vượt tường an toàn!`, 'emerald');
    }
    updateHUD();
    return true;
}
function updateEnemies(dt) {
    if (state.mission && state.mission.isTrainingRange) {
        state.alarmsCount = 0;
        for (const e of state.enemies) {
            if (e.intelTimer > 0) e.intelTimer = Math.max(0, e.intelTimer - dt);
            e.suspicion = 0; e.alertState = 'idle'; e.investigateTimer = 0;
            // Glide moving rail Bia Số 4 targets smoothly (pausing safely while target-setter soldier is on the range!)
            if (e.alive && e.isMovingTarget && !(e.isAtTankTarget ? state.tb1AtCeasefire : state.tb1RangeCeasefire) && e.railSpeed > 0 && e.railMinX !== undefined && e.railMaxX !== undefined) {
                e.x += e.railSpeed * (e.railDir || 1) * dt;
                if (e.x >= e.railMaxX) { e.x = e.railMaxX; e.railDir = -1; }
                else if (e.x <= e.railMinX) { e.x = e.railMinX; e.railDir = 1; }
            }
        }
        return;
    }
    const supStealthMult = state.mission.isTutorial ? 1 : Math.max(0.65, 1 - profile.upgrades.suppressor * 0.1);
    for (const e of state.enemies) {
        if (e.intelTimer > 0) e.intelTimer = Math.max(0, e.intelTimer - dt);
        if (!e.alive) { e._vx = 0; e._vy = 0; continue; }
        if (dt > 0.0001 && e._prevX !== undefined) {
            e._vx = lerp(e._vx || 0, (e.x - e._prevX) / dt, 0.35);
            e._vy = lerp(e._vy || 0, (e.y - e._prevY) / dt, 0.35);
        }
        e._prevX = e.x; e._prevY = e.y;
        if (e.empTimer > 0) { e.empTimer = Math.max(0, e.empTimer - dt); continue; }
        if (e.fireCd > 0) e.fireCd = Math.max(0, e.fireCd - dt);

        // Passive live-fire training dummy targets on TB1 (take full damage & ERA hits, never shoot back)
        if (e.isDummyTarget) {
            if (e.isMovingTarget && e.railSpeed > 0 && e.railMinX !== undefined && e.railMaxX !== undefined) {
                e.x += e.railSpeed * (e.railDir || 1) * dt;
                if (e.x >= e.railMaxX) { e.x = e.railMaxX; e.railDir = -1; }
                else if (e.x <= e.railMinX) { e.x = e.railMinX; e.railDir = 1; }
            }
            continue;
        }

        // Disguised police moles patrol peacefully inside base until betrayal time
        if (e.moleDisguised) {
            if (e.patrol && e.patrol.length > 1) {
                const wp = e.patrol[e.patrolIdx % e.patrol.length];
                const d = dist(e.x, e.y, wp.x, wp.y);
                if (d < 8) { e.patrolIdx = (e.patrolIdx + 1) % e.patrol.length; }
                else {
                    const ang = Math.atan2(wp.y - e.y, wp.x - e.x);
                    e.angle = ang;
                    e.x += Math.cos(ang) * 34 * dt;
                    e.y += Math.sin(ang) * 34 * dt;
                }
            }
            continue;
        }

        // Suicide Bomber AI: sprints relentlessly toward nearest squad unit or weak_wall & detonates!
        if (e.role === 'bomber') {
            let targetU = null, bestD = Infinity;
            for (const u of state.squad) {
                if (!u.alive) continue;
                const d = dist(e.x, e.y, u.x, u.y);
                if (d < bestD) { bestD = d; targetU = u; }
            }
            if (targetU) {
                const ang = Math.atan2(targetU.y - e.y, targetU.x - e.x);
                e.angle = ang; e.alertState = 'combat';
                const step = (e.speed || 116) * dt;
                const nx = e.x + Math.cos(ang) * step, ny = e.y + Math.sin(ang) * step;
                // Check if blocked by a weak_wall -> blow it open!
                let hitWeak = null;
                for (const w of state.walls) {
                    if (w.type === 'weak_wall' && pointToSegDist(nx, ny, w.x1, w.y1, w.x2, w.y2) < 22) { hitWeak = w; break; }
                }
                if (bestD < 36 || hitWeak) {
                    e.alive = false; e.hp = 0;
                    addFloatingText(e.x, e.y - 22, '💣 CẢM TỬ PHÁT NỔ!', '#ef4444');
                    triggerHeavyBlast(e.x, e.y, 108, 115, 420, true, false);
                    continue;
                }
                if (canMoveTo(nx, ny, 12)) { e.x = nx; e.y = ny; }
                else if (canMoveTo(nx, e.y, 12)) { e.x = nx; }
                else if (canMoveTo(e.x, ny, 12)) { e.y = ny; }
            }
            continue;
        }

        if (state.diff.corpseDetect && e.alertState === 'patrol') {
            for (const dead of state.enemies) {
                if (dead.alive || dead.corpseFound) continue;
                const d = dist(e.x, e.y, dead.x, dead.y);
                if (d < e.visionRange * 0.82) {
                    const ang = Math.atan2(dead.y - e.y, dead.x - e.x);
                    if (Math.abs(normAngle(ang - e.angle)) <= e.fov * 0.55 && hasLineOfSight(e.x, e.y, dead.x, dead.y)) {
                        dead.corpseFound = true;
                        alertEnemyToPos(e, dead.x, dead.y, 75);
                        addFloatingText(e.x, e.y - 24, 'PHÁT HIỆN XÁC!', '#fb923c');
                        showToast('👁️ Địch phát hiện xác đồng đội và đang báo động truy lùng!', 'amber');
                        emitNoise(e.x, e.y, 240, 60, false);
                        break;
                    }
                }
            }
        }

        let spotted = null, closestD = Infinity;
        for (const u of state.squad) {
            if (!u.alive) continue;
            const d = dist(e.x, e.y, u.x, u.y);
            let effR = e.visionRange;
            if (u.isVehicle) { effR *= 1.18; } else if (u.stance === 'stealth') { effR *= (u.isScout ? 0.68 : 1.0) * (e.nvg ? (u.inCover ? 0.44 : 0.94) : (u.inCover ? 0.25 : 0.74)); if (u.id === 'medic') effR *= 0.88; }
            if (d > effR) continue;
            const ang = Math.atan2(u.y - e.y, u.x - e.x);
            if ((Math.abs(normAngle(ang - e.angle)) <= e.fov * 0.5 || d < 30) && hasLineOfSight(e.x, e.y, u.x, u.y, false, u.stance === 'stealth')) {
                if (d < closestD) { closestD = d; spotted = u; }
            }
        }

        if (spotted) {
            const moveMult = spotted.stance === 'fire' ? 1.35 : 1.0;
            const rate = (closestD < 95 ? 205 : 112) * state.diff.susMult * moveMult * supStealthMult;
            e.suspicion = Math.min(100, e.suspicion + rate * dt);
            e.targetAngle = Math.atan2(spotted.y - e.y, spotted.x - e.x);
            if (e.suspicion >= 100) {
                if (e.alertState !== 'combat') {
                    if (state.mission && state.mission.isTrainingRange) { e.suspicion = 0; continue; } e.alertState = 'combat'; state.alarmsCount++; sfx.alarm();
                    addFloatingText(e.x, e.y - 22, '! BÁO ĐỘNG !', '#ef4444');
                    emitNoise(e.x, e.y, 270, 82, false);
                    updateHUD();
                }
                e.investigatePos = { x: spotted.x, y: spotted.y }; e.investigateTimer = 9;
            } else if (e.suspicion > 28 && e.alertState === 'patrol') {
                e.alertState = 'investigate'; e.investigatePos = { x: spotted.x, y: spotted.y }; e.investigateTimer = 5.5;
            }
        } else if (e.alertState !== 'combat') {
            e.suspicion = Math.max(0, e.suspicion - 15 * dt);
        }

        if (e.jammedTimer > 0) e.jammedTimer = Math.max(0, e.jammedTimer - dt);
        if (e.role === 'officer' && e.alertState === 'combat' && !e.radioCalled && e.jammedTimer <= 0 && state.reinforcementWavesCalled < state.maxReinforcementWaves) {
            if (e.radioProgress === 0) {
                sfx.radioCall();
                addFloatingText(e.x, e.y - 28, '📡 GỌI TIẾP VIỆN!', '#f43f5e');
                showToast('📡 Sĩ quan địch đang gọi tiếp viện! Hạ gục hắn ngay!', 'red');
            }
            e.radioProgress += dt / state.diff.radioTime;
            if (e.radioProgress >= 1) {
                e.radioCalled = true; e.radioProgress = 1;
                spawnReinforcements(e.investigatePos ? e.investigatePos.x : e.x, e.investigatePos ? e.investigatePos.y : e.y);
            }
        }

        if (e.alertState === 'combat') {
            if (spotted) {
                e.angle = e.targetAngle;
                const fireDist = e.role === 'sniper' ? e.visionRange + 60 : e.visionRange + 45;
                if (e.fireCd <= 0 && closestD < fireDist) {
                    e.fireCd = e.role === 'turret' ? 0.24 : (e.role === 'robodog' ? 0.40 : ((e.role === 'patrol_boat' || e.role === 'speed_boat') ? 0.38 : (e.role === 'landing_ship' ? 0.55 : (e.role === 't90' ? 1.65 : ((e.role === 'apc' || e.role === 'amphib_zbd') ? 0.44 : (e.role === 'at' ? 2.4 : (e.role === 'boss' ? 0.58 : (e.role === 'sniper' ? 1.65 : (e.role === 'heavy' ? 0.72 : 0.85)))))))));
                    if (e.role === 'at') sfx.antiTankFire(); else if (e.role === 'sniper') sfx.sniperShot(); else sfx.enemyShot();
                    const shotAng = e.angle + (Math.random() - 0.5) * (e.role === 'sniper' ? 0.035 : (e.role === 'at' ? 0.05 : 0.13));
                    const bSpd = e.role === 'sniper' ? 960 : (e.role === 'at' ? 480 : 740);
                    state.bullets.push({
                        x: e.x + Math.cos(shotAng) * ((e.role === 'apc' || e.role === 'patrol_boat') ? 22 : 14), y: e.y + Math.sin(shotAng) * ((e.role === 'apc' || e.role === 'patrol_boat') ? 22 : 14),
                        vx: Math.cos(shotAng) * bSpd, vy: Math.sin(shotAng) * bSpd,
                        fromPlayer: false, isRocket: (e.role === 'at' || e.role === 't90'), blastR: e.role === 't90' ? 78 : 65,
                        damage: e.damage, life: e.role === 'at' ? 0.95 : 0.78,
                        color: e.role === 'at' ? '#fb923c' : (e.role === 'sniper' ? '#fb7185' : '#f87171')
                    });
                    state.effects.push({ type: 'muzzle', x: e.x + Math.cos(shotAng) * 15, y: e.y + Math.sin(shotAng) * 15, life: 0.08, maxLife: 0.08 });
                    if (!state.mission.isTutorial) emitNoise(e.x, e.y, 285, 70, false);
                }
            } else if (e.investigatePos) {
                const dInv = dist(e.x, e.y, e.investigatePos.x, e.investigatePos.y);
                // Smart Return-Fire Across Rivers / Long Range: if alerted & clear LOS to shooter within 620m, return suppressive fire while flanking!
                if (e.fireCd <= 0 && dInv <= 620 && e.role !== 'robodog' && hasLineOfSight(e.x, e.y, e.investigatePos.x, e.investigatePos.y)) {
                    const retAng = Math.atan2(e.investigatePos.y - e.y, e.investigatePos.x - e.x);
                    e.angle = retAng;
                    e.fireCd = e.role === 'turret' ? 0.30 : (e.role === 'sniper' ? 1.55 : (e.role === 'at' ? 2.5 : 0.95));
                    if (e.role === 'at') sfx.antiTankFire(); else if (e.role === 'sniper') sfx.sniperShot(); else sfx.enemyShot();
                    const shotAng = retAng + (Math.random() - 0.5) * (e.role === 'sniper' ? 0.045 : 0.14);
                    const bSpd = e.role === 'sniper' ? 980 : (e.role === 'at' ? 520 : 780);
                    state.bullets.push({
                        x: e.x + Math.cos(shotAng) * 15, y: e.y + Math.sin(shotAng) * 15,
                        vx: Math.cos(shotAng) * bSpd, vy: Math.sin(shotAng) * bSpd,
                        fromPlayer: false, isRocket: e.role === 'at', blastR: 65,
                        damage: Math.round(e.damage * 0.85), life: 0.92,
                        color: e.role === 'at' ? '#fb923c' : '#f87171'
                    });
                    state.effects.push({ type: 'muzzle', x: e.x + Math.cos(shotAng) * 15, y: e.y + Math.sin(shotAng) * 15, life: 0.08, maxLife: 0.08 });
                }
                moveEnemyToward(e, e.investigatePos.x, e.investigatePos.y, e.chaseSpeed, dt);
                e.investigateTimer -= dt;
                if (e.investigateTimer <= 0 || dInv < 18) { e.alertState = 'patrol'; e.suspicion = 30; e.investigatePos = null; e.detourPath = null; }
            }
        } else if (e.alertState === 'take_cover') {
            // Wounded enemy hit from beyond vision/range sprints to cover & radios for backup!
            if (e.coverPos) {
                const dCov = dist(e.x, e.y, e.coverPos.x, e.coverPos.y);
                if (dCov > 16) {
                    moveEnemyToward(e, e.coverPos.x, e.coverPos.y, e.chaseSpeed * 1.15, dt);
                } else if (e.lastHitFrom) {
                    e.angle = Math.atan2(e.lastHitFrom.y - e.y, e.lastHitFrom.x - e.x) + Math.sin(state.time * 3.2 + e.x) * 0.42;
                }
            }
            if (!e.coverCalled && e.jammedTimer <= 0) {
                e.coverRadioTimer = Math.max(0, (e.coverRadioTimer || 0) - dt);
                if (e.coverRadioTimer <= 0 && !(state.mission && state.mission.isTrainingRange)) {
                    e.coverCalled = true;
                    sfx.alarm();
                    addFloatingText(e.x, e.y - 30, '📡 ĐÃ GỌI CHI VIỆN!', '#ef4444');
                    const approxX = e.lastHitFrom ? clamp(e.lastHitFrom.x + (Math.random() - 0.5) * 130, 50, WORLD_W - 50) : e.x;
                    const approxY = e.lastHitFrom ? clamp(e.lastHitFrom.y + (Math.random() - 0.5) * 130, 50, WORLD_H - 50) : e.y;
                    let rallied = 0;
                    for (const ally of state.enemies) {
                        if (ally === e || !ally.alive || ally.moleDisguised || ally.role === 'turret') continue;
                        if (dist(e.x, e.y, ally.x, ally.y) <= 580 && ally.alertState !== 'combat') {
                            alertEnemyToPos(ally, approxX, approxY, 85);
                            rallied++;
                            if (rallied >= 5) break;
                        }
                    }
                    let spawnedWave = false;
                    if (state.mission.reinforcementSpawns && state.mission.reinforcementSpawns.length > 0 && state.reinforcementWavesCalled < state.maxReinforcementWaves) {
                        spawnReinforcements(approxX, approxY);
                        spawnedWave = true;
                    }
                    let launchedRecon = false;
                    if ((state.enemyReconCd || 0) <= 0 && e.lastHitFrom) {
                        state.enemyReconCd = 34;
                        state.enemyUavs.push({
                            x: e.x, y: e.y, cx: approxX, cy: approxY,
                            radius: 235, life: 12, deployDelay: 4.5, arriving: true,
                            orbitAngle: Math.atan2(approxY - e.y, approxX - e.x),
                            spottedCooldown: 0
                        });
                        const scoutDog = state.enemies.filter(d => d.alive && d.role === 'robodog' && (!d.empTimer || d.empTimer <= 0))
                            .sort((a, b) => dist(a.x, a.y, approxX, approxY) - dist(b.x, b.y, approxX, approxY))[0];
                        if (scoutDog) {
                            alertEnemyToPos(scoutDog, approxX, approxY, 100);
                            addFloatingText(scoutDog.x, scoutDog.y - 26, '🤖 CHÓ ROBOT TRUY DẤU!', '#fb923c');
                        }
                        launchedRecon = true;
                    }
                    const extra = spawnedWave ? 'Quân tiếp viện đã xuất kích!' : (launchedRecon ? 'UAV trinh sát địch đang cất cánh!' : `${rallied} đồng đội quanh đó đang kéo tới!`);
                    showToast(`🚨 Địch ẩn nấp đã gọi chi viện thành công! ${extra}`, 'red');
                }
            }
            e.coverStayTimer = (e.coverStayTimer || 8) - dt;
            if (e.coverStayTimer <= 0 && e.coverCalled) {
                e.alertState = 'investigate';
                e.investigatePos = e.lastHitFrom ? { x: e.lastHitFrom.x, y: e.lastHitFrom.y } : { x: e.x, y: e.y };
                e.investigateTimer = 7.0;
            }
        } else if (e.alertState === 'investigate' && e.investigatePos) {
            const dInv = dist(e.x, e.y, e.investigatePos.x, e.investigatePos.y);
            // Alerted enemy receiving gunfire across river returns suppressive bursts while routing to bridge!
            if (e.fireCd <= 0 && dInv <= 580 && e.role !== 'robodog' && hasLineOfSight(e.x, e.y, e.investigatePos.x, e.investigatePos.y)) {
                const retAng = Math.atan2(e.investigatePos.y - e.y, e.investigatePos.x - e.x);
                e.angle = retAng;
                e.fireCd = e.role === 'sniper' ? 1.7 : 1.15;
                sfx.enemyShot();
                const shotAng = retAng + (Math.random() - 0.5) * 0.16;
                state.bullets.push({
                    x: e.x + Math.cos(shotAng) * 15, y: e.y + Math.sin(shotAng) * 15,
                    vx: Math.cos(shotAng) * 780, vy: Math.sin(shotAng) * 780,
                    fromPlayer: false, isRocket: false, blastR: 0,
                    damage: Math.round(e.damage * 0.78), life: 0.90, color: '#f87171'
                });
                state.effects.push({ type: 'muzzle', x: e.x + Math.cos(shotAng) * 15, y: e.y + Math.sin(shotAng) * 15, life: 0.08, maxLife: 0.08 });
            }
            if (dInv > 26) moveEnemyToward(e, e.investigatePos.x, e.investigatePos.y, e.speed * 1.18, dt);
            else e.angle += Math.sin(state.time * 2.8) * 1.3 * dt;
            e.investigateTimer -= dt;
            if (e.investigateTimer <= 0) { e.alertState = 'patrol'; e.investigatePos = null; e.detourPath = null; }
        } else {
            if (e.patrol.length > 1) {
                const tgt = e.patrol[e.patrolIdx];
                if (dist(e.x, e.y, tgt.x, tgt.y) < 10) {
                    e.waitTimer += dt;
                    if (e.waitTimer > 1.8) { e.waitTimer = 0; e.patrolIdx = (e.patrolIdx + 1) % e.patrol.length; }
                } else moveEnemyToward(e, tgt.x, tgt.y, e.speed, dt);
            } else {
                e.angle = e.targetAngle + Math.sin(state.time * 0.85 + e.x) * (e.role === 'sniper' ? 0.3 : 0.48);
            }
        }
    }
}

function moveEnemyToward(e, tx, ty, spd, dt) {
    const ang = Math.atan2(ty - e.y, tx - e.x);
    e.angle = ang;
    if (e.role === 'turret') return;
    let effSpd = spd;
    const stakes = state.mission && state.mission.antiLandingStakes;
    if (stakes && stakes.length) {
        for (const st of stakes) {
            if (dist(e.x, e.y, st.x, st.y) <= st.r) {
                effSpd *= (e.role === 'landing_ship' ? 0.58 : (e.role === 'amphib_zbd' || e.role === 'speed_boat' ? 0.42 : 0.48));
                e.stakeDmgAcc = (e.stakeDmgAcc || 0) + dt;
                if (e.stakeDmgAcc >= 0.48) {
                    e.stakeDmgAcc = 0;
                    const stDmg = (e.role === 'speed_boat' || e.role === 'amphib_zbd') ? 16 : (e.role === 'landing_ship' ? 24 : 10);
                    damageEnemy(e, stDmg, null, false, true);
                    state.effects.push({ type: 'spark', x: e.x + (Math.random() - 0.5) * 16, y: e.y + (Math.random() - 0.5) * 16, r: 2, maxR: 12, life: 0.25, maxLife: 0.25, color: '#fbbf24' });
                }
                break;
            }
        }
    }
    const nx = e.x + Math.cos(ang) * effSpd * dt, ny = e.y + Math.sin(ang) * effSpd * dt;
    if (e.role === 'patrol_boat') {
        if (nx > 45 && nx < WORLD_W - 45 && ny > 45 && ny < WORLD_H - 45 && isPointInDeepWater(nx, ny)) {
            e.x = nx; e.y = ny;
        }
        return;
    }
    if (e.role === 'landing_ship' || e.role === 'speed_boat') {
        if (nx > 45 && nx < WORLD_W - 45 && ny > 45 && ny < WORLD_H - 45) {
            e.x = nx; e.y = ny;
        }
        return;
    }
    if (e.role === 'amphib_zbd') {
        // Amphibious ZBD-05 swims seamlessly through deep water AND drives onto dry island land!
        if (canMoveTo(nx, ny, 14, true)) { e.x = nx; e.y = ny; }
        else if (canMoveTo(nx, e.y, 14, true)) e.x = nx;
        else if (canMoveTo(e.x, ny, 14, true)) e.y = ny;
        return;
    }
    if (e.repathCd > 0) e.repathCd = Math.max(0, e.repathCd - dt);
    // If following a cached A* bridge/wall detour path toward the same goal, follow its next waypoint!
    if (e.detourPath && e.detourPath.length > 0 && e.detourGoal && dist(e.detourGoal.x, e.detourGoal.y, tx, ty) < 130) {
        const wp = e.detourPath[0];
        if (dist(e.x, e.y, wp.x, wp.y) < 22) {
            e.detourPath.shift();
        } else {
            const dang = Math.atan2(wp.y - e.y, wp.x - e.x);
            e.angle = dang;
            const inWater = isPointInDeepWater(e.x, e.y);
            const dSpd = effSpd * (inWater ? 0.55 : 1.0);
            const dnx = e.x + Math.cos(dang) * dSpd * dt, dny = e.y + Math.sin(dang) * dSpd * dt;
            const allowSwim = (e.role !== 'apc' && e.role !== 't90');
            if (canMoveTo(dnx, dny, 12, allowSwim)) { e.x = dnx; e.y = dny; return; }
            else if (canMoveTo(dnx, e.y, 12, allowSwim)) { e.x = dnx; return; }
            else if (canMoveTo(e.x, dny, 12, allowSwim)) { e.y = dny; return; }
            else { e.detourPath = null; }
        }
    }
    const prevX = e.x, prevY = e.y;
    if (canMoveTo(nx, ny, 12)) { e.x = nx; e.y = ny; }
    else if (canMoveTo(nx, e.y, 12) && Math.abs(nx - e.x) > effSpd * dt * 0.35) { e.x = nx; }
    else if (canMoveTo(e.x, ny, 12) && Math.abs(ny - e.y) > effSpd * dt * 0.35) { e.y = ny; }
    else {
        // Blocked by river or wall! Compute smart A* detour across bridges/around walls (cached 1.6s)
        if (!e.repathCd || e.repathCd <= 0) {
            e.repathCd = 1.6;
            const detour = findSmartPath(e, e.x, e.y, tx, ty);
            if (detour && detour.length > 0 && dist(e.x, e.y, detour[0].x, detour[0].y) > 10) {
                e.detourPath = detour;
                e.detourGoal = { x: tx, y: ty };
                return;
            }
        }
        // Fallback for infantry if no bridge path exists: wade/swim across narrow river at 55% speed instead of getting stuck!
        if (e.role !== 'apc' && e.role !== 't90') {
            const wnx = e.x + Math.cos(ang) * effSpd * 0.55 * dt;
            const wny = e.y + Math.sin(ang) * effSpd * 0.55 * dt;
            if (canMoveTo(wnx, wny, 12, true)) { e.x = wnx; e.y = wny; }
        }
    }
    if (dist(e.x, e.y, prevX, prevY) < 0.25 && (!e.repathCd || e.repathCd <= 0)) {
        e.repathCd = 1.6;
        const detour = findSmartPath(e, e.x, e.y, tx, ty);
        if (detour && detour.length > 0) { e.detourPath = detour; e.detourGoal = { x: tx, y: ty }; }
    }
}

function damageEnemy(e, dmg, shooter, isStealth = false, armorPiercing = false, isTandem = false) {
    if (!e.alive) return;
    // Shooting a Robot Dog with firearms immediately triggers a loud base-wide alarm!
    if (e.role === 'robodog' && !isStealth && (!e.empTimer || e.empTimer <= 0) && !(state.mission && state.mission.isTrainingRange)) {
        state.alarmsCount++;
        sfx.alarm();
        const ax = shooter ? shooter.x : e.x, ay = shooter ? shooter.y : e.y;
        state.effects.push({ type: 'noise', x: e.x, y: e.y, r: 12, maxR: 420, life: 0.9, maxLife: 0.9, color: 'rgba(239,68,68,0.92)' });
        addFloatingText(e.x, e.y - 28, '🚨 BÁO ĐỘNG ROBOT!', '#ef4444');
        showToast('🚨 CHÓ ROBOT BỊ BẮN — BÁO ĐỘNG TOÀN KHU VỰC! (Dùng EMP của Liên lạc để vô hiệu hóa êm)', 'red');
        for (const ally of state.enemies) {
            if (ally.alive && !ally.moleDisguised && dist(e.x, e.y, ally.x, ally.y) < 460) {
                alertEnemyToPos(ally, ax, ay, 95);
            }
        }
    }
    let finalDmg = dmg;
    if (e.role === 't90') {
        if (e.eraActive && isTandem) {
            // 2-Stage Tandem Warhead: Stage 1 strips ERA, Stage 2 punches straight through main armor -> 1-SHOT KILL!
            e.eraActive = false;
            finalDmg = Math.max(dmg, 980);
            state.effects.push({ type: 'explosion', x: e.x, y: e.y, r: 10, maxR: 72, life: 0.45, maxLife: 0.45 });
            addFloatingText(e.x, e.y - 42, '💥 TẦNG 1: PHÁ ERA!', '#fbbf24');
            addFloatingText(e.x, e.y - 26, '🔥 TẦNG 2: XUYÊN GIÁP T-90!', '#38bdf8');
        } else if (e.eraActive && armorPiercing && dmg >= 140) {
            // Single-stage Anti-Tank hit against active Kontakt-5/Relikt ERA: ERA detonates outward & absorbs the warhead!
            e.eraActive = false;
            finalDmg = Math.min(95, Math.round(dmg * 0.14));
            sfx.armorClink();
            state.effects.push({ type: 'noise', x: e.x, y: e.y, r: 8, maxR: 62, life: 0.42, maxLife: 0.42, color: 'rgba(251,191,36,0.95)' });
            addFloatingText(e.x, e.y - 34, '🛡️ GIÁP ERA NỔ ĐỠ ĐẠN! (Cần phát 2!)', '#fbbf24');
            showToast(`🛡️ ${e.t90Model || 'T-90'} đã kích nổ giáp ERA đỡ phát chống tăng đầu tiên! Bắn thêm phát thứ 2 (hoặc dùng đạn 2 tầng Tandem [J]) để tiêu diệt!`, 'amber');
        } else if (!armorPiercing) {
            finalDmg = Math.max(2, Math.round(dmg * 0.08));
            sfx.armorClink();
            addFloatingText(e.x, e.y - 28, `GIÁP T-90 -${finalDmg}`, '#94a3b8');
        }
    } else if ((e.role === 'apc' || e.role === 'amphib_zbd' || e.role === 'patrol_boat' || e.role === 'landing_ship' || e.role === 'speed_boat' || e.role === 'turret') && !armorPiercing) {
        const mult = e.role === 'turret' ? 0.45 : (e.role === 'speed_boat' ? 0.42 : (e.role === 'patrol_boat' ? 0.24 : (e.role === 'landing_ship' ? 0.16 : 0.14)));
        finalDmg = Math.max(4, Math.round(dmg * mult));
        sfx.armorClink();
        const tag = e.role === 'turret' ? 'GIÁP THÉP' : (e.role === 'landing_ship' ? 'GIÁP TÀU' : ((e.role === 'patrol_boat' || e.role === 'speed_boat') ? 'GIÁP XUỒNG' : 'GIÁP XE'));
        addFloatingText(e.x, e.y - 28, `${tag} -${finalDmg}`, '#94a3b8');
    } else if (e.role === 'heavy' && !armorPiercing && shooter) {
        const angFromShooter = Math.atan2(shooter.y - e.y, shooter.x - e.x);
        if (Math.abs(normAngle(angFromShooter - e.angle)) < 1.25) {
            const pierceBonus = state.mission.isTutorial ? 0 : profile.upgrades.firepower * 0.12;
            finalDmg = Math.max(8, Math.round(dmg * (0.5 + pierceBonus)));
            sfx.armorClink();
            addFloatingText(e.x, e.y - 26, `GIÁP -${finalDmg}`, '#94a3b8');
        }
    }
    e.hp -= finalDmg;
    state.effects.push({ type: 'hit', x: e.x, y: e.y, life: 0.25, maxLife: 0.25 });
    if (!isStealth && !(e.role === 'heavy' && finalDmg < dmg)) addFloatingText(e.x, e.y - 16, `-${finalDmg}`, '#fbbf24');
    if (e.hp <= 0) {
        e.alive = false;
        if (e.role !== 'apc' && e.role !== 'bomber') {
            const dropMap = {
                rifle: Math.random() > 0.45
                    ? { short: 'AK-47M', weaponName: 'AK-47M (Địch)', damage: 58, range: 235, fireRate: 0.54, ammo: 24 }
                    : { short: 'AK-74M', weaponName: 'AK-74M (Địch)', damage: 48, range: 245, fireRate: 0.45, ammo: 28 },
                heavy: { short: 'RPK-74', weaponName: 'Trung liên RPK-74', damage: 42, range: 255, fireRate: 0.28, ammo: 42 },
                sniper: { short: 'SVD', weaponName: 'SVD Dragunov', damage: 118, range: 445, fireRate: 1.85, ammo: 14, armorPiercing: true },
                officer: { short: 'AKS-74U', weaponName: 'AKS-74U', damage: 44, range: 210, fireRate: 0.38, ammo: 26 },
                at: { short: 'RPG-7', weaponName: 'Súng Chống Tăng RPG-7', damage: 175, range: 315, fireRate: 2.2, ammo: 4, isRocket: true },
                boss: { short: 'AK-12', weaponName: 'AK-12 Chiến thuật', damage: 66, range: 270, fireRate: 0.44, ammo: 36, armorPiercing: true },
                mole: { short: 'MP5', weaponName: 'Tiểu liên MP5', damage: 40, range: 205, fireRate: 0.36, ammo: 30 }
            };
            const spec = dropMap[e.isBoss ? 'boss' : (e.role || 'rifle')] || dropMap.rifle;
            state.lootDrops.push({
                id: `loot_${e.id}_${Math.floor(Math.random() * 9999)}`,
                x: e.x + (Math.random() - 0.5) * 14, y: e.y + (Math.random() - 0.5) * 14,
                ...spec, pickedAmmo: false, pickedWeapon: false
            });
        }
        if (e.isBoss) showToast(`💀 Đã tiêu diệt ${e.name}!`, 'emerald');
        if (!isStealth && !state.mission.isTutorial) emitNoise(e.x, e.y, 115, 55, false);
        updateHUD();
    } else if (shooter) {
        const nonCoverRoles = ['turret', 'apc', 't90', 'amphib_zbd', 'patrol_boat', 'landing_ship', 'speed_boat', 'robodog'];
        const dToShooter = dist(e.x, e.y, shooter.x, shooter.y);
        let effVision = e.visionRange;
        if (shooter.isVehicle) effVision *= 1.18;
        else if (shooter.stance === 'stealth') effVision *= (shooter.inCover ? 0.35 : 0.78);
        const canIdentifyShooter = nonCoverRoles.includes(e.role) || (dToShooter <= effVision && hasLineOfSight(e.x, e.y, shooter.x, shooter.y, false, shooter.stance === 'stealth'));
        if (canIdentifyShooter) {
            alertEnemyToPos(e, shooter.x, shooter.y, 100);
            e.alertState = 'combat';
        } else {
            // Hit from outside vision/range — enemy cannot pinpoint shooter, so they sprint to cover & call for backup!
            e.alertState = 'take_cover';
            e.suspicion = Math.max(e.suspicion || 0, 85);
            e.lastHitFrom = { x: shooter.x, y: shooter.y };
            e.coverPos = findEnemyCoverSpot(e, shooter.x, shooter.y);
            e.detourPath = null;
            e.coverStayTimer = 10.0;
            if (!e.coverCalled && (!e.coverRadioTimer || e.coverRadioTimer <= 0)) {
                e.coverRadioMax = 3.4;
                e.coverRadioTimer = 3.4;
                sfx.radioCall();
                addFloatingText(e.x, e.y - 26, '🏃 TRÚ ẨN! GỌI CHI VIỆN!', '#f97316');
                if (!state._coverToastAt || state.time - state._coverToastAt > 4.0) {
                    state._coverToastAt = state.time;
                    showToast('🏃 Địch bị bắn từ ngoài tầm nhìn — đang tìm chỗ trốn & gọi chi viện! Hạ gục ngay!', 'amber');
                }
            } else {
                addFloatingText(e.x, e.y - 24, '🏃 TÌM CHỖ TRỐN!', '#fb923c');
            }
        }
    }
}

function findEnemyCoverSpot(e, threatX, threatY) {
    const awayAng = Math.atan2(e.y - threatY, e.x - threatX);
    const candidates = [];
    // 1) Nearby coverZones (bushes, sandbags, rocks, crates)
    if (state.mission && state.mission.coverZones) {
        for (const cz of state.mission.coverZones) {
            const cx = cz.x + (cz.w || 0) * 0.5, cy = cz.y + (cz.h || 0) * 0.5;
            const d = dist(e.x, e.y, cx, cy);
            if (d > 380) continue;
            if (!canMoveTo(cx, cy, 12)) continue;
            const losBlocked = !hasLineOfSight(cx, cy, threatX, threatY, false, true);
            const score = (losBlocked ? -180 : 0) + d - dist(cx, cy, threatX, threatY) * 0.25;
            candidates.push({ x: cx, y: cy, score });
        }
    }
    // 2) Opposite side of nearby walls (physical hard cover blocking shooter LOS)
    if (state.mission && state.mission.walls) {
        for (const w of state.mission.walls) {
            const wcx = w.x + w.w * 0.5, wcy = w.y + w.h * 0.5;
            if (dist(e.x, e.y, wcx, wcy) > 360) continue;
            const pushX = wcx + Math.cos(awayAng) * (w.w * 0.5 + 22);
            const pushY = wcy + Math.sin(awayAng) * (w.h * 0.5 + 22);
            const cx = clamp(pushX, 40, WORLD_W - 40), cy = clamp(pushY, 40, WORLD_H - 40);
            if (!canMoveTo(cx, cy, 12)) continue;
            const losBlocked = !hasLineOfSight(cx, cy, threatX, threatY, false, false);
            if (losBlocked) {
                const score = -240 + dist(e.x, e.y, cx, cy);
                candidates.push({ x: cx, y: cy, score });
            }
        }
    }
    // 3) Building interiors (floors)
    if (state.mission && state.mission.floors) {
        for (const fl of state.mission.floors) {
            const fx = fl.x + fl.w * 0.5, fy = fl.y + fl.h * 0.5;
            const d = dist(e.x, e.y, fx, fy);
            if (d > 360 || !canMoveTo(fx, fy, 12)) continue;
            const losBlocked = !hasLineOfSight(fx, fy, threatX, threatY, false, false);
            const score = (losBlocked ? -200 : -40) + d;
            candidates.push({ x: fx, y: fy, score });
        }
    }
    if (candidates.length > 0) {
        candidates.sort((a, b) => a.score - b.score);
        return { x: candidates[0].x, y: candidates[0].y };
    }
    // 4) Fallback: sprint away from incoming fire direction
    const angles = [0, 0.55, -0.55, 1.1, -1.1, 1.65, -1.65];
    for (const off of angles) {
        const a = awayAng + off;
        for (const step of [170, 120, 75]) {
            const rx = clamp(e.x + Math.cos(a) * step, 45, WORLD_W - 45);
            const ry = clamp(e.y + Math.sin(a) * step, 45, WORLD_H - 45);
            if (canMoveTo(rx, ry, 12)) return { x: rx, y: ry };
        }
    }
    return { x: e.x, y: e.y };
}

function updateBullets(dt) {
    for (let i = state.bullets.length - 1; i >= 0; i--) {
        const b = state.bullets[i];
        const ox = b.x, oy = b.y;
        const nx = b.x + b.vx * dt, ny = b.y + b.vy * dt;
        b.life -= dt;

        // Check player camera & shark hits along swept segment BEFORE wall-stop
        if (b.fromPlayer) {
            let hitCam = false;
            for (const c of state.cameras) {
                if (c.active && pointToSegDist(c.x, c.y, ox, oy, nx, ny) < 19) {
                    destroyCamera(c);
                    hitCam = true; break;
                }
            }
            if (hitCam) { state.bullets.splice(i, 1); continue; }
            let hitShark = false;
            for (const sh of (state.sharks || [])) {
                if (sh.alive && pointToSegDist(sh.x, sh.y, ox, oy, nx, ny) < 20) {
                    sh.hp -= b.damage;
                    addFloatingText(sh.x, sh.y - 16, `-${b.damage}`, '#7dd3fc');
                    if (sh.hp <= 0) {
                        sh.alive = false;
                        addFloatingText(sh.x, sh.y - 24, '🦈 ĐÃ DIỆT CÁ MẬP!', '#34d399');
                        showToast('🦈 Đã bắn hạ Cá mập dưới sông — giờ có thể bơi qua an toàn!', 'emerald');
                    }
                    hitShark = true; break;
                }
            }
            if (hitShark) { state.bullets.splice(i, 1); continue; }
        }

        if (!hasLineOfSight(ox, oy, nx, ny, true, false) || b.life <= 0) {
            if (b.isRocket) triggerHeavyBlast(b.x, b.y, b.blastR || 75, b.damage, 340, (!b.fromPlayer && state.isDefense), b.fromPlayer);
            else state.effects.push({ type: 'spark', x: b.x, y: b.y, life: 0.14, maxLife: 0.14 });
            state.bullets.splice(i, 1); continue;
        }
        b.x = nx; b.y = ny;

        let hitBarrel = false;
        for (const brl of state.barrels) {
            if (!brl.exploded && pointToSegDist(brl.x, brl.y, ox, oy, nx, ny) < 17) { detonateBarrel(brl); hitBarrel = true; break; }
        }
        if (hitBarrel) { state.bullets.splice(i, 1); continue; }

        if (b.fromPlayer) {
            let hit = false;
            // Prefer hitting the shooter's #1 queued target if bullet passes near them
            const prioId = (b.shooter && b.shooter.targetQueue && b.shooter.targetQueue.length > 0) ? b.shooter.targetQueue[0] : null;
            const sortedEnemies = prioId
                ? state.enemies.slice().sort((a, z) => (a.id === prioId ? -1 : (z.id === prioId ? 1 : 0)))
                : state.enemies;
            for (const e of sortedEnemies) {
                const hitR = e.role === 'landing_ship' ? 52 : ((e.role === 'apc' || e.role === 'amphib_zbd' || e.role === 'patrol_boat' || e.role === 'speed_boat') ? 26 : (e.role === 'heavy' ? 18 : 16));
                if (e.alive && !e.moleDisguised && pointToSegDist(e.x, e.y, ox, oy, nx, ny) < hitR) {
                    if (b.isRocket) triggerHeavyBlast(b.x, b.y, b.blastR || 95, b.damage, 360, false, true);
                    else damageEnemy(e, b.damage, b.shooter, false, !!b.armorPiercing);
                    hit = true; break;
                }
            }
            if (!hit && state.samSites) {
                for (const s of state.samSites) {
                    if (s.alive && pointToSegDist(s.x, s.y, ox, oy, nx, ny) < 24) {
                        damageSamSitesInRadius(s.x, s.y, 10, b.damage);
                        hit = true; break;
                    }
                }
            }
            if (hit) state.bullets.splice(i, 1);
        } else {
            let hit = false;
            for (const u of state.squad) {
                const hitR = u.isVehicle ? 22 : 15;
                if (u.alive && dist(b.x, b.y, u.x, u.y) < hitR) {
                    let dmg = u.mannedNestId ? Math.round(b.damage * 0.55) : (u.behindSandbag ? Math.round(b.damage * 0.6) : b.damage);
                    if (u.isVehicle) {
                        dmg = b.isRocket ? 155 : Math.max(5, Math.round(b.damage * 0.35));
                    }
                    if (b.isRocket) {
                        sfx.explosion();
                        state.effects.push({ type: 'explosion', x: b.x, y: b.y, r: 8, maxR: 65, life: 0.45, maxLife: 0.45 });
                    }
                    u.hp = Math.max(0, u.hp - dmg);
                    addFloatingText(u.x, u.y - 18, b.isRocket ? `🚀 -${dmg} (CHỐNG TĂNG!)` : (u.mannedNestId ? `-${dmg} (LÁ CHẮN 12.7)` : (u.behindSandbag ? `-${dmg} (BAO CÁT)` : `-${dmg}`)), '#ef4444');
                    state.effects.push({ type: 'hit', x: u.x, y: u.y, life: 0.25, maxLife: 0.25 });
                    if (u.hp <= 0) {
                        u.alive = false; u.waypoints = [];
                        if (!u.isVehicle) {
                            u.bodyStatus = 'fallen';
                            if (u.carryingId) {
                                const carried = state.squad.find(x => x.id === u.carryingId);
                                if (carried) { carried.bodyStatus = 'fallen'; carried.carrierId = null; carried.x = u.x + 10; carried.y = u.y + 8; }
                                u.carryingId = null;
                            }
                            showToast(`🕊 ${u.name} đã hy sinh! Hãy cử đồng đội tới đưa thi thể về điểm rút quân!`, 'red');
                        } else {
                            showToast(`⚠ Xe Bọc Thép ${u.name} đã bị phá hủy!`, 'red');
                        }
                    }
                    updateHUD(); hit = true; break;
                }
            }
            if (hit) state.bullets.splice(i, 1);
        }
    }
}

function updateEffects(dt) {
    for (let i = state.effects.length - 1; i >= 0; i--) {
        state.effects[i].life -= dt; if (state.effects[i].life <= 0) state.effects.splice(i, 1);
    }
    for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
        state.floatingTexts[i].y -= 26 * dt; state.floatingTexts[i].life -= dt;
        if (state.floatingTexts[i].life <= 0) state.floatingTexts.splice(i, 1);
    }
}

function addFloatingText(x, y, text, color = '#fff') {
    state.floatingTexts.push({ x, y, text, color, life: 1.25, maxLife: 1.25 });
}

// --- OBJECTIVES & BOUNTY CALCULATION ---
function getTutorialStep() {
    if (!state || !state.mission.isTutorial || state.mission.isSpotlightTutorial) return null;
    const g1 = state.enemies.find(e => e.id === 'tut_guard_1');
    if (g1 && g1.alive) return { step: 1, title: 'KHU 1: Ẩn nấp & Hạ gục lén', desc: 'Chọn [1] CHỈ HUY, vẽ đường vòng qua bụi rậm để áp sát sau lưng tên lính gác.', hint: '📱 Chạm [1] kéo vẽ đường → THỰC THI | 💻 Kéo/Click → SPACE', target: { x: g1.x, y: g1.y, label: 'ÁP SÁT LƯNG ĐỊCH' } };
    const g2 = state.enemies.find(e => e.id === 'tut_guard_2');
    if (g2 && g2.alive) return { step: 2, title: 'KHU 2: Điểm cao, Bắn tỉa & Thùng nổ', desc: 'Đưa [2] BẮN TỈA lên Đài quan sát rồi dùng ⚡ Bắn tỉa bắn địch HOẶC bắn Thùng nhiên liệu nổ màu đỏ cạnh hắn!', hint: '💡 Đứng Điểm cao tăng +30% tầm bắn! Có thể thử gọi 💥 Pháo [X] hoặc ✈️ CAS [V]!', target: { x: g2.x, y: g2.y, label: 'BẮN TỈA / THÙNG NỔ' } };
    const brk = state.breakers.find(b => b.id === 'brk_tut_1');
    if (brk && !brk.disabled) return { step: 3, title: 'KHU 3 (Phần A): Cắt điện tắt Camera', desc: 'Dẫn [3] CÔNG BINH tiến sát Cầu dao điện để ngắt điện, vô hiệu hóa Camera!', hint: '⚡ Đưa [3] CÔNG BINH chạm biểu tượng Cầu dao điện màu vàng.', target: { x: brk.x, y: brk.y, label: 'CẮT CẦU DAO ĐIỆN' } };
    const weak = state.walls.find(w => w.id === 'weak_tut_1');
    if (weak) return { step: 3, title: 'KHU 3 (Phần B): Đặt C4 phá tường yếu', desc: 'Chọn [3] CÔNG BINH, bấm ⚡ Đặt C4 rồi chạm Tường yếu màu cam. Lùi nhẹ khi C4 đếm ngược!', hint: '💣 Chọn [3] → ⚡ Đặt C4 → chạm TƯỜNG YẾU [C4] → THỰC THI!', target: { x: (weak.x1 + weak.x2) / 2, y: (weak.y1 + weak.y2) / 2, label: 'ĐẶT C4 PHÁ TƯỜNG' } };
    const h = state.hostages.find(hs => hs.id === 'h_tut_1');
    if (h && !h.rescued) return { step: 4, title: 'KHU 4 (Phần A): Giải cứu Con tin', desc: 'Dẫn [5] QUÂN Y (Nữ) đi qua lỗ tường vừa phá để mở trói cho Con tin nhanh gấp 2.5 lần!', hint: '✚ Chọn [5] QUÂN Y → vẽ đường vào sát CON TIN → THỰC THI!', target: { x: h.x, y: h.y, label: 'GIẢI CỨU CON TIN' } };
    const ex = state.mission.extraction;
    return { step: 4, title: 'KHU 4 (Phần B): Hộ tống về Vùng rút quân (LZ)', desc: 'Dẫn [5] QUÂN Y cùng Con tin xuống Vùng rút quân (LZ) màu xanh lá để tốt nghiệp!', hint: '🚁 Vào vòng tròn LZ để hoàn tất huấn luyện & nhận thưởng $250!', target: { x: ex.x, y: ex.y, label: 'RÚT VỀ VÙNG LZ' } };
}

function getObjectivesStatus() {
    if (state.mission && state.mission.isSpotlightTutorial) {
        const remEn = state.enemies.filter(e => e.alive).length;
        const inLz = state.squad.some(u => u.alive && dist(u.x, u.y, state.mission.extraction.x, state.mission.extraction.y) <= state.mission.extraction.r);
        return [
            { text: remEn > 0 ? `🎯 Hạ ${remEn} bia địch tập bắn` : '🎯 Đã hạ toàn bộ bia địch!', done: remEn === 0 },
            { text: '🚁 Đưa chiến sĩ vào Vùng rút quân (LZ) xanh lá', done: remEn === 0 && inLz }
        ];
    }
    if (state.mission && state.mission.isTrainingRange) {
        const cps = state.tb1Checkpoints || [];
        const cpDone = cps.filter(c => c.done).length;
        const dummiesTotal = state.enemies.filter(e => e.isDummyTarget).length;
        const dummiesHit = state.enemies.filter(e => e.isDummyTarget && !e.alive).length;
        const inLz = state.squad.some(u => u.alive && dist(u.x, u.y, state.mission.extraction.x, state.mission.extraction.y) <= state.mission.extraction.r);
        return [
            { text: `🚜 Lái thiết giáp qua 5 bài địa hình TB1 (${cpDone}/${cps.length})`, done: cpDone >= cps.length },
            { text: `🎯 Tập bắn mục tiêu tổng hợp (${dummiesHit}/${dummiesTotal} bia)`, done: dummiesHit > 0 },
            { text: `🚁 Rút về Sở chỉ huy (LZ) khi muốn kết thúc huấn luyện`, done: inLz }
        ];
    }
    if (state.isDefense) {
        const list = [];
        if (state.defenseType === 'waves') {
            const remEnemies = state.enemies.filter(e => e.alive && !e.moleDisguised).length;
            const allCleared = state.defenseWave >= state.defenseTotalWaves && remEnemies === 0;
            list.push({ text: `Đẩy lùi ${state.defenseWave}/${state.defenseTotalWaves} đợt đổ bộ (còn ${remEnemies} địch)`, done: allCleared });
            if (state.defenseVip) {
                const pct = Math.round((state.defenseVip.captureProgress / state.defenseVip.maxCapture) * 100);
                list.push({ text: pct > 0 ? `⚠️ BẢO VỆ YẾU NHÂN (đang bị bắt ${pct}%)` : `Bảo vệ ${state.defenseVip.name} an toàn`, done: allCleared && !state.defenseVip.abducted });
            }
        } else {
            const rem = Math.max(0, Math.ceil(state.defenseSurviveTarget - state.time));
            const mm = String(Math.floor(rem / 60)).padStart(2, '0');
            const ss = String(rem % 60).padStart(2, '0');
            list.push({ text: rem > 0 ? `⏱️ Cầm cự chờ Quân Tiếp Viện: ${mm}:${ss}` : '🚁 QUÂN TIẾP VIỆN ĐÃ TỚI!', done: rem <= 0 });
            if (state.mission.id === 19) {
                const molesLeft = state.enemies.filter(e => e.alive && e.role === 'mole').length;
                if (molesLeft > 0) list.push({ text: `⚠️ Cảnh giác Cảnh sát địa phương nội gián (${molesLeft})`, done: rem <= 0 });
            }
        }
        if (state.hostages && state.hostages.length > 0) {
            const evacDone = state.hostages.filter(h => h.extracted).length;
            list.push({
                text: `🚁 Sơ tán & bảo vệ Yếu nhân (Quan chức, Giáo viên, Học sinh) về ${state.mission.extraction.label}: ${evacDone}/${state.hostages.length}`,
                done: evacDone === state.hostages.length
            });
        }
        return list;
    }
    if (state.mission.isTutorial) {
        const g1 = state.enemies.find(e => e.id === 'tut_guard_1');
        const g2 = state.enemies.find(e => e.id === 'tut_guard_2');
        const brk = state.breakers.find(b => b.id === 'brk_tut_1');
        const weak = state.walls.find(w => w.id === 'weak_tut_1');
        const h = state.hostages.find(hs => hs.id === 'h_tut_1');
        return [
            { text: 'Khu 1: Hạ gục lén lính gác', done: g1 ? !g1.alive : true },
            { text: 'Khu 2: Bắn tỉa mục tiêu bên kia hào nước', done: g2 ? !g2.alive : true },
            { text: 'Khu 3: Cắt Cầu dao điện & Đặt C4 phá tường', done: (brk ? brk.disabled : true) && !weak },
            { text: 'Khu 4: Giải cứu Con tin về Vùng rút quân (LZ)', done: h ? h.extracted : true }
        ];
    }
    const list = [];
    for (const b of state.breakers) { if (b.required) list.push({ text: `Vô hiệu hóa ${b.label}`, done: b.disabled }); }
    if (state.mission.hasCarrierSinkObjective) {
        const crewAll = state.enemies.filter(e => e.isCarrierCrew);
        const crewDead = crewAll.filter(e => !e.alive).length;
        list.push({ text: `🚢 Diệt lính trực chiến phòng thủ Tàu Sân Bay (${crewDead}/${crewAll.length})`, done: crewDead >= crewAll.length });
        list.push({ text: '🚀 Hack Tên lửa Chống Hạm bắn chìm Tàu Sân Bay', done: !!state.carrierSunk });
    }
    if (state.flagPole) {
        list.push({ text: state.flagPole.label || '🇻🇳 Treo Cờ VNA trên đảo (tại Nhà Chỉ Huy)', done: !!state.flagPole.raised });
    }
    if (state.mission.hasTraitorRevealTwist) {
        const traitors = state.enemies.filter(e => e.isTraitorSci);
        const deadTr = traitors.filter(e => !e.alive).length;
        if (!state.traitorsRevealed) {
            list.push({ text: '🕵️ Tiếp cận Elon Musk để lấy danh sách Nhà khoa học phản bội', done: false });
        } else {
            list.push({ text: `🎯 Tiêu diệt 3 Nhà khoa học bị mua chuộc (${deadTr}/${traitors.length})`, done: deadTr >= traitors.length });
        }
    }
    if (state.hostages.length === 1) list.push({ text: `Giải cứu Con tin về ${state.mission.extraction.label}`, done: state.hostages[0].extracted });
    else if (state.hostages.length > 1) {
        const dc = state.hostages.filter(h => h.extracted).length;
        list.push({ text: `Giải cứu ${state.hostages.length} Con tin (${dc}/${state.hostages.length})`, done: dc === state.hostages.length });
    }
    for (const it of state.intels) list.push({ text: `Hack / Thu thập ${it.label}`, done: it.hacked });
    const j20Targets = state.c4Targets.filter(t => t.isJ20);
    if (j20Targets.length > 0) {
        const j20Dead = j20Targets.filter(t => t.destroyed).length;
        list.push({ text: `✈️ Phá hủy phi đội Tiêm kích J-20 trên đường băng (${j20Dead}/${j20Targets.length}) — C4/LAW/Pháo`, done: j20Dead === j20Targets.length });
    }
    for (const t of state.c4Targets) {
        if (t.isJ20) continue;
        list.push({ text: `Phá hủy ${t.label} (C4 / Lựu đạn / Pháo)`, done: t.destroyed });
    }
    for (const e of state.enemies) { if (e.isBoss) list.push({ text: `Tiêu diệt ${e.name}`, done: !e.alive }); }
    if (state.mission.requireSquadExtract) {
        const alive = state.squad.filter(u => u.alive);
        const ex = state.mission.extraction;
        const inZone = alive.filter(u => dist(u.x, u.y, ex.x, ex.y) <= ex.r + 16).length;
        const primaryDone = list.every(o => o.done);
        list.push({ text: `Rút toàn đội về ${ex.label} (${inZone}/${alive.length})`, done: primaryDone && alive.length > 0 && inZone === alive.length });
    }
    return list;
}

function checkMissionCompletion() {
    const aliveCount = state.squad.filter(u => u.alive).length;
    if (aliveCount === 0) { endGame(false); return; }
    const objs = getObjectivesStatus();
    if (objs.length > 0 && objs.every(o => o.done)) endGame(true);
}

function calculateMissionReward(m, squadSize, diffKey, fogOn, styleBonusMult = 1.0) {
    if (m.isTutorial) return m.baseReward;
    const sizeMult = SQUAD_SIZE_MULT[squadSize] || 1.0;
    const diffMult = DIFFICULTIES[diffKey].rewardMult;
    const fogBonus = (!m.fogOfWar && fogOn) ? 1.25 : 1.0;
    const survBonus = (m.defenseType === 'survive') ? (SURVIVE_TIME_MULT[defenseSurviveMins] || 1.0) : 1.0;
    const nightBonus = (m.weather !== 'night' && deployNightOverride) ? 1.15 : 1.0;
    return Math.round((m.baseReward * sizeMult * diffMult * fogBonus * survBonus * nightBonus * styleBonusMult) / 10) * 10;
}

function endGame(isVictory) {
    state.gameOver = true; state.victory = isVictory; state.paused = true;
    if (isVictory) sfx.victory();

    const deployed = state.deployedCount;
    const aliveCount = state.squad.filter(u => u.alive).length;
    const casualties = deployed - aliveCount;
    document.getElementById('stat-time').textContent = formatTime(state.time);
    document.getElementById('stat-casualties').textContent = `${casualties}/${deployed}`;
    document.getElementById('stat-alarms').textContent = state.alarmsCount;

    const badge = document.getElementById('end-badge');
    const title = document.getElementById('end-title');
    const subtitle = document.getElementById('end-subtitle');
    const styleBox = document.getElementById('end-style-box');
    const rewardBox = document.getElementById('end-reward-box');
    const styleRank = document.getElementById('end-style-rank');
    const styleDesc = document.getElementById('end-style-desc');
    const nextBtn = document.getElementById('btn-next-mission');

    if (isVictory) {
        // Release jailed operators after completing any combat mission without them!
        if (!state.mission.isTrainingRange && profile.jailedUnits && Object.keys(profile.jailedUnits).length > 0) {
            const released = [];
            for (const uid of Object.keys(profile.jailedUnits)) {
                const raw = profile.jailedUnits[uid];
                const rem = (typeof raw === 'object' && raw !== null) ? (raw.missions || 1) - 1 : (raw - 1);
                if (rem <= 0) {
                    delete profile.jailedUnits[uid];
                    const t = SQUAD_TEMPLATES.find(x => x.id === uid);
                    released.push(t ? t.name : uid);
                } else if (typeof raw === 'object' && raw !== null) {
                    raw.missions = rem;
                } else {
                    profile.jailedUnits[uid] = rem;
                }
            }
            saveProfile();
            if (released.length > 0) {
                showToast(`🔓 MÃN HẠN TÙ ÁN BINH: ${released.join(', ')} đã chấp hành xong kỷ luật và trở lại đội hình!`, 'emerald');
            }
        }
        let styleMult = 1.0;
        if (state.mission.isTutorial) {
            badge.textContent = 'OP-00 // TỐT NGHIỆP KHÓA ĐÀO TẠO';
            badge.className = 'inline-block px-3 py-1 rounded-full text-[11px] font-mono-tech font-bold uppercase tracking-widest mb-2 bg-emerald-500/25 text-emerald-300 border border-emerald-400/50';
            title.textContent = 'TỐT NGHIỆP ĐẶC NHIỆM!';
            subtitle.textContent = 'Sẵn sàng bước vào 7 chiến dịch thực chiến và mua sắm trang bị!';
            styleBox.classList.remove('hidden');
            styleRank.textContent = 'ĐẶC NHIỆM TINH NHUỆ';
            styleDesc.textContent = 'Hoàn thành xuất sắc Trại Huấn Luyện.';
            nextBtn.textContent = 'VÀO CHIẾN DỊCH CHÍNH (OP-01) ➔';
            nextBtn.classList.remove('hidden');
        } else {
            badge.textContent = `${state.mission.code} // ${state.diff.badge} // HOÀN THÀNH`;
            badge.className = 'inline-block px-3 py-1 rounded-full text-[11px] font-mono-tech font-bold uppercase tracking-widest mb-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40';
            title.textContent = 'NHIỆM VỤ THÀNH CÔNG!';
            subtitle.textContent = `Hoàn tất ${state.mission.name} với đội hình ${deployed} người.`;
            styleBox.classList.remove('hidden');
            nextBtn.textContent = 'CHIẾN DỊCH TIẾP THEO ➔';
            if (state.alarmsCount === 0 && casualties === 0) {
                styleMult = 1.3;
                styleRank.textContent = 'BÓNG MA (+30% THƯỞNG)';
                styleRank.className = 'text-xl sm:text-2xl font-black text-emerald-400 tracking-wide mt-0.5';
                styleDesc.textContent = 'Không báo động, không thương vong!';
            } else if (state.alarmsCount <= 2 && casualties <= 1) {
                styleMult = 1.15;
                styleRank.textContent = 'CHIẾN THUẬT (+15% THƯỞNG)';
                styleRank.className = 'text-xl sm:text-2xl font-black text-amber-400 tracking-wide mt-0.5';
                styleDesc.textContent = 'Phối hợp sắc bén, tận dụng địa hình tốt.';
            } else {
                styleRank.textContent = 'ĐỘT KÍCH (ASSAULT)';
                styleRank.className = 'text-xl sm:text-2xl font-black text-orange-400 tracking-wide mt-0.5';
                styleDesc.textContent = 'Đè bẹp mục tiêu bằng hỏa lực áp đảo.';
            }
            nextBtn.classList.toggle('hidden', currentMissionIdx >= MISSIONS.length - 1);
        }

        const recoveredCount = state.squad.filter(u => !u.alive && u.bodyStatus === 'recovered').length;
        const honorBonus = recoveredCount * 150;
        const earned = calculateMissionReward(state.mission, deployed, state.diff.id, state.fogEnabled, styleMult) + honorBonus;
        profile.credits += earned;
        if (!Array.isArray(profile.completedMissions)) profile.completedMissions = [];
        if (state && state.mission && !profile.completedMissions.includes(state.mission.id)) {
            profile.completedMissions.push(state.mission.id);
        }
        saveProfile();
        syncCreditsUI();
        if (typeof buildCampaignDossier === 'function') setDifficulty(currentDifficulty, true);
    buildCampaignDossier();
        rewardBox.classList.remove('hidden');
        document.getElementById('end-reward-amount').textContent = `+$${earned.toLocaleString()}`;
        const honorText = recoveredCount > 0 ? ` • 🫡 Đưa ${recoveredCount} đồng đội về (+$${honorBonus})` : '';
        document.getElementById('end-reward-detail').textContent = state.mission.isTutorial
            ? 'Thưởng tốt nghiệp Trại Huấn Luyện'
            : `Đội ${deployed} người (×${SQUAD_SIZE_MULT[deployed] || 1}) • ${state.diff.badge}${(!state.mission.fogOfWar && state.fogEnabled) ? ' • Mù tin (+25%)' : ''}${honorText}`;
    } else {
        badge.textContent = `CHIẾN DỊCH THẤT BẠI (${state.diff.badge})`;
        badge.className = 'inline-block px-3 py-1 rounded-full text-[11px] font-mono-tech font-bold uppercase tracking-widest mb-2 bg-red-500/20 text-red-300 border border-red-500/40';
        title.textContent = 'TOÀN ĐỘI HY SINH';
        subtitle.textContent = 'Thử gọi UAV quét địch, dội Pháo binh/CAS vào chốt cứng hoặc nâng cấp Giáp trong Kho Vũ Khí!';
        styleBox.classList.add('hidden');
        rewardBox.classList.add('hidden');
        nextBtn.classList.add('hidden');
    }

    const modal = document.getElementById('modal-end');
    modal.classList.remove('hidden'); modal.classList.add('flex');
}

