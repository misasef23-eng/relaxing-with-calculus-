// =========================================================================
// 09-tb1-systems.js — Hệ thống sống trên TB1 (5 xe thiết giáp, 4 ụ pháo Khu G bắn lần lượt, NPC, tập bắn RPK/B41)
// =========================================================================
'use strict';

function getActivePlayerVehicle() {
    if (!state || !state.trainingVehicles) return null;
    const su = getSelectedUnit();
    if (su && su.inVehicleId) return state.trainingVehicles.find(v => v.id === su.inVehicleId) || null;
    const grp = getSelectedUnits();
    for (const g of grp) {
        if (g.inVehicleId) return state.trainingVehicles.find(v => v.id === g.inVehicleId) || null;
    }
    return null;
}

function pruneExpiredJailSentences() {
    if (!profile || !profile.jailedUnits || typeof profile.jailedUnits !== 'object') return [];
    const now = Date.now();
    const released = [];
    for (const uid of Object.keys(profile.jailedUnits)) {
        const raw = profile.jailedUnits[uid];
        if (typeof raw === 'object' && raw !== null) {
            if ((raw.releaseAt && now >= raw.releaseAt) || (raw.missions !== undefined && raw.missions <= 0)) {
                delete profile.jailedUnits[uid];
                const t = SQUAD_TEMPLATES.find(x => x.id === uid);
                released.push(t ? t.name : uid);
            }
        } else if (!(raw > 0)) {
            delete profile.jailedUnits[uid];
        }
    }
    if (released.length > 0) saveProfile();
    return released;
}

function getUnitJailInfo(uid) {
    pruneExpiredJailSentences();
    if (!profile || !profile.jailedUnits || !profile.jailedUnits[uid]) return null;
    const raw = profile.jailedUnits[uid];
    if (typeof raw === 'number') return raw > 0 ? { missions: raw, releaseAt: Date.now() + 600000 } : null;
    return { missions: raw.missions || 1, releaseAt: raw.releaseAt || (Date.now() + 600000) };
}

function formatJailRemaining(releaseAt) {
    const sec = Math.max(0, Math.ceil((releaseAt - Date.now()) / 1000));
    const mm = String(Math.floor(sec / 60)).padStart(2, '0');
    const ss = String(sec % 60).padStart(2, '0');
    return `${mm}:${ss}`;
}

function checkTb1CommandPavilionFire(wx, wy, offenderUnit) {
    if (!state || !state.mission || !state.mission.isTrainingRange) return false;
    // Hitbox covering BOTH ★ ĐÀI CHỈ HUY & QUAN SÁT TB1 ★ AND 🕯️ BIA TƯỞNG NIỆM LIỆT SĨ (x: 3410..3800, y: 2370..2530)
    if (wx < 3410 || wx > 3800 || wy < 2370 || wy > 2530) return false;
    const hitMemorial = wx < 3540;
    const u = (offenderUnit && offenderUnit.alive && !offenderUnit.isVehicle)
        ? offenderUnit
        : (getSelectedUnit() || state.squad.find(s => s.alive && !s.isVehicle && !s.underArrest));
    if (!u || u.underArrest) return false;

    const targetPlace = hitMemorial ? 'Bia Tưởng Niệm Liệt sĩ' : 'Đài Chỉ Huy TB1';
    state.tb1NoFireWarnings = (state.tb1NoFireWarnings || 0) + 1;
    if (state.tb1NoFireWarnings === 1) {
        sfx.click();
        addFloatingText(wx, wy - 24, '🚫 KHU VỰC CẤM BẮN (CẢNH BÁO 1/2)!', '#facc15');
        showToast(`⚠️ CẢNH BÁO LẦN 1: Đây là KHU VỰC CẤM BẮN (${targetPlace})! Hệ thống đã khóa cò tránh bấm nhầm — tuyệt đối không bắn vào vùng khung đỏ!`, 'amber');
        return true;
    }
    if (state.tb1NoFireWarnings === 2) {
        sfx.alarm();
        addFloatingText(wx, wy - 24, '🚨 CẢNH BÁO CUỐI CÙNG (2/2)!', '#f87171');
        showToast(`🚨 CẢNH BÁO CUỐI CÙNG (LẦN 2/2): Dừng ngắm vào ${targetPlace} ngay! Nếu cố tình bắn thêm 1 lần nữa, Kiểm soát Quân sự sẽ bắt giam TÙ ÁN BINH!`, 'red');
        return true;
    }

    // Pull offender out of any vehicle and freeze them in surrender pose awaiting MP arrest!
    if (u.inVehicleId) {
        const tv = (state.trainingVehicles || []).find(v => v.id === u.inVehicleId);
        if (tv && tv.occupants) {
            tv.occupants = tv.occupants.filter(id => id !== u.id);
            u.x = clamp(tv.x + 36, 40, WORLD_W - 40);
            u.y = clamp(tv.y + 36, 40, WORLD_H - 40);
        }
        u.inVehicleId = null;
    }
    u.underArrest = true;
    u.waypoints = [];
    u.freeFireTarget = null;

    // Record persistent Tù Án Binh sentence immediately (1 combat mission OR 10 minutes real-time)
    if (!profile.jailedUnits || typeof profile.jailedUnits !== 'object') profile.jailedUnits = {};
    profile.jailedUnits[u.id] = { missions: 1, releaseAt: Date.now() + 10 * 60 * 1000 };
    saveProfile();

    // Dispatch 2 friendly Military Police (Kiểm soát Quân sự) from Đài Chỉ Huy to physically run out & arrest offender!
    state.tb1MpSquad = state.tb1MpSquad || [];
    [-22, 22].forEach((ox, idx) => {
        state.tb1MpSquad.push({
            x: 3600 + ox, y: 2565, homeX: 3600 + ox, homeY: 2565,
            targetUnitId: u.id, phase: 'chase', speed: 245, angle: Math.PI / 2,
            label: idx === 0 ? '🚓 KSQS #1' : '🚓 KSQS #2'
        });
    });

    sfx.alarm();
    addFloatingText(u.x, u.y - 34, `🚓 KSQS ĐANG RA BẮT ${u.name}!`, '#f87171');
    showToast(`🚨 KỶ LUẬT QUÂN ĐỘI: ${u.name} cố tình bắn vào ${targetPlace}! Lực lượng Kiểm soát Quân sự đang chạy ra bắt giam TÙ ÁN BINH — hoàn thành 1 nhiệm vụ (thiếu ${u.name}) HOẶC đợi 10 phút để ra tù!`, 'red');

    const nextAlive = state.squad.find(s => s.alive && !s.isVehicle && !s.underArrest);
    if (nextAlive) {
        state.selectedId = nextAlive.id;
        state.selectedIds = [nextAlive.id];
    }
    updateHUD();
    return true;
}

function fireVehicleWeaponAt(v, tx, ty) {
    if (v && v.occupants && v.occupants.length > 0) {
        const sel = getSelectedUnit();
        const shooter = (sel && v.occupants.includes(sel.id)) ? sel : state.squad.find(s => s.id === v.occupants[0]);
        if (checkTb1CommandPavilionFire(tx, ty, shooter)) return;
    }
    if (!v || !v.weapons || !v.weapons.length) return;
    const w = v.weapons[v.weaponIdx || 0];
    if (v.cannonCd > 0) return;
    const d = dist(v.x, v.y, tx, ty);
    if (d > w.range) {
        const ratio = w.range / Math.max(1, d);
        tx = v.x + (tx - v.x) * ratio;
        ty = v.y + (ty - v.y) * ratio;
    }
    const ang = Math.atan2(ty - v.y, tx - v.x);
    v.turretAngle = ang;
    v.cannonCd = w.cd;
    const muzzleX = v.x + Math.cos(ang) * 32;
    const muzzleY = v.y + Math.sin(ang) * 32;
    // Muzzle flash ring
    state.effects.push({ type: 'ring', x: muzzleX, y: muzzleY, r: 4, maxR: w.kind === 'mg' ? 14 : 28, life: 0.16, maxLife: 0.16, color: w.kind === 'atgm' ? '#fb923c' : '#fde047' });
    if (w.kind === 'mg') {
        sfx.heavyMgShot();
    } else if (w.kind === 'atgm') {
        sfx.antiTankFire();
        addFloatingText(v.x, v.y - 36, `🚀 ${w.label}!`, '#fb923c');
    } else {
        sfx.artilleryFire();
    }
    state.vehProjectiles = state.vehProjectiles || [];
    state.vehProjectiles.push({
        x: muzzleX, y: muzzleY, tx, ty, ang,
        speed: w.speed, kind: w.kind, dmg: w.dmg, blastR: w.blastR,
        isTandem: !!w.isTandem, label: w.label, trail: [{ x: muzzleX, y: muzzleY }]
    });
}

function setVehicleWeaponIdx(idx) {
    const v = getActivePlayerVehicle();
    if (!v || !v.weapons || !v.weapons[idx]) return;
    v.weaponIdx = idx;
    sfx.click();
    showToast(`🎯 ${v.name}: Đã chuyển sang ${v.weapons[idx].label} (Tầm ${v.weapons[idx].range}m)!`, 'amber');
    updateHUD();
}

function toggleVehManualFire() {
    const v = getActivePlayerVehicle();
    if (!v) return;
    state.targetingVehFire = !state.targetingVehFire;
    if (state.targetingVehFire) {
        state.targetingSupport = null; state.targetingGrenade = false; state.targetingUgl = false;
        state.targetingLaw = false; state.targetingTandem = false; state.targetingFreeFire = false;
        const w = v.weapons[v.weaponIdx || 0];
        showToast(`🎯 ${v.name} [${w.label}]: Click vào mục tiêu hoặc vị trí bất kỳ (tầm ${w.range}m) để khai hỏa!`, 'red');
    }
    sfx.click();
    updateHUD();
}

function boardUnitsIntoVehicle(units, v) {
    let boarded = 0;
    for (const u of units) {
        if (!u.alive || u.isVehicle || u.inVehicleId) continue;
        if (v.occupants.length >= v.capacity) break;
        v.occupants.push(u.id);
        u.inVehicleId = v.id;
        u.waypoints = [];
        boarded++;
    }
    if (boarded > 0) {
        sfx.click();
        addFloatingText(v.x, v.y - 34, `🚜 +${boarded} LÊN ${v.name} (${v.occupants.length}/${v.capacity})`, '#34d399');
        showToast(`🚜 Đã đưa ${boarded} chiến sĩ lên ${v.name} (${v.occupants.length}/${v.capacity} người)! Click bản đồ hoặc dùng ↑↓←→ để lái, chọn vũ khí trên thanh để bắn!`, 'cyan');
        updateHUD();
    } else if (v.occupants.length >= v.capacity) {
        showToast(`⚠ ${v.name} đã đủ tải trọng tối đa (${v.capacity}/${v.capacity} người)!`, 'amber');
    }
    return boarded;
}

function toggleBoardNearestVehicle() {
    if (!state || !state.mission || !state.mission.isTrainingRange) return;
    const grp = getSelectedUnits().filter(x => x.alive && !x.isVehicle);
    if (grp.length === 0) return;

    // If any selected unit is already inside a vehicle -> dismount ALL occupants of that vehicle cleanly behind rear ramp!
    const inVehUnit = grp.find(x => x.inVehicleId);
    if (inVehUnit) {
        const v = (state.trainingVehicles || []).find(tv => tv.id === inVehUnit.inVehicleId);
        if (v) {
            const count = v.occupants.length;
            v.occupants.forEach((oid, idx) => {
                const ou = state.squad.find(s => s.id === oid);
                if (ou) {
                    const spread = (idx - (count - 1) / 2) * 24;
                    const backAng = v.angle + Math.PI;
                    const perpAng = v.angle + Math.PI / 2;
                    ou.x = clamp(v.x + Math.cos(backAng) * 46 + Math.cos(perpAng) * spread, 30, WORLD_W - 30);
                    ou.y = clamp(v.y + Math.sin(backAng) * 46 + Math.sin(perpAng) * spread, 30, WORLD_H - 30);
                    ou.inVehicleId = null;
                    ou.waypoints = [];
                }
            });
            v.occupants = [];
            v.waypoints = [];
            v.speed = 0;
            state.targetingVehFire = false;
            sfx.click();
            addFloatingText(v.x, v.y - 34, `🚪 ĐỔ BỘ ${count} CHIẾN SĨ!`, '#fde047');
            showToast(`🚪 Đã đổ bộ toàn bộ ${count} chiến sĩ rời khỏi ${v.name}.`, 'emerald');
            updateHUD();
        }
        return;
    }

    // Otherwise find nearest vehicle with free seats to the group's center
    const lead = grp[0];
    let best = null, bestD = 155;
    for (const v of (state.trainingVehicles || [])) {
        if (v.occupants.length >= v.capacity) continue;
        const d = dist(lead.x, lead.y, v.x, v.y);
        if (d < bestD) { bestD = d; best = v; }
    }
    if (!best) {
        showToast('🚜 Hãy đưa đội lính lại gần 1 trong 5 xe (BMP-1, XCB-01, Stryker, ZBD-05, T-90S) rồi nhấn [O] hoặc click thẳng vào xe!', 'amber');
        return;
    }
    const nearUnits = grp.filter(u => dist(u.x, u.y, best.x, best.y) <= 175);
    boardUnitsIntoVehicle(nearUnits.length ? nearUnits : [lead], best);
}

const TB1_VEH_META = {
    tb1_bmp1: {
        role: 'Xe chiến đấu bộ binh lội nước (IFV)', origin: 'Liên Xô / Việt Nam',
        mobility: '⛓️ Bánh xích • 🌊 Bơi vượt sông • Vượt hào chống tăng tốt',
        armor: 'Giáp thép hàn 33mm (chống đạn bộ binh & mảnh pháo)',
        tip: 'Cân bằng toàn diện: chở 8 lính, bơi sông tốt, có pháo 73mm và tên lửa Malyutka.'
    },
    tb1_xcb01: {
        role: 'Xe chiến đấu bộ binh hiện đại (IFV)', origin: 'Việt Nam (Tổng cục CNQP)',
        mobility: '⛓️ Bánh xích • 🌊 Bơi vượt sông nhanh • Leo dốc 500m khỏe',
        armor: 'Giáp composite cải tiến + Hệ thống cảnh báo laser',
        tip: 'Chủ lực cơ giới Việt Nam: chở 8 lính, súng 12.7mm NSV và tên lửa CTV-2 Tandem 1 phát diệt T-90.'
    },
    tb1_stryker: {
        role: 'Xe bọc thép chở quân bánh lốp 8×8 (APC)', origin: 'Hoa Kỳ / NATO',
        mobility: '🛞 Bánh lốp 8×8 • Tốc độ đường trường & cua Slalom nhanh nhất',
        armor: 'Giáp thép cường độ cao chống đạn 14.5mm',
        tip: 'Chở tới 9 lính, chạy đường trường & cua cực bốc, trang bị 12.7mm RWS, phóng lựu 40mm Mk-19 & Javelin.'
    },
    tb1_zbd05: {
        role: 'Xe chiến đấu đổ bộ lưỡng cư tốc độ cao', origin: 'Lực lượng Đổ bộ đường biển',
        mobility: '⛓️ Bánh xích + Phản lực nước • 🌊 Bơi vượt sông NHANH NHẤT',
        armor: 'Giáp hợp kim nhôm nhẹ + Tấm chắn sóng mũi xe',
        tip: 'Chuyên gia vượt sông (tốc độ bơi 142), pháo tự động 30mm bắn liên thanh rất rát + ATGM HJ-73C.'
    },
    tb1_t90s: {
        role: 'Xe tăng chiến đấu chủ lực (MBT)', origin: 'Nga / Việt Nam',
        mobility: '⛓️ Bánh xích hạng nặng • Vượt hào & Leo núi Đỉnh 500m mạnh nhất',
        armor: 'Giáp composite + Giáp phản ứng nổ Kontakt-5 ERA',
        tip: 'Kíp xe 3 người, hỏa lực hủy diệt với pháo nòng trơn 125mm & tên lửa qua nòng 9M119 Refleks (900m).'
    }
};
let tb1VehInfoPinned = false;
let tb1VehInfoActiveId = null;

function renderTb1VehicleInfoCard(vehId, pinned = false) {
    const card = document.getElementById('tb1-veh-info-card');
    if (!card || !state || !state.mission || !state.mission.isTrainingRange || !state.trainingVehicles) return;
    const v = state.trainingVehicles.find(x => x.id === vehId) || getActivePlayerVehicle() || state.trainingVehicles[0];
    if (!v) return;
    tb1VehInfoActiveId = v.id;
    if (pinned) tb1VehInfoPinned = true;
    const meta = TB1_VEH_META[v.id] || {};
    document.getElementById('tb1-vi-title').textContent = `${v.name}  [${(v.occupants || []).length}/${v.capacity} người]`;
    document.getElementById('tb1-vi-sub').textContent = `${meta.role || 'Thiết giáp'} • ${meta.origin || 'TB1'}`;

    const tabs = document.getElementById('tb1-vi-tabs');
    tabs.innerHTML = '';
    state.trainingVehicles.forEach(tv => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `px-2 py-0.5 rounded text-[10px] font-mono-tech font-bold border transition ${tv.id === v.id ? 'bg-sky-500/30 border-sky-300 text-white' : 'bg-slate-900/80 border-white/10 text-slate-400 hover:text-white'}`;
        b.textContent = tv.name.replace(' (VN)', '').replace(' (MBT)', '').replace('M1126 ', '');
        b.addEventListener('click', () => { sfx.click(); renderTb1VehicleInfoCard(tv.id, true); });
        tabs.appendChild(b);
    });

    const spdPct = Math.min(100, Math.round((v.maxSpeed / 225) * 100));
    const watPct = Math.min(100, Math.round((v.waterSpeed / 142) * 100));
    const clmPct = Math.min(100, Math.round(v.climbPower * 100));
    const wepsHtml = (v.weapons || []).map((w, wi) => `
        <div class="rounded-lg bg-slate-900/85 border ${(v.weaponIdx || 0) === wi ? 'border-amber-400/60' : 'border-white/10'} px-2 py-1.5 flex items-center justify-between gap-2">
            <div class="font-bold text-amber-200">${w.label} ${w.isTandem ? '<span class="text-[9px] px-1 rounded bg-orange-500/30 text-orange-200">Xuyên ERA</span>' : ''}</div>
            <div class="text-[10px] font-mono-tech text-slate-300 shrink-0">DMG ${w.dmg} • ${w.range}m</div>
        </div>
    `).join('');

    document.getElementById('tb1-vi-body').innerHTML = `
        <div class="text-[10.5px] text-emerald-300 bg-emerald-950/40 border border-emerald-500/30 rounded-lg px-2 py-1.5">${meta.mobility || ''}</div>
        <div class="grid grid-cols-3 gap-1.5 text-[10px] font-mono-tech">
            <div class="bg-black/40 rounded-lg p-1.5 border border-white/10">
                <div class="text-slate-400">ĐƯỜNG TRƯỜNG</div>
                <div class="text-amber-300 font-bold">${Math.round(v.maxSpeed * 0.36)} km/h</div>
                <div class="h-1 bg-slate-800 rounded mt-1"><div class="h-1 bg-amber-400 rounded" style="width:${spdPct}%"></div></div>
            </div>
            <div class="bg-black/40 rounded-lg p-1.5 border border-white/10">
                <div class="text-slate-400">BƠI / LỘI SÔNG</div>
                <div class="text-cyan-300 font-bold">${v.amphibious ? 'Bơi ' + Math.round(v.waterSpeed * 0.36) + ' km/h' : 'Lội cạn'}</div>
                <div class="h-1 bg-slate-800 rounded mt-1"><div class="h-1 bg-cyan-400 rounded" style="width:${watPct}%"></div></div>
            </div>
            <div class="bg-black/40 rounded-lg p-1.5 border border-white/10">
                <div class="text-slate-400">LEO NÚI 500m</div>
                <div class="text-emerald-300 font-bold">${clmPct}% lực</div>
                <div class="h-1 bg-slate-800 rounded mt-1"><div class="h-1 bg-emerald-400 rounded" style="width:${clmPct}%"></div></div>
            </div>
        </div>
        <div class="text-[10.5px] text-slate-300"><b class="text-sky-300">🛡️ Giáp bảo vệ:</b> ${meta.armor || ''}</div>
        <div class="space-y-1">
            <div class="text-[10px] font-mono-tech font-bold text-amber-300 uppercase">Vũ khí trang bị (${(v.weapons || []).length} loại)</div>
            ${wepsHtml}
        </div>
        <div class="text-[10.5px] italic text-slate-300 border-t border-white/10 pt-1.5">💡 ${meta.tip || ''}</div>
    `;
    card.classList.remove('hidden');
}

function closeTb1VehicleInfoCard() {
    tb1VehInfoPinned = false;
    tb1VehInfoActiveId = null;
    const card = document.getElementById('tb1-veh-info-card');
    if (card) card.classList.add('hidden');
}

const TB1_EXHIBITS = [
    {
        id: 'ex_heron', shortTab: 'Heron 1', name: 'IAI Heron 1 (Machatz 1)',
        origin: 'Israel • Israel Aerospace Industries (IAI)',
        role: 'UAV trinh sát chiến lược tầm trung bay lâu (MALE)',
        box: { x: 836, y: 2752, w: 148, h: 122 },
        specs: [
            ['Sải cánh / Dài', '16,6 m / 8,5 m'],
            ['MTOW / Tải trọng', '1.150 kg / 250 kg'],
            ['Thời gian bay', '45 – 52 giờ liên tục'],
            ['Trần bay / Tốc độ', '10.000 m / 207 km/h'],
            ['Tầm điều khiển', '250–350 km (LOS) • 1.000 km (SATCOM)']
        ],
        features: 'Trang bị cảm biến quang điện tử EO/IR, ảnh nhiệt, chỉ thị mục tiêu laser; có hệ thống cất/hạ cánh hoàn toàn tự động và truyền dữ liệu vệ tinh.',
        sourceLabel: 'Airforce Technology / Wikipedia (IAI)',
        sourceUrl: 'https://www.airforce-technology.com/projects/heron-uav/'
    },
    {
        id: 'ex_mq9', shortTab: 'MQ-9', name: 'General Atomics MQ-9 Reaper',
        origin: 'Mỹ • General Atomics Aeronautical Systems',
        role: 'UAV trinh sát & tấn công tầm xa (Hunter-Killer MALE)',
        box: { x: 994, y: 2752, w: 156, h: 122 },
        specs: [
            ['Sải cánh / Dài', '20,1 m (66 ft) / 11,0 m (36 ft)'],
            ['MTOW / Tải trọng', '4.760 kg / ~1.700 kg (6 giá treo)'],
            ['Động cơ', 'Honeywell TPE331-10GD (950 hp)'],
            ['Thời gian bay / Tầm', '27–30 giờ (14 giờ đầy vũ khí) / 1.850 km'],
            ['Trần bay / Tốc độ', '15.240 m (50.000 ft) / ~444 km/h']
        ],
        features: 'Mang đa dạng vũ khí chính xác như tên lửa AGM-114 Hellfire, bom dẫn đường laser GBU-12 Paveway II và bom vệ tinh GBU-38 JDAM.',
        sourceLabel: 'USAF / NGAUS & Wikipedia',
        sourceUrl: 'https://www.ngaus.org/magazine/dont-fear-reaper'
    },
    {
        id: 'ex_vumale', shortTab: 'VU-MALE', name: 'Viettel VU-MALE',
        origin: 'Việt Nam • Tập đoàn Viettel',
        role: 'UAV đa năng tầm xa cấp chiến lược (Hệ sinh thái C5ISR)',
        box: { x: 1160, y: 2752, w: 148, h: 122 },
        specs: [
            ['Sải cánh / Dài', '17 m / 8,5 m'],
            ['MTOW / Tải trọng', '1.500 kg / 500 kg'],
            ['Thời gian bay', 'Trên 24 giờ liên tục'],
            ['Trần bay / Tốc độ', '10 km / 140–180 km/h (tối đa 200 km/h)']
        ],
        features: 'Thực hiện trinh sát thời gian thực, tác chiến điện tử, chuyển tiếp thông tin và tấn công chính xác bằng tên lửa/bom thông minh; làm chủ phần mềm mã hóa chống nhiễu.',
        sourceLabel: 'Tạp chí Hàng không (Triển lãm 80 năm)',
        sourceUrl: 'https://tapchihangkhong.vn/nang-luc-tu-chu-quoc-phong-nhin-tu-uav-ten-lua-cua-viettel-d5442.html'
    },
    {
        id: 'ex_vur70', shortTab: 'VU-R70', name: 'Viettel VU-R70',
        origin: 'Việt Nam • Viettel High Tech',
        role: 'UAV trinh sát hạng nhẹ tầm trung (VTOL tự động)',
        box: { x: 836, y: 2886, w: 136, h: 124 },
        specs: [
            ['Sải cánh / Dài', '3,1 m / 1,7 m'],
            ['MTOW', '26 kg'],
            ['Thời gian hoạt động', '4,5 giờ liên tục'],
            ['Tốc độ tối đa', '120 km/h']
        ],
        features: 'Cất/hạ cánh thẳng đứng hoàn toàn tự động (VTOL), camera quang điện tử HD ngày/đêm, đo xa laser và tích hợp AI tự động phát hiện, chỉ thị mục tiêu về Sở chỉ huy.',
        sourceLabel: 'Báo Quân đội nhân dân (VN Defence Expo 2024)',
        sourceUrl: 'https://www.qdnd.vn/trien-lam-quoc-phong-quoc-te-viet-nam-2024/dan-uav-hien-dai-cua-viet-nam-gop-mat-tai-trien-lam-quoc-phong-quoc-te-2024-807416'
    },
    {
        id: 'ex_vuc2', shortTab: 'VU-C2', name: 'Viettel VU-C2 (Đạn tuần kích)',
        origin: 'Việt Nam • Tập đoàn Viettel',
        role: 'UAV cảm tử / đạn tuần kích chiến thuật tích hợp AI',
        box: { x: 982, y: 2886, w: 132, h: 124 },
        specs: [
            ['Sải cánh / Dài', '1,5 m / 1,1 m'],
            ['MTOW', '8 kg (tháo lắp mang vác gọn nhẹ)'],
            ['Thời gian hoạt động', '40 phút'],
            ['Tốc độ tấn công', 'Trên 130 km/h']
        ],
        features: 'Trang bị đầu đạn cùng đầu tự dẫn quang điện tử tích hợp AI, tự động tìm kiếm, nhận dạng, khóa và lao vào tiêu diệt mục tiêu theo lệnh người chỉ huy.',
        sourceLabel: 'Báo QĐND & Tạp chí Hàng không',
        sourceUrl: 'https://www.qdnd.vn/trien-lam-quoc-phong-quoc-te-viet-nam-2024/dan-uav-hien-dai-cua-viet-nam-gop-mat-tai-trien-lam-quoc-phong-quoc-te-2024-807416'
    },
    {
        id: 'ex_vcmb', shortTab: 'VCM-B', name: 'Tổ hợp Tên lửa Bờ VCM-B (Trường Sơn)',
        origin: 'Việt Nam • Viện Hàng không Vũ trụ Viettel',
        role: 'Tổ hợp tên lửa hành trình đất đối biển cơ động (8×8 • 4 ống phóng)',
        box: { x: 1124, y: 2886, w: 184, h: 124 },
        specs: [
            ['Tầm bắn (Trưng bày TB1)', '1.000 km (biến thể tăng tầm mở rộng)'],
            ['Dải biến thể công khai', '80–600 km (VSM-01A / VCM-01 / 02 / 06)'],
            ['Tốc độ & Độ cao bay', 'Mach 0,8–0,9 • Bay bám biển 10–15 m'],
            ['Động cơ', 'Turbojet + khởi tốc nhiên liệu rắn'],
            ['Dẫn đường', 'Radar + INS/GPS pha giữa • Đầu dò chủ động VASK-03']
        ],
        features: 'Tổ hợp tên lửa đất đối biển do Viettel tự chủ nghiên cứu chế tạo, triển khai cơ động trên xe bánh lốp hạng nặng mang 4 ống phóng, khả năng chống nhiễu cao và tấn công chính xác mục tiêu mặt biển từ xa.',
        sourceLabel: 'Thông tin công khai VCM-B / Trường Sơn (Wikipedia & Báo chí)',
        sourceUrl: 'https://vi.wikipedia.org/wiki/VCM-01'
    },
    {
        id: 'ex_ka28', shortTab: 'Ka-28', name: 'Kamov Ka-28 (Helix-A • Săn ngầm)',
        origin: 'Liên Xô / Nga • Kamov (Biên chế Hải quân VN)',
        role: 'Trực thăng chống ngầm hạm tàu (ASW) cánh quạt đồng trục kép',
        box: { x: 170, y: 3548, w: 148, h: 152 },
        specs: [
            ['Chiều dài / Cao', '11,3 m / 5,5 m'],
            ['Cánh quạt đồng trục', '2 × 15,8 m (3 lá quay ngược chiều)'],
            ['MTOW / Tổ bay', '12.000 kg / 3 người (+ chuyên viên)'],
            ['Động cơ', '2 × Isotov TV3-117V (2.230 hp/chiếc)'],
            ['Tốc độ / Tầm bay', '270 km/h (hành trình 205 km/h) / 980 km'],
            ['Trần bay thực tế', '5.000 m']
        ],
        features: 'Thiết kế cánh quạt đồng trục không cần cánh quạt đuôi giúp hạ cánh gọn trên boong tàu hộ vệ. Trang bị radar tìm kiếm mặt biển, sonar thả chìm (Dipping Sonar), dò dị thường từ (MAD), 36 phao thủy âm RGB-NM và ngư lôi chống ngầm / bom chìm.',
        sourceLabel: 'Kamov Ka-27 / Ka-28 (Military Wiki)',
        sourceUrl: 'https://military-history.fandom.com/wiki/Kamov_Ka-27'
    },
    {
        id: 'ex_mi171', shortTab: 'Mi-171', name: 'Mil Mi-171 (Vận tải & Cứu hộ)',
        origin: 'Nga • Ulan-Ude / Russian Helicopters',
        role: 'Trực thăng vận tải quân sự đa năng, đổ bộ & tìm kiếm cứu nạn (SAR)',
        box: { x: 570, y: 3530, w: 180, h: 180 },
        specs: [
            ['Chiều dài / Cánh quạt', '18,65 m / 21,3 m'],
            ['MTOW / Tải trọng', '13.000 kg / 4.000 kg (36 lính hoặc 12 cáng)'],
            ['Động cơ', '2 × Klimov TV3-117 (2 × 2.200 hp)'],
            ['Tốc độ / Tầm bay', '250 km/h / 580–650 km (1.065 km thùng phụ)'],
            ['Trần bay thực tế', '5.000 m']
        ],
        features: 'Vận chuyển đặc nhiệm, tiếp tế hậu cần và tìm kiếm cứu nạn ngày/đêm trong mọi điều kiện thời tiết, hỗ trợ tời cứu hộ 150 kg và kính nhìn đêm NVG.',
        sourceLabel: 'Army Technology & Russian Helicopters (EASA)',
        sourceUrl: 'https://www.army-technology.com/projects/mi-171sh-combat-transport-helicopter/'
    }
];

let tb1UavInfoPinned = false;
let tb1UavInfoActiveId = null;

function renderTb1UavInfoCard(exId, pinned = false) {
    const card = document.getElementById('tb1-uav-info-card');
    if (!card || !state || !state.mission || !state.mission.isTrainingRange) return;
    const ex = TB1_EXHIBITS.find(x => x.id === exId) || TB1_EXHIBITS[TB1_EXHIBITS.length - 1];
    if (!ex) return;
    if (pinned) closeTb1VehicleInfoCard();
    tb1UavInfoActiveId = ex.id;
    if (pinned) tb1UavInfoPinned = true;
    document.getElementById('tb1-ui-sub').textContent = ex.origin;
    document.getElementById('tb1-ui-title').textContent = ex.name;

    const tabs = document.getElementById('tb1-ui-tabs');
    tabs.innerHTML = '';
    TB1_EXHIBITS.forEach(item => {
        const b = document.createElement('button');
        b.type = 'button';
        const act = item.id === ex.id;
        b.className = `px-2 py-0.5 rounded text-[10px] font-bold border transition ${act ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-800/70 border-slate-700 text-slate-400 hover:text-white'}`;
        b.textContent = item.shortTab;
        b.addEventListener('click', () => { sfx.click(); renderTb1UavInfoCard(item.id, true); });
        tabs.appendChild(b);
    });

    const rowsHtml = ex.specs.map(([k, v]) => `
        <div class="flex justify-between gap-2 py-1 border-b border-slate-800/70">
            <span class="text-slate-400 shrink-0">${k}</span>
            <span class="text-right font-mono-tech font-bold text-amber-200">${v}</span>
        </div>`).join('');

    document.getElementById('tb1-ui-body').innerHTML = `
        <div class="px-2 py-1.5 rounded-lg bg-cyan-950/50 border border-cyan-500/30 text-cyan-200 text-[10.5px] font-semibold">${ex.role}</div>
        <div class="space-y-0.5">${rowsHtml}</div>
        <div class="text-[10.5px] leading-relaxed text-slate-300 bg-slate-900/75 rounded-lg p-2 border border-slate-800">${ex.features}</div>
        <div class="flex items-center justify-between text-[10px] text-slate-400 pt-0.5">
            <span>Nguồn công khai:</span>
            <a href="${ex.sourceUrl}" target="_blank" rel="noopener noreferrer" class="text-sky-400 hover:text-sky-300 underline truncate max-w-[205px]">${ex.sourceLabel} ↗</a>
        </div>`;
    card.classList.remove('hidden');
}

function closeTb1UavInfoCard() {
    tb1UavInfoPinned = false;
    tb1UavInfoActiveId = null;
    const card = document.getElementById('tb1-uav-info-card');
    if (card) card.classList.add('hidden');
}

let tb1ArmoryScopeAll = false;

function getNearestTb1ArtilleryPit() {
    if (!state || !state.mission || !state.mission.isTrainingRange || !state.tb1ArtilleryPits) return null;
    let bestPit = null, bestD = 140;
    for (const pit of state.tb1ArtilleryPits) {
        for (const u of state.squad) {
            if (!u.alive || u.isVehicle || u.underArrest) continue;
            const d = dist(u.x, u.y, pit.x, pit.y);
            if (d < bestD) { bestD = d; bestPit = pit; }
        }
    }
    return bestPit;
}

function toggleTb1BatteryTargeting() {
    const pit = getNearestTb1ArtilleryPit();
    if (!pit) {
        showToast('⚠️ Hãy đưa chiến sĩ lại gần 1 trong 4 ụ pháo Khu G để thao tác khai hỏa!', 'amber');
        return;
    }
    if (state.targetingTb1Battery && state.targetingTb1Battery.id === pit.id) {
        state.targetingTb1Battery = null;
        sfx.click();
        updateHUD();
        return;
    }
    state.targetingTb1Battery = pit;
    state.targetingVehFire = false;
    state.targetingSupport = null; state.targetingGrenade = false; state.targetingUgl = false;
    state.targetingLaw = false; state.targetingTandem = false; state.targetingFreeFire = false;
    state.targetingEmpGrenade = false; state.targetingMine = false;
    sfx.click();
    showToast(`🎯 Đã vào vị trí ${pit.lbl}! Click bất kỳ mục tiêu nào trên bản đồ TB1 để bắn đạn thật.`, 'amber');
    updateHUD();
}

function spawnTb1ArtilleryDust(x, y, baseAng, intensity = 1.0, radius = 148, duration = 8.0, style = 'arty') {
    if (!state) return;
    state.tb1DustClouds = state.tb1DustClouds || [];
    // Cap max concurrent dust clouds for smooth FPS
    if (state.tb1DustClouds.length >= 20) state.tb1DustClouds.shift();
    const puffs = [];
    const puffCount = Math.round(11 + 4 * intensity);
    const palette = style === 'atgm' ? [
        'rgba(92, 84, 74, 0.60)',
        'rgba(156, 134, 104, 0.55)',
        'rgba(72, 66, 60, 0.52)',
        'rgba(184, 160, 124, 0.48)',
        'rgba(122, 108, 90, 0.54)'
    ] : [
        'rgba(186, 160, 122, 0.58)',
        'rgba(162, 138, 102, 0.54)',
        'rgba(204, 180, 142, 0.48)',
        'rgba(138, 118, 88, 0.52)',
        'rgba(175, 152, 118, 0.46)'
    ];
    for (let i = 0; i < puffCount; i++) {
        const a = (i / puffCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
        // Bias slightly along muzzle blast & backblast axis
        const alongAxis = (i % 3 === 0) ? (baseAng + (Math.random() - 0.5) * 0.5)
            : ((i % 3 === 1) ? (baseAng + Math.PI + (Math.random() - 0.5) * 0.55) : a);
        const maxDist = radius * (0.22 + Math.random() * 0.62);
        puffs.push({
            ang: alongAxis,
            maxDist,
            baseR: (28 + Math.random() * 34) * (0.85 + intensity * 0.25),
            color: palette[i % palette.length],
            driftX: (Math.random() - 0.5) * 14 + Math.cos(baseAng) * 6,
            driftY: (Math.random() - 0.5) * 14 + Math.sin(baseAng) * 6,
            phase: Math.random() * Math.PI * 2
        });
    }
    state.tb1DustClouds.push({
        x, y,
        radius: radius * (0.92 + intensity * 0.12),
        life: duration,
        maxLife: duration,
        intensity,
        puffs
    });
}

function fireTb1ArtilleryPitAt(pit, tx, ty) {
    if (!pit || !state || !state.mission || !state.mission.isTrainingRange) return false;
    const shooter = getSelectedUnit() || state.squad.find(u => u.alive && !u.isVehicle && !u.underArrest);
    if (checkTb1CommandPavilionFire(tx, ty, shooter)) return false;
    if (pit.cd > 0) {
        showToast(`⏳ ${pit.shortLbl} đang nạp đạn (${pit.cd.toFixed(1)}s)...`, 'amber');
        return false;
    }
    if (state.paused) { state.paused = false; }
    const baseAng = Math.atan2(ty - pit.y, tx - pit.x);
    pit.angle = baseAng;
    pit.recoil = 11;
    pit.cd = pit.maxCd;
    pit.muzzleFlash = 0.24;
    const count = pit.salvoCount || 1;
    state.vehProjectiles = state.vehProjectiles || [];
    for (let k = 0; k < count; k++) {
        const jitterA = Math.random() * Math.PI * 2;
        const jitterR = count === 1 ? (Math.random() * (pit.spread || 12)) : (Math.random() * (pit.spread || 120));
        const ftx = clamp(tx + Math.cos(jitterA) * jitterR, 40, state.mission.w - 40);
        const fty = clamp(ty + Math.sin(jitterA) * jitterR, 40, state.mission.h - 40);
        const ang = Math.atan2(fty - pit.y, ftx - pit.x);
        const mx = pit.x + Math.cos(ang) * 34;
        const my = pit.y + Math.sin(ang) * 34;
        state.vehProjectiles.push({
            x: mx, y: my, tx: ftx, ty: fty, ang,
            speed: pit.speed * (0.94 + Math.random() * 0.12),
            kind: pit.kind, dmg: pit.dmg, blastR: pit.blastR,
            isTandem: !!pit.isTandem, isThermo: pit.type === 'tos', label: pit.shortLbl,
            trail: [{ x: mx, y: my }]
        });
    }
    // Muzzle blast ring & smoke cloud at the Khu G gun pit
    state.effects.push({ type: 'ring', x: pit.x + Math.cos(baseAng) * 32, y: pit.y + Math.sin(baseAng) * 32, r: 8, maxR: 52, life: 0.28, maxLife: 0.28, color: '#fb923c' });
    state.effects.push({ type: 'ring', x: pit.x, y: pit.y, r: 16, maxR: 84, life: 0.42, maxLife: 0.42, color: 'rgba(203,213,225,0.55)' });
    spawnTb1ArtilleryDust(pit.x, pit.y, baseAng, pit.type === 'howitzer' ? 1.15 : 1.05, 152, 8.2);
    if (pit.type === 'howitzer') { sfx.artilleryFire(); } else { sfx.mlrsLaunch(); }
    addFloatingText(pit.x, pit.y - 44, `💥 KHAI HỎA ${pit.shortLbl.toUpperCase()}!`, '#fb923c');
    showToast(`💥 ${pit.lbl} đã khai hỏa ${count > 1 ? count + ' quả đạn' : '1 phát đạn thật'} tới tọa độ mục tiêu!`, 'emerald');
    return true;
}

function isNearTb1FieldArmory() {
    if (!state || !state.mission || !state.mission.tb1FieldArmory) return false;
    const fa = state.mission.tb1FieldArmory;
    return state.squad.some(u => u.alive && !u.isVehicle && dist(u.x, u.y, fa.x, fa.y) <= fa.r + 45);
}

function equipTb1FieldWeapon(wKey) {
    if (!state || !state.mission || !state.mission.isTrainingRange) return;
    const targets = tb1ArmoryScopeAll
        ? state.squad.filter(u => u.alive && !u.isVehicle)
        : [getSelectedUnit()].filter(u => u && u.alive && !u.isVehicle);
    if (!targets.length) return;
    const spec = WEAPON_CATALOG[wKey];
    targets.forEach(u => {
        const tpl = SQUAD_TEMPLATES.find(t => t.id === u.id) || {};
        const noPistol = ['sniper', 'sniper2', 'mg', 'at', 'at2'].includes(u.id);
        if (wKey === 'default' || !spec || (noPistol && spec.isPistol)) {
            u.weapon = tpl.weapon || u.weapon;
            u.damage = tpl.damage || u.damage;
            u.fireRate = tpl.fireRate || u.fireRate;
            u.range = tpl.range || u.range;
            u.speed = tpl.speed || u.speed;
        } else {
            u.weapon = spec.name || spec.short;
            u.damage = Math.round((tpl.damage || 35) * (spec.dmgMult || 1));
            u.fireRate = Math.max(0.14, (tpl.fireRate || 0.35) * (spec.rateMult || 1));
            u.range = Math.round((tpl.range || 300) * (spec.rngMult || 1));
            u.speed = Math.round((tpl.speed || 95) * (spec.spdMult || 1));
        }
        u.hasUgl = true;
        u.uglAmmo = 99;
        if (u.weapons && u.weapons[0]) {
            u.weapons[0].name = u.weapon;
            u.weapons[0].short = spec ? spec.short : (u.weapon || '').split(' ').slice(-1)[0];
            u.weapons[0].damage = u.damage;
            u.weapons[0].fireRate = u.fireRate;
            u.weapons[0].range = u.range;
        }
    });
    sfx.click();
    const wName = spec ? spec.short : 'Mặc định theo vai trò';
    showToast(`🔫 Đã trang bị ${wName} cho ${tb1ArmoryScopeAll ? 'cả đội hình' : targets[0].name}!`, 'emerald');
    renderTb1FieldArmoryModal();
    updateHUD();
}

function renderTb1FieldArmoryModal() {
    const grid = document.getElementById('tb1-arm-weapons-grid');
    if (!grid || !state) return;
    const sel = getSelectedUnit();
    const titleEl = document.getElementById('tb1-arm-unit-title');
    if (titleEl) titleEl.textContent = tb1ArmoryScopeAll ? '🔫 Đổi Súng Cho Cả Đội Hình (MIỄN PHÍ)' : `🔫 Đổi Súng Cho ${sel ? sel.name : 'Chiến sĩ'} (MIỄN PHÍ)`;
    const bOne = document.getElementById('btn-tb1-arm-scope-one');
    const bAll = document.getElementById('btn-tb1-arm-scope-all');
    if (bOne) bOne.classList.toggle('active-amber', !tb1ArmoryScopeAll);
    if (bAll) bAll.classList.toggle('active-amber', tb1ArmoryScopeAll);

    grid.innerHTML = '';
    Object.values(WEAPON_CATALOG).forEach(w => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isCur = sel && (sel.weapon === w.name || sel.weapon === w.short);
        const ownedSet = new Set(['default', 'ak47', 'ak74', profile.loadout && profile.loadout.weapon, ...Object.values((profile.loadout && profile.loadout.perUnit) || {})].filter(Boolean));
        if ((profile.upgrades && profile.upgrades.firepower || 0) >= 1) { ownedSet.add('stv380'); ownedSet.add('m4a1'); ownedSet.add('mp5sd'); }
        if ((profile.upgrades && profile.upgrades.firepower || 0) >= 2) { ownedSet.add('hk416'); ownedSet.add('scarh'); ownedSet.add('svd'); }
        if ((profile.upgrades && profile.upgrades.firepower || 0) >= 3) { Object.keys(WEAPON_CATALOG).forEach(k => ownedSet.add(k)); }
        const isOwned = ownedSet.has(w.key);
        btn.className = `hud-btn rounded-xl px-2.5 py-2 text-left border flex flex-col gap-0.5 transition ${isCur ? 'active-amber border-amber-400 opacity-100' : (isOwned ? 'border-emerald-500/40 bg-slate-900/85 opacity-100' : 'border-slate-700/60 bg-slate-950/70 opacity-50 hover:opacity-85')}`;
        btn.innerHTML = `<div class="flex items-center justify-between gap-1"><span class="font-bold ${isOwned || isCur ? 'text-white' : 'text-slate-400'} text-[11px] truncate">${w.short}</span><span class="text-[8.5px] font-mono-tech px-1.5 py-0.2 rounded ${isOwned ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'} shrink-0">${isOwned ? 'Sở hữu' : '🔒 Thử TB1'}</span></div><div class="text-[9.5px] text-slate-400 truncate">${w.desc || 'Vũ khí tiêu chuẩn'}</div>`;
        btn.addEventListener('click', () => equipTb1FieldWeapon(w.key));
        grid.appendChild(btn);
    });
}

function openTb1FieldArmory() {
    const modal = document.getElementById('modal-tb1-armory');
    if (!modal) return;
    if (state) state.paused = true;
    renderTb1FieldArmoryModal();
    modal.classList.remove('hidden');
    sfx.click();
    updateHUD();
}

function closeTb1FieldArmory() {
    const modal = document.getElementById('modal-tb1-armory');
    if (modal) modal.classList.add('hidden');
    sfx.click();
}

function openTb1Memorial() {
    const modal = document.getElementById('modal-tb1-memorial');
    if (!modal) return;
    if (state) state.paused = true;
    modal.classList.remove('hidden');
    sfx.click();
    updateHUD();
}

function closeTb1Memorial() {
    const modal = document.getElementById('modal-tb1-memorial');
    if (modal) modal.classList.add('hidden');
    sfx.click();
}

function isNearTb1Memorial() {
    if (!state || !state.mission || !state.mission.tb1Memorial) return false;
    const mm = state.mission.tb1Memorial;
    return state.squad.some(u => u.alive && dist(u.x, u.y, mm.x, mm.y) <= mm.r + 35);
}

function resetTb1Targets() {
    if (!state || !state.mission || !state.mission.isTrainingRange) return;
    const m = state.mission;
    state.enemies = m.enemies.map(e => ({
        ...e, maxHp: e.hp, alive: true, alert: 'idle', angle: e.lookAngle || 0,
        patrolIdx: 0, fireCd: 0, empTimer: 0, intelTimer: 0,
        isDummyTarget: !!e.isDummyTarget,
        eraCharges: e.eraCharges || (e.role === 't90' ? 2 : 0)
    }));
    state.samSites = (m.samSites || []).map(s => ({ ...s, alive: true, hp: s.maxHp }));
    state.barrels = (m.barrels || []).map(b => ({ ...b, exploded: false }));
    sfx.radioCall();
    showToast('🔄 Đã nạp lại toàn bộ bia bộ binh, xe tăng T-90S, APC và dàn SAM trên Trường bắn TB1!', 'emerald');
    updateHUD();
}

function updateTrainingVehicles(dt) {
    if (state && state.mission && state.mission.tb1Memorial && !state.memorialReadOnce) {
        const mm = state.mission.tb1Memorial;
        if (state.squad.some(u => u.alive && dist(u.x, u.y, mm.x, mm.y) <= 75)) {
            state.memorialReadOnce = true;
            openTb1Memorial();
        }
    }
    if (!state || !state.trainingVehicles || state.trainingVehicles.length === 0) return;

    // Update Military Police (Kiểm soát Quân sự) physically sprinting out to arrest & escort offenders!
    for (let i = (state.tb1MpSquad || []).length - 1; i >= 0; i--) {
        const mp = state.tb1MpSquad[i];
        if (mp.phase === 'chase') {
            const tgt = state.squad.find(s => s.id === mp.targetUnitId && s.alive);
            if (!tgt) { mp.phase = 'return'; continue; }
            const d = dist(mp.x, mp.y, tgt.x, tgt.y);
            if (d <= 28) {
                // Physically arrest & escort offender away to Military Brig!
                tgt.alive = false;
                tgt.jailed = true;
                tgt.underArrest = false;
                tgt.bodyStatus = 'jailed';
                sfx.click();
                addFloatingText(tgt.x, tgt.y - 30, `🔒 ĐÃ ÁP GIẢI ${tgt.name} VÀO TÙ ÁN BINH!`, '#f87171');
                // All MPs chasing this unit switch to returning back to Đài Chỉ Huy
                state.tb1MpSquad.forEach(m2 => { if (m2.targetUnitId === mp.targetUnitId) m2.phase = 'return'; });
                updateHUD();
            } else {
                const ang = Math.atan2(tgt.y - mp.y, tgt.x - mp.x);
                mp.angle = ang;
                mp.x += Math.cos(ang) * mp.speed * dt;
                mp.y += Math.sin(ang) * mp.speed * dt;
            }
        } else {
            const d = dist(mp.x, mp.y, mp.homeX, mp.homeY);
            if (d <= 18) {
                state.tb1MpSquad.splice(i, 1);
            } else {
                const ang = Math.atan2(mp.homeY - mp.y, mp.homeX - mp.x);
                mp.angle = ang;
                mp.x += Math.cos(ang) * (mp.speed * 0.72) * dt;
                mp.y += Math.sin(ang) * (mp.speed * 0.72) * dt;
            }
        }
    }

    // Animate friendly TB1 garrison NPCs (guards, cooks, medics, spotters, commander, live-fire RPK trainees)
    const nowT = state.time || 0;
    if (state.mission && state.mission.isTrainingRange) {
        // Live AI-Driven T-54B & BMP-1 Armor Trench-Crossing Drill in Khu D (x:2095..2365, y:1795..2320)
        if (!state.tb1DrillVehicles) {
            const loopPts = [[2075, 2325], [2075, 1790], [2385, 1790], [2385, 2325]];
            state.tb1DrillVehicles = [
                { id: 'drill_t90s', type: 't90s', name: 'T-90S (SHTORA-1)', x: 2075, y: 2060, angle: -Math.PI / 2, turretAngle: -Math.PI / 2, speed: 62, wpIdx: 1, waypoints: loopPts, pauseT: 0, dustT: 0, yielding: false },
                { id: 'drill_t54', type: 't54', name: 'T-54B TẬP LÁI #1', x: 2385, y: 1850, angle: Math.PI / 2, turretAngle: Math.PI / 2, speed: 62, wpIdx: 3, waypoints: loopPts, pauseT: 0, dustT: 0, yielding: false },
                { id: 'drill_bmp1', type: 'bmp1', name: 'BMP-1 TẬP LÁI #2', x: 2245, y: 2325, angle: Math.PI, turretAngle: Math.PI, speed: 62, wpIdx: 0, waypoints: loopPts, pauseT: 0, dustT: 0, yielding: false }
            ];
        }
        for (const dv of state.tb1DrillVehicles) {
            // Politely yield if any player soldier or player-driven vehicle is directly ahead
            let blocked = false;
            const fx = dv.x + Math.cos(dv.angle) * 48, fy = dv.y + Math.sin(dv.angle) * 48;
            for (const su of (state.squad || [])) {
                if (su.alive && Math.hypot(su.x - fx, su.y - fy) < 58) { blocked = true; break; }
            }
            if (!blocked) {
                for (const pv of (state.trainingVehicles || [])) {
                    if (Math.hypot(pv.x - fx, pv.y - fy) < 72) { blocked = true; break; }
                }
            }
            dv.yielding = blocked;
            if (blocked) continue;
            if (dv.pauseT > 0) { dv.pauseT = Math.max(0, dv.pauseT - dt); continue; }
            const wp = dv.waypoints[dv.wpIdx];
            const dx = wp[0] - dv.x, dy = wp[1] - dv.y, d = Math.hypot(dx, dy);
            if (d < 10) {
                dv.wpIdx = (dv.wpIdx + 1) % dv.waypoints.length;
                dv.pauseT = 0.65;
            } else {
                const wantA = Math.atan2(dy, dx);
                let da = wantA - dv.angle;
                while (da > Math.PI) da -= Math.PI * 2;
                while (da < -Math.PI) da += Math.PI * 2;
                dv.angle += Math.sign(da) * Math.min(Math.abs(da), dt * 2.4);
                // Slow slightly when climbing across the 3 anti-tank trenches (y≈1875, 2050, 2225)
                const onTrench = [1875, 2050, 2225].some(ty => Math.abs(dv.y - ty) < 34);
                dv.onTrench = onTrench;
                const curSpd = (Math.abs(da) < 0.35 ? dv.speed : dv.speed * 0.35) * (onTrench ? 0.72 : 1.0);
                dv.x += Math.cos(dv.angle) * curSpd * dt;
                dv.y += Math.sin(dv.angle) * curSpd * dt;
                dv.turretAngle = dv.angle + Math.sin(nowT * 0.8 + (dv.type === 't54' ? 0 : 2)) * 0.22;
                // Kick up track dust & diesel exhaust puffs
                dv.dustT -= dt;
                if (dv.dustT <= 0) {
                    dv.dustT = onTrench ? 0.14 : 0.28;
                    const ex = dv.x - Math.cos(dv.angle) * 24, ey = dv.y - Math.sin(dv.angle) * 24;
                    state.effects.push({ type: 'noise', x: ex, y: ey, r: 4, maxR: onTrench ? 22 : 14, color: 'rgba(168, 148, 118, 0.36)', life: 0.45, maxLife: 0.45 });
                }
            }
        }
        if (!state.tb1AtRockets) state.tb1AtRockets = [];
        for (let ri = state.tb1AtRockets.length - 1; ri >= 0; ri--) {
            const rk = state.tb1AtRockets[ri];
            const px = rk.x, py = rk.y;
            rk.x += rk.vx * dt; rk.y += rk.vy * dt; rk.life -= dt;
            // Smoke trail behind B41 practice rocket
            rk.smokeT = (rk.smokeT || 0) - dt;
            if (rk.smokeT <= 0) {
                rk.smokeT = 0.04;
                state.effects.push({ type: 'noise', x: rk.x, y: rk.y, r: 3, maxR: 12, color: 'rgba(203, 213, 225, 0.38)', life: 0.35, maxLife: 0.35 });
            }
            let hitAt = null;
            for (const e of (state.enemies || [])) {
                if (!e.alive || !e.isAtTankTarget) continue;
                const dx = rk.x - px, dy = rk.y - py, l2 = dx * dx + dy * dy;
                const t = l2 > 0 ? Math.max(0, Math.min(1, ((e.x - px) * dx + (e.y - py) * dy) / l2)) : 0;
                if (Math.hypot(e.x - (px + t * dx), e.y - (py + t * dy)) <= 32) { hitAt = e; break; }
            }
            if (hitAt || rk.life <= 0 || rk.y <= 1415) {
                const bx = hitAt ? hitAt.x : rk.x, by = hitAt ? hitAt.y : rk.y;
                state.effects.push({ type: 'explosion', x: bx, y: by, r: 10, maxR: 48, life: 0.42, maxLife: 0.42 });
                spawnTb1ArtilleryDust(bx, by, rk.angle || -Math.PI / 2, hitAt ? 0.95 : 0.78, hitAt ? 112 : 94, 6.2, 'atgm');
                if (hitAt) {
                    hitAt.hp = Math.max(0, (hitAt.hp || 240) - 95);
                    if (hitAt.hp <= 0) {
                        hitAt.alive = false;
                        addFloatingText(hitAt.x, hitAt.y - 28, '💥 HỎNG BIA XE TĂNG!', '#fbbf24');
                    }
                }
                // Spatial rocket impact thump when camera/squad nearby
                let dBoom = Math.hypot(camera.x - bx, camera.y - by);
                for (const su of (state.squad || [])) if (su.alive) dBoom = Math.min(dBoom, Math.hypot(su.x - bx, su.y - by));
                if (dBoom <= 920 && typeof sfx !== 'undefined' && sfx.explosion) { try { sfx.explosion(); } catch (err) {} }
                state.tb1AtRockets.splice(ri, 1);
            }
        }
        if (!state.tb1RangeBullets) state.tb1RangeBullets = [];
        for (let bi = state.tb1RangeBullets.length - 1; bi >= 0; bi--) {
            const rb = state.tb1RangeBullets[bi];
            const prevX = rb.x, prevY = rb.y;
            rb.x += rb.vx * dt;
            rb.y += rb.vy * dt;
            rb.life -= dt;
            // Check real bullet impact against live Infantry Range Bia Số 4 targets (static & moving)!
            let hitTarget = null;
            for (const e of (state.enemies || [])) {
                if (!e.alive || !e.isDummyTarget || e.role !== 'rifle' || e.x >= 1480 || e.y <= 1680 || e.y >= 2360) continue;
                // Segment-to-point distance so fast 1120 px/s bullets never tunnel past a moving Bia Số 4!
                const dx = rb.x - prevX, dy = rb.y - prevY, l2 = dx * dx + dy * dy;
                const t = l2 > 0 ? Math.max(0, Math.min(1, ((e.x - prevX) * dx + (e.y - prevY) * dy) / l2)) : 0;
                const d = Math.hypot(e.x - (prevX + t * dx), e.y - (prevY + t * dy));
                if (d <= 22) { hitTarget = e; break; }
            }
            if (hitTarget) {
                const dmg = 22;
                hitTarget.hp = Math.max(0, (hitTarget.hp || 90) - dmg);
                state.effects.push({ type: 'hit', x: hitTarget.x + (Math.random() - 0.5) * 10, y: hitTarget.y + (Math.random() - 0.5) * 10, life: 0.2, maxLife: 0.2 });
                if (hitTarget.hp <= 0) {
                    hitTarget.alive = false;
                    addFloatingText(hitTarget.x, hitTarget.y - 26, '💥 HỎNG BIA!', '#fbbf24');
                }
                state.tb1RangeBullets.splice(bi, 1);
                continue;
            }
            if (rb.life <= 0 || rb.y <= rb.stopY) {
                state.effects.push({ type: rb.isTracer ? 'hit' : 'muzzle', x: rb.x, y: rb.y, life: 0.16, maxLife: 0.16 });
                state.tb1RangeBullets.splice(bi, 1);
            }
        }
    }
    for (const npc of (state.tb1GarrisonNpcs || [])) {
        // Khu F1 Anti-Tank Target Replacement Techs (THAY BIA TĂNG #1 & #2) + Ceasefire!
        if (npc.role === 'at_target_setter' && state.mission && state.mission.isTrainingRange) {
            const allAt = (state.enemies || []).filter(e => e.isAtTankTarget);
            const aliveAt = allAt.filter(e => e.alive);
            const downedAt = allAt.filter(e => !e.alive);
            const hx = npc.homeX || 3870, hy = npc.homeY || 1455;
            const atHome = Math.hypot(npc.x - hx, npc.y - hy) < 16;
            const sid = npc.setterId || npc.name;
            if (!state.tb1AtCeasefire && allAt.length > 0 && aliveAt.length === 0) {
                state.tb1AtCeasefire = true;
                downedAt.forEach(d => { d._claimedBy = null; });
            }
            let tgt = null;
            if (state.tb1AtCeasefire && downedAt.length > 0) {
                tgt = downedAt.find(d => d._claimedBy === sid) || null;
                if (!tgt) {
                    let bestD = Infinity;
                    for (const d of downedAt) {
                        if (d._claimedBy && d._claimedBy !== sid) continue;
                        const dd = Math.hypot(d.x - npc.x, d.y - npc.y);
                        if (dd < bestD) { bestD = dd; tgt = d; }
                    }
                    if (tgt) tgt._claimedBy = sid;
                }
            }
            if (tgt) {
                const dT = Math.hypot(tgt.x - npc.x, tgt.y - npc.y);
                npc._carryingBoard = true;
                if (dT > 22) {
                    const ang = Math.atan2(tgt.y - npc.y, tgt.x - npc.x);
                    npc.angle = ang; npc.x += Math.cos(ang) * 140 * dt; npc.y += Math.sin(ang) * 140 * dt;
                    npc.isWalking = true; npc.banterMsg = '🏃 Ra thay Bia Xe Tăng mới...'; npc.banterTimer = 0.25; npc._fixT = 0;
                } else {
                    npc.isWalking = false; npc._fixT = (npc._fixT || 0) + dt;
                    npc.banterMsg = '🔧 Đang bắt vít dựng Bia Tăng mới...'; npc.banterTimer = 0.25;
                    if (npc._fixT >= 1.0) {
                        tgt.alive = true; tgt.hp = tgt.maxHp || 240; tgt._claimedBy = null; npc._fixT = 0;
                        if (typeof sfx !== 'undefined' && sfx.click) sfx.click();
                    }
                }
            } else if (!atHome) {
                npc._carryingBoard = false;
                const ang = Math.atan2(hy - npc.y, hx - npc.x);
                npc.angle = ang; npc.x += Math.cos(ang) * 150 * dt; npc.y += Math.sin(ang) * 150 * dt;
                npc.isWalking = true; npc.banterMsg = '🏃 Rút về hầm tời an toàn...'; npc.banterTimer = 0.25;
            } else {
                npc._carryingBoard = false; npc.isWalking = false; npc.angle = hx < 4400 ? 0 : Math.PI;
            }
            if (state.tb1AtCeasefire && downedAt.length === 0) {
                const allSafe = (state.tb1GarrisonNpcs || []).filter(n => n.role === 'at_target_setter').every(n => n.x <= 3905 || n.x >= 4915);
                if (allSafe) {
                    state.tb1AtCeasefire = false;
                    addFloatingText(4410, 2265, '🚩 AN TOÀN! B41 TIẾP TỤC KHAI HỎA!', '#4ade80');
                }
            }
            continue;
        }
        // Khu F1 Live B41 / RPG-7 Anti-Tank Trainees tracking & lead-firing at Moving Tank Targets!
        if (npc.role === 'at_trainee' && state.mission && state.mission.isTrainingRange) {
            if (state.tb1AtCeasefire) { npc._muzzleT = 0; continue; }
            if (npc._muzzleT > 0) npc._muzzleT = Math.max(0, npc._muzzleT - dt);
            const liveAt = (state.enemies || []).filter(e => e.alive && e.isAtTankTarget);
            if (liveAt.length === 0) continue;
            const tgt = liveAt[npc.x < 4410 ? 0 : (liveAt.length - 1)];
            const rSpd = 640;
            const lp = computeLeadPoint(npc.x, npc.y, tgt, rSpd);
            const wantA = Math.atan2(lp.y - npc.y, lp.x - npc.x);
            npc.angle = lerp(npc.angle, wantA, Math.min(1, dt * 6));
            if (npc._atCd === undefined) npc._atCd = npc.x < 4410 ? 1.8 : 4.2;
            npc._atCd -= dt;
            if (npc._atCd <= 0) {
                npc._atCd = 4.6 + Math.random() * 2.2;
                npc._muzzleT = 0.16;
                const shotA = wantA + (Math.random() - 0.5) * 0.032;
                const mx = npc.x + Math.cos(shotA) * 20, my = npc.y + Math.sin(shotA) * 20;
                // Backblast smoke puff behind the B41 tube!
                const bx = npc.x - Math.cos(shotA) * 18, by = npc.y - Math.sin(shotA) * 18;
                state.effects.push({ type: 'noise', x: bx, y: by, r: 5, maxR: 26, color: 'rgba(251, 146, 60, 0.55)', life: 0.35, maxLife: 0.35 });
                state.tb1AtRockets.push({ x: mx, y: my, vx: Math.cos(shotA) * rSpd, vy: Math.sin(shotA) * rSpd, angle: shotA, life: 1.75 });
                addFloatingText(npc.x, npc.y - 22, '🚀 B41 PHÓNG!', '#fb923c');
            }
            continue;
        }
        // 2 Cooperating Target-Setter Soldiers (LÍNH DỰNG BIA #1 Tây & #2 Đông) + Batch Ceasefire!
        if (npc.role === 'target_setter' && state.mission && state.mission.isTrainingRange) {
            const allBia = (state.enemies || []).filter(e => e.isDummyTarget && e.role === 'rifle' && e.x < 1480 && e.y > 1680 && e.y < 2360);
            const aliveBia = allBia.filter(e => e.alive);
            const downed = allBia.filter(e => !e.alive);
            const homeX = npc.homeX || 332, homeY = npc.homeY || 2390;
            const atHome = Math.hypot(npc.x - homeX, npc.y - homeY) < 16;
            const sid = npc.setterId || npc.name;
            if (!state.tb1RangeCeasefire && allBia.length > 0 && aliveBia.length === 0) {
                state.tb1RangeCeasefire = true;
                downed.forEach(d => { d._claimedBy = null; });
            }
            // Pick either already-claimed target or nearest unclaimed downed Bia Số 4!
            let tgt = null;
            if (state.tb1RangeCeasefire && downed.length > 0) {
                tgt = downed.find(d => d._claimedBy === sid) || null;
                if (!tgt) {
                    let bestD = Infinity;
                    for (const d of downed) {
                        if (d._claimedBy && d._claimedBy !== sid) continue;
                        const dd = Math.hypot(d.x - npc.x, d.y - npc.y);
                        if (dd < bestD) { bestD = dd; tgt = d; }
                    }
                    if (tgt) tgt._claimedBy = sid;
                }
            }
            if (tgt) {
                const dTgt = Math.hypot(tgt.x - npc.x, tgt.y - npc.y);
                npc._carryingBoard = true;
                if (dTgt > 18) {
                    const ang = Math.atan2(tgt.y - npc.y, tgt.x - npc.x);
                    npc.angle = ang;
                    npc.x += Math.cos(ang) * 145 * dt;
                    npc.y += Math.sin(ang) * 145 * dt;
                    npc.isWalking = true;
                    npc.banterMsg = '🏃 Mang Bia Số 4 mới ra dựng...';
                    npc.banterTimer = 0.25;
                    npc._fixT = 0;
                } else {
                    npc.isWalking = false;
                    npc.angle = -Math.PI / 2;
                    npc._fixT = (npc._fixT || 0) + dt;
                    npc.banterMsg = '🔨 Gài chốt dựng Bia mới...';
                    npc.banterTimer = 0.25;
                    if (npc._fixT >= 0.85) {
                        tgt.alive = true;
                        tgt.hp = tgt.maxHp || 90;
                        tgt._claimedBy = null;
                        npc._fixT = 0;
                        if (typeof sfx !== 'undefined' && sfx.click) sfx.click();
                    }
                }
            } else if (!atHome) {
                npc._carryingBoard = false;
                const ang = Math.atan2(homeY - npc.y, homeX - npc.x);
                npc.angle = ang;
                npc.x += Math.cos(ang) * 155 * dt;
                npc.y += Math.sin(ang) * 155 * dt;
                npc.isWalking = true;
                npc.banterMsg = '🏃 Rút về tuyến an toàn...';
                npc.banterTimer = 0.25;
            } else {
                npc._carryingBoard = false;
                npc.isWalking = false;
                npc.angle = -Math.PI / 2;
            }
            // Lift ceasefire ONLY when all Bia Số 4 are upright AND BOTH target-setter soldiers are safely behind firing line!
            if (state.tb1RangeCeasefire && downed.length === 0) {
                const allSettersSafe = (state.tb1GarrisonNpcs || []).filter(n => n.role === 'target_setter').every(n => n.y >= 2345);
                if (allSettersSafe) {
                    state.tb1RangeCeasefire = false;
                    addFloatingText(720, 2345, '🚩 AN TOÀN! TIẾP TỤC BẮN!', '#4ade80');
                }
            }
            continue;
        }
        if (npc.role === 'shooter_trainee' && state.mission && state.mission.isTrainingRange) {
            if (state.tb1RangeCeasefire) {
                npc._muzzleT = 0;
                npc._burstLeft = 0;
                continue; // Hold fire completely while target-setter soldier is on the range!
            }
            if (npc._muzzleT > 0) npc._muzzleT = Math.max(0, npc._muzzleT - dt);
            if (npc._burstCd === undefined) {
                npc._burstCd = 0.5 + ((npc.x * 0.017) % 1.4);
                npc._burstLeft = 0;
                npc._shotIdx = 0;
            }
            // Smoothly pan RPK barrel to track & lead the moving Bia Số 4 even between bursts!
            let _trackTgts = (state.enemies || []).filter(e => e.alive && e.isDummyTarget && e.isMovingTarget && e.x < 1480);
            if (_trackTgts.length === 0) _trackTgts = (state.enemies || []).filter(e => e.alive && e.isDummyTarget && e.role === 'rifle' && e.x < 1480 && e.y > 1680 && e.y < 2360);
            if (_trackTgts.length > 0) {
                const _tt = _trackTgts[Math.floor((npc.x / 180 + Math.floor(nowT * 0.25)) % _trackTgts.length)];
                const _lp = computeLeadPoint(npc.x, npc.y, _tt, 1120);
                const _wantA = Math.atan2(_lp.y - npc.y, _lp.x - npc.x);
                npc.angle = lerp(npc.angle, _wantA, Math.min(1, dt * 8));
            }
            npc._burstCd -= dt;
            if (npc._burstCd <= 0) {
                if (npc._burstLeft <= 0) {
                    npc._burstLeft = 3 + Math.floor(Math.random() * 3); // 3-5 round RPK burst
                }
                npc._burstLeft--;
                npc._shotIdx++;
                npc._muzzleT = 0.068;
                // Lock onto a live moving Bia Số 4 target & compute predictive ballistic lead!
                let movTargets = (state.enemies || []).filter(e => e.alive && e.isDummyTarget && e.isMovingTarget && e.x < 1480);
                if (movTargets.length === 0) movTargets = (state.enemies || []).filter(e => e.alive && e.isDummyTarget && e.role === 'rifle' && e.x < 1480 && e.y > 1680 && e.y < 2360);
                const spd = 1120;
                let aimAng = -Math.PI / 2 + (Math.random() - 0.5) * 0.11;
                let stopY = 1746 + Math.random() * 195;
                if (movTargets.length > 0) {
                    const tgt = movTargets[Math.floor((npc.x / 180 + Math.floor(nowT * 0.25)) % movTargets.length)];
                    const lead = computeLeadPoint(npc.x, npc.y, tgt, spd);
                    aimAng = Math.atan2(lead.y - npc.y, lead.x - npc.x) + (Math.random() - 0.5) * 0.042;
                    stopY = Math.max(1742, tgt.y - 28);
                }
                npc.angle = aimAng;
                const mx = npc.x + Math.cos(aimAng) * 24;
                const my = npc.y + Math.sin(aimAng) * 24;
                const isNight = !!state.nightMode;
                // Night: alternate normal & vivid tracer every 2nd round; Day: every 3rd round subtle tracer
                const isTracer = isNight ? (npc._shotIdx % 2 === 0) : (npc._shotIdx % 3 === 0);
                const tracerColor = (npc._shotIdx % 4 === 0) ? '#4ade80' : '#ff5a36'; // Soviet green & crimson tracers!
                state.tb1RangeBullets.push({
                    x: mx, y: my,
                    vx: Math.cos(aimAng) * spd, vy: Math.sin(aimAng) * spd,
                    angle: aimAng, isTracer, tracerColor, stopY, life: 0.72
                });
                // Spatial RPK gunshot audio when camera OR any squad member is nearby (<= 860px)!
                let dHear = Math.hypot(camera.x - npc.x, camera.y - npc.y);
                for (const su of (state.squad || [])) {
                    if (su.alive) dHear = Math.min(dHear, Math.hypot(su.x - npc.x, su.y - npc.y));
                }
                if (dHear <= 860 && typeof sfx !== 'undefined') {
                    const gainVol = Math.max(0.03, Math.min(0.24, (1 - dHear / 860) * 0.24));
                    try {
                        if (sfx.ctx && sfx.ctx.state === 'running') {
                            const t0 = sfx.ctx.currentTime;
                            const bufLen = Math.floor(sfx.ctx.sampleRate * 0.075);
                            const buf = sfx.ctx.createBuffer(1, bufLen, sfx.ctx.sampleRate);
                            const ch = buf.getChannelData(0);
                            for (let si = 0; si < bufLen; si++) ch[si] = (Math.random() * 2 - 1) * Math.exp(-si / (bufLen * 0.24));
                            const srcNode = sfx.ctx.createBufferSource(); srcNode.buffer = buf;
                            const filt = sfx.ctx.createBiquadFilter(); filt.type = 'bandpass'; filt.frequency.value = 920 + Math.random() * 260; filt.Q.value = 0.85;
                            const gNode = sfx.ctx.createGain();
                            gNode.gain.setValueAtTime(gainVol, t0);
                            gNode.gain.exponentialRampToValueAtTime(0.001, t0 + 0.075);
                            srcNode.connect(filt); filt.connect(gNode); gNode.connect(sfx.ctx.destination);
                            srcNode.start(t0);
                        } else if (dHear < 460 && sfx.rifleShot) {
                            sfx.rifleShot();
                        }
                    } catch (err) {}
                }
                npc._burstCd = npc._burstLeft > 0 ? (0.115 + Math.random() * 0.035) : (1.55 + Math.random() * 1.45);
            }
        }
        if (npc.anim === 'scan') {
            npc.angle = npc.baseAngle + Math.sin(nowT * 0.9 + npc.x * 0.01) * 0.55;
        } else if (npc.anim === 'cook') {
            npc.angle = npc.baseAngle + Math.sin(nowT * 2.4 + npc.x) * 0.28;
        } else if (npc.anim === 'follow' && npc.followLeader) {
            const ldr = (state.tb1GarrisonNpcs || []).find(n => n.leaderId === npc.followLeader);
            if (ldr) {
                const tx = ldr.x + (npc.formOffX || 0);
                const ty = ldr.y + (npc.formOffY || 0);
                const dx = tx - npc.x, dy = ty - npc.y, d = Math.hypot(dx, dy);
                if (d > 6) {
                    const ang = Math.atan2(dy, dx);
                    npc.angle = ang;
                    const spd = Math.min(44, Math.max(26, d * 1.4));
                    npc.x += Math.cos(ang) * spd * dt;
                    npc.y += Math.sin(ang) * spd * dt;
                    npc.isWalking = true;
                } else {
                    npc.isWalking = false;
                    // Face the officer / exhibit when paused to listen & take notes!
                    npc.angle = Math.atan2(ldr.y - npc.y, ldr.x - npc.x);
                }
            }
        } else if (npc.anim === 'pace' && npc.homeX !== undefined) {
            const offset = Math.sin(nowT * 0.65 + npc.homeY * 0.01) * (npc.paceR || 45);
            const nextX = npc.homeX + offset;
            npc.angle = nextX >= npc.x ? 0 : Math.PI;
            npc.x = nextX;
        } else if (npc.anim === 'patrol' && npc.waypoints && npc.waypoints.length >= 2) {
            if (npc.pauseT > 0) {
                npc.pauseT = Math.max(0, npc.pauseT - dt);
                npc.angle = npc.baseAngle + Math.sin(nowT * 1.4 + npc.x * 0.02) * 0.45;
                npc.isWalking = false;
            } else {
                const wp = npc.waypoints[npc.wpIdx || 0];
                const dx = wp[0] - npc.x, dy = wp[1] - npc.y;
                const d = Math.hypot(dx, dy);
                const spd = npc.speed || 44;
                if (d <= spd * dt + 4) {
                    npc.x = wp[0]; npc.y = wp[1];
                    let nextIdx = (npc.wpIdx || 0) + (npc.wpDir || 1);
                    if (nextIdx >= npc.waypoints.length) { npc.wpDir = -1; nextIdx = npc.waypoints.length - 2; }
                    else if (nextIdx < 0) { npc.wpDir = 1; nextIdx = 1; }
                    npc.wpIdx = nextIdx;
                    npc.pauseT = 1.1 + ((npc.x + npc.y) % 9) * 0.12;
                    npc.baseAngle = npc.angle;
                    npc.isWalking = false;
                } else {
                    npc.angle = Math.atan2(dy, dx);
                    npc.x += (dx / d) * spd * dt;
                    npc.y += (dy / d) * spd * dt;
                    npc.isWalking = true;
                }
            }
        } else if (npc.anim === 'shift_march' && npc.shiftRoute && npc.shiftRoute.length > 0) {
            if (npc.shiftObserveT > 0) {
                // Phase 1: Calmly observe & scan the area BEFORE speaking!
                npc.shiftObserveT = Math.max(0, npc.shiftObserveT - dt);
                npc.angle = npc.baseAngle + Math.sin(nowT * 1.4 + npc.x * 0.02) * 0.65;
                npc.isWalking = false;
                if (npc.shiftPendingMsg) npc.shiftBanner = '👀 Đang quan sát tình hình đơn vị...';
                if (npc.shiftObserveT <= 0 && npc.shiftSpeakT > 0) {
                    npc.shiftBanner = npc.shiftPendingMsg || null;
                }
            } else if (npc.shiftSpeakT > 0) {
                // Phase 2: Deliver feedback, reminders & encouragement!
                npc.shiftSpeakT = Math.max(0, npc.shiftSpeakT - dt);
                npc.angle = npc.baseAngle + Math.sin(nowT * 1.1) * 0.25;
                npc.isWalking = false;
                if (npc.shiftSpeakT <= 0) {
                    npc.shiftBanner = null;
                    npc.shiftPendingMsg = null;
                }
            } else if (npc.shiftPauseT > 0) {
                npc.shiftPauseT = Math.max(0, npc.shiftPauseT - dt);
                npc.isWalking = false;
            } else {
                const wp = npc.shiftRoute[npc.shiftIdx || 0];
                if (!wp) {
                    npc.anim = 'scan';
                    npc.isWalking = false;
                    npc.shiftBanner = null;
                } else {
                    const dx = wp.x - npc.x, dy = wp.y - npc.y;
                    const d = Math.hypot(dx, dy);
                    const spd = npc.shiftSpeed || 37;
                    if (d <= spd * dt + 4) {
                        npc.x = wp.x; npc.y = wp.y;
                        npc.baseAngle = npc.angle;
                        npc.shiftPendingMsg = wp.msg || null;
                        npc.shiftObserveT = wp.observe || 0;
                        npc.shiftSpeakT = wp.speak || 0;
                        if (npc.shiftObserveT <= 0 && npc.shiftSpeakT > 0) npc.shiftBanner = npc.shiftPendingMsg;
                        npc.shiftIdx = (npc.shiftIdx || 0) + 1;
                        if (npc.shiftIdx >= npc.shiftRoute.length && npc.shiftObserveT <= 0 && npc.shiftSpeakT <= 0) {
                            npc.anim = 'scan';
                            npc.shiftBanner = null;
                            npc.baseAngle = -1.5;
                            npc.angle = -1.5;
                        }
                        npc.isWalking = false;
                    } else {
                        npc.angle = Math.atan2(dy, dx);
                        npc.x += (dx / d) * spd * dt;
                        npc.y += (dy / d) * spd * dt;
                        npc.isWalking = true;
                    }
                }
            }
        }
    }
    // When the 2 rotating Commander shifts meet along the road/bridge, BOTH halt, face each other & exchange a handover salute!
    if (state.mission && state.mission.isTrainingRange && !state._tb1ShiftGreeted && state.tb1GarrisonNpcs) {
        const dayLead = state.tb1GarrisonNpcs.find(n => n.shiftGroup === 'day' && n.role === 'commander' && n.anim === 'shift_march');
        const nightLead = state.tb1GarrisonNpcs.find(n => n.shiftGroup === 'night' && n.role === 'commander' && n.anim === 'shift_march');
        if (dayLead && nightLead && dist(dayLead.x, dayLead.y, nightLead.x, nightLead.y) <= 135) {
            state._tb1ShiftGreeted = true;
            const pair = TB1_SHIFT_GREETINGS[Math.floor(Math.random() * TB1_SHIFT_GREETINGS.length)];
            const outGrp = state.nightMode ? 'day' : 'night';
            const outLead = outGrp === 'day' ? dayLead : nightLead;
            const inLead = outGrp === 'day' ? nightLead : dayLead;
            const aOut = Math.atan2(inLead.y - outLead.y, inLead.x - outLead.x);
            const aIn = Math.atan2(outLead.y - inLead.y, outLead.x - inLead.x);
            for (const n of state.tb1GarrisonNpcs) {
                if (n.anim !== 'shift_march') continue;
                n.isWalking = false;
                n.shiftObserveT = 0;
                n.shiftSpeakT = 4.2;
                n.baseAngle = (n.shiftGroup === outGrp) ? aOut : aIn;
                n.angle = n.baseAngle;
            }
            outLead.shiftBanner = pair[0];
            inLead.shiftBanner = pair[1];
            sfx.radioCall();
            addFloatingText((dayLead.x + nightLead.x) / 2, (dayLead.y + nightLead.y) / 2 - 42, '🫡 HAI KÍP CHỈ HUY GẶP NHAU CHÀO HỎI & BÀN GIAO CA!', '#fde047');
        }
    }
    for (const bg of (state.tb1BarieGates || [])) {
        const someoneNear = state.squad.some(u => u.alive && dist(u.x, u.y, bg.x, bg.y) <= 120)
            || (state.trainingVehicles || []).some(v => dist(v.x, v.y, bg.x, bg.y) <= 145)
            || (state.tb1GarrisonNpcs || []).some(n => n.isWalking && dist(n.x, n.y, bg.x, bg.y) <= 110);
        const targetOpen = someoneNear ? 1 : 0;
        bg.openFrac += (targetOpen - bg.openFrac) * Math.min(1, dt * 5.2);
    }
    for (const pit of (state.tb1ArtilleryPits || [])) {
        if (pit.cd > 0) pit.cd = Math.max(0, pit.cd - dt);
        if (pit.recoil > 0) pit.recoil = Math.max(0, pit.recoil - dt * 26);
        if (pit.muzzleFlash > 0) pit.muzzleFlash = Math.max(0, pit.muzzleFlash - dt);
        if (pit.autoFireLabelT > 0) pit.autoFireLabelT = Math.max(0, pit.autoFireLabelT - dt);
    }

    // Sequential Automated Firing Cycle for Khu G Artillery Battery (155mm -> BM-21 Grad -> TOS-1A -> HIMARS)
    if (state.tb1ArtilleryPits && state.tb1ArtilleryPits.length) {
        state.tb1ArtyPendingSalvo = state.tb1ArtyPendingSalvo || [];
        state.tb1AutoArtyShells = state.tb1AutoArtyShells || [];
        state.tb1DustClouds = state.tb1DustClouds || [];

        const launchAutoArtilleryRound = (pit, tx, ty, isFirstInSalvo) => {
            const ang = Math.atan2(ty - pit.y, tx - pit.x);
            pit.angle = ang;
            pit.recoil = pit.type === 'howitzer' ? 13 : 9;
            pit.muzzleFlash = pit.type === 'howitzer' ? 0.30 : 0.24;
            pit.autoFireLabelT = 1.85;
            const mx = pit.x + Math.cos(ang) * 36;
            const my = pit.y + Math.sin(ang) * 36;
            const travelDist = dist(mx, my, tx, ty);
            const spd = pit.speed * (0.95 + Math.random() * 0.1);
            const totalT = Math.max(0.9, travelDist / spd);
            state.tb1AutoArtyShells.push({
                sx: mx, sy: my, tx, ty, x: mx, y: my, ang,
                t: 0, totalT,
                arcH: Math.min(260, travelDist * 0.14),
                pitType: pit.type,
                blastR: pit.blastR,
                trail: [{ x: mx, y: my }]
            });
            // Muzzle blast ring
            state.effects.push({ type: 'ring', x: mx, y: my, r: 8, maxR: pit.type === 'howitzer' ? 58 : 44, life: 0.26, maxLife: 0.26, color: pit.type === 'tos' ? '#f97316' : '#fbbf24' });
            if (isFirstInSalvo) {
                state.effects.push({ type: 'ring', x: pit.x, y: pit.y, r: 18, maxR: 92, life: 0.45, maxLife: 0.45, color: 'rgba(214, 195, 165, 0.58)' });
                // Spawn billowing blast dust cloud around the firing pit (reduces visibility inside!)
                const dInt = pit.type === 'howitzer' ? 1.18 : (pit.type === 'tos' ? 1.15 : 1.05);
                spawnTb1ArtilleryDust(pit.x, pit.y, ang, dInt, pit.type === 'howitzer' ? 156 : 148, 8.2);
                // Spatial boom audio when camera or any squad unit is reasonably close to Khu G
                const camNear = dist(camera.x, camera.y, pit.x, pit.y) < 1350;
                const sqNear = state.squad.some(u => u.alive && dist(u.x, u.y, pit.x, pit.y) < 1200);
                if (camNear || sqNear) {
                    if (pit.type === 'howitzer') { sfx.artilleryFire(); } else { sfx.mlrsLaunch(); }
                }
            } else {
                // Subtle extra dust puff per staggered rocket
                if (Math.random() < 0.55) {
                    state.effects.push({ type: 'ring', x: pit.x - Math.cos(ang) * 18, y: pit.y - Math.sin(ang) * 18, r: 10, maxR: 54, life: 0.34, maxLife: 0.34, color: 'rgba(196, 174, 138, 0.42)' });
                }
            }
        };

        // Process staggered salvo queue (Grad / TOS-1A / HIMARS ripples)
        for (let i = state.tb1ArtyPendingSalvo.length - 1; i >= 0; i--) {
            const item = state.tb1ArtyPendingSalvo[i];
            item.delay -= dt;
            if (item.delay <= 0) {
                state.tb1ArtyPendingSalvo.splice(i, 1);
                if (item.pit && !(state.targetingTb1Battery && state.targetingTb1Battery.id === item.pit.id)) {
                    launchAutoArtilleryRound(item.pit, item.tx, item.ty, item.isFirst);
                }
            }
        }

        // Advance sequential firing timer across the 4 pits
        state.tb1ArtyAutoTimer = (state.tb1ArtyAutoTimer == null) ? 1.6 : (state.tb1ArtyAutoTimer - dt);
        if (state.tb1ArtyAutoTimer <= 0) {
            const pits = state.tb1ArtilleryPits;
            const idx = (state.tb1ArtyAutoSeqIdx || 0) % pits.length;
            const pit = pits[idx];
            state.tb1ArtyAutoSeqIdx = (idx + 1) % pits.length;
            state.tb1ArtyAutoTimer = 4.4; // Next battery fires 4.4s later in clean sequence

            const isPlayerUsing = (state.targetingTb1Battery && state.targetingTb1Battery.id === pit.id) || pit.cd > 0;
            if (pit && !isPlayerUsing) {
                // Safe impact zones inside Khu F1 / Khu F2 artillery impact ranges (well clear of Command Pavilion & B41 line)
                const impactZones = [
                    { cx: 3680, cy: 1780, rx: 220, ry: 130 }, // Khu F1 center impact range
                    { cx: 4020, cy: 1740, rx: 160, ry: 120 }, // Khu F1 east impact range
                    { cx: 5120, cy: 1680, rx: 240, ry: 150 }, // Khu F2 tactical impact range
                    { cx: 5450, cy: 1740, rx: 180, ry: 130 }  // Khu F2 east impact range
                ];
                const z = impactZones[idx % impactZones.length];
                const baseTx = z.cx + (Math.random() - 0.5) * z.rx;
                const baseTy = z.cy + (Math.random() - 0.5) * z.ry;
                const autoCount = pit.type === 'howitzer' ? 1 : (pit.type === 'mlrs' ? 5 : (pit.type === 'tos' ? 3 : 2));
                const stepDelay = pit.type === 'mlrs' ? 0.17 : (pit.type === 'tos' ? 0.27 : 0.38);
                for (let k = 0; k < autoCount; k++) {
                    const ja = Math.random() * Math.PI * 2;
                    const jr = autoCount === 1 ? (Math.random() * 24) : (Math.random() * (pit.spread * 0.78));
                    const rtx = clamp(baseTx + Math.cos(ja) * jr, 3260, 5880);
                    const rty = clamp(baseTy + Math.sin(ja) * jr, 1340, 2060);
                    if (k === 0) {
                        launchAutoArtilleryRound(pit, rtx, rty, true);
                    } else {
                        state.tb1ArtyPendingSalvo.push({ pit, tx: rtx, ty: rty, delay: k * stepDelay, isFirst: false });
                    }
                }
            }
        }

        // Update flying ambient arcing artillery shells/rockets
        for (let i = state.tb1AutoArtyShells.length - 1; i >= 0; i--) {
            const sh = state.tb1AutoArtyShells[i];
            sh.t += dt;
            const p = clamp(sh.t / sh.totalT, 0, 1);
            const gx = sh.sx + (sh.tx - sh.sx) * p;
            const gy = sh.sy + (sh.ty - sh.sy) * p;
            const lift = Math.sin(p * Math.PI) * sh.arcH;
            const nx = gx;
            const ny = gy - lift;
            sh.ang = Math.atan2(ny - sh.y, nx - sh.x);
            sh.x = nx; sh.y = ny;
            sh.trail.push({ x: nx, y: ny });
            if (sh.trail.length > 14) sh.trail.shift();
            if (p >= 1) {
                // Impact VFX in Khu F1 / F2 range (ambient drill blast + crater dust + glowing fire for TOS-1A/shells)
                const isTos = sh.pitType === 'tos';
                const blastCol = isTos ? '#f97316' : (sh.pitType === 'himars' ? '#fde047' : '#fb923c');
                state.effects.push({ type: 'explosion', x: sh.tx, y: sh.ty, r: 12, maxR: isTos ? 136 : (sh.blastR * 0.75), life: isTos ? 0.74 : 0.48, maxLife: isTos ? 0.74 : 0.48, isThermo: isTos });
                state.effects.push({ type: 'ring', x: sh.tx, y: sh.ty, r: 10, maxR: sh.blastR * 0.82, life: 0.48, maxLife: 0.48, color: blastCol });
                state.effects.push({ type: 'ring', x: sh.tx, y: sh.ty, r: 6, maxR: sh.blastR * 0.45, life: 0.26, maxLife: 0.26, color: '#fef08a' });
                spawnTb1ArtilleryDust(sh.tx, sh.ty, sh.ang, isTos ? 0.92 : 0.72, isTos ? 115 : 95, isTos ? 6.5 : 5.2, isTos ? 'atgm' : 'arty');
                if (isTos) {
                    spawnIncendiaryFire(sh.tx, sh.ty, 76, 10.5, true);
                } else if (sh.pitType === 'mlrs' || sh.pitType === 'himars') {
                    spawnIncendiaryFire(sh.tx, sh.ty, 42, 5.2, false);
                }
                if (dist(camera.x, camera.y, sh.tx, sh.ty) < 950) {
                    sfx.explosion();
                }
                state.tb1AutoArtyShells.splice(i, 1);
            }
        }

        // Blast dust clouds & visibility reduction now updated globally in updateDustClouds(dt)
    }

    // Update flying vehicle projectiles (ATGMs, 125mm/73mm/30mm/40mm shells, 12.7mm heavy rounds)
    for (let i = (state.vehProjectiles || []).length - 1; i >= 0; i--) {
        const pr = state.vehProjectiles[i];
        const step = pr.speed * dt;
        const d = dist(pr.x, pr.y, pr.tx, pr.ty);
        if (d <= step + 8) {
            pr.x = pr.tx; pr.y = pr.ty;
            if (pr.kind === 'atgm' || pr.kind === 'cannon') {
                if (pr.isTandem) {
                    for (const e of state.enemies) {
                        if (e.alive && dist(pr.x, pr.y, e.x, e.y) <= pr.blastR) {
                            if (e.eraCharges > 0) {
                                e.eraCharges = 0;
                                addFloatingText(e.x, e.y - 36, '⚡ TANDEM XUYÊN GIÁP ERA!', '#fb923c');
                            }
                            e.hp -= pr.dmg;
                            if (e.hp <= 0) { e.alive = false; addFloatingText(e.x, e.y - 22, '💥 HẠ THIẾT GIÁP!', '#f87171'); }
                        }
                    }
                }
                triggerHeavyBlast(pr.x, pr.y, pr.blastR, pr.dmg, 650, true, true);
                damageSamSitesInRadius(pr.x, pr.y, pr.blastR + 18, pr.dmg);
                if (pr.kind === 'atgm') {
                    spawnTb1ArtilleryDust(pr.x, pr.y, pr.ang || 0, pr.isTandem ? 1.15 : 0.96, pr.isTandem ? 136 : 114, 7.2, 'atgm');
                    if (pr.isThermo) {
                        state.effects.push({ type: 'explosion', x: pr.x, y: pr.y, r: 16, maxR: 148, life: 0.75, maxLife: 0.75, isThermo: true });
                        spawnIncendiaryFire(pr.x, pr.y, 82, 11.0, true);
                    } else {
                        spawnIncendiaryFire(pr.x, pr.y, 44, 5.5, false);
                    }
                }
            } else {
                // 12.7mm / 7.62mm direct heavy impact
                for (const e of state.enemies) {
                    if (e.alive && dist(pr.x, pr.y, e.x, e.y) <= 32) {
                        e.hp -= pr.dmg;
                        addFloatingText(e.x, e.y - 18, `-${pr.dmg}`, '#fde047');
                        if (e.hp <= 0) { e.alive = false; addFloatingText(e.x, e.y - 30, '💥 HẠ BIA!', '#34d399'); }
                    }
                }
                state.effects.push({ type: 'ring', x: pr.x, y: pr.y, r: 3, maxR: 16, life: 0.18, maxLife: 0.18, color: '#fde047' });
            }
            state.vehProjectiles.splice(i, 1);
        } else {
            pr.x += Math.cos(pr.ang) * step;
            pr.y += Math.sin(pr.ang) * step;
            pr.trail.push({ x: pr.x, y: pr.y });
            if (pr.trail.length > (pr.kind === 'atgm' ? 14 : 6)) pr.trail.shift();
        }
    }

    const activeVeh = getActivePlayerVehicle();
    if (activeVeh && state.vehCamLock && (!input || input.mode !== 'pan')) {
        const leadX = Math.cos(activeVeh.angle) * Math.min(90, Math.abs(activeVeh.speed) * 0.45);
        const leadY = Math.sin(activeVeh.angle) * Math.min(90, Math.abs(activeVeh.speed) * 0.45);
        const tCam = Math.min(1, dt * 7.5);
        camera.x = lerp(camera.x, activeVeh.x + leadX, tCam);
        camera.y = lerp(camera.y, activeVeh.y + leadY, tCam);
        clampCamera();
    }
    for (const v of state.trainingVehicles) {
        if (v.cannonCd > 0) v.cannonCd = Math.max(0, v.cannonCd - dt);
        // Prune dead occupants
        v.occupants = (v.occupants || []).filter(oid => {
            const ou = state.squad.find(s => s.id === oid);
            return ou && ou.alive && ou.inVehicleId === v.id;
        });
        if (v.occupants.length === 0) { v.speed = Math.max(0, v.speed - 180 * dt); continue; }

        const driver = state.squad.find(u => u.id === v.occupants[0]);
        const terr = getVehicleTerrainType(v.x, v.y);
        v.terrainState = terr;
        let speedMult = 1.0;
        if (terr === 'road') speedMult = v.tracked ? 1.12 : 1.32;
        else if (terr === 'curve') speedMult = v.tracked ? 0.88 : 1.08;
        else if (terr === 'water') speedMult = v.amphibious ? (v.waterSpeed / v.maxSpeed) : 0.34;
        else if (terr === 'trench') speedMult = v.tracked ? 0.82 : 0.42;
        else if (terr === 'mountain') speedMult = 0.56 * v.climbPower;

        const effMax = v.maxSpeed * speedMult;
        const isSelectedVeh = activeVeh && activeVeh.id === v.id;

        // 1) Direct Arrow-key driving
        if (isSelectedVeh && (driveKeys.up || driveKeys.down || driveKeys.left || driveKeys.right)) {
            v.waypoints = [];
            if (driveKeys.left) v.angle -= v.turnRate * dt;
            if (driveKeys.right) v.angle += v.turnRate * dt;
            if (driveKeys.up) v.speed = Math.min(effMax, v.speed + 240 * dt);
            else if (driveKeys.down) v.speed = Math.max(-effMax * 0.45, v.speed - 240 * dt);
            else v.speed *= Math.max(0, 1 - 4.5 * dt);
        } else if (v.waypoints && v.waypoints.length > 0) {
            const wp = v.waypoints[0];
            const d = dist(v.x, v.y, wp.x, wp.y);
            if (d < 26) {
                v.waypoints.shift();
            } else {
                const targetAng = Math.atan2(wp.y - v.y, wp.x - v.x);
                let diff = targetAng - v.angle;
                while (diff > Math.PI) diff -= Math.PI * 2;
                while (diff < -Math.PI) diff += Math.PI * 2;
                const maxTurn = v.turnRate * 1.45 * dt;
                v.angle += clamp(diff, -maxTurn, maxTurn);
                const alignFactor = Math.max(0.28, Math.cos(Math.min(Math.PI / 2, Math.abs(diff))));
                v.speed = Math.min(effMax * alignFactor, v.speed + 220 * dt);
            }
        } else {
            v.speed *= Math.max(0, 1 - 5.5 * dt);
            if (Math.abs(v.speed) < 3) v.speed = 0;
        }

        if (Math.abs(v.speed) > 1) {
            const nxV = clamp(v.x + Math.cos(v.angle) * v.speed * dt, 45, WORLD_W - 45);
            const nyV = clamp(v.y + Math.sin(v.angle) * v.speed * dt, 45, WORLD_H - 45);
            let movedVeh = false;
            if (!isBlockedForVehicle(nxV, nyV, 24)) {
                v.x = nxV; v.y = nyV; movedVeh = true;
            } else if (!isBlockedForVehicle(nxV, v.y, 24)) {
                v.x = nxV; v.speed *= 0.65; movedVeh = true;
            } else if (!isBlockedForVehicle(v.x, nyV, 24)) {
                v.y = nyV; v.speed *= 0.65; movedVeh = true;
            } else {
                v.speed *= -0.12;
                if (v.waypoints && v.waypoints.length) v.waypoints.shift();
            }
            if (movedVeh) {
                // Smash right through barbed-wire fences with momentary drag & sparks!
                const hitVehFence = state.walls.some(w => w.type === 'fence' && pointToSegDist(v.x, v.y, w.x1, w.y1, w.x2, w.y2) <= 32);
                if (hitVehFence) {
                    const brk = breachBarbedWireAt(v.x, v.y, 44, true);
                    if (brk > 0) {
                        v.speed *= 0.45;
                        sfx.click();
                        state.shakeTimer = Math.max(state.shakeTimer || 0, 0.16);
                        state.shakeIntensity = Math.max(state.shakeIntensity || 0, 4);
                        addFloatingText(v.x, v.y - 34, '💥 HÚC TUNG RÀO THÉP GAI!', '#fbbf24');
                    }
                }
            }
            if (Math.random() < 0.35) {
                const pCol = terr === 'water' ? 'rgba(186,230,253,0.75)' : (terr === 'mountain' ? 'rgba(148,163,184,0.65)' : 'rgba(180,155,115,0.55)');
                state.effects.push({
                    type: 'ring', x: v.x - Math.cos(v.angle) * 20, y: v.y - Math.sin(v.angle) * 20,
                    r: terr === 'water' ? 8 : 4, maxR: terr === 'water' ? 28 : 16,
                    life: 0.45, maxLife: 0.45, color: pCol
                });
            }
        }

        // Check 5 TB1 driving course checkpoints
        for (const cp of (state.tb1Checkpoints || [])) {
            if (!cp.done && dist(v.x, v.y, cp.x, cp.y) <= cp.r) {
                cp.done = true;
                sfx.radioCall();
                addFloatingText(cp.x, cp.y - 40, `✅ ĐẠT BÀI: ${cp.name}!`, '#34d399');
                showToast(`🏆 ${v.name} đã hoàn thành bài tập lái: ${cp.name}!`, 'emerald');
                updateHUD();
            }
        }

        // Auto-engage nearby dummy targets using selected vehicle weapon when crew is in Fire stance
        const curW = v.weapons[v.weaponIdx || 0];
        let bestTgt = null, bestTd = curW.range;
        for (const e of state.enemies) {
            if (!e.alive) continue;
            const d = dist(v.x, v.y, e.x, e.y);
            if (d < bestTd) { bestTd = d; bestTgt = e; }
        }
        if (bestTgt) {
            const desiredTurret = Math.atan2(bestTgt.y - v.y, bestTgt.x - v.x);
            let td = desiredTurret - v.turretAngle;
            while (td > Math.PI) td -= Math.PI * 2;
            while (td < -Math.PI) td += Math.PI * 2;
            v.turretAngle += clamp(td, -3.8 * dt, 3.8 * dt);
            const crewFire = v.occupants.some(oid => { const ou = state.squad.find(s => s.id === oid); return ou && ou.stance === 'fire'; });
            if (crewFire && Math.abs(td) < 0.25 && v.cannonCd <= 0) {
                fireVehicleWeaponAt(v, bestTgt.x, bestTgt.y);
            }
        } else if (!state.targetingVehFire) {
            let td = v.angle - v.turretAngle;
            while (td > Math.PI) td -= Math.PI * 2;
            while (td < -Math.PI) td += Math.PI * 2;
            v.turretAngle += clamp(td, -2.2 * dt, 2.2 * dt);
        }
    }
}

function drawTrainingVehicles() {
    if (!state || !state.mission || !state.mission.isTrainingRange) return;
    // Draw visible RED NO-FIRE ZONE around Đài Chỉ Huy & Bia Tưởng Niệm (x:3405..3805, y:2365..2535)
    ctx.save();
    ctx.fillStyle = 'rgba(239, 68, 68, 0.08)';
    ctx.strokeStyle = 'rgba(248, 113, 113, 0.85)';
    ctx.lineWidth = 2.6; ctx.setLineDash([12, 8]);
    ctx.fillRect(3405, 2365, 400, 170);
    ctx.strokeRect(3405, 2365, 400, 170);
    ctx.setLineDash([]);
    ctx.fillStyle = '#fca5a5'; ctx.font = '900 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
    ctx.fillText('🚫 KHU VỰC CẤM BẮN (ĐÀI CHỈ HUY & BIA TƯỞNG NIỆM)', 3605, 2354);
    // Red prohibited cursor reticle whenever aiming inside the No-Fire Zone!
    const anyAiming = !!(state.targetingSupport === 'artillery' || state.targetingSupport === 'cas' || state.targetingVehFire || state.targetingTb1Battery || state.targetingUgl || state.targetingGrenade || state.targetingLaw || state.targetingTandem || state.targetingFreeFire);
    if (anyAiming && mouseWorld && mouseWorld.x >= 3405 && mouseWorld.x <= 3805 && mouseWorld.y >= 2365 && mouseWorld.y <= 2535) {
        const pRed = 0.6 + 0.4 * Math.sin(performance.now() * 0.02);
        ctx.strokeStyle = `rgba(239, 68, 68, ${pRed.toFixed(2)})`;
        ctx.fillStyle = 'rgba(239, 68, 68, 0.24)';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(mouseWorld.x, mouseWorld.y, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(mouseWorld.x - 18, mouseWorld.y - 18); ctx.lineTo(mouseWorld.x + 18, mouseWorld.y + 18); ctx.stroke();
        ctx.fillStyle = '#fecaca'; ctx.font = '900 12px "JetBrains Mono", monospace';
        ctx.fillText('🚫 KHU VỰC CẤM BẮN!', mouseWorld.x, mouseWorld.y - 34);
    }
    ctx.restore();

    // Draw dynamic Khu G Artillery / MLRS Emplacements with rotating barrels, overhead camo netting & live-fire halo
    if (state.tb1ArtilleryPits && state.tb1ArtilleryPits.length) {
        const nearPit = getNearestTb1ArtilleryPit();
        const pPulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.005);
        for (const pit of state.tb1ArtilleryPits) {
            const isNear = nearPit && nearPit.id === pit.id;
            const isAimingThis = state.targetingTb1Battery && state.targetingTb1Battery.id === pit.id;
            const aimAng = (isAimingThis && mouseWorld) ? Math.atan2(mouseWorld.y - pit.y, mouseWorld.x - pit.x) : pit.angle;
            ctx.save();
            ctx.translate(pit.x, pit.y);

            // Interactive ready halo when squad is near or aiming
            if (isNear || isAimingThis) {
                ctx.strokeStyle = isAimingThis ? 'rgba(251, 146, 60, 0.92)' : `rgba(52, 211, 153, ${0.42 + pPulse * 0.45})`;
                ctx.lineWidth = isAimingThis ? 3 : 2.2;
                ctx.setLineDash([8, 5]);
                ctx.beginPath(); ctx.arc(0, 0, 78, 0, Math.PI * 2); ctx.stroke();
                ctx.setLineDash([]);
            }

            // Rotating artillery / MLRS vehicle/gun inside the sandbag pit
            ctx.save();
            ctx.rotate(aimAng);
            const rec = -(pit.recoil || 0);
            if (pit.type === 'howitzer') {
                // Towed 155mm Howitzer trails + gun shield + long rifled barrel
                ctx.strokeStyle = '#3f523a'; ctx.lineWidth = 5;
                ctx.beginPath(); ctx.moveTo(-6, -4); ctx.lineTo(-28, -16); ctx.moveTo(-6, 4); ctx.lineTo(-28, 16); ctx.stroke();
                ctx.fillStyle = '#1f2937'; ctx.fillRect(-10, -18, 12, 6); ctx.fillRect(-10, 12, 12, 6);
                ctx.fillStyle = '#4d5d3f'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1.5;
                ctx.fillRect(-8 + rec * 0.4, -13, 14, 26); ctx.strokeRect(-8 + rec * 0.4, -13, 14, 26);
                ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 5;
                ctx.beginPath(); ctx.moveTo(2 + rec, 0); ctx.lineTo(42 + rec, 0); ctx.stroke();
                ctx.fillStyle = '#94a3b8'; ctx.fillRect(39 + rec, -4, 7, 8);
            } else {
                // Mobile MLRS / TOS-1A / HIMARS chassis + angled rocket pod
                ctx.fillStyle = pit.type === 'himars' ? '#57534e' : '#3f523a';
                ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 1.4;
                ctx.fillRect(-24 + rec * 0.25, -14, 48, 28); ctx.strokeRect(-24 + rec * 0.25, -14, 48, 28);
                ctx.fillStyle = '#1e293b'; ctx.fillRect(-14 + rec * 0.5, -10, 32, 20);
                ctx.strokeStyle = pit.type === 'tos' ? '#fb923c' : '#cbd5e1'; ctx.lineWidth = 2.2;
                for (let ry = -6; ry <= 6; ry += 4) {
                    ctx.beginPath(); ctx.moveTo(-10 + rec * 0.5, ry); ctx.lineTo(24 + rec * 0.5, ry); ctx.stroke();
                }
            }
            if (pit.muzzleFlash > 0) {
                const mf = clamp(pit.muzzleFlash / 0.28, 0, 1.2);
                const mxOff = pit.type === 'howitzer' ? 44 : 26;
                const fg = ctx.createRadialGradient(mxOff, 0, 2, mxOff, 0, 28 * mf);
                fg.addColorStop(0, 'rgba(255, 253, 225, 0.98)');
                fg.addColorStop(0.45, pit.type === 'tos' ? 'rgba(249, 115, 22, 0.85)' : 'rgba(251, 191, 36, 0.85)');
                fg.addColorStop(1, 'rgba(234, 88, 12, 0)');
                ctx.fillStyle = fg;
                ctx.beginPath(); ctx.arc(mxOff, 0, 28 * mf, 0, Math.PI * 2); ctx.fill();
                // Backblast flame for MLRS / TOS / HIMARS
                if (pit.type !== 'howitzer') {
                    const bg = ctx.createRadialGradient(-24, 0, 2, -28, 0, 22 * mf);
                    bg.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
                    bg.addColorStop(0.55, 'rgba(249, 115, 22, 0.52)');
                    bg.addColorStop(1, 'rgba(180, 83, 9, 0)');
                    ctx.fillStyle = bg;
                    ctx.beginPath(); ctx.arc(-26, 0, 22 * mf, 0, Math.PI * 2); ctx.fill();
                }
            }
            ctx.restore();

            // Overhead Semi-Transparent Anti-UAV Camouflage Netting (Lưới ngụy trang căng trên ụ pháo)
            ctx.fillStyle = 'rgba(63, 88, 42, 0.34)';
            ctx.strokeStyle = 'rgba(132, 204, 22, 0.52)';
            ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.roundRect(-62, -56, 124, 112, 16); ctx.fill(); ctx.stroke();
            // Camo mesh grid lines
            ctx.strokeStyle = 'rgba(20, 40, 18, 0.36)'; ctx.lineWidth = 1;
            for (let gx = -46; gx <= 46; gx += 18) {
                ctx.beginPath(); ctx.moveTo(gx, -54); ctx.lineTo(gx, 54); ctx.stroke();
            }
            for (let gy = -40; gy <= 40; gy += 18) {
                ctx.beginPath(); ctx.moveTo(-60, gy); ctx.lineTo(60, gy); ctx.stroke();
            }
            // Mottled camouflage foliage patches on the net
            ctx.fillStyle = 'rgba(101, 130, 58, 0.32)';
            ctx.beginPath(); ctx.ellipse(-28, -22, 18, 10, 0.4, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.ellipse(26, 18, 16, 11, -0.5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(120, 92, 54, 0.28)';
            ctx.beginPath(); ctx.ellipse(22, -26, 14, 9, 0.2, 0, Math.PI * 2); ctx.fill();

            if (pit.autoFireLabelT > 0 && !isAimingThis) {
                ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
                drawRoundRect(ctx, -48, -76, 96, 17, 4); ctx.fill();
                ctx.fillStyle = '#fdba74'; ctx.font = '900 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
                ctx.fillText('🔥 KHAI HỎA!', 0, -64);
            } else if (isNear && !isAimingThis) {
                ctx.fillStyle = '#86efac'; ctx.font = 'bold 10.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
                ctx.fillText('💥 BẤM NÚT PHÁO ĐỂ TẬP BẮN THẬT', 0, -64);
            }
            ctx.restore();
        }

        // Live trajectory arc & blast radius preview when aiming from a Khu G battery
        if (state.targetingTb1Battery && mouseWorld) {
            const pit = state.targetingTb1Battery;
            ctx.save();
            ctx.strokeStyle = 'rgba(251, 146, 60, 0.78)';
            ctx.lineWidth = 2.4; ctx.setLineDash([12, 8]);
            ctx.beginPath();
            ctx.moveTo(pit.x, pit.y);
            const midX = (pit.x + mouseWorld.x) / 2;
            const midY = (pit.y + mouseWorld.y) / 2 - Math.min(240, dist(pit.x, pit.y, mouseWorld.x, mouseWorld.y) * 0.14);
            ctx.quadraticCurveTo(midX, midY, mouseWorld.x, mouseWorld.y);
            ctx.stroke(); ctx.setLineDash([]);
            // Impact area circle
            ctx.strokeStyle = 'rgba(248, 113, 113, 0.85)';
            ctx.fillStyle = 'rgba(248, 113, 113, 0.14)';
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(mouseWorld.x, mouseWorld.y, pit.salvoCount > 1 ? pit.spread : pit.blastR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.restore();
        }
    }

    // Highlight active/hovered UAV & VCM-B exhibition bay
    if (state.mission.isTrainingRange && tb1UavInfoActiveId && typeof TB1_EXHIBITS !== 'undefined') {
        const exAct = TB1_EXHIBITS.find(e => e.id === tb1UavInfoActiveId);
        if (exAct) {
            ctx.save();
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.92)';
            ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
            ctx.lineWidth = 2.5;
            ctx.fillRect(exAct.box.x, exAct.box.y, exAct.box.w, exAct.box.h);
            ctx.strokeRect(exAct.box.x, exAct.box.y, exAct.box.w, exAct.box.h);
            ctx.restore();
        }
    }

    // --- OVERHEAD CANOPY LAYER (Lưới ngụy trang & Tán cây phủ TRÊN đầu lính/xe khi ẩn nấp!) ---
    if (state.mission && state.mission._camoNets && state.mission._camoNets.length) {
        ctx.save();
        for (const cn of state.mission._camoNets) {
            // Check if any player soldier or armored vehicle is hiding underneath this camo net
            const hasUnitUnder = state.squad.some(u => u.alive && !u.inVehicleId && u.x >= cn.x && u.x <= cn.x + cn.w && u.y >= cn.y && u.y <= cn.y + cn.h)
                || (state.trainingVehicles || []).some(v => v.x >= cn.x && v.x <= cn.x + cn.w && v.y >= cn.y && v.y <= cn.y + cn.h)
                || (state.tb1GarrisonNpcs || []).some(n => n.x >= cn.x && n.x <= cn.x + cn.w && n.y >= cn.y && n.y <= cn.y + cn.h);
            if (!hasUnitUnder) continue; // Only overlay when unit/vehicle is tucked underneath (static ground net already shows otherwise!)
            // Translucent olive camo mesh draped OVER the vehicle/soldier
            ctx.fillStyle = 'rgba(54, 78, 36, 0.56)';
            ctx.fillRect(cn.x, cn.y, cn.w, cn.h);
            ctx.strokeStyle = 'rgba(132, 204, 22, 0.78)'; ctx.lineWidth = 2;
            ctx.strokeRect(cn.x, cn.y, cn.w, cn.h);
            // Woven netting grid lines over the hidden vehicle/soldier
            ctx.strokeStyle = 'rgba(20, 38, 16, 0.52)'; ctx.lineWidth = 1.2;
            for (let gx = cn.x + 18; gx < cn.x + cn.w; gx += 18) {
                ctx.beginPath(); ctx.moveTo(gx, cn.y); ctx.lineTo(gx, cn.y + cn.h); ctx.stroke();
            }
            for (let gy = cn.y + 18; gy < cn.y + cn.h; gy += 18) {
                ctx.beginPath(); ctx.moveTo(cn.x, gy); ctx.lineTo(cn.x + cn.w, gy); ctx.stroke();
            }
            // Mottled foliage camo patches
            ctx.fillStyle = 'rgba(92, 122, 52, 0.38)';
            ctx.beginPath(); ctx.ellipse(cn.x + cn.w * 0.32, cn.y + cn.h * 0.35, Math.min(26, cn.w * 0.2), Math.min(16, cn.h * 0.2), 0.35, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(116, 92, 54, 0.34)';
            ctx.beginPath(); ctx.ellipse(cn.x + cn.w * 0.68, cn.y + cn.h * 0.65, Math.min(24, cn.w * 0.18), Math.min(14, cn.h * 0.18), -0.4, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
    }
    // Translucent tree/bush canopy veil over any soldier or vehicle hiding under ANY coverZone OR tree!
    if (state.mission) {
        const allFoliage = [...(state.mission.coverZones || []), ...(state.mission.trees || [])];
        if (allFoliage.length) {
            ctx.save();
            for (const cz of allFoliage) {
                if (cz.style === 'sandbag' || cz.style === 'crates' || cz.style === 'snowrock') continue;
                const cr = cz.r || 42;
                const hasUnder = state.squad.some(u => u.alive && !u.inVehicleId && dist(u.x, u.y, cz.x, cz.y) < cr)
                    || (state.trainingVehicles || []).some(v => dist(v.x, v.y, cz.x, cz.y) < cr);
                if (!hasUnder) continue;
                ctx.fillStyle = cz.style === 'peach' ? 'rgba(68, 48, 42, 0.44)' : 'rgba(34, 74, 34, 0.58)';
                ctx.beginPath(); ctx.arc(cz.x, cz.y, cr, 0, Math.PI * 2); ctx.fill();
                ctx.strokeStyle = 'rgba(134, 239, 172, 0.5)'; ctx.lineWidth = 1.6; ctx.stroke();
            }
            ctx.restore();
        }
    }
    // Draw wire-cutting progress bar above any soldier currently cutting barbed wire with pliers
    for (const u of state.squad) {
        if (!u.alive || !u.cuttingWire) continue;
        const pct = clamp((u.wireCutProgress || 0) / 1.85, 0, 1);
        ctx.save();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.fillRect(u.x - 26, u.y - 34, 52, 8);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(u.x - 25, u.y - 33, 50 * pct, 6);
        ctx.fillStyle = '#fef08a'; ctx.font = 'bold 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('✂️ CẮT KÌM...', u.x, u.y - 38);
        ctx.restore();
    }
    // Render player squad banter reply bubbles (tán gẫu 2 chiều với lính canh)
    for (const u of state.squad) {
        if (!u.alive || !u.banterMsg || u.banterTimer <= 0) continue;
        if (u.banterDelay > 0) { u.banterDelay = Math.max(0, u.banterDelay - 0.016); continue; }
        u.banterTimer = Math.max(0, u.banterTimer - 0.016);
        if (u.banterTimer <= 0) { u.banterMsg = null; continue; }
        const bw = Math.max(120, u.banterMsg.length * 5.6 + 18);
        ctx.save();
        ctx.fillStyle = 'rgba(8, 28, 42, 0.92)';
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)'; ctx.lineWidth = 1.4;
        ctx.fillRect(u.x - bw / 2, u.y - 46, bw, 19);
        ctx.strokeRect(u.x - bw / 2, u.y - 46, bw, 19);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#e0f2fe'; ctx.font = '600 9.5px Inter, sans-serif';
        ctx.fillText(`💬 ${u.banterMsg}`, u.x, u.y - 33);
        ctx.restore();
    }

    // Animated blinking red-amber warning beacons on the 8 Khu B2 Slalom Cones!
    if (state.mission && state.mission.isTrainingRange) {
        const nowMs = performance.now();
        const slalomCones = [[3900,3352],[4198,3373],[4301,3048],[4114,2995],[3750,2902],[3587,2950],[3815,2736],[4057,2570]];
        ctx.save();
        slalomCones.forEach(([cx, cy], idx) => {
            // Sequential rhythmic flash wave along the slalom course
            const wave = 0.5 + 0.5 * Math.sin(nowMs * 0.0075 - idx * 0.7);
            const on = wave > 0.35;
            if (on) {
                const a = (wave - 0.35) / 0.65;
                ctx.fillStyle = `rgba(248, 113, 113, ${0.22 + a * 0.45})`;
                ctx.beginPath(); ctx.arc(cx, cy, 13 + a * 9, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = `rgba(254, 240, 138, ${0.55 + a * 0.45})`;
                ctx.beginPath(); ctx.arc(cx, cy, 4.2, 0, Math.PI * 2); ctx.fill();
            }
        });
        ctx.restore();
    }

    // Sequential Click-to-Next Speech Bubble for Đài Chỉ Huy (never overlaps!)
    if (state.mission && state.mission.isTrainingRange && state.tb1GarrisonNpcs) {
        const cmdNpcs = state.tb1GarrisonNpcs.filter(n => n.x >= 3525 && n.x <= 3835 && n.y >= 2370 && n.y <= 2530 && n.chat);
        const nearPav = state.squad.some(u => u.alive && dist(u.x, u.y, 3670, 2450) <= 230);
        if (cmdNpcs.length > 0 && nearPav) {
            const cIdx = ((state.tb1CmdChatIdx || 0) % cmdNpcs.length + cmdNpcs.length) % cmdNpcs.length;
            const cn = cmdNpcs[cIdx];
            const line1 = `${cn.name}: "${cn.chat}"`;
            const line2 = `💬 (${cIdx + 1}/${cmdNpcs.length}) • Click vào Đài Chỉ Huy để xem lời thoại tiếp ➔`;
            const bw = Math.max(260, Math.max(line1.length * 5.9, line2.length * 5.2) + 24);
            const bx = 3675, by = 2334;
            ctx.save();
            // Highlight ring on speaking commander
            ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.arc(cn.x, cn.y, 17, 0, Math.PI * 2); ctx.stroke();
            // Clean elevated dialogue box above Đài Chỉ Huy
            ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
            ctx.strokeStyle = 'rgba(250, 204, 21, 0.82)'; ctx.lineWidth = 1.6;
            ctx.fillRect(bx - bw / 2, by - 22, bw, 40);
            ctx.strokeRect(bx - bw / 2, by - 22, bw, 40);
            ctx.textAlign = 'center';
            ctx.fillStyle = '#fef9c3'; ctx.font = '700 10.5px Inter, sans-serif';
            ctx.fillText(line1, bx, by - 6);
            ctx.fillStyle = '#7dd3fc'; ctx.font = '600 9px "JetBrains Mono", monospace';
            ctx.fillText(line2, bx, by + 10);
            ctx.restore();
        }
    }

    // Draw TB1 Field Armory interactive halo & label
    if (state.mission.tb1FieldArmory) {
        const fa = state.mission.tb1FieldArmory;
        const pA = 0.5 + 0.5 * Math.sin(performance.now() * 0.005);
        ctx.save();
        ctx.strokeStyle = `rgba(52, 211, 153, ${0.42 + pA * 0.45})`;
        ctx.lineWidth = 2.5; ctx.setLineDash([10, 6]);
        ctx.beginPath(); ctx.arc(fa.x, fa.y, fa.r, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#6ee7b7'; ctx.font = 'bold 11.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('📦 ĐƯA LÍNH VÀO ĐÂY ĐỂ ĐỔI SÚNG & PHỤ KIỆN', fa.x, fa.y + fa.r + 16);
        ctx.restore();
    }

    // Draw TB1 Memorial Stele interaction halo & label
    if (state.mission.tb1Memorial) {
        const mm = state.mission.tb1Memorial;
        const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.004);
        ctx.save();
        ctx.strokeStyle = `rgba(250, 204, 21, ${0.4 + pulse * 0.45})`;
        ctx.lineWidth = 2.5; ctx.setLineDash([8, 6]);
        ctx.beginPath(); ctx.arc(mm.x, mm.y, mm.r, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#fef08a'; ctx.font = 'bold 12px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText('🕯️ BIA TƯỞNG NIỆM (Tới gần để đọc)', mm.x, mm.y - 62);
        ctx.restore();
    }

    // Draw 5 TB1 Course Checkpoints
    for (const cp of (state.tb1Checkpoints || [])) {
        ctx.save();
        ctx.strokeStyle = cp.done ? '#34d399' : '#facc15';
        ctx.fillStyle = cp.done ? 'rgba(52, 211, 153, 0.14)' : 'rgba(250, 204, 21, 0.10)';
        ctx.lineWidth = 3; ctx.setLineDash([12, 8]);
        ctx.beginPath(); ctx.arc(cp.x, cp.y, cp.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = cp.done ? '#a7f3d0' : '#fef08a';
        ctx.font = '900 14px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText((cp.done ? '✅ ' : '🏁 ') + cp.name, cp.x, cp.y - cp.r - 10);
        ctx.restore();
    }

    // Draw Parked & Driven Armored Vehicles
    for (const v of (state.trainingVehicles || [])) {
        const occCount = (v.occupants || []).length;
        if (occCount > 0 && v.waypoints && v.waypoints.length > 0) {
            ctx.save();
            ctx.strokeStyle = 'rgba(34, 211, 238, 0.72)'; ctx.lineWidth = 3; ctx.setLineDash([10, 8]);
            ctx.beginPath(); ctx.moveTo(v.x, v.y);
            v.waypoints.forEach(wp => ctx.lineTo(wp.x, wp.y));
            ctx.stroke(); ctx.setLineDash([]); ctx.restore();
        }

        // Draw weapon range ring when manual firing is active for this vehicle
        if (state.targetingVehFire && getActivePlayerVehicle() && getActivePlayerVehicle().id === v.id) {
            const cw = v.weapons[v.weaponIdx || 0];
            ctx.save();
            ctx.strokeStyle = 'rgba(248, 113, 113, 0.55)'; ctx.lineWidth = 2; ctx.setLineDash([10, 8]);
            ctx.beginPath(); ctx.arc(v.x, v.y, cw.range, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
            ctx.restore();
        }

        ctx.save();
        ctx.translate(v.x, v.y);
        if (v.terrainState === 'water' && occCount > 0) {
            ctx.strokeStyle = 'rgba(186, 230, 253, 0.65)'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.arc(0, 0, 36 + Math.sin(performance.now() * 0.01) * 4, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.rotate(v.angle);
        ctx.fillStyle = 'rgba(0,0,0,0.42)'; ctx.fillRect(-30, -18, 62, 40);

        if (v.type === 'stryker') {
            ctx.fillStyle = '#18181b';
            [-20, -7, 7, 20].forEach(wx => { ctx.fillRect(wx - 4, -20, 8, 5); ctx.fillRect(wx - 4, 15, 8, 5); });
            ctx.fillStyle = v.color; ctx.strokeStyle = '#d4d4d8'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(-26, -15); ctx.lineTo(20, -15); ctx.lineTo(29, -8); ctx.lineTo(29, 8); ctx.lineTo(20, 15); ctx.lineTo(-26, 15); ctx.closePath();
            ctx.fill(); ctx.stroke();
        } else if (v.type === 't90s') {
            ctx.fillStyle = '#1c1917'; ctx.fillRect(-30, -21, 60, 7); ctx.fillRect(-30, 14, 60, 7);
            ctx.fillStyle = v.color; ctx.strokeStyle = '#a3e635'; ctx.lineWidth = 1.6;
            ctx.fillRect(-28, -15, 56, 30); ctx.strokeRect(-28, -15, 56, 30);
            ctx.fillStyle = '#65a30d'; ctx.fillRect(19, -13, 7, 26);
        } else if (v.type === 'zbd05') {
            ctx.fillStyle = '#1e293b'; ctx.fillRect(-28, -19, 54, 5); ctx.fillRect(-28, 14, 54, 5);
            ctx.fillStyle = v.color; ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(-28, -15); ctx.lineTo(20, -15); ctx.lineTo(34, -10); ctx.lineTo(34, 10); ctx.lineTo(20, 15); ctx.lineTo(-28, 15); ctx.closePath();
            ctx.fill(); ctx.stroke();
        } else {
            ctx.fillStyle = '#1c1917'; ctx.fillRect(-27, -18, 54, 5); ctx.fillRect(-27, 13, 54, 5);
            ctx.fillStyle = v.color; ctx.strokeStyle = v.type === 'xcb01' ? '#fde047' : '#a3e635'; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(-27, -14); ctx.lineTo(18, -14); ctx.lineTo(31, -6); ctx.lineTo(31, 6); ctx.lineTo(18, 14); ctx.lineTo(-27, 14); ctx.closePath();
            ctx.fill(); ctx.stroke();
            if (v.type === 'xcb01') {
                ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(-14, 0, 5, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(-14, 0, 2.2, 0, Math.PI * 2); ctx.fill();
            }
        }

        ctx.rotate(v.turretAngle - v.angle);
        ctx.fillStyle = '#263022'; ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.3;
        const tRad = v.type === 't90s' ? 12 : (v.type === 'stryker' ? 7 : 9.5);
        ctx.beginPath(); ctx.arc(0, 0, tRad, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = v.type === 't90s' ? 4 : (v.type === 'stryker' ? 2 : 3);
        ctx.beginPath(); ctx.moveTo(tRad - 2, 0); ctx.lineTo(v.type === 't90s' ? 44 : 32, 0); ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.font = 'bold 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        v.inCover = isPointInCover(v.x, v.y);
        ctx.fillStyle = v.inCover ? '#86efac' : (occCount > 0 ? '#22d3ee' : '#fef08a');
        const vehTag = occCount > 0 ? `🚜 ${v.name} [${occCount}/${v.capacity}]` : `${v.name} [${occCount}/${v.capacity}]`;
        ctx.fillText(v.inCover ? `🌿 ${vehTag} • ẨN NẤP` : vehTag, v.x, v.y - 25);
        ctx.restore();
    }

    // Render Live AI-Driven T-54B & BMP-1 Training Vehicles crossing Khu D Anti-Tank Trenches!
    if (state.mission && state.mission.isTrainingRange && state.tb1DrillVehicles) {
        for (const dv of state.tb1DrillVehicles) {
            ctx.save();
            ctx.translate(dv.x, dv.y);
            const pitch = dv.onTrench ? (1 + Math.sin(performance.now() * 0.018) * 0.045) : 1.0;
            ctx.scale(pitch, pitch);
            ctx.rotate(dv.angle);
            // Cast ground shadow
            ctx.fillStyle = 'rgba(0,0,0,0.44)';
            ctx.beginPath(); ctx.roundRect(-26, -15, 56, 36, 5); ctx.fill();
            // Twin dark armored tracks
            ctx.fillStyle = '#18181b';
            ctx.fillRect(-26, -17, 52, 6); ctx.fillRect(-26, 11, 52, 6);
            if (dv.type === 't90s') {
                // T-90S Modern MBT (Kontakt-5 ERA side skirts, angular turret, 125mm gun & ICONIC GLOWING RED SHTORA-1 IR EYES!)
                ctx.fillStyle = '#36492d'; ctx.strokeStyle = '#111b10'; ctx.lineWidth = 1.8;
                ctx.beginPath(); ctx.roundRect(-26, -15, 52, 30, 4); ctx.fill(); ctx.stroke();
                // Kontakt-5 ERA armor blocks along side skirts & glacis
                ctx.fillStyle = '#4c633f';
                for (let ex = -20; ex <= 16; ex += 9) { ctx.fillRect(ex, -16, 7, 3); ctx.fillRect(ex, 13, 7, 3); }
                ctx.fillStyle = '#26331f'; ctx.fillRect(-23, -11, 13, 22); // Engine deck
                // Angular welded T-90S turret + 125mm 2A46M smoothbore gun + GLOWING RED SHTORA-1 EYES!
                ctx.save(); ctx.rotate(dv.turretAngle - dv.angle);
                ctx.fillStyle = '#435937'; ctx.strokeStyle = '#0f180e'; ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.moveTo(15, -7); ctx.lineTo(15, 7); ctx.lineTo(4, 13); ctx.lineTo(-12, 11); ctx.lineTo(-15, 0); ctx.lineTo(-12, -11); ctx.lineTo(4, -13);
                ctx.closePath(); ctx.fill(); ctx.stroke();
                // 125mm main gun with bore evacuator
                ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 4.0;
                ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(42, 0); ctx.stroke();
                ctx.strokeStyle = '#4a613c'; ctx.lineWidth = 2.4;
                ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(41, 0); ctx.stroke();
                ctx.fillStyle = '#334155'; ctx.fillRect(24, -2.8, 7, 5.6); // Bore evacuator
                // ICONIC TWIN GLOWING RED SHTORA-1 IR DAZZLER EYES flanking the main gun!
                const shPulse = 0.78 + 0.22 * Math.sin(performance.now() * 0.01);
                [-5.5, 5.5].forEach(sy => {
                    // Red optical glow halo (visible Day & Night!)
                    const sg = ctx.createRadialGradient(15.5, sy, 0.5, 15.5, sy, 10.5);
                    sg.addColorStop(0, `rgba(255, 45, 45, ${0.95 * shPulse})`);
                    sg.addColorStop(0.5, `rgba(239, 68, 68, ${0.42 * shPulse})`);
                    sg.addColorStop(1, 'rgba(239, 68, 68, 0)');
                    ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(15.5, sy, 10.5, 0, Math.PI * 2); ctx.fill();
                    // Bright crimson emitter lens core
                    ctx.fillStyle = '#ff1e1e'; ctx.beginPath(); ctx.arc(15, sy, 2.6, 0, Math.PI * 2); ctx.fill();
                    ctx.fillStyle = '#fecaca'; ctx.beginPath(); ctx.arc(15.6, sy, 1.0, 0, Math.PI * 2); ctx.fill();
                });
                ctx.restore();
            } else if (dv.type === 't54') {
                // T-54B Main Battle Tank Hull (olive-drab + rear fuel drums + dome turret + 100mm gun)
                ctx.fillStyle = '#3f5232'; ctx.strokeStyle = '#142014'; ctx.lineWidth = 1.8;
                ctx.beginPath(); ctx.roundRect(-24, -13, 48, 26, 4); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#2d3b24'; ctx.fillRect(-22, -10, 12, 20); // Engine deck louvers
                ctx.fillStyle = '#4d613e'; ctx.fillRect(-27, -9, 4, 7); ctx.fillRect(-27, 2, 4, 7); // External rear drums
                // Rotating rounded T-54 dome turret & 100mm main cannon
                ctx.save(); ctx.rotate(dv.turretAngle - dv.angle);
                ctx.fillStyle = '#4a603a'; ctx.strokeStyle = '#142014'; ctx.lineWidth = 1.6;
                ctx.beginPath(); ctx.ellipse(2, 0, 13, 10.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.strokeStyle = '#26331e'; ctx.lineWidth = 3.8;
                ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(38, 0); ctx.stroke();
                ctx.strokeStyle = '#4a603a'; ctx.lineWidth = 2.2;
                ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(37, 0); ctx.stroke();
                ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(0, -4, 2, 0, Math.PI * 2); ctx.fill();
                ctx.restore();
            } else {
                // BMP-1 Amphibious IFV (sleek sloped bow, low 73mm turret, rear troop hatches)
                ctx.fillStyle = '#4b5f3c'; ctx.strokeStyle = '#182414'; ctx.lineWidth = 1.7;
                ctx.beginPath();
                ctx.moveTo(26, 0); ctx.lineTo(18, -12); ctx.lineTo(-24, -12); ctx.lineTo(-24, 12); ctx.lineTo(18, 12);
                ctx.closePath(); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#334229'; ctx.fillRect(-20, -8, 13, 16); // Rear troop compartment roof hatches
                ctx.save(); ctx.rotate(dv.turretAngle - dv.angle);
                ctx.fillStyle = '#566d46'; ctx.strokeStyle = '#182414'; ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.arc(1, 0, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.8;
                ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(25, 0); ctx.stroke();
                ctx.restore();
            }
            ctx.restore();
            // Crisp floating training tag
            ctx.save();
            ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillStyle = dv.yielding ? '#fca5a5' : '#fef08a';
            ctx.fillText(dv.yielding ? `🛑 ${dv.name} (NHƯỜNG ĐƯỜNG)` : `🚜 ${dv.name}`, dv.x, dv.y - 24);
            ctx.restore();
        }
    }

    // Live Animated CBRN Training Effects in Khu Phòng Hóa (CS Gas Plumes, Pulsing Decon Spray Arches, Contaminated Shimmer!)
    if (state.mission && state.mission.isTrainingRange) {
        const ct = performance.now() * 0.001;
        ctx.save();
        // 1) Drifting lime-yellow CS training gas plumes from CS Chamber chimney (3632,3612) & doorway (3690,3704)
        for (let ci = 0; ci < 5; ci++) {
            const p = (ct * 0.32 + ci * 0.2) % 1;
            const gx = 3632 + p * 46 + Math.sin(ct * 1.4 + ci) * 8;
            const gy = 3612 - p * 26;
            ctx.fillStyle = `rgba(163, 230, 53, ${(1 - p) * 0.28})`;
            ctx.beginPath(); ctx.arc(gx, gy, 11 + p * 22, 0, Math.PI * 2); ctx.fill();
        }
        for (let di = 0; di < 3; di++) {
            const p = (ct * 0.4 + di * 0.33) % 1;
            ctx.fillStyle = `rgba(190, 242, 100, ${(1 - p) * 0.22})`;
            ctx.beginPath(); ctx.arc(3690 + Math.sin(ct + di) * 10, 3704 + p * 18, 9 + p * 14, 0, Math.PI * 2); ctx.fill();
        }
        // 2) Pulsing pressurized decontamination mist droplets under both Spray Arches (x=3910 & x=4035)
        [3910, 4035].forEach((ax, ai) => {
            const pulse = 0.55 + 0.45 * Math.sin(ct * 4.5 + ai * 1.5);
            ctx.fillStyle = `rgba(125, 211, 252, ${0.18 * pulse})`;
            ctx.fillRect(ax - 18, 3602, 36, 120);
            ctx.fillStyle = `rgba(224, 242, 254, ${0.55 * pulse})`;
            for (let mi = 0; mi < 7; mi++) {
                const my = 3608 + ((ct * 55 + mi * 18 + ai * 9) % 110);
                const mx = ax + Math.sin(ct * 6 + mi * 2.1) * 12;
                ctx.beginPath(); ctx.arc(mx, my, 2.0, 0, Math.PI * 2); ctx.fill();
            }
        });
        // 3) Subtle animated radiation shimmer rings on the 3 Recon Lane contaminated patches
        [[3720, 3832], [3980, 3826], [4260, 3838]].forEach(([px, py], pi) => {
            const rp = (ct * 0.5 + pi * 0.33) % 1;
            ctx.strokeStyle = `rgba(163, 230, 53, ${(1 - rp) * 0.42})`; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.ellipse(px, py, 16 + rp * 34, 9 + rp * 18, 0.15, 0, Math.PI * 2); ctx.stroke();
        });
        ctx.restore();

        // Interactive Player Bonus: Walking squad or driving a vehicle through Trạm Tẩy Xạ rinses & refreshes HP!
        if (!state._cbrnDeconCd || ct > state._cbrnDeconCd) {
            const inDecon = (state.squad || []).find(u => u.alive && u.x >= 3885 && u.x <= 4055 && u.y >= 3600 && u.y <= 3728);
            if (inDecon) {
                state._cbrnDeconCd = ct + 4.5;
                for (const u of state.squad) {
                    if (u.alive && u.x >= 3860 && u.x <= 4080 && u.y >= 3585 && u.y <= 3745) {
                        u.hp = u.maxHp;
                    }
                }
                state.effects.push({ type: 'heal', x: inDecon.x, y: inDecon.y, r: 10, maxR: 54, life: 0.5, maxLife: 0.5 });
                addFloatingText(inDecon.x, inDecon.y - 26, '🚿 TẨY XẠ & KHỬ ĐỘC HOÀN TẤT! (100% HP)', '#7dd3fc');
            }
        }
    }

    // Pick at most ONE closest idle NPC to show ambient hint bubble (prevents overlapping speech bubbles!)
    let closestAmbientNpc = null, closestAmbientD = 135;
    for (const n of (state.tb1GarrisonNpcs || [])) {
        if (!n.chat || (n.x >= 3525 && n.x <= 3835 && n.y >= 2370 && n.y <= 2530)) continue;
        for (const su of state.squad) {
            if (!su.alive) continue;
            const dn = dist(su.x, su.y, n.x, n.y);
            if (dn < closestAmbientD) { closestAmbientD = dn; closestAmbientNpc = n; }
        }
    }
    // Draw friendly TB1 Garrison NPCs (guards, commander, spotters, Bếp Hoàng Cầm cooks, medics, artillery crew)
    for (const npc of (state.tb1GarrisonNpcs || [])) {
        if (!isInView(npc.x, npc.y, 140)) continue;
        ctx.save();
        ctx.translate(npc.x, npc.y);
        if (npc.role === 'swimmer') {
            // Animated white water swim ripples + orange military training swim-buoy trailing behind!
            const swP = (performance.now() * 0.004 + npc.x * 0.05) % 1;
            ctx.strokeStyle = `rgba(186, 230, 253, ${0.75 - swP * 0.65})`; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.arc(0, 0, 10 + swP * 14, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = 'rgba(224, 242, 254, 0.55)'; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.stroke();
            // Trailing orange swim float tethered to waist
            const fx = -Math.cos(npc.angle) * 14, fy = -Math.sin(npc.angle) * 14;
            ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(fx, fy); ctx.stroke();
            ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.ellipse(fx, fy, 5.5, 3.6, npc.angle, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        } else {
            // Soft friendly emerald ring under boots
            ctx.strokeStyle = npc.role === 'commander' ? 'rgba(250, 204, 21, 0.7)' : (npc.role === 'medic' ? 'rgba(248, 113, 113, 0.7)' : 'rgba(52, 211, 153, 0.45)');
            ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.arc(0, 0, 12.5, 0, Math.PI * 2); ctx.stroke();
        }

        ctx.rotate(npc.angle);
        const walkBob = npc.isWalking ? Math.sin(performance.now() * 0.012 + npc.x * 0.04) * 1.4 : 0;
        ctx.translate(0, walkBob);
        // Shoulders & uniform
        const isCbrn = (npc.role === 'cbrn_hazmat' || npc.role === 'cbrn_decon' || npc.role === 'cbrn_recon');
        const bodyCol = npc.role === 'cadet' ? '#254663' : (isCbrn ? '#a3a832' : (npc.role === 'cook' ? '#65a30d' : (npc.role === 'medic' ? '#e2e8f0' : (npc.role === 'commander' ? '#365314' : (npc.role === 'tech' ? '#475569' : (npc.role === 'logistics' ? '#6b5b3e' : '#3f5a36'))))));
        ctx.fillStyle = bodyCol; ctx.strokeStyle = '#142014'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.ellipse(0, 0, 7.5, 10.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Role props (rifle for guard, wrench/toolbox for tech, ammo crate for logistics, binoculars for commander/spotter, red cross for medic)
        if (npc.role === 'guard') {
            ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.moveTo(4, 5); ctx.lineTo(17, 5); ctx.stroke();
        } else if (npc.role === 'tech') {
            ctx.fillStyle = '#f59e0b'; ctx.fillRect(5, 4, 8, 5);
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(4, -5); ctx.lineTo(14, -5); ctx.stroke();
        } else if (npc.role === 'logistics') {
            ctx.fillStyle = '#4f5d32'; ctx.strokeStyle = '#1f2912'; ctx.lineWidth = 1;
            ctx.fillRect(6, -5, 8, 10); ctx.strokeRect(6, -5, 8, 10);
        } else if (npc.role === 'commander' || npc.role === 'spotter') {
            ctx.fillStyle = '#0f172a'; ctx.fillRect(6, -5, 5, 4); ctx.fillRect(6, 1, 5, 4);
        } else if (npc.role === 'medic') {
            ctx.fillStyle = '#dc2626'; ctx.fillRect(-2, -6, 4, 12); ctx.fillRect(-6, -2, 12, 4);
        } else if (npc.role === 'range_instructor') {
            // Red-Yellow Command Armband (băng tay đỏ-vàng dẫn bắn) + Shoulder Radio (bộ đàm) + Fluttering Red Safety Flag (cờ đỏ)!
            ctx.fillStyle = '#dc2626'; ctx.fillRect(-2, -10.5, 5.5, 3.6);
            ctx.fillStyle = '#facc15'; ctx.fillRect(-2, -7.8, 5.5, 1.3);
            // Black walkie-talkie on shoulder with tiny antenna
            ctx.fillStyle = '#0f172a'; ctx.fillRect(1, -6.5, 3.8, 5);
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(3, -6.5); ctx.lineTo(6, -9.5); ctx.stroke();
            // Extended arm + wooden pole + animated waving bright-red command flag!
            const wave = Math.sin(performance.now() * 0.008 + npc.x * 0.05) * 2.4;
            ctx.strokeStyle = '#d6b48a'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(4, 7); ctx.lineTo(19, 13); ctx.stroke();
            ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#991b1b'; ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(12, 10); ctx.lineTo(19, 13);
            ctx.quadraticCurveTo(18 + wave, 22, 11 + wave * 0.6, 23);
            ctx.lineTo(8, 17); ctx.closePath(); ctx.fill(); ctx.stroke();
        } else if (npc.role === 'at_trainee') {
            // Shoulder-fired B41 / RPG-7 tube with flared rear exhaust & bulbous warhead!
            ctx.strokeStyle = '#334155'; ctx.lineWidth = 3.2;
            ctx.beginPath(); ctx.moveTo(-10, 4); ctx.lineTo(18, 4); ctx.stroke();
            ctx.fillStyle = '#4d6b22'; ctx.beginPath(); ctx.ellipse(21, 4, 5, 2.8, 0, 0, Math.PI * 2); ctx.fill();
            if (npc._muzzleT > 0) {
                ctx.fillStyle = '#fb923c'; ctx.beginPath(); ctx.arc(-14, 4, 6.5, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(24, 4, 5, 0, Math.PI * 2); ctx.fill();
            }
        } else if (npc.role === 'at_target_setter') {
            if (npc._carryingBoard) {
                ctx.fillStyle = '#2d3b28'; ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.2;
                ctx.fillRect(6, -10, 14, 20); ctx.strokeRect(6, -10, 14, 20);
                ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(13, 0, 2.5, 0, Math.PI * 2); ctx.fill();
            }
        } else if (npc.role === 'medic_drill') {
            // White medic armband + animated bandaging / CPR red-green medical pulse!
            ctx.fillStyle = '#f8fafc'; ctx.fillRect(-2, -10, 5, 3.5);
            ctx.fillStyle = '#dc2626'; ctx.fillRect(-0.5, -9.5, 2, 2.5);
            const mp = (performance.now() * 0.0024 + npc.x * 0.02) % 1;
            ctx.strokeStyle = `rgba(74, 222, 128, ${0.65 - mp * 0.6})`; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.arc(14, 0, 4 + mp * 12, 0, Math.PI * 2); ctx.stroke();
        } else if (npc.role === 'stretcher_lead') {
            // 2-Man Stretcher-Bearer Team carrying an olive canvas stretcher with a bandaged casualty between them!
            if (npc.wpDir >= 0) {
                // Canvas stretcher carried behind lead bearer
                ctx.strokeStyle = '#78502e'; ctx.lineWidth = 2.2;
                ctx.beginPath(); ctx.moveTo(-4, -7); ctx.lineTo(-36, -7); ctx.moveTo(-4, 7); ctx.lineTo(-36, 7); ctx.stroke();
                ctx.fillStyle = '#4d613e'; ctx.fillRect(-32, -6, 24, 12);
                // Bandaged casualty on stretcher
                ctx.fillStyle = '#3f5a36'; ctx.fillRect(-27, -4, 14, 8);
                ctx.fillStyle = '#f8fafc'; ctx.fillRect(-22, -4, 5, 8);
                ctx.fillStyle = '#d6b48a'; ctx.beginPath(); ctx.arc(-11, 0, 3.2, 0, Math.PI * 2); ctx.fill();
                // Trailing 2nd stretcher-bearer soldier right behind the stretcher!
                ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#142014'; ctx.lineWidth = 1.2;
                ctx.beginPath(); ctx.ellipse(-38, 0, 6.5, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#2f4b2a'; ctx.beginPath(); ctx.arc(-38, 0, 5.2, 0, Math.PI * 2); ctx.fill();
            }
            // Red cross medic badge on lead bearer
            ctx.fillStyle = '#dc2626'; ctx.fillRect(-1.5, -4, 3, 8); ctx.fillRect(-4, -1.5, 8, 3);
        } else if (npc.role === 'cadet') {
            // Holding an open white field study notebook & pen while taking notes!
            ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 1;
            ctx.fillRect(6, -4.5, 6.5, 9); ctx.strokeRect(6, -4.5, 6.5, 9);
            ctx.strokeStyle = '#64748b'; ctx.lineWidth = 0.8;
            ctx.beginPath(); ctx.moveTo(7.5, -2); ctx.lineTo(11, -2); ctx.moveTo(7.5, 1); ctx.lineTo(11, 1); ctx.stroke();
        } else if (npc.role === 'arty_crew') {
            // Artillery gunner turning handwheel / holding glowing fire-control tablet
            const crank = Math.sin(performance.now() * 0.009 + npc.x * 0.05) * 2.5;
            ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1;
            ctx.fillRect(6, -4 + crank * 0.4, 6, 8); ctx.strokeRect(6, -4 + crank * 0.4, 6, 8);
        } else if (npc.role === 'arty_loader') {
            // Carrying a gleaming brass-tipped 155mm artillery shell / rocket tube when moving toward the breech!
            if (npc.wpDir >= 0) {
                ctx.fillStyle = '#b45309'; ctx.strokeStyle = '#292524'; ctx.lineWidth = 1;
                ctx.beginPath(); ctx.roundRect(5, -2.5, 14, 5, 2); ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.moveTo(19, -2.2); ctx.lineTo(23, 0); ctx.lineTo(19, 2.2); ctx.closePath(); ctx.fill();
            }
        } else if (npc.role === 'ammo_hauler') {
            // Carrying heavy olive wooden artillery ammo crate when hauling from Depot -> Firing Pits (wpDir > 0)
            if (npc.wpDir >= 0) {
                ctx.fillStyle = '#4d6b22'; ctx.strokeStyle = '#1a2e05'; ctx.lineWidth = 1.2;
                ctx.fillRect(6, -7, 11, 14); ctx.strokeRect(6, -7, 11, 14);
                ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1;
                ctx.beginPath(); ctx.moveTo(8, -5); ctx.lineTo(15, -5); ctx.moveTo(8, 5); ctx.lineTo(15, 5); ctx.stroke();
            }
        } else if (npc.role === 'cbrn_recon') {
            // Handheld DP-5V Geiger-Müller radiation probe sweeping side-to-side + animated green scan arc!
            const sweep = Math.sin(performance.now() * 0.006 + npc.x * 0.03) * 5;
            ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(4, 3); ctx.lineTo(18, 3 + sweep); ctx.stroke();
            ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(18, 3 + sweep, 2.8, 0, Math.PI * 2); ctx.fill();
            // Expanding Geiger pulse ring
            const gp = (performance.now() * 0.0018 + npc.x * 0.01) % 1;
            ctx.strokeStyle = `rgba(163, 230, 53, ${0.65 - gp * 0.6})`; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.arc(18, 3 + sweep, 4 + gp * 22, 0, Math.PI * 2); ctx.stroke();
        } else if (npc.role === 'cbrn_decon') {
            // Pressurized ARS-14 decontamination spray lance + animated cyan-white mist jet!
            ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.moveTo(4, 4); ctx.lineTo(17, 4); ctx.stroke();
            const sp = 0.65 + 0.35 * Math.sin(performance.now() * 0.02);
            const sg = ctx.createLinearGradient(17, 4, 58, 4);
            sg.addColorStop(0, `rgba(186, 230, 253, ${0.58 * sp})`);
            sg.addColorStop(1, 'rgba(56, 189, 248, 0)');
            ctx.fillStyle = sg;
            ctx.beginPath(); ctx.moveTo(17, 2); ctx.lineTo(58, -11); ctx.lineTo(58, 19); ctx.lineTo(17, 6); ctx.closePath(); ctx.fill();
        } else if (npc.role === 'target_setter') {
            if (npc._carryingBoard) {
                // Carrying a fresh kraft-tan & black Bia Số 4 board out to the range!
                ctx.fillStyle = '#e7e5e4'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 1;
                ctx.fillRect(6, -8, 12, 16); ctx.strokeRect(6, -8, 12, 16);
                ctx.fillStyle = '#c8a679'; ctx.fillRect(7.5, -6.5, 9, 13);
                ctx.fillStyle = '#1c1b19'; ctx.fillRect(9, -4.5, 6, 9);
            }
        } else if (npc.role === 'shooter_trainee') {
            // Braced RPK / AK Rifle with wooden stock, curved magazine & V-shaped bipod legs resting forward!
            ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2.6;
            ctx.beginPath(); ctx.moveTo(2, 3); ctx.lineTo(10, 3); ctx.stroke(); // wooden stock/handguard
            ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.moveTo(9, 3); ctx.lineTo(24, 3); ctx.stroke(); // long RPK barrel
            ctx.fillStyle = '#0f172a'; ctx.fillRect(11, 4.5, 3.5, 4.5); // curved magazine
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.5; // front bipod legs splayed on sandbags
            ctx.beginPath(); ctx.moveTo(20, 3); ctx.lineTo(25, -2.5); ctx.moveTo(20, 3); ctx.lineTo(25, 8.5); ctx.stroke();
            if (npc._muzzleT > 0) {
                ctx.fillStyle = '#fef08a';
                ctx.beginPath(); ctx.moveTo(24, 3); ctx.lineTo(35, -1); ctx.lineTo(31, 3); ctx.lineTo(35, 7); ctx.closePath(); ctx.fill();
                ctx.fillStyle = 'rgba(251, 146, 60, 0.72)';
                ctx.beginPath(); ctx.arc(27, 3, 5.5, 0, Math.PI * 2); ctx.fill();
            }
        }

        // Helmet / Pith Helmet (Mũ cối xanh quân đội cho Cán bộ dẫn bắn & Chiến sĩ tập bắn!)
        const isPith = (npc.role === 'range_instructor' || npc.role === 'shooter_trainee');
        const hatCol = npc.role === 'cadet' ? '#1e3a5f' : (isCbrn ? '#8a912a' : (isPith ? '#15803d' : (npc.role === 'commander' ? '#4d7c0f' : (npc.role === 'cook' ? '#f8fafc' : '#2f4b2a'))));
        ctx.fillStyle = hatCol; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(0, 0, isPith ? 6.8 : 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (isPith) {
            // Iconic red-gold Vietnamese army pith helmet star badge on front!
            ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(3.4, 0, 2.1, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(3.4, 0, 1.0, 0, Math.PI * 2); ctx.fill();
        } else if (npc.role === 'commander') {
            ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(2, 0, 2, 0, Math.PI * 2); ctx.fill();
        }
        if (isCbrn) {
            // Black MV-5 gas-mask snout & twin circular visor lenses!
            ctx.fillStyle = '#0f172a';
            ctx.beginPath(); ctx.roundRect(4.5, -2.5, 4.8, 5, 1.5); ctx.fill();
            ctx.fillStyle = '#38bdf8';
            ctx.beginPath(); ctx.arc(3.5, -2.2, 1.3, 0, Math.PI * 2); ctx.arc(3.5, 2.2, 1.3, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();

        // Friendly role tag & contextual chat bubble when player's unit is nearby
        ctx.save();
        ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillStyle = (npc.role === 'commander' || npc.role === 'range_instructor') ? '#fef08a' : (npc.role === 'cadet' ? '#bae6fd' : (npc.role === 'medic' ? '#fecaca' : '#a7f3d0'));
        ctx.fillText(npc.name, npc.x, npc.y - 16);
        const isCmdPav = (npc.x >= 3525 && npc.x <= 3835 && npc.y >= 2370 && npc.y <= 2530);
        if (npc.banterTimer > 0) { npc.banterTimer = Math.max(0, npc.banterTimer - 0.016); if (npc.banterTimer <= 0) npc.banterMsg = null; }
        const activeMsg = npc.banterMsg || npc.shiftBanner || ((!isCmdPav && npc === closestAmbientNpc) ? `${npc.chat} (Click tán gẫu)` : null);
        const nearPlayer = !!activeMsg;
        if (nearPlayer && activeMsg) {
            const isMorale = !!npc.shiftBanner;
            const tw = Math.max(120, activeMsg.length * 5.6 + 18);
            ctx.fillStyle = isMorale ? 'rgba(30, 20, 8, 0.93)' : 'rgba(15, 23, 42, 0.88)';
            ctx.strokeStyle = isMorale ? 'rgba(250, 204, 21, 0.88)' : 'rgba(52, 211, 153, 0.65)'; ctx.lineWidth = isMorale ? 1.5 : 1.2;
            ctx.fillRect(npc.x - tw / 2, npc.y - 46, tw, 19);
            ctx.strokeRect(npc.x - tw / 2, npc.y - 46, tw, 19);
            ctx.fillStyle = isMorale ? '#fef08a' : '#ecfdf5'; ctx.font = '600 9.5px Inter, sans-serif';
            ctx.fillText(activeMsg, npc.x, npc.y - 33);
        }
        ctx.restore();

        // Night Watch 2-Man Fireteam: at night, every Guard patrols/stands watch as a pair (1 Rifleman + 1 Flashlight Buddy!)
        if (state.nightMode && npc.role === 'guard' && !npc.noFlashlight) {
            const nowB = performance.now();
            const backA = npc.angle + Math.PI;
            const sideA = npc.angle + Math.PI / 2;
            // Stagger buddy ~18px behind & ~12px to the right of the rifleman
            const bx = npc.x + Math.cos(backA) * 16 + Math.cos(sideA) * 13;
            const by = npc.y + Math.sin(backA) * 16 + Math.sin(sideA) * 13;
            const sweepA = npc.angle + Math.sin(nowB * 0.0028 + npc.x * 0.03) * 0.34;
            const bBob = npc.isWalking ? Math.sin(nowB * 0.012 + npc.x * 0.04 + 1.5) * 1.4 : 0;

            ctx.save();
            ctx.translate(bx, by);
            // Friendly emerald ring under buddy boots
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.arc(0, 0, 11.5, 0, Math.PI * 2); ctx.stroke();
            ctx.rotate(sweepA);
            ctx.translate(0, bBob);
            // Uniform & shoulders
            ctx.fillStyle = '#365032'; ctx.strokeStyle = '#142014'; ctx.lineWidth = 1.3;
            ctx.beginPath(); ctx.ellipse(0, 0, 7, 9.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            // Tactical flashlight held in right hand
            ctx.fillStyle = '#1e293b'; ctx.fillRect(6, 3.5, 8, 3.5);
            ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(14.5, 5.2, 2.4, 0, Math.PI * 2); ctx.fill();
            // Helmet
            ctx.fillStyle = '#2e4628'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.arc(0, 0, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.restore();

            // Compact role tag for flashlight partner
            ctx.save();
            ctx.font = 'bold 8.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
            ctx.fillStyle = '#bae6fd';
            ctx.fillText('🔦 SOI ĐÈN', bx, by + 20);
            ctx.restore();
        }
    }

    // Draw Military Police (Kiểm soát Quân sự) sprinting to arrest offenders
    for (const mp of (state.tb1MpSquad || [])) {
        ctx.save();
        ctx.translate(mp.x, mp.y);
        // Flashing red-blue MP ring
        const flash = Math.floor(performance.now() / 160) % 2 === 0;
        ctx.strokeStyle = flash ? '#ef4444' : '#38bdf8'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.stroke();
        ctx.rotate(mp.angle);
        // Olive MP uniform + red armband
        ctx.fillStyle = '#365314'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.ellipse(0, 0, 8, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#dc2626'; ctx.fillRect(-3, -11, 6, 4);
        // White Military Police helmet
        ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(0, 0, 6.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
        ctx.save();
        ctx.font = 'bold 9.5px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillStyle = '#fca5a5';
        ctx.fillText(mp.phase === 'chase' ? '🚓 KSQS (BẮT GIAM!)' : '🚓 KSQS (ÁP GIẢI)', mp.x, mp.y - 18);
        ctx.restore();
    }

    // Draw flying vehicle projectiles (ATGMs, Cannon shells, 12.7mm tracers)
    for (const pr of (state.vehProjectiles || [])) {
        ctx.save();
        if (pr.trail && pr.trail.length > 1) {
            ctx.strokeStyle = pr.kind === 'atgm' ? 'rgba(251, 146, 60, 0.78)' : (pr.kind === 'cannon' ? 'rgba(253, 224, 71, 0.72)' : 'rgba(254, 240, 138, 0.85)');
            ctx.lineWidth = pr.kind === 'atgm' ? 4 : (pr.kind === 'cannon' ? 3 : 2);
            ctx.beginPath(); ctx.moveTo(pr.trail[0].x, pr.trail[0].y);
            for (let k = 1; k < pr.trail.length; k++) ctx.lineTo(pr.trail[k].x, pr.trail[k].y);
            ctx.stroke();
        }
        ctx.fillStyle = pr.kind === 'atgm' ? '#ffffff' : '#fef08a';
        ctx.beginPath(); ctx.arc(pr.x, pr.y, pr.kind === 'atgm' ? 5 : (pr.kind === 'cannon' ? 3.5 : 2), 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }
}

