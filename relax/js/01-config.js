// =========================================================================
// 01-config.js — Cấu hình chung, Độ khó (DIFFICULTIES), Kho vũ khí (WEAPON_CATALOG) & Lưu trữ Profile
// =========================================================================
'use strict';

let WORLD_W = 1400;
let WORLD_H = 900;

const DIFFICULTIES = {
    normal: {
        id: 'normal', label: 'TÂN BINH (THƯỜNG)', badge: 'THƯỜNG', rewardMult: 1.0,
        badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
        hint: 'Độ khó: TÂN BINH — Thưởng ×1.0, tắt phát hiện xác đồng đội',
        visionMult: 0.86, dmgMult: 0.78, susMult: 0.76, reinforceSize: 2, radioTime: 6.2, corpseDetect: false
    },
    hard: {
        id: 'hard', label: 'ĐẶC NHIỆM (KHÓ)', badge: 'KHÓ', rewardMult: 1.35,
        badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
        hint: 'Độ khó: ĐẶC NHIỆM (KHÓ) — Thưởng ×1.35, Phát hiện xác & Tiếp viện BẬT',
        visionMult: 1.04, dmgMult: 1.05, susMult: 1.1, reinforceSize: 3, radioTime: 4.5, corpseDetect: true
    },
    nightmare: {
        id: 'nightmare', label: 'ÁC MỘNG (SIÊU KHÓ)', badge: 'SIÊU KHÓ', rewardMult: 1.75,
        badgeClass: 'bg-red-500/25 text-red-300 border-red-500/50',
        hint: 'Độ khó: ÁC MỘNG — Thưởng ×1.75, Tầm nhìn rộng, Tiếp viện 4 lính siêu nhanh!',
        visionMult: 1.18, dmgMult: 1.32, susMult: 1.38, reinforceSize: 4, radioTime: 3.3, corpseDetect: true
    }
};
const SQUAD_SIZE_MULT = { 9: 1.0, 8: 1.06, 7: 1.12, 6: 1.0, 5: 1.12, 4: 1.3, 3: 1.65, 2: 2.15, 1: 2.85 };
const SURVIVE_TIME_MULT = { 3: 1.0, 5: 1.4, 7: 1.85 };
let defenseSurviveMins = 5;
let currentDifficulty = 'hard';

// --- PERSISTENT COMMANDER ECONOMY & UPGRADES ---
const WEAPON_CATALOG = {
    default: { key: 'default', name: 'Mặc định theo vai trò', short: 'Mặc định', desc: 'Giữ nguyên súng đặc trưng của từng vị trí', ammo: 60 },
    ak47: { key: 'ak47', name: 'AK-47M (7.62mm)', short: 'AK-47M', damage: 58, range: 235, fireRate: 0.54, ammo: 60, desc: 'Sát thương cao 58 DMG • Tầm 235m • Đanh & uy lực' },
    ak74: { key: 'ak74', name: 'AK-74M (5.45mm)', short: 'AK-74M', damage: 48, range: 245, fireRate: 0.45, ammo: 72, desc: 'Cân bằng 48 DMG • Tầm 245m • Tốc độ bắn nhanh' },
    m4a1: { key: 'm4a1', name: 'M4A1-S (5.56mm)', short: 'M4A1-S', damage: 45, range: 230, fireRate: 0.46, ammo: 72, desc: 'Ổn định 45 DMG • Giảm thanh êm • Tầm 230m' },
    scarh: { key: 'scarh', name: 'SCAR-H (7.62 NATO)', short: 'SCAR-H', damage: 64, range: 265, fireRate: 0.60, ammo: 48, armorPiercing: true, desc: 'Xuyên giáp nhẹ 64 DMG • Tầm 265m • Chuẩn xác' },
    mp7: { key: 'mp7', name: 'MP7-S (SMG)', short: 'MP7-S', damage: 38, range: 195, fireRate: 0.33, ammo: 90, desc: 'Xả đạn siêu tốc 0.33s • Cận chiến cực mạnh' },
    svd: { key: 'svd', name: 'SVD Dragunov', short: 'SVD', damage: 118, range: 445, fireRate: 1.85, ammo: 30, armorPiercing: true, desc: 'Bắn tỉa 118 DMG • Tầm 445m • Xuyên giáp' },
    stv025: { key: 'stv025', name: 'STV-025 (7.62mm + Phóng lựu 40mm)', short: 'STV-025', damage: 54, range: 480, fireRate: 0.42, ammo: 72, hasUgl: true, uglAmmo: 4, desc: '🇻🇳 STV-025 cải tiến cơ động (54 DMG • Tầm 480m • 0.42s) + Ống phóng lựu 40mm SPL-40 (4 quả • tầm 410m)!' },
    stv215: { key: 'stv215', name: 'STV-215 (Carbine + Phóng lựu 40mm)', short: 'STV-215', damage: 52, range: 400, fireRate: 0.39, ammo: 78, hasUgl: true, uglAmmo: 4, desc: '🇻🇳 STV-215 nòng ngắn CQB siêu nhanh (52 DMG • Tầm 400m • 0.39s) + Ống phóng lựu 40mm SPL-40 (4 quả • tầm 410m)!' },
    stv380: { key: 'stv380', name: 'STV-380 (Tiêu chuẩn + Phóng lựu 40mm)', short: 'STV-380', damage: 62, range: 600, fireRate: 0.47, ammo: 68, armorPiercing: true, hasUgl: true, uglAmmo: 5, desc: '🇻🇳 STV-380 nòng dài tiêu chuẩn QĐND (62 DMG • Tầm hiệu quả 600m • Xuyên giáp) + Ống phóng lựu 40mm SPL-40 (5 quả • tầm 410m)!' },
    glock19: { key: 'glock19', name: 'Glock 19 Gen5 (Súng lục 9mm NATO)', short: 'Glock-19', damage: 28, range: 145, fireRate: 0.36, ammo: 68, isPistol: true, speedMult: 1.24, desc: '🇺🇸 Súng lục đặc nhiệm 9mm (28 DMG • Tầm 145m • 0.36s) — Nhẹ, tăng +24% tốc độ di chuyển (không dùng cho Bắn tỉa/Đại liên/AT).' },
    makarov: { key: 'makarov', name: 'PB / PM Makarov (Súng lục Nga)', short: 'Makarov', damage: 26, range: 135, fireRate: 0.40, ammo: 56, isPistol: true, speedMult: 1.26, desc: '🇷🇺 Súng lục giảm thanh Nga 9×18mm (26 DMG • Tầm 135m • Cực êm) — Gọn nhẹ nhất, tăng +26% tốc độ di chuyển (không dùng cho Bắn tỉa/Đại liên/AT).' },
    qsz92: { key: 'qsz92', name: 'QSZ-92 / Type 92 (Súng lục Trung Quốc)', short: 'QSZ-92', damage: 31, range: 150, fireRate: 0.38, ammo: 60, isPistol: true, armorPiercing: true, speedMult: 1.22, desc: '🇨🇳 Súng lục đặc nhiệm 5.8×21mm xuyên giáp nhẹ (31 DMG • Tầm 150m) — Tăng +22% tốc độ di chuyển (không dùng cho Bắn tỉa/Đại liên/AT).' }
};
const DEFAULT_PROFILE = {
    credits: 650,
    supports: { uav: 2, artillery: 1, bm21: 0, tos1a: 0, himars: 0, cas: 1, tandem: 1, mq9: 0, s125: 0, su34: 0, f35: 0, f22: 0, b52: 0, tu160: 0, b2: 0 },
    upgrades: { armor: 0, firepower: 0, suppressor: 0, mobility: 0, optics: 0, tacticalCd: 0 },
    loadout: { weapon: 'default', perUnit: {}, suppressor: true, acog: false, extMag: false, lawPerUnit: 1 },
    completedMissions: [],
    jailedUnits: {}
};
let profile = loadProfile();

function loadProfile() {
    try {
        const raw = localStorage.getItem('cdbm_commander_profile_v1');
        if (raw) {
            const p = JSON.parse(raw);
            return {
                credits: typeof p.credits === 'number' ? p.credits : DEFAULT_PROFILE.credits,
                supports: { ...DEFAULT_PROFILE.supports, ...(p.supports || {}) },
                upgrades: { ...DEFAULT_PROFILE.upgrades, ...(p.upgrades || {}) },
                loadout: { ...DEFAULT_PROFILE.loadout, ...(p.loadout || {}) },
                completedMissions: Array.isArray(p.completedMissions) ? p.completedMissions : []
            };
        }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_PROFILE));
}

function saveProfile() {
    try { localStorage.setItem('cdbm_commander_profile_v1', JSON.stringify(profile)); } catch (e) {}
}

const UPGRADE_CATALOG = [
    { id: 'armor', icon: '🛡️', name: 'Giáp Kevlar', maxLv: 3, costs: [260, 460, 720], desc: '+25 HP tối đa cho mỗi đặc nhiệm / cấp.' },
    { id: 'firepower', icon: '🔫', name: 'Đạn Xuyên Giáp', maxLv: 3, costs: [300, 540, 820], desc: '+14% sát thương súng & xuyên giáp Lính Giáp Nặng tốt hơn / cấp.' },
    { id: 'suppressor', icon: '🔇', name: 'Giảm Thanh Mk.II', maxLv: 3, costs: [240, 440, 700], desc: '-28% bán kính tiếng súng & giảm tốc độ nghi ngờ của địch / cấp.' },
    { id: 'mobility', icon: '👢', name: 'Giày Cơ Động', maxLv: 3, costs: [220, 400, 650], desc: '+12% tốc độ di chuyển & lén lút / cấp.' },
    { id: 'optics', icon: '🔭', name: 'Ống Ngắm Quang Học', maxLv: 3, costs: [280, 500, 780], desc: '+12% tầm bắn & +60m tầm nhìn phá Sương mù / cấp.' },
    { id: 'tacticalCd', icon: '⚡', name: 'Bộ Sạc Kỹ Năng', maxLv: 3, costs: [250, 460, 740], desc: '-15% thời gian hồi kỹ năng toàn đội / cấp.' }
];

const SUPPORT_CATALOG = [
    { id: 'uav', icon: '🛸', name: 'UAV Trinh Sát', cost: 140, maxStock: 5, color: 'text-cyan-300', desc: 'Bay vòng 18s quét sạch Sương mù bán kính 410m, lộ địch, camera, laser & thùng nổ.' },
    { id: 'tandem', icon: '🎯', name: 'Chống Tăng 2 Tầng (RPG-29 / Javelin Tandem)', cost: 220, maxStock: 6, color: 'text-amber-300', desc: 'Đầu đạn nổ kép 2 tầng: Tầng 1 kích hoạt phá giáp phản ứng nổ ERA, Tầng 2 xuyên giáp hạ gục T-90S/T-90M trong 1 phát bắn (tầm 440m, phím J)!' },
    { id: 'artillery', icon: '💥', name: 'Đạn Pháo Binh 155mm', cost: 240, maxStock: 4, color: 'text-orange-300', desc: 'Dội 5 quả pháo hạng nặng xuống vùng 170m, phá tường yếu, dây thép gai & mục tiêu C4 (dùng mọi map).' },
    { id: 'bm21', icon: '🔥', name: 'BM-21 Grad (18 quả 122mm)', cost: 460, maxStock: 3, color: 'text-amber-300', desc: 'Pháo phản lực bắn loạt 18 quả độ tản mát rộng (R=340m) cày nát chiến hào & đội hình đông (chỉ có trên các chiến trường Nga/Đông Âu/Á/Trung Đông).' },
    { id: 'tos1a', icon: '☄️', name: 'TOS-1A Solntsepyok (12 quả Nhiệt áp)', cost: 680, maxStock: 3, color: 'text-rose-300', desc: 'Pháo phản lực nhiệt áp 220mm (12 quả, R=260m): sóng xung kích lửa cực lớn thiêu rụi boong-ke, chiến hào & bóc giáp ERA (chiến trường Nga/Belarus/Trung Đông/Caracas).' },
    { id: 'himars', icon: '🎯', name: 'M142 HIMARS (6 quả GMLRS)', cost: 720, maxStock: 3, color: 'text-sky-300', desc: 'Pháo phản lực dẫn đường GPS (6 quả, độ tản mát gọn 105m) tự khóa SAM, T-90 & xe bọc thép (chỉ có ở các chiến dịch hiện đại Mỹ/NATO/Toàn cầu).' },
    { id: 'cas', icon: '✈️', name: 'Không Kích Su-30 / Su-22', cost: 380, maxStock: 4, color: 'text-red-300', desc: 'Không kích tiêu chuẩn (50% nguy cơ bị SAM/HQ đánh chặn khi chưa phá phòng không).' },
    { id: 's125', icon: '🚀', name: 'Tổ hợp S-125-2TM Pechora', cost: 520, maxStock: 3, color: 'text-emerald-300', desc: 'Triển khai trận địa phòng không S-125-2TM (4 quả V-601P): tự bắn hạ UAV trinh sát địch (1100m), giảm 15% SAM địch & diệt tăng/SAM trong 580m!' },
    { id: 'mq9', icon: '🛸', name: 'MQ-9 Reaper (UCAV 4× Hellfire)', cost: 650, maxStock: 3, color: 'text-teal-300', desc: 'UCAV bay vòng 16s vừa quét sạch Sương mù (440m) vừa tự khóa & phóng 4 tên lửa AGM-114 Hellfire diệt tăng/SAM/địch (28% bị SAM chặn).' },
    { id: 'su34', icon: '⚡', name: 'Su-34 Fullback (Siêu CAS)', cost: 950, maxStock: 3, color: 'text-cyan-300', desc: 'Siêu tiêm kích bom bọc giáp & tác chiến điện tử Khibiny (30% SAM chặn). Phóng 2 tên lửa Kh-59M diệt SAM/Tăng + rải 6 quả bom lượn FAB-500 UMPK!' },
    { id: 'f35', icon: '✈️', name: 'F-35 Lightning II (Tàng hình)', cost: 1200, maxStock: 3, color: 'text-sky-300', desc: 'Tàng hình cao (chỉ 15% bị SAM chặn!). Cắt 3 quả bom lượn JDAM xuyên boong-ke & diệt SAM.' },
    { id: 'f22', icon: '🦅', name: 'F-22 Raptor (Đánh chặn)', cost: 1450, maxStock: 3, color: 'text-indigo-300', desc: 'Thống trị bầu trời (chỉ 10% bị SAM chặn!). Quét 650m diệt tới 3 J-20/Su-30, UAV địch & SAM!' },
    { id: 'b52', icon: '🛩️', name: 'B-52 Stratofortress (Rải thảm 20 Bom)', cost: 1850, maxStock: 2, color: 'text-slate-200', desc: 'Pháo đài bay chiến lược 8 động cơ (38% SAM chặn — nên phá SAM trước!). Rải thảm 20 quả bom hạng nặng dọc hành lang khổng lồ 1200m!' },
    { id: 'tu160', icon: '🦢', name: 'Tu-160 Blackjack (Thiên Nga Trắng)', cost: 2150, maxStock: 2, color: 'text-slate-100', desc: 'Oanh tạc cơ chiến lược siêu thanh (18% SAM chặn). Phóng loạt 4 tên lửa hành trình Kh-101 phá ERA/SAM/T-90 + rải 10 bom nhiệt áp hạng nặng dọc tuyến 1040m!' },
    { id: 'b2',  icon: '🦇', name: 'B-2 Spirit (Oanh tạc cơ tàng hình)', cost: 2350, maxStock: 2, color: 'text-amber-300', desc: 'Oanh tạc cơ tàng hình chiến lược (chỉ 5% bị SAM chặn!). Rải thảm 14 quả bom hạng nặng san phẳng căn cứ!' }
];

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const miniCanvas = document.getElementById('minimapCanvas');
const miniCtx = miniCanvas.getContext('2d');

const terrainCanvas = document.createElement('canvas');
terrainCanvas.width = WORLD_W;
terrainCanvas.height = WORLD_H;
const tCtx = terrainCanvas.getContext('2d');

// Low-res Fog of War canvas (1/8 resolution for ultra-smooth 60fps)
const fogCanvas = document.createElement('canvas');
const fogCtx = fogCanvas.getContext('2d');
const FOG_SCALE = 8;

const camera = { x: WORLD_W / 2, y: WORLD_H / 2, zoom: 1, minZoom: 0.32, maxZoom: 2.5 };

