// =========================================================================
// 12-ui-and-main.js — Giao diện chọn chiến dịch, Kho vũ khí, HUD, Bảng đội hình, gameLoop() & initApp()
// =========================================================================
'use strict';

// =========================================================================
// PRE-MISSION DEPLOYMENT & ARMORY UI
// =========================================================================
function syncCreditsUI() {
    const txt = `$${profile.credits.toLocaleString()}`;
    ['hud-credits', 'dossier-credits', 'dep-credits', 'armory-credits'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = txt;
    });
}

function openDeployModal(missionIdx) {
    pendingMissionIdx = missionIdx;
    const m = MISSIONS[missionIdx];
    if (m.isTutorial) { loadMission(0); return; }
    deployFogOverride = !!m.fogOfWar;
    deployNightOverride = m.weather === 'night';
    if (m.isDefense) {
        // Default balanced 15/23-slot defense roster including Tổ Tải Đạn #1 (2 slots) & extra Engineers/AT/MG!
        selectedDeployIds = ['leader', 'sniper', 'demo', 'comms', 'medic', 'scout', 'assault2', 'sniper2', 'mg', 'demo2', 'loader1', 'demo3', 'at1', 'mg2', 'medic2'];
    } else {
        selectedDeployIds = selectedDeployIds.filter(id => {
            const tpl = SQUAD_TEMPLATES.find(t => t.id === id);
            return tpl && !tpl.defenseOnly;
        });
        if (selectedDeployIds.length === 0) selectedDeployIds = ['leader', 'sniper', 'demo', 'comms', 'medic', 'scout'];
    }

    document.getElementById('dep-code').textContent = m.isDefense ? `${m.code} // PHÒNG THỦ (TỐI ĐA 23 SUẤT • CÓ TỔ TẢI ĐẠN)` : `${m.code} // TRIỂN KHAI ĐỘI HÌNH`;
    document.getElementById('dep-title').textContent = m.name;
    document.getElementById('dep-briefing').textContent = m.briefing;

    renderDeployModal();
    const modal = document.getElementById('modal-deploy');
    if (typeof syncDeployFirstAidUI === 'function') syncDeployFirstAidUI();
    modal.classList.remove('hidden'); modal.classList.add('flex');
}

const HISTORICAL_DOSSIER = {
    2: {
        title: 'Chiến dịch Neptune Spear (02/05/2011 — Abbottabad, Pakistan)',
        summary: 'Đêm 02/05/2011, lực lượng đặc nhiệm SEAL Team Six (DEVGRU) sử dụng trực thăng tàng hình MH-60 vượt qua hệ thống radar để đột kích khu phức hợp tường cao có dây thép gai tại Abbottabad, tiêu diệt mục tiêu cấp cao và thu giữ lượng lớn ổ cứng, tài liệu tình báo trước khi rút lui.'
    },
    5: {
        title: 'Cảm hứng lịch sử: Khủng hoảng Con tin & Chiến dịch Giải cứu (1979–1980)',
        summary: 'Lấy cảm hứng từ các chiến dịch đột nhập giải cứu con tin ngoại giao thời Chiến tranh Lạnh (như Chiến dịch Eagle Claw / Canadian Caper), nhấn mạnh yếu tố bí mật, vô hiệu hóa liên lạc và rút con tin đúng khung thời gian.'
    },
    6: {
        title: 'Chiến trường Kandahar, Afghanistan (2001–2014)',
        summary: 'Kandahar nằm ở miền Nam Afghanistan với địa hình bán sa mạc, làng tường đất và các tiền đồn hẻo lánh. Trong hơn một thập kỷ, các lực lượng đặc nhiệm phải tác chiến trong điều kiện thiếu tình báo trực tiếp, dựa nhiều vào UAV trinh sát và yểm trợ hỏa lực tầm xa.'
    },
    13: {
        title: 'Cảm hứng lịch sử: Chiến dịch CSAR — Giải cứu Phi công (Bosnia 1995 & Hiện đại)',
        summary: 'Lấy cảm hứng từ các nhiệm vụ Tìm kiếm Cứu nạn Chiến đấu (Combat Search and Rescue — CSAR), tiêu biểu như cuộc giải cứu phi công F-16 Scott O\'Grady sau khi bị bắn rơi năm 1995: đội cứu hộ phải xâm nhập sâu sau phòng tuyến địch để đưa phi công về trực thăng an toàn.'
    },
    19: {
        title: 'Căn cứ Không quân Al-Asad (Tỉnh Anbar, Iraq — 2003–2020)',
        summary: 'Al-Asad là một trong những căn cứ quân sự lớn nhất của liên quân tại miền Tây Iraq giữa sa mạc Anbar. Căn cứ này nhiều lần đối mặt với các mối đe dọa phi đối xứng như xe/lính đánh bom cảm tử, súng chống tăng RPG, tập kích hỏa lực và nguy cơ mất an ninh nội bộ.'
    },
    22: {
        title: 'Trận Sân bay Antonov / Hostomel (24–25/02/2022 — Ngoại ô Kyiv, Ukraine)',
        summary: 'Ngày 24/02/2022, ngay giờ đầu xung đột Nga–Ukraine, lực lượng đổ bộ đường không Nga (VDV) xuất phát bằng trực thăng từ hướng Belarus tiến đánh Sân bay Quốc tế Antonov (đường băng dài 3.500m) nhằm thiết lập cầu hàng không đưa quân chủ lực áp sát thủ đô Kyiv.'
    },
    23: {
        title: 'Trận Sân bay Antonov / Hostomel — Góc nhìn Phòng thủ (24–25/02/2022)',
        summary: 'Đối mặt với cuộc đổ bộ bất ngờ của VDV Nga, lực lượng Vệ binh Quốc gia và quân đội Ukraine tại Hostomel đã tổ chức phòng thủ quyết liệt quanh Nhà chứa An-225 Mriya, Đài không lưu ATC và đường băng, sau đó phối hợp pháo binh & Lữ đoàn phản công làm hư hại đường băng khiến kế hoạch lập cầu hàng không thất bại.'
    },
    25: {
        title: 'Trận tập kích Căn cứ Không quân U-Tapao (10/01/1972 — Rayong, Thái Lan)',
        summary: 'U-Tapao là căn cứ không quân chiến lược trọng yếu tại Thái Lan nơi Không quân Mỹ bố trí hàng chục pháo đài bay ném bom B-52 xuất kích đánh phá Việt Nam và Đông Dương. Đêm 10/01/1972, lực lượng đặc công đã bí mật vượt hàng rào bảo vệ nhiều lớp, đèn pha và các trạm gác dày đặc để xâm nhập tận sân đỗ, đặt mìn hẹn giờ đánh trúng các máy bay B-52 ngay trong lòng căn cứ.'
    },
    32: {
        title: 'Sự kiện Sân bay Slatina, Pristina (12/06/1999 — Kosovo)',
        summary: 'Sáng sớm 12/06/1999, sau gần 3 tháng không kích, lực lượng đổ bộ đường không Nga (VDV) hành quân thần tốc xuyên đêm từ Bosnia chiếm giữ trước Sân bay Quốc tế Slatina cùng hệ thống hầm chứa máy bay khoét sâu trong lòng núi Goleš. Khi đoàn xe bọc thép tiên phong của Quân đội Hoàng gia Anh (KFOR) tiến tới cổng sân bay trong sương mù buổi sớm, họ chạm trán chốt chặn BTR-80 và chiến tuyến bao cát của lính VDV mũ nồi xanh trong một trong những màn đối đầu căng thẳng nhất hậu Chiến tranh Lạnh.'
    }
,
    37: {
        title: 'Chiến dịch Ivory Coast — Tập kích Trại Sơn Tây (21/11/1970 — Việt Nam)',
        summary: 'Đêm 21/11/1970, lực lượng đặc nhiệm Mỹ (Mũ nồi xanh) tiến hành cuộc đột kích đường không táo bạo vào Trại giam Sơn Tây (cách Hà Nội 37km về phía Tây) nhằm giải cứu tù binh phi công Mỹ. Trực thăng HH-3E "Banana One" đã cố tình hạ cánh va chạm ngay giữa sân trại để tạo yếu tố bất ngờ, trong khi một cánh quân khác đụng độ dữ dội tại khu doanh trại "Trường Kỹ Thuật" phía Nam sông Con. Thực tế lịch sử các tù binh đã được chuyển đi trước đó do nước sông dâng cao; trong màn chơi này, bro sẽ trải nghiệm kịch bản chiến thuật giải cứu đầy đủ cả 3 phi công và rút bằng trực thăng HH-53.'
    }
};

function renderDeployModal() {
    const m = MISSIONS[pendingMissionIdx];
    pruneExpiredJailSentences();
    selectedDeployIds = selectedDeployIds.filter(id => !getUnitJailInfo(id));
    if (selectedDeployIds.length === 0) {
        const fb = SQUAD_TEMPLATES.find(t => (m.isDefense ? true : !t.defenseOnly) && !getUnitJailInfo(t.id));
        if (fb) selectedDeployIds = [fb.id];
    }
    const histBox = document.getElementById('dep-history-box');
    if (histBox) {
        const h = HISTORICAL_DOSSIER[m.id];
        if (h) {
            histBox.className = 'rounded-xl p-3 text-[11px] leading-relaxed border bg-amber-950/30 border-amber-500/40 text-amber-100/90 space-y-1';
            histBox.innerHTML = `
                <div class="flex flex-wrap items-center gap-2">
                    <span class="text-[10px] font-mono-tech font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-400/40">📜 SỰ KIỆN LỊCH SỬ CÓ THẬT</span>
                    <span class="font-bold text-amber-200">${h.title}</span>
                </div>
                <p class="text-gray-300">${h.summary}</p>
            `;
        } else {
            histBox.className = 'rounded-xl px-3 py-2 text-[11px] leading-snug border bg-black/40 border-white/10 text-gray-300 flex flex-wrap items-center gap-2';
            histBox.innerHTML = `
                <span class="text-[10px] font-mono-tech font-bold px-2 py-0.5 rounded bg-white/10 text-gray-300 border border-white/15">🎬 KỊCH BẢN HƯ CẤU</span>
                <span>Bản đồ &amp; tình huống giả định được thiết kế riêng cho game nhằm rèn luyện tư duy chiến thuật, không dựa trên sự kiện có thật.</span>
            `;
        }
    }
    const intelBox = document.getElementById('dep-intel-box');
    if (intelBox) {
        const weatherMap = { none: '☀️ Ban ngày', night: '🌙 Ban đêm', rain: '🌧️ Mưa rừng', snow: '❄️ Bão tuyết', sand: '🏜️ Bão cát' };
        const wLbl = weatherMap[m.weather || 'none'] || '☀️ Ban ngày';
        const weakCnt = (m.walls || []).filter(w => w.type === 'weak_wall').length;
        const sbCnt = (m.walls || []).filter(w => w.type === 'sandbag').length;
        const vpCnt = (m.vantagePoints || []).length;
        const covCnt = (m.coverZones || []).length;
        const tunPairs = Math.floor(((m.tunnels || []).length) / 2);
        const camCnt = (m.cameras || []).length;
        const lasCnt = (m.lasers || []).length;
        const brkCnt = (m.breakers || []).length;
        const brlCnt = (m.barrels || []).length;
        const hasWater = !!(m.riverPoints || m.islandZone || m.harborWater || m.trenchWater);

        const terrainTags = [];
        terrainTags.push(`<span class="px-1.5 py-0.5 rounded bg-white/10 text-gray-200">${wLbl}</span>`);
        if (m.fogOfWar) terrainTags.push(`<span class="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-200 border border-cyan-400/40">🌫️ Mù thông tin</span>`);
        if (hasWater) terrainTags.push(`<span class="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-200">🌊 Có sông/biển</span>`);
        if (vpCnt > 0) terrainTags.push(`<span class="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-200">⛰️ ${vpCnt} Điểm cao</span>`);
        if (covCnt > 0) terrainTags.push(`<span class="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-200">🌿 ${covCnt} Chỗ ẩn nấp</span>`);
        if (sbCnt > 0) terrainTags.push(`<span class="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-200">🧱 ${sbCnt} Bao cát</span>`);
        if (tunPairs > 0) terrainTags.push(`<span class="px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-200">🚇 ${tunPairs} Hầm ngầm</span>`);
        if (weakCnt > 0) terrainTags.push(`<span class="px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-200">🧨 ${weakCnt} Tường yếu C4</span>`);
        if (camCnt > 0) terrainTags.push(`<span class="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-200">📹 ${camCnt} Camera</span>`);
        if (lasCnt > 0 || brkCnt > 0) terrainTags.push(`<span class="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-200">⚡ ${lasCnt} Laser / ${brkCnt} Cầu dao</span>`);
        if (brlCnt > 0) terrainTags.push(`<span class="px-1.5 py-0.5 rounded bg-red-500/15 text-red-200">🛢️ ${brlCnt} Thùng nổ</span>`);
        if (m.alliedApcSpawn) terrainTags.push(`<span class="px-1.5 py-0.5 rounded bg-lime-500/20 text-lime-200 border border-lime-400/40">🚙 Có Xe Bọc Thép đồng minh</span>`);

        // Count enemy roles & weapons
        const counts = { rifle: 0, heavy: 0, sniper: 0, officer: 0, at: 0, apc: 0, bomber: 0, mole: 0, robodog: 0, boss: 0, nvg: 0 };
        for (const e of (m.enemies || [])) {
            const r = e.isBoss ? 'boss' : (e.role || 'rifle');
            counts[r] = (counts[r] || 0) + 1;
            if (e.nvg) counts.nvg++;
        }
        const enemyTags = [];
        if (m.defenseType === 'survive') enemyTags.push(`<span class="px-1.5 py-0.5 rounded bg-rose-500/25 text-rose-200 border border-rose-400/40 font-bold">♾️ Địch tràn vô hạn</span>`);
        else if (m.defenseType === 'waves') enemyTags.push(`<span class="px-1.5 py-0.5 rounded bg-rose-500/25 text-rose-200 border border-rose-400/40 font-bold">🌊 ${m.totalWaves || 5} Đợt đổ bộ tứ phía</span>`);
        else enemyTags.push(`<span class="px-1.5 py-0.5 rounded bg-red-500/20 text-red-200 font-bold">Tổng: ${(m.enemies || []).length} địch</span>`);

        if (counts.rifle > 0) enemyTags.push(`<span class="px-1.5 py-0.5 rounded bg-white/10 text-gray-200">🔫 ${counts.rifle} Bộ binh</span>`);
        if (counts.heavy > 0) enemyTags.push(`<span class="px-1.5 py-0.5 rounded bg-slate-500/30 text-slate-100">🛡️ ${counts.heavy} Giáp nặng (khiên)</span>`);
        if (counts.sniper > 0) enemyTags.push(`<span class="px-1.5 py-0.5 rounded bg-purple-500/25 text-purple-200">🎯 ${counts.sniper} Xạ thủ tầm xa</span>`);
        if (counts.officer > 0) enemyTags.push(`<span class="px-1.5 py-0.5 rounded bg-amber-500/25 text-amber-200">📡 ${counts.officer} Sĩ quan gọi quân</span>`);
        if (counts.at > 0 || m.hasBreachAt) enemyTags.push(`<span class="px-1.5 py-0.5 rounded bg-orange-500/25 text-orange-200">🚀 ${counts.at > 0 ? counts.at + ' ' : ''}Chống tăng RPG</span>`);
        if (counts.apc > 0) enemyTags.push(`<span class="px-1.5 py-0.5 rounded bg-red-600/30 text-red-100">🚙 ${counts.apc} Xe Bọc Thép địch</span>`);
        if (counts.bomber > 0 || m.hasBombers) enemyTags.push(`<span class="px-1.5 py-0.5 rounded bg-red-600/35 text-red-100 border border-red-400/50">💣 Ôm bom cảm tử</span>`);
        if (counts.mole > 0) enemyTags.push(`<span class="px-1.5 py-0.5 rounded bg-blue-600/30 text-blue-100 border border-blue-400/50">👮 ${counts.mole} Cảnh sát nội gián</span>`);
        if (counts.boss > 0) enemyTags.push(`<span class="px-1.5 py-0.5 rounded bg-yellow-500/25 text-yellow-200 border border-yellow-400/40">★ ${counts.boss} Trùm chỉ huy</span>`);
        if (counts.robodog > 0) enemyTags.push(`<span class="px-1.5 py-0.5 rounded bg-cyan-500/25 text-cyan-200 border border-cyan-400/40">🤖 ${counts.robodog} Chó Robot (dùng EMP)</span>`);
        if (counts.nvg > 0) enemyTags.push(`<span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-200">👁️ ${counts.nvg} Kính nhìn đêm</span>`);

        // Smart squad recommendation tips
        const tips = [];
        if (weakCnt > 0 || (m.c4Targets || []).length > 0) tips.push('<b class="text-orange-300">[3] Công binh</b> (phá C4/tường yếu)');
        if (camCnt > 0 || lasCnt > 0 || counts.officer > 0) tips.push('<b class="text-cyan-300">[4] Liên lạc</b> (EMP tắt Cam/Laser/Sĩ quan)');
        if (counts.heavy > 0 || counts.sniper > 0 || vpCnt >= 2 || m.hasBombers) tips.push('<b class="text-sky-300">[2] Bắn tỉa</b> (xuyên giáp/diệt xa)');
        if ((m.hostages || []).length > 0 || m.isDefense) tips.push('<b class="text-pink-300">[5] Quân Y</b> (cứu con tin/hồi máu)');
        if (m.isDefense) tips.push('<b class="text-rose-300">[8] Đại liên</b> (chặn biển người)');

        intelBox.innerHTML = `
            <div class="bg-black/40 p-2.5 rounded-xl border border-white/10 space-y-1.5">
                <div class="font-bold text-emerald-300 flex items-center justify-between gap-1">
                    <span>🗺️ ĐỊA HÌNH &amp; CHIẾN TRƯỜNG</span>
                    <span class="text-[10px] font-mono-tech text-gray-400">${m.worldW || 1400}×${m.worldH || 900}</span>
                </div>
                <div class="text-[10.5px] text-gray-300">${m.terrainLabel || ''}</div>
                <div class="flex flex-wrap gap-1 pt-0.5">${terrainTags.join('')}</div>
            </div>
            <div class="bg-black/40 p-2.5 rounded-xl border border-white/10 space-y-1.5">
                <div class="font-bold text-rose-300">🪖 LỰC LƯỢNG &amp; VŨ KHÍ ĐỊCH</div>
                <div class="flex flex-wrap gap-1">${enemyTags.join('')}</div>
                ${tips.length > 0 ? `<div class="text-[10.5px] text-gray-300 pt-1 border-t border-white/10">💡 <span class="text-amber-300 font-bold">Gợi ý:</span> ${tips.join(' • ')}</div>` : ''}
            </div>
        `;
    }
    const survBox = document.getElementById('dep-survive-box');
    if (survBox) {
        if (m.defenseType === 'survive') {
            survBox.classList.remove('hidden');
            survBox.querySelectorAll('.dep-surv-btn').forEach(btn => {
                const mins = parseInt(btn.getAttribute('data-surv-min'), 10);
                btn.classList.toggle('active-amber', mins === defenseSurviveMins);
            });
        } else {
            survBox.classList.add('hidden');
        }
    }
    // Render Weapon & Attachments Loadout selector
    if (!profile.loadout) profile.loadout = { weapon: 'default', suppressor: true, acog: false, extMag: false };
    const wBtns = document.getElementById('dep-weapon-btns');
    const wDesc = document.getElementById('dep-weapon-desc');
    if (wBtns) {
        wBtns.innerHTML = '';
        Object.values(WEAPON_CATALOG).forEach(w => {
            const active = profile.loadout.weapon === w.key;
            const b = document.createElement('button');
            b.type = 'button';
            b.className = `hud-btn px-2.5 py-1 rounded-lg text-[10.5px] font-bold ${active ? 'active-amber' : 'text-gray-300'}`;
            b.textContent = w.short;
            b.addEventListener('click', () => {
                sfx.click();
                profile.loadout.weapon = w.key;
                profile.loadout.perUnit = {};
                saveProfile();
                renderDeployModal();
            });
            wBtns.appendChild(b);
        });
        const curW = WEAPON_CATALOG[profile.loadout.weapon] || WEAPON_CATALOG.default;
        if (wDesc) wDesc.textContent = `▶ ${curW.name}: ${curW.desc}`;
        const sBtn = document.getElementById('att-suppressor');
        const aBtn = document.getElementById('att-acog');
        const mBtn = document.getElementById('att-extmag');
        if (sBtn) sBtn.classList.toggle('active-emerald', !!profile.loadout.suppressor);
        if (aBtn) aBtn.classList.toggle('active-cyan', !!profile.loadout.acog);
        if (mBtn) mBtn.classList.toggle('active-amber', !!profile.loadout.extMag);
        const curLaw = (typeof profile.loadout.lawPerUnit === 'number') ? profile.loadout.lawPerUnit : 1;
        document.querySelectorAll('.dep-law-btn').forEach(lb => {
            const v = parseInt(lb.dataset.lawCnt, 10);
            lb.classList.toggle('active-red', v === curLaw);
            if (!lb._wired) {
                lb._wired = true;
                lb.addEventListener('click', () => {
                    sfx.click();
                    profile.loadout.lawPerUnit = v;
                    saveProfile();
                    renderDeployModal();
                });
            }
        });
        const lawNoteEl = document.getElementById('dep-law-note');
        if (lawNoteEl) {
            lawNoteEl.textContent = curLaw === 0 ? '(Siêu nhẹ +4% tốc độ)' : (curLaw === 1 ? '(Tiêu chuẩn)' : `(Nặng -${(curLaw - 1) * 3}% tốc độ • AT/Tải đạn +1)`);
        }
        const tanStockEl = document.getElementById('dep-tandem-stock');
        if (tanStockEl) tanStockEl.textContent = `x${profile.supports.tandem || 0}`;
        const buyTanBtn = document.getElementById('btn-dep-buy-tandem');
        if (buyTanBtn) {
            const canBuy = (profile.supports.tandem || 0) < 6 && profile.credits >= 220;
            buyTanBtn.disabled = !canBuy;
            if (!buyTanBtn._wired) {
                buyTanBtn._wired = true;
                buyTanBtn.addEventListener('click', () => {
                    if ((profile.supports.tandem || 0) >= 6) { showToast('⚠ Đã đầy 6 quả đạn 2 tầng Tandem!', 'amber'); return; }
                    if (profile.credits < 220) { showToast(`⚠ Cần $220 (hiện có $${profile.credits})!`, 'red'); return; }
                    profile.credits -= 220;
                    profile.supports.tandem = (profile.supports.tandem || 0) + 1;
                    saveProfile(); sfx.click();
                    renderDeployModal();
                    updateHUD();
                });
            }
        }
    }

    const maxSlots = m.isDefense ? 23 : 6;
    const getUsedSlots = () => selectedDeployIds.reduce((sum, id) => {
        const t = SQUAD_TEMPLATES.find(x => x.id === id);
        return sum + ((t && t.slotCost) ? t.slotCost : 1);
    }, 0);
    const grid = document.getElementById('dep-squad-grid');
    grid.innerHTML = '';
    if (!profile.loadout.perUnit) profile.loadout.perUnit = {};
    const hasAnyJailed = Object.keys((profile && profile.jailedUnits) || {}).some(id => !!getUnitJailInfo(id));
    SQUAD_TEMPLATES.filter(tpl => tpl.recruitOnly ? hasAnyJailed : (m.isDefense ? true : !tpl.defenseOnly)).forEach(tpl => {
        const jailInfo = getUnitJailInfo(tpl.id);
        const isJailed = !!jailInfo;
        const jailTimeTxt = jailInfo ? formatJailRemaining(jailInfo.releaseAt) : '';
        const active = !isJailed && selectedDeployIds.includes(tpl.id);
        const cost = tpl.slotCost || 1;
        const noPistolRole = ['sniper', 'sniper2', 'mg', 'at', 'at2'].includes(tpl.id);
        const rawUnitWKey = profile.loadout.perUnit[tpl.id] || profile.loadout.weapon || 'default';
        const unitWKey = (noPistolRole && WEAPON_CATALOG[rawUnitWKey] && WEAPON_CATALOG[rawUnitWKey].isPistol) ? 'default' : rawUnitWKey;
        const wOpts = Object.values(WEAPON_CATALOG).filter(w => !(noPistolRole && w.isPistol)).map(w => `<option value="${w.key}" ${w.key === unitWKey ? 'selected' : ''}>🔫 ${w.short}</option>`).join('');
        const card = document.createElement('div');
        card.className = `rounded-xl p-2.5 text-left border transition flex flex-col gap-1.5 cursor-pointer ${active ? 'bg-emerald-950/60 border-amber-400 shadow-lg' : 'bg-black/40 border-white/10 opacity-55 hover:opacity-80'}`;
        card.innerHTML = `
            <div class="flex items-center justify-between w-full">
                <span class="text-[10px] font-mono-tech font-bold" style="color:${tpl.color}">[${tpl.key}]</span>
                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded ${active ? 'bg-amber-400 text-black' : 'bg-white/10 text-gray-400'}">${active ? (cost > 1 ? `THAM CHIẾN (${cost} SUẤT)` : 'THAM CHIẾN') : (cost > 1 ? `TỐN ${cost} SUẤT` : 'NGHỈ')}</span>
            </div>
            <div class="flex items-center gap-2">
                <div class="w-9 h-9 rounded-lg overflow-hidden border border-white/15 shrink-0">${(UNIT_SVGS[tpl.id] || UNIT_SVGS[tpl.svgFallback || 'leader'])}</div>
                <div class="min-w-0">
                    <div class="text-xs font-black text-white truncate">${tpl.name}</div>
                    <div class="text-[10px] text-emerald-300 truncate">${tpl.skillName}</div>
                </div>
            </div>
            <select class="unit-weapon-sel w-full mt-0.5 bg-black/70 border border-amber-500/35 rounded-lg px-1.5 py-1 text-[10px] font-mono-tech text-amber-200 focus:outline-none focus:border-amber-400" title="Chọn súng riêng cho ${tpl.name}">${wOpts}</select>
        `;
        const selEl = card.querySelector('.unit-weapon-sel');
        selEl.addEventListener('click', (ev) => ev.stopPropagation());
        selEl.addEventListener('change', (ev) => {
            ev.stopPropagation();
            sfx.click();
            if (!profile.loadout.perUnit) profile.loadout.perUnit = {};
            profile.loadout.perUnit[tpl.id] = selEl.value;
            saveProfile();
        });
        if (isJailed) {
            card.className = 'rounded-xl p-2.5 text-left border transition flex flex-col gap-1.5 cursor-not-allowed bg-red-950/55 border-red-500/75 opacity-80';
            const badgeSpan = card.querySelector('span:last-child');
            if (badgeSpan) { badgeSpan.textContent = `🔒 TÙ (${jailInfo.missions} trận / ${jailTimeTxt})`; badgeSpan.className = 'text-[9px] font-bold px-1.5 py-0.5 rounded bg-red-600 text-white'; }
        }
        card.addEventListener('click', () => {
            sfx.click();
            if (isJailed) {
                showToast(`🔒 ${tpl.name} đang thụ án TÙ ÁN BINH! Cách ra tù: Thắng ${jailInfo.missions} nhiệm vụ bất kỳ (thiếu ${tpl.name}) HOẶC đợi ${jailTimeTxt} nữa!`, 'red');
                return;
            }
            if (active) {
                if (selectedDeployIds.length <= 1) { showToast('Cần ít nhất 1 đặc nhiệm tham chiến!', 'red'); return; }
                selectedDeployIds = selectedDeployIds.filter(id => id !== tpl.id);
            } else {
                if (getUsedSlots() + cost > maxSlots) {
                    showToast(`⚠️ Đã chạm mức tối đa ${maxSlots} suất thành viên (Tổ Tải Đạn tốn 2 suất)!`, 'red');
                    return;
                }
                selectedDeployIds.push(tpl.id);
                const order = SQUAD_TEMPLATES.map(x => x.id);
                selectedDeployIds.sort((a, b) => order.indexOf(a) - order.indexOf(b));
            }
            renderDeployModal();
        });
        grid.appendChild(card);
    });

    const cnt = selectedDeployIds.length;
    const fogBtn = document.getElementById('btn-toggle-fog-opt');
    const nightBtn = document.getElementById('btn-toggle-night-opt');
    if (nightBtn) {
        if (m.weather === 'night') {
            nightBtn.textContent = 'BẮT BUỘC';
            nightBtn.disabled = true;
            nightBtn.className = 'hud-btn active-emerald px-2.5 py-1 rounded-lg text-[11px] font-bold opacity-85 cursor-not-allowed';
        } else {
            nightBtn.disabled = false;
            nightBtn.textContent = deployNightOverride ? 'BẬT (+15%)' : 'TẮT';
            nightBtn.className = `hud-btn px-2.5 py-1 rounded-lg text-[11px] font-bold ${deployNightOverride ? 'active-emerald' : 'text-gray-300'}`;
        }
    }
    if (m.fogOfWar) {
        fogBtn.textContent = 'BẮT BUỘC';
        fogBtn.disabled = true;
        fogBtn.className = 'hud-btn active-cyan px-2.5 py-1 rounded-lg text-[11px] font-bold';
        document.getElementById('dep-fog-desc').innerHTML = 'Bản đồ <b>Mù Thông Tin</b> mặc định — Không có tình báo trước, hãy dùng <b>🛸 UAV Trinh Sát</b>!';
    } else {
        fogBtn.disabled = false;
        fogBtn.textContent = deployFogOverride ? 'BẬT (+25%)' : 'TẮT';
        fogBtn.className = `hud-btn px-2.5 py-1 rounded-lg text-[11px] font-bold ${deployFogOverride ? 'active-cyan' : 'text-gray-300'}`;
        document.getElementById('dep-fog-desc').innerHTML = 'Bật chế độ không có tình báo trước để nhận thêm <b>+25% tiền thưởng</b>. Dùng UAV để quét địch!';
    }

    const usedSlots = getUsedSlots();
    const sizeMult = SQUAD_SIZE_MULT[cnt] || 1.0;
    const diffMult = DIFFICULTIES[currentDifficulty].rewardMult;
    const fogBonus = (!m.fogOfWar && deployFogOverride) ? 1.25 : 1.0;
    const total = calculateMissionReward(m, cnt, currentDifficulty, deployFogOverride, 1.0);

    document.getElementById('dep-squad-count').textContent = m.isDefense ? `${usedSlots}/${maxSlots} suất (${cnt} đơn vị)` : `${cnt}/6`;
    document.getElementById('dep-base-reward').textContent = `$${m.baseReward}`;
    document.getElementById('dep-size-lbl').textContent = cnt === 1 ? 'SOLO 1 người!' : (m.isDefense ? `${usedSlots}/${maxSlots} suất` : `${cnt} người`);
    document.getElementById('dep-size-mult').textContent = `×${sizeMult.toFixed(2)}`;
    document.getElementById('dep-extra-mult').textContent = `×${(diffMult * fogBonus).toFixed(2)}`;
    document.getElementById('dep-total-reward').textContent = `$${total.toLocaleString()}`;
    syncCreditsUI();
}

function openArmoryModal() {
    renderArmoryModal();
    const modal = document.getElementById('modal-armory');
    modal.classList.remove('hidden'); modal.classList.add('flex');
}

function renderArmoryModal() {
    syncCreditsUI();
    const supGrid = document.getElementById('armory-support-grid');
    supGrid.innerHTML = '';
    SUPPORT_CATALOG.forEach(item => {
        const stock = profile.supports[item.id] || 0;
        const full = stock >= item.maxStock;
        const canBuy = !full && profile.credits >= item.cost;
        const el = document.createElement('div');
        el.className = 'bg-black/50 border border-emerald-800/50 rounded-xl p-3 flex flex-col justify-between gap-2.5';
        el.innerHTML = `
            <div>
                <div class="flex items-center justify-between gap-2">
                    <span class="text-sm font-black ${item.color}">${item.icon} ${item.name}</span>
                    <span class="font-mono-tech text-xs font-bold px-2 py-0.5 rounded bg-white/10 text-white">Kho: ${stock}/${item.maxStock}</span>
                </div>
                <p class="text-[11px] text-gray-300 mt-1.5 leading-snug">${item.desc}</p>
            </div>
            <button type="button" ${canBuy ? '' : 'disabled'} class="hud-btn w-full py-2 rounded-lg text-xs font-extrabold ${canBuy ? 'active-amber' : 'text-gray-400'}">
                ${full ? 'ĐÃ ĐẦY KHO' : `MUA THÊM 1 LƯỢT ($${item.cost})`}
            </button>
        `;
        el.querySelector('button').addEventListener('click', () => {
            if (profile.credits < item.cost || stock >= item.maxStock) return;
            profile.credits -= item.cost;
            profile.supports[item.id] = stock + 1;
            saveProfile(); sfx.buy();
            renderArmoryModal(); updateHUD();
        });
        supGrid.appendChild(el);
    });

    const upGrid = document.getElementById('armory-upgrade-grid');
    upGrid.innerHTML = '';
    UPGRADE_CATALOG.forEach(item => {
        const lv = profile.upgrades[item.id] || 0;
        const maxed = lv >= item.maxLv;
        const cost = maxed ? 0 : item.costs[lv];
        const canBuy = !maxed && profile.credits >= cost;
        const pips = Array.from({ length: item.maxLv }, (_, i) => `<span class="h-1.5 flex-1 rounded-full ${i < lv ? 'bg-amber-400' : 'bg-white/15'}"></span>`).join('');
        const el = document.createElement('div');
        el.className = 'bg-black/50 border border-emerald-800/50 rounded-xl p-3 flex flex-col justify-between gap-2.5';
        el.innerHTML = `
            <div>
                <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-black text-white">${item.icon} ${item.name}</span>
                    <span class="font-mono-tech text-[10px] text-amber-300">Cấp ${lv}/${item.maxLv}</span>
                </div>
                <div class="flex gap-1 my-1.5">${pips}</div>
                <p class="text-[11px] text-gray-300 leading-snug">${item.desc}</p>
            </div>
            <button type="button" ${canBuy ? '' : 'disabled'} class="hud-btn w-full py-1.5 rounded-lg text-[11px] font-extrabold ${canBuy ? 'active-emerald' : 'text-gray-400'}">
                ${maxed ? '★ TỐI ĐA' : `NÂNG CẤP ($${cost})`}
            </button>
        `;
        el.querySelector('button').addEventListener('click', () => {
            if (maxed || profile.credits < cost) return;
            profile.credits -= cost;
            profile.upgrades[item.id] = lv + 1;
            saveProfile(); sfx.buy();
            renderArmoryModal();
        });
        upGrid.appendChild(el);
    });
}

// --- HUD HELPERS ---
function getSelectedUnit() { return state ? (state.squad.find(u => u.id === state.selectedId) || state.squad[0]) : null; }
function getSelectedUnits() {
    if (!state) return [];
    const ids = (state.selectedIds && state.selectedIds.length > 0) ? state.selectedIds : (state.selectedId ? [state.selectedId] : []);
    const alive = state.squad.filter(u => u.alive && ids.includes(u.id));
    if (alive.length > 0) return alive;
    const u = getSelectedUnit();
    return (u && u.alive) ? [u] : [];
}
function toggleUnitInSelection(id) {
    if (!state) return;
    const u = state.squad.find(s => s.id === id && s.alive);
    if (!u) return;
    if (!state.selectedIds || state.selectedIds.length === 0) state.selectedIds = state.selectedId ? [state.selectedId] : [];
    const idx = state.selectedIds.indexOf(id);
    if (idx >= 0 && state.selectedIds.length > 1) state.selectedIds.splice(idx, 1);
    else if (idx < 0) state.selectedIds.push(id);
    state.selectedId = state.selectedIds[0];
    sfx.click(); updateHUD();
}
function selectAllUnits() {
    if (!state) return;
    const alive = state.squad.filter(u => u.alive);
    if (alive.length === 0) return;
    state.selectedIds = alive.map(u => u.id);
    state.selectedId = alive[0].id;
    state.targetingSkill = false; state.targetingGrenade = false; state.targetingLaw = false; state.targetingTandem = false; state.targetingMine = false; state.targetingEmpGrenade = false; state.targetingUgl = false; state.targetingFreeFire = false; state.targetingSupport = null;
    sfx.click();
    showToast(`👥 Đã chọn toàn đội (${alive.length} đặc nhiệm) — Click bản đồ để di chuyển cùng hướng!`, 'emerald');
    updateHUD();
}
function selectUnit(id) {
    if (!state) return;
    const wasSelected = state.selectedId === id && (!state.selectedIds || state.selectedIds.length <= 1);
    state.selectedId = id;
    state.selectedIds = [id];
    state.targetingSkill = false; state.targetingGrenade = false; state.targetingLaw = false; state.targetingTandem = false; state.targetingMine = false; state.targetingEmpGrenade = false; state.targetingUgl = false; state.targetingFreeFire = false; state.targetingSupport = null;
    const u = state.squad.find(s => s.id === id);
    if (u) {
        state.unitPing = { id: u.id, startedAt: performance.now(), duration: 1550 };
        const halfW = (window.innerWidth / (2 * camera.zoom)) * 0.84;
        const halfH = (window.innerHeight / (2 * camera.zoom)) * 0.80;
        const offScreen = Math.abs(u.x - camera.x) > halfW || Math.abs(u.y - camera.y) > halfH;
        if (wasSelected || offScreen) {
            camera.x = u.x; camera.y = u.y;
            clampCamera();
        }
    }
    sfx.click(); updateHUD();
}
function selectUnitByKey(k) {
    if (k === '1' && state && state.mission && state.mission.isSpotlightTutorial) {
        state._spSelectedClicked = true;
        setTimeout(updateSpotlightUI, 10);
    } const u = state.squad.find(s => s.key === k); if (u) selectUnit(u.id); }
function togglePause() { if (!state || state.gameOver) return; state.paused = !state.paused; sfx.click(); updateHUD(); }
function setSelectedStance(st) {
    const units = getSelectedUnits();
    if (units.length === 0) return;
    units.forEach(u => { u.stance = st; });
    sfx.click(); updateHUD();
}
function clearSelectedPath() {
    for (const u of getSelectedUnits()) { if (u) u.freeFireTarget = null; } const u = getSelectedUnit(); if (!u) return; u.waypoints = []; u.pendingDemoTask = null; sfx.click(); updateHUD(); }

function setDifficulty(diffKey, silent = false) {
    const d = DIFFICULTIES[diffKey];
    if (!d) return;
    currentDifficulty = diffKey;
    if (!silent) sfx.click();
    ['normal', 'hard', 'nightmare'].forEach(k => {
        const btn = document.getElementById(`diff-${k}`);
        if (!btn) return;
        btn.classList.remove('active-emerald', 'active-amber', 'active-red');
        if (k === diffKey) btn.classList.add(k === 'normal' ? 'active-emerald' : (k === 'hard' ? 'active-amber' : 'active-red'));
    });
    const hintEl = document.getElementById('dossier-diff-hint');
    if (hintEl) hintEl.textContent = d.hint;

    const card = document.getElementById('dossier-diff-card');
    const badge = document.getElementById('diff-card-badge');
    const title = document.getElementById('diff-card-title');
    const pills = document.getElementById('diff-card-pills');
    if (card && badge && title && pills) {
        const theme = diffKey === 'normal'
            ? { bg: 'bg-emerald-950/35 border-emerald-500/40', txt: 'text-emerald-200', desc: 'Tân Binh — Dễ thở để làm quen bản đồ & thử chiến thuật' }
            : (diffKey === 'hard'
                ? { bg: 'bg-amber-950/30 border-amber-500/40', txt: 'text-amber-200', desc: 'Đặc Nhiệm — Chuẩn chiến thuật thực tế, địch cảnh giác cao' }
                : { bg: 'bg-rose-950/40 border-rose-500/50', txt: 'text-rose-200', desc: 'Ác Mộng — Hỏa lực địch cực rát, lộ là báo động & tiếp viện ngay!' });
        card.className = `rounded-xl px-3.5 py-2.5 border ${theme.bg} space-y-2 text-[10.5px] transition-colors`;
        badge.className = `px-2 py-0.5 rounded-md font-mono-tech font-black text-[10px] border ${d.badgeClass}`;
        badge.textContent = d.badge;
        title.className = `font-bold ${theme.txt}`;
        title.textContent = theme.desc;

        const fmtPct = (m) => { const p = Math.round((m - 1) * 100); return p === 0 ? '±0%' : (p > 0 ? `+${p}%` : `${p}%`); };
        const pill = (ico, lbl, val, cls) => `<span class="px-1.5 py-0.5 rounded bg-black/50 border border-white/10 text-slate-300">${ico} ${lbl}: <strong class="${cls}">${val}</strong></span>`;
        pills.innerHTML = [
            pill('💰', 'Thưởng', `×${d.rewardMult.toFixed(2).replace(/\.00$/, '.0')}`, 'text-amber-300'),
            pill('👁️', 'Tầm nhìn địch', fmtPct(d.visionMult), d.visionMult > 1 ? 'text-rose-300' : 'text-emerald-300'),
            pill('💥', 'Sát thương địch', fmtPct(d.dmgMult), d.dmgMult > 1 ? 'text-rose-300' : 'text-emerald-300'),
            pill('⚡', 'Tốc độ phát hiện', fmtPct(d.susMult), d.susMult > 1 ? 'text-amber-300' : 'text-emerald-300'),
            pill('💀', 'Phát hiện xác', d.corpseDetect ? 'BẬT' : 'TẮT', d.corpseDetect ? 'text-rose-300' : 'text-emerald-300'),
            pill('📡', 'Tiếp viện', `${d.reinforceSize} lính (${d.radioTime}s)`, 'text-cyan-300')
        ].join('');
    }
    if (!silent) {
        showToast(`🎯 Đã chọn độ khó ${d.label} (Thưởng ×${d.rewardMult} • Sát thương địch ${Math.round((d.dmgMult - 1) * 100)}%)`, diffKey === 'nightmare' ? 'red' : (diffKey === 'hard' ? 'amber' : 'emerald'));
    }
}

function applyHudCollapse() {
    document.getElementById('obj-panel-body').classList.toggle('hidden', objCollapsed);
    document.getElementById('obj-chevron').textContent = objCollapsed ? '▼' : '▲';
    document.getElementById('minimap-box').classList.toggle('hidden', mapCollapsed);
    document.getElementById('squad-cards').classList.toggle('hidden', bottomCollapsed);
    const bBtn = document.getElementById('btn-toggle-bottom-hud'); if (bBtn) bBtn.textContent = bottomCollapsed ? '▲' : '▼';
}

function buildSquadCards() {
    const box = document.getElementById('squad-cards');
    box.innerHTML = '';
    for (const u of state.squad) {
        const card = document.createElement('div');
        card.id = `card-${u.id}`;
        card.className = 'unit-card rounded-xl px-1.5 py-1 sm:px-2 sm:py-1.5 w-[72px] sm:w-[110px] shrink-0 cursor-pointer relative';
        card.innerHTML = `
            <div class="flex items-center gap-1 sm:gap-1.5">
                <div class="hidden sm:block w-6 h-6 rounded-md overflow-hidden border border-white/15 shrink-0">${(UNIT_SVGS[u.id] || UNIT_SVGS[u.svgFallback || 'leader'])}</div>
                <div class="min-w-0 flex-1">
                    <div class="flex items-center justify-between gap-0.5">
                        <span class="text-[9px] font-mono-tech font-bold truncate" style="color:${u.color}">[${u.key}] ${u.name}</span>
                        <button type="button" data-info="${u.id}" class="w-3.5 h-3.5 rounded-full bg-white/10 hover:bg-amber-400/30 text-[8px] font-bold text-amber-300 flex items-center justify-center leading-none shrink-0" title="Thông tin">ⓘ</button>
                    </div>
                    <div class="flex items-center justify-between gap-1 text-[8.5px] font-mono-tech mt-0.5">
                        <span id="card-hp-text-${u.id}" class="text-emerald-300">${u.hp}/${u.maxHp}</span>
                        <span id="card-stance-${u.id}" class="font-bold uppercase text-sky-300">ẨN</span>
                    </div>
                </div>
            </div>
            <div class="w-full h-1 bg-black/60 rounded-full overflow-hidden mt-1">
                <div id="card-hp-bar-${u.id}" class="h-full bg-emerald-500 transition-all duration-150" style="width:100%"></div>
            </div>
        `;
        card.addEventListener('click', () => selectUnit(u.id));
        card.addEventListener('mouseenter', () => { if (!tooltipPinned) showUnitTooltip(u.id, false); });
        card.addEventListener('mouseleave', () => { if (!tooltipPinned) hideUnitTooltip(); });
        card.querySelector(`[data-info="${u.id}"]`).addEventListener('click', (e) => {
            e.stopPropagation(); sfx.click();
            if (tooltipPinned && tooltipUnitId === u.id) hideUnitTooltip(); else showUnitTooltip(u.id, true);
        });
        card.addEventListener('touchstart', () => { clearTimeout(longPressTimer); longPressTimer = setTimeout(() => showUnitTooltip(u.id, true), 380); }, { passive: true });
        card.addEventListener('touchend', () => clearTimeout(longPressTimer), { passive: true });
        card.addEventListener('touchmove', () => clearTimeout(longPressTimer), { passive: true });
        box.appendChild(card);
    }
}

function showUnitTooltip(unitId, pin = false) {
    if (!state) return;
    const u = state.squad.find(x => x.id === unitId);
    if (!u) return;
    tooltipUnitId = unitId; tooltipPinned = pin;
    const tt = document.getElementById('unit-tooltip');
    document.getElementById('tt-avatar').innerHTML = (UNIT_SVGS[u.id] || UNIT_SVGS[u.svgFallback || 'leader']);
    const keyEl = document.getElementById('tt-key'); keyEl.textContent = `[${u.key}]`; keyEl.style.color = u.color;
    document.getElementById('tt-name').textContent = u.name;
    document.getElementById('tt-role').textContent = u.role;
    document.getElementById('tt-weapon').textContent = u.weapon;
    document.getElementById('tt-stat-hp').textContent = `${Math.ceil(u.hp)}/${u.maxHp}`;
    document.getElementById('tt-bar-hp').style.width = `${clamp((u.maxHp / 220) * 100, 15, 100)}%`;
    document.getElementById('tt-stat-dmg').textContent = `${u.damage}`;
    document.getElementById('tt-bar-dmg').style.width = `${clamp((u.damage / 160) * 100, 15, 100)}%`;
    document.getElementById('tt-stat-rng').textContent = `${u.range}m`;
    document.getElementById('tt-bar-rng').style.width = `${clamp((u.range / 550) * 100, 15, 100)}%`;
    document.getElementById('tt-stat-spd').textContent = `${u.speed}`;
    document.getElementById('tt-bar-spd').style.width = `${clamp((u.speed / 150) * 100, 15, 100)}%`;
    document.getElementById('tt-skill-name').textContent = u.skillName;
    document.getElementById('tt-skill-desc').textContent = u.skillDesc;
    document.getElementById('tt-passive').textContent = u.passive;

    tt.style.pointerEvents = pin ? 'auto' : 'none';
    document.getElementById('btn-close-tooltip').style.visibility = pin ? 'visible' : 'hidden';
    tt.classList.remove('hidden');

    const card = document.getElementById(`card-${u.id}`);
    const skillBar = document.getElementById('context-skill-bar');
    const arrow = document.getElementById('tt-arrow');
    if (card) {
        const cardRect = card.getBoundingClientRect();
        const anchorTop = skillBar ? Math.min(cardRect.top, skillBar.getBoundingClientRect().top) : cardRect.top;
        const ttW = tt.offsetWidth || 300, ttH = tt.offsetHeight || 220, pad = 12;
        const cardCenterX = cardRect.left + cardRect.width / 2;
        const left = clamp(cardCenterX - ttW / 2, pad, window.innerWidth - ttW - pad);
        const top = clamp(anchorTop - ttH - 12, pad, window.innerHeight - ttH - pad);
        tt.style.left = `${left}px`; tt.style.top = `${top}px`;
        if (arrow) arrow.style.left = `${clamp(cardCenterX - left, 20, ttW - 20)}px`;
    }
}

function hideUnitTooltip() {
    tooltipUnitId = null; tooltipPinned = false;
    const tt = document.getElementById('unit-tooltip');
    if (tt) { tt.classList.add('hidden'); tt.style.pointerEvents = 'none'; }
}

// --- REGIONAL THEATER CLASSIFICATION & FILTER STATE (40 MISSIONS) ---
const THEATER_DEFS = [
    { id: 'all',      icon: '🌐', name: 'Tất cả' },
    { id: 'training', icon: '🎓', name: 'Huấn luyện & Cơ bản' },
    { id: 'global',   icon: '🌍', name: 'Châu Âu & Toàn cầu' },
    { id: 'mideast',  icon: '🏜️', name: 'Trung Đông & Sa mạc' },
    { id: 'sea_vn',   icon: '🇻🇳', name: 'Lịch sử & Đông Nam Á' },
    { id: 'eastsea',  icon: '🌊', name: 'Biển Đông & Hải đảo' }
];
const MISSION_THEATER_MAP = {
    // Biển Đông & Hải đảo (10)
    15: 'eastsea', 17: 'eastsea', 27: 'eastsea', 29: 'eastsea', 30: 'eastsea',
    31: 'eastsea', 33: 'eastsea', 34: 'eastsea', 35: 'eastsea', 39: 'eastsea',
    // Lịch sử & Đông Nam Á (7)
    14: 'sea_vn', 21: 'sea_vn', 24: 'sea_vn', 25: 'sea_vn', 26: 'sea_vn', 37: 'sea_vn', 38: 'sea_vn',
    // Trung Đông & Sa mạc (6)
    2: 'mideast', 5: 'mideast', 6: 'mideast', 13: 'mideast', 19: 'mideast', 36: 'mideast', 42: 'mideast',
    // Châu Âu & Toàn cầu (7)
    12: 'global', 16: 'global', 18: 'global', 22: 'global', 23: 'global', 28: 'global', 32: 'global', 40: 'global', 41: 'global',
    // Huấn luyện & Cơ bản (10)
    0: 'training', 1: 'training', 3: 'training', 4: 'training', 7: 'training',
    8: 'training', 9: 'training', 10: 'training', 11: 'training', 20: 'training'
};
function getMissionTheater(m) {
    if (MISSION_THEATER_MAP[m.id]) return MISSION_THEATER_MAP[m.id];
    const t = m.terrain || '';
    if (t.includes('atoll') || t === 'hoangsa' || t === 'island' || t === 'plb_naval_port') return 'eastsea';
    if (t.includes('desert') || t === 'iran_desert' || t === 'kabul_devi_shakti') return 'mideast';
    if (t === 'sontay_1970' || t === 'utapao' || t === 'cambodia' || t === 'phuket_apec_2027' || t === 'karst1979') return 'sea_vn';
    if (t === 'slatina' || t === 'airfield' || t === 'spaceport' || t === 'whitehouse' || t === 'caracas_blackout' || t === 'moscow_coup_fortress') return 'global';
    return 'training';
}
const dossierFilter = { theater: 'all', mode: 'all', sortMode: 'easy_hard', query: '' };
function getMissionDifficultyScore(m) {
    if (m.isTutorial) return 0;
    const area = ((m.worldW || 1400) * (m.worldH || 900)) / 100000;
    const rew = m.baseReward || (m.id * 115);
    return rew * 10 + area * 12 + (m.id || 0);
}
let dossierControlsWired = false;

function wireDossierControlsOnce() {
    if (dossierControlsWired) return;
    dossierControlsWired = true;
    const searchEl = document.getElementById('mission-search-input');
    if (searchEl) {
        searchEl.addEventListener('input', (e) => {
            dossierFilter.query = (e.target.value || '').trim().toLowerCase();
            buildCampaignDossier();
        });
    }
    const sortBtn = document.getElementById('btn-sort-missions');
    if (sortBtn) {
        sortBtn.addEventListener('click', () => {
            sfx.init(); sfx.click();
            const order = ['easy_hard', 'hard_easy', 'newest'];
            const labels = { easy_hard: '⬆️ Dễ → Khó', hard_easy: '⬇️ Khó → Dễ', newest: '🆕 Mới nhất' };
            dossierFilter.sortMode = order[(order.indexOf(dossierFilter.sortMode) + 1) % order.length];
            sortBtn.textContent = labels[dossierFilter.sortMode];
            buildCampaignDossier();
        });
    }
    // Interactive World Map Zoom In / Out (1x -> 4x) & Smooth Drag Pan!
    const wmVp = document.getElementById('world-map-viewport');
    const wmSt = document.getElementById('world-map-stage');
    const btnZin = document.getElementById('btn-map-zin');
    const btnZout = document.getElementById('btn-map-zout');
    const btnZrst = document.getElementById('btn-map-zreset');
    const wm = { scale: 1, tx: 0, ty: 0, dragging: false, moved: false, sx: 0, sy: 0, stx: 0, sty: 0 };
    const applyWmTransform = () => {
        if (!wmSt || !wmVp) return;
        const maxTx = Math.max(0, (wmVp.clientWidth * (wm.scale - 1)) / 2);
        const maxTy = Math.max(0, (wmVp.clientHeight * (wm.scale - 1)) / 2);
        wm.tx = clamp(wm.tx, -maxTx, maxTx);
        wm.ty = clamp(wm.ty, -maxTy, maxTy);
        wmSt.style.transform = `translate(${wm.tx.toFixed(1)}px, ${wm.ty.toFixed(1)}px) scale(${wm.scale.toFixed(2)})`;
        if (btnZrst) btnZrst.textContent = `${Math.round(wm.scale * 100)}%`;
    };
    const zoomWmAt = (clientX, clientY, factor) => {
        if (!wmVp) return;
        const oldS = wm.scale;
        const newS = clamp(oldS * factor, 1, 4);
        if (newS <= 1.01) { wm.scale = 1; wm.tx = 0; wm.ty = 0; applyWmTransform(); return; }
        const r = wmVp.getBoundingClientRect();
        const ox = clientX - (r.left + r.width / 2);
        const oy = clientY - (r.top + r.height / 2);
        const ratio = newS / oldS;
        wm.tx = ox - (ox - wm.tx) * ratio;
        wm.ty = oy - (oy - wm.ty) * ratio;
        wm.scale = newS;
        applyWmTransform();
    };
    const setWmScale = (nextS) => {
        wm.scale = clamp(nextS, 1, 4);
        if (wm.scale <= 1.01) { wm.scale = 1; wm.tx = 0; wm.ty = 0; }
        applyWmTransform();
    };
    if (btnZin) btnZin.addEventListener('click', () => { sfx.init(); sfx.click(); setWmScale(wm.scale * 1.35); });
    if (btnZout) btnZout.addEventListener('click', () => { sfx.init(); sfx.click(); setWmScale(wm.scale / 1.35); });
    if (btnZrst) btnZrst.addEventListener('click', () => { sfx.init(); sfx.click(); setWmScale(1); });
    if (wmVp) {
        // Identical to in-game canvas wheel: Pinch (ctrlKey) & discrete mouse wheel zoom at cursor; 2-finger trackpad pans smoothly!
        wmVp.addEventListener('wheel', (ev) => {
            ev.preventDefault();
            if (ev.ctrlKey) {
                zoomWmAt(ev.clientX, ev.clientY, Math.exp(-ev.deltaY * 0.01));
                return;
            }
            const isDiscreteMouse = (ev.deltaMode !== 0) || (ev.deltaX === 0 && (Math.abs(ev.deltaY) >= 48 || (typeof ev.wheelDeltaY === 'number' && ev.wheelDeltaY !== 0 && ev.wheelDeltaY % 120 === 0)));
            if (isDiscreteMouse) {
                zoomWmAt(ev.clientX, ev.clientY, ev.deltaY < 0 ? 1.15 : (1 / 1.15));
            } else if (wm.scale > 1) {
                wm.tx -= ev.deltaX;
                wm.ty -= ev.deltaY;
                applyWmTransform();
            }
        }, { passive: false });
        wmVp.addEventListener('pointerdown', (ev) => {
            wm.dragging = true; wm.moved = false;
            wm.sx = ev.clientX; wm.sy = ev.clientY;
            wm.stx = wm.tx; wm.sty = wm.ty;
        });
        window.addEventListener('pointermove', (ev) => {
            if (!wm.dragging) return;
            const dx = ev.clientX - wm.sx, dy = ev.clientY - wm.sy;
            if (Math.hypot(dx, dy) > 5) wm.moved = true;
            if (wm.scale > 1) {
                wm.tx = wm.stx + dx;
                wm.ty = wm.sty + dy;
                applyWmTransform();
            }
        });
        window.addEventListener('pointerup', () => { wm.dragging = false; });
    }

    document.querySelectorAll('#theater-radar-strip .radar-pin').forEach(pin => {
        pin.addEventListener('click', () => {
            if (wm.moved) return;
            sfx.init(); sfx.click();
            const th = pin.getAttribute('data-theater');
            dossierFilter.theater = (dossierFilter.theater === th) ? 'all' : th;
            buildCampaignDossier();
        });
    });
}

function buildCampaignDossier() {
    wireDossierControlsOnce();
    const completed = new Set(Array.isArray(profile.completedMissions) ? profile.completedMissions : []);

    // 1. Render 5 Regional Theater Tabs + All with live progress counters (cleared/total)!
    const tabsEl = document.getElementById('theater-tabs');
    if (tabsEl) {
        tabsEl.innerHTML = '';
        THEATER_DEFS.forEach(th => {
            const subset = MISSIONS.filter(m => th.id === 'all' || getMissionTheater(m) === th.id);
            const doneCnt = subset.filter(m => completed.has(m.id)).length;
            const active = dossierFilter.theater === th.id;
            const btn = document.createElement('button');
            btn.className = `px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition flex items-center gap-1.5 border ${active ? 'bg-emerald-500/25 border-emerald-400 text-white shadow-md' : 'bg-black/45 border-emerald-900/60 text-gray-300 hover:border-emerald-500/60 hover:text-white'}`;
            btn.innerHTML = `<span>${th.icon}</span><span>${th.name}</span><span class="font-mono-tech text-[10px] px-1.5 py-0.2 rounded ${active ? 'bg-emerald-400/25 text-emerald-200' : 'bg-white/5 text-gray-400'}">${doneCnt}/${subset.length}</span>`;
            btn.addEventListener('click', () => { sfx.init(); sfx.click(); dossierFilter.theater = th.id; buildCampaignDossier(); });
            tabsEl.appendChild(btn);
        });
    }

    // Update Radar Map active label & pin highlight
    const activeThDef = THEATER_DEFS.find(t => t.id === dossierFilter.theater) || THEATER_DEFS[0];
    const radarLbl = document.getElementById('radar-active-label');
    if (radarLbl) {
        const subCnt = MISSIONS.filter(m => dossierFilter.theater === 'all' || getMissionTheater(m) === dossierFilter.theater).length;
        radarLbl.textContent = `${activeThDef.icon} ${activeThDef.name.toUpperCase()} (${subCnt})`;
    }
    document.querySelectorAll('#theater-radar-strip .radar-pin').forEach(pin => {
        const isAct = pin.getAttribute('data-theater') === dossierFilter.theater;
        pin.style.opacity = (dossierFilter.theater === 'all' || isAct) ? '1' : '0.42';
    });

    // 2. Render Quick Mode Filter Pills
    const modePillsEl = document.getElementById('mode-filter-pills');
    if (modePillsEl) {
        const modes = [
            { id: 'all', label: 'Tất cả' },
            { id: 'raid', label: '⚔️ Đột kích' },
            { id: 'defense', label: '🛡️ Phòng thủ' },
            { id: 'history', label: '📜 Lịch sử' },
            { id: 'fog', label: '🌫️ Sương mù' }
        ];
        modePillsEl.innerHTML = '';
        modes.forEach(md => {
            const act = dossierFilter.mode === md.id;
            const b = document.createElement('button');
            b.className = `px-2.5 py-1 rounded-lg text-[10.5px] font-bold transition border ${act ? 'bg-amber-500/25 border-amber-400 text-amber-200' : 'bg-black/40 border-white/10 text-gray-400 hover:text-white hover:border-white/30'}`;
            b.textContent = md.label;
            b.addEventListener('click', () => { sfx.init(); sfx.click(); dossierFilter.mode = md.id; buildCampaignDossier(); });
            modePillsEl.appendChild(b);
        });
    }

    // 3. Filter & Sort Missions
    let items = MISSIONS.map((m, idx) => ({ m, idx })).filter(({ m }) => {
        if (dossierFilter.theater !== 'all' && getMissionTheater(m) !== dossierFilter.theater) return false;
        if (m.id === 0 || m.isTrainingRange || m.isSpotlightTutorial) return false;
        if (dossierFilter.mode === 'raid' && (m.isDefense || m.isTutorial)) return false;
        if (dossierFilter.mode === 'defense' && !m.isDefense) return false;
        if (dossierFilter.mode === 'history' && !HISTORICAL_DOSSIER[m.id]) return false;
        if (dossierFilter.mode === 'fog' && !m.fogOfWar) return false;
        if (dossierFilter.query) {
            const hay = `${m.code} ${m.name} ${m.terrainLabel || ''} ${m.inspiration || ''}`.toLowerCase();
            if (!hay.includes(dossierFilter.query)) return false;
        }
        return true;
    });
    if (dossierFilter.sortMode === 'easy_hard') {
        items.sort((a, b) => getMissionDifficultyScore(a.m) - getMissionDifficultyScore(b.m));
    } else if (dossierFilter.sortMode === 'hard_easy') {
        items.sort((a, b) => getMissionDifficultyScore(b.m) - getMissionDifficultyScore(a.m));
    } else {
        items.sort((a, b) => b.m.id - a.m.id);
    }

    const grid = document.getElementById('mission-grid');
    grid.innerHTML = '';
    if (items.length === 0) {
        grid.innerHTML = '<div class="col-span-full text-center py-8 text-sm text-gray-400 bg-black/35 rounded-2xl border border-white/10">Không tìm thấy chiến dịch khớp bộ lọc hiện tại — thử chuyển về tab <b>🌐 Tất cả</b> nhé!</div>';
        return;
    }
    items.forEach(({ m, idx }) => {
        const isDone = completed.has(m.id);
        const card = document.createElement('div');
        card.className = `bg-black/45 hover:bg-emerald-950/35 border ${isDone ? 'border-emerald-400/70' : (m.isDefense ? 'border-rose-500/55 hover:border-rose-300' : (m.fogOfWar ? 'border-cyan-500/50 hover:border-cyan-300' : 'border-emerald-800/50 hover:border-amber-400/70'))} rounded-2xl p-4 flex flex-col justify-between transition cursor-pointer group`;
        card.innerHTML = `
            <div>
                <div class="flex items-center justify-between gap-2 mb-1.5">
                    <div class="flex flex-wrap items-center gap-1.5">
                        <span class="text-[10px] font-mono-tech font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">${m.code}</span>
                        ${isDone ? '<span class="text-[9.5px] font-mono-tech font-bold px-1.5 py-0.5 rounded bg-emerald-500/25 text-emerald-300 border border-emerald-400/50">✅ ĐÃ QUA</span>' : ''}
                        ${m.isDefense ? '<span class="text-[9.5px] font-mono-tech font-bold px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40">🛡️ PHÒNG THỦ (23 SUẤT)</span>' : ''}
                        ${HISTORICAL_DOSSIER[m.id] ? '<span class="text-[9.5px] font-mono-tech font-bold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-400/35">📜 LỊCH SỬ</span>' : (m.isTutorial ? '<span class="text-[9.5px] font-mono-tech font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-400/35">🎓 HUẤN LUYỆN</span>' : '<span class="text-[9.5px] font-mono-tech font-bold px-1.5 py-0.5 rounded bg-white/5 text-gray-400 border border-white/10">🎬 HƯ CẤU</span>')}
                        ${m.fogOfWar ? '<span class="text-[9.5px] font-mono-tech font-bold px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">🌫️ MÙ TIN</span>' : ''}
                    </div>
                    <span class="text-[11px] font-mono-tech font-bold text-amber-300 shrink-0">$${m.baseReward}+</span>
                </div>
                <h3 class="text-base font-black text-white group-hover:text-amber-300 transition">${m.name}</h3>
                <div class="flex items-center justify-between gap-2 mt-0.5"><span class="text-[11px] text-emerald-400 font-semibold">${m.terrainLabel}</span><span class="text-[10px] font-mono-tech font-bold ${m.diffColor || 'text-amber-300'} shrink-0">${m.difficulty || ''}</span></div>
                <div class="text-[10px] text-sky-300/90 italic mb-2">${m.inspiration}</div>
                <p class="text-xs text-gray-300 leading-relaxed mb-3">${m.briefing}</p>
            </div>
            <button class="w-full py-2 rounded-xl bg-gradient-to-r from-emerald-700/80 to-emerald-600/80 group-hover:from-amber-500 group-hover:to-amber-400 text-white group-hover:text-black font-extrabold text-xs tracking-wide transition">
                ${m.isTutorial ? 'BẮT ĐẦU HUẤN LUYỆN ➔' : 'CHỌN ĐỘI HÌNH &amp; TRIỂN KHAI ➔'}
            </button>
        `;
        card.addEventListener('click', () => {
            sfx.init(); sfx.click();
            if (m.isTutorial) {
                const dModal = document.getElementById('modal-dossier'); if (dModal) dModal.classList.add('hidden');
                loadMission(idx);
            } else {
                openDeployModal(idx);
            }
        });
        grid.appendChild(card);
    });
}

function updateHUD() {
    if (!state) return;
    syncCreditsUI();
    document.getElementById('hud-timer').textContent = formatTime(state.time);
    document.getElementById('hud-mission-title').textContent = `${state.mission.code} // ${state.mission.name}`;
    const diffBadge = document.getElementById('hud-diff-badge');
    diffBadge.textContent = state.mission.isTutorial ? 'TẬP' : state.diff.badge;
    diffBadge.className = `text-[9px] font-mono-tech font-bold px-1.5 py-0.5 rounded border shrink-0 ${state.mission.isTutorial ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : state.diff.badgeClass}`;

    const visibleEnemies = state.enemies.filter(e => e.alive && isPointRevealed(e.x, e.y, e.intelTimer)).length;
    document.getElementById('hud-enemies').textContent = state.fogEnabled ? `${visibleEnemies}/?` : state.enemies.filter(e => e.alive).length;
    document.getElementById('hud-cams').textContent = state.cameras.filter(c => c.active).length + state.lasers.filter(l => l.active).length;
    document.getElementById('hud-alarms').textContent = state.alarmsCount;

    // Support buttons count & active highlight
    const uavC = profile.supports.uav || 0, artC = profile.supports.artillery || 0, casC = profile.supports.cas || 0;
    document.getElementById('sup-uav-cnt').textContent = `x${uavC}`;
    document.getElementById('sup-art-cnt').textContent = `x${artC}`;
    const casSelEl = document.getElementById('cas-loadout-select');
    const curCasLd = (casSelEl && casSelEl.value) || (state && state.casLoadout) || 'su30_bomb';
    const curCasMeta = getCasMeta(curCasLd);
    const curCasStock = profile.supports[curCasMeta.stockKey] || 0;
    document.getElementById('sup-cas-cnt').textContent = curCasStock > 0 ? `x${curCasStock}` : `$${curCasMeta.cost}`;
    const isTb1 = !!(state.mission && state.mission.isTrainingRange);
    const bUav = document.getElementById('btn-sup-uav'); bUav.disabled = !isTb1 && uavC <= 0; bUav.dataset.lockReason = (!isTb1 && uavC <= 0) ? 'Hết lượt UAV (mua thêm ở Kho Vũ Khí)' : ''; bUav.classList.toggle('active-cyan', state.targetingSupport === 'uav');
    if (isTb1) {
        document.getElementById('sup-uav-cnt').textContent = 'FREE';
        document.getElementById('sup-cas-cnt').textContent = 'FREE';
    }
    if (!isTb1 && uavC <= 0) document.getElementById('sup-uav-cnt').textContent = 'Hết lượt';
    const artSelEl = document.getElementById('art-loadout-select');
    if (artSelEl && state.mission) {
        if (artSelEl.options) {
            for (const opt of artSelEl.options) {
                const ok = isArtilleryAvailableForMission(opt.value, state.mission);
                opt.disabled = !ok;
            }
        }
        if (!isArtilleryAvailableForMission(artSelEl.value, state.mission)) artSelEl.value = 'art_155';
        state.artLoadout = artSelEl.value || 'art_155';
    }
    const curArtMeta = getArtilleryMeta(state.artLoadout || 'art_155');
    const curArtStock = profile.supports[curArtMeta.stockKey] || 0;
    const canAffordArt = isTb1 || curArtStock > 0 || profile.credits >= curArtMeta.cost;
    const artCntEl = document.getElementById('sup-art-cnt');
    if (artCntEl) artCntEl.textContent = isTb1 ? 'FREE' : (curArtStock > 0 ? `x${curArtStock}` : `$${curArtMeta.cost}`);
    const tb1Bar = document.getElementById('tb1-controls-bar');
    const btnVeh = document.getElementById('btn-vehicle-toggle');
    const btnVehLbl = document.getElementById('btn-vehicle-lbl');
    const vehHud = document.getElementById('tb1-veh-hud');
    if (tb1Bar) tb1Bar.classList.toggle('hidden', !isTb1);
    if (!isTb1) closeTb1VehicleInfoCard();
    const btnMem = document.getElementById('btn-tb1-memorial');
    if (btnMem) btnMem.classList.toggle('hidden', !(isTb1 && isNearTb1Memorial()));
    const btnArm = document.getElementById('btn-tb1-field-armory');
    if (btnArm) btnArm.classList.toggle('hidden', !(isTb1 && isNearTb1FieldArmory()));
    const btnNight = document.getElementById('btn-tb1-night');
    if (btnNight) {
        const isN = !!state.nightMode;
        const icoN = document.getElementById('ico-tb1-night');
        const lblN = document.getElementById('lbl-tb1-night');
        if (icoN) icoN.textContent = isN ? '☀️' : '🌙';
        if (lblN) lblN.textContent = isN ? 'Ban ngày' : 'Ban đêm';
        btnNight.classList.toggle('active-cyan', isN);
    }
    if (isTb1) {
        const dimMap = [
            ['btn-tandem', (profile.supports.tandem || 0) > 0],
            ['btn-sup-uav', (profile.supports.uav || 0) > 0 || (profile.supports.mq9 || 0) > 0],
            ['btn-sup-artillery', (profile.supports.artillery || 0) > 0 || (profile.supports.bm21 || 0) > 0 || (profile.supports.tos1a || 0) > 0 || (profile.supports.himars || 0) > 0],
            ['btn-sup-cas', (profile.supports.cas || 0) > 0 || (profile.supports.su34 || 0) > 0 || (profile.supports.f35 || 0) > 0 || (profile.supports.f22 || 0) > 0 || (profile.supports.b52 || 0) > 0 || (profile.supports.tu160 || 0) > 0 || (profile.supports.b2 || 0) > 0],
            ['btn-sup-s125', (profile.supports.s125 || 0) > 0]
        ];
        dimMap.forEach(([bid, owned]) => {
            const el = document.getElementById(bid);
            if (el) {
                el.style.opacity = owned ? '' : '0.52';
                if (!owned) el.title = (el.title || '').replace(' [Chưa sở hữu - Thử miễn phí TB1]', '') + ' [Chưa sở hữu - Thử miễn phí TB1]';
            }
        });
    } else {
        ['btn-tandem', 'btn-sup-uav', 'btn-sup-artillery', 'btn-sup-cas', 'btn-sup-s125'].forEach(bid => {
            const el = document.getElementById(bid);
            if (el) el.style.opacity = '';
        });
    }
    const btnChat = document.getElementById('btn-tb1-chat');
    if (btnChat) {
        const nearChat = isTb1 ? getNearestTb1ChatNpc() : null;
        btnChat.classList.toggle('hidden', !nearChat);
        if (nearChat) {
            const lblC = document.getElementById('lbl-tb1-chat');
            if (lblC) lblC.textContent = `Tán gẫu: ${nearChat.npc.name.replace(/^[^\s]+\s/, '')}`;
        }
    }
    const btnBat = document.getElementById('btn-tb1-battery-fire');
    if (btnBat) {
        const nearPit = isTb1 ? getNearestTb1ArtilleryPit() : null;
        btnBat.classList.toggle('hidden', !nearPit);
        if (nearPit) {
            const lblBat = document.getElementById('lbl-tb1-battery-fire');
            if (lblBat) lblBat.textContent = state.targetingTb1Battery ? `Hủy ngắm ${nearPit.shortLbl}` : `Bắn ${nearPit.shortLbl} [Khu G]`;
            btnBat.classList.toggle('active-red', !!(state.targetingTb1Battery && state.targetingTb1Battery.id === nearPit.id));
        }
    }
    const vehWepBar = document.getElementById('tb1-veh-weapons');
    if (isTb1 && btnVeh && vehHud) {
        const su = getSelectedUnit();
        const drivingV = getActivePlayerVehicle();
        const nearV = (!drivingV && su && su.alive && !su.isVehicle) ? (state.trainingVehicles || []).find(v => v.occupants.length < v.capacity && dist(su.x, su.y, v.x, v.y) <= 175) : null;
        btnVeh.classList.toggle('hidden', !(drivingV || nearV));
        if (btnVehLbl) btnVehLbl.textContent = drivingV ? `Đổ bộ ${drivingV.name} (${drivingV.occupants.length}/${drivingV.capacity}) [O]` : (nearV ? `Lên ${nearV.name} (${nearV.occupants.length}/${nearV.capacity}) [O]` : 'Lên xe [O]');
        if (vehWepBar) vehWepBar.classList.toggle('hidden', !drivingV);
        if (drivingV) {
            const cw = drivingV.weapons[drivingV.weaponIdx || 0];
            [0, 1, 2].forEach(wi => {
                const wb = document.getElementById(`btn-veh-w${wi}`);
                if (wb && drivingV.weapons[wi]) {
                    wb.textContent = drivingV.weapons[wi].label;
                    wb.classList.toggle('active-amber', (drivingV.weaponIdx || 0) === wi);
                }
            });
            const bvf = document.getElementById('btn-veh-fire');
            if (bvf) bvf.classList.toggle('active-red', !!state.targetingVehFire);
            const bvc = document.getElementById('btn-veh-cam-lock');
            if (bvc) {
                bvc.textContent = state.vehCamLock ? '🎥 Cam: BẬT' : '🎥 Cam: TẮT';
                bvc.classList.toggle('active-cyan', !!state.vehCamLock);
            }
            const tNames = { road: '🛣️ ĐƯỜNG TRƯỜNG', curve: '↩️ ĐƯỜNG CUA SLALOM', water: drivingV.amphibious ? '🌊 ĐANG BƠI VƯỢT SÔNG' : '🌊 LỘI SÔNG CẠN', trench: '⛓️ VƯỢT HẦM HÀO', mountain: '⛰️ LEO NÚI 500m', offroad: '🌿 ĐỊA HÌNH TỰ DO' };
            const kmh = Math.round(Math.abs(drivingV.speed) * 0.36);
            const doneCp = (state.tb1Checkpoints || []).filter(c => c.done).length;
            vehHud.textContent = `🚜 ${drivingV.name} [${drivingV.occupants.length}/${drivingV.capacity} người] • ${cw.label} • ${tNames[drivingV.terrainState] || 'ĐỊA HÌNH'} • ${kmh} km/h • Bài tập: ${doneCp}/5`;
            vehHud.classList.remove('hidden');
        } else {
            vehHud.classList.add('hidden');
        }
    } else {
        if (vehHud) vehHud.classList.add('hidden');
        if (vehWepBar) vehWepBar.classList.add('hidden');
    }
    const bArt = document.getElementById('btn-sup-artillery'); bArt.disabled = !canAffordArt; bArt.dataset.lockReason = !canAffordArt ? `Cần $${curArtMeta.cost} hoặc mua trong Kho` : ''; bArt.classList.toggle('active-amber', state.targetingSupport === 'artillery');
    if (!isTb1 && artC <= 0 && curArtStock <= 0 && profile.credits < curArtMeta.cost) document.getElementById('sup-art-cnt').textContent = 'Hết lượt';
    const canAffordCas = isTb1 || curCasStock > 0 || profile.credits >= curCasMeta.cost;
    const bCas = document.getElementById('btn-sup-cas'); bCas.disabled = !canAffordCas; bCas.dataset.lockReason = !canAffordCas ? `Cần $${curCasMeta.cost} hoặc mua ${curCasMeta.aircraft} ở Kho` : ''; bCas.classList.toggle('active-red', state.targetingSupport === 'cas');
    const s125Stock = profile.supports.s125 || 0;
    const canAffordS125 = isTb1 || s125Stock > 0 || profile.credits >= 520;
    const bS125 = document.getElementById('btn-sup-s125');
    const s125CntEl = document.getElementById('sup-s125-cnt');
    if (s125CntEl) s125CntEl.textContent = isTb1 ? 'FREE' : (s125Stock > 0 ? `x${s125Stock}` : '$520');
    if (bS125) { bS125.disabled = !canAffordS125; bS125.dataset.lockReason = !canAffordS125 ? 'Cần $520 hoặc mua S-125-2TM ở Kho' : ''; bS125.classList.toggle('active-emerald', state.targetingSupport === 's125'); }
    const casSel = document.getElementById('cas-loadout-select'); if (casSel) casSel.classList.remove('hidden');
    const supTotal = uavC + artC + (profile.supports.bm21 || 0) + (profile.supports.tos1a || 0) + (profile.supports.himars || 0) + casC + (profile.supports.mq9 || 0) + s125Stock + (profile.supports.su34 || 0) + (profile.supports.f35 || 0) + (profile.supports.f22 || 0) + (profile.supports.b52 || 0) + (profile.supports.tu160 || 0) + (profile.supports.b2 || 0);
    const grpSup = document.getElementById('btn-grp-support');
    if (grpSup) {
        grpSup.classList.toggle('hidden', false);
        const gsc = document.getElementById('grp-support-cnt'); if (gsc) gsc.textContent = supTotal;
        grpSup.classList.toggle('active-cyan', activeHudTray === 'support' || !!state.targetingSupport);
    }

    const objs = getObjectivesStatus();
    const doneCount = objs.filter(o => o.done).length;
    document.getElementById('obj-summary-text').textContent = `Mục Tiêu (${doneCount}/${objs.length})`;
    const objProgEl = document.getElementById('obj-progress-bar');
    if (objProgEl) objProgEl.style.width = `${objs.length > 0 ? Math.round((doneCount / objs.length) * 100) : 0}%`;
    document.getElementById('obj-list').innerHTML = objs.map((o, oi) => `
        <li class="flex items-start gap-2 rounded-xl px-2.5 py-2 border transition ${o.done ? 'bg-emerald-950/45 border-emerald-500/35 text-emerald-300/90' : 'bg-slate-900/85 border-amber-500/25 text-slate-100'}">
            <span class="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-mono-tech font-black shrink-0 mt-0.5 ${o.done ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-400/50' : 'bg-amber-500/20 text-amber-300 border border-amber-400/40'}">${o.done ? '✓' : (oi + 1)}</span>
            <span class="flex-1 ${o.done ? 'line-through opacity-85' : 'font-medium'}">${o.text}</span>
        </li>
    `).join('');

    const fab = document.getElementById('btn-fab-play'), fabIcon = document.getElementById('fab-icon'), fabText = document.getElementById('fab-text');
    const modeDot = document.getElementById('mode-dot'), modeLabel = document.getElementById('mode-label');
    if (state.paused) {
        fab.className = 'play-fab fab-planning rounded-2xl w-16 h-16 sm:w-24 sm:h-20 flex flex-col items-center justify-center shadow-2xl';
        fabIcon.textContent = '▶'; fabText.textContent = 'THỰC THI';
        modeDot.className = 'w-2 h-2 rounded-full bg-amber-400';
        modeLabel.textContent = 'LÊN KẾ HOẠCH'; modeLabel.className = 'text-[11px] sm:text-xs font-extrabold tracking-wider text-amber-300 uppercase whitespace-nowrap';
    } else {
        fab.className = 'play-fab fab-executing rounded-2xl w-16 h-16 sm:w-24 sm:h-20 flex flex-col items-center justify-center shadow-2xl';
        fabIcon.textContent = '❚❚'; fabText.textContent = 'TẠM DỪNG';
        modeDot.className = 'w-2 h-2 rounded-full bg-emerald-400 animate-ping';
        modeLabel.textContent = 'ĐANG THỰC THI'; modeLabel.className = 'text-[11px] sm:text-xs font-extrabold tracking-wider text-emerald-300 uppercase whitespace-nowrap';
    }

    for (const u of state.squad) {
        const card = document.getElementById(`card-${u.id}`); if (!card) continue;
        card.classList.toggle('selected', u.id === state.selectedId || (state.selectedIds && state.selectedIds.includes(u.id))); card.classList.toggle('dead', !u.alive);
        const pct = (u.hp / u.maxHp) * 100;
        document.getElementById(`card-hp-text-${u.id}`).textContent = `${Math.ceil(u.hp)}/${u.maxHp}`;
        const bar = document.getElementById(`card-hp-bar-${u.id}`);
        bar.style.width = `${pct}%`; bar.className = `h-full transition-all duration-150 ${pct > 45 ? 'bg-emerald-500' : pct > 20 ? 'bg-amber-500' : 'bg-red-500'}`;
        const st = document.getElementById(`card-stance-${u.id}`);
        if (!u.alive) { st.textContent = 'HY SINH'; st.className = 'text-[8.5px] font-bold uppercase text-red-500'; }
        else { st.textContent = u.stance === 'stealth' ? 'ẨN' : 'BẮN'; st.className = `text-[9px] font-bold uppercase ${u.stance === 'stealth' ? 'text-sky-300' : 'text-red-400'}`; }
    }

    const sel = getSelectedUnit();
    if (sel) {
        const grpCnt = getSelectedUnits().length;
        document.getElementById('ctx-unit-badge').textContent = grpCnt > 1 ? `NHÓM ${grpCnt} NGƯỜI` : sel.name;
        const btnSt = document.getElementById('btn-stance-toggle');
        if (btnSt) {
            btnSt.classList.toggle('hidden', controlMode === 'basic');
            const isFire = sel.stance === 'fire';
            btnSt.classList.toggle('active-blue', !isFire);
            btnSt.classList.toggle('active-red', isFire);
            const ic = document.getElementById('btn-stance-icon'); if (ic) ic.textContent = isFire ? '🎯' : '👁';
            const tx = document.getElementById('btn-stance-text'); if (tx) tx.textContent = isFire ? 'Bắn' : 'Ẩn Nấp';
        }
        const hudCont = document.getElementById('squad-hud-container');
        if (hudCont) {
            const isTargeting = !!(state.targetingSkill || state.targetingGrenade || state.targetingEmpGrenade || state.targetingUgl || state.targetingLaw || state.targetingTandem || state.targetingMine || state.targetingFreeFire || state.targetingSupport);
            hudCont.classList.toggle('hud-targeting-active', isTargeting);
        }
        const btnSkill = document.getElementById('btn-skill');
        document.getElementById('btn-skill-label').textContent = state.targetingSkill ? `✕ Hủy ${sel.skillName}` : `⚡ ${sel.skillName}`;
        document.getElementById('btn-skill-cd').textContent = !sel.alive ? 'HẾT' : (sel.skillCd > 0 ? `${Math.ceil(sel.skillCd)}s` : 'SẴN');
        btnSkill.disabled = !sel.alive || sel.skillCd > 0 || sel.isSwimming;
        btnSkill.classList.toggle('active-amber', state.targetingSkill);
        const swBtn = document.getElementById('btn-swap-weapon');
        const swLbl = document.getElementById('btn-swap-weapon-lbl');
        if (swBtn && swLbl) {
            if (sel.isVehicle) {
                swBtn.classList.add('hidden');
            } else {
                swBtn.classList.remove('hidden');
                const wCnt = (sel.weapons && sel.weapons.length) ? sel.weapons.length : 1;
                const curShort = (sel.weapons && sel.weapons[sel.activeWeaponIdx]) ? sel.weapons[sel.activeWeaponIdx].short : 'Súng';
                swLbl.textContent = wCnt >= 2 ? `${sel.activeWeaponIdx + 1}/2 ${curShort} (${sel.ammo})` : `${curShort} (${sel.ammo})`;
                swBtn.classList.toggle('active-amber', wCnt >= 2);
            }
        }
        const wbBtn = document.getElementById('btn-wall-boost');
        const wbLbl = document.getElementById('btn-wall-boost-lbl');
        if (wbBtn && wbLbl) {
            if (sel.isVehicle) wbBtn.classList.add('hidden');
            else {
                wbBtn.classList.remove('hidden');
                wbLbl.textContent = sel.onRoof ? 'Phá nóc [B]' : 'Trèo [B]';
                wbBtn.classList.toggle('active-cyan', !!sel.onRoof);
            }
        }
        const nvgBtn = document.getElementById('btn-nvg');
        if (nvgBtn) {
            nvgBtn.classList.toggle('active-emerald', !!state.nvgOn);
        }
        const btnGren = document.getElementById('btn-grenade');
        document.getElementById('btn-grenade-cnt').textContent = `x${sel.grenades}`;
        btnGren.disabled = !sel.alive || sel.grenades <= 0 || sel.isSwimming;
        btnGren.classList.toggle('active-amber', state.targetingGrenade);
        const btnLaw = document.getElementById('btn-law');
        if (btnLaw) {
            const hasLawRole = (sel.id === 'leader' || sel.id === 'demo' || sel.id === 'demo2');
            btnLaw.classList.toggle('hidden', !hasLawRole);
            if (hasLawRole) {
                const lawCnt = document.getElementById('btn-law-cnt');
                if (lawCnt) {
                    lawCnt.textContent = sel.lawAmmo > 0 ? 'LAW x1' : 'ĐÃ VỨT';
                    lawCnt.className = sel.lawAmmo > 0 ? 'font-mono-tech text-[9.5px] text-red-300' : 'font-mono-tech text-[9px] text-slate-400';
                }
                btnLaw.disabled = !sel.alive || sel.lawAmmo <= 0 || sel.isSwimming;
                btnLaw.classList.toggle('active-amber', state.targetingLaw);
            }
            const btnTan = document.getElementById('btn-tandem');
            const tanCntEl = document.getElementById('btn-tandem-cnt');
            if (btnTan && tanCntEl) {
                const tStock = profile.supports.tandem || 0;
                const canTan = isTb1 || tStock > 0 || profile.credits >= 220;
                btnTan.classList.toggle('hidden', !!sel.isVehicle);
                btnTan.disabled = !sel.alive || sel.isSwimming || !canTan;
                tanCntEl.textContent = isTb1 ? 'FREE' : (tStock > 0 ? `x${tStock}` : '$220');
                btnTan.classList.toggle('active-cyan', !!state.targetingTandem);
                btnTan.dataset.lockReason = !canTan ? 'Cần $220 hoặc mua Đạn 2 Tầng Tandem ở Kho Vũ Khí' : (sel.isSwimming ? 'Đang bơi' : '');
            }
        }
    const btnEmp = document.getElementById('btn-emp-grenade');
    if (btnEmp) {
        btnEmp.classList.toggle('hidden', !!sel.isVehicle);
        const eCnt = document.getElementById('btn-emp-grenade-cnt');
        if (eCnt) eCnt.textContent = `x${sel.empGrenades || 0}`;
        btnEmp.classList.toggle('active-cyan', !!state.targetingEmpGrenade);
    }
    const btnUgl = document.getElementById('btn-ugl');
    if (btnUgl) {
        const showUgl = !!(sel && !sel.isVehicle && sel.hasUgl);
        btnUgl.classList.toggle('hidden', !showUgl);
        const uCnt = document.getElementById('btn-ugl-cnt');
        if (uCnt && sel) uCnt.textContent = `x${sel.uglAmmo || 0}`;
        btnUgl.disabled = !sel.alive || (sel.uglAmmo || 0) <= 0 || sel.isSwimming;
        btnUgl.classList.toggle('active-amber', !!state.targetingUgl);
    }
    // 1. CLEAR DISTINCTION:
    //    - HIDE completely if this operator NEVER owns that weapon/role item (e.g. Scout has no UGL, Sniper has no Mines/LAW).
    //    - KEEP VISIBLE but LOCKED WITH EXPLICIT REASON ("Hết đạn", "Đang bơi") if temporarily unavailable!
    const isInf = !!(sel && !sel.isVehicle);
    const isFreeTb1 = !!(state.mission && state.mission.isTrainingRange);
    const ownsLaw = isInf && (isFreeTb1 || sel.id === 'leader' || sel.id.startsWith('demo') || sel.id.startsWith('at') || sel.isLoader || (sel.lawAmmo || 0) > 0);
    const ownsMine = isInf && (isFreeTb1 || sel.id.startsWith('demo') || (sel.mines || 0) > 0);
    const ownsUgl = isInf && (isFreeTb1 || !!sel.hasUgl);

    if (btnGren) {
        btnGren.classList.toggle('hidden', !isInf);
        const gCnt = document.getElementById('btn-grenade-cnt');
        if (gCnt && sel) gCnt.textContent = sel.isSwimming ? 'Đang bơi' : (isFreeTb1 ? '∞' : ((sel.grenades || 0) <= 0 ? 'Hết đạn' : `x${sel.grenades}`));
        btnGren.disabled = !isInf || !sel.alive || sel.isSwimming || (!isFreeTb1 && (sel.grenades || 0) <= 0);
        btnGren.dataset.lockReason = !sel ? '' : (sel.isSwimming ? 'Đang bơi không thể ném' : ((!isFreeTb1 && (sel.grenades || 0) <= 0) ? 'Hết đạn (dùng Tổ Tải Đạn [F] tiếp tế)' : ''));
    }
    const btnFa = document.getElementById('btn-first-aid');
    if (btnFa) {
        btnFa.classList.toggle('hidden', !isInf);
        const faCnt = document.getElementById('btn-first-aid-cnt');
        const k = sel ? (sel.firstAidKits || 0) : 0;
        const fullHp = sel ? (sel.hp >= sel.maxHp) : true;
        if (faCnt && sel) faCnt.textContent = sel.isSwimming ? 'Đang bơi' : (k <= 0 ? 'Hết' : `x${k}`);
        btnFa.disabled = !isInf || !sel.alive || sel.isSwimming || sel.inVehicleId || k <= 0 || fullHp;
        btnFa.dataset.lockReason = !sel ? '' : (sel.isSwimming ? 'Đang bơi' : (sel.inVehicleId ? 'Đang trong xe' : (k <= 0 ? 'Hết Túi Cứu Thương (cần Quân Y)' : (fullHp ? 'Đang đầy máu (100% HP)' : ''))));
    }
    if (btnEmp) {
        btnEmp.classList.toggle('hidden', !isInf);
        const eCnt = document.getElementById('btn-emp-grenade-cnt');
        if (eCnt && sel) eCnt.textContent = sel.isSwimming ? 'Đang bơi' : (isFreeTb1 ? '∞' : ((sel.empGrenades || 0) <= 0 ? 'Hết đạn' : `x${sel.empGrenades}`));
        btnEmp.disabled = !isInf || !sel.alive || sel.isSwimming || (!isFreeTb1 && (sel.empGrenades || 0) <= 0);
        btnEmp.dataset.lockReason = !sel ? '' : (sel.isSwimming ? 'Đang bơi không thể ném EMP' : ((!isFreeTb1 && (sel.empGrenades || 0) <= 0) ? 'Hết đạn EMP (dùng Tổ Tải Đạn [F] tiếp tế)' : ''));
    }
    if (btnUgl) {
        btnUgl.classList.toggle('hidden', !ownsUgl);
        const uCnt = document.getElementById('btn-ugl-cnt');
        if (uCnt && sel) uCnt.textContent = sel.isSwimming ? 'Đang bơi' : (isFreeTb1 ? '∞' : ((sel.uglAmmo || 0) <= 0 ? 'Hết đạn' : `x${sel.uglAmmo}`));
        btnUgl.disabled = !ownsUgl || !sel.alive || sel.isSwimming || (!isFreeTb1 && (sel.uglAmmo || 0) <= 0);
        btnUgl.dataset.lockReason = !sel ? '' : (sel.isSwimming ? 'Đang bơi không thể bắn 40mm' : ((!isFreeTb1 && (sel.uglAmmo || 0) <= 0) ? 'Hết đạn 40mm (dùng Tổ Tải Đạn [F] tiếp tế)' : ''));
    }
    if (btnLaw) {
        btnLaw.classList.toggle('hidden', !ownsLaw);
        const lCnt = document.getElementById('btn-law-cnt');
        if (lCnt && sel) lCnt.textContent = sel.isSwimming ? 'Đang bơi' : (isFreeTb1 ? '∞' : ((sel.lawAmmo || 0) <= 0 ? 'Hết đạn' : `x${sel.lawAmmo}`));
        btnLaw.disabled = !ownsLaw || !sel.alive || sel.isSwimming || (!isFreeTb1 && (sel.lawAmmo || 0) <= 0);
        btnLaw.dataset.lockReason = !sel ? '' : (sel.isSwimming ? 'Đang bơi không thể bắn LAW' : ((!isFreeTb1 && (sel.lawAmmo || 0) <= 0) ? 'Hết đạn LAW (dùng Tổ Tải Đạn [F] tiếp tế)' : ''));
    }
    if (isFreeTb1) {
        const _tmc = document.getElementById('btn-tandem-cnt'); if (_tmc) _tmc.textContent = '∞';
        const _mnc = document.getElementById('btn-mine-cnt'); if (_mnc) _mnc.textContent = '∞';
        const _s125c = document.getElementById('sup-s125-cnt'); if (_s125c) _s125c.textContent = '∞';
    }
    const _bm = document.getElementById('btn-mine');
    if (_bm) {
        _bm.classList.toggle('hidden', !ownsMine);
        const mCnt = document.getElementById('btn-mine-cnt');
        if (mCnt && sel) mCnt.textContent = sel.isSwimming ? 'Đang bơi' : (isFreeTb1 ? 'FREE' : ((sel.mines || 0) <= 0 ? 'Hết đạn' : `x${sel.mines}`));
        _bm.disabled = !ownsMine || !sel.alive || sel.isSwimming || (!isFreeTb1 && (sel.mines || 0) <= 0);
        _bm.dataset.lockReason = !sel ? '' : (sel.isSwimming ? 'Đang bơi không thể cài mìn' : ((!isFreeTb1 && (sel.mines || 0) <= 0) ? 'Đã cài hết mìn' : ''));
    }
    if (isFreeTb1 && sel && !sel.isVehicle) {
        const _bt = document.getElementById('btn-tandem');
        const _btc = document.getElementById('btn-tandem-cnt');
        if (_bt) { _bt.classList.remove('hidden'); _bt.disabled = !sel.alive || sel.isSwimming; _bt.dataset.lockReason = sel.isSwimming ? 'Đang bơi' : ''; }
        if (_btc) _btc.textContent = 'FREE';
    }
    const btnSwap = document.getElementById('btn-swap-weapon');
    if (btnSwap) btnSwap.classList.toggle('hidden', !isInf || !sel.weapons || sel.weapons.length < 2);

    // Weapons group stays visible for all infantry (hides only for vehicles)
    const wepTotal = !isInf ? 0 : ((sel.grenades || 0) + (sel.empGrenades || 0) + (ownsUgl ? (sel.uglAmmo || 0) : 0) + (ownsLaw ? (sel.lawAmmo || 0) : 0) + (ownsMine ? (sel.mines || 0) : 0));
    const grpWep = document.getElementById('btn-grp-weapons');
    if (grpWep) {
        grpWep.classList.toggle('hidden', !isInf);
        const gwc = document.getElementById('grp-weapons-cnt'); if (gwc) gwc.textContent = wepTotal;
        grpWep.classList.toggle('active-amber', activeHudTray === 'weapons' || state.targetingGrenade || state.targetingEmpGrenade || state.targetingUgl || state.targetingLaw || state.targetingTandem || state.targetingMine);
    }

    // Update Actions Group badge
    const grpAct = document.getElementById('btn-grp-actions');
    if (grpAct) {
        const gab = document.getElementById('grp-actions-badge');
        if (gab && sel) gab.textContent = sel.freeFireTarget ? '🔥' : (sel.stance === 'fire' ? '🎯' : '👁');
        grpAct.classList.toggle('active-emerald', activeHudTray === 'actions' || state.targetingSkill || state.targetingFreeFire);
    }

    // 2. EXPLICIT LOCK REASONS ON LOCKED BUTTONS ("Hồi 12s", "Đang bơi", "Cần gần tường"!)
    const skCdEl = document.getElementById('btn-skill-cd');
    const btnSk = document.getElementById('btn-skill');
    if (skCdEl && btnSk && sel) {
        if (!sel.alive) { skCdEl.textContent = 'Đã hy sinh'; btnSk.dataset.lockReason = 'Chiến sĩ đã hy sinh'; }
        else if (sel.isSwimming) { skCdEl.textContent = 'Đang bơi'; btnSk.dataset.lockReason = 'Đang bơi không thể dùng kỹ năng'; }
        else if (sel.skillCd > 0) { const s = Math.ceil(sel.skillCd); skCdEl.textContent = `Hồi ${s}s`; btnSk.dataset.lockReason = `Kỹ năng đang hồi (${s}s)`; }
        else { skCdEl.textContent = 'SẴN'; btnSk.dataset.lockReason = ''; }
    }
    const btnWall = document.getElementById('btn-wall-boost');
    const wallReason = document.getElementById('btn-wall-reason');
    if (btnWall && wallReason && sel) {
        const opp = (!sel.isVehicle && sel.alive && !sel.isSwimming && typeof findWallBoostOpportunity === 'function') ? findWallBoostOpportunity(sel) : null;
        btnWall.classList.toggle('hidden', !!sel.isVehicle);
        if (!sel.alive) { wallReason.textContent = 'Hy sinh'; wallReason.classList.remove('hidden'); btnWall.dataset.lockReason = 'Chiến sĩ đã hy sinh'; }
        else if (sel.isSwimming) { wallReason.textContent = 'Đang bơi'; wallReason.classList.remove('hidden'); btnWall.dataset.lockReason = 'Đang bơi không thể trèo tường'; }
        else if (!opp || (opp.mode !== 'vault' && opp.mode !== 'breach_roof')) {
            const rText = opp && opp.mode === 'need_buddy' ? 'Cần đồng đội' : (opp && opp.mode === 'fence_blocked' ? 'Dây thép gai' : (opp && opp.mode === 'landing_blocked' ? 'Bị chặn' : 'Cần gần tường'));
            wallReason.textContent = rText; wallReason.classList.remove('hidden'); btnWall.dataset.lockReason = 'Cần đứng gần tường (≤88m) và có đồng đội hỗ trợ';
        }
        else { wallReason.classList.add('hidden'); btnWall.dataset.lockReason = ''; }
    }
    applyWasdGroupUI();
    const btnFF = document.getElementById('btn-free-fire');
    const ffReason = document.getElementById('btn-ff-reason');
    if (btnFF) {
        btnFF.classList.toggle('hidden', controlMode === 'basic');
        btnFF.disabled = !sel.alive || sel.isSwimming;
        btnFF.classList.toggle('active-amber', !!state.targetingFreeFire || !!(sel && sel.freeFireTarget));
        if (ffReason) {
            if (sel && sel.isSwimming) { ffReason.textContent = '(Đang bơi)'; ffReason.classList.remove('hidden'); btnFF.dataset.lockReason = 'Đang bơi không thể bắn áp chế'; }
            else { ffReason.classList.add('hidden'); btnFF.dataset.lockReason = ''; }
        }
    }
    const btnMine = document.getElementById('btn-mine');
    if (btnMine) btnMine.classList.toggle('active-emerald', !!state.targetingMine);
        const btnBoost = document.getElementById('btn-wall-boost');
        if (btnBoost) {
            const bOpp = findWallBoostOpportunity(sel);
            const bReady = !!(bOpp && (bOpp.mode === 'vault' || bOpp.mode === 'breach_roof'));
            btnBoost.classList.toggle('active-amber', bReady);
            btnBoost.title = (bOpp && bOpp.mode === 'breach_roof')
                ? 'Phím B: Phá nóc nhà tuột xuống bên trong!'
                : 'Phím B: Công kênh vượt tường (cần đồng đội trong 155m & tường trong 88m)';
        }
    }

    const tBanner = document.getElementById('targeting-banner');
    if (state.targetingSkill || state.targetingGrenade || state.targetingEmpGrenade || state.targetingUgl || state.targetingFreeFire || state.targetingLaw || state.targetingTandem || state.targetingMine || state.targetingSupport || state.targetingTb1Battery) {
        tBanner.classList.remove('hidden');
        const tLbl = document.getElementById('targeting-label');
        if (state.targetingSupport === 'uav') tLbl.textContent = '🛸 ĐANG CHỌN VÙNG UAV';
        else if (state.targetingSupport === 'artillery') tLbl.textContent = '💥 ĐANG KHÓA TỌA ĐỘ PHÁO';
        else if (state.targetingSupport === 'cas') {
            const mMode = state.casLoadout || 'su30_bomb';
            const cMeta = getCasMeta(mMode);
            const samN = (state.samSites || []).filter(s => s.alive && !s.isTrainingSam).length;
            const pct = Math.round((cMeta.interceptChance || 0.5) * 100);
            tLbl.textContent = `✈️ ${cMeta.label}${samN > 0 ? ` • ⚠️ ${samN} SAM (${pct}% CHẶN)` : ' • ✅ 100%'}`;
        }
        else if (state.targetingTandem) tLbl.textContent = '🎯 ĐANG NGẮM CHỐNG TĂNG 2 TẦNG TANDEM (PHÁ ERA + DIỆT T-90 1 PHÁT!)';
        else if (state.targetingLaw) tLbl.textContent = '🚀 ĐANG NGẮM SÚNG CHỐNG TĂNG LAW (1 PHÁT — VỨT ỐNG)';
        else if (state.targetingMine) tLbl.textContent = '💣 Cài mìn công binh [M]';
        else if (state.targetingEmpGrenade) tLbl.textContent = '⚡ Ngắm lựu đạn EMP [Y]';
        else if (state.targetingUgl) tLbl.textContent = '💥 Phóng lựu 40mm SPL-40 [U]';
        else if (state.targetingFreeFire) tLbl.textContent = '🔥 Chọn hướng Bắn áp chế [Q]';
        else if (state.targetingGrenade) tLbl.textContent = '💣 Ngắm ném lựu đạn [G]';
        else if (sel) tLbl.textContent = `🎯 ĐANG NGẮM: ${sel.skillName.toUpperCase()}`;
    } else if (sel && sel.alive && sel.targetQueue && sel.targetQueue.length > 0) {
        tBanner.classList.remove('hidden');
                        if (state.targetingTb1Battery) lbl = `💥 NGẮM BẮN ${state.targetingTb1Battery.lbl} [Khu G]: Click mục tiêu bất kỳ trên bản đồ TB1 để khai hỏa đạn thật!`;
        document.getElementById('targeting-label').textContent = `🎯 THỨ TỰ BẮN (${sel.name}): ${sel.targetQueue.length} mục tiêu`;
    } else {
        tBanner.classList.add('hidden');
    }

    const instBanner = document.getElementById('instructor-banner'), tut = getTutorialStep();
    if (tut && !state.gameOver) {
        instBanner.classList.remove('hidden');
        document.getElementById('inst-step-badge').textContent = `BƯỚC ${tut.step}/4`;
        document.getElementById('inst-title').textContent = tut.title;
        document.getElementById('inst-desc').textContent = tut.desc;
        document.getElementById('inst-hint').textContent = tut.hint;
    } else instBanner.classList.add('hidden');
}

function formatTime(sec) { return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(Math.floor(sec % 60)).padStart(2, '0')}`; }

function showToast(msg, tone = 'amber') {
    const c = document.getElementById('toast-container');
    if (!c) return;
    const map = {
        amber: 'border-amber-500/60 text-amber-200 bg-black/85',
        emerald: 'border-emerald-500/60 text-emerald-200 bg-black/85',
        cyan: 'border-cyan-400/70 text-cyan-200 bg-black/85',
        red: 'border-red-500/70 text-red-200 bg-red-950/90'
    };
    // Deduplicate identical messages or repeated gunshot-triangulation alerts
    const normKey = msg.includes('định vị tiếng súng') ? 'triangulate_alert' : msg;
    for (const existing of Array.from(c.children)) {
        if (existing.dataset && existing.dataset.key === normKey) {
            existing.textContent = msg;
            existing.style.opacity = '1';
            if (existing._hideTimer) clearTimeout(existing._hideTimer);
            if (existing._rmTimer) clearTimeout(existing._rmTimer);
            existing._hideTimer = setTimeout(() => { existing.style.opacity = '0'; existing.style.transition = 'opacity 0.25s'; }, 1950);
            existing._rmTimer = setTimeout(() => existing.remove(), 2250);
            return;
        }
    }
    // Hard cap: max 2 toasts visible at once so battlefield sightlines stay clear
    while (c.children.length >= 2) c.firstElementChild.remove();

    const el = document.createElement('div');
    el.dataset.key = normKey;
    el.className = `toast-msg px-2.5 py-1 rounded-lg border text-[10.5px] sm:text-[11px] font-semibold shadow-lg text-center backdrop-blur-sm ${map[tone] || map.amber}`;
    el.textContent = msg;
    c.appendChild(el);
    el._hideTimer = setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.25s'; }, 1950);
    el._rmTimer = setTimeout(() => el.remove(), 2250);
}

// --- WIRE ALL UI BUTTONS ---
document.getElementById('btn-fab-play').addEventListener('click', togglePause);
document.getElementById('btn-toggle-obj').addEventListener('click', () => { objCollapsed = !objCollapsed; applyHudCollapse(); sfx.click(); });
document.getElementById('btn-toggle-map').addEventListener('click', () => { mapCollapsed = !mapCollapsed; applyHudCollapse(); sfx.click(); });
document.getElementById('btn-toggle-bottom-hud').addEventListener('click', () => { bottomCollapsed = !bottomCollapsed; applyHudCollapse(); sfx.click(); });
document.getElementById('btn-zoom-in').addEventListener('click', () => { zoomAt(window.innerWidth / 2, window.innerHeight / 2, 1.22); sfx.click(); });
document.getElementById('btn-zoom-out').addEventListener('click', () => { zoomAt(window.innerWidth / 2, window.innerHeight / 2, 0.82); sfx.click(); });
document.getElementById('btn-zoom-reset').addEventListener('click', () => { resetCamera(false); sfx.click(); });
document.getElementById('btn-focus-lz').addEventListener('click', () => { if (!state) return; const ex = state.mission.extraction; camera.x = ex.x; camera.y = ex.y; clampCamera(); sfx.click(); showToast('📍 Đã đưa góc nhìn tới Điểm rút quân!', 'emerald'); });
document.getElementById('btn-speed').addEventListener('click', () => { if (!state) return; state.speed = state.speed === 1 ? 2 : 1; document.getElementById('btn-speed').textContent = `${state.speed}x`; sfx.click(); });
document.getElementById('btn-sound').addEventListener('click', (e) => { sfx.enabled = !sfx.enabled; e.currentTarget.textContent = sfx.enabled ? '🔊' : '🔇'; });
document.getElementById('btn-restart').addEventListener('click', () => { sfx.click(); loadMission(currentMissionIdx, state.squad.map(u => u.id), state.fogEnabled); });
document.getElementById('btn-campaign-menu').addEventListener('click', () => { if (state) state.paused = true; updateHUD(); document.getElementById('modal-dossier').classList.remove('hidden'); sfx.click(); });
document.getElementById('btn-close-dossier').addEventListener('click', () => { document.getElementById('modal-dossier').classList.add('hidden'); sfx.click(); });
document.getElementById('btn-show-controls').addEventListener('click', () => { document.getElementById('controls-guide-box').classList.toggle('hidden'); sfx.click(); });
document.getElementById('btn-toggle-quickstart').addEventListener('click', () => {
    const body = document.getElementById('quickstart-body');
    const btn = document.getElementById('btn-toggle-quickstart');
    const hidden = body.classList.toggle('hidden');
    btn.textContent = hidden ? 'Xem chi tiết & Kỹ năng ▼' : 'Thu gọn ▲';
    sfx.click();
});
document.getElementById('btn-start-bootcamp').addEventListener('click', () => {
    sfx.click();
    const tutIdx = MISSIONS.findIndex(m => m.isSpotlightTutorial);
    document.getElementById('modal-dossier').classList.add('hidden');
    loadMission(tutIdx >= 0 ? tutIdx : 0);
});
const btnStartTb1 = document.getElementById('btn-start-tb1');
if (btnStartTb1) btnStartTb1.addEventListener('click', () => {
    sfx.init(); sfx.click();
    const tb1Idx = MISSIONS.findIndex(m => m.isTrainingRange);
    document.getElementById('modal-dossier').classList.add('hidden');
    loadMission(tb1Idx >= 0 ? tb1Idx : 1, ['leader', 'sniper', 'demo', 'comms', 'medic', 'scout']);
    showToast('🎯 Đã vào Trường bắn Quốc gia TB1! Hãy hành quân tới Trạm Cấp Phát Vũ Khí (ngay phía Bắc Bãi xe) để đổi súng & trang bị!', 'emerald');
});
document.getElementById('btn-skip-to-op01').addEventListener('click', () => { sfx.init(); sfx.click(); const i1 = MISSIONS.findIndex(m => m.id === 1); openDeployModal(i1 >= 0 ? i1 : 2); });
document.getElementById('btn-toggle-inst').addEventListener('click', () => { instCollapsed = !instCollapsed; document.getElementById('inst-body').classList.toggle('hidden', instCollapsed); document.getElementById('btn-toggle-inst').textContent = instCollapsed ? '▼' : '▲'; sfx.click(); });
document.getElementById('btn-close-tooltip').addEventListener('click', (e) => { e.stopPropagation(); hideUnitTooltip(); sfx.click(); });

document.getElementById('diff-normal').addEventListener('click', () => setDifficulty('normal'));
document.getElementById('diff-hard').addEventListener('click', () => setDifficulty('hard'));
document.getElementById('diff-nightmare').addEventListener('click', () => setDifficulty('nightmare'));

document.getElementById('btn-sup-uav').addEventListener('click', () => toggleSupportTargeting('uav'));
document.getElementById('btn-sup-artillery').addEventListener('click', () => toggleSupportTargeting('artillery'));
document.getElementById('btn-sup-cas').addEventListener('click', () => toggleSupportTargeting('cas'));
const btnS125El = document.getElementById('btn-sup-s125');
if (btnS125El) btnS125El.addEventListener('click', () => toggleSupportTargeting('s125'));

document.getElementById('btn-stance-toggle').addEventListener('click', () => {
    const u = getSelectedUnit();
    if (!u || !u.alive) return;
    setSelectedStance(u.stance === 'fire' ? 'stealth' : 'fire');
});
document.getElementById('btn-cancel-targeting').addEventListener('click', () => {
    if (!state) return;
    if (state.targetingSkill || state.targetingGrenade || state.targetingEmpGrenade || state.targetingUgl || state.targetingFreeFire || state.targetingLaw || state.targetingTandem || state.targetingMine || state.targetingSupport) {
        state.targetingSkill = false;
        state.targetingGrenade = false;
        state.targetingEmpGrenade = false;
        state.targetingUgl = false;
        state.targetingFreeFire = false;
        state.targetingLaw = false;
        state.targetingTandem = false;
        state.targetingMine = false;
        state.targetingSupport = null;
    } else {
        const sel = getSelectedUnit();
        if (sel) sel.targetQueue = [];
    }
    sfx.click();
    updateHUD();
});
document.getElementById('btn-skill').addEventListener('click', activateSelectedSkill);
document.getElementById('btn-grenade').addEventListener('click', toggleGrenadeTargeting);
const _btnFaEl = document.getElementById('btn-first-aid');
if (_btnFaEl) _btnFaEl.addEventListener('click', useFirstAidKit);
function syncDeployFirstAidUI() {
    profile.loadout = profile.loadout || {};
    if (typeof profile.loadout.firstAidPerUnit !== 'number') profile.loadout.firstAidPerUnit = 1;
    const v = Math.max(0, Math.min(2, Math.round(profile.loadout.firstAidPerUnit)));
    [0, 1, 2].forEach(n => {
        const b = document.getElementById(`btn-dep-fa-${n}`);
        if (!b) return;
        b.classList.toggle('active-emerald', n === v);
        b.classList.toggle('text-rose-200', n === v);
    });
    const desc = document.getElementById('dep-fa-desc');
    if (desc) {
        if (v === 0) desc.innerHTML = '<b>0 túi</b>: <b>100% tốc độ</b> • <b>100% đạn</b> • Nhặt vũ khí địch tự do (phụ thuộc <b>Quân Y</b> khi bị thương).';
        else if (v === 1) desc.innerHTML = '<b>1 túi/lính</b>: Hồi <b>75% HP</b> • <span class="text-amber-300">-10% tốc độ chạy</span> • <span class="text-amber-300">-20% đạn</span> • <span class="text-rose-300">Không nhặt được súng khi còn túi</span>.';
        else desc.innerHTML = '<b>2 túi/lính (tối đa)</b>: 2× hồi <b>75% HP</b> • <span class="text-rose-300">-18% tốc độ chạy</span> • <span class="text-rose-300">-35% đạn</span> • <span class="text-rose-300">Không nhặt được súng khi còn túi</span>.';
    }
}
[0, 1, 2].forEach(n => {
    const b = document.getElementById(`btn-dep-fa-${n}`);
    if (b) b.addEventListener('click', () => {
        profile.loadout = profile.loadout || {};
        profile.loadout.firstAidPerUnit = n;
        if (typeof saveProfile === 'function') saveProfile();
        syncDeployFirstAidUI();
        if (typeof sfx !== 'undefined' && sfx.click) sfx.click();
    });
});
syncDeployFirstAidUI();
document.getElementById('btn-law').addEventListener('click', toggleLawTargeting);
const btnTanClick = document.getElementById('btn-tandem'); if (btnTanClick) btnTanClick.addEventListener('click', toggleTandemTargeting);
document.getElementById('btn-mine').addEventListener('click', toggleMineTargeting);
document.getElementById('btn-emp-grenade').addEventListener('click', toggleEmpGrenadeTargeting);
document.getElementById('btn-ugl').addEventListener('click', toggleUglTargeting);
document.getElementById('btn-free-fire').addEventListener('click', toggleFreeFireTargeting);

// --- 3-GROUP POP-UP TRAYS + LONG-PRESS BUTTON TOOLTIP + CONTEXTUAL SITUATION BUBBLE ---
let activeHudTray = null; // 'actions' | 'weapons' | 'support' | null
function setHudTray(trayName) {
    activeHudTray = (activeHudTray === trayName) ? null : trayName;
    ['actions', 'weapons', 'support'].forEach(k => {
        const el = document.getElementById('tray-' + k);
        if (el) el.classList.toggle('hidden', activeHudTray !== k);
    });
    updateHUD();
}
function closeHudTrays() {
    if (!activeHudTray) return;
    activeHudTray = null;
    ['actions', 'weapons', 'support'].forEach(k => {
        const el = document.getElementById('tray-' + k);
        if (el) el.classList.add('hidden');
    });
    updateHUD();
}
document.getElementById('btn-grp-actions').addEventListener('click', () => { sfx.init(); sfx.click(); setHudTray('actions'); });
document.getElementById('btn-grp-weapons').addEventListener('click', () => { sfx.init(); sfx.click(); setHudTray('weapons'); });
document.getElementById('btn-grp-support').addEventListener('click', () => { sfx.init(); sfx.click(); setHudTray('support'); });
// Auto-close open tray after clicking an item inside any tray
['tray-actions', 'tray-weapons', 'tray-support'].forEach(tid => {
    const tEl = document.getElementById(tid);
    if (tEl) tEl.addEventListener('click', (ev) => {
        if (ev.target && ev.target.closest('button')) setTimeout(closeHudTrays, 40);
    });
});

// Long-Press (420ms) Tooltip for ALL HUD buttons!
(function initLongPressTooltips() {
    const tipBox = document.getElementById('hud-btn-tooltip');
    const tTitle = document.getElementById('hbt-title');
    const tKey = document.getElementById('hbt-key');
    const tDesc = document.getElementById('hbt-desc');
    const tLock = document.getElementById('hbt-lock');
    if (!tipBox) return;
    let pressTimer = null, longPressed = false;
    const showBtnTip = (btn) => {
        const desc = btn.getAttribute('data-tip');
        if (!desc) return;
        tTitle.textContent = btn.textContent.trim().replace(/\s+/g, ' ');
        const k = btn.getAttribute('data-key') || '';
        tKey.textContent = k ? `[${k}]` : '';
        tKey.classList.toggle('hidden', !k);
        tDesc.textContent = desc;
        const lockR = btn.dataset.lockReason || '';
        if (lockR) { tLock.textContent = `🔒 ${lockR}`; tLock.classList.remove('hidden'); }
        else { tLock.classList.add('hidden'); }
        const r = btn.getBoundingClientRect();
        tipBox.classList.remove('hidden');
        const tw = tipBox.offsetWidth || 240, th = tipBox.offsetHeight || 72;
        const left = Math.max(10, Math.min(window.innerWidth - tw - 10, r.left + r.width / 2 - tw / 2));
        const top = Math.max(10, r.top - th - 10);
        tipBox.style.left = `${left}px`;
        tipBox.style.top = `${top}px`;
    };
    const hideBtnTip = () => {
        if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; }
        tipBox.classList.add('hidden');
    };
    const isCoarsePointer = () => !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    // Chặn lan sự kiện chạm/chuột từ HUD xuống canvas để không kích hoạt di chuyển ngoài ý muốn!
    const hudWrap = document.getElementById('squad-hud-container');
    if (hudWrap) {
        ['mousedown', 'touchstart', 'pointerdown'].forEach(evt => {
            hudWrap.addEventListener(evt, (ev) => { ev.stopPropagation(); }, { passive: true });
        });
    }
    document.querySelectorAll('#squad-hud-container .hud-btn[data-tip]').forEach(btn => {
        // Desktop hover tooltip (mouseenter / mouseleave)
        btn.addEventListener('mouseenter', () => { if (!isCoarsePointer()) showBtnTip(btn); });
        btn.addEventListener('mouseleave', () => { if (!isCoarsePointer()) hideBtnTip(); });
        // Mobile / touch long-press tooltip (420ms)
        btn.addEventListener('pointerdown', (ev) => {
            if (ev.pointerType !== 'touch' && !isCoarsePointer()) return;
            longPressed = false;
            pressTimer = setTimeout(() => { longPressed = true; showBtnTip(btn); }, 420);
        });
        btn.addEventListener('pointerup', () => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } if (longPressed) setTimeout(hideBtnTip, 1800); });
        btn.addEventListener('pointercancel', hideBtnTip);
        btn.addEventListener('pointerleave', () => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } });
        btn.addEventListener('click', (ev) => { if (longPressed) { ev.preventDefault(); ev.stopImmediatePropagation(); longPressed = false; } }, true);
    });
    window.addEventListener('pointerdown', (ev) => {
        if (!ev.target.closest('#squad-hud-container')) { hideBtnTip(); closeHudTrays(); }
    });
})();

// Contextual Situation Bubble (Floating Tappable Suggestion right above selected operator!)
let currentCtxAction = null;
const ctxBubbleEl = document.getElementById('ctx-action-bubble');
const ctxBubbleTxt = document.getElementById('ctx-action-text');
if (ctxBubbleEl) {
    ctxBubbleEl.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (!currentCtxAction) return;
        sfx.init(); sfx.click();
        const sel = getSelectedUnit();
        if (!sel || !sel.alive) return;
        if (currentCtxAction.type === 'wall') attemptWallBoostOrRoofBreach(sel);
        else if (currentCtxAction.type === 'barrel') toggleGrenadeTargeting();
        else if (currentCtxAction.type === 'emp') toggleEmpGrenadeTargeting();
        else if (currentCtxAction.type === 'loot' && currentCtxAction.drop) equipLootDrop(sel, currentCtxAction.drop);
        else if (currentCtxAction.type === 'nest' && currentCtxAction.nest) {
            sel.waypoints = [{ x: currentCtxAction.nest.x, y: currentCtxAction.nest.y }];
            showToast(`🔫 ${sel.name} đang chạy tới vận hành ${currentCtxAction.nest.label}!`, 'emerald');
        }
    });
}

let lastCtxBubbleScanTs = 0;
if (ctxBubbleEl) {
    ['mousedown', 'touchstart', 'pointerdown'].forEach(evt => {
        ctxBubbleEl.addEventListener(evt, (ev) => { ev.stopPropagation(); }, { passive: true });
    });
}
function updateContextualActionBubble() {
    const menuOpen = ['modal-dossier', 'modal-deploy', 'modal-armory', 'modal-end']
        .some(id => { const el = document.getElementById(id); return el && !el.classList.contains('hidden'); });
    const isTargeting = !!(state && (state.targetingSkill || state.targetingGrenade || state.targetingEmpGrenade || state.targetingUgl || state.targetingLaw || state.targetingTandem || state.targetingMine || state.targetingFreeFire || state.targetingSupport));
    if (!ctxBubbleEl || !state || menuOpen || isTargeting) {
        if (ctxBubbleEl) ctxBubbleEl.classList.add('hidden');
        return;
    }
    const sel = getSelectedUnit();
    if (!sel || !sel.alive || sel.isVehicle || sel.isSwimming) {
        ctxBubbleEl.classList.add('hidden'); currentCtxAction = null; return;
    }
    // BƯỚC 6: Giới hạn quét findWallBoostOpportunity & tình huống tối đa ~6 lần/giây (mỗi 165ms)!
    const nowTs = performance.now();
    if (nowTs - lastCtxBubbleScanTs >= 165) {
        lastCtxBubbleScanTs = nowTs;
        const isTouch = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
        const hk = (k) => isTouch ? '' : ` [${k}]`;
        let suggestion = null;
        if (typeof findWallBoostOpportunity === 'function') {
            const opp = findWallBoostOpportunity(sel);
            if (opp && (opp.mode === 'vault' || opp.mode === 'breach_roof')) {
                suggestion = { type: 'wall', text: (opp.mode === 'breach_roof' ? '💥 Phá nóc xuống?' : '🧗 Leo tường?') + hk('B') };
            }
        }
        if (!suggestion) {
            const drop = (state.lootDrops || []).find(d => !d.pickedWeapon && dist(sel.x, sel.y, d.x, d.y) <= 70);
            if (drop) suggestion = { type: 'loot', text: `🔫 Nhặt ${drop.short || 'súng địch'}?` + hk('R'), drop };
        }
        if (!suggestion && !sel.mannedNestId) {
            const nest = (state.mgNests || []).find(n => !n.gunnerId && dist(sel.x, sel.y, n.x, n.y) > 38 && dist(sel.x, sel.y, n.x, n.y) <= 125);
            if (nest) suggestion = { type: 'nest', text: '🔫 Vào ụ 12.7mm?', nest };
        }
        if (!suggestion && (sel.empGrenades || 0) > 0) {
            const tech = state.enemies.find(e => e.alive && (e.role === 'turret' || e.role === 'robodog') && (!e.empTimer || e.empTimer <= 0) && dist(sel.x, sel.y, e.x, e.y) <= 230 && isPointRevealed(e.x, e.y, e.intelTimer));
            if (tech) suggestion = { type: 'emp', text: '⚡ Ném EMP tắt Robot/Ụ súng?' + hk('Y') };
        }
        if (!suggestion && (sel.grenades || 0) > 0) {
            const brl = (state.barrels || []).find(b => !b.exploded && dist(sel.x, sel.y, b.x, b.y) <= 220 && state.enemies.some(e => e.alive && dist(e.x, e.y, b.x, b.y) <= 130));
            if (brl) suggestion = { type: 'barrel', text: '💥 Ném lựu đạn vào thùng nổ?' + hk('G') };
        }
        currentCtxAction = suggestion;
        if (suggestion) ctxBubbleTxt.textContent = suggestion.text;
    }
    if (!currentCtxAction) {
        ctxBubbleEl.classList.add('hidden'); return;
    }
    const vw = window.innerWidth, vh = window.innerHeight;
    const sx = (sel.x - camera.x) * camera.zoom + vw / 2;
    const sy = (sel.y - camera.y) * camera.zoom + vh / 2 - 34 * camera.zoom;
    if (sx < 40 || sx > vw - 40 || sy < 56 || sy > vh - 110) {
        ctxBubbleEl.classList.add('hidden'); return;
    }
    ctxBubbleEl.style.left = `${Math.round(sx)}px`;
    ctxBubbleEl.style.top = `${Math.round(sy)}px`;
    ctxBubbleEl.classList.remove('hidden');
}
window.addEventListener('keyup', (e) => {
    if (e.key === 'Shift') wasdKeys.shift = false;
    const k = (e.key || '').toLowerCase();
    if (k === 'w') { wasdKeys.w = false; driveKeys.up = false; }
    else if (k === 's') { wasdKeys.s = false; driveKeys.down = false; }
    else if (k === 'a') { wasdKeys.a = false; driveKeys.left = false; }
    else if (k === 'd') { wasdKeys.d = false; driveKeys.right = false; }
    if (e.key === 'ArrowUp') driveKeys.up = false;
    else if (e.key === 'ArrowDown') driveKeys.down = false;
    else if (e.key === 'ArrowLeft') driveKeys.left = false;
    else if (e.key === 'ArrowRight') driveKeys.right = false;
});
window.addEventListener('blur', () => {
    wasdKeys.w = wasdKeys.a = wasdKeys.s = wasdKeys.d = wasdKeys.shift = false;
    wasdMouseFire = false;
    driveKeys.up = driveKeys.down = driveKeys.left = driveKeys.right = false;
});
const btnVehTog = document.getElementById('btn-vehicle-toggle');
if (btnVehTog) btnVehTog.addEventListener('click', toggleBoardNearestVehicle);
[0, 1, 2].forEach(wi => { const wb = document.getElementById(`btn-veh-w${wi}`); if (wb) wb.addEventListener('click', () => setVehicleWeaponIdx(wi)); });
const btnVehFire = document.getElementById('btn-veh-fire');
if (btnVehFire) btnVehFire.addEventListener('click', toggleVehManualFire);
const btnVehCam = document.getElementById('btn-veh-cam-lock');
if (btnVehCam) btnVehCam.addEventListener('click', () => {
    if (!state) return;
    state.vehCamLock = !state.vehCamLock;
    sfx.click();
    showToast(state.vehCamLock ? '🎥 Đã BẬT cố định camera bám theo xe thiết giáp!' : '🎥 Đã TẮT khóa camera — bạn có thể kéo xem bản đồ tự do.', 'cyan');
    updateHUD();
});
const btnTb1Vi = document.getElementById('btn-tb1-veh-info');
if (btnTb1Vi) btnTb1Vi.addEventListener('click', () => {
    const card = document.getElementById('tb1-veh-info-card');
    if (card && !card.classList.contains('hidden') && tb1VehInfoPinned) { closeTb1VehicleInfoCard(); sfx.click(); }
    else {
        const av = getActivePlayerVehicle();
        sfx.click();
        renderTb1VehicleInfoCard(av ? av.id : 'tb1_xcb01', true);
    }
});
const btnTb1Ui = document.getElementById('btn-tb1-uav-info');
if (btnTb1Ui) btnTb1Ui.addEventListener('click', () => {
    const card = document.getElementById('tb1-uav-info-card');
    if (card && !card.classList.contains('hidden') && tb1UavInfoPinned) { closeTb1UavInfoCard(); sfx.click(); }
    else { sfx.click(); renderTb1UavInfoCard('ex_vcmb', true); }
});
const btnCloseTb1Ui = document.getElementById('btn-close-tb1-uav-info');
if (btnCloseTb1Ui) btnCloseTb1Ui.addEventListener('click', () => { closeTb1UavInfoCard(); sfx.click(); });
const TB1_BANTER_BY_ROLE = {
    guard: [
        ['Trời Lục Ngạn hôm nay mát thật, anh em tập bắn sung quá!', 'Chuẩn luôn, bắn thử pháo Khu G nghe đã tai lắm đồng chí!'],
        ['Đêm nay gác 2 người có đèn pin soi đỡ lạnh hẳn!', 'Nhớ cẩn thận đừng để đèn chiếu nhầm mắt anh em nhé haha!'],
        ['Vừa thấy xe XCB-01 lội sông Lục Nam mượt như tàu ngầm!', 'Tí tôi lái T-90S thử húc hàng rào thép gai xem sao!'],
        ['Tập xong ghé quán cà phê ngụy trang bên sông làm ly phin nhé!', 'Nhất trí! Làm thêm con cá sông nướng nữa thì hết bài!'],
        ['Tuyệt đối đừng bắn nhầm vào Đài Chỉ Huy kẻo Kiểm soát Quân sự ra bế đấy!', 'Haha yên tâm, có khung đỏ cảnh báo rõ mồn một rồi!'],
        ['Nghe nói hôm nay Chỉ huy đi kiểm tra bất chợt các chốt đấy!', 'Tác phong lúc nào cũng chỉnh tề, kiểm tra lúc nào cũng đạt chuẩn!'],
        ['Cắt rào thép gai bằng kìm mất gần 2 giây, còn lái thiết giáp húc phát bay luôn!', 'Đúng chất binh chủng hợp thành, bộ binh đi sau xe tăng là quá sướng!'],
        ['Đứng dưới tán cây với lưới chống UAV kín thật, nhìn từ trên xuống không thấy gì!', 'Chuẩn ngụy trang thao trường, địch dùng UAV trinh sát cũng bó tay!'],
        ['Khu Biệt Thự Chỉ Huy đêm nay đèn sáng trưng, cây xanh mát mắt ghê!', 'Bên ngoài có tường đá, bao cát, thép gai và 5 tổ tuần tra 24/7 luôn!'],
        ['Cọc tiêu đường cua Slalom đêm nay nhấp nháy đẹp như sân bay ấy nhỉ!', 'Lái Stryker ôm cua ban đêm bật đèn pha đôi nhìn cực kỳ đã mắt!'],
        ['Bia T-90M giờ lắp giáp ERA 2 lớp, ném lựu đạn với SPL-40 gãi ngứa luôn!', 'Phải lôi đạn 2 tầng Tandem hoặc gọi TOS-1A mới xuyên ngọt được!'],
        ['Trạm gác 3 người ở góc Đông Nam với Tây Bắc chân núi mới xây nhìn chắc chắn ghê!', 'Đủ hầm hào zic-zac, bao cát 2 lớp, lưới ngụy trang với dây thép gai, đúng sách giáo khoa!'],
        ['Đèn pha phía Đông Bắc ở bãi bom F2 với pháo F1 sáng rực cả một góc trời!', 'Đêm nay tuần tra đỡ sợ lạc đường rồi, sáng trưng như ban ngày!']
    ],
    cook: [
        ['Bếp Hoàng Cầm không khói chuẩn bài, cơm nóng canh cá sắp xong!', 'Nghe mùi thơm từ đầu bãi bắn rồi anh nuôi ơi!'],
        ['Rau cải trên Núi Đá Tăng Gia hôm nay xanh mướt luôn!', 'Tập CQB xong cả tiểu đội qua xin thêm bát canh nhé!'],
        ['Cà phê phin đậm đà pha dưới lưới chống UAV, uống tỉnh táo hẳn!', 'Cho đội tôi 6 ly ít đường để đi bắn tập đêm nhé!'],
        ['Chiều nay chiến sĩ câu được mẻ cá to ở sông Lục Nam đấy!', 'Tuyệt vời, cải thiện bữa tối cho anh em đỡ mệt!'],
        ['Trời tối lạnh có đống củi sưởi ấm ngay cạnh bếp, anh em ghé hơ tay nhé!', 'Ấm áp quá, có nồi cháo đêm cho các tổ gác nữa thì nhất!'],
        ['Vừa hái thêm mớ rau muống trên đồi chắn đạn xuống luộc chấm mắm tỏi!', 'Đỉnh cao tăng gia sản xuất, ăn khỏe mới leo nổi Đỉnh 500m!'],
        ['Lính tăng Khu D vừa báo trưa nay ăn thêm 2 nồi cơm vì đánh lái T-90S tốn sức quá!', 'Cứ yên tâm, cơm dẻo thịt kho tàu lúc nào cũng dư cho anh em!']
    ],
    tech: [
        ['Vừa hiệu chỉnh xong tổ hợp VCM-B tầm bắn 1.000km, nét căng!', 'Hàng Viettel tự chủ nhìn dàn 4 ống phóng 8×8 mê thật sự!'],
        ['UAV VU-MALE với VU-C2 kiểm tra datalink ổn định 100%!', 'Mấy con Heron 1 với MQ-9 đỗ cạnh cũng hoành tráng quá!'],
        ['Động cơ T-90S với Stryker vừa bảo dưỡng, chạy đường cua Slalom bao êm!', 'Cảm ơn tổ kỹ thuật, tí tôi test luôn bài leo núi 500m!'],
        ['Trực thăng Ka-28 săn ngầm cánh quạt đồng trục gọn thật đấy!', 'Đúng chất Hải quân, đỗ vừa khít boong tàu hộ vệ luôn!'],
        ['Trạm Radar Khu G bắt sóng nét căng, không lọt một chiếc UAV nào!', 'Có S-125 với Radar trực chiến thì bầu trời TB1 an toàn tuyệt đối!'],
        ['Vừa kiểm tra xong máy bay mô hình C-295M, cửa đổ bộ mở mượt rồi!', 'Tí đội tôi vào đánh bài chống khủng bố CQB trên khoang máy bay!'],
        ['Chú ý: muốn xem thông số kỹ thuật UAV, VCM-B hay Ka-28 cứ rê chuột lên là hiện!', 'Tiện thật, có đủ nguồn công khai rõ ràng để anh em học thuộc!'],
        ['Đôi mắt đỏ Shtora-1 trên T-90S vừa bật thử ở Khu D, ban đêm nhìn ngầu cháy máy!', 'Đèn gây nhiễu hồng ngoại đỏ rực thế kia tên lửa chống tăng nhìn phát khớp luôn!']
    ],
    logistics: [
        ['Đạn 155mm, BM-21 với TOS-1A đã chất đầy ụ pháo Khu G rồi!', 'Quá đã, tí cả đội xuống Khu G kéo cò bắn loạt luôn!'],
        ['Trạm Vũ Khí có đủ STV-380, AK-47M, ACOG... đổi miễn phí tại chỗ!', 'Tiện thật, đỡ phải thoát ra màn hình chọn đội hình!'],
        ['Vừa cho cá ăn trên ao tăng gia xong, cá lớn nhanh lắm!', 'Núi chắn đạn vừa an toàn vừa có rau sạch cá tươi, đỉnh cao!'],
        ['HIMARS bắn đạn dẫn đường GPS chính xác từng mét một đấy!', 'Gọi cả B-2 Spirit, B-52 lẫn Tu-160 trên TB1 cũng miễn phí 0 đồng, sướng thật!'],
        ['Bao cát quanh 4 ụ pháo Khu G mới đắp thêm lớp thứ 2, siêu chắc chắn!', 'Thêm lưới ngụy trang chống UAV phía trên nữa nhìn y như trận địa thật!'],
        ['Nhớ cân nhắc số Túi Cứu Thương khi ra chiến dịch nhé — mang 2 túi nặng chạy chậm với ít đạn hơn đấy!', 'Chuẩn luôn, phải có Quân Y đi kèm thì anh em mới nhẹ người nhặt súng địch được!']
    ],
    at_trainee: [
        ['Kính ngắm PGO-7 căn chuẩn tốc độ bia chạy ray rồi — quả B41 này chắc chắn trúng giữa thân!', 'Đỉnh cao xạ thủ chống tăng! Chú ý vùng phụt lửa phía sau bệ bắn nhé!'],
        ['Bắn đón bia xe tăng di động sướng hơn bia cố định nhiều, nổ nghe rung cả mặt đất!', 'Cứ đà này ra chiến trường gặp thiết giáp địch là 1 phát gọn luôn!']
    ],
    at_target_setter: [
        ['Hai anh em kỹ thuật túc trực ở hai hầm tời, bắn hỏng hết 2 bia xe tăng là chạy ra thay ngay!', 'Quá chuyên nghiệp, vừa đảm bảo an toàn vừa cho xạ thủ B41 tập liên tục!'],
        ['Mấy tấm bia thép xe tăng bị B41 thổi bay khét lẹt — thay tấm mới vào ray ngay đây!', 'Cố lên tổ kỹ thuật, xong nhớ rút hẳn vào hầm tời trước khi mở lại cờ bắn nhé!']
    ],
    medic_drill: [
        ['Ga-rô cầm máu động mạch nhớ ghi rõ giờ đặt lên trán thương binh kẻo hoại tử chi!', 'Rõ đồng chí! Em đang băng ép cố định rất chắc tay rồi!'],
        ['Ép tim ngoài lồng ngực nhịp 30:2 đều tay — giữ vững 10 phút vàng cứu sống đồng đội!', 'Thấy thao tác quân y dã chiến bài bản thế này anh em ra trận yên tâm hẳn!'],
        ['Cố định nẹp gỗ trước khi đặt thương binh lên cáng kẻo xóc dọc đường tải thương!', 'Chuẩn quy trình quân y, nhìn chuyên nghiệp không khác gì bệnh viện dã chiến!']
    ],
    stretcher_lead: [
        ['Hai anh em chạy đều bước, giữ cáng thăng bằng để đưa thương binh vào xe cứu thương UAZ!', 'Khỏe thật sự, vác cáng chạy cả vòng bãi mà bước chân vẫn cực kỳ chắc!'],
        ['Tổ tải thương báo cáo: đã chuyển an toàn thương binh giả định tới cửa xe UAZ-452!', 'Tuyệt vời! Tốc độ cấp cứu chiến thương nhanh thế này thì tỷ lệ sống sót cực cao!'],
        ['Tập tải thương ban đêm khó hơn ban ngày nhiều, phải phối hợp nhịp bước thật ăn ý!', 'Cố lên tổ tải thương! Đèn Trạm Quân Y và xe UAZ đã bật sáng trưng hỗ trợ rồi!']
    ],
    medic: [
        ['Trạm Quân Y dã chiến trực 24/7, anh em tập chú ý đừng để ù tai nặng nhé!', 'Cảm ơn quân y, có đồng chí trực là cả đội yên tâm tập luyện!'],
        ['Bắn pháo hay đặt mìn nhớ đứng xa sóng xung kích chút nha!', 'Rõ rồi đồng chí, an toàn thao trường là trên hết!'],
        ['Ngồi trong cabin xe thiết giáp giảm được tới 65% chấn động ù tai đấy!', 'Thảo nào lái BMP-1 với T-90S bắn pháo gần nghe êm hơn hẳn!'],
        ['Cần hồi đầy 100% máu và nạp đạn cứ ghé Trạm Vũ Khí hoặc gọi Quân Y nhé!', 'Nhớ rồi đồng chí, cảm ơn tổ quân y nhiều!'],
        ['Túi cứu thương cá nhân chỉ cứu nguy lúc khẩn cấp, còn hồi phục cả đội vẫn phải trông vào Quân Y!', 'Chuẩn không cần chỉnh, mang nhiều túi vừa nặng vừa không nhặt được súng địch!']
    ],
    commander: [
        ['Thao trường đổ mồ hôi, chiến trường bớt đổ máu — anh em cố gắng nhé!', 'Rõ thưa Chỉ huy! Toàn đội quyết tâm hoàn thành xuất sắc bài tập!'],
        ['Nhớ hiệp đồng chặt giữa trinh sát UAV, bộ binh CQB, thiết giáp và pháo binh!', 'Tuân lệnh Chỉ huy! Đội hình đang phối hợp rất nhịp nhàng!'],
        ['Gác đêm nhớ đi cặp 2 người, giữ ấm và tuyệt đối đảm bảo an toàn vũ khí!', 'Rõ thưa đồng chí! Các chốt gác đều chấp hành nghiêm quy định!'],
        ['Anh em tập xong nhớ qua Bếp Hoàng Cầm ăn cơm nóng và nghỉ ngơi đầy đủ!', 'Cảm ơn sự quan tâm của Thủ trưởng ạ!'],
        ['Học viên các trường sĩ quan ra TB1 thực tập lần này tiếp thu rất nhanh!', 'Thấy trực tiếp khí tài thật và bắn đạn thật nên anh em hào hứng lắm Thủ trưởng!'],
        ['Khu Phòng Hóa, Trường Bắn Bộ Binh và Bãi Lái Tăng Khu D hôm nay vận hành rất nhịp nhàng!', 'Mọi đơn vị đều bám sát giáo án và giữ tuyệt đối an toàn thao trường!']
    ],
    swimmer: [
        ['Nước sông Lục Nam mát thật, bơi xong 2 vòng tỉnh cả người!', 'Cố lên đồng chí, nhớ để ý mấy con cá mập ở khúc sông sâu nhé haha!'],
        ['HLV bắt bơi ếch 500m mang bao gạo mà tôi bơi ngon ơ!', 'Đỉnh quá, đúng chuẩn thể lực bộ đội đặc công nước luôn!'],
        ['Bơi xong tôi lên khu cắm trại làm ly cà phê nóng cho ấm bụng!', 'Chuẩn bài, lửa trại bên kia đang cháy ấm lắm rồi!'],
        ['Có phao cam quân dụng đeo hông nên mấy bạn mới tập bơi cũng tự tin hẳn!', 'Cứ đều tay nhịp thở là tuần sau bơi vượt sông băng băng ngay!']
    ],
    comms: [
        ['Tín hiệu liên lạc toàn Trường bắn TB1 thông suốt 100%!', 'Tuyệt vời, vậy gọi chi viện pháo binh và không quân bao chuẩn xác!'],
        ['Đang cập nhật tọa độ mục tiêu Khu F1 và Khu F2 về Sở Chỉ Huy!', 'Nhận rõ! Đội trinh sát sẽ tiếp tục đánh dấu mục tiêu!'],
        ['Kênh radio dẫn bắn Trường Bắn Bộ Binh với Đài Chỉ Huy vừa đồng bộ xong!', 'Rõ! Nghe lệnh ngừng bắn dựng bia cực kỳ sắc nét!']
    ],
    spotter: [
        ['Từ Đỉnh 500m nhìn xuống thấy rõ cả đoàn T-90S đang vượt hầm hào Khu D!', 'Góc quan sát đỉnh cao thật, bao quát trọn 4 hướng Trường bắn TB1!'],
        ['Gió trên đỉnh 500m thổi lồng lộng, bắn tỉa cự ly xa phải bù gió cẩn thận nhé!', 'Rõ đồng chí! Đứng trên điểm cao tầm bắn tăng hẳn luôn!'],
        ['Chiều nay thấy mấy đàn cá nổi ở sông Lục Nam, báo anh em bến câu cá ngay!', 'Haha trinh sát kiêm luôn chỉ điểm câu cá cho Bếp Hoàng Cầm!']
    ],
    cadet: [
        ['Được tận mắt sờ vào UAV Viettel VU-MALE với tổ hợp VCM-B sướng hơn học trên slide nhiều!', 'Đúng rồi, nhìn ngoài thực địa mới thấy độ hầm hố của dàn phóng 8×8!'],
        ['Ghi chép mỏi tay luôn, lát về Trường Sĩ Quan Không Quân viết thu hoạch chắc được 10 điểm!', 'Nhớ chụp kỹ cụm cánh quạt đồng trục Ka-28 kẻo quên chi tiết nhé!'],
        ['Sải cánh con MQ-9 Reaper dài tới 20m, đứng cạnh thấy mình bé xíu!', 'Con IAI Heron 1 bên cạnh bay được tận 50 tiếng liền mới kinh khủng!'],
        ['Giảng viên vừa đố phân biệt động cơ TV3-117 trên Mi-171 với Ka-28, may mà tôi thuộc bài!', 'Học viên Không Quân đỉnh đấy, tí nhớ ghé xem B-2 Spirit bay qua TB1 nhé!'],
        ['Nghe nói năm nay bài thực tập tốt nghiệp có cả nội dung điều khiển UAV trinh sát!', 'Vậy phải nghiên cứu kỹ con VU-R70 VTOL kia ngay từ bây giờ thôi!'],
        ['Các anh bộ đội ở TB1 nhiệt tình thật, hỏi thông số nào cũng giải thích cặn kẽ!', 'Chúc đoàn học viên hoàn thành xuất sắc đợt thực tập thực tế nhé!']
    ],
    range_instructor: [
        ['Nín thở nhẹ, áp má chắc vào báng súng, bóp cò êm tay kẻo giật nòng!', 'Rõ thưa cán bộ! Đường ngắm đã trùng tâm vòng 10 Bia Số 4!'],
        ['Bia di động tuyến 300m chạy nhanh lắm, phải tính lượng đón trước đầu bia!', 'Tôi vừa bắn đón trúng 3 phát liên tiếp vào bia chạy ray rồi cán bộ ơi!'],
        ['Bắn đêm có đạn vạch đường xanh–đỏ xen kẽ nhìn đường đạn sướng mắt thật!', 'Đúng bài bắn đêm quân đội, vừa dễ chỉnh tầm vừa rèn bản lĩnh xạ thủ!'],
        ['Hết sạch Bia Số 4 thì hô ngừng bắn ngay để 2 đồng chí dựng bia chạy ra thay 1 lượt!', 'An toàn thao trường là kỷ luật sắt, không ai được chạm cò lúc có người trên bãi!'],
        ['Nhìn lá cờ đỏ trên tay tôi: phất lên là chuẩn bị, hạ xuống là ngừng bắn tuyệt đối!', 'Rõ thưa cán bộ dẫn bắn! Bộ đàm và tín hiệu cờ rất rõ ràng!'],
        ['Kíp lái T-90S với BMP-1 bên Khu D nhớ giữ ga đều số 1 khi vượt miệng hào chống tăng!', 'Nhìn đôi mắt đỏ Shtora-1 của T-90S vượt hào mà nổi hết da gà!']
    ],
    shooter_trainee: [
        ['Tì chân chống RPK lên bệ bao cát phủ tăng bạt êm ru, bắn điểm xạ cực gọn!', 'Cố lên đồng chí, nhớ đón trước nửa thân bia khi bắn tuyến di động 250m nhé!'],
        ['Hồi nãy tôi bắn trúng vòng 10 Bia Số 4 liền 4 viên, cán bộ khen nức nở!', 'Quá đỉnh! Lát nữa thử chuyển sang chế độ bắn đêm đạn vạch đường xem sao!'],
        ['Mũ cối buộc quai chắc chắn rồi, loạt này quyết tâm hạ sạch bia trước khi lính dựng bia ra!', 'Bắn chắc tay nhé, đừng để đạn bay quá cao lên đồi tăng gia phía sau!'],
        ['Cứ nghe tiếng cờ phất với khẩu lệnh của cán bộ bên cạnh là tự tin hẳn!', 'Đúng tinh thần thao trường TB1, bắn càng nhiều càng lên tay!']
    ],
    target_setter: [
        ['Hai anh em tôi chia nhau 2 cánh Tây–Đông, thay sạch 6 tấm Bia Số 4 trong nháy mắt!', 'Công nhận nhanh thật, đỡ mất thời gian chờ đợi mà vẫn chuẩn quy trình an toàn!'],
        ['Mấy tấm bia cũ thủng lỗ chỗ ở đúng vòng 10, dán băng dính vá không xuể luôn!', 'Chứng tỏ xạ thủ RPK ở đây bắn đón bia di động quá chuẩn rồi!'],
        ['Chờ tôi chạy hẳn về sau tuyến bắn rồi hãy khai hỏa nhé các ông ơi haha!', 'Yên tâm tuyệt đối, có khóa ngừng bắn tự động bảo vệ hai đồng chí rồi!'],
        ['Vác Bia Số 4 chạy đi chạy lại cả buổi chiều khỏe bằng tập bài thể lực K91!', 'Chiều nay nhớ xin Bếp Hoàng Cầm thêm phần cơm đúp nhé hai chiến sĩ!']
    ],
    cbrn_hazmat: [
        ['Mặc kín bộ khí tài phòng da L1 giữa trưa hơi nóng tí nhưng an toàn tuyệt đối!', 'Nể các chiến sĩ Binh chủng Hóa học thật, vừa đeo mặt nạ vừa cơ động băng băng!'],
        ['Vừa bước vào Buồng khí độc CS mà hở mép mặt nạ 1 ly là cay xè mắt ngay!', 'Thế mới phải kiểm tra độ kín van thở thật kỹ trước khi vào buồng tập!'],
        ['Báo động hóa học! Kỷ lục của tiểu đội tôi là 7 giây đeo kín mặt nạ MV-5 đấy!', 'Quá tốc độ! Chạy sang giàn phun tẩy xạ rửa xong là mát rượi ngay!'],
        ['Khu Phòng Hóa giờ đủ cả tường bao cát 2 lớp lẫn lưới chống UAV, chuẩn công sự dã chiến!', 'Tập ở đây xong ra thực chiến gặp khói độc hay phóng xạ cũng không ngán!']
    ],
    cbrn_decon: [
        ['Giàn phun áp lực kết hợp xe tiêu độc ARS-14 rửa sạch xe tăng chỉ trong vài phút!', 'Đội tôi vừa đi qua giàn phun thấy hồi đầy 100% sức lực luôn, sướng thật!'],
        ['Dung dịch tiêu độc đã pha đúng tỷ lệ, xe thiết giáp lấm bùn Khu D qua đây rửa luôn cũng được!', 'Haha chuẩn bị đón con T-90S vừa lội hố bùn lầy bên Khu D sang tắm nhé!'],
        ['Áp suất bơm trên xe ARS-14 ổn định, sương phun phủ kín toàn bộ hành lang tẩy xạ!', 'Nhìn giàn phun sáng ánh đèn đêm giữa Khu Phòng Hóa đẹp cực kỳ!']
    ],
    cbrn_recon: [
        ['Máy đo phóng xạ DP-5V đang quét 3 điểm nhiễm độc giả định — độ nhạy cực chuẩn!', 'Thấy vòng sóng xanh quét liên tục với cờ tam giác vàng chuyên nghiệp quá!'],
        ['Phát hiện điểm nóng 0.42 R/h! Đã cắm cờ cảnh báo và báo tọa độ về xe ARS-14!', 'Phối hợp trinh sát hóa học và tiêu độc nhịp nhàng đúng bài bản!'],
        ['Đi trinh sát phóng xạ ban đêm vừa nhìn máy đo vừa soi đèn pin phải thật tập trung!', 'Cố lên đồng chí, an toàn sinh học – hóa học của cả căn cứ trông vào các đồng chí!']
    ],
    arty_crew: [
        ['Hướng 28-40, tầm 155! Khẩu đội 155mm đã lấy xong phần tử bắn!', 'Nòng pháo xoay êm quá, tí đội tôi qua mượn bắn thử 1 loạt vào Khu F1 nhé!'],
        ['Giàn BM-21 Grad với TOS-1A nhiệt áp đã kiểm tra mạch điện kích hỏa 100%!', 'Bắn 1 loạt TOS-1A nhìn cầu lửa rực cả góc trời luôn!'],
        ['Đang nạp tọa độ GPS mục tiêu cho tổ hợp M142 HIMARS — sai số chưa tới 3 mét!', 'Đúng là pháo binh hiện đại, bắn đâu trúng đó!'],
        ['Thao tác quay tầm – hướng phải thật đều tay, sai một ly ở đây là lệch cả trăm mét ngoài bãi!', 'Khâm phục độ chính xác của các pháo thủ Khu G!']
    ],
    arty_loader: [
        ['Quả đạn pháo 155mm nặng hơn 43 cân đấy, ôm nạp vào khóa nòng phải đúng tư thế kẻo đau lưng!', 'Thấy đồng chí nạp đạn nhanh thoăn thoắt như máy, khỏe thật sự!'],
        ['Vừa đẩy xong quả rocket 122mm vào ống phóng BM-21, nghe tiếng chốt khóa "cạch" cực đã tai!', 'Chuẩn tác phong pháo thủ nạp đạn, nhanh – gọn – tuyệt đối an toàn!'],
        ['Đạn nhiệt áp 220mm của TOS-1A to và nặng gấp đôi đạn thường, phải phối hợp nhịp nhàng!', 'Có tổ tải đạn tiếp tế liên tục phía sau nên khẩu đội không bao giờ thiếu đạn!']
    ],
    ammo_hauler: [
        ['Hòm đạn 155mm nặng trĩu vai nhưng chạy tiếp tế lên ụ pháo vẫn đều bước!', 'Cố lên tổ tải đạn! Không có các đồng chí thì pháo binh bắn sao kịp nhịp!'],
        ['Chuyến này giao đủ đạn cho BM-21 xong tôi quay lại Kho Đạn lấy tiếp pod đạn HIMARS!', 'Chạy đi chạy lại giữa Kho Đạn với 4 ụ pháo cả ngày đúng là rèn thể lực thép!'],
        ['Đường đất từ Kho Đạn lên trận địa pháo giờ sáng đèn ban đêm nên vác hòm đạn đỡ vấp hẳn!', 'Gác Kho Đạn với Tổ Tải Đạn phối hợp ăn ý quá, chúc anh em chân cứng đá mềm!']
    ]
};

const TB1_SHIFT_GREETINGS = [
    ['🎖️ Chào đồng chí! Kíp cũ đã kiểm tra bất chợt các chốt — bàn giao ca trực an toàn 100%!', '🫡 Rõ thưa đồng chí! Kíp mới xin nhận ca, chúc các đồng chí về Biệt thự nghỉ ngơi ngon giấc!'],
    ['🎖️ Chào kíp trực mới! Bộ đội các khu tập rất nghiêm túc, tinh thần phấn khởi lắm!', '🫡 Cảm ơn Thủ trưởng! Chúng tôi sẽ tiếp tục đi kiểm tra động viên anh em trước khi lên Đài!'],
    ['🎖️ Báo cáo giao ca: đèn đường, chốt gác 2 người và trận địa Khu G đều đạt chuẩn!', '🫡 Tiếp nhận đủ! Chúc kíp cũ nghỉ ngơi tốt, mọi việc trên thao trường cứ để kíp mới lo!'],
    ['🎖️ Gặp nhau đúng cầu Sông Lục Nam! Kíp cũ vừa thăm Bếp Hoàng Cầm với Khu A xong!', '🫡 Tuyệt quá! Kíp mới cũng đang qua kiểm tra Khu G và hành lang F1 rồi lên Đài Quan Sát!']
];

function getNearestTb1ChatNpc() {
    if (!state || !state.mission || !state.mission.isTrainingRange || !state.tb1GarrisonNpcs) return null;
    let bestNpc = null, bestSq = null, bestD = 165;
    for (const npc of state.tb1GarrisonNpcs) {
        // Đài Chỉ Huy already has dedicated sequential click dialogue
        if (npc.x >= 3525 && npc.x <= 3835 && npc.y >= 2370 && npc.y <= 2530 && npc.anim !== 'shift_march') continue;
        for (const u of state.squad) {
            if (!u.alive || u.inVehicleId || u.underArrest) continue;
            const d = dist(u.x, u.y, npc.x, npc.y);
            if (d < bestD) { bestD = d; bestNpc = npc; bestSq = u; }
        }
    }
    return bestNpc ? { npc: bestNpc, squadUnit: bestSq } : null;
}

function triggerTb1NpcBanter(npc, squadUnit) {
    const pool = TB1_BANTER_BY_ROLE[npc.role] || TB1_BANTER_BY_ROLE.guard;
    // Shuffle-bag per NPC so every single dialogue line is experienced before repeating!
    if (!npc._banterBag || npc._banterBag.length === 0) {
        npc._banterBag = pool.map((_, i) => i);
        for (let i = npc._banterBag.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [npc._banterBag[i], npc._banterBag[j]] = [npc._banterBag[j], npc._banterBag[i]];
        }
        if (npc._banterBag.length > 1 && npc._banterBag[npc._banterBag.length - 1] === npc._lastBanterIdx) {
            const tmp = npc._banterBag[0]; npc._banterBag[0] = npc._banterBag[npc._banterBag.length - 1]; npc._banterBag[npc._banterBag.length - 1] = tmp;
        }
    }
    const idx = npc._banterBag.pop();
    npc._lastBanterIdx = idx;
    const [npcLine, sqLine] = pool[idx];
    npc.angle = Math.atan2(squadUnit.y - npc.y, squadUnit.x - npc.x);
    npc.baseAngle = npc.angle;
    npc.banterMsg = npcLine;
    npc.banterTimer = 5.0;
    squadUnit.angle = Math.atan2(npc.y - squadUnit.y, npc.x - squadUnit.x);
    squadUnit.banterMsg = sqLine;
    squadUnit.banterTimer = 5.0;
    squadUnit.banterDelay = 0.55;
    sfx.click();
}

function triggerTb1NearbyChat() {
    const found = getNearestTb1ChatNpc();
    if (!found) {
        showToast('💬 Hãy đưa chiến sĩ lại gần một lính canh hoặc đồng đội để tán gẫu nhé!', 'emerald');
        return;
    }
    triggerTb1NpcBanter(found.npc, found.squadUnit);
}

function triggerTb1CommanderShiftRotation(isNight) {
    if (!state || !state.mission || !state.mission.isTrainingRange || !state.tb1GarrisonNpcs) return;
    if (state.paused) state.paused = false;
    state._tb1ShiftGreeted = false;
    const incomingGroup = isNight ? 'night' : 'day';
    const outgoingGroup = isNight ? 'day' : 'night';

    // 3 SURPRISE-INSPECTION ROUTES (Outgoing: Đài Quan Sát -> Cầu Sông Lục Nam -> Random West-Bank Zones -> Biệt Thự)
    const routesToVilla = [
        {
            name: 'Tuyến CQB – Bếp Hoàng Cầm – Khu A',
            pts: [
                { x: 3620, y: 2615, observe: 0, speak: 0 },
                { x: 3740, y: 2740, observe: 0, speak: 0 },
                { x: 3720, y: 3160, observe: 0, speak: 0 },
                { x: 3520, y: 3420, observe: 0, speak: 0 },
                { x: 3160, y: 3420, observe: 2.0, speak: 3.2, msg: 'Tổ gác cầu Sông Lục Nam trực chắc tay nhé, quan sát kỹ mặt sông!' },
                { x: 2660, y: 3420, observe: 0, speak: 0 },
                { x: 2660, y: 2920, observe: 2.4, speak: 3.6, msg: 'Kiểm tra bất chợt: Làng CQB giữ đội hình rất gọn, nhớ đảm bảo an toàn!' },
                { x: 1860, y: 2890, observe: 0, speak: 0 },
                { x: 1640, y: 2960, observe: 2.4, speak: 3.6, msg: 'Bếp Hoàng Cầm nấu gọn lắm, chuẩn bị cơm nóng cho bộ đội trực ca nhé!' },
                { x: 1080, y: 3140, observe: 2.4, speak: 3.6, msg: 'Kỹ thuật & quân khí bảo dưỡng tốt xe thiết giáp, UAV & VCM-B nhé!' },
                { x: 1460, y: 3420, observe: 0, speak: 0 },
                { x: 2340, y: 3420, observe: 0, speak: 0 },
                { x: 2340, y: 3615, observe: 1.0, speak: 2.6, msg: 'Hoàn thành kiểm tra đột xuất — kíp trực cũ về Biệt thự nghỉ ngơi!' }
            ]
        },
        {
            name: 'Tuyến Trường Bắn Bộ Binh – Núi Tăng Gia – Trạm Vũ Khí',
            pts: [
                { x: 3620, y: 2615, observe: 0, speak: 0 },
                { x: 3720, y: 3160, observe: 0, speak: 0 },
                { x: 3520, y: 3420, observe: 0, speak: 0 },
                { x: 3160, y: 3420, observe: 0, speak: 0 },
                { x: 1460, y: 3420, observe: 0, speak: 0 },
                { x: 1390, y: 2940, observe: 0, speak: 0 },
                { x: 1220, y: 2560, observe: 2.4, speak: 3.6, msg: 'Kiểm tra đột xuất Trường Bắn Bộ Binh: cờ đỏ, bao cát & rào an toàn đạt chuẩn!' },
                { x: 1355, y: 1420, observe: 2.4, speak: 3.6, msg: 'Vườn rau & ao cá trên Núi Đá Tăng Gia xanh tốt quá, biểu dương anh em!' },
                { x: 1390, y: 2660, observe: 0, speak: 0 },
                { x: 640, y: 2980, observe: 2.4, speak: 3.6, msg: 'Trạm Cấp Phát Vũ Khí ngụy trang kín đáo, bảo quản súng đạn rất tốt!' },
                { x: 1460, y: 3420, observe: 0, speak: 0 },
                { x: 2340, y: 3420, observe: 0, speak: 0 },
                { x: 2340, y: 3615, observe: 1.0, speak: 2.6, msg: 'Kíp trực cũ đã hoàn thành vòng kiểm tra — về Biệt thự nghỉ!' }
            ]
        },
        {
            name: 'Tuyến Sân Trực Thăng Ka-28/Mi-171 – Doanh Trại – Đường Trường',
            pts: [
                { x: 3620, y: 2615, observe: 0, speak: 0 },
                { x: 3720, y: 3160, observe: 0, speak: 0 },
                { x: 3520, y: 3420, observe: 0, speak: 0 },
                { x: 3160, y: 3420, observe: 2.0, speak: 3.2, msg: 'Chốt cầu Sông Lục Nam trực nghiêm túc, rất đáng khen!' },
                { x: 1460, y: 3420, observe: 0, speak: 0 },
                { x: 1080, y: 3380, observe: 2.4, speak: 3.6, msg: 'Kiểm tra đột xuất Khu UAV & VCM-B: các kỹ sư trực kỹ thuật chuẩn xác!' },
                { x: 760, y: 3440, observe: 2.4, speak: 3.6, msg: 'Sân đỗ Ka-28 săn ngầm & Mi-171 gọn gàng, đèn dẫn đường sáng rõ!' },
                { x: 1380, y: 3420, observe: 0, speak: 0 },
                { x: 2340, y: 3420, observe: 0, speak: 0 },
                { x: 2340, y: 3615, observe: 1.0, speak: 2.6, msg: 'Kết thúc kiểm tra khu kỹ thuật & sân bay — kíp cũ về Biệt thự nghỉ!' }
            ]
        }
    ];

    // 3 SURPRISE-INSPECTION ROUTES (Incoming: Biệt Thự -> Cầu Sông Lục Nam -> Random East-Bank Zones -> Đài Quan Sát)
    const routesToPavilion = [
        {
            name: 'Tuyến Slalom – Trận Địa Pháo Khu G – C-295M – F1',
            pts: [
                { x: 2340, y: 3560, observe: 0, speak: 0 },
                { x: 2340, y: 3420, observe: 0, speak: 0 },
                { x: 3160, y: 3420, observe: 2.0, speak: 3.2, msg: 'Chốt cầu Sông Lục Nam cảnh giới tốt lắm, anh em cố gắng nhé!' },
                { x: 3680, y: 3420, observe: 0, speak: 0 },
                { x: 4140, y: 3260, observe: 2.4, speak: 3.6, msg: 'Đèn đường & cọc tiêu Slalom sáng rõ, đảm bảo an toàn cho xe tập lái!' },
                { x: 5060, y: 3040, observe: 2.4, speak: 3.6, msg: 'Kiểm tra bất chợt: Trận địa pháo Khu G ngụy trang kín, pháo thủ trực nghiêm túc!' },
                { x: 5620, y: 2280, observe: 2.4, speak: 3.6, msg: 'Anh em khu C-295M & tuần tra đêm đi cặp 2 người soi đèn rất tốt!' },
                { x: 4420, y: 2380, observe: 2.2, speak: 3.4, msg: 'Các chốt gác vòng ngoài Khu F1 vất vả rồi, cố gắng hoàn thành nhiệm vụ!' },
                { x: 3920, y: 2374, observe: 0, speak: 0 },
                { x: 3740, y: 2440, observe: 1.0, speak: 2.8, msg: 'Kíp trực mới đã kiểm tra xong toàn thao trường — lên Đài Quan Sát nhận ca!' }
            ]
        },
        {
            name: 'Tuyến Bãi Thể Lực – Trạm Radar Khu G – Hành lang Đông F2',
            pts: [
                { x: 2340, y: 3560, observe: 0, speak: 0 },
                { x: 2340, y: 3420, observe: 0, speak: 0 },
                { x: 3160, y: 3420, observe: 0, speak: 0 },
                { x: 4620, y: 3420, observe: 0, speak: 0 },
                { x: 5120, y: 3560, observe: 2.4, speak: 3.6, msg: 'Kiểm tra bất chợt Bãi Thể Lực Đặc Công: rèn luyện tốt, giữ lửa sưởi ấm nhé!' },
                { x: 5820, y: 3320, observe: 2.4, speak: 3.6, msg: 'Trạm Radar & 2 Kho Đạn Khu G bảo vệ chặt chẽ, ngụy trang chuẩn!' },
                { x: 5620, y: 2280, observe: 0, speak: 0 },
                { x: 5110, y: 1225, observe: 2.4, speak: 3.6, msg: 'Các tổ tuần tra hành lang giữa Khu F1 và Bãi Bom F2 cảnh giới rất tốt!' },
                { x: 3920, y: 2374, observe: 0, speak: 0 },
                { x: 3740, y: 2440, observe: 1.0, speak: 2.8, msg: 'Kíp trực mới hoàn tất kiểm tra tuyến Đông — vào vị trí Đài Quan Sát!' }
            ]
        },
        {
            name: 'Tuyến Đường Trường – Hành lang Tây F1 – Bãi Bom F2',
            pts: [
                { x: 2340, y: 3560, observe: 0, speak: 0 },
                { x: 2340, y: 3420, observe: 0, speak: 0 },
                { x: 3160, y: 3420, observe: 2.0, speak: 3.2, msg: 'Chào anh em chốt cầu! Kíp mới đi kiểm tra đột xuất khu vực phía Bắc!' },
                { x: 3680, y: 3420, observe: 0, speak: 0 },
                { x: 3720, y: 2740, observe: 0, speak: 0 },
                { x: 3690, y: 1820, observe: 2.4, speak: 3.6, msg: 'Kiểm tra đột xuất hành lang Tây Khu F1: tốp gác tuần tra đều, giữ vững kỷ luật!' },
                { x: 4045, y: 1180, observe: 2.4, speak: 3.6, msg: 'Khu vực Bãi Ném Bom F2 đảm bảo an toàn tuyệt đối, biểu dương các chốt!' },
                { x: 4420, y: 1225, observe: 0, speak: 0 },
                { x: 4420, y: 2380, observe: 0, speak: 0 },
                { x: 3920, y: 2374, observe: 0, speak: 0 },
                { x: 3740, y: 2440, observe: 1.0, speak: 2.8, msg: 'Đã kiểm tra xong toàn bộ khu tác xạ phía Bắc — lên Đài nhận ca!' }
            ]
        }
    ];

    // Pick a DIFFERENT surprise route each time!
    let rOutIdx = Math.floor(Math.random() * routesToVilla.length);
    if (rOutIdx === state._lastRouteOutIdx) rOutIdx = (rOutIdx + 1) % routesToVilla.length;
    state._lastRouteOutIdx = rOutIdx;

    let rInIdx = Math.floor(Math.random() * routesToPavilion.length);
    if (rInIdx === state._lastRouteInIdx) rInIdx = (rInIdx + 1) % routesToPavilion.length;
    state._lastRouteInIdx = rInIdx;

    const chosenOut = routesToVilla[rOutIdx];
    const chosenIn = routesToPavilion[rInIdx];

    let outIdx = 0, inIdx = 0;
    for (const npc of state.tb1GarrisonNpcs) {
        if (!npc.shiftGroup) continue;
        if (npc.shiftGroup === outgoingGroup) {
            const spreadX = ((outIdx % 3) - 1) * 16;
            const spreadY = Math.floor(outIdx / 3) * 14;
            npc.anim = 'shift_march';
            npc.shiftSpeed = 37;
            npc.shiftRoute = chosenOut.pts.map(pt => ({ x: pt.x + spreadX, y: pt.y + spreadY, observe: pt.observe || 0, speak: pt.speak || 0, msg: (outIdx <= 1 ? pt.msg : null) }));
            npc.shiftRoute.push({ x: npc.villaPos[0], y: npc.villaPos[1], observe: 0, speak: 0, msg: null });
            npc.shiftIdx = 0;
            npc.shiftObserveT = 0;
            npc.shiftSpeakT = 0;
            npc.shiftPendingMsg = null;
            npc.shiftPauseT = outIdx * 0.35;
            npc.shiftBanner = null;
            outIdx++;
        } else if (npc.shiftGroup === incomingGroup) {
            const spreadX = ((inIdx % 3) - 1) * 16;
            const spreadY = Math.floor(inIdx / 3) * 14;
            npc.anim = 'shift_march';
            npc.shiftSpeed = 38;
            npc.shiftRoute = chosenIn.pts.map(pt => ({ x: pt.x + spreadX, y: pt.y + spreadY, observe: pt.observe || 0, speak: pt.speak || 0, msg: (inIdx <= 1 ? pt.msg : null) }));
            npc.shiftRoute.push({ x: npc.postPos[0], y: npc.postPos[1], observe: 0, speak: 0, msg: null });
            npc.shiftIdx = 0;
            npc.shiftObserveT = 0;
            npc.shiftSpeakT = 0;
            npc.shiftPendingMsg = null;
            npc.shiftPauseT = inIdx * 0.35;
            npc.shiftBanner = null;
            inIdx++;
        }
    }
    sfx.radioCall();
    showToast(isNight
        ? `🌙 GIAO CA ĐÊM (Kiểm tra bất chợt): Kíp cũ đi ${chosenOut.name}; kíp mới đi ${chosenIn.name}!`
        : `☀️ GIAO CA NGÀY (Kiểm tra bất chợt): Kíp cũ đi ${chosenOut.name}; kíp mới đi ${chosenIn.name}!`,
        isNight ? 'indigo' : 'amber');
}

const btnTb1Night = document.getElementById('btn-tb1-night');
if (btnTb1Night) btnTb1Night.addEventListener('click', () => {
    if (!state || !state.mission || !state.mission.isTrainingRange) return;
    state.nightMode = !state.nightMode;
    if (!state.nightMode) state.nvgOn = false;
    sfx.powerDown();
    triggerTb1CommanderShiftRotation(state.nightMode);
    updateHUD();
});
document.addEventListener('click', (ev) => {
    if (state && state.mission && state.mission.isSpotlightTutorial && !state._spSelectedClicked) {
        if (ev.target && ev.target.closest && ev.target.closest('#card-leader')) {
            state._spSelectedClicked = true;
            updateSpotlightUI();
        }
    }
});
const btnNextSp = document.getElementById('btn-next-spotlight');
if (btnNextSp) btnNextSp.addEventListener('click', () => {
    if (!state) return;
    state._spStep = (state._spStep || 1) + 1;
    if (state._spStep > 6) spotlightDismissed = true;
    updateSpotlightUI(); sfx.click();
});
const btnSkipSp = document.getElementById('btn-skip-spotlight');
if (btnSkipSp) btnSkipSp.addEventListener('click', () => { spotlightDismissed = true; try { localStorage.setItem('sb_spotlight_dismissed', '1'); } catch(e){} updateSpotlightUI(); sfx.click(); showToast('💡 Đã tắt và lưu cài đặt hướng dẫn chiếu đèn.', 'emerald'); });
const btnCloseVi = document.getElementById('btn-close-veh-info');
if (btnCloseVi) btnCloseVi.addEventListener('click', () => { sfx.click(); closeTb1VehicleInfoCard(); });
const btnTb1Mem = document.getElementById('btn-tb1-memorial');
if (btnTb1Mem) btnTb1Mem.addEventListener('click', openTb1Memorial);
const btnTb1Arm = document.getElementById('btn-tb1-field-armory');
if (btnTb1Arm) btnTb1Arm.addEventListener('click', openTb1FieldArmory);
const btnTb1Bat = document.getElementById('btn-tb1-battery-fire');
if (btnTb1Bat) btnTb1Bat.addEventListener('click', toggleTb1BatteryTargeting);
const btnTb1Chat = document.getElementById('btn-tb1-chat');
if (btnTb1Chat) btnTb1Chat.addEventListener('click', triggerTb1NearbyChat);
const btnCloseArm = document.getElementById('btn-close-tb1-armory');
if (btnCloseArm) btnCloseArm.addEventListener('click', closeTb1FieldArmory);
const bArmOne = document.getElementById('btn-tb1-arm-scope-one');
if (bArmOne) bArmOne.addEventListener('click', () => { tb1ArmoryScopeAll = false; renderTb1FieldArmoryModal(); sfx.click(); });
const bArmAll = document.getElementById('btn-tb1-arm-scope-all');
if (bArmAll) bArmAll.addEventListener('click', () => { tb1ArmoryScopeAll = true; renderTb1FieldArmoryModal(); sfx.click(); });
const bArmAcog = document.getElementById('btn-tb1-arm-acog');
if (bArmAcog) bArmAcog.addEventListener('click', () => {
    if (!state) return;
    state.squad.forEach(u => { if (u.alive && !u.isVehicle) u.range = Math.round(u.range * 1.18); });
    sfx.click(); showToast('🔭 Đã lắp Ống ngắm ACOG (+18% tầm bắn) tại Trạm Quân Khí!', 'cyan');
});
const bArmNvg = document.getElementById('btn-tb1-arm-nvg');
if (bArmNvg) bArmNvg.addEventListener('click', () => { toggleNvg(); });
const bArmHeal = document.getElementById('btn-tb1-arm-heal');
if (bArmHeal) bArmHeal.addEventListener('click', () => {
    if (!state) return;
    state.squad.forEach(u => { if (u.alive) { u.hp = u.maxHp; u.ammo = u.magSize || 30; } });
    sfx.heal(); showToast('➕ Đã hồi 100% máu và nạp đầy cơ số đạn cho toàn đội!', 'emerald'); updateHUD();
});
const btnCloseMem = document.getElementById('btn-close-tb1-memorial');
if (btnCloseMem) btnCloseMem.addEventListener('click', closeTb1Memorial);
const btnTb1Rst = document.getElementById('btn-tb1-reset');
if (btnTb1Rst) btnTb1Rst.addEventListener('click', resetTb1Targets);
const artSelEv = document.getElementById('art-loadout-select');
if (artSelEv) artSelEv.addEventListener('change', () => { if (state) { state.artLoadout = artSelEv.value; updateHUD(); } });
const casSelEl = document.getElementById('cas-loadout-select');
if (casSelEl) casSelEl.addEventListener('change', (e) => {
    if (state) { state.casLoadout = e.target.value; updateHUD(); }
});
[['btn-toggle-guide-left', 'desktop-guide-left-body', 'guide-left-icon'], ['btn-toggle-guide-right', 'desktop-guide-right-body', 'guide-right-icon']].forEach(([btnId, bodyId, iconId]) => {
    const b = document.getElementById(btnId), bd = document.getElementById(bodyId), ic = document.getElementById(iconId);
    if (b && bd) b.addEventListener('click', () => {
        const isHidden = bd.classList.toggle('hidden');
        if (ic) ic.textContent = isHidden ? '+' : '–';
        sfx.click();
    });
});
function toggleNvg() {
    if (!state || state.gameOver) return;
    if (state.mission.historical1979) {
        showToast('📜 Nhiệm vụ 1979: Đội Đặc công không có Kính nhìn đêm (NVG) — hãy luồn rừng theo ánh đèn địch!', 'amber');
        return;
    }
    state.nvgOn = !state.nvgOn;
    sfx.powerDown();
    showToast(state.nvgOn ? '🟢 Đã BẬT Kính Nhìn Đêm (NVG) — tăng +35% tầm nhìn trong đêm!' : '🌑 Đã TẮT Kính Nhìn Đêm (NVG).', state.nvgOn ? 'emerald' : 'amber');
    updateHUD();
}
document.getElementById('btn-nvg').addEventListener('click', toggleNvg);
document.getElementById('btn-wall-boost').addEventListener('click', () => {
    const u = getSelectedUnit();
    if (u) attemptWallBoostOrRoofBreach(u);
});
document.getElementById('btn-swap-weapon').addEventListener('click', () => {
    const u = getSelectedUnit();
    if (u && u.alive && !u.isVehicle) {
        if (!switchUnitWeapon(u)) showToast('🔫 Đang mang 1 khẩu — nhặt súng khác loại từ xác địch để mang tối đa 2 khẩu!', 'amber');
    }
});

// Deploy Modal buttons
document.getElementById('btn-close-deploy').addEventListener('click', () => { const m = document.getElementById('modal-deploy'); m.classList.add('hidden'); m.classList.remove('flex'); sfx.click(); });
document.getElementById('btn-toggle-fog-opt').addEventListener('click', () => { deployFogOverride = !deployFogOverride; sfx.click(); renderDeployModal(); });
document.getElementById('btn-toggle-night-opt').addEventListener('click', () => { deployNightOverride = !deployNightOverride; sfx.click(); renderDeployModal(); });
document.getElementById('btn-deploy-armory').addEventListener('click', () => { sfx.click(); openArmoryModal(); });
document.querySelectorAll('.dep-surv-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        sfx.click();
        defenseSurviveMins = parseInt(btn.getAttribute('data-surv-min'), 10) || 5;
        renderDeployModal();
    });
});
[['att-suppressor', 'suppressor'], ['att-acog', 'acog'], ['att-extmag', 'extMag']].forEach(([elId, key]) => {
    const el = document.getElementById(elId);
    if (el) el.addEventListener('click', () => {
        if (!profile.loadout) profile.loadout = { weapon: 'default', suppressor: true, acog: false, extMag: false };
        profile.loadout[key] = !profile.loadout[key];
        saveProfile(); sfx.click(); renderDeployModal();
    });
});
document.getElementById('btn-confirm-deploy').addEventListener('click', () => { sfx.init(); sfx.click(); loadMission(pendingMissionIdx, selectedDeployIds, deployFogOverride, deployNightOverride); });

// Armory Modal buttons
document.getElementById('btn-open-armory').addEventListener('click', () => { sfx.click(); openArmoryModal(); });
document.getElementById('btn-close-armory').addEventListener('click', () => { const m = document.getElementById('modal-armory'); m.classList.add('hidden'); m.classList.remove('flex'); sfx.click(); });

// End Modal buttons
document.getElementById('btn-next-mission').addEventListener('click', () => {
    document.getElementById('modal-end').classList.add('hidden'); document.getElementById('modal-end').classList.remove('flex');
    if (currentMissionIdx < MISSIONS.length - 1) openDeployModal(currentMissionIdx + 1);
});
document.getElementById('btn-end-armory').addEventListener('click', () => { sfx.click(); openArmoryModal(); });
document.getElementById('btn-replay-mission').addEventListener('click', () => loadMission(currentMissionIdx, state.squad.map(u => u.id), state.fogEnabled));
document.getElementById('btn-end-dossier').addEventListener('click', () => {
    document.getElementById('modal-end').classList.add('hidden'); document.getElementById('modal-end').classList.remove('flex');
    document.getElementById('modal-dossier').classList.remove('hidden');
});

document.addEventListener('pointerdown', (e) => {
    if (!tooltipPinned) return;
    const tip = document.getElementById('unit-tooltip');
    if (tip && !tip.contains(e.target) && !e.target.closest('[data-info]')) hideUnitTooltip();
});

// --- MAIN ANIMATION LOOP (Smart FPS Cap + Menu/Pause Battery Saver; full real-time simulation!) ---
let hudTimer = 0;
let lastRenderTs = 0;
function isMenuOverlayOpen() {
    const dos = document.getElementById('modal-dossier');
    const dep = document.getElementById('modal-deploy');
    const arm = document.getElementById('modal-armory');
    return (dos && !dos.classList.contains('hidden'))
        || (dep && !dep.classList.contains('hidden'))
        || (arm && !arm.classList.contains('hidden'));
}
function gameLoop(ts) {
    requestAnimationFrame(gameLoop);
    if (document.hidden) { lastFrameTime = ts; return; }
    const menuOpen = isMenuOverlayOpen();
    // Target frame interval: Menu open (~10fps), Paused on Eco (~20fps), Active Eco (~36fps), Active Normal (~60fps cap for 120Hz ProMotion)
    const minFrameMs = menuOpen ? 105 : ((state && state.paused && ecoMode) ? 48 : (ecoMode ? 27.5 : 15.8));
    if (lastRenderTs && (ts - lastRenderTs) < minFrameMs) return;
    lastRenderTs = ts;

    if (!lastFrameTime) lastFrameTime = ts;
    const dt = Math.min(0.06, (ts - lastFrameTime) / 1000);
    lastFrameTime = ts;
    try {
        if (!menuOpen) {
            update(dt);
            render();
            hudTimer += dt;
            if (hudTimer >= (ecoMode ? 0.22 : 0.14)) { hudTimer = 0; updateHUD(); }
        }
    } catch (err) {
        console.error('Lỗi khung hình gameLoop:', err);
    }
}

function initApp() {
    try {
        const ecoBtn = document.getElementById('btn-eco-mode');
        if (ecoBtn) ecoBtn.addEventListener('click', () => { sfx.click(); toggleEcoMode(); });
        applyEcoModeUI();
        const ctrlBtn = document.getElementById('btn-ctrl-mode');
        if (ctrlBtn) ctrlBtn.addEventListener('click', () => { sfx.click(); toggleControlMode(); });
        const grpBtn = document.getElementById('btn-wasd-group');
        if (grpBtn) grpBtn.addEventListener('click', () => { sfx.click(); toggleWasdGroupPopover(); });
        const formBtn = document.getElementById('btn-wasd-formation');
        if (formBtn) formBtn.addEventListener('click', () => { cycleWasdFormation(); });
        const pickAllBtn = document.getElementById('btn-wasd-pick-all');
        if (pickAllBtn) pickAllBtn.addEventListener('click', () => {
            if (state && state.selectedId) state.selectedIds = [state.selectedId];
            wasdFollowMode = 'all';
            if (typeof profile !== 'undefined') { profile.wasdFollowMode = 'all'; if (typeof saveProfile === 'function') saveProfile(); }
            applyWasdGroupUI(); renderWasdGroupPopover(); sfx.click();
            showToast('👥 Cả đội sẽ cùng hành quân theo bạn!', 'emerald');
        });
        const pickSoloBtn = document.getElementById('btn-wasd-pick-solo');
        if (pickSoloBtn) pickSoloBtn.addEventListener('click', () => {
            if (state && state.selectedId) state.selectedIds = [state.selectedId];
            wasdFollowMode = 'solo';
            if (typeof profile !== 'undefined') { profile.wasdFollowMode = 'solo'; if (typeof saveProfile === 'function') saveProfile(); }
            applyWasdGroupUI(); renderWasdGroupPopover(); sfx.click();
            showToast('👤 Đi đơn 1 mình — các đồng đội còn lại giữ chốt!', 'amber');
        });
        applyControlModeUI();
        resizeCanvas();
        buildCampaignDossier();
        setDifficulty('hard');
        syncCreditsUI();
        loadMission(0);
        document.getElementById('modal-dossier').classList.remove('hidden');
        updateSpotlightUI();
        requestAnimationFrame(gameLoop);
    } catch (err) { console.error('Lỗi khởi tạo game:', err); }
}

window.addEventListener('resize', resizeCanvas);
if (window.visualViewport) window.visualViewport.addEventListener('resize', resizeCanvas);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
else initApp();
