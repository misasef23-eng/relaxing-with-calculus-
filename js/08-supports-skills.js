// =========================================================================
// 08-supports-skills.js — Chi viện hỏa lực (UAV, Pháo binh, CAS, S-125), kỹ năng đặc nhiệm, LAW/Tandem/Mìn/Cứu thương
// =========================================================================
'use strict';

// --- SUPPORT CALLS (UAV, ARTILLERY, CAS) ---
function getArtilleryMeta(loadout) {
    if (loadout === 'bm21_grad') return { stockKey: 'bm21', cost: 460, shells: 18, radius: 340, interval: 0.13, blastR: 98, dmg: 195, label: '🔥 BM-21 GRAD (18 QUẢ • TẢN MÁT 340m)' };
    if (loadout === 'tos1a_thermo') return { stockKey: 'tos1a', cost: 680, shells: 12, radius: 260, interval: 0.18, blastR: 138, dmg: 310, isThermo: true, label: '☄️ TOS-1A NHIỆT ÁP (12 QUẢ • 260m)' };
    if (loadout === 'himars_gmlrs') return { stockKey: 'himars', cost: 720, shells: 6, radius: 105, interval: 0.24, blastR: 108, dmg: 360, isGuided: true, label: '🎯 M142 HIMARS (6 QUẢ GMLRS • 105m)' };
    return { stockKey: 'artillery', cost: 240, shells: 5, radius: 170, interval: 0.36, blastR: 118, dmg: 240, label: '💥 PHÁO BINH 155mm (5 QUẢ)' };
}

function isArtilleryAvailableForMission(loadout, m) {
    if (m && m.isTrainingRange) return true;
    if (!m || loadout === 'art_155') return true;
    if (m.isTutorial) return false;
    const t = m.terrain || '';
    const isColdWar = !!(m.historical1979 || t === 'sontay_1970' || t === 'utapao' || m.id === 25 || m.id === 37);
    const isIslandSea = t.includes('atoll') || t === 'hoangsa' || t === 'island' || t === 'plb_naval_port';
    const isRuRegion = (m.samDoctrine === 'ru_soviet') || t === 'snow' || t === 'moscow_coup_fortress' || t === 'slatina' || t === 'iran_desert' || t === 'kabul_devi_shakti' || t === 'caracas_blackout';
    if (loadout === 'bm21_grad') return !isIslandSea || m.id === 14 || m.id === 21 || m.id === 39; // Available on mainland, coastal & regional maps
    if (loadout === 'tos1a_thermo') return isRuRegion && !isColdWar; // Heavy thermobaric MLRS on Russia/Eastern Europe/Mideast/Caracas/Kabul theaters
    if (loadout === 'himars_gmlrs') return !isColdWar && !isIslandSea; // Modern GPS-guided HIMARS on modern land/urban/desert/global campaigns
    return true;
}

function getCasMeta(loadout) {
    if (loadout === 'mq9_reaper') return { stockKey: 'mq9', cost: 650, interceptChance: 0.28, aircraft: 'MQ-9 Reaper', label: 'MQ-9 REAPER (TRINH SÁT + 4× HELLFIRE)' };
    if (loadout === 'su34_supercas') return { stockKey: 'su34', cost: 950, interceptChance: 0.30, aircraft: 'Su-34 Fullback', label: 'SU-34 SIÊU CAS (2× KH-59M + 6× FAB-500)' };
    if (loadout === 'f35_jdam') return { stockKey: 'f35', cost: 1200, interceptChance: 0.15, aircraft: 'F-35 Lightning II', label: 'F-35 TÀNG HÌNH (3× JDAM)' };
    if (loadout === 'f22_intercept') return { stockKey: 'f22', cost: 1450, interceptChance: 0.10, aircraft: 'F-22 Raptor', label: 'F-22 RAPTOR (ĐÁNH CHẶN)' };
    if (loadout === 'b52_carpet') return { stockKey: 'b52', cost: 1850, interceptChance: 0.38, aircraft: 'B-52 Stratofortress', label: 'B-52 RẢI THẢM (20 BOM CHIẾN LƯỢC)' };
    if (loadout === 'tu160_swan') return { stockKey: 'tu160', cost: 2150, interceptChance: 0.18, aircraft: 'Tu-160 Blackjack', label: 'TU-160 THIÊN NGA TRẮNG (4× KH-101 + 10 BOM)' };
    if (loadout === 'b2_spirit') return { stockKey: 'b2', cost: 2350, interceptChance: 0.05, aircraft: 'B-2 Spirit', label: 'B-2 SPIRIT (14 BOM CHIẾN LƯỢC)' };
    if (loadout === 'su22_carpet') return { stockKey: 'cas', cost: 380, interceptChance: 0.50, aircraft: 'Su-22M3', label: 'Su-22M3 RẢI THẢM' };
    if (loadout === 'su30_atgm') return { stockKey: 'cas', cost: 380, interceptChance: 0.50, aircraft: 'Su-30MK2', label: 'Su-30MK2 TÊN LỬA AT' };
    return { stockKey: 'cas', cost: 380, interceptChance: 0.50, aircraft: 'Su-30MK2', label: 'Su-30MK2 BOM KAB' };
}

function toggleSupportTargeting(type) {
    if (!state || state.gameOver) return;
    if (state.mission.historical1979 && (type === 'uav' || type === 'cas')) {
        showToast('📜 Nhiệm vụ 1979: Không có UAV hay Không kích A-10 — chỉ có Pháo binh [X] yểm trợ từ biên giới!', 'amber');
        return;
    }
    const isFreeRange = !!(state.mission && state.mission.isTrainingRange);
    if (isFreeRange) {
        // Free unlimited live-fire testing on TB1
    } else if (type === 'cas') {
        const selEl0 = document.getElementById('cas-loadout-select');
        const ld0 = (selEl0 && selEl0.value) || state.casLoadout || 'su30_bomb';
        const meta0 = getCasMeta(ld0);
        const stock0 = profile.supports[meta0.stockKey] || 0;
        if (stock0 <= 0 && profile.credits < meta0.cost) {
            showToast(`⚠ Cần 1 lượt ${meta0.aircraft} trong Kho hoặc $${meta0.cost} để gọi khẩn cấp (hiện có $${profile.credits})!`, 'red');
            return;
        }
    } else if (type === 'artillery') {
        const aSel = document.getElementById('art-loadout-select');
        const aLd = (aSel && aSel.value) || state.artLoadout || 'art_155';
        if (!isArtilleryAvailableForMission(aLd, state.mission)) {
            showToast('⚠ Tổ hợp pháo phản lực này không phù hợp với địa hình/thời kỳ của bản đồ hiện tại! Hãy chọn loại khác.', 'amber');
            return;
        }
        const aMeta = getArtilleryMeta(aLd);
        const aStock = profile.supports[aMeta.stockKey] || 0;
        if (aStock <= 0 && profile.credits < aMeta.cost) {
            showToast(`⚠ Cần 1 lượt ${aMeta.label} trong Kho hoặc $${aMeta.cost} (hiện có $${profile.credits})!`, 'red');
            return;
        }
    } else if (type === 's125') {
        const sStock = profile.supports.s125 || 0;
        if (sStock <= 0 && profile.credits < 520) {
            showToast(`⚠ Cần 1 tổ hợp S-125-2TM trong Kho hoặc $520 để triển khai khẩn (hiện có $${profile.credits})!`, 'red');
            return;
        }
    } else if ((profile.supports[type] || 0) <= 0) {
        showToast('⚠ Hết lượt hỗ trợ này! Hãy mua thêm trong 🛒 Kho Vũ Khí.', 'red');
        return;
    }
    state.targetingSkill = false;
    state.targetingGrenade = false;
    state.targetingSupport = (state.targetingSupport === type) ? null : type;
    sfx.click();
    if (state.targetingSupport === 'uav') showToast('🛸 Chạm/click vị trí trên bản đồ để phóng UAV Trinh Sát (quét 18s).', 'cyan');
    if (state.targetingSupport === 'artillery') {
        const aSel = document.getElementById('art-loadout-select');
        const aLd = (aSel && aSel.value) || state.artLoadout || 'art_155';
        state.artLoadout = aLd;
        const aMeta = getArtilleryMeta(aLd);
        const cNote = (profile.supports[aMeta.stockKey] || 0) > 0 ? '' : ` [Chi trực tiếp $${aMeta.cost}]`;
        showToast(`${aMeta.label}${cNote}: Click tâm vùng mục tiêu!`, 'amber');
    }
    if (state.targetingSupport === 's125') showToast('🚀 Chạm/click vị trí trên đất liền để triển khai Tổ hợp Phòng không S-125-2TM Pechora (bắn hạ UAV địch 1100m + 4 quả V-601P)!', 'emerald');
                if (state.targetingSupport === 'cas') {
        const selEl = document.getElementById('cas-loadout-select');
        const mode = (selEl && selEl.value) || state.casLoadout || 'su30_bomb';
        state.casLoadout = mode;
        const activeSams = (state.samSites || []).filter(s => s.alive && !s.isTrainingSam).length;
        const meta = getCasMeta(mode);
        const pct = Math.round(meta.interceptChance * 100);
        const samWarn = activeSams > 0 ? ` ⚠️ Còn ${activeSams} SAM: chỉ ${pct}% bị đánh chặn!` : ' ✅ Không phận sạch (100% thành công)!';
        const costNote = (profile.supports[meta.stockKey] || 0) > 0 ? '' : ` [Chi trực tiếp $${meta.cost}]`;
        const modeTxt = mode === 'b52_carpet' ? '🛩️ B-52 Stratofortress (Rải thảm 20 Bom hạng nặng 1200m — cẩn thận SAM!): Click tâm tuyến cần san phẳng!'
            : (mode === 'tu160_swan' ? '🦢 Tu-160 Thiên Nga Trắng (4× Kh-101 + 10 Bom nhiệt áp siêu thanh): Click tâm căn cứ địch!'
            : (mode === 'b2_spirit' ? '🦇 B-2 Spirit (14 Bom chiến lược tàng hình): Click tâm hành lang cần san phẳng!'
            : (mode === 'f22_intercept' ? '🦅 F-22 Raptor (Đánh chặn): Click vùng có J-20/Su-30, UAV địch hoặc SAM!'
            : (mode === 'su34_supercas' ? '⚡ Su-34 Fullback (Siêu CAS — 2× Kh-59M + 6× Bom lượn FAB-500 UMPK): Click tâm phòng tuyến cần nghiền nát!'
            : (mode === 'mq9_reaper' ? '🛸 MQ-9 Reaper (Trinh sát 440m + 4× Hellfire): Click vùng cần tuần tra & diệt mục tiêu!'
            : (mode === 'f35_jdam' ? '✈️ F-35 Lightning II (3× JDAM tàng hình): Click mục tiêu cần oanh kích chính xác!'
            : (mode === 'su30_bomb' ? '✈️ Su-30MK2 (Bom KAB-500): Click vị trí cần đánh bom chính xác!'
            : (mode === 'su30_atgm' ? '🚀 Su-30MK2 (Tên lửa ATGM): Click khu vực có Xe bọc thép/SAM/Boss!'
            : '💣 Su-22M3 (Rải thảm 10 quả FAB-250): Click tâm tuyến cần rải bom!'))))))));
        showToast(modeTxt + costNote + samWarn, (activeSams > 0 && pct >= 50) ? 'red' : 'amber');
    }
    updateHUD();
}

function executeSupportStrike(type, wx, wy) {
    if ((type === 'artillery' || type === 'cas') && checkTb1CommandPavilionFire(wx, wy, getSelectedUnit())) { state.targetingSupport = null; return; }
    const isFreeRangeExec = !!(state.mission && state.mission.isTrainingRange);
    if (isFreeRangeExec) {
        addFloatingText(wx, wy - 44, '🎯 ĐẠN HUẤN LUYỆN TB1 (MIỄN PHÍ)', '#34d399');
    } else if (type === 'cas') {
        const selEl = document.getElementById('cas-loadout-select');
        const ld = (selEl && selEl.value) || state.casLoadout || 'su30_bomb';
        const meta = getCasMeta(ld);
        if (state.mission && state.mission.isTrainingRange) {
            addFloatingText(wx, wy - 44, `✈️ ${meta.short || 'CAS'} TB1 (MIỄN PHÍ)!`, '#34d399');
        } else if ((profile.supports[meta.stockKey] || 0) > 0) {
            profile.supports[meta.stockKey]--;
        } else if (profile.credits >= meta.cost) {
            profile.credits -= meta.cost;
            addFloatingText(wx, wy - 44, `-$${meta.cost} CHI VIỆN KHẨN!`, '#fbbf24');
        } else {
            state.targetingSupport = null; updateHUD(); return;
        }
    } else if (type === 'artillery') {
        const aSel = document.getElementById('art-loadout-select');
        const aLd = (aSel && aSel.value) || state.artLoadout || 'art_155';
        const aMeta = getArtilleryMeta(aLd);
        if (state.mission && state.mission.isTrainingRange) {
            addFloatingText(wx, wy - 44, `💥 PHÁO BINH TB1 (MIỄN PHÍ)!`, '#34d399');
        } else if ((profile.supports[aMeta.stockKey] || 0) > 0) {
            profile.supports[aMeta.stockKey]--;
        } else if (profile.credits >= aMeta.cost) {
            profile.credits -= aMeta.cost;
            addFloatingText(wx, wy - 44, `-$${aMeta.cost} CHI VIỆN PHÁO!`, '#fbbf24');
        } else {
            state.targetingSupport = null; updateHUD(); return;
        }
    } else if (type === 's125') {
        if (state.mission && state.mission.isTrainingRange) {
            addFloatingText(wx, wy - 44, '🚀 S-125 TB1 (MIỄN PHÍ)!', '#34d399');
        } else if ((profile.supports.s125 || 0) > 0) {
            profile.supports.s125--;
        } else if (profile.credits >= 520) {
            profile.credits -= 520;
            addFloatingText(wx, wy - 44, '-$520 TRIỂN KHAI S-125!', '#34d399');
        } else {
            state.targetingSupport = null; updateHUD(); return;
        }
    } else {
        if ((profile.supports[type] || 0) <= 0) { state.targetingSupport = null; updateHUD(); return; }
        profile.supports[type]--;
    }
    saveProfile();
    state.targetingSupport = null;

    if (type === 's125') {
        sfx.radioCall();
        state.friendlySams = state.friendlySams || [];
        state.friendlySams.push({
            id: `fs125_${Date.now()}_${Math.floor(Math.random() * 999)}`,
            x: wx, y: wy, alive: true, ammo: 4, maxAmmo: 4,
            radarAngle: 0, fireCd: 0.4, label: 'S-125-2TM PECHORA'
        });
        addFloatingText(wx, wy - 24, '🚀 ĐÃ TRIỂN KHAI S-125-2TM!', '#34d399');
        showToast('🚀 Tổ hợp phòng không S-125-2TM Pechora đã sẵn sàng! Tự động bắn hạ UAV địch (1100m), giảm 15% SAM địch & yểm trợ 4 quả V-601P!', 'emerald');
    } else if (type === 'uav') {
        sfx.uavPing();
        state.uavs.push({ cx: wx, cy: wy, x: wx + 115, y: wy, orbitAngle: 0, radius: 410, life: 18, maxLife: 18 });
        addFloatingText(wx, wy - 20, '🛸 UAV TRINH SÁT!', '#22d3ee');
        showToast('🛸 UAV đã vào quỹ đạo! Đang quét sạch Sương mù khu vực!', 'cyan');
    } else if (type === 'artillery') {
        sfx.shellWhistle();
        const aSel = document.getElementById('art-loadout-select');
        const aLd = (aSel && aSel.value) || state.artLoadout || 'art_155';
        state.artLoadout = aLd;
        const aMeta = getArtilleryMeta(aLd);
        const artDelay = state.squad.some(s => s.id === 'comms' && s.alive) ? 1.4 : 2.2;
        state.artilleries.push({
            x: wx, y: wy, radius: aMeta.radius, delay: artDelay,
            shellsLeft: aMeta.shells, shellTimer: 0,
            interval: aMeta.interval, blastR: aMeta.blastR, dmg: aMeta.dmg,
            isThermo: !!aMeta.isThermo, isGuided: !!aMeta.isGuided, label: aMeta.label
        });
        addFloatingText(wx, wy - 24, `${aMeta.label} (${artDelay}s)!`, aMeta.isGuided ? '#38bdf8' : (aMeta.isThermo ? '#f43f5e' : '#fb923c'));
        showToast(`${aMeta.label} đang bay tới! Rời khỏi vùng đỏ ngay!`, 'amber');
    } else if (type === 'cas') {
        sfx.radioCall();
        const selEl = document.getElementById('cas-loadout-select');
        const loadout = (selEl && selEl.value) || state.casLoadout || 'su30_bomb';
        state.casLoadout = loadout;
        const meta = getCasMeta(loadout);
        const aircraft = meta.aircraft;
        const halfLen = loadout === 'b52_carpet' ? 600 : (loadout === 'tu160_swan' ? 520 : (loadout === 'b2_spirit' ? 480 : (loadout === 'su34_supercas' ? 410 : (loadout === 'su22_carpet' ? 360 : (loadout === 'f22_intercept' ? 420 : 260)))));
        const casDelay = state.squad.some(s => s.id === 'comms' && s.alive) ? 1.05 : 1.65;
        state.casStrikes.push({
            cx: wx, cy: wy,
            loadout, aircraft, interceptChance: meta.interceptChance,
            x1: clamp(wx - halfLen, 20, WORLD_W - 20), y1: clamp(wy + 65, 20, WORLD_H - 20),
            x2: clamp(wx + halfLen, 20, WORLD_W - 20), y2: clamp(wy - 65, 20, WORLD_H - 20),
            delay: casDelay, progress: 0, burstCd: 0, bombsDropped: 0, payloadReleased: false,
            started: false, intercepted: false,
            jetX: wx - halfLen, jetY: wy + 65
        });
        const lbl = meta.label;
        addFloatingText(wx, wy - 22, `✈️ ${lbl} (${casDelay.toFixed(1)}s)!`, '#f87171');
        const activeSams = (state.samSites || []).filter(s => s.alive && !s.isTrainingSam).length;
        const pct = Math.round(meta.interceptChance * 100);
        if (activeSams > 0) {
            showToast(`✈️ Đã gọi ${lbl}! ⚠️ Còn ${activeSams} SAM — xác suất bị đánh chặn: ${pct}%!`, pct >= 50 ? 'red' : 'amber');
        } else {
            showToast(`✈️ ${lbl} đang lao tới công kích (không phận an toàn 100%)!`, 'amber');
        }
    }
    if (state.paused) {
        state.paused = false; // Auto-unpause so commander sees the strike immediately!
    }
    updateHUD();
}

// --- SPECIALIST SKILLS ---
function toggleGrenadeTargeting() {
    const u = getSelectedUnit();
    if (!u || !u.alive) return;
    if (u.isSwimming) { showToast('🏊 Đang bơi không thể ném lựu đạn!', 'red'); return; }
    if (u.grenades <= 0) { showToast(`⚠ ${u.name} đã hết lựu đạn cá nhân!`, 'red'); return; }
    state.targetingSkill = false;
    state.targetingSupport = null;
    state.targetingLaw = false;
    state.targetingGrenade = !state.targetingGrenade;
    sfx.click();
    if (state.targetingGrenade) {
        showToast('💣 Chạm/click trong vòng cam để ném Lựu đạn (phá địch & mục tiêu, KHÔNG phá tường)!', 'amber');
    }
    updateHUD();
}

function executeGrenadeThrow(u, wx, wy) {
    if (checkTb1CommandPavilionFire(wx, wy, u)) { state.targetingGrenade = false; return; }
    if (!u || !u.alive || u.grenades <= 0) { state.targetingGrenade = false; updateHUD(); return; }
    if (u.isSwimming) { showToast('🏊 Đang bơi không thể ném lựu đạn!', 'red'); state.targetingGrenade = false; updateHUD(); return; }
    if (dist(u.x, u.y, wx, wy) > 145) { showToast('Ngoài tầm ném tay lựu đạn (tối đa 145m)!', 'red'); return; }
    if (!(state.mission && state.mission.isTrainingRange)) u.grenades--;
    u.angle = Math.atan2(wy - u.y, wx - u.x);
    state.targetingGrenade = false;
    sfx.decoy();
    state.grenades.push({ x1: u.x, y1: u.y, x2: wx, y2: wy, x: u.x, y: u.y, progress: 0, fuse: 0.45 });
    addFloatingText(u.x, u.y - 20, '💣 NÉM LỰU ĐẠN!', '#fb923c');
    showToast(`💣 ${u.name} đã ném lựu đạn! (Còn ${u.grenades})`, 'amber');
    updateHUD();
}

function toggleLawTargeting() {
    const u = getSelectedUnit();
    if (u && u.isCliffClimbing) { showToast('🧗 Đang leo dây vách núi — không thể bắn LAW, chỉ bắn được súng cá nhân (chậm & kém chính xác)!', 'amber'); return; }
    if (!u || !u.alive) return;
    if (u.id !== 'leader' && u.id !== 'demo' && u.id !== 'demo2') {
        showToast('🚀 Chỉ CHỈ HUY và CÔNG BINH mới mang súng chống tăng cá nhân LAW!', 'amber');
        return;
    }
    if (u.isSwimming) { showToast('🏊 Đang bơi không thể bắn súng chống tăng!', 'red'); return; }
    if (!u.lawAmmo || u.lawAmmo <= 0) {
        showToast(`⚠ ${u.name} đã bắn & vứt bỏ ống chống tăng LAW (chỉ dùng 1 lần)!`, 'red');
        return;
    }
    state.targetingSkill = false;
    state.targetingSupport = null;
    state.targetingGrenade = false;
    state.targetingLaw = !state.targetingLaw;
    sfx.click();
    if (state.targetingTandem) {
        const u = getSelectedUnit();
        if (u && u.alive) {
            ctx.save(); ctx.strokeStyle = 'rgba(56,189,248,0.85)'; ctx.lineWidth = 2; ctx.setLineDash([10, 6]);
            ctx.beginPath(); ctx.arc(u.x, u.y, 440, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = '#fbbf24'; ctx.beginPath(); ctx.moveTo(u.x, u.y); ctx.lineTo(mouseWorld.x, mouseWorld.y); ctx.stroke(); ctx.setLineDash([]);
            ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillText('🎯 TANDEM 2 TẦNG (PHÁ ERA + XUYÊN GIÁP T-90)', mouseWorld.x, mouseWorld.y - 16);
            ctx.restore();
        }
    }
    if (state.targetingLaw) {
        showToast('🚀 Chạm/click trong vòng đỏ (370m) để bắn Súng chống tăng LAW — dùng 1 lần rồi vứt ống!', 'red');
    }
    updateHUD();
}

function executeLawShot(u, wx, wy) {
    if (checkTb1CommandPavilionFire(wx, wy, u)) { state.targetingLaw = false; return; }
    if (!u || !u.alive || !u.lawAmmo || u.lawAmmo <= 0) { state.targetingLaw = false; updateHUD(); return; }
    if (u.isSwimming) { showToast('🏊 Đang bơi không thể bắn súng chống tăng!', 'red'); state.targetingLaw = false; updateHUD(); return; }
    if (dist(u.x, u.y, wx, wy) > 370) { showToast('Ngoài tầm bắn súng chống tăng LAW (370m)!', 'red'); return; }
    u.lawAmmo = 0;
    const ang = Math.atan2(wy - u.y, wx - u.x);
    u.angle = ang;
    state.targetingLaw = false;
    sfx.explosion();
    // Drop the spent launcher tube right beside the operator!
    const dropAng = ang + Math.PI * 0.62;
    state.discardedTubes.push({
        x: u.x + Math.cos(dropAng) * 14,
        y: u.y + Math.sin(dropAng) * 14,
        angle: ang + 0.55,
        smokeTimer: 4.5
    });
    // Backblast smoke puff behind the launcher
    state.effects.push({ type: 'noise', x: u.x - Math.cos(ang) * 16, y: u.y - Math.sin(ang) * 16, r: 8, maxR: 38, life: 0.45, maxLife: 0.45, color: 'rgba(226,232,240,0.65)' });
    state.lawRockets.push({
        x: u.x + Math.cos(ang) * 16,
        y: u.y + Math.sin(ang) * 16,
        tx: wx, ty: wy,
        angle: ang,
        speed: 560
    });
    addFloatingText(u.x, u.y - 22, '🚀 BẮN LAW! VỨT ỐNG!', '#f87171');
    showToast(`🚀 ${u.name} đã phóng tên lửa chống tăng LAW và vứt bỏ vỏ ống!`, 'amber');
    updateHUD();
}

function toggleTandemTargeting() {
    const u = getSelectedUnit();
    if (u && u.isCliffClimbing) { showToast('🧗 Đang leo dây vách núi — không thể bắn Tandem AT, chỉ bắn được súng cá nhân (chậm & kém chính xác)!', 'amber'); return; }
    if (!u || !u.alive || u.isVehicle) return;
    if (u.isSwimming) { showToast('🏊 Đang bơi không thể bắn chống tăng 2 tầng!', 'red'); return; }
    const stock = profile.supports.tandem || 0;
    if (!(state.mission && state.mission.isTrainingRange) && stock <= 0 && profile.credits < 220) {
        showToast(`⚠ Cần 1 đạn Chống Tăng 2 Tầng Tandem trong Kho Vũ Khí hoặc $220 để gọi khẩn (hiện có $${profile.credits})!`, 'red');
        return;
    }
    state.targetingSkill = false;
    state.targetingSupport = null;
    state.targetingGrenade = false;
    state.targetingLaw = false;
    state.targetingMine = false;
    state.targetingEmpGrenade = false;
    state.targetingUgl = false;
    state.targetingFreeFire = false;
    state.targetingTandem = !state.targetingTandem;
    sfx.click();
    if (state.targetingTandem) {
        const costNote = stock > 0 ? `(Còn ${stock} quả trong kho)` : `(Chi khẩn $220)`;
        showToast(`🎯 Chống Tăng 2 Tầng Tandem ${costNote}: Click xe tăng T-90 (≤440m) — Tầng 1 phá ERA, Tầng 2 xuyên giáp diệt 1 phát!`, 'amber');
    }
    updateHUD();
}

function executeTandemShot(u, wx, wy) {
    if (checkTb1CommandPavilionFire(wx, wy, u)) { state.targetingTandem = false; return; }
    if (!u || !u.alive || u.isVehicle || u.isSwimming) { state.targetingTandem = false; updateHUD(); return; }
    const d = dist(u.x, u.y, wx, wy);
    if (d > 440) { showToast('⚠ Mục tiêu quá xa tầm bắn Tandem (tối đa 440m)!', 'red'); return; }
    if (state.mission && state.mission.isTrainingRange) {
        addFloatingText(u.x, u.y - 38, '🎯 TANDEM TB1 (MIỄN PHÍ)', '#34d399');
    } else if ((profile.supports.tandem || 0) > 0) {
        profile.supports.tandem--;
    } else if (profile.credits >= 220) {
        profile.credits -= 220;
        addFloatingText(u.x, u.y - 38, '-$220 TANDEM!', '#fbbf24');
    } else {
        state.targetingTandem = false; updateHUD(); return;
    }
    saveProfile();
    state.targetingTandem = false;
    const ang = Math.atan2(wy - u.y, wx - u.x);
    u.angle = ang;
    sfx.antiTankFire();
    state.lawRockets.push({
        x: u.x + Math.cos(ang) * 18, y: u.y + Math.sin(ang) * 18,
        tx: wx, ty: wy, angle: ang, speed: 680, shooter: u, isTandem: true
    });
    addFloatingText(u.x, u.y - 26, '🎯 PHÓNG ĐẠN 2 TẦNG TANDEM!', '#38bdf8');
    emitNoise(u.x, u.y, 380, 90, false);
    if (state.paused) state.paused = false;
    updateHUD();
}

function toggleMineTargeting() {
    const u = getSelectedUnit();
    if (!u || !u.alive || !u.mines || u.mines <= 0) {
        showToast('⚠️ Chỉ Công binh còn Mìn mới có thể cài mìn!', 'amber');
        return;
    }
    if (u.isSwimming) { showToast('🏊 Đang bơi không thể cài mìn!', 'red'); return; }
    state.targetingSupport = null;
    state.targetingSkill = false;
    state.targetingGrenade = false;
    state.targetingLaw = false;
    state.targetingMine = !state.targetingMine;
    sfx.click();
    if (state.targetingMine) {
        const preStart = state.paused && state.time < 0.5;
        showToast(preStart
            ? `💣 CHẾ ĐỘ CÀI MÌN TRƯỚC TRẬN (${u.mines} quả): Click lên mặt đất để rải mìn chặn địch trước khi ấn Thực thi!`
            : `💣 CHẾ ĐỘ CÀI MÌN (${u.mines} quả): Click lên mặt đất trong bán kính 180m quanh Công binh!`, 'emerald');
    }
    updateHUD();
}

function executePlantMine(u, wx, wy) {
    const isFreeTb1 = !!(state.mission && state.mission.isTrainingRange);
    if (!u || !u.alive || (!isFreeTb1 && (!u.mines || u.mines <= 0))) { state.targetingMine = false; updateHUD(); return; }
    if (isPointInDeepWater(wx, wy)) {
        showToast('🌊 Không thể cài mìn dưới nước sâu — hãy chọn mặt đất / bãi biển!', 'red');
        return;
    }
    const gx = clamp(wx, 24, WORLD_W - 24), gy = clamp(wy, 24, WORLD_H - 24);
    // If soldier is already right at the spot (<= 46px), plant immediately!
    if (dist(u.x, u.y, gx, gy) <= 46) {
        if (!isFreeTb1) u.mines--;
        state.mines.push({ id: `mine_${Date.now()}_${Math.random()}`, x: gx, y: gy, armed: true, ownerId: u.id });
        sfx.click();
        addFloatingText(gx, gy - 16, '✳️ ĐÃ CÀI MÌN!', '#34d399');
        if (!isFreeTb1 && u.mines <= 0) {
            state.targetingMine = false;
            showToast(`✳️ ${u.name} đã cài hết mìn!`, 'emerald');
        } else {
            showToast(`✳️ Đã cài 1 quả Mìn (còn ${isFreeTb1 ? '∞' : u.mines} quả — click tiếp để lập kế hoạch cài thêm).`, 'emerald');
        }
        updateHUD();
        return;
    }
    // Otherwise: Unlimited-range planned mine-laying! Queue the spot & auto-route soldier there!
    u.pendingMines = u.pendingMines || [];
    if (!isFreeTb1 && u.pendingMines.length >= u.mines) {
        showToast(`⚠️ Đã lên kế hoạch dùng hết ${u.mines} quả mìn hiện có của ${u.name}!`, 'amber');
        state.targetingMine = false; updateHUD(); return;
    }
    u.pendingMines.push({ x: gx, y: gy });
    const fromPt = (u.waypoints && u.waypoints.length > 0) ? u.waypoints[u.waypoints.length - 1] : { x: u.x, y: u.y };
    const leg = findSmartPath(u, fromPt.x, fromPt.y, gx, gy);
    u.waypoints = (u.waypoints || []).concat(leg);
    sfx.waypoint();
    addFloatingText(gx, gy - 18, `📍 KẾ HOẠCH CÀI MÌN #${u.pendingMines.length}`, '#fde047');
    showToast(`📍 Đã lên kế hoạch để ${u.name} tự di chuyển tới cài mìn #${u.pendingMines.length} (bấm Space để Thực thi hoặc click thêm vị trí)!`, 'emerald');
    updateHUD();
}

function toggleEmpGrenadeTargeting() {
    const u = getSelectedUnit();
    if (!u || !u.alive || u.isVehicle || !u.empGrenades || u.empGrenades <= 0) {
        showToast('⚡ Thành viên này đã hết Lựu đạn EMP!', 'amber');
        return;
    }
    if (u.isSwimming) { showToast('🏊 Đang bơi không thể ném Lựu đạn EMP!', 'red'); return; }
    state.targetingSupport = null;
    state.targetingSkill = false;
    state.targetingGrenade = false;
    state.targetingLaw = false;
    state.targetingMine = false;
    state.targetingEmpGrenade = !state.targetingEmpGrenade;
    sfx.click();
    if (state.targetingEmpGrenade) {
        showToast(`⚡ Click trong vòng 235m để ném Lựu đạn EMP (tắt Ụ súng, Chó Robot, Camera/Laser 12s — còn ${u.empGrenades} quả)!`, 'cyan');
    }
    updateHUD();
}

function executeEmpGrenadeThrow(u, wx, wy) {
    if (!u || !u.alive || u.isVehicle || !u.empGrenades || u.empGrenades <= 0) { state.targetingEmpGrenade = false; state.targetingUgl = false; state.targetingFreeFire = false; updateHUD(); return; }
    if (dist(u.x, u.y, wx, wy) > 155) { showToast('⚡ Quá tầm ném tay Lựu đạn EMP (tối đa 155m)!', 'red'); return; }
    if (!(state.mission && state.mission.isTrainingRange)) u.empGrenades--;
    u.angle = Math.atan2(wy - u.y, wx - u.x);
    state.targetingEmpGrenade = false; state.targetingUgl = false; state.targetingFreeFire = false;
    state.grenades.push({ x1: u.x, y1: u.y, x2: wx, y2: wy, x: u.x, y: u.y, progress: 0, flightDur: 0.42, fuse: 0.2, isEmp: true });
    sfx.click();
    addFloatingText(u.x, u.y - 20, '⚡ NÉM EMP!', '#22d3ee');
    updateHUD();
}

function toggleUglTargeting() {
    const u = getSelectedUnit();
    if (u && u.isCliffClimbing) { showToast('🧗 Đang leo dây vách núi — không thể bắn 40mm SPL-40, chỉ bắn được súng cá nhân (chậm & kém chính xác)!', 'amber'); return; }
    if (!u || !u.alive || u.isVehicle || !u.hasUgl || !u.uglAmmo || u.uglAmmo <= 0) {
        showToast('💥 Thành viên này không mang súng STV phóng lựu hoặc đã hết đạn 40mm!', 'amber');
        return;
    }
    if (u.isSwimming) { showToast('🏊 Đang bơi không thể bắn ống phóng lựu 40mm!', 'red'); return; }
    const nextUgl = !state.targetingUgl;
    state.targetingSupport = null;
    state.targetingSkill = false;
    state.targetingGrenade = false;
    state.targetingEmpGrenade = false;
    state.targetingFreeFire = false;
    state.targetingLaw = false;
    state.targetingTandem = false;
    state.targetingMine = false;
    state.targetingUgl = nextUgl;
    sfx.click();
    if (state.targetingUgl) {
        showToast(`💥 PHÓNG LỰU 40mm (SPL-40): Click mục tiêu trong vòng 410m — nổ ngay khi chạm đích (còn ${u.uglAmmo} quả)!`, 'amber');
    }
    updateHUD();
}

function executeUglFire(u, wx, wy) {
    if (checkTb1CommandPavilionFire(wx, wy, u)) { state.targetingUgl = false; return; }
    if (!u || !u.alive || u.isVehicle || !u.hasUgl || !u.uglAmmo || u.uglAmmo <= 0) { state.targetingUgl = false; updateHUD(); return; }
    if (dist(u.x, u.y, wx, wy) > 485) { showToast('💥 Quá tầm bắn ống phóng lựu 40mm SPL-40 (tối đa 480m)!', 'red'); return; }
    if (!(state.mission && state.mission.isTrainingRange)) u.uglAmmo--;
    u.angle = Math.atan2(wy - u.y, wx - u.x);
    state.targetingUgl = false;
    state.grenades.push({ x1: u.x, y1: u.y, x2: wx, y2: wy, x: u.x, y: u.y, progress: 0, flightDur: 0.36, fuse: 0.02, isUgl40: true });
    state.effects.push({ type: 'muzzle', x: u.x + Math.cos(u.angle) * 18, y: u.y + Math.sin(u.angle) * 18, life: 0.1, maxLife: 0.1 });
    sfx.sniperShot();
    addFloatingText(u.x, u.y - 22, '💥 BẮN 40mm SPL-40!', '#fb923c');
    emitNoise(u.x, u.y, 240, 50, false);
    updateHUD();
}

function toggleFreeFireTargeting() {
    const units = getSelectedUnits().filter(u => u.alive);
    if (!units.length) return;
    if (units.every(u => u.isSwimming)) {
        showToast('🏊 Đang bơi không thể bắn áp chế!', 'red');
        return;
    }
    // Bấm Q lần 2 khi đang bắn áp chế -> HỦY BẮN ÁP CHẾ NGAY!
    if (!state.targetingFreeFire && units.some(u => u.freeFireTarget)) {
        for (const u of units) u.freeFireTarget = null;
        sfx.click();
        addFloatingText(units[0].x, units[0].y - 24, '🛑 NGỪNG BẮN ÁP CHẾ', '#cbd5e1');
        showToast('🛑 Đã hủy chế độ Bắn áp chế!', 'amber');
        updateHUD();
        return;
    }
    state.targetingSupport = null;
    state.targetingSkill = false;
    state.targetingGrenade = false;
    state.targetingEmpGrenade = false;
    state.targetingUgl = false;
    state.targetingLaw = false;
    state.targetingMine = false;
    state.targetingFreeFire = !state.targetingFreeFire;
    sfx.click();
    if (state.targetingFreeFire) {
        showToast('🔥 BẮN ÁP CHẾ [Q]: Click vào bất kỳ hướng / vị trí nào trên bản đồ để bắn áp chế liên tục (bấm Q lần nữa để hủy bắn)!', 'amber');
    }
    updateHUD();
}

function executeFreeFireOrder(wx, wy) {
    if (checkTb1CommandPavilionFire(wx, wy, getSelectedUnit())) { state.targetingFreeFire = false; return; }
    const units = getSelectedUnits().filter(u => u.alive && !u.isSwimming);
    state.targetingFreeFire = false;
    if (!units.length) { updateHUD(); return; }
    for (const u of units) {
        u.freeFireTarget = { x: wx, y: wy };
        u.angle = Math.atan2(wy - u.y, wx - u.x);
    }
    sfx.click();
    addFloatingText(wx, wy - 18, `🔥 BẮN ÁP CHẾ (${units.length} LÍNH)!`, '#fb923c');
    showToast(`🔥 Đã lệnh ${units.length} chiến sĩ bắn áp chế về hướng chỉ định! (Bấm Q lần nữa để hủy bắn)`, 'amber');
    updateHUD();
}

function activateSelectedSkill() {
    const u = getSelectedUnit();
    if (!u || !u.alive) return;
    if (u.isSwimming) { showToast('🏊 Đang bơi không thể sử dụng kỹ năng!', 'red'); return; }
    if (u.skillCd > 0) { showToast(`Kỹ năng ${u.skillName} đang hồi (${Math.ceil(u.skillCd)}s)!`, 'amber'); return; }
    state.targetingSupport = null;
    state.targetingGrenade = false;
    state.targetingLaw = false;
    if (u.id === 'comms') {
        u.skillCd = u.skillMaxCd; sfx.powerDown();
        state.effects.push({ type: 'noise', x: u.x, y: u.y, r: 12, maxR: 360, life: 0.85, maxLife: 0.85, color: 'rgba(34, 211, 238, 0.9)' });
        let jammed = 0;
        for (const c of state.cameras) { if (c.active && dist(u.x, u.y, c.x, c.y) <= 360) { c.empTimer = 12; jammed++; } }
        for (const l of state.lasers) { if (l.active && dist(u.x, u.y, (l.x1 + l.x2) / 2, (l.y1 + l.y2) / 2) <= 360) { l.empTimer = 12; jammed++; } }
        for (const e of state.enemies) {
            if (!e.alive || dist(u.x, u.y, e.x, e.y) > 360) continue;
            if (e.role === 'officer') {
                e.radioProgress = 0; e.jammedTimer = 12; jammed++;
                addFloatingText(e.x, e.y - 24, '📡 MẤT SÓNG 12s!', '#22d3ee');
            } else if (e.role === 'robodog') {
                e.empTimer = 14; e.alertState = 'patrol'; e.suspicion = 0; jammed++;
                addFloatingText(e.x, e.y - 26, '🤖⚡ CHÓ ROBOT TÊ LIỆT 14s!', '#22d3ee');
            } else if (e.role === 'turret') {
                e.empTimer = 14; e.alertState = 'patrol'; e.suspicion = 0; jammed++;
                addFloatingText(e.x, e.y - 28, '🔫⚡ Ụ SÚNG TÊ LIỆT 14s!', '#22d3ee');
            }
        }
        addFloatingText(u.x, u.y - 22, '⚡ XUNG NHIỄU EMP!', '#22d3ee');
        showToast(jammed > 0 ? `📡 LIÊN LẠC đã gây nhiễu ${jammed} thiết bị/sĩ quan địch trong 12 giây!` : '📡 Đã phát xung nhiễu EMP 360m!', 'cyan');
        updateHUD(); return;
    }
    state.targetingMine = false;

    if (u.isAlliedBoat) {
        u.skillCd = u.skillMaxCd;
        u.turboTimer = 5.0;
        sfx.click();
        state.effects.push({ type: 'noise', x: u.x, y: u.y, r: 14, maxR: 120, life: 0.55, maxLife: 0.55, color: 'rgba(56, 189, 248, 0.85)' });
        addFloatingText(u.x, u.y - 30, '⚡ TĂNG TỐC XUỒNG (+65% • 5s)!', '#38bdf8');
        showToast(`🚤 ${u.name} kích hoạt động cơ phản lực tăng +65% tốc độ trong 5 giây!`, 'cyan');
        updateHUD(); return;
    }
    if (u.isLoader) {
        u.skillCd = u.skillMaxCd; sfx.heal();
        state.effects.push({ type: 'noise', x: u.x, y: u.y, r: 12, maxR: 230, life: 0.75, maxLife: 0.75, color: 'rgba(250, 204, 21, 0.92)' });
        let count = 0;
        for (const ally of state.squad) {
            if (!ally.alive || ally.isVehicle) continue;
            if (dist(u.x, u.y, ally.x, ally.y) <= 230) {
                ally.lawAmmo = Math.min(3, (ally.lawAmmo || 0) + 1);
                ally.grenades = Math.min(5, (ally.grenades || 0) + 2);
                ally.empGrenades = Math.min(4, (ally.empGrenades || 0) + 1);
                if (ally.hasUgl) ally.uglAmmo = Math.min(ally.uglMaxAmmo || 5, (ally.uglAmmo || 0) + 2);
                if (typeof ally.maxAmmo === 'number') ally.ammo = ally.maxAmmo;
                if (ally.weapons) ally.weapons.forEach(w => { if (typeof w.maxAmmo === 'number') w.ammo = w.maxAmmo; });
                addFloatingText(ally.x, ally.y - 24, '📦 +1 LAW • +2 BOM • FULL ĐẠN', '#facc15');
                count++;
            }
        }
        let nestsReloaded = 0;
        for (const nest of (state.mgNests || [])) {
            if (dist(u.x, u.y, nest.x, nest.y) <= 240) {
                nest.ammo = nest.maxAmmo;
                addFloatingText(nest.x, nest.y - 26, '📦 FULL 240 ĐẠN 12.7mm!', '#facc15');
                nestsReloaded++;
            }
        }
        showToast(`📦 ${u.name} đã tiếp tế +1 LAW, +2 Bom & Full đạn cho ${count} chiến sĩ${nestsReloaded > 0 ? ` và nạp đầy ${nestsReloaded} ụ 12.7mm` : ''}!`, 'amber');
        updateHUD(); return;
    }
    if (u.id.startsWith('medic')) {
        u.skillCd = u.skillMaxCd; sfx.heal();
        state.effects.push({ type: 'heal', x: u.x, y: u.y, r: 10, maxR: 140, life: 0.6, maxLife: 0.6 });
        for (const ally of state.squad) {
            if (ally.alive && dist(u.x, u.y, ally.x, ally.y) <= 140) {
                const prev = ally.hp; ally.hp = Math.min(ally.maxHp, ally.hp + 65);
                if (ally.hp > prev) addFloatingText(ally.x, ally.y - 20, `+${Math.round(ally.hp - prev)} HP`, '#f472b6');
            }
        }
        showToast('✚ Nữ QUÂN Y đã hồi +65 HP cho đồng đội xung quanh!', 'emerald');
        updateHUD(); return;
    }
    if (u.id.startsWith('assault') || u.id.startsWith('at')) {
        u.skillCd = u.skillMaxCd; sfx.rifleShot();
        u.hp = Math.min(u.maxHp, u.hp + 30);
        addFloatingText(u.x, u.y - 22, '⚡ XUNG KÍCH +30 HP!', '#34d399');
        const targets = state.enemies.filter(e => e.alive && !e.moleDisguised && isPointRevealed(e.x, e.y, e.intelTimer) && dist(u.x, u.y, e.x, e.y) <= 245 && hasLineOfSight(u.x, u.y, e.x, e.y, true, false)).sort((a, b) => dist(u.x, u.y, a.x, a.y) - dist(u.x, u.y, b.x, b.y)).slice(0, 3);
        for (const t of targets) {
            damageEnemy(t, Math.round(u.damage * 1.45), u, false, false);
            state.effects.push({ type: 'tracer', x1: u.x, y1: u.y, x2: t.x, y2: t.y, color: '#34d399', life: 0.16, maxLife: 0.16 });
        }
        showToast(targets.length > 0 ? `⚡ ĐỘT KÍCH hạ loạt đạn xung kích trúng ${targets.length} địch!` : '⚡ ĐỘT KÍCH kích hoạt Xung kích (+30 HP)!', 'emerald');
        updateHUD(); return;
    }
    if (u.id.startsWith('mg')) {
        u.skillCd = u.skillMaxCd; sfx.rifleShot();
        state.effects.push({ type: 'noise', x: u.x, y: u.y, r: 10, maxR: 280, life: 0.65, maxLife: 0.65, color: 'rgba(248,113,113,0.8)' });
        const targets = state.enemies.filter(e => e.alive && !e.moleDisguised && isPointRevealed(e.x, e.y, e.intelTimer) && dist(u.x, u.y, e.x, e.y) <= 285 && hasLineOfSight(u.x, u.y, e.x, e.y, true, false)).sort((a, b) => dist(u.x, u.y, a.x, a.y) - dist(u.x, u.y, b.x, b.y)).slice(0, 5);
        for (const t of targets) {
            damageEnemy(t, 58, u, false, false);
            t.fireCd = Math.max(t.fireCd, 1.4);
            state.effects.push({ type: 'tracer', x1: u.x, y1: u.y, x2: t.x, y2: t.y, color: '#f87171', life: 0.2, maxLife: 0.2 });
        }
        addFloatingText(u.x, u.y - 22, '🔥 BÃO ĐẠN ÁP CHẾ!', '#f87171');
        showToast(targets.length > 0 ? `🔥 ĐẠI LIÊN xả bão đạn áp chế ${targets.length} tên địch!` : '🔥 ĐẠI LIÊN bắn áp chế khu vực!', 'amber');
        updateHUD(); return;
    }
    state.targetingSkill = !state.targetingSkill; sfx.click();
    if (state.targetingSkill) {
        if (u.id === 'leader') showToast('🪨 Chạm/click trong vòng tròn vàng để ném Mồi nhử dụ địch.', 'amber');
        if (u.isScout) showToast(`🔭 Chạm/click bất kỳ vị trí nào trong tầm ${getScoutBinocRange(u)}m để nhòm ống nhòm theo dõi trực tiếp!`, 'cyan');
        if (u.id.startsWith('sniper')) showToast('🎯 Chạm/click vào Địch hoặc Thùng nhiên liệu nổ trong tầm bắn!', 'amber');
        if (u.id.startsWith('demo')) showToast('💣 Chạm/click vào Tường yếu [C4], Mục tiêu C4 hoặc Cầu dao điện!', 'amber');
        if (u.id === 'apc') showToast('🚀 Chạm/click vào Xe Bọc Thép địch, Địch hoặc Thùng nổ trong vòng 440m để phóng Tên lửa AT!', 'amber');
    }
    updateHUD();
}

function executeTargetedSkill(u, wx, wy) {
    if (u.isScout) {
        const maxR = getScoutBinocRange(u);
        if (dist(u.x, u.y, wx, wy) > maxR) {
            showToast(`🔭 Ngoài tầm ống nhòm (${maxR}m)! Hãy tiến gần hơn hoặc leo lên Điểm cao (+40% tầm).`, 'red');
            return;
        }
        u.skillCd = u.skillMaxCd;
        u.waypoints = [];
        u.angle = Math.atan2(wy - u.y, wx - u.x);
        u.binocTarget = { x: wx, y: wy, radius: 195 };
        state.targetingSkill = false;
        sfx.click();
        addFloatingText(wx, wy - 20, '🔭 ĐANG NHÒM (THỜI GIAN THỰC)', '#2dd4bf');
        showToast(`🔭 TRINH SÁT đang nhòm ống nhòm vào tọa độ này (vùng quan sát hẹp 195m theo thời gian thực — di chuyển sẽ hạ ống nhòm)!`, 'cyan');
        updateHUD();
        return;
    }
    if (u.id === 'leader') {
        if (dist(u.x, u.y, wx, wy) > 290) { showToast('Ngoài tầm ném mồi nhử!', 'red'); return; }
        u.skillCd = u.skillMaxCd; state.targetingSkill = false; sfx.decoy();
        state.decoys.push({ x: wx, y: wy, life: 4.8 });
        state.effects.push({ type: 'noise', x: wx, y: wy, r: 8, maxR: 210, life: 0.85, maxLife: 0.85, color: 'rgba(251,191,36,0.85)' });
        addFloatingText(wx, wy - 12, 'MỒI NHỬ!', '#fbbf24');
        let lured = 0;
        for (const e of state.enemies) { if (e.alive && !e.moleDisguised && e.alertState !== 'combat' && dist(wx, wy, e.x, e.y) < 310) { alertEnemyToPos(e, wx, wy, 52); lured++; } }
        showToast(lured > 0 ? `🪨 Đã dụ ${lured} tên địch tới kiểm tra!` : '🪨 Đã ném mồi nhử!', 'amber');
    } else if (u.id.startsWith('sniper')) {
        const maxRange = (u.onVantage ? u.range * 1.3 : u.range) + 55;
        let target = null;
        for (const e of state.enemies) { if (e.alive && isPointRevealed(e.x, e.y, e.intelTimer) && dist(wx, wy, e.x, e.y) < 34) { target = e; break; } }
        if (!target) { for (const c of state.cameras) { if (c.active && isPointRevealed(c.x, c.y) && dist(wx, wy, c.x, c.y) < 28) { target = c; break; } } }
        if (!target) { for (const brl of state.barrels) { if (!brl.exploded && dist(wx, wy, brl.x, brl.y) < 32) { target = brl; break; } } }
        if (!target) { showToast('Hãy chạm/click trực tiếp vào tên địch hoặc Thùng nổ!', 'red'); return; }
        if (dist(u.x, u.y, target.x, target.y) > maxRange) { showToast('Ngoài tầm bắn tỉa! Thử đứng lên Điểm cao!', 'red'); return; }
        if (!hasLineOfSight(u.x, u.y, target.x, target.y, true, false)) { showToast('Bị tường hoặc địa vật che khuất tầm bắn!', 'red'); return; }
        u.skillCd = u.skillMaxCd; state.targetingSkill = false;
        fireUnitWeapon(u, target, true);
        showToast('🎯 BẮN TỈA đã khai hỏa phát bắn xuyên giáp!', 'emerald');
    } else if (u.id.startsWith('demo')) {
        let chosen = null;
        for (const w of state.walls) { if (w.type === 'weak_wall') { const mx = (w.x1 + w.x2) / 2, my = (w.y1 + w.y2) / 2; if (dist(wx, wy, mx, my) < 62) { chosen = { kind: 'weak_wall', targetId: w.id, x: mx, y: my }; break; } } }
        if (!chosen) { for (const t of state.c4Targets) { if (!t.destroyed && dist(wx, wy, t.x, t.y) < 62) { chosen = { kind: 'c4_target', targetId: t.id, x: t.x, y: t.y }; break; } } }
        if (!chosen) { for (const b of state.breakers) { if (!b.disabled && dist(wx, wy, b.x, b.y) < 58) { chosen = { kind: 'breaker', targetId: b.id, x: b.x, y: b.y }; break; } } }
        if (!chosen) { showToast('Hãy chạm vào Tường yếu [C4], Mục tiêu C4 hoặc Cầu dao điện!', 'red'); return; }
        state.targetingSkill = false;
        if (dist(u.x, u.y, chosen.x, chosen.y) < 48) {
            if (chosen.kind === 'breaker') { const b = state.breakers.find(br => br.id === chosen.targetId); if (b) disableBreaker(b, u); }
            else plantC4(u, chosen);
        } else {
            u.pendingDemoTask = chosen; u.waypoints = findSmartPath(u, u.x, u.y, chosen.x, chosen.y);
            showToast(chosen.kind === 'breaker' ? '⚡ CÔNG BINH đang tiến tới cắt cầu dao!' : '💣 CÔNG BINH đang tiến tới đặt C4!', 'amber');
        }
    } else if (u.id === 'apc') {
        if (dist(u.x, u.y, wx, wy) > 440) { showToast('Ngoài tầm Tên lửa AT (440m)!', 'red'); return; }
        if (!hasLineOfSight(u.x, u.y, wx, wy, true, false)) { showToast('Bị tường hoặc núi che khuất đường phóng tên lửa!', 'red'); return; }
        u.skillCd = u.skillMaxCd;
        u.angle = Math.atan2(wy - u.y, wx - u.x);
        state.targetingSkill = false;
        sfx.shellWhistle();
        state.bullets.push({
            x: u.x + Math.cos(u.angle) * 22, y: u.y + Math.sin(u.angle) * 22,
            vx: Math.cos(u.angle) * 620, vy: Math.sin(u.angle) * 620,
            fromPlayer: true, isRocket: true, blastR: 95, damage: 270, armorPiercing: true, shooter: u, life: 0.9, color: '#a3e635'
        });
        addFloatingText(u.x, u.y - 24, '🚀 PHÓNG TÊN LỬA AT!', '#a3e635');
    }
    updateHUD();
}

function plantC4(u, task) {
    u.skillCd = u.skillMaxCd; sfx.c4Beep();
    state.c4s.push({ x: task.x, y: task.y, timer: 3.0, kind: task.kind, targetId: task.targetId });
    addFloatingText(u.x, u.y - 20, 'ĐÃ ĐẶT C4 (3s)!', '#fb923c');
    showToast('⚠ C4 kích hoạt! Rời vùng nổ trong 3 giây!', 'amber');
}

// =========================================================================
// MAIN 60FPS RENDERING ENGINE (WITH FOG OF WAR, UAV, ARTILLERY & CAS)
// =========================================================================
// TB1 NATIONAL SHOOTING RANGE: DRIVEABLE ARMORED VEHICLES & COURSE PHYSICS
// =========================================================================
const driveKeys = { up: false, down: false, left: false, right: false };

function getVehicleTerrainType(x, y) {
    const m = state && state.mission;
    if (!m || !m.isTrainingRange) return 'offroad';
    // Water / River
    if (isPointInDeepWater(x, y) || (Math.abs(x - 3175) < 110 && y > 180 && y < 3280)) return 'water';
    // Anti-tank ditches / trenches
    for (const d of (m.tb1AntiTankDitches || [])) {
        if (x >= d.x - 12 && x <= d.x + d.w + 12 && y >= d.y - 12 && y <= d.y + d.h + 12) return 'trench';
    }
    if (x >= 1650 && x <= 2820 && y >= 1480 && y <= 2520) return 'trench';
    // Mountain range
    const mt = m.tb1MountainZone;
    if (mt) {
        const dx = (x - mt.cx) / mt.rx, dy = (y - mt.cy) / mt.ry;
        if (dx * dx + dy * dy <= 1.0) return 'mountain';
    }
    // Slalom curve track
    if (x >= 3460 && x <= 4420 && y >= 2480 && y <= 3520) return 'curve';
    // Highway straightaway
    if (x >= 1300 && x <= 3720 && Math.abs(y - 3420) <= 68) return 'road';
    return 'offroad';
}
