// =========================================================================
// 03-operators.js — Định nghĩa 9 Đặc nhiệm, vũ khí mặc định, chỉ số & SVG chân dung
// =========================================================================
'use strict';

// --- OPERATOR DEFINITIONS & SVGS ---
const UNIT_SVGS = {
    leader: `<svg viewBox="0 0 64 64" class="w-full h-full"><rect width="64" height="64" fill="#1a241e"/><circle cx="32" cy="30" r="14" fill="#d9a077"/><path d="M16 58 C16 44 48 44 48 58 Z" fill="#364935"/><path d="M17 26 C17 13 47 13 47 26 L45 22 L19 22 Z" fill="#273527"/><rect x="20" y="21" width="24" height="4" rx="1" fill="#4f6b4e"/><circle cx="27" cy="30" r="2" fill="#111"/><circle cx="37" cy="30" r="2" fill="#111"/><path d="M27 37 Q32 40 37 37" stroke="#5c3a21" stroke-width="2" fill="none"/><path d="M44 33 L48 37 L41 39" stroke="#f59e0b" stroke-width="2" fill="none"/></svg>`,
    sniper: `<svg viewBox="0 0 64 64" class="w-full h-full"><rect width="64" height="64" fill="#142026"/><circle cx="32" cy="30" r="14" fill="#e0b088"/><path d="M16 58 C16 44 48 44 48 58 Z" fill="#27393b"/><path d="M16 25 Q32 8 48 25 L49 32 L44 26 L20 26 L15 32 Z" fill="#3a4f40"/><rect x="22" y="26" width="9" height="6" rx="2" fill="#38bdf8" opacity="0.9"/><rect x="33" y="26" width="9" height="6" rx="2" fill="#38bdf8" opacity="0.9"/><line x1="31" y1="29" x2="33" y2="29" stroke="#111" stroke-width="2"/><path d="M26 37 L38 37" stroke="#5c3a21" stroke-width="2"/></svg>`,
    demo: `<svg viewBox="0 0 64 64" class="w-full h-full"><rect width="64" height="64" fill="#241b16"/><circle cx="32" cy="31" r="14" fill="#8d5a3b"/><path d="M14 58 C14 43 50 43 50 58 Z" fill="#4d3d2f"/><path d="M15 28 C15 11 49 11 49 28 Z" fill="#3b4434"/><rect x="19" y="19" width="26" height="6" rx="2" fill="#f97316"/><circle cx="27" cy="31" r="2" fill="#111"/><circle cx="37" cy="31" r="2" fill="#111"/><path d="M28 38 L36 38" stroke="#2d1a0f" stroke-width="2.5"/></svg>`,
    comms: `<svg viewBox="0 0 64 64" class="w-full h-full"><rect width="64" height="64" fill="#132229"/><line x1="48" y1="8" x2="46" y2="28" stroke="#22d3ee" stroke-width="2.5"/><circle cx="48" cy="8" r="2.5" fill="#22d3ee"/><circle cx="32" cy="31" r="14" fill="#e6b898"/><path d="M16 58 C16 44 48 44 48 58 Z" fill="#243f47"/><path d="M17 26 C17 13 47 13 47 26 Z" fill="#2b4a52"/><rect x="14" y="26" width="5" height="10" rx="2" fill="#0ea5e9"/><rect x="45" y="26" width="5" height="10" rx="2" fill="#0ea5e9"/><path d="M46 34 L38 39" stroke="#38bdf8" stroke-width="2" fill="none"/><circle cx="27" cy="31" r="2" fill="#111"/><circle cx="37" cy="31" r="2" fill="#111"/><path d="M28 37 Q32 40 36 37" stroke="#7c4732" stroke-width="2" fill="none"/></svg>`,
    medic: `<svg viewBox="0 0 64 64" class="w-full h-full"><rect width="64" height="64" fill="#261622"/><path d="M16 28 C14 44 14 52 20 56 L44 56 C50 52 50 44 48 28 Z" fill="#2b1b17"/><circle cx="32" cy="31" r="13.5" fill="#f3c6a8"/><path d="M16 58 C17 45 47 45 48 58 Z" fill="#2e4a3d"/><path d="M18 25 C19 13 46 13 46 25 Q32 20 18 25 Z" fill="#3a5c49"/><rect x="29.5" y="14.5" width="5" height="9" fill="#f43f5e"/><rect x="27.5" y="16.5" width="9" height="5" fill="#f43f5e"/><path d="M19 25 Q22 33 20 38" stroke="#2b1b17" stroke-width="3.5" fill="none"/><path d="M45 25 Q42 33 44 38" stroke="#2b1b17" stroke-width="3.5" fill="none"/><circle cx="27" cy="31" r="2" fill="#111"/><circle cx="37" cy="31" r="2" fill="#111"/><path d="M28.5 37.5 Q32 40.5 35.5 37.5" stroke="#c0566b" stroke-width="2" fill="none"/></svg>`,
    assault2: `<svg viewBox="0 0 64 64" class="w-full h-full"><rect width="64" height="64" fill="#18231c"/><circle cx="32" cy="30" r="13.5" fill="#d9a077"/><path d="M16 58 C16 44 48 44 48 58 Z" fill="#2d4a36"/><path d="M16 26 C17 12 47 12 47 26 Z" fill="#1f3526"/><rect x="20" y="24" width="24" height="6" rx="2" fill="#0f172a"/><rect x="22" y="25.5" width="8" height="3" rx="1" fill="#34d399"/><rect x="34" y="25.5" width="8" height="3" rx="1" fill="#34d399"/><path d="M27 37 Q32 39.5 37 37" stroke="#5c3a21" stroke-width="2" fill="none"/></svg>`,
    sniper2: `<svg viewBox="0 0 64 64" class="w-full h-full"><rect width="64" height="64" fill="#131f29"/><circle cx="32" cy="30" r="13.5" fill="#d4a07a"/><path d="M16 58 C16 44 48 44 48 58 Z" fill="#1e3a5f"/><path d="M15 27 C17 11 47 11 49 27 L44 23 L20 23 Z" fill="#0f2942"/><circle cx="27" cy="30" r="4.5" fill="#0ea5e9" stroke="#bae6fd" stroke-width="1.5"/><circle cx="38" cy="30" r="2" fill="#111"/><path d="M27 38 L37 38" stroke="#475569" stroke-width="2"/></svg>`,
    mg: `<svg viewBox="0 0 64 64" class="w-full h-full"><rect width="64" height="64" fill="#261717"/><circle cx="32" cy="30" r="14" fill="#c98f69"/><path d="M14 58 C15 43 49 43 50 58 Z" fill="#4c1d1d"/><path d="M16 26 C17 12 47 12 48 26 Z" fill="#3f1d1d"/><rect x="19" y="21" width="26" height="4" rx="1" fill="#ef4444"/><circle cx="27" cy="30" r="2.2" fill="#111"/><circle cx="37" cy="30" r="2.2" fill="#111"/><path d="M26 38 L38 38" stroke="#3b2214" stroke-width="2.5"/></svg>`,
    demo2: `<svg viewBox="0 0 64 64" class="w-full h-full"><rect width="64" height="64" fill="#261c12"/><circle cx="32" cy="30" r="13.5" fill="#d9a077"/><path d="M16 58 C16 44 48 44 48 58 Z" fill="#5c3416"/><path d="M16 25 C18 11 46 11 48 25 Z" fill="#9a3412"/><rect x="21" y="23" width="22" height="5" rx="2" fill="#fbbf24"/><circle cx="27" cy="31" r="2" fill="#111"/><circle cx="37" cy="31" r="2" fill="#111"/><path d="M27 38 Q32 40 37 38" stroke="#5c3a21" stroke-width="2" fill="none"/></svg>`,
    apc: `<svg viewBox="0 0 64 64" class="w-full h-full"><rect width="64" height="64" fill="#17211b"/><rect x="10" y="22" width="44" height="22" rx="5" fill="#4b5d47" stroke="#a3e635" stroke-width="2"/><rect x="20" y="17" width="20" height="14" rx="3" fill="#364533" stroke="#84cc16" stroke-width="1.5"/><line x1="38" y1="24" x2="58" y2="24" stroke="#e5e7eb" stroke-width="4" stroke-linecap="round"/><circle cx="17" cy="46" r="5" fill="#1f2937" stroke="#9ca3af" stroke-width="1.5"/><circle cx="32" cy="46" r="5" fill="#1f2937" stroke="#9ca3af" stroke-width="1.5"/><circle cx="47" cy="46" r="5" fill="#1f2937" stroke="#9ca3af" stroke-width="1.5"/></svg>`
,
    boat_a: `<svg viewBox="0 0 64 64" class="w-full h-full"><rect width="64" height="64" fill="#072638"/><path d="M12 42 L20 22 L46 22 L54 32 L46 42 Z" fill="#2c4a38" stroke="#34d399" stroke-width="2.2"/><rect x="24" y="26" width="14" height="12" rx="2" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/><circle cx="44" cy="32" r="3" fill="#fbbf24"/></svg>`,
    boat_b: `<svg viewBox="0 0 64 64" class="w-full h-full"><rect width="64" height="64" fill="#072638"/><path d="M12 42 L20 22 L46 22 L54 32 L46 42 Z" fill="#2c4a38" stroke="#38bdf8" stroke-width="2.2"/><rect x="24" y="26" width="14" height="12" rx="2" fill="#0f172a" stroke="#34d399" stroke-width="1.5"/><circle cx="44" cy="32" r="3" fill="#fbbf24"/></svg>`,
    scout: `<svg viewBox="0 0 64 64" class="w-full h-full"><rect width="64" height="64" fill="#0d221c"/><path d="M10 62 Q32 45 54 62" fill="#274736"/><ellipse cx="32" cy="24" rx="18" ry="6" fill="#3a5e44" stroke="#14291e" stroke-width="2"/><path d="M18 23 Q32 10 46 23" fill="#4e7a5b"/><circle cx="32" cy="31" r="10" fill="#d9a57c"/><rect x="20" y="27" width="11" height="7" rx="3" fill="#0f172a" stroke="#22d3ee" stroke-width="1.6"/><rect x="33" y="27" width="11" height="7" rx="3" fill="#0f172a" stroke="#22d3ee" stroke-width="1.6"/><circle cx="25.5" cy="30.5" r="2.2" fill="#38bdf8"/><circle cx="38.5" cy="30.5" r="2.2" fill="#38bdf8"/></svg>`
};

const SQUAD_TEMPLATES = [
    {
        id: 'leader', key: '1', name: 'CHỈ HUY', role: 'Đội trưởng chiến thuật',
        weapon: 'STV-380 (7.62mm + SPL-40)', hasUgl: true, uglAmmo: 5,
        hp: 130, speed: 94, stealthSpeed: 65, range: 600, damage: 42, fireRate: 0.55,
        skillName: 'Mồi nhử', skillMaxCd: 10, color: '#fbbf24',
        skillDesc: 'Ném vật gây tiếng động dụ địch quay đầu và rời vị trí tuần tra.',
        passive: 'Cân bằng công - thủ, bọc hậu hạ gục lén cả Lính Giáp Nặng.'
    },
    {
        id: 'sniper', key: '2', name: 'BẮN TỈA', role: 'Xạ thủ tầm xa',
        weapon: 'Súng bắn tỉa giảm thanh SR-25',
        hp: 100, speed: 86, stealthSpeed: 60, range: 440, damage: 110, fireRate: 2.2,
        skillName: 'Bắn tỉa', skillMaxCd: 12, color: '#38bdf8',
        skillDesc: 'Phát bắn xuyên giáp chí mạng (bắn được cả Thùng nhiên liệu nổ từ xa!).',
        passive: 'Đứng trên Điểm cao tăng +30% tầm bắn & +22% sát thương.'
    },
    {
        id: 'demo', key: '3', name: 'CÔNG BINH', role: 'Phá dỡ & Kỹ thuật điện',
        weapon: 'Súng tiểu liên giảm thanh MP7-S',
        hp: 145, speed: 84, stealthSpeed: 58, range: 175, damage: 48, fireRate: 0.55,
        skillName: 'Đặt C4', skillMaxCd: 6, color: '#fb923c',
        skillDesc: 'Đặt C4 phá tường yếu, kho vũ khí, bệ tên lửa hoặc cắt cầu dao điện.',
        passive: 'Máu cao nhất đội, tự động ngắt Cầu dao điện tắt Camera & Laser.'
    },
    {
        id: 'comms', key: '4', name: 'LIÊN LẠC', role: 'Tác chiến Điện tử & Chỉ thị hỏa lực',
        weapon: 'Súng tiểu liên giảm thanh MP5-SD',
        hp: 120, speed: 108, stealthSpeed: 78, range: 180, damage: 38, fireRate: 0.52,
        skillName: 'Nhiễu EMP', skillMaxCd: 18, color: '#22d3ee',
        skillDesc: 'Phát xung EMP 360m vô hiệu hóa Ụ Súng Tự Động, Chó Robot Vũ Trang (14s), Camera/Laser (12s) & cắt sóng Sĩ quan địch!',
        passive: 'Hack dữ liệu & cắt cầu dao siêu nhanh (×2.5); giúp Pháo binh & CAS đáp xuống nhanh hơn 35%.'
    },
    {
        id: 'medic', key: '5', name: 'QUÂN Y', role: 'Nữ Quân Y & Cứu hộ chiến trường',
        weapon: 'Súng lục giảm thanh USP-S',
        hp: 118, speed: 115, stealthSpeed: 85, range: 160, damage: 32, fireRate: 0.55,
        skillName: 'Hồi máu', skillMaxCd: 15, color: '#f472b6',
        skillDesc: 'Phát xung y tế hồi +65 HP ngay lập tức cho toàn bộ đồng đội trong bán kính 140m.',
        passive: 'Chạy nhanh nhất đội, khó bị phát hiện, mở trói & giải cứu Con tin nhanh gấp 2.5 lần.'
    },
    {
        id: 'scout', key: '6', isScout: true, name: 'TRINH SÁT', role: 'Trinh sát Thực địa & Theo dõi Thời gian thực',
        weapon: 'Súng trường giảm thanh VSS Vintorez',
        hp: 115, speed: 114, stealthSpeed: 88, range: 235, damage: 44, fireRate: 0.48,
        skillName: 'Ống nhòm', skillMaxCd: 2, color: '#2dd4bf',
        skillDesc: 'Chạm/click bất kỳ vị trí nào rất xa (850m–1900m tùy địa hình) để nhòm ống nhòm theo dõi trực tiếp theo thời gian thực trong phạm vi hẹp (195m)!',
        passive: 'Thăm dò sương mù thời gian thực theo địa hình (Rừng 375m • Đô thị 460m • Sân bay/Đảo 540m • Điểm cao +42%), cực khó bị phát hiện khi ẩn nấp!'
    },
    {
        id: 'assault2', key: 'D1', defenseOnly: true, name: 'ĐỘT KÍCH', role: 'Lính Đột kích Phòng thủ',
        weapon: 'Súng trường tấn công SCAR-L',
        hp: 155, speed: 94, stealthSpeed: 68, range: 225, damage: 46, fireRate: 0.46,
        skillName: 'Xung kích', skillMaxCd: 11, color: '#34d399',
        skillDesc: 'Kích hoạt tinh thần xung kích: hồi +30 HP và xả loạt đạn chính xác vào tối đa 3 địch gần nhất trong 240m.',
        passive: 'Hỏa lực cơ động tuyến đầu, chuyên bịt lỗ hổng phòng tuyến.'
    },
    {
        id: 'sniper2', key: '7', defenseOnly: true, name: 'XẠ THỦ 2', role: 'Xạ thủ Chi viện Hậu tuyến',
        weapon: 'Súng bắn tỉa bán tự động M110',
        hp: 110, speed: 86, stealthSpeed: 62, range: 430, damage: 105, fireRate: 1.95,
        skillName: 'Bắn tỉa', skillMaxCd: 12, color: '#60a5fa',
        skillDesc: 'Phát bắn xuyên giáp chí mạng (diệt lính Cảm tử, Chống tăng AT & Thùng nổ từ xa).',
        passive: 'Đứng trên Điểm cao tăng +30% tầm bắn & +22% sát thương.'
    },
    {
        id: 'mg', key: '8', defenseOnly: true, name: 'ĐẠI LIÊN', role: 'Hỏa lực Hạng nặng (SAW)',
        weapon: 'Trung liên M249 SAW 5.56mm',
        hp: 185, speed: 78, stealthSpeed: 54, range: 255, damage: 34, fireRate: 0.24,
        skillName: 'Áp chế', skillMaxCd: 14, color: '#f87171',
        skillDesc: 'Xả bão đạn áp chế trúng tối đa 5 tên địch trong bán kính 280m (55 DMG/tên + đẩy lùi).',
        passive: 'Tốc độ bắn cực nhanh & giáp dày 185 HP, khắc tinh của biển người & lính Cảm tử.'
    },
    {
        id: 'demo2', key: '9', defenseOnly: true, name: 'CÔNG BINH 2', role: 'Kỹ thuật & Bẫy mìn phòng thủ',
        weapon: 'Carbine chiến thuật HK416',
        hp: 155, speed: 86, stealthSpeed: 60, range: 195, damage: 50, fireRate: 0.5,
        skillName: 'Đặt C4', skillMaxCd: 7, color: '#f59e0b',
        skillDesc: 'Đặt khối thuốc nổ C4 bẫy địch & mang 4 quả Mìn chống tăng cài trước trận [M].',
        passive: 'Giáp dày, cài 4 quả Mìn chống tăng trước khi ấn Thực thi!'
    },
    {
        id: 'loader1', key: 'T1', defenseOnly: true, slotCost: 2, isLoader: true, svgFallback: 'demo',
        name: 'TỔ TẢI ĐẠN #1', role: 'Tiếp đạn Chống tăng & Bom (Tốn 2 suất)',
        weapon: 'Carbine hộ tống M4A1',
        hp: 165, speed: 84, stealthSpeed: 58, range: 190, damage: 42, fireRate: 0.52,
        skillName: 'Tiếp đạn', skillMaxCd: 16, color: '#facc15',
        skillDesc: 'Tiếp tế ngay +1 ống LAW chống tăng, +2 Bom/Lựu đạn & 100% đạn súng cho toàn bộ đồng đội trong 230m!',
        passive: 'Tốn 2 suất thành viên • Tự mang sẵn 3 ống LAW + 4 Bom/Lựu đạn!'
    },
    {
        id: 'loader2', key: 'T2', defenseOnly: true, slotCost: 2, isLoader: true, svgFallback: 'demo2',
        name: 'TỔ TẢI ĐẠN #2', role: 'Tiếp đạn Chống tăng & Bom (Tốn 2 suất)',
        weapon: 'Carbine hộ tống HK416',
        hp: 165, speed: 84, stealthSpeed: 58, range: 190, damage: 42, fireRate: 0.52,
        skillName: 'Tiếp đạn', skillMaxCd: 16, color: '#eab308',
        skillDesc: 'Tiếp tế ngay +1 ống LAW chống tăng, +2 Bom/Lựu đạn & 100% đạn súng cho toàn bộ đồng đội trong 230m!',
        passive: 'Tốn 2 suất thành viên • Tự mang sẵn 3 ống LAW + 4 Bom/Lựu đạn!'
    },
    {
        id: 'demo3', key: 'C3', defenseOnly: true, svgFallback: 'demo',
        name: 'CÔNG BINH 3', role: 'Bẫy mìn chống tăng bãi biển',
        weapon: 'Carbine HK416',
        hp: 155, speed: 86, stealthSpeed: 60, range: 195, damage: 48, fireRate: 0.5,
        skillName: 'Đặt C4', skillMaxCd: 7, color: '#fb923c',
        skillDesc: 'Đặt C4 phá mục tiêu & cài 4 quả Mìn chống tăng trước trận [M].',
        passive: 'Mang sẵn 4 Mìn chống tăng + 1 ống LAW.'
    },
    {
        id: 'demo4', key: 'C4', defenseOnly: true, svgFallback: 'demo2',
        name: 'CÔNG BINH 4', role: 'Bẫy mìn chống tăng dự bị',
        weapon: 'Tiểu liên MP7-S',
        hp: 155, speed: 86, stealthSpeed: 60, range: 190, damage: 48, fireRate: 0.48,
        skillName: 'Đặt C4', skillMaxCd: 7, color: '#f97316',
        skillDesc: 'Đặt C4 phá mục tiêu & cài 4 quả Mìn chống tăng trước trận [M].',
        passive: 'Mang sẵn 4 Mìn chống tăng + 1 ống LAW.'
    },
    {
        id: 'at1', key: 'AT1', defenseOnly: true, svgFallback: 'leader',
        name: 'CHỐNG TĂNG 1', role: 'Xạ thủ Chống tăng LAW',
        weapon: 'Súng trường AK-74M + 2× LAW',
        hp: 150, speed: 88, stealthSpeed: 62, range: 220, damage: 46, fireRate: 0.5,
        skillName: 'Xung kích', skillMaxCd: 12, color: '#ef4444',
        skillDesc: 'Bắn loạt đạn xung kích + mang sẵn 2 ống phóng chống tăng LAW diệt ZBD & Tàu đổ bộ!',
        passive: 'Khắc tinh của xe bọc thép ZBD-05 & tàu đổ bộ.'
    },
    {
        id: 'at2', key: 'AT2', defenseOnly: true, svgFallback: 'assault2',
        name: 'CHỐNG TĂNG 2', role: 'Xạ thủ Chống tăng LAW',
        weapon: 'Súng trường AK-74M + 2× LAW',
        hp: 150, speed: 88, stealthSpeed: 62, range: 220, damage: 46, fireRate: 0.5,
        skillName: 'Xung kích', skillMaxCd: 12, color: '#dc2626',
        skillDesc: 'Bắn loạt đạn xung kích + mang sẵn 2 ống phóng chống tăng LAW diệt ZBD & Tàu đổ bộ!',
        passive: 'Khắc tinh của xe bọc thép ZBD-05 & tàu đổ bộ.'
    },
    {
        id: 'mg2', key: 'M2', defenseOnly: true, svgFallback: 'mg',
        name: 'ĐẠI LIÊN 2', role: 'Trung liên áp chế cánh trái',
        weapon: 'Trung liên M249 SAW',
        hp: 185, speed: 78, stealthSpeed: 54, range: 255, damage: 34, fireRate: 0.24,
        skillName: 'Áp chế', skillMaxCd: 14, color: '#f87171',
        skillDesc: 'Xả bão đạn áp chế trúng tối đa 5 tên địch trong bán kính 280m.',
        passive: 'Giáp dày 185 HP, ghìm đầu lính thủy đánh bộ đổ bộ.'
    },
    {
        id: 'mg3', key: 'M3', defenseOnly: true, svgFallback: 'mg',
        name: 'ĐẠI LIÊN 3', role: 'Trung liên áp chế cánh phải',
        weapon: 'Trung liên PKM 7.62mm',
        hp: 190, speed: 76, stealthSpeed: 52, range: 260, damage: 38, fireRate: 0.27,
        skillName: 'Áp chế', skillMaxCd: 14, color: '#fb7185',
        skillDesc: 'Xả bão đạn áp chế trúng tối đa 5 tên địch trong bán kính 280m.',
        passive: 'Giáp dày 190 HP, hỏa lực mạnh.'
    },
    {
        id: 'sniper3', key: 'S3', defenseOnly: true, svgFallback: 'sniper',
        name: 'XẠ THỦ 3', role: 'Bắn tỉa xuyên giáp Tây Bắc',
        weapon: 'Bắn tỉa SVD Dragunov',
        hp: 110, speed: 86, stealthSpeed: 62, range: 440, damage: 108, fireRate: 1.9,
        skillName: 'Bắn tỉa', skillMaxCd: 12, color: '#38bdf8',
        skillDesc: 'Phát bắn xuyên giáp tầm siêu xa bắn tỉa xuồng cao tốc & lính AT địch.',
        passive: 'Tăng +30% tầm bắn khi đứng trên lô cốt/chòi gác.'
    },
    {
        id: 'sniper4', key: 'S4', defenseOnly: true, svgFallback: 'sniper2',
        name: 'XẠ THỦ 4', role: 'Bắn tỉa xuyên giáp Đông Bắc',
        weapon: 'Bắn tỉa M110 SASS',
        hp: 110, speed: 86, stealthSpeed: 62, range: 435, damage: 106, fireRate: 1.9,
        skillName: 'Bắn tỉa', skillMaxCd: 12, color: '#0ea5e9',
        skillDesc: 'Phát bắn xuyên giáp tầm siêu xa.',
        passive: 'Tăng +30% tầm bắn khi đứng trên lô cốt/chòi gác.'
    },
    {
        id: 'assault3', key: 'D2', defenseOnly: true, svgFallback: 'assault2',
        name: 'ĐỘT KÍCH 2', role: 'Bộ binh tuyến đầu',
        weapon: 'Súng trường SCAR-L',
        hp: 155, speed: 94, stealthSpeed: 68, range: 225, damage: 46, fireRate: 0.46,
        skillName: 'Xung kích', skillMaxCd: 11, color: '#34d399',
        skillDesc: 'Hồi +30 HP và xả loạt đạn vào 3 địch gần nhất.',
        passive: 'Cơ động nhanh, bịt lỗ hổng chiến hào.'
    },
    {
        id: 'assault4', key: 'D3', defenseOnly: true, svgFallback: 'assault2',
        name: 'ĐỘT KÍCH 3', role: 'Bộ binh tuyến đầu',
        weapon: 'Súng trường AK-47M',
        hp: 155, speed: 94, stealthSpeed: 68, range: 225, damage: 48, fireRate: 0.48,
        skillName: 'Xung kích', skillMaxCd: 11, color: '#10b981',
        skillDesc: 'Hồi +30 HP và xả loạt đạn vào 3 địch gần nhất.',
        passive: 'Cơ động nhanh, giữ vững bãi đổ bộ.'
    },
    {
        id: 'assault5', key: 'D4', defenseOnly: true, svgFallback: 'leader',
        name: 'ĐỘT KÍCH 4', role: 'Bộ binh dự bị HQ',
        weapon: 'Súng trường M4A1-S',
        hp: 155, speed: 94, stealthSpeed: 68, range: 225, damage: 46, fireRate: 0.46,
        skillName: 'Xung kích', skillMaxCd: 11, color: '#059669',
        skillDesc: 'Hồi +30 HP và xả loạt đạn vào 3 địch gần nhất.',
        passive: 'Phản ứng nhanh bảo vệ Bộ Chỉ Huy.'
    },
    {
        id: 'medic2', key: 'Y2', defenseOnly: true, svgFallback: 'medic',
        name: 'QUÂN Y 2', role: 'Cứu thương tuyến đầu',
        weapon: 'Tiểu liên MP5-SD',
        hp: 122, speed: 114, stealthSpeed: 84, range: 175, damage: 34, fireRate: 0.52,
        skillName: 'Hồi máu', skillMaxCd: 14, color: '#f472b6',
        skillDesc: 'Hồi +65 HP diện rộng cho toàn bộ đồng đội trong bán kính 140m.',
        passive: 'Chạy siêu nhanh, cứu thương chiến sĩ gục ngã.'
    }
,
    {
        id: 'recruit1', svgKey: 'leader', key: '9', name: 'TÂN BINH 1', role: 'Tân binh chi viện (Thay thế khi đồng đội bị giam)',
        recruitOnly: true, weapon: 'Súng trường AKM-VN', hp: 78, damage: 24, fireRate: 0.44, range: 235, speed: 88, stealthSpeed: 54,
        visionRange: 215, color: '#94a3b8', skillName: 'Mồi nhử', skillCd: 14, skillDesc: 'Ném đá đánh lạc hướng địch gần đó.'
    },
    {
        id: 'recruit2', svgKey: 'medic', key: '0', name: 'TÂN BINH 2', role: 'Tân binh yểm trợ (Thay thế khi đồng đội bị giam)',
        recruitOnly: true, weapon: 'Súng trường AKM-VN', hp: 78, damage: 24, fireRate: 0.44, range: 235, speed: 88, stealthSpeed: 54,
        visionRange: 215, color: '#cbd5e1', skillName: 'Băng bó nhanh', skillCd: 16, skillDesc: 'Tự sơ cứu hồi nhẹ HP cho bản thân.'
    }
];

function boxWalls(prefix, x, y, w, h, openings = [], type = 'wall') {
    const walls = [];
    const addSide = (side, x1, y1, x2, y2, isHoriz) => {
        const origin = isHoriz ? x1 : y1;
        const limit = isHoriz ? x2 : y2;
        const span = limit - origin;
        const ops = openings
            .filter(o => o.side === side)
            .map(o => {
                let st = o.start, en = o.end;
                // Support relative offsets (0 <= start < end <= span) as well as absolute world coordinates
                if (origin > 0 && st < origin && en <= span + 1) {
                    st = origin + st;
                    en = origin + en;
                }
                st = Math.max(origin, Math.min(limit, st));
                en = Math.max(st, Math.min(limit, en));
                return { ...o, start: st, end: en };
            })
            .filter(o => o.end > o.start)
            .sort((a, b) => a.start - b.start);
        let cursor = origin;
        let idx = 0;
        for (const op of ops) {
            if (op.start > cursor) {
                walls.push({
                    id: `${prefix}_${side}_${idx++}`,
                    x1: isHoriz ? cursor : x1, y1: isHoriz ? y1 : cursor,
                    x2: isHoriz ? op.start : x2, y2: isHoriz ? y2 : op.start,
                    type, blocksSight: type !== 'fence' && type !== 'sandbag', blocksMove: true
                });
            }
            if (op.weakId) {
                walls.push({
                    id: op.weakId,
                    x1: isHoriz ? op.start : x1, y1: isHoriz ? y1 : op.start,
                    x2: isHoriz ? op.end : x2, y2: isHoriz ? y2 : op.end,
                    type: 'weak_wall', blocksSight: true, blocksMove: true
                });
            }
            cursor = Math.max(cursor, op.end);
        }
        if (cursor < limit) {
            walls.push({
                id: `${prefix}_${side}_${idx++}`,
                x1: isHoriz ? cursor : x1, y1: isHoriz ? y1 : cursor,
                x2: isHoriz ? limit : x2, y2: isHoriz ? y2 : limit,
                type, blocksSight: type !== 'fence' && type !== 'sandbag', blocksMove: true
            });
        }
    };
    addSide('top', x, y, x + w, y, true);
    addSide('bottom', x, y + h, x + w, y + h, true);
    addSide('left', x, y, x, y + h, false);
    addSide('right', x + w, y, x + w, y + h, false);
    return walls;
}

