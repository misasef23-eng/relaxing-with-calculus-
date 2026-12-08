// =========================================================================
// 04-missions.js — Dữ liệu 44 bản đồ (TUT-00, TB1 OP-00, OP-01..OP-42) & Bộ làm giàu bản đồ tự động
// =========================================================================
'use strict';

// =========================================================================
// 8 MISSIONS: OP-00 BOOTCAMP + OP-01..05 (2000x1300) + OP-06..07 (2400x1500 FOG)
// =========================================================================
const MISSIONS = [
    // TUT-00: HUẤN LUYỆN NHANH CƠ BẢN (CHIẾU ĐÈN TỪNG BƯỚC CHO NGƯỜI MỚI - 1400 x 900)
    {
        id: 99, code: 'TUT-00', isTutorial: true, isSpotlightTutorial: true, baseReward: 250, fogOfWar: false,
        worldW: 1400, worldH: 900,
        name: 'HUẤN LUYỆN NHANH - CƠ BẢN',
        inspiration: 'Hướng dẫn chiếu đèn từng nút cho người mới làm quen (2 phút)',
        terrain: 'bootcamp', terrainLabel: 'Sân tập cơ bản (1400×900)',
        weather: 'clear', difficulty: '★☆☆☆☆ (Người mới)', diffColor: 'text-emerald-300',
        briefing: 'Bản đồ thu gọn cơ bản có chế độ CHIẾU ĐÈN hướng dẫn từng thao tác: Chọn lính → Vẽ đường di chuyển → Ấn Thực thi → Mở khóa Bắn → Mở khay Vũ khí → Rút về LZ.',
        extraction: { x: 1150, y: 760, r: 72, label: 'VÙNG RÚT QUÂN (LZ)', type: 'heli' },
        requireSquadExtract: false,
        trenchWater: { x: 525, y: 110, w: 72, h: 325 },
        squadSpawns: [{ x: 165, y: 730 }, { x: 225, y: 730 }],
        coverZones: [
            { x: 290, y: 560, r: 52, style: 'bush' },
            { x: 420, y: 420, r: 48, style: 'bush' },
            { x: 760, y: 520, r: 48, style: 'bush' }
        ],
        trees: [{ x: 65, y: 85, r: 44 }, { x: 1335, y: 95, r: 44 }, { x: 1335, y: 820, r: 46 }],
        vantagePoints: [{ x: 455, y: 260, r: 34, label: 'ĐÀI QUAN SÁT' }],
        barrels: [{ id: 'brl_sp_1', x: 710, y: 255 }],
        tunnels: [], lasers: [],
        walls: [
            ...boxWalls('tut_kh', 950, 150, 300, 280, [
                { side: 'left', start: 195, end: 285, weakId: 'weak_tut_1' },
                { side: 'bottom', start: 1065, end: 1135 }
            ], 'wall')
        ],
        hostages: [], c4Targets: [], intels: [], breakers: [], cameras: [],
        reinforcementSpawns: [],
        enemies: [
            { id: 'tut_sp_1', role: 'rifle', x: 460, y: 540, hp: 65, damage: 4, visionRange: 145, fov: 0.85, patrol: [{ x: 460, y: 540 }], lookAngle: 0 },
            { id: 'tut_sp_2', role: 'rifle', x: 745, y: 255, hp: 70, damage: 4, visionRange: 165, fov: 0.9, patrol: [{ x: 745, y: 255 }], lookAngle: Math.PI }
        ]
    },

    // OP-00: TRƯỜNG BẮN QUỐC GIA KHU VỰC 1 (TB1) - 6400 x 4000
    {
        id: 0, code: 'OP-00', isTutorial: false, isTrainingRange: true, baseReward: 350, fogOfWar: false,
        worldW: 6400, worldH: 4000,
        name: 'TRƯỜNG BẮN QUỐC GIA KHU VỰC 1 (TB1)',
        inspiration: 'Trường bắn tổng hợp TB1 (Lục Ngạn) • Bắn đạn thật • MLRS • Không quân • Tập lái thiết giáp',
        terrain: 'tb1_range', terrainLabel: 'Trường bắn TB1 — Núi, Sông, Công sự & Bãi tập lái (6400×4000)',
        weather: 'clear', difficulty: '★☆☆☆☆ (Huấn luyện tổng hợp)', diffColor: 'text-emerald-300',
        briefing: 'Trường bắn Quốc gia Khu vực 1 (TB1) quy mô lớn với ĐẦY ĐỦ địa hình: Núi đá 500m, Sông Lục Nam, Hầm hào công sự khổng lồ, Khu tập bắn Bộ binh/SPL-40/Tandem, Khu tác xạ Pháo phản lực (BM-21, TOS-1A, HIMARS), Bãi ném bom B-52/Tu-160/F-35 (MIỄN PHÍ 100%) và Bãi tập lái 5 xe thiết giáp (BMP-1, XCB-01, Stryker, ZBD-05, T-90S) đủ 5 bài: Đường trường, Đường cua, Vượt sông, Vượt hầm hào & Leo núi!',
        extraction: { x: 420, y: 3620, r: 95, label: 'SỞ CHỈ HUY / KẾT THÚC BÀI TẬP (LZ)', type: 'heli' },
        requireSquadExtract: false,
        squadSpawns: [
            { x: 380, y: 3180 }, { x: 440, y: 3180 }, { x: 500, y: 3180 }, { x: 560, y: 3180 },
            { x: 380, y: 3250 }, { x: 440, y: 3250 }, { x: 500, y: 3250 }, { x: 560, y: 3250 }
        ],
        riverPoints: [
            { x: 3280, y: -60 }, { x: 3160, y: 520 }, { x: 3320, y: 1120 },
            { x: 3180, y: 1750 }, { x: 3160, y: 2220 }, { x: 3280, y: 2780 },
            { x: 3140, y: 3380 }, { x: 3220, y: 4060 }
        ],
        riverWidth: 220,
        riverFords: [
            { x: 3170, y: 2200, w: 320, h: 360, label: 'BẾN BƠI THIẾT GIÁP' },
            { x: 3150, y: 3420, w: 300, h: 160, label: 'CẦU BÊ TÔNG TB1' },
            { x: 3155, y: 3578, w: 330, h: 48, label: 'CẦU GỖ BỘ BINH' }
        ],
        bridges: [
            { cx: 3155, cy: 3420, length: 350, width: 160, angle: 0 },
            { cx: 3155, cy: 3578, length: 340, width: 48, angle: 0 }
        ],
        tb1AntiTankDitches: [
            { x: 1850, y: 1820, w: 760, h: 66 },
            { x: 1850, y: 2020, w: 760, h: 66 },
            { x: 1850, y: 2220, w: 760, h: 66 }
        ],
        trenches: [
            { x1: 1700, y1: 1520, x2: 2760, y2: 1520 },
            { x1: 1700, y1: 1520, x2: 1700, y2: 2480 },
            { x1: 2760, y1: 1520, x2: 2760, y2: 2480 },
            { x1: 1700, y1: 2480, x2: 2760, y2: 2480 },
            { x1: 1820, y1: 1680, x2: 2640, y2: 1680 },
            { x1: 1820, y1: 2340, x2: 2640, y2: 2340 },
            { x1: 3820, y1: 1650, x2: 4780, y2: 1650 },
            { x1: 3820, y1: 2050, x2: 4780, y2: 2050 },
            // Hầm hào phòng thủ bao quanh Trạm Cấp Phát Vũ Khí TB1 (x:490..790, y:2745..2965)
            { x1: 495, y1: 2748, x2: 785, y2: 2748 },
            { x1: 495, y1: 2748, x2: 495, y2: 2940 },
            { x1: 785, y1: 2748, x2: 785, y2: 2940 },
            // Barbed wire around Khu Cắm Trại, Câu Cá & Cà Phê Dã Chiến (East of Khu E: x:2420..2980, y:400..900)
            { x1: 2420, y1: 400, x2: 2975, y2: 400 },
            { x1: 2420, y1: 900, x2: 2975, y2: 900 },
            { x1: 2420, y1: 400, x2: 2420, y2: 605 },
            { x1: 2420, y1: 695, x2: 2420, y2: 900 },
            // Safety barbed wire perimeter around Trường Bắn Bộ Binh (South of Khu E: x:220..1450, y:1685..2460)
            { x1: 220, y1: 1685, x2: 1450, y2: 1685 },
            { x1: 220, y1: 1685, x2: 220, y2: 2460 },
            { x1: 1450, y1: 1685, x2: 1450, y2: 2460 },
            { x1: 220, y1: 2460, x2: 550, y2: 2460 },
            { x1: 1040, y1: 2460, x2: 1450, y2: 2460 }
        ],
        tb1MountainZone: { cx: 1220, cy: 560, rx: 980, ry: 490, summitX: 1180, summitY: 420 },
        tb1Memorial: { x: 3465, y: 2450, r: 82 },
        tb1FieldArmory: { x: 640, y: 2865, r: 105 },
        solidBuildings: [
            // Khu A SW: Doanh trại, Nhà ăn, Kho xăng dầu & Trạm kỹ thuật
            { x: 845, y: 3640, w: 230, h: 68 },
            { x: 845, y: 3725, w: 230, h: 68 },
            { x: 1134, y: 3502, w: 152, h: 96 },
            { x: 1118, y: 3638, w: 184, h: 134 },
            // Khu Hậu Cần: Lều Quân Nhu & Trạm Quân Y
            { x: 1410, y: 2700, w: 155, h: 95 },
            { x: 1615, y: 2700, w: 155, h: 95 },
            // Khu G: 2 Kho Đạn & Trạm Radar
            { x: 5540, y: 3180, w: 240, h: 115 },
            { x: 5540, y: 3330, w: 240, h: 115 },
            { x: 5862, y: 3242, w: 116, h: 116 },
            // Nam Khu B1: 3 Biệt Thự Chỉ Huy & 2 Bốt Gác Cổng Chính
            { x: 1905, y: 3668, w: 240, h: 186 },
            { x: 2205, y: 3658, w: 270, h: 206 },
            { x: 2535, y: 3668, w: 240, h: 186 },
            { x: 2256, y: 3558, w: 28, h: 28 },
            { x: 2398, y: 3558, w: 28, h: 28 },
            // Đông Khu E: Quầy pha chế Cà phê & 3 Lều Cắm Trại
            { x: 2498, y: 464, w: 130, h: 26 },
            { x: 2491, y: 733, w: 68, h: 44 },
            { x: 2611, y: 773, w: 68, h: 44 },
            { x: 2741, y: 733, w: 68, h: 44 }
        ],
        tb1Checkpoints: [
            { id: 'cp_road', name: '1. ĐƯỜNG TRƯỜNG', x: 2520, y: 3420, r: 120, done: false },
            { id: 'cp_curve', name: '2. ĐƯỜNG CUA SLALOM', x: 4080, y: 3120, r: 125, done: false },
            { id: 'cp_river', name: '3. VƯỢT SÔNG BƠI NƯỚC', x: 3170, y: 2200, r: 135, done: false },
            { id: 'cp_trench', name: '4. VƯỢT HẦM HÀO CHỐNG TĂNG', x: 2230, y: 2050, r: 135, done: false },
            { id: 'cp_mountain', name: '5. LEO NÚI ĐỈNH 500m', x: 1180, y: 420, r: 130, done: false }
        ],
        coverZones: [
            { x: 360, y: 2420, r: 44, style: 'sandbag' }, { x: 560, y: 2420, r: 44, style: 'sandbag' },
            { x: 760, y: 2420, r: 44, style: 'sandbag' }, { x: 960, y: 2420, r: 44, style: 'sandbag' },
            { x: 1160, y: 2420, r: 44, style: 'sandbag' },
            { x: 1610, y: 1880, r: 52, style: 'bush' }, { x: 1610, y: 2180, r: 52, style: 'bush' },
            { x: 640, y: 1140, r: 56, style: 'bush' }, { x: 1780, y: 980, r: 58, style: 'bush' }
        ,
            // Vành đai cây xanh trồng dày đặc bao quanh Khu Biệt Thự Chỉ Huy TB1 (Nam Khu B1)
            { x: 1790, y: 3570, r: 44, style: 'pine' }, { x: 1782, y: 3655, r: 46, style: 'bush' },
            { x: 1785, y: 3745, r: 44, style: 'pine' }, { x: 1782, y: 3835, r: 46, style: 'peach' },
            { x: 1795, y: 3925, r: 46, style: 'pine' },
            { x: 1890, y: 3958, r: 44, style: 'bush' }, { x: 1995, y: 3960, r: 46, style: 'pine' },
            { x: 2100, y: 3958, r: 44, style: 'peach' }, { x: 2210, y: 3960, r: 46, style: 'bush' },
            { x: 2340, y: 3962, r: 46, style: 'pine' }, { x: 2470, y: 3960, r: 46, style: 'bush' },
            { x: 2580, y: 3958, r: 44, style: 'peach' }, { x: 2690, y: 3960, r: 46, style: 'pine' },
            { x: 2795, y: 3955, r: 44, style: 'bush' },
            { x: 2890, y: 3920, r: 46, style: 'pine' }, { x: 2895, y: 3830, r: 46, style: 'bush' },
            { x: 2892, y: 3740, r: 44, style: 'peach' }, { x: 2895, y: 3650, r: 46, style: 'pine' },
            { x: 1920, y: 3520, r: 38, style: 'pine' }, { x: 2045, y: 3518, r: 38, style: 'peach' },
            { x: 2165, y: 3520, r: 36, style: 'pine' }, { x: 2530, y: 3520, r: 36, style: 'pine' },
            { x: 2665, y: 3518, r: 38, style: 'peach' },
            // --- RỪNG CÂY XANH BAO PHỦ CÁC KHU VỰC CÒN LẠI CỦA TB1 (LỤC NGẠN) ---
            // 1) Rìa Tây, Bắc & Nam Khu A (Sở Chỉ Huy, Trạm Vũ Khí, UAV, Sân Trực Thăng & Kho Xăng Dầu)
            { x: 92, y: 2740, r: 46, style: 'pine' }, { x: 90, y: 2940, r: 48, style: 'bush' },
            { x: 92, y: 3140, r: 46, style: 'peach' }, { x: 90, y: 3340, r: 48, style: 'pine' },
            { x: 92, y: 3540, r: 46, style: 'bush' }, { x: 95, y: 3740, r: 48, style: 'pine' },
            { x: 185, y: 3890, r: 46, style: 'bush' }, { x: 360, y: 3905, r: 48, style: 'pine' },
            { x: 540, y: 3905, r: 46, style: 'peach' }, { x: 740, y: 3900, r: 48, style: 'bush' },
            { x: 1020, y: 3905, r: 46, style: 'pine' }, { x: 1320, y: 3895, r: 48, style: 'bush' },
            { x: 1460, y: 3680, r: 46, style: 'pine' }, { x: 1580, y: 3850, r: 48, style: 'peach' },
            // 2) Quanh Trường Bắn Bộ Binh & Núi Đá Tăng Gia (Tây Bắc)
            { x: 105, y: 1240, r: 48, style: 'pine' }, { x: 110, y: 1380, r: 46, style: 'bush' },
            { x: 115, y: 1680, r: 48, style: 'peach' }, { x: 112, y: 1980, r: 46, style: 'pine' },
            { x: 115, y: 2300, r: 48, style: 'bush' }, { x: 980, y: 1105, r: 44, style: 'pine' },
            { x: 1220, y: 1120, r: 46, style: 'bush' }, { x: 1500, y: 1760, r: 44, style: 'pine' },
            { x: 1510, y: 2040, r: 46, style: 'bush' }, { x: 1505, y: 2320, r: 44, style: 'peach' },
            // 3) Rừng ven sông quanh Khu Cắm Trại, Quán Cà Phê & Bến Câu Cá (Đông Khu E)
            { x: 2310, y: 240, r: 48, style: 'pine' }, { x: 2520, y: 220, r: 50, style: 'bush' },
            { x: 2740, y: 240, r: 48, style: 'peach' }, { x: 2940, y: 260, r: 46, style: 'pine' },
            { x: 2340, y: 420, r: 44, style: 'bush' }, { x: 2340, y: 880, r: 46, style: 'pine' },
            { x: 2480, y: 975, r: 44, style: 'peach' }, { x: 2720, y: 980, r: 46, style: 'bush' },
            { x: 2920, y: 970, r: 44, style: 'pine' }, { x: 2260, y: 1120, r: 48, style: 'bush' },
            { x: 2820, y: 1180, r: 46, style: 'pine' }, { x: 2950, y: 1340, r: 46, style: 'peach' },
            // 4) Quanh Khu Bếp Hoàng Cầm, Làng Đô Thị CQB (Khu I) & Khu Công Sự (Khu D)
            { x: 1320, y: 2840, r: 42, style: 'pine' }, { x: 1320, y: 3040, r: 44, style: 'bush' },
            { x: 1940, y: 2660, r: 46, style: 'peach' }, { x: 1720, y: 1410, r: 46, style: 'pine' }, { x: 2040, y: 1390, r: 48, style: 'bush' },
            { x: 2380, y: 1395, r: 46, style: 'peach' }, { x: 2740, y: 1405, r: 46, style: 'pine' },
            { x: 2880, y: 1720, r: 46, style: 'bush' }, { x: 2890, y: 2040, r: 46, style: 'pine' },
            // 5) Dọc Đường Trường B1, Đường Cua Slalom B2 & Bờ Đông Sông Lục Nam
            { x: 1620, y: 3560, r: 46, style: 'pine' }, { x: 1640, y: 3740, r: 48, style: 'bush' },
            { x: 3020, y: 3580, r: 46, style: 'peach' }, { x: 3010, y: 3860, r: 48, style: 'pine' },
            { x: 3460, y: 3540, r: 48, style: 'bush' }, { x: 4660, y: 3420, r: 46, style: 'bush' },
            { x: 4640, y: 3760, r: 48, style: 'peach' }, { x: 3920, y: 2840, r: 44, style: 'pine' },
            { x: 4480, y: 2740, r: 46, style: 'bush' }, { x: 4620, y: 2940, r: 44, style: 'pine' },
            // 6) Rừng bao quanh Khu G (Trận địa Pháo, Kho Đạn, Radar & Bãi Thể Lực — Đông Nam)
            { x: 4840, y: 3860, r: 48, style: 'pine' }, { x: 5080, y: 3880, r: 50, style: 'bush' },
            { x: 5340, y: 3870, r: 48, style: 'peach' }, { x: 5620, y: 3860, r: 50, style: 'pine' },
            { x: 5880, y: 3850, r: 48, style: 'bush' }, { x: 6140, y: 3840, r: 50, style: 'pine' },
            { x: 6220, y: 3620, r: 48, style: 'peach' }, { x: 6240, y: 3360, r: 50, style: 'bush' },
            { x: 6230, y: 3080, r: 48, style: 'pine' }, { x: 6220, y: 2800, r: 50, style: 'bush' },
            { x: 5840, y: 2660, r: 46, style: 'pine' }, { x: 6040, y: 2640, r: 48, style: 'peach' },
            { x: 4920, y: 2640, r: 46, style: 'bush' }, { x: 5320, y: 2640, r: 46, style: 'pine' },
            // 7) Rừng bao quanh Khu H (C-295M) & Khu F1/F2 (Tác xạ MLRS & Bãi Ném Bom — Đông Bắc)
            { x: 6160, y: 2420, r: 48, style: 'pine' }, { x: 6180, y: 2120, r: 50, style: 'bush' },
            { x: 6170, y: 1800, r: 48, style: 'peach' }, { x: 6180, y: 1480, r: 50, style: 'pine' },
            { x: 6190, y: 1160, r: 48, style: 'bush' }, { x: 6180, y: 820, r: 50, style: 'pine' },
            { x: 6190, y: 460, r: 48, style: 'peach' }, { x: 6160, y: 160, r: 48, style: 'bush' },
            { x: 3560, y: 220, r: 48, style: 'pine' }, { x: 3780, y: 260, r: 50, style: 'bush' },
            { x: 3640, y: 580, r: 48, style: 'peach' }, { x: 3840, y: 880, r: 50, style: 'pine' },
            { x: 3620, y: 1180, r: 48, style: 'bush' }, { x: 3560, y: 1620, r: 46, style: 'pine' },
            { x: 3580, y: 1960, r: 46, style: 'peach' }, { x: 5140, y: 1480, r: 46, style: 'bush' },
            { x: 5120, y: 2040, r: 46, style: 'pine' },
            // Cây cảnh & cây xanh trồng trang trí bên trong khuôn viên Khu Biệt Thự Chỉ Huy
            { x: 2175, y: 3695, r: 23, style: 'pine' }, { x: 2175, y: 3760, r: 22, style: 'peach' }, { x: 2175, y: 3825, r: 23, style: 'pine' },
            { x: 2505, y: 3695, r: 23, style: 'pine' }, { x: 2505, y: 3760, r: 22, style: 'peach' }, { x: 2505, y: 3825, r: 23, style: 'pine' },
            { x: 1882, y: 3700, r: 21, style: 'bush' }, { x: 1882, y: 3765, r: 21, style: 'peach' }, { x: 1882, y: 3835, r: 21, style: 'pine' },
            { x: 2798, y: 3700, r: 21, style: 'bush' }, { x: 2798, y: 3765, r: 21, style: 'peach' }, { x: 2798, y: 3835, r: 21, style: 'pine' },
            { x: 1970, y: 3592, r: 19, style: 'pine' }, { x: 2110, y: 3592, r: 19, style: 'peach' },
            { x: 2570, y: 3592, r: 19, style: 'peach' }, { x: 2710, y: 3592, r: 19, style: 'pine' },
            { x: 1955, y: 3878, r: 20, style: 'bush' }, { x: 2725, y: 3878, r: 20, style: 'bush' },
            // Rừng cây thông, đào rừng & cây tán rộng phủ xanh dày đặc trên các sườn Đồi Khu E (Đỉnh 500m)
            { x: 1519, y: 965, r: 42, style: 'pine' }, { x: 1389, y: 948, r: 42, style: 'bush' }, { x: 1155, y: 993, r: 42, style: 'pine' }, { x: 1023, y: 944, r: 42, style: 'peach' }, { x: 828, y: 944, r: 42, style: 'pine' }, { x: 574, y: 829, r: 42, style: 'bush' }, { x: 425, y: 750, r: 42, style: 'pine' }, { x: 412, y: 666, r: 42, style: 'bush' }, { x: 342, y: 594, r: 42, style: 'pine' }, { x: 365, y: 486, r: 42, style: 'peach' }, { x: 425, y: 431, r: 42, style: 'pine' }, { x: 466, y: 319, r: 42, style: 'bush' }, { x: 631, y: 289, r: 42, style: 'pine' }, { x: 721, y: 195, r: 42, style: 'bush' }, { x: 913, y: 194, r: 42, style: 'pine' }, { x: 1083, y: 135, r: 42, style: 'peach' }, { x: 1239, y: 160, r: 42, style: 'pine' }, { x: 1464, y: 149, r: 42, style: 'bush' }, { x: 1580, y: 195, r: 42, style: 'pine' }, { x: 1777, y: 235, r: 42, style: 'bush' }, { x: 1884, y: 293, r: 42, style: 'pine' }, { x: 1976, y: 378, r: 42, style: 'peach' }, { x: 2077, y: 437, r: 42, style: 'pine' }, { x: 2055, y: 551, r: 42, style: 'bush' }, { x: 2100, y: 603, r: 42, style: 'pine' }, { x: 2017, y: 725, r: 42, style: 'bush' }, { x: 1947, y: 763, r: 42, style: 'pine' }, { x: 1853, y: 869, r: 42, style: 'peach' }, { x: 1671, y: 888, r: 42, style: 'pine' }, { x: 1457, y: 858, r: 38, style: 'bush' }, { x: 1333, y: 877, r: 38, style: 'pine' }, { x: 1164, y: 890, r: 38, style: 'bush' }, { x: 700, y: 764, r: 38, style: 'pine' }, { x: 649, y: 739, r: 38, style: 'peach' }, { x: 563, y: 627, r: 38, style: 'pine' }, { x: 581, y: 475, r: 38, style: 'bush' }, { x: 960, y: 259, r: 38, style: 'pine' }, { x: 1133, y: 237, r: 38, style: 'bush' }, { x: 1255, y: 245, r: 38, style: 'pine' }, { x: 1468, y: 242, r: 38, style: 'peach' }, { x: 1566, y: 303, r: 38, style: 'pine' }, { x: 1721, y: 320, r: 38, style: 'bush' }, { x: 1816, y: 420, r: 38, style: 'pine' }, { x: 1924, y: 569, r: 38, style: 'bush' }, { x: 1855, y: 610, r: 38, style: 'pine' }, { x: 1846, y: 716, r: 38, style: 'peach' }, { x: 1574, y: 677, r: 34, style: 'pine' }, { x: 818, y: 433, r: 34, style: 'bush' }, { x: 974, y: 362, r: 34, style: 'pine' }, { x: 1633, y: 450, r: 34, style: 'bush' }, { x: 1694, y: 578, r: 34, style: 'pine' }, { x: 1020, y: 682, r: 30, style: 'peach' }, { x: 939, y: 618, r: 30, style: 'pine' }, { x: 1418, y: 423, r: 30, style: 'bush' }],
        trees: [
            // Rừng núi đá TB1 (NW Highland Forest)
            { x: 160, y: 180, r: 48, style: 'pine' }, { x: 280, y: 150, r: 52, style: 'peach' }, { x: 420, y: 185, r: 46, style: 'pine' }, { x: 560, y: 220, r: 50, style: 'pine' },
            { x: 210, y: 310, r: 50, style: 'pine' }, { x: 350, y: 330, r: 46, style: 'peach' }, { x: 490, y: 390, r: 48, style: 'pine' }, { x: 180, y: 490, r: 54, style: 'pine' },
            { x: 320, y: 540, r: 48, style: 'pine' }, { x: 460, y: 620, r: 50, style: 'peach' }, { x: 210, y: 720, r: 52, style: 'pine' }, { x: 370, y: 780, r: 46, style: 'pine' },
            { x: 520, y: 860, r: 50, style: 'pine' }, { x: 580, y: 1080, r: 46, style: 'pine' },
            { x: 190, y: 1180, r: 50, style: 'pine' }, { x: 350, y: 1240, r: 52, style: 'peach' }, { x: 760, y: 1180, r: 48, style: 'pine' }, { x: 940, y: 1230, r: 50, style: 'pine' },
            { x: 1140, y: 1260, r: 46, style: 'pine' }, { x: 1320, y: 1180, r: 48, style: 'peach' },
            // Sườn Đông Núi đá TB1
            { x: 1680, y: 180, r: 50, style: 'pine' }, { x: 1840, y: 220, r: 52, style: 'pine' }, { x: 2010, y: 260, r: 48, style: 'pine' }, { x: 2180, y: 210, r: 54, style: 'peach' },
            { x: 2350, y: 270, r: 50, style: 'pine' }, { x: 2520, y: 340, r: 48, style: 'pine' }, { x: 2440, y: 510, r: 52, style: 'pine' }, { x: 2590, y: 640, r: 50, style: 'peach' },
            { x: 2360, y: 760, r: 48, style: 'pine' }, { x: 2540, y: 890, r: 52, style: 'pine' }, { x: 2260, y: 980, r: 48, style: 'pine' }, { x: 2440, y: 1120, r: 50, style: 'peach' },
            { x: 2120, y: 1180, r: 46, style: 'pine' }, { x: 1920, y: 1240, r: 50, style: 'pine' }, { x: 2640, y: 1180, r: 48, style: 'pine' },
            // Hành lang cây xanh ven Sông Lục Nam (hai bờ Bắc & Nam, chừa Bến bơi & Cầu)
            { x: 2940, y: 220, r: 48, style: 'pine' }, { x: 2980, y: 440, r: 52, style: 'bush' }, { x: 2920, y: 680, r: 48, style: 'peach' }, { x: 2960, y: 920, r: 50, style: 'pine' },
            { x: 2940, y: 1160, r: 46, style: 'bush' }, { x: 2920, y: 1460, r: 50, style: 'peach' }, { x: 2950, y: 1740, r: 48, style: 'pine' },
            { x: 3440, y: 240, r: 50, style: 'bush' }, { x: 3520, y: 480, r: 52, style: 'peach' }, { x: 3460, y: 740, r: 48, style: 'pine' }, { x: 3540, y: 980, r: 50, style: 'bush' },
            { x: 3480, y: 1280, r: 48, style: 'peach' }, { x: 3520, y: 1580, r: 50, style: 'pine' }, { x: 3480, y: 1840, r: 46, style: 'bush' },
            { x: 2920, y: 2680, r: 50, style: 'peach' }, { x: 2960, y: 2940, r: 48, style: 'pine' }, { x: 2900, y: 3140, r: 46, style: 'bush' },
            { x: 3440, y: 2880, r: 48, style: 'peach' },
            // Cây thông & đào rừng trang nghiêm bao quanh sườn Khu Tưởng Niệm TB1
            { x: 3348, y: 2378, r: 34, style: 'pine' }, { x: 3338, y: 2448, r: 32, style: 'peach' },
            { x: 3352, y: 2522, r: 34, style: 'pine' }, { x: 3425, y: 2305, r: 32, style: 'pine' },
            { x: 3502, y: 2298, r: 30, style: 'peach' }, { x: 3428, y: 2588, r: 32, style: 'pine' },
            { x: 3502, y: 2592, r: 30, style: 'peach' }, { x: 3400, y: 3120, r: 46, style: 'pine' }, { x: 2940, y: 3720, r: 52, style: 'bush' }, { x: 3420, y: 3740, r: 50, style: 'peach' },
            // Hàng cây quanh Sở Chỉ Huy, Bãi đáp trực thăng & Trường bắn Bộ binh (West & SW)
            { x: 120, y: 1520, r: 48, style: 'bush' }, { x: 120, y: 1820, r: 50, style: 'bush' }, { x: 120, y: 2140, r: 48, style: 'pine' }, { x: 120, y: 2480, r: 52, style: 'bush' },
            { x: 100, y: 2860, r: 48, style: 'bush' }, { x: 95, y: 3220, r: 50, style: 'peach' }, { x: 105, y: 3620, r: 52, style: 'pine' }, { x: 220, y: 3910, r: 48, style: 'bush' },
            { x: 640, y: 3910, r: 50, style: 'peach' }, { x: 980, y: 3910, r: 48, style: 'pine' }, { x: 1260, y: 3880, r: 50, style: 'bush' }, // Rừng phòng hộ dọc Đường trường & Đường cua Slalom (South & SE)
            { x: 1520, y: 3680, r: 50, style: 'peach' },
            // Hàng cây xanh rậm rạp bao quanh phía Bắc & phía Đông Khu Hậu Cần — Trạm Quân Y (chừa lối đường đất!)
            { x: 1388, y: 2608, r: 44, style: 'pine' }, { x: 1458, y: 2595, r: 46, style: 'bush' },
            { x: 1532, y: 2604, r: 42, style: 'pine' }, { x: 1422, y: 2538, r: 44, style: 'bush' },
            { x: 1510, y: 2536, r: 42, style: 'peach' },
            { x: 1705, y: 2604, r: 44, style: 'pine' }, { x: 1778, y: 2596, r: 46, style: 'bush' },
            { x: 1852, y: 2602, r: 44, style: 'pine' }, { x: 1924, y: 2598, r: 42, style: 'bush' },
            { x: 1742, y: 2534, r: 44, style: 'bush' }, { x: 1832, y: 2532, r: 46, style: 'pine' },
            { x: 1916, y: 2536, r: 42, style: 'peach' },
            // Dải cây phía Đông khu Hậu Cần & Khu Huấn Luyện Quân Y (giữa rào x=1860 và rìa Làng CQB x=1995, chừa đường y=2910!)
            { x: 1918, y: 2678, r: 40, style: 'pine' }, { x: 1926, y: 2748, r: 42, style: 'bush' },
            { x: 1916, y: 2826, r: 40, style: 'pine' },
            { x: 1922, y: 2986, r: 42, style: 'bush' }, { x: 1916, y: 3058, r: 40, style: 'pine' },
            { x: 1924, y: 3132, r: 42, style: 'peach' }, { x: 1916, y: 3206, r: 42, style: 'bush' },
            { x: 1922, y: 3282, r: 40, style: 'pine' },
            // Cây bóng mát trồng xen trong sân Bếp Hoàng Cầm & khoảng trống dưới GẠO / L.KHÔ
            { x: 1666, y: 3078, r: 30, style: 'bush' }, { x: 1732, y: 3084, r: 32, style: 'pine' },
            { x: 1798, y: 3076, r: 30, style: 'bush' }, { x: 1838, y: 3018, r: 26, style: 'peach' },
            { x: 1406, y: 3088, r: 28, style: 'bush' }, { x: 1482, y: 3098, r: 25, style: 'pine' },
            { x: 1558, y: 3096, r: 25, style: 'bush' },
            // Rừng cây đa chủng loại (thông, tán rộng, đào rừng) bao quanh các khoảng trống Khu G (sạch bãi K91 & đường đất!)
            // Rìa Tây Khu G (từ Tây Pháo 155mm xuống góc Tây Nam)
            { x: 4802, y: 2845, r: 38, style: 'pine' }, { x: 4796, y: 2995, r: 42, style: 'bush' },
            { x: 4815, y: 3115, r: 40, style: 'peach' }, { x: 4818, y: 3328, r: 44, style: 'pine' },
            { x: 4806, y: 3445, r: 42, style: 'bush' }, { x: 4812, y: 3565, r: 44, style: 'pine' },
            { x: 4820, y: 3695, r: 42, style: 'peach' }, { x: 4925, y: 3755, r: 38, style: 'bush' },
            { x: 5065, y: 3762, r: 38, style: 'pine' }, { x: 5210, y: 3758, r: 40, style: 'bush' },
            { x: 5330, y: 3755, r: 38, style: 'peach' },
            // Góc Đông Bắc Khu G (Đông HIMARS -> Bắc Trạm Radar)
            { x: 5795, y: 2825, r: 40, style: 'pine' }, { x: 6065, y: 2835, r: 42, style: 'bush' },
            { x: 5820, y: 2945, r: 44, style: 'bush' }, { x: 5915, y: 2955, r: 42, style: 'peach' },
            { x: 6045, y: 2950, r: 44, style: 'pine' }, { x: 5835, y: 3068, r: 40, style: 'pine' },
            { x: 5945, y: 3072, r: 44, style: 'bush' }, { x: 6058, y: 3085, r: 42, style: 'peach' },
            { x: 6062, y: 3195, r: 38, style: 'pine' }, { x: 5475, y: 3065, r: 32, style: 'bush' },
            // Hàng cây xanh 2 bên con đường mòn dẫn vào Kho Đạn Pháo & Rocket (chừa mặt đường & ngã ba!)
            // Bờ Bắc đường mòn (trên đường y≈3225, chừa nhánh rẽ lên Pháo ở x≈5080)
            { x: 4895, y: 3132, r: 36, style: 'pine' }, { x: 4985, y: 3148, r: 38, style: 'bush' },
            { x: 5175, y: 3156, r: 36, style: 'pine' }, { x: 5268, y: 3152, r: 38, style: 'bush' },
            { x: 5362, y: 3150, r: 36, style: 'peach' }, { x: 5445, y: 3148, r: 34, style: 'pine' },
            // Bờ Nam đường mòn (giữa đường y≈3225 và Bãi K91 y≈3420)
            { x: 4920, y: 3296, r: 36, style: 'bush' }, { x: 5020, y: 3314, r: 38, style: 'pine' },
            { x: 5120, y: 3312, r: 36, style: 'peach' }, { x: 5220, y: 3308, r: 38, style: 'bush' },
            { x: 5320, y: 3304, r: 36, style: 'pine' }, { x: 5418, y: 3298, r: 36, style: 'bush' },
            // Hàng cây xanh đa chủng loại (thông, tán rộng, đào rừng) bao quanh 4 phía Khu Huấn Luyện Phòng Hóa CBRN (sạch rào thép gai & đường đất!)
            // Rìa Tây (ngoài rào x=3560)
            { x: 3496, y: 3615, r: 42, style: 'pine' }, { x: 3488, y: 3705, r: 44, style: 'bush' },
            { x: 3498, y: 3795, r: 42, style: 'peach' }, { x: 3492, y: 3885, r: 44, style: 'pine' },
            { x: 3418, y: 3665, r: 44, style: 'bush' }, { x: 3412, y: 3775, r: 46, style: 'pine' },
            { x: 3422, y: 3895, r: 42, style: 'bush' },
            // Rìa Đông (ngoài rào x=4480)
            { x: 4542, y: 3585, r: 42, style: 'pine' }, { x: 4548, y: 3675, r: 44, style: 'bush' },
            { x: 4540, y: 3765, r: 42, style: 'peach' }, { x: 4546, y: 3855, r: 44, style: 'pine' },
            { x: 4542, y: 3938, r: 40, style: 'bush' }, { x: 4620, y: 3635, r: 44, style: 'pine' },
            { x: 4624, y: 3745, r: 46, style: 'bush' }, { x: 4618, y: 3865, r: 42, style: 'peach' },
            // Dải cây phía Nam sát rào y=3920
            { x: 3615, y: 3964, r: 34, style: 'bush' }, { x: 3735, y: 3966, r: 34, style: 'pine' },
            { x: 3855, y: 3964, r: 32, style: 'peach' }, { x: 3985, y: 3966, r: 34, style: 'bush' },
            { x: 4115, y: 3964, r: 34, style: 'pine' }, { x: 4245, y: 3966, r: 32, style: 'bush' },
            { x: 4375, y: 3964, r: 34, style: 'pine' },
            // Góc Đông Bắc phía trên đường mòn (giữa đường đất & cua Slalom)
            { x: 4345, y: 3440, r: 38, style: 'pine' }, { x: 4445, y: 3442, r: 40, style: 'bush' },
            // Rừng cây xanh đa chủng loại phủ kín các rìa khu & vành đai toàn Trường Bắn TB1
            { x: 187, y: 2260, r: 47, style: 'pine' }, { x: 167, y: 2395, r: 48, style: 'bush' }, { x: 187, y: 1602, r: 45, style: 'pine' }, { x: 87, y: 2646, r: 43, style: 'bush' },
            { x: 178, y: 1885, r: 43, style: 'peach' }, { x: 172, y: 2602, r: 47, style: 'pine' }, { x: 91, y: 2568, r: 40, style: 'bush' }, { x: 115, y: 2222, r: 40, style: 'pine' },
            { x: 65, y: 1583, r: 38, style: 'bush' }, { x: 145, y: 2058, r: 43, style: 'peach' }, { x: 64, y: 2390, r: 48, style: 'pine' }, { x: 157, y: 1311, r: 43, style: 'bush' },
            { x: 66, y: 2049, r: 42, style: 'pine' }, { x: 92, y: 1900, r: 48, style: 'bush' }, { x: 184, y: 1409, r: 48, style: 'peach' }, { x: 188, y: 1773, r: 50, style: 'pine' },
            { x: 186, y: 2524, r: 44, style: 'bush' }, { x: 408, y: 2569, r: 45, style: 'pine' }, { x: 975, y: 2571, r: 38, style: 'bush' }, { x: 1097, y: 2562, r: 45, style: 'peach' },
            { x: 309, y: 2655, r: 42, style: 'pine' }, { x: 804, y: 2618, r: 47, style: 'bush' }, { x: 1316, y: 2638, r: 41, style: 'pine' }, { x: 497, y: 2563, r: 42, style: 'bush' },
            { x: 909, y: 2647, r: 49, style: 'peach' }, { x: 645, y: 2567, r: 50, style: 'pine' }, { x: 430, y: 2644, r: 40, style: 'bush' }, { x: 326, y: 2514, r: 50, style: 'pine' },
            { x: 735, y: 2540, r: 44, style: 'bush' }, { x: 1336, y: 2509, r: 50, style: 'peach' }, { x: 882, y: 2542, r: 43, style: 'pine' }, { x: 1119, y: 2638, r: 39, style: 'bush' },
            { x: 1232, y: 2644, r: 41, style: 'pine' }, { x: 701, y: 2627, r: 46, style: 'bush' }, { x: 1018, y: 2649, r: 42, style: 'peach' }, { x: 2122, y: 3164, r: 40, style: 'pine' },
            { x: 2182, y: 3087, r: 43, style: 'bush' }, { x: 2084, y: 3310, r: 48, style: 'pine' }, { x: 2264, y: 3012, r: 48, style: 'bush' }, { x: 2027, y: 2890, r: 49, style: 'peach' },
            { x: 2219, y: 2499, r: 48, style: 'pine' }, { x: 2182, y: 2852, r: 42, style: 'bush' }, { x: 2003, y: 3254, r: 49, style: 'pine' }, { x: 2096, y: 3083, r: 49, style: 'bush' },
            { x: 2204, y: 2936, r: 42, style: 'peach' }, { x: 2007, y: 2718, r: 41, style: 'pine' }, { x: 2159, y: 3008, r: 50, style: 'bush' }, { x: 2287, y: 3328, r: 41, style: 'pine' },
            { x: 2244, y: 2693, r: 48, style: 'bush' }, { x: 2278, y: 2814, r: 41, style: 'peach' }, { x: 2088, y: 2712, r: 44, style: 'pine' }, { x: 2112, y: 2491, r: 48, style: 'bush' },
            { x: 2060, y: 2550, r: 48, style: 'pine' }, { x: 2088, y: 2840, r: 39, style: 'bush' }, { x: 2212, y: 3193, r: 44, style: 'peach' }, { x: 2094, y: 2938, r: 47, style: 'pine' },
            { x: 2280, y: 3118, r: 46, style: 'bush' }, { x: 2478, y: 1220, r: 42, style: 'pine' }, { x: 2174, y: 1078, r: 47, style: 'bush' }, { x: 2386, y: 1230, r: 47, style: 'peach' },
            { x: 2285, y: 1367, r: 38, style: 'pine' }, { x: 2757, y: 1108, r: 42, style: 'bush' }, { x: 2333, y: 1030, r: 45, style: 'pine' }, { x: 2803, y: 1289, r: 40, style: 'bush' },
            { x: 2844, y: 1418, r: 48, style: 'peach' }, { x: 1938, y: 1402, r: 38, style: 'pine' }, { x: 2854, y: 1066, r: 48, style: 'bush' }, { x: 1751, y: 1249, r: 41, style: 'pine' },
            { x: 1950, y: 1090, r: 47, style: 'bush' }, { x: 2573, y: 1437, r: 45, style: 'peach' }, { x: 2276, y: 1210, r: 44, style: 'pine' }, { x: 2019, y: 973, r: 44, style: 'bush' },
            { x: 1838, y: 1229, r: 47, style: 'pine' }, { x: 2532, y: 1157, r: 43, style: 'bush' }, { x: 2876, y: 1238, r: 43, style: 'peach' }, { x: 2177, y: 1407, r: 38, style: 'pine' },
            { x: 2324, y: 1287, r: 47, style: 'bush' }, { x: 1850, y: 1043, r: 39, style: 'pine' }, { x: 2585, y: 1280, r: 43, style: 'bush' }, { x: 1971, y: 1320, r: 48, style: 'peach' },
            { x: 1818, y: 1128, r: 49, style: 'pine' }, { x: 2471, y: 1312, r: 49, style: 'bush' }, { x: 2735, y: 1227, r: 38, style: 'pine' }, { x: 2622, y: 1033, r: 40, style: 'bush' },
            { x: 2022, y: 1051, r: 46, style: 'peach' }, { x: 2835, y: 1826, r: 41, style: 'pine' }, { x: 2967, y: 1947, r: 46, style: 'bush' }, { x: 2993, y: 2589, r: 42, style: 'pine' },
            { x: 2965, y: 2213, r: 42, style: 'bush' }, { x: 2866, y: 1550, r: 38, style: 'peach' }, { x: 2830, y: 2346, r: 45, style: 'pine' }, { x: 2940, y: 1818, r: 43, style: 'bush' },
            { x: 2836, y: 2503, r: 40, style: 'pine' }, { x: 2849, y: 2236, r: 45, style: 'bush' }, { x: 2930, y: 2514, r: 45, style: 'peach' }, { x: 2991, y: 2382, r: 49, style: 'pine' },
            { x: 2937, y: 1590, r: 46, style: 'bush' }, { x: 2839, y: 1978, r: 41, style: 'pine' }, { x: 2983, y: 2293, r: 39, style: 'bush' }, { x: 2922, y: 2429, r: 45, style: 'peach' },
            { x: 2977, y: 2083, r: 43, style: 'pine' }, { x: 3375, y: 131, r: 46, style: 'bush' }, { x: 3888, y: 774, r: 50, style: 'pine' }, { x: 3542, y: 685, r: 39, style: 'bush' },
            { x: 3536, y: 1223, r: 48, style: 'peach' }, { x: 3883, y: 204, r: 45, style: 'pine' }, { x: 3832, y: 560, r: 40, style: 'bush' }, { x: 3931, y: 120, r: 46, style: 'pine' },
            { x: 3440, y: 432, r: 45, style: 'bush' }, { x: 3892, y: 478, r: 47, style: 'peach' }, { x: 3671, y: 424, r: 45, style: 'pine' }, { x: 3975, y: 559, r: 41, style: 'bush' },
            { x: 3711, y: 1093, r: 40, style: 'pine' }, { x: 3842, y: 681, r: 46, style: 'bush' }, { x: 3442, y: 1021, r: 48, style: 'peach' }, { x: 3361, y: 683, r: 43, style: 'pine' },
            { x: 3368, y: 283, r: 43, style: 'bush' }, { x: 3765, y: 789, r: 44, style: 'pine' }, { x: 3895, y: 617, r: 48, style: 'bush' }, { x: 3595, y: 132, r: 38, style: 'peach' },
            { x: 3904, y: 1018, r: 41, style: 'pine' }, { x: 4018, y: 110, r: 49, style: 'bush' }, { x: 3378, y: 509, r: 40, style: 'pine' }, { x: 3658, y: 327, r: 42, style: 'bush' },
            { x: 3895, y: 372, r: 47, style: 'peach' }, { x: 4020, y: 235, r: 38, style: 'pine' }, { x: 3405, y: 1205, r: 39, style: 'bush' }, { x: 4045, y: 876, r: 44, style: 'pine' },
            { x: 3967, y: 876, r: 45, style: 'bush' }, { x: 4019, y: 1056, r: 43, style: 'peach' }, { x: 3636, y: 246, r: 39, style: 'pine' }, { x: 3466, y: 1125, r: 39, style: 'bush' },
            { x: 3759, y: 645, r: 48, style: 'pine' }, { x: 3791, y: 116, r: 39, style: 'bush' }, { x: 3716, y: 511, r: 43, style: 'peach' }, { x: 3362, y: 1137, r: 49, style: 'pine' },
            { x: 3800, y: 1107, r: 47, style: 'bush' }, { x: 3408, y: 1398, r: 45, style: 'pine' }, { x: 3679, y: 1507, r: 40, style: 'bush' }, { x: 3564, y: 1463, r: 44, style: 'peach' },
            { x: 3606, y: 1344, r: 38, style: 'pine' }, { x: 3665, y: 2111, r: 41, style: 'bush' }, { x: 3481, y: 1363, r: 43, style: 'pine' }, { x: 3441, y: 2008, r: 48, style: 'bush' },
            { x: 3371, y: 1302, r: 50, style: 'peach' }, { x: 3357, y: 2005, r: 40, style: 'pine' }, { x: 3357, y: 2170, r: 47, style: 'bush' }, { x: 3359, y: 1542, r: 49, style: 'pine' },
            { x: 3445, y: 2106, r: 46, style: 'bush' }, { x: 3435, y: 2213, r: 42, style: 'peach' }, { x: 3693, y: 1378, r: 41, style: 'pine' }, { x: 3454, y: 1918, r: 46, style: 'bush' },
            { x: 3380, y: 1848, r: 45, style: 'pine' }, { x: 5177, y: 1264, r: 40, style: 'bush' }, { x: 5376, y: 1209, r: 49, style: 'peach' }, { x: 5897, y: 1306, r: 39, style: 'pine' },
            { x: 6168, y: 1241, r: 44, style: 'bush' }, { x: 5855, y: 1213, r: 41, style: 'pine' }, { x: 5719, y: 1243, r: 46, style: 'bush' }, { x: 6311, y: 1179, r: 44, style: 'peach' },
            { x: 5274, y: 1230, r: 38, style: 'pine' }, { x: 6057, y: 1188, r: 48, style: 'bush' }, { x: 5414, y: 1292, r: 46, style: 'pine' }, { x: 5586, y: 1285, r: 43, style: 'bush' },
            { x: 6250, y: 1280, r: 48, style: 'peach' }, { x: 6230, y: 3801, r: 43, style: 'pine' }, { x: 6302, y: 3191, r: 40, style: 'bush' }, { x: 6293, y: 1758, r: 42, style: 'pine' },
            { x: 6223, y: 1071, r: 40, style: 'bush' }, { x: 6329, y: 2085, r: 44, style: 'peach' }, { x: 6121, y: 742, r: 49, style: 'pine' }, { x: 6329, y: 2273, r: 41, style: 'bush' },
            { x: 6311, y: 2360, r: 40, style: 'pine' }, { x: 6303, y: 907, r: 43, style: 'bush' }, { x: 6329, y: 208, r: 38, style: 'peach' }, { x: 6318, y: 3615, r: 42, style: 'pine' },
            { x: 6241, y: 292, r: 49, style: 'bush' }, { x: 6253, y: 1973, r: 50, style: 'pine' }, { x: 6297, y: 1865, r: 44, style: 'bush' }, { x: 6336, y: 3336, r: 38, style: 'peach' },
            { x: 6323, y: 1540, r: 42, style: 'pine' }, { x: 6266, y: 2955, r: 48, style: 'bush' }, { x: 6180, y: 1642, r: 47, style: 'pine' }, { x: 6213, y: 3254, r: 38, style: 'bush' },
            { x: 6289, y: 489, r: 47, style: 'peach' }, { x: 6263, y: 791, r: 42, style: 'pine' }, { x: 6233, y: 3709, r: 48, style: 'bush' }, { x: 6313, y: 3757, r: 39, style: 'pine' },
            { x: 6191, y: 2998, r: 38, style: 'bush' }, { x: 6290, y: 1415, r: 48, style: 'peach' }, { x: 6306, y: 3531, r: 40, style: 'pine' }, { x: 6341, y: 997, r: 40, style: 'bush' },
            { x: 6233, y: 700, r: 50, style: 'pine' }, { x: 6314, y: 2644, r: 43, style: 'bush' }, { x: 6156, y: 2731, r: 39, style: 'peach' }, { x: 6127, y: 1906, r: 41, style: 'pine' },
            { x: 6301, y: 3888, r: 38, style: 'bush' }, { x: 6272, y: 587, r: 50, style: 'pine' }, { x: 6213, y: 1717, r: 44, style: 'bush' }, { x: 3336, y: 3601, r: 41, style: 'peach' },
            { x: 2923, y: 3525, r: 40, style: 'pine' }, { x: 3331, y: 3917, r: 40, style: 'bush' }, { x: 2976, y: 3934, r: 40, style: 'pine' }, { x: 1633, y: 3947, r: 49, style: 'bush' },
            { x: 1420, y: 3918, r: 50, style: 'peach' }, { x: 1711, y: 3924, r: 47, style: 'pine' }, { x: 1504, y: 3937, r: 44, style: 'bush' }, { x: 1139, y: 3939, r: 47, style: 'pine' },
            { x: 452, y: 3923, r: 47, style: 'bush' }, { x: 913, y: 3951, r: 47, style: 'peach' }, { x: 5455, y: 3901, r: 42, style: 'pine' }, { x: 5145, y: 3927, r: 48, style: 'bush' },
            { x: 6036, y: 3890, r: 41, style: 'pine' }, { x: 5541, y: 3877, r: 46, style: 'bush' }, { x: 5811, y: 3905, r: 42, style: 'peach' }, { x: 4987, y: 3894, r: 44, style: 'pine' },
            { x: 5700, y: 3935, r: 48, style: 'bush' }, { x: 4672, y: 3946, r: 43, style: 'pine' }, { x: 4759, y: 3928, r: 39, style: 'bush' }, { x: 5226, y: 3885, r: 40, style: 'peach' },
            { x: 5743, y: 3836, r: 44, style: 'pine' }, { x: 4927, y: 3837, r: 43, style: 'bush' }, { x: 5957, y: 3837, r: 40, style: 'pine' }, { x: 6218, y: 3926, r: 42, style: 'bush' },
            { x: 5902, y: 3935, r: 50, style: 'peach' }, { x: 4838, y: 3949, r: 40, style: 'pine' }, { x: 4707, y: 2630, r: 49, style: 'bush' }, { x: 4503, y: 2583, r: 44, style: 'pine' },
            { x: 5118, y: 2578, r: 50, style: 'bush' }, { x: 5087, y: 2672, r: 38, style: 'peach' }, { x: 4465, y: 2478, r: 46, style: 'pine' }, { x: 4604, y: 2499, r: 38, style: 'bush' },
            { x: 4570, y: 2631, r: 48, style: 'pine' }, { x: 4809, y: 2531, r: 49, style: 'bush' }, { x: 5078, y: 2490, r: 38, style: 'peach' }, { x: 4820, y: 2662, r: 46, style: 'pine' },
            { x: 4998, y: 2585, r: 41, style: 'bush' }, { x: 4423, y: 2575, r: 44, style: 'pine' }, { x: 4651, y: 2567, r: 44, style: 'bush' }, { x: 5184, y: 2640, r: 40, style: 'peach' }, { x: 4580, y: 3520, r: 52, style: 'peach' }, { x: 4720, y: 3240, r: 50, style: 'pine' }, { x: 4680, y: 2920, r: 48, style: 'bush' }, { x: 5820, y: 3340, r: 54, style: 'bush' }, { x: 5980, y: 3020, r: 52, style: 'pine' },
            // Rừng đệm bao quanh rìa Đông & Đông Bắc Bãi tác xạ MLRS / Ném bom
            { x: 5260, y: 2480, r: 52, style: 'bush' }, { x: 5560, y: 2540, r: 50, style: 'bush' }, { x: 5860, y: 2440, r: 54, style: 'pine' }, { x: 6120, y: 2180, r: 52, style: 'bush' },
            { x: 6140, y: 1780, r: 50, style: 'bush' }, { x: 6160, y: 1380, r: 52, style: 'pine' }, { x: 6180, y: 980, r: 50, style: 'bush' }, { x: 6160, y: 540, r: 54, style: 'peach' },
            { x: 6040, y: 180, r: 52, style: 'pine' }, { x: 5620, y: 120, r: 48, style: 'bush' }, { x: 4860, y: 110, r: 50, style: 'bush' }, { x: 4160, y: 120, r: 48, style: 'pine' }
        ],
        vantagePoints: [
            { x: 1180, y: 420, r: 54, label: 'ĐÀI QUAN SÁT ĐỈNH 500m' },
            { x: 2230, y: 1600, r: 42, label: 'THÁP CHỈ HUY CÔNG SỰ' },
            { x: 3670, y: 2440, r: 78, hideRock: true, label: 'ĐÀI CHỈ HUY & KHÁN ĐÀI QUAN SÁT TB1' }
        ],
        barrels: [
            { id: 'tb1_brl_1', x: 520, y: 2020 }, { id: 'tb1_brl_2', x: 760, y: 1980 },
            { id: 'tb1_brl_3', x: 1020, y: 1980 }, { id: 'tb1_brl_4', x: 2060, y: 1580 },
            { id: 'tb1_brl_5', x: 4220, y: 1760 }, { id: 'tb1_brl_6', x: 4540, y: 1920 },
            { id: 'tb1_brl_7', x: 4920, y: 640 }, { id: 'tb1_brl_8', x: 5420, y: 640 }
        ],
        tunnels: [], lasers: [],
        walls: [
            // HQ Barracks & Firing Range concrete baffles
            ...boxWalls('tb1_hq', 180, 2760, 260, 170, [{ side: 'bottom', start: 270, end: 350 }], 'wall'),
            // Fortified concrete bunkers in Zone D (with breachable weak walls!)
            ...boxWalls('tb1_bunk1', 1940, 1560, 210, 110, [{ side: 'bottom', start: 2010, end: 2080, weakId: 'tb1_weak_1' }], 'wall'),
            ...boxWalls('tb1_bunk2', 2360, 1560, 210, 110, [{ side: 'bottom', start: 2430, end: 2500, weakId: 'tb1_weak_2' }], 'wall'),
            // Breachable barbed wire obstacles around Fortifications (Khu D), Logistics, Khu G & Roadsides!
            { id: 'tb1_wire_1', x1: 1760, y1: 1760, x2: 2060, y2: 1760, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_2', x1: 2380, y1: 1760, x2: 2680, y2: 1760, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_3', x1: 1760, y1: 2400, x2: 2060, y2: 2400, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            // Perimeter barbed wire ringing Khu D Fortifications (North, West, East, South flanks)
            { id: 'tb1_wire_4', x1: 1650, y1: 1475, x2: 2150, y2: 1475, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_5', x1: 2330, y1: 1475, x2: 2810, y2: 1475, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_6', x1: 1655, y1: 1520, x2: 1655, y2: 1940, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_7', x1: 2810, y1: 1520, x2: 2810, y2: 2020, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_8', x1: 2340, y1: 2530, x2: 2790, y2: 2530, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            // Barbed wire perimeter around Field Logistics & Bếp Hoàng Cầm (leaving entry gaps)
            { id: 'tb1_wire_9', x1: 1380, y1: 2655, x2: 1580, y2: 2655, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_10', x1: 1865, y1: 2665, x2: 1865, y2: 2940, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            // Barbed wire perimeter around Khu Cắm Trại, Câu Cá & Cà Phê Dã Chiến (East of Khu E)
            { id: 'tb1_wire_camp_n', x1: 2420, y1: 400, x2: 2975, y2: 400, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_camp_s', x1: 2420, y1: 900, x2: 2975, y2: 900, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_camp_w1', x1: 2420, y1: 400, x2: 2420, y2: 605, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_camp_w2', x1: 2420, y1: 695, x2: 2420, y2: 900, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            // Safety barbed wire perimeter around Trường Bắn Bộ Binh (South of Khu E)
            { id: 'tb1_wire_inf_n', x1: 220, y1: 1685, x2: 1450, y2: 1685, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_inf_w', x1: 220, y1: 1685, x2: 220, y2: 2460, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_inf_e', x1: 1450, y1: 1685, x2: 1450, y2: 2460, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_inf_s1', x1: 220, y1: 2460, x2: 550, y2: 2460, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_inf_s2', x1: 1040, y1: 2460, x2: 1450, y2: 2460, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            // Tường rào đá bao quanh Khu Biệt Thự Chỉ Huy TB1 (Nam Khu B1, chừa Cổng Chính x:2292..2388)
            { id: 'tb1_villa_n1', x1: 1855, y1: 3575, x2: 2292, y2: 3575, type: 'wall', blocksSight: true, blocksMove: true },
            { id: 'tb1_villa_n2', x1: 2388, y1: 3575, x2: 2825, y2: 3575, type: 'wall', blocksSight: true, blocksMove: true },
            { id: 'tb1_villa_s', x1: 1855, y1: 3905, x2: 2825, y2: 3905, type: 'wall', blocksSight: true, blocksMove: true },
            { id: 'tb1_villa_w', x1: 1855, y1: 3575, x2: 1855, y2: 3905, type: 'wall', blocksSight: true, blocksMove: true },
            { id: 'tb1_villa_e', x1: 2825, y1: 3575, x2: 2825, y2: 3905, type: 'wall', blocksSight: true, blocksMove: true },
            // Hàng rào dây thép gai bao bọc vòng ngoài tường Khu Biệt Thự Chỉ Huy (chừa Cổng Chính)
            { id: 'tb1_villa_wire_n1', x1: 1838, y1: 3558, x2: 2248, y2: 3558, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_villa_wire_n2', x1: 2432, y1: 3558, x2: 2842, y2: 3558, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_villa_wire_s', x1: 1838, y1: 3922, x2: 2842, y2: 3922, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_villa_wire_w', x1: 1838, y1: 3558, x2: 1838, y2: 3922, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_villa_wire_e', x1: 2842, y1: 3558, x2: 2842, y2: 3922, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            // Hàng rào dây thép gai bảo vệ Trạm Radar Căn Cứ & Trạm Thông Tin Liên Lạc (Bờ Đông)
            { id: 'tb1_wire_rad_n', x1: 3495, y1: 1615, x2: 3635, y2: 1615, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_rad_e', x1: 3635, y1: 1615, x2: 3635, y2: 2005, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_rad_s', x1: 3495, y1: 2005, x2: 3635, y2: 2005, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            // Hàng rào dây thép gai khu Phòng Hóa (CBRN) phía Nam Đường Cua Slalom (chừa cổng Bắc x:3970..4070)
            { id: 'tb1_wire_cbrn_n1', x1: 3560, y1: 3545, x2: 3970, y2: 3545, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_cbrn_n2', x1: 4070, y1: 3545, x2: 4480, y2: 3545, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_cbrn_s', x1: 3560, y1: 3920, x2: 4480, y2: 3920, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_cbrn_w', x1: 3560, y1: 3545, x2: 3560, y2: 3920, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_cbrn_e', x1: 4480, y1: 3545, x2: 4480, y2: 3920, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            // Roadside tactical barbed wire along Đường Trường (Highway) & Đường Cua Slalom
            { id: 'tb1_wire_11', x1: 1740, y1: 3345, x2: 2080, y2: 3345, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_12', x1: 2640, y1: 3495, x2: 2960, y2: 3495, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_13', x1: 3820, y1: 3495, x2: 4160, y2: 3495, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_14', x1: 4345, y1: 2960, x2: 4345, y2: 3260, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            // Roadside barbed wire along trail to Mountain & Khu G Ammo Depot
            { id: 'tb1_wire_15', x1: 1360, y1: 1320, x2: 1500, y2: 1460, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_16', x1: 4760, y1: 2720, x2: 5340, y2: 2720, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_17', x1: 5840, y1: 2720, x2: 6120, y2: 2720, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_wire_18', x1: 6120, y1: 2740, x2: 6120, y2: 3460, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            // Hàng rào dây thép gai Trạm Gác Tiêu Chuẩn góc Đông Nam Khu G (chừa lối vào Tây Bắc)
            { id: 'tb1_se_gp_n', x1: 5760, y1: 3535, x2: 6060, y2: 3535, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_se_gp_e', x1: 6060, y1: 3535, x2: 6060, y2: 3785, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_se_gp_s', x1: 5620, y1: 3785, x2: 6060, y2: 3785, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_se_gp_w', x1: 5620, y1: 3655, x2: 5620, y2: 3785, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            // Hàng rào dây thép gai Trạm Gác Tiêu Chuẩn góc Tây Bắc chân núi (chừa lối vào phía Đông)
            { id: 'tb1_nw_gp_n', x1: 95, y1: 905, x2: 505, y2: 905, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_nw_gp_w', x1: 95, y1: 905, x2: 95, y2: 1145, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_nw_gp_s', x1: 95, y1: 1145, x2: 425, y2: 1145, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            // Hàng rào thép gai chắn mảnh bao quanh KHU F1 (Tác xạ Pháo phản lực: 3735..5085, 1275..2425)
            { id: 'tb1_f1_n1', x1: 3735, y1: 1275, x2: 4320, y2: 1275, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_f1_n2', x1: 4480, y1: 1275, x2: 5085, y2: 1275, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_f1_s1', x1: 3910, y1: 2425, x2: 4320, y2: 2425, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_f1_s2', x1: 4480, y1: 2425, x2: 5085, y2: 2425, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_f1_w1', x1: 3735, y1: 1275, x2: 3735, y2: 1780, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_f1_w2', x1: 3735, y1: 1940, x2: 3735, y2: 2265, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_f1_e1', x1: 5085, y1: 1275, x2: 5085, y2: 1780, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_f1_e2', x1: 5085, y1: 1940, x2: 5085, y2: 2425, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            // Hàng rào thép gai chắn mảnh bao quanh KHU F2 (Bãi ném bom rải thảm: 4095..6085, 215..1105)
            { id: 'tb1_f2_n1', x1: 4095, y1: 215, x2: 4980, y2: 215, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_f2_n2', x1: 5160, y1: 215, x2: 6085, y2: 215, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_f2_s1', x1: 4095, y1: 1105, x2: 4980, y2: 1105, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_f2_s2', x1: 5160, y1: 1105, x2: 6085, y2: 1105, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_f2_w1', x1: 4095, y1: 215, x2: 4095, y2: 580, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_f2_w2', x1: 4095, y1: 720, x2: 4095, y2: 1105, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_f2_e1', x1: 6085, y1: 215, x2: 6085, y2: 580, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_f2_e2', x1: 6085, y1: 720, x2: 6085, y2: 1105, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            // Hàng rào thép gai bảo vệ Trạm Cấp Phát Vũ Khí TB1 (chừa cửa phía Nam)
            { id: 'tb1_arm_wn', x1: 485, y1: 2736, x2: 795, y2: 2736, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_arm_ww', x1: 485, y1: 2736, x2: 485, y2: 2955, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'tb1_arm_we', x1: 795, y1: 2736, x2: 795, y2: 2955, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            // Mock Hangars in Airbase Bombing Range (NE)
            ...boxWalls('tb1_hangar1', 5580, 320, 280, 170, [{ side: 'left', start: 375, end: 435 }], 'wall'),
            ...boxWalls('tb1_hangar2', 5580, 760, 280, 170, [{ side: 'left', start: 815, end: 875 }], 'wall'),
            // KHU I: Làng Tác Chiến Đô Thị (CQB / MOUT — 4 căn nhà tập đột kích & phá tường: x:1980..2880, y:2660..3260)
            // Nhà 1: Killing House (Tây Bắc) có vách ngăn phòng + tường yếu phá C4/lựu đạn
            ...boxWalls('tb1_cqb1', 2030, 2705, 250, 185, [
                { side: 'bottom', start: 2125, end: 2195 },
                { side: 'right', start: 2765, end: 2825, weakId: 'tb1_cqb_w1' }
            ], 'wall'),
            { id: 'tb1_cqb1_div', x1: 2155, y1: 2705, x2: 2155, y2: 2825, type: 'wall', blocksSight: true, blocksMove: true },
            // Nhà 2: Tòa Nhà Hành Chính Giả Định (Đông Bắc) có hành lang & tường phá
            ...boxWalls('tb1_cqb2', 2545, 2705, 265, 190, [
                { side: 'left', start: 2770, end: 2835 },
                { side: 'bottom', start: 2650, end: 2715, weakId: 'tb1_cqb_w2' }
            ], 'wall'),
            { id: 'tb1_cqb2_div', x1: 2680, y1: 2705, x2: 2680, y2: 2830, type: 'wall', blocksSight: true, blocksMove: true },
            // Nhà 3: Nhà Phố Mặt Đường (Tây Nam)
            ...boxWalls('tb1_cqb3', 2030, 3025, 250, 175, [
                { side: 'top', start: 2120, end: 2190 },
                { side: 'right', start: 3085, end: 3145 }
            ], 'wall'),
            { id: 'tb1_cqb3_div', x1: 2030, y1: 3115, x2: 2180, y2: 3115, type: 'wall', blocksSight: true, blocksMove: true },
            // Nhà 4: Nhà Kho & Gara Đô Thị (Đông Nam)
            ...boxWalls('tb1_cqb4', 2550, 3025, 255, 175, [
                { side: 'left', start: 3075, end: 3155 },
                { side: 'top', start: 2650, end: 2710, weakId: 'tb1_cqb_w4' }
            ], 'wall')
        ],
        hostages: [], c4Targets: [], intels: [], breakers: [], cameras: [],
        samSites: [
            { id: 'tb1_sam_1', x: 5180, y: 420, hp: 360, maxHp: 360, alive: true, radarAngle: 0, label: 'BIA RADAR S-300 (TẬP BẮN)', isTrainingSam: true },
            { id: 'tb1_sam_2', x: 5440, y: 920, hp: 320, maxHp: 320, alive: true, radarAngle: 1.5, label: 'BIA TÊN LỬA BUK (TẬP BẮN)', isTrainingSam: true }
        ],
        reinforcementSpawns: [],
        enemies: [
            // 1) Infantry / SPL-40 / LAW / Tandem AT Shooting Range Dummies (West)
            { id: 'tb1_inf_1', role: 'rifle', isDummyTarget: true, x: 420, y: 2080, hp: 90, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 420, y: 2080 }], lookAngle: Math.PI / 2 },
            { id: 'tb1_inf_2', role: 'rifle', isDummyTarget: true, x: 600, y: 2040, hp: 90, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 600, y: 2040 }], lookAngle: Math.PI / 2 },
            // 1b) Bia Số 4 Di Động Chạy Ray (Nâng độ khó bài tập bắn: 150m / 250m / 300m tốc độ tăng dần!)
            { id: 'tb1_mov_1', role: 'rifle', isDummyTarget: true, isMovingTarget: true, railMinX: 360, railMaxX: 810, railSpeed: 78, railDir: 1, railLabel: '⚡ DI ĐỘNG 150m', x: 460, y: 2165, hp: 85, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 460, y: 2165 }], lookAngle: Math.PI / 2 },
            { id: 'tb1_mov_2', role: 'rifle', isDummyTarget: true, isMovingTarget: true, railMinX: 840, railMaxX: 1230, railSpeed: 88, railDir: -1, railLabel: '⚡ DI ĐỘNG 150m', x: 1120, y: 2165, hp: 85, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 1120, y: 2165 }], lookAngle: Math.PI / 2 },
            { id: 'tb1_mov_3', role: 'rifle', isDummyTarget: true, isMovingTarget: true, railMinX: 360, railMaxX: 1220, railSpeed: 118, railDir: 1, railLabel: '⚡ DI ĐỘNG 250m', x: 740, y: 1995, hp: 95, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 740, y: 1995 }], lookAngle: Math.PI / 2 },
            { id: 'tb1_mov_4', role: 'rifle', isDummyTarget: true, isMovingTarget: true, railMinX: 360, railMaxX: 1220, railSpeed: 152, railDir: -1, railLabel: '⚡ DI ĐỘNG 300m', x: 960, y: 1790, hp: 105, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 960, y: 1790 }], lookAngle: Math.PI / 2 },
            { id: 'tb1_inf_3', role: 'heavy', isDummyTarget: true, x: 820, y: 1960, hp: 180, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 820, y: 1960 }], lookAngle: Math.PI / 2 },
            { id: 'tb1_inf_4', role: 'apc', isDummyTarget: true, x: 1080, y: 1840, hp: 520, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 1080, y: 1840 }], lookAngle: Math.PI / 2 },
            { id: 'tb1_inf_5', role: 't90', isDummyTarget: true, x: 1320, y: 1840, hp: 950, eraCharges: 2, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 1320, y: 1840 }], lookAngle: Math.PI / 2 },
            // 2) Fortification / Trench Bunkers Dummies (Center)
            { id: 'tb1_tr_1', role: 'rifle', isDummyTarget: true, x: 2040, y: 1615, hp: 100, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 2040, y: 1615 }], lookAngle: Math.PI / 2 },
            { id: 'tb1_tr_2', role: 'heavy', isDummyTarget: true, x: 2460, y: 1615, hp: 180, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 2460, y: 1615 }], lookAngle: Math.PI / 2 },
            { id: 'tb1_tr_3', role: 'turret', isDummyTarget: true, x: 2230, y: 1710, hp: 260, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 2230, y: 1710 }], lookAngle: Math.PI / 2 },
            // 3) MLRS / Artillery Live-Fire Sector Dummies (East-Center: x 3800..4900, y 1350..2350)
            { id: 'tb1_mlrs_1', role: 'rifle', isDummyTarget: true, x: 4040, y: 1560, hp: 100, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 4040, y: 1560 }], lookAngle: Math.PI },
            { id: 'tb1_mlrs_2', role: 'rifle', isDummyTarget: true, x: 4220, y: 1620, hp: 100, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 4220, y: 1620 }], lookAngle: Math.PI },
            { id: 'tb1_mlrs_3', role: 'heavy', isDummyTarget: true, x: 4400, y: 1580, hp: 180, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 4400, y: 1580 }], lookAngle: Math.PI },
            { id: 'tb1_mlrs_4', role: 'apc', isDummyTarget: true, x: 4160, y: 1840, hp: 520, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 4160, y: 1840 }], lookAngle: Math.PI },
            { id: 'tb1_mlrs_5', role: 't90', isDummyTarget: true, x: 4460, y: 1840, hp: 950, eraCharges: 1, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 4460, y: 1840 }], lookAngle: Math.PI },
            { id: 'tb1_mlrs_6', role: 't90', isDummyTarget: true, x: 4720, y: 1840, hp: 950, eraCharges: 1, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 4720, y: 1840 }], lookAngle: Math.PI },
            { id: 'tb1_mlrs_7', role: 'apc', isDummyTarget: true, x: 4320, y: 2140, hp: 520, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 4320, y: 2140 }], lookAngle: Math.PI },
            { id: 'tb1_mlrs_8', role: 'turret', isDummyTarget: true, x: 4620, y: 2140, hp: 280, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 4620, y: 2140 }], lookAngle: Math.PI },
            // 3b) 3 Bia Xe Tăng / Thiết Giáp Di Động Chạy Ray Khu F1: VT-4, MBT-2000 & ZBD-04!
            { id: 'tb1_at_mov_1', role: 'at_tank_target', atModel: 'vt4', isDummyTarget: true, isMovingTarget: true, isAtTankTarget: true, railMinX: 3948, railMaxX: 4240, railSpeed: 74, railDir: 1, railLabel: '🎯 BIA VT-4', x: 4060, y: 1455, hp: 250, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 4060, y: 1455 }], lookAngle: Math.PI / 2 },
            { id: 'tb1_at_mov_2', role: 'at_tank_target', atModel: 'mbt2000', isDummyTarget: true, isMovingTarget: true, isAtTankTarget: true, railMinX: 4270, railMaxX: 4575, railSpeed: 88, railDir: -1, railLabel: '🎯 BIA MBT-2000', x: 4450, y: 1455, hp: 240, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 4450, y: 1455 }], lookAngle: Math.PI / 2 },
            { id: 'tb1_at_mov_3', role: 'at_tank_target', atModel: 'zbd04', isDummyTarget: true, isMovingTarget: true, isAtTankTarget: true, railMinX: 4605, railMaxX: 4902, railSpeed: 106, railDir: 1, railLabel: '🎯 BIA ZBD-04', x: 4740, y: 1455, hp: 210, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 4740, y: 1455 }], lookAngle: Math.PI / 2 },
            // 4) Airforce Bombing & Missile Corridor Dummies (NE: x 4200..5900, y 350..1000)
            { id: 'tb1_air_1', role: 'apc', isDummyTarget: true, x: 4420, y: 640, hp: 520, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 4420, y: 640 }], lookAngle: Math.PI },
            { id: 'tb1_air_2', role: 't90', isDummyTarget: true, x: 4680, y: 640, hp: 950, eraCharges: 1, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 4680, y: 640 }], lookAngle: Math.PI },
            { id: 'tb1_air_3', role: 't90', isDummyTarget: true, x: 4980, y: 640, hp: 950, eraCharges: 1, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 4980, y: 640 }], lookAngle: Math.PI },
            { id: 'tb1_air_4', role: 'apc', isDummyTarget: true, x: 5260, y: 640, hp: 520, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 5260, y: 640 }], lookAngle: Math.PI },
            { id: 'tb1_air_5', role: 'heavy', isDummyTarget: true, x: 4820, y: 460, hp: 180, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 4820, y: 460 }], lookAngle: Math.PI },
            { id: 'tb1_air_6', role: 'heavy', isDummyTarget: true, x: 5140, y: 820, hp: 180, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 5140, y: 820 }], lookAngle: Math.PI },
            { id: 'tb1_air_7', role: 'turret', isDummyTarget: true, x: 5520, y: 540, hp: 280, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 5520, y: 540 }], lookAngle: Math.PI },
            // 5) Transport Aircraft C-295M Counter-Terrorism / Assault Mockup Dummies (East: x 5400..5850, y 1650..2050)
            { id: 'tb1_plane_1', role: 'rifle', isDummyTarget: true, x: 5620, y: 1985, hp: 95, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 5620, y: 1985 }], lookAngle: Math.PI / 2 },
            { id: 'tb1_plane_2', role: 'heavy', isDummyTarget: true, x: 5545, y: 1790, hp: 160, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 5545, y: 1790 }], lookAngle: Math.PI },
            { id: 'tb1_plane_3', role: 'rifle', isDummyTarget: true, x: 5695, y: 1790, hp: 95, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 5695, y: 1790 }], lookAngle: 0 },
            { id: 'tb1_plane_4', role: 'rifle', isDummyTarget: true, x: 5620, y: 1650, hp: 95, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 5620, y: 1650 }], lookAngle: -Math.PI / 2 },
            // 6) Urban Warfare CQB Village Dummies (Khu I: x:2030..2800, y:2705..3200)
            { id: 'tb1_cqb_e1', role: 'rifle', isDummyTarget: true, x: 2095, y: 2765, hp: 95, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 2095, y: 2765 }], lookAngle: Math.PI / 2 },
            { id: 'tb1_cqb_e2', role: 'heavy', isDummyTarget: true, x: 2225, y: 2795, hp: 160, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 2225, y: 2795 }], lookAngle: Math.PI },
            { id: 'tb1_cqb_e3', role: 'rifle', isDummyTarget: true, x: 2610, y: 2785, hp: 95, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 2610, y: 2785 }], lookAngle: Math.PI },
            { id: 'tb1_cqb_e4', role: 'heavy', isDummyTarget: true, x: 2745, y: 2785, hp: 160, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 2745, y: 2785 }], lookAngle: Math.PI / 2 },
            { id: 'tb1_cqb_e5', role: 'rifle', isDummyTarget: true, x: 2110, y: 3155, hp: 95, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 2110, y: 3155 }], lookAngle: 0 },
            { id: 'tb1_cqb_e6', role: 'rifle', isDummyTarget: true, x: 2690, y: 3115, hp: 95, damage: 0, visionRange: 10, fov: 0.2, patrol: [{ x: 2690, y: 3115 }], lookAngle: Math.PI }
        ]
    },

    // OP-01: CHIẾN DỊCH RỪNG SÂU (2000 x 1300)
    {
        id: 1, code: 'OP-01', baseReward: 420, fogOfWar: false,
        worldW: 2000, worldH: 1300,
        name: 'CHIẾN DỊCH RỪNG SÂU',
        inspiration: '4 hướng vượt sông: Sông cạn Tây • Cầu chính • Hầm ngầm Đông • Vách đá Bắn tỉa',
        terrain: 'jungle', terrainLabel: 'Thung lũng rừng sâu & Pháo đài (2000×1300)',
        weather: 'none', difficulty: '★★★☆☆', diffColor: 'text-emerald-400',
        briefing: 'Pháo đài rừng rậm được bảo vệ bởi Lính Giáp Nặng, Xạ Thủ và Sĩ Quan gọi tiếp viện. Tận dụng 3 lối vượt sông, vách đá Điểm cao, thùng nhiên liệu nổ và hỗ trợ Pháo/CAS để tự do tác chiến!',
        extraction: { x: 860, y: 1175, r: 72, label: 'XE BỌC THÉP', type: 'apc' },
        requireSquadExtract: false,
        riverPoints: [
            { x: 860, y: -30, w: 78 }, { x: 720, y: 120, w: 74 }, { x: 560, y: 260, w: 70 },
            { x: 610, y: 430, w: 72 }, { x: 760, y: 580, w: 74 }, { x: 960, y: 690, w: 76 },
            { x: 1210, y: 770, w: 74 }, { x: 1500, y: 830, w: 76 }, { x: 1780, y: 865, w: 80 }, { x: 2040, y: 880, w: 82 }
        ],
        shallowFord: { x: 565, y: 268, r: 66 },
        bridge: { cx: 955, cy: 688, angle: -0.95, length: 168, width: 64 },
        hqBuilding: { x: 565, y: 1110, w: 165, h: 135 },
        squadSpawns: [{ x: 790, y: 1140 }, { x: 835, y: 1110 }, { x: 885, y: 1112 }, { x: 930, y: 1145 }],
        vantagePoints: [{ x: 730, y: 835, r: 38, label: 'ĐỒI QUAN SÁT NAM' }, { x: 1090, y: 315, r: 36, label: 'MỎM ĐÁ BẮC' }],
        tunnels: [{ id: 'tun_m1_1', ax: 1645, ay: 1030, bx: 1765, by: 670, label: 'HẦM BUÔN LẬU' }],
        barrels: [{ id: 'brl_m1_1', x: 1035, y: 610 }, { id: 'brl_m1_2', x: 1415, y: 625 }, { id: 'brl_m1_3', x: 1560, y: 495 }, { id: 'brl_m1_4', x: 1255, y: 225 }],
        lasers: [{ id: 'las_m1_1', x1: 1615, y1: 445, x2: 1715, y2: 445, zone: 'main' }],
        coverZones: [
            { x: 160, y: 165, r: 62, style: 'bush' }, { x: 340, y: 140, r: 58, style: 'bush' },
            { x: 435, y: 315, r: 56, style: 'bush' }, { x: 245, y: 440, r: 60, style: 'bush' },
            { x: 380, y: 640, r: 58, style: 'bush' }, { x: 580, y: 785, r: 54, style: 'bush' },
            { x: 810, y: 280, r: 54, style: 'bush' }, { x: 965, y: 425, r: 52, style: 'bush' },
            { x: 1190, y: 545, r: 56, style: 'bush' }, { x: 1320, y: 675, r: 54, style: 'bush' },
            { x: 1350, y: 315, r: 44, style: 'bush' }, { x: 1350, y: 410, r: 44, style: 'bush' },
            { x: 1845, y: 555, r: 52, style: 'bush' }, { x: 1850, y: 745, r: 52, style: 'bush' },
            { x: 1490, y: 1035, r: 56, style: 'bush' }, { x: 1190, y: 985, r: 52, style: 'bush' }
        ],
        trees: [
            { x: 60, y: 70, r: 58 }, { x: 55, y: 280, r: 54 }, { x: 65, y: 540, r: 60 },
            { x: 70, y: 820, r: 56 }, { x: 120, y: 1190, r: 62 }, { x: 1930, y: 90, r: 58 },
            { x: 1940, y: 1180, r: 62 }, { x: 1120, y: 50, r: 52 }, { x: 1460, y: 45, r: 48 }
        ],
        walls: [
            { id: 'm1_sb1', x1: 880, y1: 590, x2: 965, y2: 560, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm1_sb2', x1: 1015, y1: 804, x2: 1098, y2: 786, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm1_sb3', x1: 1460, y1: 605, x2: 1550, y2: 605, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm1_sb4', x1: 1690, y1: 605, x2: 1785, y2: 605, type: 'sandbag', blocksSight: false, blocksMove: true },
            ...boxWalls('m1_fen', 1365, 55, 530, 475, [{ side: 'left', start: 230, end: 365 }, { side: 'bottom', start: 1570, end: 1740 }, { side: 'right', start: 345, end: 435 }], 'fence'),
            ...boxWalls('m1_b', 1475, 95, 350, 350, [
                { side: 'left', start: 225, end: 325, weakId: 'weak_m1_west' },
                { side: 'top', start: 1605, end: 1695, weakId: 'weak_m1_north' },
                { side: 'bottom', start: 1615, end: 1715 }, { side: 'right', start: 265, end: 340 }
            ], 'wall'),
            { id: 'm1_h1', x1: 1475, y1: 235, x2: 1565, y2: 235, type: 'wall', blocksSight: true, blocksMove: true },
            { id: 'm1_h2', x1: 1640, y1: 235, x2: 1825, y2: 235, type: 'wall', blocksSight: true, blocksMove: true },
            { id: 'm1_v1', x1: 1655, y1: 95, x2: 1655, y2: 165, type: 'wall', blocksSight: true, blocksMove: true },
            { id: 'm1_v2', x1: 1655, y1: 235, x2: 1655, y2: 315, type: 'wall', blocksSight: true, blocksMove: true },
            { id: 'm1_v3', x1: 1655, y1: 380, x2: 1655, y2: 445, type: 'wall', blocksSight: true, blocksMove: true },
            ...boxWalls('m1_gen', 1175, 165, 130, 125, [{ side: 'bottom', start: 1215, end: 1265 }], 'wall'),
            ...boxWalls('m1_hq', 565, 1110, 165, 135, [], 'hq')
        ],
        hostages: [{ id: 'h1', x: 1748, y: 155, label: 'CON TIN' }],
        c4Targets: [{ id: 'c4_armory', x: 1555, y: 355, r: 28, label: 'KHO VŨ KHÍ' }],
        intels: [],
        breakers: [{ id: 'brk_m1', x: 1240, y: 210, zone: 'main', label: 'TRẠM ĐIỆN PHÁO ĐÀI' }],
        cameras: [
            { id: 'cam_m1_1', x: 1478, y: 442, baseAngle: 2.35, sweepArc: 1.3, sweepSpeed: 0.8, range: 240, fov: 0.65, zone: 'main' },
            { id: 'cam_m1_2', x: 1822, y: 442, baseAngle: 0.85, sweepArc: 1.25, sweepSpeed: 0.75, range: 235, fov: 0.65, zone: 'main' }
        ],
        reinforcementSpawns: [{ x: 1945, y: 240 }, { x: 1320, y: 45 }],
        enemies: [
            { role: 'rifle', x: 430, y: 245, hp: 105, visionRange: 210, fov: 1.05, patrol: [{ x: 350, y: 225 }, { x: 505, y: 265 }], lookAngle: 0.3 },
            { role: 'rifle', x: 675, y: 285, hp: 105, visionRange: 215, fov: 1.05, patrol: [{ x: 675, y: 215 }, { x: 675, y: 390 }], lookAngle: Math.PI },
            { role: 'heavy', x: 965, y: 585, hp: 230, visionRange: 205, fov: 1.1, patrol: [{ x: 915, y: 565 }, { x: 1015, y: 615 }], lookAngle: 2.2 },
            { role: 'sniper', x: 1085, y: 495, hp: 95, visionRange: 345, fov: 0.48, patrol: [{ x: 1085, y: 495 }], lookAngle: 2.35 },
            { role: 'rifle', x: 775, y: 755, hp: 105, visionRange: 205, fov: 1.05, patrol: [{ x: 710, y: 730 }, { x: 845, y: 785 }], lookAngle: 2.4 },
            { role: 'rifle', x: 1245, y: 345, hp: 110, visionRange: 210, fov: 1.05, patrol: [{ x: 1145, y: 345 }, { x: 1320, y: 345 }], lookAngle: Math.PI / 2 },
            { role: 'officer', x: 1415, y: 285, hp: 125, visionRange: 210, fov: 1.05, patrol: [{ x: 1415, y: 175 }, { x: 1415, y: 425 }], lookAngle: Math.PI },
            { role: 'rifle', x: 1510, y: 655, hp: 110, visionRange: 215, fov: 1.1, patrol: [{ x: 1445, y: 655 }, { x: 1625, y: 655 }], lookAngle: Math.PI / 2 },
            { role: 'heavy', x: 1665, y: 560, hp: 240, visionRange: 210, fov: 1.1, patrol: [{ x: 1595, y: 560 }, { x: 1735, y: 560 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 1845, y: 470, hp: 110, visionRange: 205, fov: 1.05, patrol: [{ x: 1845, y: 350 }, { x: 1845, y: 615 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 1565, y: 285, hp: 115, visionRange: 190, fov: 1.1, patrol: [{ x: 1565, y: 270 }, { x: 1565, y: 395 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 1735, y: 195, hp: 115, visionRange: 180, fov: 1.1, patrol: [{ x: 1695, y: 195 }, { x: 1785, y: 195 }], lookAngle: Math.PI },
            { id: 'boss_1', role: 'boss', isBoss: true, name: 'TRÙM KHỦNG BỐ', x: 1745, y: 340, hp: 280, visionRange: 230, fov: 1.2, patrol: [{ x: 1735, y: 280 }, { x: 1735, y: 400 }], lookAngle: Math.PI }
        ]
    },

    // OP-02: BÓNG ĐÊM ABBOTTABAD (2000 x 1300)
    {
        id: 2, code: 'OP-02', baseReward: 520, fogOfWar: false,
        worldW: 2000, worldH: 1300,
        name: 'BÓNG ĐÊM ABBOTTABAD',
        inspiration: 'Đột kích dinh thự ban đêm • 2 Lưới điện • Cống ngầm • Laser kho tình báo',
        terrain: 'night', terrainLabel: 'Khu phức hợp dinh thự ban đêm (2000×1300)',
        weather: 'night', difficulty: '★★★★☆', diffColor: 'text-amber-300',
        briefing: 'Dinh thự 2 lớp tường có 2 Trạm điện riêng biệt (Vành đai & Kho Laser), Cống ngầm bí mật phía Tây và Mái nhà quan sát. Hạ Mục tiêu HVT, thu thập Ổ cứng tình báo rồi rút toàn đội về Bãi đáp LZ.',
        extraction: { x: 185, y: 1110, r: 78, label: 'BÃI ĐÁP LZ', type: 'heli' },
        requireSquadExtract: true,
        squadSpawns: [{ x: 145, y: 1085 }, { x: 205, y: 1060 }, { x: 235, y: 1115 }, { x: 175, y: 1155 }],
        vantagePoints: [{ x: 435, y: 335, r: 36, label: 'MÁI NHÀ TÂY' }, { x: 1785, y: 895, r: 36, label: 'THÁP CANH ĐÔNG' }],
        tunnels: [{ id: 'tun_m2_1', ax: 360, ay: 865, bx: 735, by: 820, label: 'CỐNG THOÁT NƯỚC' }],
        barrels: [{ id: 'brl_m2_1', x: 1065, y: 955 }, { id: 'brl_m2_2', x: 1585, y: 545 }, { id: 'brl_m2_3', x: 675, y: 425 }],
        lasers: [{ id: 'las_m2_1', x1: 885, y1: 440, x2: 960, y2: 440, zone: 'inner' }, { id: 'las_m2_2', x1: 1040, y1: 315, x2: 1040, y2: 395, zone: 'inner' }],
        coverZones: [
            { x: 360, y: 985, r: 48, style: 'darkbush' }, { x: 470, y: 740, r: 50, style: 'darkbush' },
            { x: 455, y: 500, r: 48, style: 'darkbush' }, { x: 750, y: 1095, r: 50, style: 'darkbush' },
            { x: 1365, y: 1105, r: 52, style: 'darkbush' }, { x: 1745, y: 690, r: 48, style: 'darkbush' },
            { x: 765, y: 130, r: 48, style: 'darkbush' }, { x: 1455, y: 120, r: 48, style: 'darkbush' },
            { x: 1735, y: 245, r: 48, style: 'darkbush' }, { x: 1280, y: 865, r: 44, style: 'darkbush' }
        ],
        trees: [{ x: 75, y: 110, r: 55 }, { x: 225, y: 95, r: 50 }, { x: 90, y: 450, r: 56 }, { x: 1920, y: 105, r: 56 }, { x: 1925, y: 1185, r: 58 }],
        walls: [
            { id: 'm2_sb1', x1: 930, y1: 1085, x2: 1020, y2: 1085, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm2_sb2', x1: 1180, y1: 1085, x2: 1270, y2: 1085, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm2_sb3', x1: 955, y1: 865, x2: 1055, y2: 865, type: 'sandbag', blocksSight: false, blocksMove: true },
            ...boxWalls('m2_out', 560, 180, 1120, 830, [
                { side: 'left', start: 465, end: 565, weakId: 'weak_m2_west' },
                { side: 'bottom', start: 1030, end: 1170 },
                { side: 'top', start: 1135, end: 1235, weakId: 'weak_m2_north' },
                { side: 'right', start: 530, end: 625, weakId: 'weak_m2_east' }
            ], 'wall'),
            ...boxWalls('m2_villa', 775, 265, 770, 480, [
                { side: 'bottom', start: 1110, end: 1200 }, { side: 'left', start: 465, end: 550 },
                { side: 'right', start: 405, end: 495 }, { side: 'top', start: 1320, end: 1410, weakId: 'weak_m2_villa_n' }
            ], 'wall'),
            { id: 'm2_iv1', x1: 1040, y1: 265, x2: 1040, y2: 315, type: 'wall', blocksSight: true, blocksMove: true },
            { id: 'm2_iv2', x1: 1040, y1: 395, x2: 1040, y2: 745, type: 'wall', blocksSight: true, blocksMove: true },
            { id: 'm2_iv3', x1: 1300, y1: 265, x2: 1300, y2: 410, type: 'wall', blocksSight: true, blocksMove: true },
            { id: 'm2_iv4', x1: 1300, y1: 490, x2: 1300, y2: 745, type: 'wall', blocksSight: true, blocksMove: true },
            { id: 'm2_ih1', x1: 775, y1: 440, x2: 885, y2: 440, type: 'wall', blocksSight: true, blocksMove: true },
            { id: 'm2_ih2', x1: 960, y1: 440, x2: 1300, y2: 440, type: 'wall', blocksSight: true, blocksMove: true }
        ],
        hostages: [], c4Targets: [],
        intels: [{ id: 'intel_hdd', x: 895, y: 340, r: 26, label: 'Ổ CỨNG TÌNH BÁO' }],
        breakers: [
            { id: 'brk_m2_out', x: 615, y: 945, zone: 'outer', label: 'CẦU DAO VÀNH ĐAI' },
            { id: 'brk_m2_in', x: 1475, y: 675, zone: 'inner', label: 'CẦU DAO LASER NỘI KHU' }
        ],
        cameras: [
            { id: 'cam_m2_1', x: 1170, y: 1005, baseAngle: Math.PI / 2, sweepArc: 1.35, sweepSpeed: 0.8, range: 255, fov: 0.65, zone: 'outer' },
            { id: 'cam_m2_2', x: 778, y: 740, baseAngle: 2.35, sweepArc: 1.25, sweepSpeed: 0.85, range: 235, fov: 0.65, zone: 'outer' },
            { id: 'cam_m2_3', x: 1542, y: 268, baseAngle: -0.65, sweepArc: 1.2, sweepSpeed: 0.75, range: 235, fov: 0.65, zone: 'outer' },
            { id: 'cam_m2_4', x: 1044, y: 444, baseAngle: 0.85, sweepArc: 1.25, sweepSpeed: 0.8, range: 215, fov: 0.65, zone: 'inner' }
        ],
        reinforcementSpawns: [{ x: 1930, y: 1090 }, { x: 1100, y: 1245 }],
        enemies: [
            { role: 'heavy', x: 1095, y: 925, hp: 240, visionRange: 210, fov: 1.1, patrol: [{ x: 1030, y: 925 }, { x: 1175, y: 925 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 740, y: 920, hp: 110, visionRange: 210, fov: 1.05, patrol: [{ x: 635, y: 915 }, { x: 855, y: 915 }], lookAngle: Math.PI },
            { role: 'officer', x: 1385, y: 910, hp: 125, visionRange: 215, fov: 1.05, patrol: [{ x: 1270, y: 910 }, { x: 1550, y: 910 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 665, y: 525, hp: 110, visionRange: 215, fov: 1.05, patrol: [{ x: 665, y: 315 }, { x: 665, y: 715 }], lookAngle: Math.PI / 2 },
            { role: 'sniper', x: 1615, y: 745, hp: 95, visionRange: 350, fov: 0.46, patrol: [{ x: 1615, y: 745 }], lookAngle: 2.5 },
            { role: 'rifle', x: 1615, y: 405, hp: 115, visionRange: 210, fov: 1.05, patrol: [{ x: 1615, y: 245 }, { x: 1615, y: 615 }], lookAngle: -Math.PI / 2 },
            { role: 'rifle', x: 910, y: 595, hp: 115, visionRange: 190, fov: 1.05, patrol: [{ x: 845, y: 595 }, { x: 985, y: 595 }], lookAngle: 0 },
            { role: 'heavy', x: 1170, y: 615, hp: 240, visionRange: 195, fov: 1.1, patrol: [{ x: 1120, y: 550 }, { x: 1225, y: 665 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 1170, y: 355, hp: 120, visionRange: 195, fov: 1.05, patrol: [{ x: 1110, y: 345 }, { x: 1245, y: 345 }], lookAngle: Math.PI },
            { role: 'officer', x: 1415, y: 585, hp: 130, visionRange: 195, fov: 1.05, patrol: [{ x: 1365, y: 545 }, { x: 1465, y: 625 }], lookAngle: Math.PI },
            { role: 'rifle', x: 965, y: 365, hp: 115, visionRange: 175, fov: 1.0, patrol: [{ x: 965, y: 365 }], lookAngle: Math.PI / 2 },
            { id: 'boss_2', role: 'boss', isBoss: true, name: 'MỤC TIÊU HVT', x: 1425, y: 365, hp: 290, visionRange: 230, fov: 1.2, patrol: [{ x: 1425, y: 325 }, { x: 1425, y: 455 }], lookAngle: Math.PI }
        ]
    },

    // OP-03: CHIẾN DỊCH BĂNG GIÁ (2000 x 1300)
    {
        id: 3, code: 'OP-03', baseReward: 580, fogOfWar: false,
        worldW: 2000, worldH: 1300,
        name: 'CHIẾN DỊCH BĂNG GIÁ',
        inspiration: 'Căn cứ tên lửa Bắc Cực • Đường ống ngầm • Xạ thủ tuyết • 2 Bệ phóng',
        terrain: 'snow', terrainLabel: 'Trạm Radar & Tên lửa núi tuyết (2000×1300)',
        weather: 'snow', difficulty: '★★★★☆', diffColor: 'text-sky-300',
        briefing: 'Bão tuyết vùng cực. Luồn theo Đường ống nhiệt ngầm phía Nam hoặc chiếm mỏm đá Điểm cao phía Bắc. Cắt Trạm phát điện, phá hủy 2 Trạm Radar/Tên lửa (bằng C4 hoặc Pháo Binh) rồi rút toàn đội!',
        extraction: { x: 165, y: 650, r: 74, label: 'ĐIỂM SƠ TÁN', type: 'evac' },
        requireSquadExtract: true,
        squadSpawns: [{ x: 125, y: 615 }, { x: 185, y: 595 }, { x: 185, y: 690 }, { x: 125, y: 705 }],
        vantagePoints: [{ x: 525, y: 145, r: 38, label: 'MỎM ĐÁ BẮC' }, { x: 1125, y: 650, r: 38, label: 'THÁP RADAR GIỮA' }],
        tunnels: [{ id: 'tun_m3_1', ax: 430, ay: 1110, bx: 1095, by: 970, label: 'ỐNG NHIỆT NGẦM' }],
        barrels: [{ id: 'brl_m3_1', x: 745, y: 475 }, { id: 'brl_m3_2', x: 1265, y: 345 }, { id: 'brl_m3_3', x: 1265, y: 955 }, { id: 'brl_m3_4', x: 1680, y: 650 }],
        lasers: [{ id: 'las_m3_1', x1: 1335, y1: 315, x2: 1335, y2: 405, zone: 'base' }, { id: 'las_m3_2', x1: 1335, y1: 895, x2: 1335, y2: 985, zone: 'base' }],
        coverZones: [
            { x: 375, y: 405, r: 52, style: 'snowrock' }, { x: 390, y: 890, r: 54, style: 'snowrock' },
            { x: 765, y: 245, r: 50, style: 'snowrock' }, { x: 785, y: 1055, r: 52, style: 'snowrock' },
            { x: 1035, y: 455, r: 48, style: 'snowrock' }, { x: 1035, y: 845, r: 48, style: 'snowrock' },
            { x: 1445, y: 650, r: 52, style: 'snowrock' }, { x: 1755, y: 650, r: 48, style: 'snowrock' }
        ],
        trees: [{ x: 85, y: 140, r: 54 }, { x: 235, y: 125, r: 50 }, { x: 110, y: 1140, r: 58 }, { x: 295, y: 1185, r: 52 }, { x: 1915, y: 135, r: 52 }, { x: 1905, y: 1155, r: 54 }],
        walls: [
            { id: 'm3_sb1', x1: 635, y1: 580, x2: 635, y2: 720, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm3_sb2', x1: 1190, y1: 235, x2: 1280, y2: 235, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm3_sb3', x1: 1190, y1: 1065, x2: 1280, y2: 1065, type: 'sandbag', blocksSight: false, blocksMove: true },
            ...boxWalls('m3_fen', 560, 120, 1270, 1060, [{ side: 'left', start: 560, end: 740 }, { side: 'top', start: 980, end: 1120 }, { side: 'bottom', start: 980, end: 1120 }], 'fence'),
            ...boxWalls('m3_pwr', 690, 520, 235, 260, [{ side: 'right', start: 605, end: 695 }, { side: 'top', start: 770, end: 855, weakId: 'weak_m3_pwr' }], 'wall'),
            ...boxWalls('m3_n', 1335, 195, 415, 290, [{ side: 'left', start: 315, end: 405 }, { side: 'bottom', start: 1495, end: 1590 }, { side: 'top', start: 1495, end: 1590, weakId: 'weak_m3_n' }], 'wall'),
            ...boxWalls('m3_s', 1335, 815, 415, 290, [{ side: 'left', start: 895, end: 985 }, { side: 'top', start: 1495, end: 1590 }, { side: 'bottom', start: 1495, end: 1590, weakId: 'weak_m3_s' }], 'wall')
        ],
        hostages: [],
        c4Targets: [{ id: 'c4_radar_n', x: 1575, y: 340, r: 32, label: 'TRẠM RADAR BẮC' }, { id: 'c4_radar_s', x: 1575, y: 960, r: 32, label: 'BỆ TÊN LỬA NAM' }],
        intels: [],
        breakers: [{ id: 'brk_m3_main', x: 805, y: 650, required: true, zone: 'base', label: 'TRẠM PHÁT ĐIỆN' }],
        cameras: [
            { id: 'cam_m3_1', x: 694, y: 524, baseAngle: -2.4, sweepArc: 1.25, sweepSpeed: 0.78, range: 245, fov: 0.65, zone: 'base' },
            { id: 'cam_m3_2', x: 1338, y: 482, baseAngle: 2.3, sweepArc: 1.35, sweepSpeed: 0.85, range: 255, fov: 0.65, zone: 'base' },
            { id: 'cam_m3_3', x: 1338, y: 818, baseAngle: -2.3, sweepArc: 1.35, sweepSpeed: 0.85, range: 255, fov: 0.65, zone: 'base' },
            { id: 'cam_m3_4', x: 1746, y: 485, baseAngle: Math.PI / 2, sweepArc: 1.25, sweepSpeed: 0.75, range: 245, fov: 0.65, zone: 'base' }
        ],
        reinforcementSpawns: [{ x: 1930, y: 650 }, { x: 1050, y: 55 }],
        enemies: [
            { role: 'rifle', x: 615, y: 365, hp: 110, visionRange: 215, fov: 1.05, patrol: [{ x: 615, y: 225 }, { x: 615, y: 485 }], lookAngle: Math.PI },
            { role: 'rifle', x: 615, y: 935, hp: 110, visionRange: 215, fov: 1.05, patrol: [{ x: 615, y: 815 }, { x: 615, y: 1075 }], lookAngle: Math.PI },
            { role: 'sniper', x: 985, y: 275, hp: 95, visionRange: 360, fov: 0.46, patrol: [{ x: 985, y: 275 }], lookAngle: Math.PI },
            { role: 'heavy', x: 995, y: 650, hp: 245, visionRange: 215, fov: 1.1, patrol: [{ x: 985, y: 445 }, { x: 985, y: 855 }], lookAngle: Math.PI },
            { role: 'officer', x: 1215, y: 650, hp: 130, visionRange: 220, fov: 1.05, patrol: [{ x: 1215, y: 495 }, { x: 1215, y: 805 }], lookAngle: Math.PI },
            { role: 'rifle', x: 1245, y: 350, hp: 120, visionRange: 210, fov: 1.05, patrol: [{ x: 1165, y: 275 }, { x: 1285, y: 420 }], lookAngle: Math.PI },
            { role: 'rifle', x: 1245, y: 950, hp: 120, visionRange: 210, fov: 1.05, patrol: [{ x: 1165, y: 880 }, { x: 1285, y: 1025 }], lookAngle: Math.PI },
            { role: 'heavy', x: 1445, y: 340, hp: 250, visionRange: 200, fov: 1.1, patrol: [{ x: 1420, y: 265 }, { x: 1420, y: 420 }], lookAngle: 0 },
            { role: 'heavy', x: 1445, y: 960, hp: 250, visionRange: 200, fov: 1.1, patrol: [{ x: 1420, y: 880 }, { x: 1420, y: 1035 }], lookAngle: 0 },
            { role: 'sniper', x: 1795, y: 650, hp: 100, visionRange: 350, fov: 0.48, patrol: [{ x: 1795, y: 650 }], lookAngle: Math.PI },
            { role: 'officer', x: 1625, y: 650, hp: 130, visionRange: 215, fov: 1.1, patrol: [{ x: 1515, y: 650 }, { x: 1715, y: 650 }], lookAngle: Math.PI }
        ]
    },

    // OP-04: CẢNG ĐEN (2000 x 1300)
    {
        id: 4, code: 'OP-04', baseReward: 650, fogOfWar: false,
        worldW: 2000, worldH: 1300,
        name: 'CẢNG ĐEN',
        inspiration: 'Bến cảng container trời mưa • 2 Cần cẩu Bắn tỉa • Cống ngầm • Cầu cảng hóa chất',
        terrain: 'port', terrainLabel: 'Bến cảng container trời mưa (2000×1300)',
        weather: 'rain', difficulty: '★★★★★', diffColor: 'text-orange-400',
        briefing: 'Mưa đêm tầm tã tại cảng hàng lậu. Lên bệ Cần cẩu Điểm cao để tỉa địch & kích nổ thùng dầu dọc hẻm container, hoặc luồn Cống ngầm vào Văn phòng Cảng vụ. Đánh cắp Vali mã hạt nhân, phá Kho hóa chất và rút về Xuồng cao tốc!',
        extraction: { x: 185, y: 1140, r: 72, label: 'XUỒNG CAO TỐC', type: 'boat' },
        requireSquadExtract: true,
        harborWater: { yMin: 0, yMax: 235, pierX: 1320, pierW: 480, pierY: 60, pierH: 190 },
        squadSpawns: [{ x: 140, y: 1105 }, { x: 205, y: 1085 }, { x: 235, y: 1150 }, { x: 165, y: 1185 }],
        vantagePoints: [{ x: 645, y: 560, r: 36, label: 'CẦN CẨU TÂY' }, { x: 1275, y: 550, r: 36, label: 'CẦN CẨU ĐÔNG' }],
        tunnels: [{ id: 'tun_m4_1', ax: 465, ay: 1135, bx: 1435, by: 1095, label: 'CỐNG THOÁT CẢNG' }],
        barrels: [{ id: 'brl_m4_1', x: 540, y: 815 }, { id: 'brl_m4_2', x: 1045, y: 695 }, { id: 'brl_m4_3', x: 1475, y: 200 }, { id: 'brl_m4_4', x: 1495, y: 885 }],
        lasers: [{ id: 'las_m4_1', x1: 1580, y1: 1020, x2: 1580, y2: 1110, zone: 'office' }],
        coverZones: [
            { x: 375, y: 1025, r: 42, style: 'crates' }, { x: 745, y: 1015, r: 42, style: 'crates' },
            { x: 635, y: 715, r: 40, style: 'crates' }, { x: 1145, y: 795, r: 42, style: 'crates' },
            { x: 965, y: 425, r: 40, style: 'crates' }, { x: 1695, y: 695, r: 42, style: 'crates' },
            { x: 1175, y: 315, r: 40, style: 'crates' }, { x: 395, y: 425, r: 40, style: 'crates' }
        ],
        trees: [],
        containers: [
            { x: 340, y: 785, w: 205, h: 62, color: '#8c2d25' }, { x: 340, y: 515, w: 205, h: 62, color: '#264b6e' },
            { x: 650, y: 840, w: 64, h: 195, color: '#2d5a42' }, { x: 775, y: 565, w: 225, h: 64, color: '#9a5b25' },
            { x: 590, y: 325, w: 225, h: 62, color: '#37485c' }, { x: 1065, y: 910, w: 230, h: 64, color: '#7c2d2d' },
            { x: 1165, y: 515, w: 64, h: 215, color: '#2b5248' }, { x: 995, y: 315, w: 215, h: 62, color: '#475569' },
            { x: 1435, y: 795, w: 225, h: 64, color: '#8f4f20' }, { x: 1445, y: 465, w: 215, h: 64, color: '#234663' },
            { x: 255, y: 295, w: 190, h: 60, color: '#6b3a2e' }, { x: 1755, y: 465, w: 64, h: 210, color: '#2f4f4f' }
        ],
        walls: [
            ...boxWalls('c1', 340, 785, 205, 62, [], 'container'), ...boxWalls('c2', 340, 515, 205, 62, [], 'container'),
            ...boxWalls('c3', 650, 840, 64, 195, [], 'container'), ...boxWalls('c4', 775, 565, 225, 64, [], 'container'),
            ...boxWalls('c5', 590, 325, 225, 62, [], 'container'), ...boxWalls('c6', 1065, 910, 230, 64, [], 'container'),
            ...boxWalls('c7', 1165, 515, 64, 215, [], 'container'), ...boxWalls('c8', 995, 315, 215, 62, [], 'container'),
            ...boxWalls('c9', 1435, 795, 225, 64, [], 'container'), ...boxWalls('c10', 1445, 465, 215, 64, [], 'container'),
            ...boxWalls('c11', 255, 295, 190, 60, [], 'container'), ...boxWalls('c12', 1755, 465, 64, 210, [], 'container'),
            { id: 'm4_sb1', x1: 1345, y1: 270, x2: 1445, y2: 270, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm4_sb2', x1: 1655, y1: 270, x2: 1765, y2: 270, type: 'sandbag', blocksSight: false, blocksMove: true },
            ...boxWalls('m4_off', 1580, 945, 310, 250, [
                { side: 'left', start: 1020, end: 1110 },
                { side: 'top', start: 1685, end: 1785, weakId: 'weak_m4_off' },
                { side: 'right', start: 1030, end: 1115, weakId: 'weak_m4_off_e' }
            ], 'wall')
        ],
        hostages: [],
        c4Targets: [{ id: 'c4_chem', x: 1560, y: 150, r: 32, label: 'KHO HÓA CHẤT' }],
        intels: [{ id: 'intel_nuke', x: 1765, y: 1075, r: 26, label: 'VALI MÃ HẠT NHÂN' }],
        breakers: [
            { id: 'brk_m4_pier', x: 1305, y: 345, zone: 'pier', label: 'CẦU DAO CẦU CẢNG' },
            { id: 'brk_m4_off', x: 1495, y: 970, zone: 'office', label: 'CẦU DAO VĂN PHÒNG' }
        ],
        cameras: [
            { id: 'cam_m4_1', x: 1584, y: 948, baseAngle: -2.4, sweepArc: 1.25, sweepSpeed: 0.85, range: 245, fov: 0.65, zone: 'office' },
            { id: 'cam_m4_2', x: 1445, y: 465, baseAngle: -1.6, sweepArc: 1.35, sweepSpeed: 0.78, range: 245, fov: 0.65, zone: 'pier' },
            { id: 'cam_m4_3', x: 775, y: 628, baseAngle: 1.5, sweepArc: 1.25, sweepSpeed: 0.75, range: 230, fov: 0.65, zone: 'pier' },
            { id: 'cam_m4_4', x: 1755, y: 465, baseAngle: -1.8, sweepArc: 1.2, sweepSpeed: 0.8, range: 240, fov: 0.65, zone: 'pier' }
        ],
        reinforcementSpawns: [{ x: 1945, y: 740 }, { x: 980, y: 1245 }],
        enemies: [
            { role: 'rifle', x: 475, y: 925, hp: 115, visionRange: 210, fov: 1.05, patrol: [{ x: 345, y: 925 }, { x: 590, y: 925 }], lookAngle: Math.PI },
            { role: 'rifle', x: 465, y: 675, hp: 115, visionRange: 215, fov: 1.05, patrol: [{ x: 310, y: 675 }, { x: 605, y: 675 }], lookAngle: 0 },
            { role: 'heavy', x: 895, y: 745, hp: 245, visionRange: 210, fov: 1.1, patrol: [{ x: 785, y: 745 }, { x: 1085, y: 745 }], lookAngle: Math.PI },
            { role: 'rifle', x: 895, y: 465, hp: 115, visionRange: 215, fov: 1.05, patrol: [{ x: 745, y: 465 }, { x: 1080, y: 465 }], lookAngle: 0 },
            { role: 'officer', x: 1335, y: 675, hp: 130, visionRange: 220, fov: 1.1, patrol: [{ x: 1335, y: 445 }, { x: 1335, y: 865 }], lookAngle: Math.PI / 2 },
            { role: 'sniper', x: 1395, y: 165, hp: 100, visionRange: 365, fov: 0.46, patrol: [{ x: 1395, y: 165 }], lookAngle: Math.PI / 2 },
            { role: 'heavy', x: 1715, y: 165, hp: 250, visionRange: 215, fov: 1.1, patrol: [{ x: 1645, y: 160 }, { x: 1760, y: 160 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 1565, y: 345, hp: 120, visionRange: 215, fov: 1.05, patrol: [{ x: 1415, y: 345 }, { x: 1715, y: 345 }], lookAngle: Math.PI / 2 },
            { role: 'officer', x: 1485, y: 1065, hp: 135, visionRange: 210, fov: 1.1, patrol: [{ x: 1395, y: 1065 }, { x: 1535, y: 1065 }], lookAngle: Math.PI },
            { role: 'heavy', x: 1695, y: 1065, hp: 255, visionRange: 195, fov: 1.15, patrol: [{ x: 1660, y: 1015 }, { x: 1660, y: 1130 }], lookAngle: Math.PI },
            { role: 'sniper', x: 1855, y: 745, hp: 100, visionRange: 350, fov: 0.48, patrol: [{ x: 1855, y: 745 }], lookAngle: Math.PI }
        ]
    },

    // OP-05: CHIẾN DỊCH ARGO ZERO (2000 x 1300)
    {
        id: 5, code: 'OP-05', samDoctrine: 'ru_soviet', baseReward: 750, fogOfWar: false,
        worldW: 2000, worldH: 1300,
        name: 'CHIẾN DỊCH ARGO ZERO',
        inspiration: 'Giải cứu Đại sứ quán quy mô lớn • 2 Hầm ngầm • 2 Cánh Laser • Toàn bộ chủng địch',
        terrain: 'urban', terrainLabel: 'Khuôn viên Đại sứ quán đô thị (2000×1300)',
        weather: 'clear', difficulty: '★★★★★', diffColor: 'text-red-400',
        briefing: 'Đại sứ quán hai cánh được canh phòng nghiêm ngặt với Xạ thủ, Giáp nặng, Sĩ quan và Cổng Laser. Tự do chia đội qua 2 Hầm ngầm Tây/Đông, Mái nhà Bắn tỉa hoặc gọi Không kích CAS dọn sân. Giải cứu CẢ 2 CON TIN và hạ Chỉ huy khủng bố!',
        extraction: { x: 1000, y: 1180, r: 78, label: 'XE ĐẶC CHỦNG', type: 'van' },
        requireSquadExtract: false,
        fountain: { x: 1000, y: 695, r: 64 },
        squadSpawns: [{ x: 915, y: 1170 }, { x: 965, y: 1140 }, { x: 1035, y: 1140 }, { x: 1085, y: 1170 }],
        vantagePoints: [{ x: 465, y: 1135, r: 38, label: 'MÁI NHÀ TÂY' }, { x: 1535, y: 1135, r: 38, label: 'MÁI NHÀ ĐÔNG' }],
        tunnels: [
            { id: 'tun_m5_w', ax: 165, ay: 1125, bx: 175, by: 625, label: 'HẦM KỸ THUẬT TÂY' },
            { id: 'tun_m5_e', ax: 1835, ay: 1125, bx: 1825, by: 625, label: 'HẦM KỸ THUẬT ĐÔNG' }
        ],
        barrels: [{ id: 'brl_m5_1', x: 830, y: 925 }, { id: 'brl_m5_2', x: 1170, y: 925 }, { id: 'brl_m5_3', x: 665, y: 455 }, { id: 'brl_m5_4', x: 1335, y: 455 }],
        lasers: [{ id: 'las_m5_w', x1: 350, y1: 545, x2: 445, y2: 545, zone: 'west' }, { id: 'las_m5_e', x1: 1555, y1: 545, x2: 1650, y2: 545, zone: 'east' }],
        coverZones: [
            { x: 665, y: 885, r: 48, style: 'hedge' }, { x: 1335, y: 885, r: 48, style: 'hedge' },
            { x: 665, y: 675, r: 46, style: 'hedge' }, { x: 1335, y: 675, r: 46, style: 'hedge' },
            { x: 785, y: 495, r: 42, style: 'hedge' }, { x: 1215, y: 495, r: 42, style: 'hedge' },
            { x: 275, y: 845, r: 48, style: 'hedge' }, { x: 1725, y: 845, r: 48, style: 'hedge' }
        ],
        trees: [{ x: 90, y: 1045, r: 50 }, { x: 265, y: 1065, r: 46 }, { x: 1910, y: 1045, r: 50 }, { x: 1735, y: 1065, r: 46 }],
        walls: [
            { id: 'm5_sb1', x1: 840, y1: 835, x2: 935, y2: 835, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm5_sb2', x1: 1065, y1: 835, x2: 1160, y2: 835, type: 'sandbag', blocksSight: false, blocksMove: true },
            ...boxWalls('m5_fen', 115, 85, 1770, 940, [{ side: 'bottom', start: 900, end: 1100 }, { side: 'bottom', start: 330, end: 445 }, { side: 'bottom', start: 1555, end: 1670 }], 'fence'),
            ...boxWalls('m5_west', 205, 175, 390, 370, [{ side: 'bottom', start: 350, end: 445 }, { side: 'right', start: 315, end: 410 }, { side: 'left', start: 300, end: 400, weakId: 'weak_m5_w' }], 'wall'),
            { id: 'm5_wd1', x1: 395, y1: 175, x2: 395, y2: 315, type: 'wall', blocksSight: true, blocksMove: true },
            ...boxWalls('m5_east', 1405, 175, 390, 370, [{ side: 'bottom', start: 1555, end: 1650 }, { side: 'left', start: 315, end: 410 }, { side: 'right', start: 300, end: 400, weakId: 'weak_m5_e' }], 'wall'),
            { id: 'm5_ed1', x1: 1605, y1: 175, x2: 1605, y2: 315, type: 'wall', blocksSight: true, blocksMove: true },
            ...boxWalls('m5_cent', 755, 150, 490, 245, [{ side: 'bottom', start: 945, end: 1055 }, { side: 'left', start: 235, end: 320 }, { side: 'right', start: 235, end: 320 }, { side: 'top', start: 955, end: 1045, weakId: 'weak_m5_cent' }], 'wall')
        ],
        hostages: [{ id: 'h5_w', x: 285, y: 265, label: 'CON TIN TÂY' }, { id: 'h5_e', x: 1715, y: 265, label: 'CON TIN ĐÔNG' }],
        c4Targets: [], intels: [],
        breakers: [
            { id: 'brk_m5_w', x: 645, y: 550, zone: 'west', label: 'TỦ ĐIỆN CÁNH TÂY' },
            { id: 'brk_m5_e', x: 1355, y: 550, zone: 'east', label: 'TỦ ĐIỆN CÁNH ĐÔNG' }
        ],
        cameras: [
            { id: 'cam_m5_1', x: 595, y: 540, baseAngle: 0.75, sweepArc: 1.3, sweepSpeed: 0.85, range: 255, fov: 0.65, zone: 'west' },
            { id: 'cam_m5_2', x: 1405, y: 540, baseAngle: 2.38, sweepArc: 1.3, sweepSpeed: 0.85, range: 255, fov: 0.65, zone: 'east' },
            { id: 'cam_m5_3', x: 1000, y: 398, baseAngle: Math.PI / 2, sweepArc: 1.45, sweepSpeed: 0.78, range: 245, fov: 0.65, zone: 'west' }
        ],
        reinforcementSpawns: [{ x: 1000, y: 45 }, { x: 1945, y: 550 }, { x: 55, y: 550 }],
        enemies: [
            { role: 'heavy', x: 805, y: 925, hp: 250, visionRange: 215, fov: 1.1, patrol: [{ x: 715, y: 945 }, { x: 910, y: 945 }], lookAngle: Math.PI / 2 },
            { role: 'heavy', x: 1195, y: 925, hp: 250, visionRange: 215, fov: 1.1, patrol: [{ x: 1090, y: 945 }, { x: 1285, y: 945 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 430, y: 725, hp: 120, visionRange: 215, fov: 1.05, patrol: [{ x: 315, y: 660 }, { x: 560, y: 775 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 1570, y: 725, hp: 120, visionRange: 215, fov: 1.05, patrol: [{ x: 1440, y: 775 }, { x: 1685, y: 660 }], lookAngle: Math.PI / 2 },
            { role: 'sniper', x: 705, y: 440, hp: 100, visionRange: 365, fov: 0.46, patrol: [{ x: 705, y: 440 }], lookAngle: Math.PI / 2 + 0.15 },
            { role: 'sniper', x: 1295, y: 440, hp: 100, visionRange: 365, fov: 0.46, patrol: [{ x: 1295, y: 440 }], lookAngle: Math.PI / 2 - 0.15 },
            { role: 'officer', x: 865, y: 620, hp: 135, visionRange: 215, fov: 1.05, patrol: [{ x: 845, y: 555 }, { x: 845, y: 780 }], lookAngle: Math.PI },
            { role: 'officer', x: 1135, y: 620, hp: 135, visionRange: 215, fov: 1.05, patrol: [{ x: 1155, y: 555 }, { x: 1155, y: 780 }], lookAngle: 0 },
            { role: 'rifle', x: 495, y: 355, hp: 125, visionRange: 195, fov: 1.05, patrol: [{ x: 480, y: 265 }, { x: 480, y: 465 }], lookAngle: Math.PI },
            { role: 'rifle', x: 1505, y: 355, hp: 125, visionRange: 195, fov: 1.05, patrol: [{ x: 1520, y: 265 }, { x: 1520, y: 465 }], lookAngle: 0 },
            { role: 'heavy', x: 865, y: 275, hp: 255, visionRange: 205, fov: 1.1, patrol: [{ x: 830, y: 275 }, { x: 935, y: 275 }], lookAngle: Math.PI / 2 },
            { id: 'boss_5', role: 'boss', isBoss: true, name: 'CHỈ HUY KHỦNG BỐ', x: 1095, y: 265, hp: 320, visionRange: 240, fov: 1.25, patrol: [{ x: 1020, y: 235 }, { x: 1175, y: 305 }], lookAngle: Math.PI / 2 }
        ]
    },

    // OP-06: BÃO CÁT KANDAHAR — BẢN ĐỒ LỚN MÙ THÔNG TIN (2400 x 1500, FOG OF WAR)
    {
        id: 6, code: 'OP-06', samDoctrine: 'ru_soviet', baseReward: 950, fogOfWar: true,
        worldW: 2400, worldH: 1500,
        name: 'BÃO CÁT KANDAHAR',
        inspiration: '🌫️ MÙ THÔNG TIN (Cần UAV) • Căn cứ sa mạc khổng lồ • Pháo binh & Không kích CAS',
        terrain: 'desert', terrainLabel: 'Thung lũng & Căn cứ sa mạc (2400×1500)',
        weather: 'none', difficulty: '★★★★★ (MÙ TIN)', diffColor: 'text-cyan-300',
        briefing: 'Không có bất kỳ thông tin tình báo nào về bố trí địch! Toàn bộ căn cứ sa mạc bị che phủ bởi Sương mù chiến trường. Hãy phóng UAV Trinh Sát để dò đường, gọi Không kích CAS / Pháo binh dọn chốt, phá hủy 2 Kho Đạn/Radar, tiêu diệt Lãnh chúa sa mạc và rút toàn đội!',
        extraction: { x: 210, y: 1280, r: 82, label: 'BÃI ĐÁP TRỰC THĂNG', type: 'heli' },
        requireSquadExtract: true,
        squadSpawns: [{ x: 165, y: 1255 }, { x: 230, y: 1230 }, { x: 255, y: 1295 }, { x: 195, y: 1330 }],
        vantagePoints: [
            { x: 640, y: 420, r: 40, label: 'ĐỈNH ĐỒI CÁT TÂY' },
            { x: 1280, y: 980, r: 40, label: 'THÁP CANH NAM' },
            { x: 2140, y: 380, r: 40, label: 'VÁCH ĐÁ ĐÔNG' }
        ],
        tunnels: [
            { id: 'tun_m6_1', ax: 510, ay: 1210, bx: 1090, by: 680, label: 'HANG ĐÁ NGẦM TÂY' },
            { id: 'tun_m6_2', ax: 1460, ay: 1280, bx: 1860, by: 830, label: 'HẦM KHO ĐẠN ĐÔNG' }
        ],
        barrels: [
            { id: 'brl_m6_1', x: 960, y: 840 }, { id: 'brl_m6_2', x: 1480, y: 740 },
            { id: 'brl_m6_3', x: 1710, y: 440 }, { id: 'brl_m6_4', x: 1940, y: 690 },
            { id: 'brl_m6_5', x: 1120, y: 360 }
        ],
        lasers: [
            { id: 'las_m6_1', x1: 1660, y1: 590, x2: 1770, y2: 590, zone: 'citadel' }
        ],
        coverZones: [
            { x: 460, y: 1020, r: 54, style: 'crates' }, { x: 760, y: 1110, r: 52, style: 'crates' },
            { x: 820, y: 640, r: 52, style: 'crates' }, { x: 1180, y: 1120, r: 54, style: 'crates' },
            { x: 1580, y: 1060, r: 52, style: 'crates' }, { x: 2040, y: 980, r: 52, style: 'crates' },
            { x: 1020, y: 220, r: 50, style: 'crates' }, { x: 1520, y: 190, r: 50, style: 'crates' }
        ],
        trees: [],
        walls: [
            // Desert outpost checkpoints (sandbags)
            { id: 'm6_sb1', x1: 860, y1: 880, x2: 980, y2: 880, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm6_sb2', x1: 1380, y1: 790, x2: 1510, y2: 790, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm6_sb3', x1: 1840, y1: 740, x2: 1960, y2: 740, type: 'sandbag', blocksSight: false, blocksMove: true },
            // West Ammo Bunker (x: 920..1310, y: 220..520)
            ...boxWalls('m6_west', 920, 220, 390, 300, [
                { side: 'bottom', start: 1060, end: 1170 },
                { side: 'left', start: 320, end: 420, weakId: 'weak_m6_w' }
            ], 'wall'),
            // Main Desert Citadel (x: 1510..2110, y: 160..630)
            ...boxWalls('m6_cit', 1510, 160, 600, 470, [
                { side: 'bottom', start: 1660, end: 1770 },
                { side: 'left', start: 330, end: 430, weakId: 'weak_m6_cit_l' },
                { side: 'right', start: 320, end: 420, weakId: 'weak_m6_cit_r' }
            ], 'wall'),
            { id: 'm6_cd1', x1: 1810, y1: 160, x2: 1810, y2: 330, type: 'wall', blocksSight: true, blocksMove: true },
            { id: 'm6_cd2', x1: 1810, y1: 420, x2: 1810, y2: 630, type: 'wall', blocksSight: true, blocksMove: true },
            // Outer perimeter barbed fence
            ...boxWalls('m6_fen', 840, 100, 1410, 840, [
                { side: 'bottom', start: 1120, end: 1320 },
                { side: 'left', start: 540, end: 720 },
                { side: 'bottom', start: 1720, end: 1920 }
            ], 'fence')
        ],
        hostages: [],
        c4Targets: [
            { id: 'c4_m6_ammo', x: 1115, y: 340, r: 34, label: 'KHO ĐẠN SA MẠC' },
            { id: 'c4_m6_rad', x: 1650, y: 290, r: 34, label: 'TRẠM LIÊN LẠC' }
        ],
        intels: [],
        breakers: [{ id: 'brk_m6', x: 1410, y: 520, zone: 'citadel', label: 'MÁY PHÁT ĐIỆN CĂN CỨ' }],
        cameras: [
            { id: 'cam_m6_1', x: 1514, y: 626, baseAngle: 2.35, sweepArc: 1.3, sweepSpeed: 0.85, range: 265, fov: 0.65, zone: 'citadel' },
            { id: 'cam_m6_2', x: 2106, y: 626, baseAngle: 0.8, sweepArc: 1.3, sweepSpeed: 0.8, range: 265, fov: 0.65, zone: 'citadel' }
        ],
        reinforcementSpawns: [{ x: 2340, y: 800 }, { x: 1400, y: 55 }],
        enemies: [
            { role: 'rifle', x: 740, y: 820, hp: 115, visionRange: 225, fov: 1.05, patrol: [{ x: 640, y: 820 }, { x: 860, y: 820 }], lookAngle: Math.PI },
            { role: 'heavy', x: 1020, y: 810, hp: 250, visionRange: 220, fov: 1.1, patrol: [{ x: 960, y: 760 }, { x: 1120, y: 840 }], lookAngle: Math.PI / 2 },
            { role: 'sniper', x: 1360, y: 620, hp: 100, visionRange: 380, fov: 0.46, patrol: [{ x: 1360, y: 620 }], lookAngle: 2.3 },
            { role: 'officer', x: 1480, y: 720, hp: 135, visionRange: 225, fov: 1.1, patrol: [{ x: 1380, y: 720 }, { x: 1620, y: 720 }], lookAngle: Math.PI / 2 },
            { role: 'heavy', x: 1120, y: 440, hp: 250, visionRange: 205, fov: 1.1, patrol: [{ x: 1010, y: 440 }, { x: 1220, y: 440 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 1040, y: 290, hp: 120, visionRange: 195, fov: 1.05, patrol: [{ x: 990, y: 280 }, { x: 1220, y: 280 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 1840, y: 820, hp: 120, visionRange: 220, fov: 1.05, patrol: [{ x: 1700, y: 820 }, { x: 2020, y: 820 }], lookAngle: Math.PI / 2 },
            { role: 'sniper', x: 2180, y: 520, hp: 100, visionRange: 380, fov: 0.48, patrol: [{ x: 2180, y: 520 }], lookAngle: Math.PI },
            { role: 'officer', x: 1960, y: 520, hp: 135, visionRange: 215, fov: 1.1, patrol: [{ x: 1880, y: 480 }, { x: 2040, y: 560 }], lookAngle: Math.PI },
            { role: 'heavy', x: 1670, y: 460, hp: 260, visionRange: 205, fov: 1.15, patrol: [{ x: 1580, y: 460 }, { x: 1740, y: 460 }], lookAngle: Math.PI / 2 },
            { id: 'boss_6', role: 'boss', isBoss: true, name: 'LÃNH CHÚA SA MẠC', x: 1960, y: 285, hp: 340, visionRange: 245, fov: 1.25, patrol: [{ x: 1910, y: 245 }, { x: 2020, y: 345 }], lookAngle: Math.PI }
        ]
    },

    // OP-07: PHÁO ĐÀI ĐEN — BẢN ĐỒ LỚN MÙ THÔNG TIN (2400 x 1500, FOG OF WAR)
    {
        id: 7, code: 'OP-07', samDoctrine: 'ru_soviet', baseReward: 1200, fogOfWar: true,
        worldW: 2400, worldH: 1500,
        name: 'PHÁO ĐÀI ĐEN',
        inspiration: '🌫️ MÙ THÔNG TIN (Tối hậu) • 3 Hầm ngầm • 2 Lưới Laser • Tướng khủng bố & Lõi Tên lửa',
        terrain: 'night', terrainLabel: 'Siêu pháo đài bóng đêm (2400×1500)',
        weather: 'rain', difficulty: '★★★★★ (TỐI HẬU)', diffColor: 'text-red-400',
        briefing: 'Chiến dịch tối mật nhất! Pháo đài đen chìm trong mưa đêm và Sương mù hoàn toàn. Phối hợp UAV Trinh Sát, Hầm ngầm, Pháo binh & Không kích CAS để giải cứu Con tin, thu thập Hồ sơ Mật, phá hủy Lõi Tên lửa và tiêu diệt Đại Tướng địch!',
        extraction: { x: 1200, y: 1370, r: 82, label: 'TRỰC THĂNG TÀNG HÌNH', type: 'heli' },
        requireSquadExtract: true,
        squadSpawns: [{ x: 1110, y: 1360 }, { x: 1165, y: 1325 }, { x: 1235, y: 1325 }, { x: 1290, y: 1360 }],
        vantagePoints: [
            { x: 380, y: 1120, r: 40, label: 'THÁP CANH TÂY NAM' },
            { x: 2020, y: 1120, r: 40, label: 'THÁP CANH ĐÔNG NAM' },
            { x: 1200, y: 810, r: 40, label: 'BỆ PHÁO TRUNG TÂM' }
        ],
        tunnels: [
            { id: 'tun_m7_w', ax: 240, ay: 1290, bx: 280, by: 620, label: 'HẦM BÍ MẬT TÂY' },
            { id: 'tun_m7_e', ax: 2160, ay: 1290, bx: 2120, by: 620, label: 'HẦM BÍ MẬT ĐÔNG' }
        ],
        barrels: [
            { id: 'brl_m7_1', x: 960, y: 1020 }, { id: 'brl_m7_2', x: 1440, y: 1020 },
            { id: 'brl_m7_3', x: 740, y: 540 }, { id: 'brl_m7_4', x: 1660, y: 540 },
            { id: 'brl_m7_5', x: 1200, y: 520 }
        ],
        lasers: [
            { id: 'las_m7_w', x1: 420, y1: 560, x2: 530, y2: 560, zone: 'west' },
            { id: 'las_m7_e', x1: 1870, y1: 560, x2: 1980, y2: 560, zone: 'east' }
        ],
        coverZones: [
            { x: 640, y: 1180, r: 52, style: 'darkbush' }, { x: 1760, y: 1180, r: 52, style: 'darkbush' },
            { x: 680, y: 840, r: 50, style: 'darkbush' }, { x: 1720, y: 840, r: 50, style: 'darkbush' },
            { x: 960, y: 660, r: 48, style: 'darkbush' }, { x: 1440, y: 660, r: 48, style: 'darkbush' }
        ],
        trees: [{ x: 110, y: 120, r: 58 }, { x: 2290, y: 120, r: 58 }],
        walls: [
            { id: 'm7_sb1', x1: 1010, y1: 960, x2: 1120, y2: 960, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm7_sb2', x1: 1280, y1: 960, x2: 1390, y2: 960, type: 'sandbag', blocksSight: false, blocksMove: true },
            ...boxWalls('m7_outer', 180, 120, 2040, 1020, [
                { side: 'bottom', start: 1080, end: 1320 },
                { side: 'bottom', start: 420, end: 540 },
                { side: 'bottom', start: 1860, end: 1980 }
            ], 'fence'),
            // West Vault (Hostage)
            ...boxWalls('m7_w', 260, 210, 440, 350, [
                { side: 'bottom', start: 420, end: 530 },
                { side: 'left', start: 330, end: 430, weakId: 'weak_m7_w' }
            ], 'wall'),
            // East Vault (Intel)
            ...boxWalls('m7_e', 1700, 210, 440, 350, [
                { side: 'bottom', start: 1870, end: 1980 },
                { side: 'right', start: 330, end: 430, weakId: 'weak_m7_e' }
            ], 'wall'),
            // Central Command & Missile Core
            ...boxWalls('m7_c', 880, 170, 640, 320, [
                { side: 'bottom', start: 1140, end: 1260 },
                { side: 'left', start: 280, end: 380, weakId: 'weak_m7_cl' },
                { side: 'right', start: 280, end: 380, weakId: 'weak_m7_cr' }
            ], 'wall')
        ],
        hostages: [{ id: 'h7_1', x: 380, y: 310, label: 'CON TIN VIP' }],
        c4Targets: [{ id: 'c4_m7_core', x: 1040, y: 280, r: 34, label: 'LÕI TÊN LỬA' }],
        intels: [{ id: 'intel_m7', x: 1960, y: 310, r: 28, label: 'HỒ SƠ MẬT' }],
        breakers: [
            { id: 'brk_m7_w', x: 780, y: 610, zone: 'west', label: 'TRẠM ĐIỆN TÂY' },
            { id: 'brk_m7_e', x: 1620, y: 610, zone: 'east', label: 'TRẠM ĐIỆN ĐÔNG' }
        ],
        cameras: [
            { id: 'cam_m7_1', x: 700, y: 560, baseAngle: 0.75, sweepArc: 1.35, sweepSpeed: 0.85, range: 265, fov: 0.65, zone: 'west' },
            { id: 'cam_m7_2', x: 1700, y: 560, baseAngle: 2.38, sweepArc: 1.35, sweepSpeed: 0.85, range: 265, fov: 0.65, zone: 'east' },
            { id: 'cam_m7_3', x: 1200, y: 492, baseAngle: Math.PI / 2, sweepArc: 1.45, sweepSpeed: 0.8, range: 260, fov: 0.65, zone: 'west' }
        ],
        reinforcementSpawns: [{ x: 1200, y: 55 }, { x: 2340, y: 620 }, { x: 60, y: 620 }],
        enemies: [
            { role: 'heavy', x: 960, y: 1040, hp: 260, visionRange: 220, fov: 1.1, patrol: [{ x: 860, y: 1050 }, { x: 1080, y: 1050 }], lookAngle: Math.PI / 2 },
            { role: 'heavy', x: 1440, y: 1040, hp: 260, visionRange: 220, fov: 1.1, patrol: [{ x: 1320, y: 1050 }, { x: 1540, y: 1050 }], lookAngle: Math.PI / 2 },
            { role: 'sniper', x: 840, y: 720, hp: 105, visionRange: 385, fov: 0.46, patrol: [{ x: 840, y: 720 }], lookAngle: Math.PI / 2 + 0.15 },
            { role: 'sniper', x: 1560, y: 720, hp: 105, visionRange: 385, fov: 0.46, patrol: [{ x: 1560, y: 720 }], lookAngle: Math.PI / 2 - 0.15 },
            { role: 'officer', x: 620, y: 780, hp: 140, visionRange: 225, fov: 1.1, patrol: [{ x: 520, y: 780 }, { x: 740, y: 780 }], lookAngle: Math.PI / 2 },
            { role: 'officer', x: 1780, y: 780, hp: 140, visionRange: 225, fov: 1.1, patrol: [{ x: 1660, y: 780 }, { x: 1880, y: 780 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 560, y: 380, hp: 125, visionRange: 200, fov: 1.05, patrol: [{ x: 540, y: 290 }, { x: 540, y: 480 }], lookAngle: Math.PI },
            { role: 'rifle', x: 1840, y: 380, hp: 125, visionRange: 200, fov: 1.05, patrol: [{ x: 1860, y: 290 }, { x: 1860, y: 480 }], lookAngle: 0 },
            { role: 'heavy', x: 1040, y: 390, hp: 265, visionRange: 215, fov: 1.15, patrol: [{ x: 960, y: 390 }, { x: 1140, y: 390 }], lookAngle: Math.PI / 2 },
            { id: 'boss_7', role: 'boss', isBoss: true, name: 'ĐẠI TƯỚNG BÓNG ĐÊM', x: 1360, y: 290, hp: 360, visionRange: 255, fov: 1.25, patrol: [{ x: 1280, y: 250 }, { x: 1440, y: 340 }], lookAngle: Math.PI / 2 }
        ]
    },

    // OP-08: THUNG LŨNG SUỐI ĐỎ — RỪNG THÔNG, SUỐI NƯỚC, NÚI ĐÁ & NHÀ SÀN (2200 x 1400)
    {
        id: 8, code: 'OP-08', baseReward: 680, fogOfWar: false,
        worldW: 2200, worldH: 1400,
        name: 'THUNG LŨNG SUỐI ĐỎ',
        inspiration: '🌲 Rừng thông • 🌊 Suối chảy (Bơi/Cầu/Khúc cạn) • ⛰️ Núi đá & Hang ngầm • 🏠 3 Nhà rải rác',
        terrain: 'highland', terrainLabel: 'Thung lũng rừng núi & Suối nước (2200×1400)',
        weather: 'none', difficulty: '★★★☆☆', diffColor: 'text-emerald-400',
        briefing: 'Thung lũng rừng núi thoáng rộng với dòng suối trong vắt chia đôi chiến trường. Bạn có thể bơi ngược dòng suối, leo 2 Đỉnh Núi Bắn tỉa, luồn Hang Núi ngầm hoặc tập kích lần lượt 3 ngôi nhà gỗ giữa rừng để cứu Con tin, phá Kho đạn và hạ Chỉ huy địch!',
        extraction: { x: 240, y: 1210, r: 78, label: 'XE BỌC THÉP', type: 'apc' },
        requireSquadExtract: false,
        riverPoints: [
            { x: 1180, y: -30, w: 74 }, { x: 1120, y: 190, w: 72 }, { x: 960, y: 390, w: 70 },
            { x: 890, y: 610, w: 74 }, { x: 1030, y: 810, w: 76 }, { x: 1290, y: 950, w: 76 },
            { x: 1620, y: 1050, w: 78 }, { x: 1960, y: 1120, w: 80 }, { x: 2240, y: 1150, w: 82 }
        ],
        shallowFord: { x: 965, y: 390, r: 64 },
        bridges: [
            { cx: 1030, cy: 810, angle: -0.78, length: 165, width: 62 }
        ],
        floors: [
            { x: 310, y: 210, w: 290, h: 220, color: '#5b4e3e' },
            { x: 1320, y: 140, w: 320, h: 240, color: '#524b42' },
            { x: 1650, y: 510, w: 340, h: 260, color: '#4e524a' }
        ],
        mountains: [
            { x: 190, y: 610, r: 85 }, { x: 310, y: 680, r: 68 },
            { x: 740, y: 180, r: 78 }, { x: 840, y: 120, r: 62 },
            { x: 1440, y: 660, r: 76 }, { x: 1990, y: 240, r: 92 },
            { x: 2080, y: 360, r: 72 }, { x: 1480, y: 1220, r: 82 }
        ],
        squadSpawns: [{ x: 185, y: 1190 }, { x: 245, y: 1165 }, { x: 285, y: 1215 }, { x: 220, y: 1250 }],
        vantagePoints: [
            { x: 520, y: 740, r: 40, label: 'ĐỈNH NÚI TÂY' },
            { x: 1420, y: 495, r: 38, label: 'MỎM ĐÁ TRUNG TÂM' }
        ],
        tunnels: [
            { id: 'tun_m8_1', ax: 1365, ay: 1165, bx: 1790, by: 870, label: 'HANG NÚI NGẦM' }
        ],
        barrels: [
            { id: 'brl_m8_1', x: 1110, y: 735 }, { id: 'brl_m8_2', x: 640, y: 350 },
            { id: 'brl_m8_3', x: 1580, y: 330 }, { id: 'brl_m8_4', x: 1600, y: 680 }
        ],
        lasers: [],
        coverZones: [
            { x: 660, y: 910, r: 56, style: 'bush' },
            { x: 820, y: 770, r: 52, style: 'bush' }, { x: 560, y: 540, r: 58, style: 'bush' },
            { x: 240, y: 460, r: 54, style: 'bush' }, { x: 740, y: 440, r: 54, style: 'bush' },
            { x: 1190, y: 420, r: 56, style: 'bush' }, { x: 1240, y: 630, r: 54, style: 'bush' },
            { x: 1740, y: 380, r: 56, style: 'bush' }, { x: 1960, y: 840, r: 58, style: 'bush' },
            { x: 1080, y: 1120, r: 58, style: 'bush' }, { x: 780, y: 1180, r: 60, style: 'bush' }
        ],
        trees: [
            { x: 90, y: 110, r: 56 }, { x: 160, y: 270, r: 50 }, { x: 95, y: 920, r: 58 },
            { x: 620, y: 105, r: 52 }, { x: 1780, y: 95, r: 58 }, { x: 2110, y: 760, r: 56 },
            { x: 2090, y: 1290, r: 60 }, { x: 560, y: 1290, r: 54 }
        ],
        walls: [
            { id: 'm8_sb1', x1: 1080, y1: 710, x2: 1170, y2: 755, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm8_sb2', x1: 1570, y1: 790, x2: 1665, y2: 790, type: 'sandbag', blocksSight: false, blocksMove: true },
            // West Cabin (Hostage)
            ...boxWalls('m8_w', 310, 210, 290, 220, [
                { side: 'bottom', start: 420, end: 500 },
                { side: 'right', start: 290, end: 365 },
                { side: 'left', start: 280, end: 360, weakId: 'weak_m8_w' }
            ], 'wall'),
            // North Outpost (Ammo Depot)
            ...boxWalls('m8_n', 1320, 140, 320, 240, [
                { side: 'bottom', start: 1440, end: 1525 },
                { side: 'left', start: 225, end: 305, weakId: 'weak_m8_n' }
            ], 'wall'),
            // East Lodge (Commander)
            ...boxWalls('m8_e', 1650, 510, 340, 260, [
                { side: 'left', start: 605, end: 685 },
                { side: 'bottom', start: 1785, end: 1875 },
                { side: 'top', start: 1775, end: 1865, weakId: 'weak_m8_e' }
            ], 'wall')
        ],
        hostages: [{ id: 'h8_1', x: 405, y: 285, label: 'CON TIN RỪNG SÂU' }],
        c4Targets: [{ id: 'c4_m8_ammo', x: 1480, y: 235, r: 30, label: 'KHO ĐẠN SƯỜN NÚI' }],
        intels: [],
        breakers: [{ id: 'brk_m8', x: 1265, y: 315, zone: 'valley', label: 'MÁY PHÁT SUỐI ĐỎ' }],
        cameras: [
            { id: 'cam_m8_1', x: 1652, y: 768, baseAngle: 2.35, sweepArc: 1.3, sweepSpeed: 0.78, range: 235, fov: 0.65, zone: 'valley' },
            { id: 'cam_m8_2', x: 1322, y: 378, baseAngle: 2.2, sweepArc: 1.25, sweepSpeed: 0.75, range: 230, fov: 0.65, zone: 'valley' }
        ],
        reinforcementSpawns: [{ x: 2140, y: 640 }, { x: 1480, y: 45 }],
        enemies: [
            { role: 'rifle', x: 495, y: 500, hp: 110, visionRange: 215, fov: 1.05, patrol: [{ x: 380, y: 485 }, { x: 635, y: 485 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 515, y: 315, hp: 115, visionRange: 195, fov: 1.05, patrol: [{ x: 490, y: 265 }, { x: 490, y: 375 }], lookAngle: Math.PI },
            { role: 'heavy', x: 1115, y: 695, hp: 235, visionRange: 215, fov: 1.1, patrol: [{ x: 1065, y: 665 }, { x: 1185, y: 725 }], lookAngle: 2.4 },
            { role: 'sniper', x: 1215, y: 530, hp: 95, visionRange: 350, fov: 0.46, patrol: [{ x: 1215, y: 530 }], lookAngle: 2.5 },
            { role: 'rifle', x: 845, y: 385, hp: 110, visionRange: 210, fov: 1.05, patrol: [{ x: 780, y: 320 }, { x: 865, y: 470 }], lookAngle: Math.PI },
            { role: 'officer', x: 1350, y: 440, hp: 130, visionRange: 215, fov: 1.05, patrol: [{ x: 1265, y: 430 }, { x: 1495, y: 430 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 1560, y: 265, hp: 120, visionRange: 195, fov: 1.05, patrol: [{ x: 1555, y: 205 }, { x: 1555, y: 325 }], lookAngle: Math.PI },
            { role: 'heavy', x: 1620, y: 845, hp: 245, visionRange: 210, fov: 1.1, patrol: [{ x: 1545, y: 845 }, { x: 1745, y: 845 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 1845, y: 430, hp: 115, visionRange: 210, fov: 1.05, patrol: [{ x: 1720, y: 430 }, { x: 1950, y: 430 }], lookAngle: -Math.PI / 2 },
            { id: 'boss_8', role: 'boss', isBoss: true, name: 'CHỈ HUY THUNG LŨNG', x: 1835, y: 625, hp: 295, visionRange: 235, fov: 1.2, patrol: [{ x: 1755, y: 585 }, { x: 1905, y: 685 }], lookAngle: Math.PI }
        ]
    },

    // OP-09: BẢN LÀNG SƯƠNG MÙ — SÔNG LỚN, ĐẢO GIỮA SÔNG, NÚI RỪNG & BẢN LÀNG MƯA (2200 x 1400)
    {
        id: 9, code: 'OP-09', baseReward: 820, fogOfWar: false,
        worldW: 2200, worldH: 1400,
        name: 'BẢN LÀNG SƯƠNG MÙ',
        inspiration: '🌧️ Rừng mưa • 🌊 Sông rộng & Đảo giữa sông • ⛰️ Đỉnh núi • 🏠 Bản làng 3 nhà',
        terrain: 'jungle', terrainLabel: 'Bản làng ven sông & Núi rừng mưa (2200×1400)',
        weather: 'rain', difficulty: '★★★★☆', diffColor: 'text-amber-300',
        briefing: 'Mưa rừng tầm tã phủ xuống bản làng biệt lập bên kia sông lớn. Tận dụng Đảo Điểm Cao giữa sông, 2 cây cầu gỗ, bơi vượt sông hoặc Hang Thác Nước để đột nhập 3 nhà sàn: lấy Hồ sơ Mật, phá Xưởng vũ khí và tiêu diệt Trùm Bản Làng!',
        extraction: { x: 220, y: 1230, r: 78, label: 'XUỒNG CAO TỐC', type: 'boat' },
        requireSquadExtract: true,
        riverPoints: [
            { x: -30, y: 860, w: 84 }, { x: 340, y: 810, w: 82 }, { x: 720, y: 760, w: 84 },
            { x: 1100, y: 780, w: 86 }, { x: 1480, y: 740, w: 84 }, { x: 1860, y: 690, w: 84 },
            { x: 2240, y: 650, w: 86 }
        ],
        shallowFord: { x: 430, y: 798, r: 66 },
        bridges: [
            { cx: 1100, cy: 778, angle: -1.52, length: 168, width: 62 },
            { cx: 1790, cy: 700, angle: -1.45, length: 168, width: 62 }
        ],
        floors: [
            { x: 340, y: 210, w: 300, h: 220, color: '#544a3c' },
            { x: 960, y: 170, w: 310, h: 230, color: '#4c4940' },
            { x: 1580, y: 190, w: 340, h: 250, color: '#464d44' }
        ],
        mountains: [
            { x: 150, y: 420, r: 88 }, { x: 210, y: 540, r: 66 },
            { x: 790, y: 240, r: 74 }, { x: 1420, y: 260, r: 78 },
            { x: 2060, y: 310, r: 92 }, { x: 2090, y: 460, r: 74 },
            { x: 1380, y: 1180, r: 86 }, { x: 1520, y: 1230, r: 68 }
        ],
        squadSpawns: [{ x: 165, y: 1210 }, { x: 225, y: 1185 }, { x: 265, y: 1235 }, { x: 205, y: 1270 }],
        vantagePoints: [
            { x: 890, y: 980, r: 40, label: 'ĐỒI BỜ NAM' },
            { x: 1510, y: 560, r: 38, label: 'MỎM ĐÁ BẢN LÀNG' }
        ],
        tunnels: [
            { id: 'tun_m9_1', ax: 1960, ay: 1120, bx: 1960, by: 520, label: 'HANG THÁC NƯỚC' }
        ],
        barrels: [
            { id: 'brl_m9_1', x: 1100, y: 635 }, { id: 'brl_m9_2', x: 1765, y: 555 },
            { id: 'brl_m9_3', x: 695, y: 380 }, { id: 'brl_m9_4', x: 1325, y: 390 }
        ],
        lasers: [{ id: 'las_m9_1', x1: 1710, y1: 440, x2: 1800, y2: 440, zone: 'village' }],
        coverZones: [
            { x: 650, y: 940, r: 56, style: 'bush' },
            { x: 1240, y: 960, r: 58, style: 'bush' }, { x: 1680, y: 950, r: 58, style: 'bush' },
            { x: 460, y: 580, r: 56, style: 'bush' }, { x: 760, y: 550, r: 56, style: 'bush' },
            { x: 1260, y: 550, r: 54, style: 'bush' }, { x: 1660, y: 520, r: 52, style: 'bush' },
            { x: 680, y: 120, r: 54, style: 'bush' }, { x: 1340, y: 110, r: 54, style: 'bush' }
        ],
        trees: [
            { x: 90, y: 110, r: 58 }, { x: 95, y: 1020, r: 58 }, { x: 840, y: 1280, r: 60 },
            { x: 1820, y: 1280, r: 58 }, { x: 2120, y: 95, r: 58 }, { x: 2120, y: 980, r: 56 }
        ],
        walls: [
            { id: 'm9_sb1', x1: 1030, y1: 625, x2: 1170, y2: 625, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm9_sb2', x1: 1715, y1: 545, x2: 1855, y2: 545, type: 'sandbag', blocksSight: false, blocksMove: true },
            // House 1: Intel House (West)
            ...boxWalls('m9_h1', 340, 210, 300, 220, [
                { side: 'bottom', start: 455, end: 535 },
                { side: 'right', start: 290, end: 365 },
                { side: 'top', start: 445, end: 535, weakId: 'weak_m9_h1' }
            ], 'wall'),
            // House 2: Weapons Workshop (Center)
            ...boxWalls('m9_h2', 960, 170, 310, 230, [
                { side: 'bottom', start: 1075, end: 1165 },
                { side: 'left', start: 245, end: 325, weakId: 'weak_m9_h2' }
            ], 'wall'),
            // House 3: Warlord Villa (East)
            ...boxWalls('m9_h3', 1580, 190, 340, 250, [
                { side: 'bottom', start: 1710, end: 1800 },
                { side: 'left', start: 275, end: 355 },
                { side: 'right', start: 270, end: 355, weakId: 'weak_m9_h3' }
            ], 'wall')
        ],
        hostages: [],
        c4Targets: [{ id: 'c4_m9_lab', x: 1115, y: 260, r: 32, label: 'XƯỞNG VŨ KHÍ BẢN LÀNG' }],
        intels: [{ id: 'intel_m9', x: 455, y: 290, r: 26, label: 'HỒ SƠ ĐƯỜNG DÂY' }],
        breakers: [{ id: 'brk_m9', x: 1475, y: 430, zone: 'village', label: 'TRẠM ĐIỆN BẢN LÀNG' }],
        cameras: [
            { id: 'cam_m9_1', x: 1584, y: 438, baseAngle: 2.3, sweepArc: 1.35, sweepSpeed: 0.8, range: 245, fov: 0.65, zone: 'village' },
            { id: 'cam_m9_2', x: 964, y: 398, baseAngle: 2.2, sweepArc: 1.3, sweepSpeed: 0.78, range: 235, fov: 0.65, zone: 'village' }
        ],
        reinforcementSpawns: [{ x: 1100, y: 45 }, { x: 2140, y: 120 }],
        enemies: [
            { role: 'rifle', x: 430, y: 635, hp: 115, visionRange: 215, fov: 1.05, patrol: [{ x: 340, y: 635 }, { x: 560, y: 635 }], lookAngle: Math.PI / 2 },
            { role: 'heavy', x: 1100, y: 585, hp: 245, visionRange: 215, fov: 1.1, patrol: [{ x: 1030, y: 585 }, { x: 1170, y: 585 }], lookAngle: Math.PI / 2 },
            { role: 'sniper', x: 930, y: 490, hp: 95, visionRange: 360, fov: 0.46, patrol: [{ x: 930, y: 490 }], lookAngle: Math.PI / 2 + 0.15 },
            { role: 'officer', x: 1790, y: 510, hp: 130, visionRange: 220, fov: 1.05, patrol: [{ x: 1700, y: 510 }, { x: 1875, y: 510 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 565, y: 320, hp: 120, visionRange: 195, fov: 1.05, patrol: [{ x: 545, y: 265 }, { x: 545, y: 375 }], lookAngle: Math.PI },
            { role: 'rifle', x: 760, y: 465, hp: 115, visionRange: 210, fov: 1.05, patrol: [{ x: 640, y: 465 }, { x: 890, y: 465 }], lookAngle: Math.PI / 2 },
            { role: 'heavy', x: 1185, y: 315, hp: 245, visionRange: 200, fov: 1.1, patrol: [{ x: 1040, y: 335 }, { x: 1215, y: 335 }], lookAngle: Math.PI / 2 },
            { role: 'sniper', x: 1410, y: 465, hp: 100, visionRange: 355, fov: 0.48, patrol: [{ x: 1410, y: 465 }], lookAngle: Math.PI / 2 },
            { role: 'officer', x: 1650, y: 335, hp: 135, visionRange: 205, fov: 1.1, patrol: [{ x: 1640, y: 265 }, { x: 1640, y: 385 }], lookAngle: 0 },
            { id: 'boss_9', role: 'boss', isBoss: true, name: 'TRÙM BẢN LÀNG', x: 1815, y: 285, hp: 315, visionRange: 240, fov: 1.2, patrol: [{ x: 1745, y: 245 }, { x: 1865, y: 355 }], lookAngle: Math.PI }
        ]
    },

    // OP-10: ĐỈNH CAO HOÀNG HÔN — RỪNG NÚI BIÊN GIỚI, SUỐI LỚN & MÙ THÔNG TIN (2400 x 1500, FOG)
    {
        id: 10, code: 'OP-10', baseReward: 1100, fogOfWar: true,
        worldW: 2400, worldH: 1500,
        name: 'ĐỈNH CAO HOÀNG HÔN',
        inspiration: '🌫️ MÙ THÔNG TIN • 🌲 Rừng núi biên giới • 🌊 Sông 2 cầu • ⛰️ 3 Đỉnh Bắn tỉa • 🏠 4 Đồn bốt',
        terrain: 'highland', terrainLabel: 'Cao nguyên rừng núi biên giới (2400×1500)',
        weather: 'none', difficulty: '★★★★★ (MÙ TIN)', diffColor: 'text-cyan-300',
        briefing: 'Chiến dịch cao nguyên rộng lớn không có tình báo trước! Phóng UAV quét thung lũng, bơi vượt sông hoặc qua 2 cây cầu gỗ, chiếm 3 Đỉnh Núi Bắn tỉa để giải cứu Con tin VIP, phá 2 Trạm Radar biên giới và hạ Đại Tá địch!',
        extraction: { x: 1200, y: 1370, r: 82, label: 'TRỰC THĂNG CỨU HỘ', type: 'heli' },
        requireSquadExtract: true,
        riverPoints: [
            { x: -30, y: 900, w: 82 }, { x: 420, y: 840, w: 80 }, { x: 880, y: 880, w: 82 },
            { x: 1320, y: 820, w: 84 }, { x: 1820, y: 860, w: 82 }, { x: 2440, y: 790, w: 86 }
        ],
        shallowFord: { x: 1320, y: 822, r: 68 },
        bridges: [
            { cx: 640, cy: 858, angle: -1.55, length: 168, width: 62 },
            { cx: 1920, cy: 848, angle: -1.62, length: 168, width: 62 }
        ],
        floors: [
            { x: 260, y: 240, w: 320, h: 240, color: '#544a3c' },
            { x: 960, y: 180, w: 480, h: 270, color: '#4c5048' },
            { x: 1820, y: 240, w: 320, h: 240, color: '#524b42' }
        ],
        mountains: [
            { x: 140, y: 610, r: 92 }, { x: 2260, y: 580, r: 94 },
            { x: 760, y: 340, r: 82 }, { x: 1640, y: 340, r: 82 },
            { x: 940, y: 1120, r: 76 }, { x: 1480, y: 1120, r: 76 },
            { x: 1200, y: 600, r: 72 }
        ],
        squadSpawns: [{ x: 1110, y: 1360 }, { x: 1165, y: 1325 }, { x: 1235, y: 1325 }, { x: 1290, y: 1360 }],
        vantagePoints: [
            { x: 460, y: 1090, r: 40, label: 'ĐỈNH TÂY NAM' },
            { x: 1940, y: 1090, r: 40, label: 'ĐỈNH ĐÔNG NAM' },
            { x: 1200, y: 695, r: 38, label: 'MỎM ĐÁ TRUNG TÂM' }
        ],
        tunnels: [
            { id: 'tun_m10_1', ax: 280, ay: 1190, bx: 310, by: 620, label: 'HANG ĐÁ TÂY' },
            { id: 'tun_m10_2', ax: 2120, ay: 1190, bx: 2090, by: 620, label: 'HANG ĐÁ ĐÔNG' }
        ],
        barrels: [
            { id: 'brl_m10_1', x: 640, y: 710 }, { id: 'brl_m10_2', x: 1920, y: 700 },
            { id: 'brl_m10_3', x: 1060, y: 530 }, { id: 'brl_m10_4', x: 1340, y: 530 }
        ],
        lasers: [{ id: 'las_m10_1', x1: 1150, y1: 450, x2: 1250, y2: 450, zone: 'hq' }],
        coverZones: [
            { x: 640, y: 1060, r: 58, style: 'bush' }, { x: 1740, y: 1060, r: 58, style: 'bush' },
            { x: 480, y: 640, r: 56, style: 'bush' }, { x: 860, y: 640, r: 56, style: 'bush' },
            { x: 1540, y: 640, r: 56, style: 'bush' }, { x: 1920, y: 600, r: 56, style: 'bush' },
            { x: 740, y: 150, r: 54, style: 'bush' }, { x: 1660, y: 150, r: 54, style: 'bush' }
        ],
        trees: [
            { x: 95, y: 120, r: 60 }, { x: 2305, y: 120, r: 60 },
            { x: 110, y: 1340, r: 62 }, { x: 2290, y: 1340, r: 62 }
        ],
        walls: [
            { id: 'm10_sb1', x1: 570, y1: 695, x2: 710, y2: 695, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm10_sb2', x1: 1850, y1: 685, x2: 1990, y2: 685, type: 'sandbag', blocksSight: false, blocksMove: true },
            // West Radar Cabin
            ...boxWalls('m10_w', 260, 240, 320, 240, [
                { side: 'bottom', start: 380, end: 465 },
                { side: 'left', start: 320, end: 400, weakId: 'weak_m10_w' }
            ], 'wall'),
            // East Radar Cabin
            ...boxWalls('m10_e', 1820, 240, 320, 240, [
                { side: 'bottom', start: 1935, end: 2020 },
                { side: 'right', start: 320, end: 400, weakId: 'weak_m10_e' }
            ], 'wall'),
            // Central Mountain Lodge (Hostage + Boss)
            ...boxWalls('m10_c', 960, 180, 480, 270, [
                { side: 'bottom', start: 1150, end: 1250 },
                { side: 'left', start: 270, end: 360, weakId: 'weak_m10_cl' },
                { side: 'right', start: 270, end: 360, weakId: 'weak_m10_cr' }
            ], 'wall')
        ],
        hostages: [{ id: 'h10_1', x: 1055, y: 265, label: 'CON TIN BIÊN GIỚI' }],
        c4Targets: [
            { id: 'c4_m10_w', x: 420, y: 330, r: 32, label: 'TRẠM RADAR TÂY' },
            { id: 'c4_m10_e', x: 1980, y: 330, r: 32, label: 'TRẠM RADAR ĐÔNG' }
        ],
        intels: [],
        breakers: [{ id: 'brk_m10', x: 1200, y: 515, zone: 'hq', label: 'TRẠM ĐIỆN TRUNG TÂM' }],
        cameras: [
            { id: 'cam_m10_1', x: 964, y: 448, baseAngle: 2.35, sweepArc: 1.35, sweepSpeed: 0.85, range: 260, fov: 0.65, zone: 'hq' },
            { id: 'cam_m10_2', x: 1436, y: 448, baseAngle: 0.8, sweepArc: 1.35, sweepSpeed: 0.85, range: 260, fov: 0.65, zone: 'hq' }
        ],
        reinforcementSpawns: [{ x: 1200, y: 45 }, { x: 2340, y: 360 }, { x: 60, y: 360 }],
        enemies: [
            { role: 'heavy', x: 640, y: 650, hp: 255, visionRange: 220, fov: 1.1, patrol: [{ x: 560, y: 650 }, { x: 720, y: 650 }], lookAngle: Math.PI / 2 },
            { role: 'heavy', x: 1920, y: 640, hp: 255, visionRange: 220, fov: 1.1, patrol: [{ x: 1840, y: 640 }, { x: 2000, y: 640 }], lookAngle: Math.PI / 2 },
            { role: 'sniper', x: 960, y: 570, hp: 105, visionRange: 380, fov: 0.46, patrol: [{ x: 960, y: 570 }], lookAngle: Math.PI / 2 + 0.2 },
            { role: 'sniper', x: 1440, y: 570, hp: 105, visionRange: 380, fov: 0.46, patrol: [{ x: 1440, y: 570 }], lookAngle: Math.PI / 2 - 0.2 },
            { role: 'officer', x: 430, y: 540, hp: 135, visionRange: 220, fov: 1.1, patrol: [{ x: 320, y: 540 }, { x: 540, y: 540 }], lookAngle: Math.PI / 2 },
            { role: 'officer', x: 1970, y: 540, hp: 135, visionRange: 220, fov: 1.1, patrol: [{ x: 1860, y: 540 }, { x: 2080, y: 540 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 510, y: 360, hp: 125, visionRange: 200, fov: 1.05, patrol: [{ x: 495, y: 300 }, { x: 495, y: 420 }], lookAngle: Math.PI },
            { role: 'rifle', x: 1890, y: 360, hp: 125, visionRange: 200, fov: 1.05, patrol: [{ x: 1905, y: 300 }, { x: 1905, y: 420 }], lookAngle: 0 },
            { role: 'heavy', x: 1200, y: 375, hp: 265, visionRange: 215, fov: 1.15, patrol: [{ x: 1090, y: 375 }, { x: 1310, y: 375 }], lookAngle: Math.PI / 2 },
            { id: 'boss_10', role: 'boss', isBoss: true, name: 'ĐẠI TÁ BIÊN GIỚI', x: 1320, y: 265, hp: 350, visionRange: 250, fov: 1.25, patrol: [{ x: 1230, y: 235 }, { x: 1380, y: 315 }], lookAngle: Math.PI }
        ]
    },

    // OP-11: BÌNH MINH BÁN ĐẢO — LIÊN QUÂN MỸ-HÀN VÔ HIỆU HÓA HẠT NHÂN (2400 x 1500)
    {
        id: 11, code: 'OP-11', samDoctrine: 'ru_soviet', baseReward: 980, fogOfWar: false,
        worldW: 2400, worldH: 1500,
        name: 'BÌNH MINH BÁN ĐẢO',
        inspiration: '🤝 Liên quân Mỹ–Hàn • ☢️ Hủy cơ sở hạt nhân trong núi • 🌊 Sông biên giới • ⛰️ Hầm địa đạo',
        terrain: 'highland', terrainLabel: 'Thung lũng núi đá & Cơ sở hạt nhân (2400×1500)',
        weather: 'none', difficulty: '★★★★★', diffColor: 'text-orange-400',
        briefing: 'Chiến dịch phối hợp Liên quân Mỹ–Hàn thâm nhập sâu qua sông biên giới. Tận dụng rừng thông, địa đạo xuyên núi, điểm cao bắn tỉa hoặc gọi Pháo/CAS để ngắt Lưới điện hạt nhân, phá hủy 2 Bệ tên lửa/Kho đầu đạn, tiêu diệt Tư lệnh Hạt nhân và rút toàn đội!',
        extraction: { x: 220, y: 1320, r: 80, label: 'TRỰC THĂNG LIÊN QUÂN', type: 'heli' },
        requireSquadExtract: true,
        riverPoints: [
            { x: 1020, y: -30, w: 80 }, { x: 920, y: 240, w: 78 }, { x: 840, y: 540, w: 78 },
            { x: 980, y: 820, w: 82 }, { x: 1280, y: 1020, w: 82 }, { x: 1720, y: 1140, w: 84 },
            { x: 2440, y: 1210, w: 86 }
        ],
        shallowFord: { x: 845, y: 540, r: 66 },
        bridges: [{ cx: 980, cy: 820, angle: -0.92, length: 170, width: 64 }],
        floors: [
            { x: 1240, y: 160, w: 360, h: 250, color: '#4c524d' },
            { x: 1840, y: 180, w: 380, h: 270, color: '#484d49' },
            { x: 1560, y: 610, w: 420, h: 280, color: '#444945' }
        ],
        mountains: [
            { x: 460, y: 310, r: 96 }, { x: 580, y: 220, r: 78 },
            { x: 1680, y: 260, r: 86 }, { x: 1260, y: 690, r: 82 },
            { x: 2180, y: 680, r: 94 }, { x: 1460, y: 1280, r: 88 }
        ],
        squadSpawns: [{ x: 165, y: 1300 }, { x: 225, y: 1275 }, { x: 265, y: 1325 }, { x: 205, y: 1365 }],
        vantagePoints: [
            { x: 640, y: 860, r: 40, label: 'ĐỈNH ĐỒI NAM' },
            { x: 1120, y: 460, r: 38, label: 'VÁCH ĐÁ TRUNG TÂM' },
            { x: 2190, y: 940, r: 38, label: 'ĐÀI QUAN SÁT ĐÔNG' }
        ],
        tunnels: [
            { id: 'tun_m11_1', ax: 1320, ay: 1240, bx: 1760, by: 960, label: 'ĐỊA ĐẠO XUYÊN NÚI' },
            { id: 'tun_m11_2', ax: 620, ay: 480, bx: 1120, by: 270, label: 'HẦM KỸ THUẬT BẮC' }
        ],
        barrels: [
            { id: 'brl_m11_1', x: 1080, y: 740 }, { id: 'brl_m11_2', x: 1540, y: 470 },
            { id: 'brl_m11_3', x: 1990, y: 540 }, { id: 'brl_m11_4', x: 1510, y: 790 }
        ],
        lasers: [
            { id: 'las_m11_1', x1: 1710, y1: 610, x2: 1820, y2: 610, zone: 'nuke' },
            { id: 'las_m11_2', x1: 1980, y1: 450, x2: 2080, y2: 450, zone: 'nuke' }
        ],
        coverZones: [
            { x: 740, y: 1020, r: 56, style: 'bush' },
            { x: 480, y: 680, r: 58, style: 'bush' }, { x: 1140, y: 610, r: 54, style: 'bush' },
            { x: 1440, y: 520, r: 52, style: 'bush' }, { x: 2060, y: 820, r: 56, style: 'bush' },
            { x: 1040, y: 1210, r: 58, style: 'bush' }, { x: 1720, y: 120, r: 54, style: 'bush' }
        ],
        trees: [
            { x: 95, y: 120, r: 62 }, { x: 110, y: 620, r: 60 }, { x: 2300, y: 110, r: 60 },
            { x: 2310, y: 1360, r: 64 }, { x: 720, y: 1380, r: 58 }
        ],
        walls: [
            { id: 'm11_sb1', x1: 1020, y1: 710, x2: 1130, y2: 765, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm11_sb2', x1: 1620, y1: 935, x2: 1760, y2: 935, type: 'sandbag', blocksSight: false, blocksMove: true },
            // North Silo
            ...boxWalls('m11_n', 1240, 160, 360, 250, [
                { side: 'bottom', start: 1370, end: 1470 },
                { side: 'left', start: 245, end: 335, weakId: 'weak_m11_n' }
            ], 'wall'),
            // East Warhead Bunker
            ...boxWalls('m11_e', 1840, 180, 380, 270, [
                { side: 'bottom', start: 1980, end: 2080 },
                { side: 'right', start: 270, end: 365, weakId: 'weak_m11_e' }
            ], 'wall'),
            // Command Lodge (Boss)
            ...boxWalls('m11_c', 1560, 610, 420, 280, [
                { side: 'top', start: 1710, end: 1820 },
                { side: 'bottom', start: 1720, end: 1820 },
                { side: 'left', start: 700, end: 790, weakId: 'weak_m11_c' }
            ], 'wall')
        ],
        hostages: [],
        c4Targets: [
            { id: 'c4_m11_silo1', x: 1420, y: 260, r: 34, label: 'BỆ HẠT NHÂN BẮC' },
            { id: 'c4_m11_silo2', x: 2030, y: 290, r: 34, label: 'KHO ĐẦU ĐẠN ĐÔNG' }
        ],
        intels: [],
        breakers: [{ id: 'brk_m11', x: 1445, y: 690, required: true, zone: 'nuke', label: 'LƯỚI ĐIỆN HẠT NHÂN' }],
        cameras: [
            { id: 'cam_m11_1', x: 1244, y: 408, baseAngle: 2.3, sweepArc: 1.35, sweepSpeed: 0.85, range: 255, fov: 0.65, zone: 'nuke' },
            { id: 'cam_m11_2', x: 1844, y: 448, baseAngle: 2.35, sweepArc: 1.35, sweepSpeed: 0.85, range: 255, fov: 0.65, zone: 'nuke' },
            { id: 'cam_m11_3', x: 1978, y: 888, baseAngle: 0.85, sweepArc: 1.3, sweepSpeed: 0.8, range: 250, fov: 0.65, zone: 'nuke' }
        ],
        reinforcementSpawns: [{ x: 2340, y: 460 }, { x: 1680, y: 50 }],
        enemies: [
            { role: 'heavy', x: 1085, y: 695, hp: 255, visionRange: 220, fov: 1.1, patrol: [{ x: 1020, y: 675 }, { x: 1150, y: 745 }], lookAngle: 2.4 },
            { role: 'sniper', x: 1185, y: 540, hp: 100, visionRange: 375, fov: 0.46, patrol: [{ x: 1185, y: 540 }], lookAngle: 2.45 },
            { role: 'rifle', x: 740, y: 540, hp: 120, visionRange: 215, fov: 1.05, patrol: [{ x: 660, y: 460 }, { x: 780, y: 620 }], lookAngle: Math.PI },
            { role: 'officer', x: 1410, y: 500, hp: 135, visionRange: 220, fov: 1.1, patrol: [{ x: 1310, y: 490 }, { x: 1560, y: 490 }], lookAngle: Math.PI / 2 },
            { role: 'heavy', x: 1420, y: 345, hp: 255, visionRange: 205, fov: 1.1, patrol: [{ x: 1320, y: 345 }, { x: 1520, y: 345 }], lookAngle: Math.PI / 2 },
            { role: 'heavy', x: 2030, y: 380, hp: 255, visionRange: 205, fov: 1.1, patrol: [{ x: 1920, y: 380 }, { x: 2130, y: 380 }], lookAngle: Math.PI / 2 },
            { role: 'sniper', x: 2110, y: 560, hp: 105, visionRange: 380, fov: 0.46, patrol: [{ x: 2110, y: 560 }], lookAngle: 2.2 },
            { role: 'officer', x: 1750, y: 970, hp: 135, visionRange: 220, fov: 1.1, patrol: [{ x: 1620, y: 970 }, { x: 1920, y: 970 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 1650, y: 745, hp: 125, visionRange: 200, fov: 1.05, patrol: [{ x: 1635, y: 675 }, { x: 1635, y: 825 }], lookAngle: 0 },
            { id: 'boss_11', role: 'boss', isBoss: true, name: 'TƯ LỆNH HẠT NHÂN', x: 1860, y: 745, hp: 350, visionRange: 250, fov: 1.25, patrol: [{ x: 1820, y: 685 }, { x: 1910, y: 815 }], lookAngle: Math.PI }
        ]
    },

    // OP-12: MÙA ĐÔNG TAIGA — SEAL THÂM NHẬP SÂU RỪNG TUYẾT CỨU TÙ BINH (2400 x 1500, FOG)
    {
        id: 12, code: 'OP-12', samDoctrine: 'ru_soviet', baseReward: 1150, fogOfWar: true,
        worldW: 2400, worldH: 1500,
        name: 'MÙA ĐÔNG TAIGA',
        inspiration: '🌫️ MÙ THÔNG TIN • ❄️ SEAL cứu 2 Tù binh sâu trong rừng tuyết • 🌊 Sông băng • ⛰️ Núi tuyết',
        terrain: 'snow', terrainLabel: 'Rừng tuyết Taiga & Trại giam sông băng (2400×1500)',
        weather: 'snow', difficulty: '★★★★★ (MÙ TIN)', diffColor: 'text-cyan-300',
        briefing: 'Đội SEAL nhảy dù sâu sau chiến tuyến giữa bão tuyết Taiga (không có tình báo trước). Phóng UAV dò trại giam, bơi vượt sông băng hoặc luồn đường ống sưởi ngầm để giải cứu CẢ 2 TÙ BINH, đánh cắp Hồ sơ Giam giữ và rút về Trực thăng!',
        extraction: { x: 220, y: 750, r: 80, label: 'TRỰC THĂNG SEAL', type: 'heli' },
        requireSquadExtract: false,
        riverPoints: [
            { x: 960, y: -30, w: 80 }, { x: 910, y: 280, w: 78 }, { x: 1020, y: 620, w: 82 },
            { x: 960, y: 980, w: 80 }, { x: 880, y: 1280, w: 82 }, { x: 840, y: 1540, w: 84 }
        ],
        shallowFord: { x: 912, y: 290, r: 66 },
        bridges: [{ cx: 1015, cy: 650, angle: -0.1, length: 170, width: 64 }],
        floors: [
            { x: 1420, y: 180, w: 360, h: 250, color: '#4c5660' },
            { x: 1420, y: 1010, w: 360, h: 250, color: '#4c5660' },
            { x: 1860, y: 540, w: 360, h: 310, color: '#434d57' }
        ],
        mountains: [
            { x: 480, y: 240, r: 94 }, { x: 560, y: 1220, r: 94 },
            { x: 1320, y: 680, r: 84 }, { x: 2140, y: 240, r: 92 },
            { x: 2160, y: 1240, r: 92 }
        ],
        squadSpawns: [{ x: 165, y: 720 }, { x: 225, y: 695 }, { x: 265, y: 755 }, { x: 195, y: 790 }],
        vantagePoints: [
            { x: 740, y: 520, r: 40, label: 'ĐỈNH TUYẾT TÂY' },
            { x: 1580, y: 695, r: 38, label: 'THÁP CANH TRẠI GIAM' }
        ],
        tunnels: [
            { id: 'tun_m12_1', ax: 760, ay: 1180, bx: 1340, by: 1140, label: 'ỐNG SƯỞI NGẦM NAM' }
        ],
        barrels: [
            { id: 'brl_m12_1', x: 1140, y: 650 }, { id: 'brl_m12_2', x: 1620, y: 490 },
            { id: 'brl_m12_3', x: 1620, y: 940 }, { id: 'brl_m12_4', x: 1810, y: 695 }
        ],
        lasers: [
            { id: 'las_m12_1', x1: 1545, y1: 430, x2: 1645, y2: 430, zone: 'camp' },
            { id: 'las_m12_2', x1: 1545, y1: 1010, x2: 1645, y2: 1010, zone: 'camp' }
        ],
        coverZones: [
            { x: 460, y: 540, r: 56, style: 'snowrock' }, { x: 480, y: 960, r: 56, style: 'snowrock' },
            { x: 760, y: 840, r: 54, style: 'snowrock' }, { x: 1180, y: 360, r: 54, style: 'snowrock' },
            { x: 1180, y: 960, r: 54, style: 'snowrock' }, { x: 1720, y: 695, r: 50, style: 'snowrock' },
            { x: 1960, y: 420, r: 52, style: 'snowrock' }, { x: 1960, y: 980, r: 52, style: 'snowrock' }
        ],
        trees: [
            { x: 95, y: 120, r: 62 }, { x: 110, y: 1360, r: 62 }, { x: 2300, y: 695, r: 60 },
            { x: 1220, y: 95, r: 56 }, { x: 1220, y: 1400, r: 56 }
        ],
        walls: [
            { id: 'm12_sb1', x1: 1135, y1: 585, x2: 1135, y2: 720, type: 'sandbag', blocksSight: false, blocksMove: true },
            // North POW Block
            ...boxWalls('m12_n', 1420, 180, 360, 250, [
                { side: 'bottom', start: 1545, end: 1645 },
                { side: 'left', start: 265, end: 350, weakId: 'weak_m12_n' }
            ], 'wall'),
            // South POW Block
            ...boxWalls('m12_s', 1420, 1010, 360, 250, [
                { side: 'top', start: 1545, end: 1645 },
                { side: 'left', start: 1090, end: 1175, weakId: 'weak_m12_s' }
            ], 'wall'),
            // Camp HQ (Intel + Commander)
            ...boxWalls('m12_hq', 1860, 540, 360, 310, [
                { side: 'left', start: 650, end: 745 },
                { side: 'top', start: 1990, end: 2090, weakId: 'weak_m12_hq' }
            ], 'wall')
        ],
        hostages: [
            { id: 'h12_1', x: 1540, y: 265, label: 'TÙ BINH #1' },
            { id: 'h12_2', x: 1540, y: 1165, label: 'TÙ BINH #2' }
        ],
        c4Targets: [],
        intels: [{ id: 'intel_m12', x: 2110, y: 615, r: 28, label: 'HỒ SƠ GIAM GIỮ' }],
        breakers: [{ id: 'brk_m12', x: 1470, y: 695, zone: 'camp', label: 'TRẠM ĐIỆN TRẠI GIAM' }],
        cameras: [
            { id: 'cam_m12_1', x: 1424, y: 428, baseAngle: 2.35, sweepArc: 1.35, sweepSpeed: 0.85, range: 255, fov: 0.65, zone: 'camp' },
            { id: 'cam_m12_2', x: 1424, y: 1012, baseAngle: -2.35, sweepArc: 1.35, sweepSpeed: 0.85, range: 255, fov: 0.65, zone: 'camp' },
            { id: 'cam_m12_3', x: 1864, y: 848, baseAngle: 2.35, sweepArc: 1.3, sweepSpeed: 0.8, range: 250, fov: 0.65, zone: 'camp' }
        ],
        reinforcementSpawns: [{ x: 2340, y: 695 }, { x: 1620, y: 50 }],
        enemies: [
            { role: 'heavy', x: 1180, y: 650, hp: 255, visionRange: 220, fov: 1.1, patrol: [{ x: 1170, y: 560 }, { x: 1170, y: 740 }], lookAngle: Math.PI },
            { role: 'sniper', x: 1290, y: 460, hp: 105, visionRange: 380, fov: 0.46, patrol: [{ x: 1290, y: 460 }], lookAngle: Math.PI },
            { role: 'sniper', x: 1290, y: 920, hp: 105, visionRange: 380, fov: 0.46, patrol: [{ x: 1290, y: 920 }], lookAngle: Math.PI },
            { role: 'officer', x: 1620, y: 540, hp: 135, visionRange: 220, fov: 1.1, patrol: [{ x: 1510, y: 540 }, { x: 1760, y: 540 }], lookAngle: Math.PI },
            { role: 'officer', x: 1620, y: 880, hp: 135, visionRange: 220, fov: 1.1, patrol: [{ x: 1510, y: 880 }, { x: 1760, y: 880 }], lookAngle: Math.PI },
            { role: 'rifle', x: 1680, y: 310, hp: 125, visionRange: 200, fov: 1.05, patrol: [{ x: 1670, y: 245 }, { x: 1670, y: 375 }], lookAngle: Math.PI },
            { role: 'rifle', x: 1680, y: 1130, hp: 125, visionRange: 200, fov: 1.05, patrol: [{ x: 1670, y: 1070 }, { x: 1670, y: 1195 }], lookAngle: Math.PI },
            { role: 'heavy', x: 1960, y: 695, hp: 260, visionRange: 210, fov: 1.15, patrol: [{ x: 1930, y: 620 }, { x: 1930, y: 780 }], lookAngle: Math.PI },
            { id: 'boss_12', role: 'boss', isBoss: true, name: 'ĐẠI TÁ TRẠI GIAM', x: 2080, y: 745, hp: 340, visionRange: 245, fov: 1.25, patrol: [{ x: 2030, y: 690 }, { x: 2130, y: 790 }], lookAngle: Math.PI }
        ]
    },

    // OP-13: GIẢI CỨU PHI CÔNG (EAGLE CSAR) — HẺM NÚI SA MẠC, ỐC ĐẢO & PHÒNG KHÔNG (2400 x 1500)
    {
        id: 13, code: 'OP-13', samDoctrine: 'ru_soviet', baseReward: 1050, fogOfWar: false,
        worldW: 2400, worldH: 1500,
        name: 'EAGLE CSAR: GIẢI CỨU PHI CÔNG',
        inspiration: '🚁 CSAR Trung Đông • 🏜️ Hẻm núi sa mạc & Suối ốc đảo • 📡 Hủy SAM Phòng không • 👨‍✈️ Cứu Phi công',
        terrain: 'desert', terrainLabel: 'Hẻm núi sa mạc & Ốc đảo Trung Đông (2400×1500)',
        weather: 'none', difficulty: '★★★★★', diffColor: 'text-amber-300',
        briefing: 'Một phi công tiêm kích vừa nhảy dù xuống vùng hẻm núi sa mạc và bị giam giữ gần ốc đảo. Phá hủy Trạm Radar Phòng không SAM (bằng C4, Lựu đạn hoặc Pháo/CAS) để mở đường cho trực thăng, hạ Chỉ huy Phòng không và giải cứu Phi công về bãi đáp CSAR!',
        extraction: { x: 220, y: 1290, r: 82, label: 'BÃI ĐÁP CSAR', type: 'heli' },
        requireSquadExtract: false,
        riverPoints: [
            { x: 1160, y: -30, w: 72 }, { x: 1060, y: 260, w: 70 }, { x: 960, y: 560, w: 72 },
            { x: 1120, y: 840, w: 74 }, { x: 1460, y: 1020, w: 74 }, { x: 1940, y: 1110, w: 76 },
            { x: 2440, y: 1160, w: 78 }
        ],
        shallowFord: { x: 965, y: 560, r: 66 },
        bridges: [{ cx: 1120, cy: 840, angle: -0.82, length: 168, width: 62 }],
        floors: [
            { x: 1320, y: 170, w: 380, h: 260, color: '#6b5b47' },
            { x: 1760, y: 560, w: 400, h: 280, color: '#635543' }
        ],
        mountains: [
            { x: 480, y: 360, r: 98 }, { x: 610, y: 250, r: 80 },
            { x: 520, y: 920, r: 84 }, { x: 1460, y: 690, r: 86 },
            { x: 2120, y: 220, r: 96 }, { x: 1580, y: 1260, r: 90 }
        ],
        squadSpawns: [{ x: 165, y: 1270 }, { x: 225, y: 1245 }, { x: 265, y: 1295 }, { x: 205, y: 1335 }],
        vantagePoints: [
            { x: 740, y: 840, r: 40, label: 'VÁCH ĐÁ TÂY' },
            { x: 1280, y: 530, r: 38, label: 'MỎM HẺM NÚI GIỮA' },
            { x: 2240, y: 820, r: 38, label: 'ĐỈNH CÁT ĐÔNG' }
        ],
        tunnels: [
            { id: 'tun_m13_1', ax: 1420, ay: 1220, bx: 1860, by: 940, label: 'HANG CÁT NGẦM' }
        ],
        barrels: [
            { id: 'brl_m13_1', x: 1210, y: 760 }, { id: 'brl_m13_2', x: 1680, y: 380 },
            { id: 'brl_m13_3', x: 1710, y: 710 }, { id: 'brl_m13_4', x: 2060, y: 490 }
        ],
        lasers: [{ id: 'las_m13_1', x1: 1910, y1: 560, x2: 2010, y2: 560, zone: 'sam' }],
        coverZones: [
            { x: 420, y: 1110, r: 54, style: 'crates' }, { x: 780, y: 1060, r: 54, style: 'crates' },
            { x: 820, y: 540, r: 52, style: 'bush' }, { x: 1120, y: 420, r: 54, style: 'bush' },
            { x: 1220, y: 980, r: 54, style: 'crates' }, { x: 1640, y: 880, r: 54, style: 'crates' },
            { x: 1880, y: 380, r: 52, style: 'bush' }, { x: 2180, y: 580, r: 52, style: 'crates' }
        ],
        trees: [
            { x: 105, y: 130, r: 56 }, { x: 110, y: 740, r: 54 }, { x: 2310, y: 1350, r: 58 }
        ],
        walls: [
            { id: 'm13_sb1', x1: 1160, y1: 730, x2: 1270, y2: 785, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm13_sb2', x1: 1680, y1: 470, x2: 1800, y2: 470, type: 'sandbag', blocksSight: false, blocksMove: true },
            // SAM Radar Site (North)
            ...boxWalls('m13_sam', 1320, 170, 380, 260, [
                { side: 'bottom', start: 1460, end: 1560 },
                { side: 'left', start: 255, end: 345, weakId: 'weak_m13_sam' }
            ], 'wall'),
            // Pilot Detention Compound (East)
            ...boxWalls('m13_det', 1760, 560, 400, 280, [
                { side: 'top', start: 1910, end: 2010 },
                { side: 'bottom', start: 1910, end: 2010 },
                { side: 'left', start: 650, end: 740, weakId: 'weak_m13_det' }
            ], 'wall')
        ],
        hostages: [{ id: 'h13_pilot', x: 2040, y: 650, label: 'PHI CÔNG MỸ' }],
        c4Targets: [{ id: 'c4_m13_sam', x: 1510, y: 270, r: 34, label: 'TRẠM PHÒNG KHÔNG SAM' }],
        intels: [],
        breakers: [{ id: 'brk_m13', x: 1630, y: 590, zone: 'sam', label: 'MÁY PHÁT ỐC ĐẢO' }],
        cameras: [
            { id: 'cam_m13_1', x: 1324, y: 428, baseAngle: 2.35, sweepArc: 1.35, sweepSpeed: 0.85, range: 255, fov: 0.65, zone: 'sam' },
            { id: 'cam_m13_2', x: 1764, y: 838, baseAngle: 2.35, sweepArc: 1.35, sweepSpeed: 0.85, range: 255, fov: 0.65, zone: 'sam' }
        ],
        reinforcementSpawns: [{ x: 2340, y: 680 }, { x: 1780, y: 50 }],
        enemies: [
            { role: 'heavy', x: 1220, y: 710, hp: 255, visionRange: 220, fov: 1.1, patrol: [{ x: 1150, y: 680 }, { x: 1290, y: 750 }], lookAngle: 2.4 },
            { role: 'sniper', x: 1320, y: 560, hp: 100, visionRange: 380, fov: 0.46, patrol: [{ x: 1320, y: 560 }], lookAngle: 2.45 },
            { role: 'rifle', x: 860, y: 560, hp: 120, visionRange: 215, fov: 1.05, patrol: [{ x: 790, y: 470 }, { x: 900, y: 650 }], lookAngle: Math.PI },
            { role: 'officer', x: 1520, y: 490, hp: 135, visionRange: 220, fov: 1.1, patrol: [{ x: 1390, y: 490 }, { x: 1660, y: 490 }], lookAngle: Math.PI / 2 },
            { role: 'heavy', x: 1510, y: 360, hp: 255, visionRange: 210, fov: 1.1, patrol: [{ x: 1410, y: 360 }, { x: 1610, y: 360 }], lookAngle: Math.PI / 2 },
            { role: 'sniper', x: 2190, y: 480, hp: 105, visionRange: 380, fov: 0.48, patrol: [{ x: 2190, y: 480 }], lookAngle: 2.3 },
            { role: 'officer', x: 1940, y: 910, hp: 135, visionRange: 220, fov: 1.1, patrol: [{ x: 1810, y: 910 }, { x: 2080, y: 910 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 1860, y: 700, hp: 125, visionRange: 200, fov: 1.05, patrol: [{ x: 1840, y: 625 }, { x: 1840, y: 775 }], lookAngle: 0 },
            { id: 'boss_13', role: 'boss', isBoss: true, name: 'CHỈ HUY PHÒNG KHÔNG', x: 1990, y: 755, hp: 335, visionRange: 245, fov: 1.25, patrol: [{ x: 1920, y: 720 }, { x: 2080, y: 785 }], lookAngle: Math.PI }
        ]
    },

    // OP-14: CHIẾN TUYẾN BIÊN CƯƠNG — QUÂN ĐỘI CHÍNH QUY CƠ GIỚI (SIÊU KHÓ, 2600 x 1600, FOG)
    {
        id: 14, code: 'OP-14', baseReward: 1500, fogOfWar: true,
        alliedApcSpawn: { x: 250, y: 1360 },
        worldW: 2600, worldH: 1600,
        name: 'CHIẾN TUYẾN BIÊN CƯƠNG',
        inspiration: '☠️ SIÊU KHÓ • 🪖 Quân chính quy (Xe Bọc Thép, Chống Tăng, Kính Nhìn Đêm, Tỉa 520m) • 🚙 Có Xe Bọc Thép đồng minh!',
        terrain: 'highland', terrainLabel: 'Phòng tuyến cơ giới ban đêm (2600×1600)',
        weather: 'night', difficulty: '☠️☠️☠️☠️☠️ (CỰC KHÓ)', diffColor: 'text-red-400',
        briefing: 'Trung đoàn cơ giới chính quy trấn giữ biên giới ban đêm với Xe Bọc Thép IFV, lính Chống Tăng AT, Kính Nhìn Đêm NVG và Xạ thủ tầm cực xa 520m! Đội bạn được chi viện 1 XE BỌC THÉP [6] (pháo 30mm + Tên lửa AT). Phối hợp bộ binh diệt lính Chống Tăng trước, dùng Xe Bọc Thép & CAS/Pháo phá 2 Trạm Chỉ Huy/Kho Đạn và hạ Đại Tá Thiết Giáp!',
        extraction: { x: 230, y: 1430, r: 90, label: 'ĐIỂM TẬP KẾT CƠ GIỚI', type: 'heli' },
        requireSquadExtract: true,
        riverPoints: [
            { x: 1120, y: -30, w: 84 }, { x: 1040, y: 310, w: 82 }, { x: 980, y: 660, w: 84 },
            { x: 1160, y: 980, w: 86 }, { x: 1560, y: 1180, w: 86 }, { x: 2080, y: 1290, w: 88 },
            { x: 2640, y: 1340, w: 90 }
        ],
        shallowFord: { x: 982, y: 660, r: 70 },
        bridges: [
            { cx: 1155, cy: 978, angle: -0.85, length: 180, width: 74 },
            { cx: 1055, cy: 280, angle: -0.25, length: 180, width: 74 }
        ],
        floors: [
            { x: 1440, y: 160, w: 420, h: 280, color: '#3b4248' },
            { x: 2040, y: 180, w: 420, h: 280, color: '#3b4248' },
            { x: 1820, y: 680, w: 480, h: 320, color: '#373e44' }
        ],
        mountains: [
            { x: 520, y: 420, r: 102 }, { x: 640, y: 300, r: 82 },
            { x: 1440, y: 720, r: 88 }, { x: 1890, y: 310, r: 84 },
            { x: 2440, y: 640, r: 96 }, { x: 1680, y: 1380, r: 92 }
        ],
        squadSpawns: [{ x: 155, y: 1420 }, { x: 210, y: 1455 }, { x: 265, y: 1455 }, { x: 145, y: 1365 }],
        vantagePoints: [
            { x: 740, y: 990, r: 42, label: 'ĐỈNH ĐỒI TÂY NAM' },
            { x: 1280, y: 520, r: 40, label: 'VÁCH ĐÁ TRUNG TÂM' },
            { x: 2410, y: 1020, r: 40, label: 'THÁP CANH ĐÔNG' }
        ],
        tunnels: [
            { id: 'tun_m14_1', ax: 1520, ay: 1340, bx: 1980, by: 1060, label: 'HẦM BỘ BINH NAM' },
            { id: 'tun_m14_2', ax: 720, ay: 520, bx: 1320, by: 310, label: 'HẦM THÂM NHẬP BẮC' }
        ],
        barrels: [
            { id: 'brl_m14_1', x: 1290, y: 890 }, { id: 'brl_m14_2', x: 1680, y: 540 },
            { id: 'brl_m14_3', x: 2180, y: 560 }, { id: 'brl_m14_4', x: 1750, y: 860 },
            { id: 'brl_m14_5', x: 1210, y: 270 }
        ],
        lasers: [
            { id: 'las_m14_1', x1: 1990, y1: 680, x2: 2110, y2: 680, zone: 'regiment' },
            { id: 'las_m14_2', x1: 2180, y1: 460, x2: 2290, y2: 460, zone: 'regiment' }
        ],
        coverZones: [
            { x: 480, y: 1180, r: 58, style: 'darkbush' }, { x: 840, y: 1160, r: 58, style: 'darkbush' },
            { x: 640, y: 720, r: 58, style: 'darkbush' }, { x: 1240, y: 690, r: 56, style: 'darkbush' },
            { x: 1620, y: 610, r: 54, style: 'darkbush' }, { x: 1160, y: 1320, r: 60, style: 'darkbush' }, { x: 1920, y: 120, r: 54, style: 'darkbush' }
        ],
        trees: [
            { x: 100, y: 120, r: 64 }, { x: 110, y: 740, r: 62 }, { x: 2490, y: 120, r: 64 },
            { x: 2490, y: 1460, r: 66 }, { x: 760, y: 1490, r: 60 }
        ],
        walls: [
            { id: 'm14_sb1', x1: 1220, y1: 860, x2: 1340, y2: 920, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm14_sb2', x1: 1740, y1: 1040, x2: 1920, y2: 1040, type: 'sandbag', blocksSight: false, blocksMove: true },
            ...boxWalls('m14_n', 1440, 160, 420, 280, [
                { side: 'bottom', start: 1590, end: 1710 },
                { side: 'left', start: 255, end: 345, weakId: 'weak_m14_n' }
            ], 'wall'),
            ...boxWalls('m14_e', 2040, 180, 420, 280, [
                { side: 'bottom', start: 2180, end: 2290 },
                { side: 'right', start: 270, end: 365, weakId: 'weak_m14_e' }
            ], 'wall'),
            ...boxWalls('m14_hq', 1820, 680, 480, 320, [
                { side: 'top', start: 1990, end: 2110 },
                { side: 'bottom', start: 1990, end: 2110 },
                { side: 'left', start: 790, end: 885, weakId: 'weak_m14_hq' }
            ], 'wall')
        ],
        hostages: [],
        c4Targets: [
            { id: 'c4_m14_depot', x: 1650, y: 275, r: 36, label: 'KHO ĐẠN THIẾT GIÁP' },
            { id: 'c4_m14_radar', x: 2250, y: 295, r: 36, label: 'TRẠM RADAR SƯ ĐOÀN' }
        ],
        intels: [{ id: 'intel_m14', x: 1930, y: 770, r: 28, label: 'MÃ CHỈ HUY CƠ GIỚI' }],
        breakers: [{ id: 'brk_m14', x: 1660, y: 775, zone: 'regiment', label: 'TRẠM ĐIỆN PHÒNG TUYẾN' }],
        cameras: [
            { id: 'cam_m14_1', x: 1444, y: 438, baseAngle: 2.35, sweepArc: 1.4, sweepSpeed: 0.85, range: 270, fov: 0.68, zone: 'regiment' },
            { id: 'cam_m14_2', x: 2044, y: 458, baseAngle: 2.35, sweepArc: 1.4, sweepSpeed: 0.85, range: 270, fov: 0.68, zone: 'regiment' },
            { id: 'cam_m14_3', x: 2296, y: 996, baseAngle: 0.85, sweepArc: 1.35, sweepSpeed: 0.82, range: 265, fov: 0.68, zone: 'regiment' }
        ],
        reinforcementSpawns: [{ x: 2540, y: 520 }, { x: 1920, y: 55 }],
        enemies: [
            { role: 'apc', nvg: true, x: 1340, y: 840, hp: 520, visionRange: 275, fov: 1.0, patrol: [{ x: 1260, y: 820 }, { x: 1640, y: 960 }], lookAngle: 2.5 },
            { role: 'apc', nvg: true, x: 1860, y: 540, hp: 520, visionRange: 275, fov: 1.0, patrol: [{ x: 1580, y: 520 }, { x: 2180, y: 560 }], lookAngle: Math.PI },
            { role: 'at', nvg: true, x: 1265, y: 925, hp: 140, visionRange: 270, fov: 1.05, patrol: [{ x: 1230, y: 905 }, { x: 1330, y: 955 }], lookAngle: 2.4 },
            { role: 'at', nvg: true, x: 1245, y: 315, hp: 140, visionRange: 270, fov: 1.05, patrol: [{ x: 1210, y: 260 }, { x: 1270, y: 375 }], lookAngle: Math.PI },
            { role: 'at', nvg: true, x: 1820, y: 1080, hp: 140, visionRange: 270, fov: 1.05, patrol: [{ x: 1730, y: 1080 }, { x: 1950, y: 1080 }], lookAngle: Math.PI / 2 },
            { role: 'sniper', nvg: true, x: 1365, y: 585, hp: 110, visionRange: 520, fov: 0.42, patrol: [{ x: 1365, y: 585 }], lookAngle: 2.45 },
            { role: 'sniper', nvg: true, x: 2345, y: 565, hp: 110, visionRange: 520, fov: 0.42, patrol: [{ x: 2345, y: 565 }], lookAngle: 2.35 },
            { role: 'sniper', nvg: true, x: 1420, y: 1085, hp: 110, visionRange: 520, fov: 0.42, patrol: [{ x: 1420, y: 1085 }], lookAngle: 2.65 },
            { role: 'officer', nvg: true, x: 1620, y: 560, hp: 145, visionRange: 245, fov: 1.1, patrol: [{ x: 1520, y: 550 }, { x: 1750, y: 550 }], lookAngle: Math.PI / 2 },
            { role: 'officer', nvg: true, x: 2080, y: 1070, hp: 145, visionRange: 245, fov: 1.1, patrol: [{ x: 1960, y: 1070 }, { x: 2220, y: 1070 }], lookAngle: Math.PI / 2 },
            { role: 'heavy', nvg: true, x: 1650, y: 370, hp: 270, visionRange: 230, fov: 1.15, patrol: [{ x: 1540, y: 370 }, { x: 1760, y: 370 }], lookAngle: Math.PI / 2 },
            { role: 'heavy', nvg: true, x: 2250, y: 390, hp: 270, visionRange: 230, fov: 1.15, patrol: [{ x: 2130, y: 390 }, { x: 2360, y: 390 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', nvg: true, x: 880, y: 660, hp: 135, visionRange: 240, fov: 1.1, patrol: [{ x: 820, y: 560 }, { x: 920, y: 750 }], lookAngle: Math.PI },
            { id: 'boss_14', role: 'boss', isBoss: true, nvg: true, name: 'ĐẠI TÁ THIẾT GIÁP', x: 2140, y: 840, hp: 400, visionRange: 275, fov: 1.25, patrol: [{ x: 2040, y: 775 }, { x: 2220, y: 905 }], lookAngle: Math.PI }
        ]
    },

    // OP-15: ĐỔ BỘ ĐẢO LỬA — ĐỔ BỘ ĐÁNH CHIẾM ĐẢO PHÁO ĐÀI (2400 x 1500)
    {
        id: 15, code: 'OP-15', baseReward: 1350, fogOfWar: false,
        worldW: 2400, worldH: 1500,
        name: 'ĐỔ BỘ ĐẢO LỬA',
        inspiration: '🏝️ Đổ bộ đường biển • 🏊 Bơi bọc hậu vịnh san hô • ⛰️ Núi lửa & Hải đăng • 🫡 Không bỏ lại đồng đội',
        terrain: 'island', terrainLabel: 'Quần đảo pháo đài & Bãi đổ bộ (2400×1500)',
        weather: 'none', difficulty: '★★★★★', diffColor: 'text-orange-400',
        briefing: 'Chiến dịch đổ bộ đánh chiếm đảo pháo đài giữa đại dương! Từ tàu đổ bộ LCAC, bạn có thể đánh trực diện bãi biển Nam, bơi vòng vịnh Tây chui Hang Biển bí mật, hoặc bơi sang mũi Đông chiếm Ngọn Hải Đăng tỉa địch. Phá hủy 2 Bệ Pháo Bờ Biển, thu thập Mật mã Đảo, hạ Tư lệnh Pháo đài và đưa toàn đội (cùng mọi đồng đội hy sinh) về tàu đổ bộ!',
        extraction: { x: 290, y: 1260, r: 88, label: 'TÀU ĐỔ BỘ LCAC', type: 'boat' },
        requireSquadExtract: true,
        islandZone: { cx: 1340, cy: 720, rx: 940, ry: 580, shoalX: 330, shoalY: 1210, shoalR: 155 },
        floors: [
            { x: 660, y: 560, w: 300, h: 220, color: '#595246' },
            { x: 1620, y: 520, w: 320, h: 230, color: '#595246' },
            { x: 1120, y: 240, w: 420, h: 260, color: '#4d4a44' }
        ],
        mountains: [
            { x: 1080, y: 690, r: 94 }, { x: 1220, y: 640, r: 76 },
            { x: 1490, y: 740, r: 82 }, { x: 860, y: 310, r: 78 },
            { x: 1780, y: 320, r: 82 }
        ],
        squadSpawns: [{ x: 245, y: 1240 }, { x: 300, y: 1215 }, { x: 345, y: 1255 }, { x: 285, y: 1295 }],
        vantagePoints: [
            { x: 560, y: 950, r: 40, label: 'MỎM ĐÁ BÃI NAM' },
            { x: 2070, y: 780, r: 40, label: 'NGỌN HẢI ĐĂNG ĐÔNG' },
            { x: 1330, y: 620, r: 38, label: 'ĐỈNH NÚI LỬA GIỮA' }
        ],
        tunnels: [
            { id: 'tun_m15_w', ax: 495, ay: 680, bx: 940, by: 450, label: 'HANG BIỂN TÂY' },
            { id: 'tun_m15_e', ax: 1980, ay: 1030, bx: 1820, by: 820, label: 'HẦM BỜ BIỂN ĐÔNG' }
        ],
        barrels: [
            { id: 'brl_m15_1', x: 1020, y: 980 }, { id: 'brl_m15_2', x: 840, y: 790 },
            { id: 'brl_m15_3', x: 1710, y: 790 }, { id: 'brl_m15_4', x: 1330, y: 520 }
        ],
        lasers: [{ id: 'las_m15_1', x1: 1280, y1: 500, x2: 1380, y2: 500, zone: 'island' }],
        coverZones: [
            { x: 740, y: 1080, r: 54, style: 'bush' }, { x: 1180, y: 1110, r: 56, style: 'bush' },
            { x: 1580, y: 1040, r: 56, style: 'bush' }, { x: 640, y: 840, r: 54, style: 'bush' },
            { x: 1480, y: 920, r: 54, style: 'bush' }, { x: 1940, y: 660, r: 54, style: 'bush' },
            { x: 1020, y: 420, r: 52, style: 'bush' }, { x: 1620, y: 380, r: 52, style: 'bush' }
        ],
        trees: [
            { x: 540, y: 510, r: 54 }, { x: 2140, y: 610, r: 54 },
            { x: 1320, y: 1200, r: 56 }, { x: 1340, y: 160, r: 54 }
        ],
        walls: [
            // Beachhead defensive bunkers & sandbags
            { id: 'm15_sb1', x1: 860, y1: 1030, x2: 990, y2: 1010, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm15_sb2', x1: 1260, y1: 1020, x2: 1410, y2: 1020, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm15_sb3', x1: 1640, y1: 940, x2: 1770, y2: 910, type: 'sandbag', blocksSight: false, blocksMove: true },
            // West Coastal Artillery Bunker
            ...boxWalls('m15_w', 660, 560, 300, 220, [
                { side: 'bottom', start: 770, end: 855 },
                { side: 'left', start: 630, end: 710, weakId: 'weak_m15_w' }
            ], 'wall'),
            // East Coastal Artillery Bunker
            ...boxWalls('m15_e', 1620, 520, 320, 230, [
                { side: 'bottom', start: 1735, end: 1825 },
                { side: 'right', start: 595, end: 680, weakId: 'weak_m15_e' }
            ], 'wall'),
            // Central Island Fortress HQ
            ...boxWalls('m15_hq', 1120, 240, 420, 260, [
                { side: 'bottom', start: 1280, end: 1380 },
                { side: 'left', start: 330, end: 415, weakId: 'weak_m15_hl' },
                { side: 'right', start: 330, end: 415, weakId: 'weak_m15_hr' }
            ], 'wall')
        ],
        hostages: [],
        c4Targets: [
            { id: 'c4_m15_w', x: 810, y: 650, r: 34, label: 'BỆ PHÁO BỜ BIỂN TÂY' },
            { id: 'c4_m15_e', x: 1780, y: 615, r: 34, label: 'BỆ PHÁO BỜ BIỂN ĐÔNG' }
        ],
        intels: [{ id: 'intel_m15', x: 1215, y: 315, r: 28, label: 'MẬT MÃ PHÁO ĐÀI ĐẢO' }],
        breakers: [{ id: 'brk_m15', x: 1465, y: 545, zone: 'island', label: 'TRẠM ĐIỆN TRUNG TÂM' }],
        cameras: [
            { id: 'cam_m15_1', x: 664, y: 778, baseAngle: 2.2, sweepArc: 1.35, sweepSpeed: 0.85, range: 255, fov: 0.65, zone: 'island' },
            { id: 'cam_m15_2', x: 1936, y: 748, baseAngle: 0.85, sweepArc: 1.35, sweepSpeed: 0.85, range: 255, fov: 0.65, zone: 'island' },
            { id: 'cam_m15_3', x: 1330, y: 502, baseAngle: Math.PI / 2, sweepArc: 1.4, sweepSpeed: 0.8, range: 250, fov: 0.65, zone: 'island' }
        ],
        reinforcementSpawns: [{ x: 1340, y: 185 }, { x: 2060, y: 490 }],
        enemies: [
            { role: 'apc', x: 1140, y: 940, hp: 500, visionRange: 265, fov: 1.0, patrol: [{ x: 960, y: 945 }, { x: 1540, y: 910 }], lookAngle: Math.PI / 2 },
            { role: 'heavy', x: 930, y: 990, hp: 250, visionRange: 220, fov: 1.1, patrol: [{ x: 860, y: 985 }, { x: 1020, y: 985 }], lookAngle: Math.PI / 2 },
            { role: 'at', x: 1340, y: 980, hp: 140, visionRange: 255, fov: 1.05, patrol: [{ x: 1260, y: 980 }, { x: 1420, y: 980 }], lookAngle: Math.PI / 2 },
            { role: 'sniper', x: 1060, y: 810, hp: 105, visionRange: 390, fov: 0.46, patrol: [{ x: 1060, y: 810 }], lookAngle: Math.PI / 2 + 0.2 },
            { role: 'sniper', x: 1620, y: 810, hp: 105, visionRange: 390, fov: 0.46, patrol: [{ x: 1620, y: 810 }], lookAngle: Math.PI / 2 - 0.15 },
            { role: 'officer', x: 820, y: 840, hp: 135, visionRange: 220, fov: 1.1, patrol: [{ x: 720, y: 840 }, { x: 940, y: 840 }], lookAngle: Math.PI / 2 },
            { role: 'officer', x: 1780, y: 830, hp: 135, visionRange: 220, fov: 1.1, patrol: [{ x: 1680, y: 830 }, { x: 1900, y: 830 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 880, y: 690, hp: 125, visionRange: 200, fov: 1.05, patrol: [{ x: 740, y: 700 }, { x: 900, y: 700 }], lookAngle: Math.PI / 2 },
            { role: 'rifle', x: 1710, y: 660, hp: 125, visionRange: 200, fov: 1.05, patrol: [{ x: 1680, y: 680 }, { x: 1860, y: 680 }], lookAngle: Math.PI / 2 },
            { role: 'heavy', x: 1260, y: 425, hp: 260, visionRange: 215, fov: 1.15, patrol: [{ x: 1180, y: 425 }, { x: 1360, y: 425 }], lookAngle: Math.PI / 2 },
            { id: 'boss_15', role: 'boss', isBoss: true, name: 'TƯ LỆNH ĐẢO PHÁO ĐÀI', x: 1420, y: 340, hp: 360, visionRange: 250, fov: 1.25, patrol: [{ x: 1340, y: 310 }, { x: 1480, y: 390 }], lookAngle: Math.PI }
        ]
    },

    // OP-16: BÃO TỐ NHÀ TRẮNG — GIẢI CỨU TỔNG THỐNG & QUAN CHỨC KHỎI PHE ĐẢO CHÍNH (2400 x 1500)
    {
        id: 16, code: 'OP-16', baseReward: 1450, fogOfWar: false,
        alliedApcSpawn: { x: 420, y: 1320 },
        worldW: 2400, worldH: 1500,
        name: 'BÃO TỐ NHÀ TRẮNG',
        inspiration: '🏛️ Đột kích Nhà Trắng • 👨‍💼 Cứu Tổng thống & 2 Quan chức • 🚇 2 Hầm khẩn cấp • 🚙 Có Xe Bọc Thép chi viện',
        terrain: 'whitehouse', terrainLabel: 'Khuôn viên Nhà Trắng ban đêm (2400×1500)',
        weather: 'night', difficulty: '★★★★★ (TỐI MẬT)', diffColor: 'text-red-400',
        briefing: 'Lực lượng đảo chính vũ trang đã chiếm giữ Nhà Trắng với Xe Bọc Thép, lính Chống Tăng và hệ thống Laser! Phối hợp Xe Bọc Thép đồng minh [6], 2 Hầm khẩn cấp Tây/Đông và Bắn tỉa để đột nhập Cánh Tây, Cánh Đông và Phòng Bầu Dục — giải cứu TỔNG THỐNG cùng 2 Quan chức cấp cao, hạ Tướng Đảo Chính và hộ tống tất cả về Trực thăng Marine One!',
        extraction: { x: 240, y: 1320, r: 90, label: 'TRỰC THĂNG MARINE ONE', type: 'heli' },
        requireSquadExtract: false,
        fountain: { x: 1200, y: 950, r: 64 },
        squadSpawns: [{ x: 185, y: 1300 }, { x: 245, y: 1275 }, { x: 285, y: 1325 }, { x: 225, y: 1365 }],
        vantagePoints: [
            { x: 560, y: 1180, r: 40, label: 'ĐÀI QUAN SÁT TÂY' },
            { x: 1840, y: 1180, r: 40, label: 'ĐÀI QUAN SÁT ĐÔNG' }
        ],
        tunnels: [
            { id: 'tun_m16_w', ax: 240, ay: 1080, bx: 280, by: 560, label: 'HẦM KHẨN CẤP TÂY' },
            { id: 'tun_m16_e', ax: 2160, ay: 1180, bx: 2120, by: 560, label: 'HẦM KỸ THUẬT ĐÔNG' }
        ],
        barrels: [
            { id: 'brl_m16_1', x: 960, y: 1020 }, { id: 'brl_m16_2', x: 1440, y: 1020 },
            { id: 'brl_m16_3', x: 840, y: 580 }, { id: 'brl_m16_4', x: 1560, y: 580 }
        ],
        lasers: [
            { id: 'las_m16_1', x1: 1140, y1: 480, x2: 1260, y2: 480, zone: 'oval' },
            { id: 'las_m16_2', x1: 510, y1: 520, x2: 610, y2: 520, zone: 'west' },
            { id: 'las_m16_3', x1: 1790, y1: 520, x2: 1890, y2: 520, zone: 'east' }
        ],
        coverZones: [
            { x: 760, y: 1060, r: 52, style: 'hedge' }, { x: 1640, y: 1060, r: 52, style: 'hedge' },
            { x: 760, y: 820, r: 50, style: 'hedge' }, { x: 1640, y: 820, r: 50, style: 'hedge' },
            { x: 940, y: 640, r: 46, style: 'hedge' }, { x: 1460, y: 640, r: 46, style: 'hedge' },
            { x: 420, y: 840, r: 50, style: 'hedge' }, { x: 1980, y: 840, r: 50, style: 'hedge' }
        ],
        trees: [
            { x: 100, y: 140, r: 58 }, { x: 2300, y: 140, r: 58 },
            { x: 110, y: 860, r: 54 }, { x: 2290, y: 860, r: 54 }
        ],
        walls: [
            // South Lawn sandbag barricades
            { id: 'm16_sb1', x1: 980, y1: 1080, x2: 1110, y2: 1080, type: 'sandbag', blocksSight: false, blocksMove: true },
            { id: 'm16_sb2', x1: 1290, y1: 1080, x2: 1420, y2: 1080, type: 'sandbag', blocksSight: false, blocksMove: true },
            // Outer White House Iron Perimeter Fence (x: 180..2220, y: 100..1140)
            ...boxWalls('m16_fen', 180, 100, 2040, 1040, [
                { side: 'bottom', start: 1080, end: 1320 },
                { side: 'bottom', start: 420, end: 560 },
                { side: 'bottom', start: 1840, end: 1980 }
            ], 'fence'),
            // West Wing (x: 340..780, y: 240..520) — Bộ trưởng Quốc phòng
            ...boxWalls('m16_w', 340, 240, 440, 280, [
                { side: 'bottom', start: 510, end: 610 },
                { side: 'right', start: 335, end: 425 },
                { side: 'left', start: 330, end: 425, weakId: 'weak_m16_w' }
            ], 'wall'),
            // East Wing (x: 1620..2060, y: 240..520) — Cố vấn An ninh
            ...boxWalls('m16_e', 1620, 240, 440, 280, [
                { side: 'bottom', start: 1790, end: 1890 },
                { side: 'left', start: 335, end: 425 },
                { side: 'right', start: 330, end: 425, weakId: 'weak_m16_e' }
            ], 'wall'),
            // Central Executive Residence & Oval Office (x: 920..1480, y: 170..480) — Tổng thống + Boss
            ...boxWalls('m16_res', 920, 170, 560, 310, [
                { side: 'bottom', start: 1140, end: 1260 },
                { side: 'left', start: 295, end: 390 },
                { side: 'right', start: 295, end: 390 },
                { side: 'top', start: 1150, end: 1250, weakId: 'weak_m16_res' }
            ], 'wall'),
            { id: 'm16_rd1', x1: 1140, y1: 170, x2: 1140, y2: 310, type: 'wall', blocksSight: true, blocksMove: true }
        ],
        hostages: [
            { id: 'h16_pres', x: 1020, y: 250, label: 'TỔNG THỐNG' },
            { id: 'h16_def', x: 440, y: 325, label: 'BỘ TRƯỞNG QUỐC PHÒNG' },
            { id: 'h16_adv', x: 1955, y: 325, label: 'CỐ VẤN AN NINH' }
        ],
        c4Targets: [],
        intels: [],
        breakers: [
            { id: 'brk_m16_w', x: 840, y: 470, zone: 'west', label: 'TỦ ĐIỆN CÁNH TÂY' },
            { id: 'brk_m16_e', x: 1560, y: 470, zone: 'east', label: 'TỦ ĐIỆN CÁNH ĐÔNG' },
            { id: 'brk_m16_o', x: 1200, y: 585, zone: 'oval', label: 'LƯỚI LASER PHÒNG BẦU DỤC' }
        ],
        cameras: [
            { id: 'cam_m16_1', x: 780, y: 518, baseAngle: 0.8, sweepArc: 1.35, sweepSpeed: 0.85, range: 260, fov: 0.65, zone: 'west' },
            { id: 'cam_m16_2', x: 1620, y: 518, baseAngle: 2.35, sweepArc: 1.35, sweepSpeed: 0.85, range: 260, fov: 0.65, zone: 'east' },
            { id: 'cam_m16_3', x: 1200, y: 482, baseAngle: Math.PI / 2, sweepArc: 1.45, sweepSpeed: 0.82, range: 265, fov: 0.68, zone: 'oval' }
        ],
        reinforcementSpawns: [{ x: 1200, y: 55 }, { x: 2340, y: 620 }, { x: 60, y: 620 }],
        enemies: [
            // Rebel IFV patrolling South Lawn driveway
            { role: 'apc', nvg: true, x: 1200, y: 810, hp: 500, visionRange: 270, fov: 1.0, patrol: [{ x: 920, y: 800 }, { x: 1480, y: 800 }], lookAngle: Math.PI / 2 },
            // Anti-Tank troopers guarding gates
            { role: 'at', nvg: true, x: 1020, y: 1040, hp: 140, visionRange: 260, fov: 1.05, patrol: [{ x: 940, y: 1040 }, { x: 1110, y: 1040 }], lookAngle: Math.PI / 2 },
            { role: 'at', nvg: true, x: 1380, y: 1040, hp: 140, visionRange: 260, fov: 1.05, patrol: [{ x: 1290, y: 1040 }, { x: 1460, y: 1040 }], lookAngle: Math.PI / 2 },
            // Snipers on South Portico & Wings
            { role: 'sniper', nvg: true, x: 890, y: 530, hp: 105, visionRange: 440, fov: 0.44, patrol: [{ x: 890, y: 530 }], lookAngle: Math.PI / 2 + 0.2 },
            { role: 'sniper', nvg: true, x: 1510, y: 530, hp: 105, visionRange: 440, fov: 0.44, patrol: [{ x: 1510, y: 530 }], lookAngle: Math.PI / 2 - 0.2 },
            // Radio Officers
            { role: 'officer', nvg: true, x: 560, y: 690, hp: 140, visionRange: 230, fov: 1.1, patrol: [{ x: 430, y: 690 }, { x: 690, y: 690 }], lookAngle: Math.PI / 2 },
            { role: 'officer', nvg: true, x: 1840, y: 690, hp: 140, visionRange: 230, fov: 1.1, patrol: [{ x: 1710, y: 690 }, { x: 1970, y: 690 }], lookAngle: Math.PI / 2 },
            // Wing & Residence Guards
            { role: 'heavy', nvg: true, x: 640, y: 380, hp: 255, visionRange: 210, fov: 1.1, patrol: [{ x: 615, y: 310 }, { x: 615, y: 455 }], lookAngle: Math.PI },
            { role: 'heavy', nvg: true, x: 1760, y: 380, hp: 255, visionRange: 210, fov: 1.1, patrol: [{ x: 1785, y: 310 }, { x: 1785, y: 455 }], lookAngle: 0 },
            { role: 'rifle', nvg: true, x: 1060, y: 385, hp: 130, visionRange: 205, fov: 1.1, patrol: [{ x: 990, y: 385 }, { x: 1120, y: 385 }], lookAngle: Math.PI / 2 },
            { id: 'boss_16', role: 'boss', isBoss: true, nvg: true, name: 'TƯỚNG ĐẢO CHÍNH', x: 1330, y: 295, hp: 380, visionRange: 265, fov: 1.25, patrol: [{ x: 1230, y: 245 }, { x: 1410, y: 365 }], lookAngle: Math.PI / 2 }
        ]
    },

    // OP-17 PHÒNG THỦ ĐẢO NGỌC (DEFENSE MODE - 9 OPERATORS - 5 WAVES - PROTECT VIP)
    {
        id: 17, code: 'OP-17', baseReward: 1550, fogOfWar: false,
        isDefense: true, defenseType: 'waves', totalWaves: 5, waveInterval: 34,
        worldW: 2600, worldH: 1600,
        name: 'PHÒNG THỦ ĐẢO NGỌC',
        inspiration: '🛡️ PHÒNG THỦ (Tối đa 9 người) • 🏝️ Đảo nhiệt đới lớn • ⛰️ Điểm cao & Rừng rậm • 👨‍💼 Bảo vệ Yếu nhân khỏi bắt cóc',
        terrain: 'island', terrainLabel: 'Đảo nhiệt đới phòng thủ (2600×1600)',
        weather: 'rain', difficulty: '★★★★★ (PHÒNG THỦ)', diffColor: 'text-rose-400',
        briefing: 'Địch đang đổ bộ 5 đợt tấn công từ TỨ PHÍA lên Đảo Ngọc để bắt cóc Yếu nhân ẩn náu trong Dinh thự trung tâm! Triển khai tối đa 9 đặc nhiệm, chiếm các đỉnh núi (Điểm cao) và bụi rậm nhiệt đới, bố trí Đại liên & Bắn tỉa khóa 4 hướng đổ bộ — TUYỆT ĐỐI KHÔNG để địch tiếp cận bắt cóc Yếu nhân!',
        extraction: { x: 1300, y: 800, r: 95, label: 'DINH THỰ YẾU NHÂN', type: 'heli' },
        requireSquadExtract: false,
        islandZone: { cx: 1300, cy: 800, rx: 1080, ry: 650, shoalX: 1300, shoalY: 1440, shoalR: 165 },
        defenseVip: { x: 1300, y: 800, name: 'YẾU NHÂN (ĐẶC PHÁI VIÊN)' },
        waveSpawns: [
            { x: 1300, y: 185, dir: 'BẮC' },
            { x: 1300, y: 1415, dir: 'NAM' },
            { x: 255, y: 800, dir: 'TÂY' },
            { x: 2345, y: 800, dir: 'ĐÔNG' }
        ],
        squadSpawns: [
            { x: 1300, y: 690 }, { x: 1120, y: 580 }, { x: 1480, y: 580 },
            { x: 1120, y: 1020 }, { x: 1300, y: 920 }, { x: 1480, y: 1020 },
            { x: 960, y: 800 }, { x: 1640, y: 800 }, { x: 1300, y: 540 }
        ],
        floors: [
            { x: 1120, y: 660, w: 360, h: 280, color: '#2b2822', label: 'DINH THỰ YẾU NHÂN' },
            { x: 640, y: 690, w: 160, h: 220, color: '#252a22', label: 'TRẠM GÁC TÂY' },
            { x: 1800, y: 690, w: 160, h: 220, color: '#252a22', label: 'TRẠM GÁC ĐÔNG' }
        ],
        mountains: [
            { x: 860, y: 420, rx: 135, ry: 95, label: 'ĐỈNH TÂY BẮC' },
            { x: 1740, y: 420, rx: 135, ry: 95, label: 'ĐỈNH ĐÔNG BẮC' },
            { x: 860, y: 1180, rx: 135, ry: 95, label: 'ĐỈNH TÂY NAM' },
            { x: 1740, y: 1180, rx: 135, ry: 95, label: 'ĐỈNH ĐÔNG NAM' }
        ],
        vantagePoints: [
            { x: 860, y: 420, r: 52, label: '⛰️ ĐIỂM CAO TÂY BẮC' },
            { x: 1740, y: 420, r: 52, label: '⛰️ ĐIỂM CAO ĐÔNG BẮC' },
            { x: 860, y: 1180, r: 52, label: '⛰️ ĐIỂM CAO TÂY NAM' },
            { x: 1740, y: 1180, r: 52, label: '⛰️ ĐIỂM CAO ĐÔNG NAM' }
        ],
        walls: [
            ...boxWalls('vip17', 1120, 660, 360, 280, [
                { side: 'top', start: 130, end: 230 },
                { side: 'bottom', start: 130, end: 230 },
                { side: 'left', start: 100, end: 180 },
                { side: 'right', start: 100, end: 180 }
            ]),
            ...boxWalls('w17', 640, 690, 160, 220, [{ side: 'left', start: 70, end: 150 }, { side: 'right', start: 70, end: 150 }]),
            ...boxWalls('e17', 1800, 690, 160, 220, [{ side: 'left', start: 70, end: 150 }, { side: 'right', start: 70, end: 150 }]),
            // Sandbag defensive rings
            { id: 'sb17_1', x1: 1210, y1: 560, x2: 1390, y2: 560, type: 'sandbag' },
            { id: 'sb17_2', x1: 1210, y1: 1040, x2: 1390, y2: 1040, type: 'sandbag' },
            { id: 'sb17_3', x1: 990, y1: 710, x2: 990, y2: 890, type: 'sandbag' },
            { id: 'sb17_4', x1: 1610, y1: 710, x2: 1610, y2: 890, type: 'sandbag' },
            { id: 'sb17_5', x1: 1200, y1: 350, x2: 1400, y2: 350, type: 'sandbag' },
            { id: 'sb17_6', x1: 1200, y1: 1250, x2: 1400, y2: 1250, type: 'sandbag' }
        ],
        coverZones: [
            { x: 1080, y: 410, r: 58 }, { x: 1520, y: 410, r: 58 },
            { x: 1080, y: 1190, r: 58 }, { x: 1520, y: 1190, r: 58 },
            { x: 520, y: 540, r: 62 }, { x: 520, y: 1060, r: 62 },
            { x: 2080, y: 540, r: 62 }, { x: 2080, y: 1060, r: 62 },
            { x: 960, y: 620, r: 48 }, { x: 1640, y: 620, r: 48 },
            { x: 960, y: 980, r: 48 }, { x: 1640, y: 980, r: 48 },
            { x: 1300, y: 270, r: 52 }, { x: 1300, y: 1330, r: 52 }
        ],
        barrels: [
            { id: 'b17_1', x: 1300, y: 440 }, { id: 'b17_2', x: 1300, y: 1160 },
            { id: 'b17_3', x: 860, y: 800 }, { id: 'b17_4', x: 1740, y: 800 },
            { id: 'b17_5', x: 560, y: 800 }, { id: 'b17_6', x: 2040, y: 800 }
        ],
        tunnels: [
            { id: 'tun17_w', ax: 1220, ay: 740, bx: 720, by: 800, label: 'HẦM ĐỊA ĐẠO TÂY' },
            { id: 'tun17_e', ax: 1380, ay: 860, bx: 1880, by: 800, label: 'HẦM ĐỊA ĐẠO ĐÔNG' }
        ],
        cameras: [], lasers: [], breakers: [], hostages: [], intels: [], c4Targets: [],
        enemies: [
            { id: 'e17_init1', role: 'rifle', x: 1300, y: 210, hp: 90, visionRange: 230, fov: 1.15, patrol: [{ x: 1300, y: 210 }, { x: 1300, y: 760 }], lookAngle: Math.PI / 2 },
            { id: 'e17_init2', role: 'rifle', x: 290, y: 800, hp: 90, visionRange: 230, fov: 1.15, patrol: [{ x: 290, y: 800 }, { x: 1250, y: 800 }], lookAngle: 0 },
            { id: 'e17_init3', role: 'rifle', x: 2310, y: 800, hp: 90, visionRange: 230, fov: 1.15, patrol: [{ x: 2310, y: 800 }, { x: 1350, y: 800 }], lookAngle: Math.PI },
            { id: 'e17_init4', role: 'rifle', x: 1300, y: 1390, hp: 90, visionRange: 230, fov: 1.15, patrol: [{ x: 1300, y: 1390 }, { x: 1300, y: 840 }], lookAngle: -Math.PI / 2 }
        ]
    },

    // OP-18 ĐỒN BIÊN PHÒNG SỐ 7 (DEFENSE MODE - 9 OPERATORS - ENDLESS 3/5/7 MIN)
    {
        id: 18, code: 'OP-18', samDoctrine: 'ru_soviet', baseReward: 1500, fogOfWar: false,
        isDefense: true, defenseType: 'survive', waveInterval: 22,
        worldW: 2400, worldH: 1500,
        name: 'ĐỒN BIÊN PHÒNG BELARUS-223',
        inspiration: '🛡️ PHÒNG THỦ BIÊN GIỚI (9 người) • ⏱️ Cầm cự 3 / 5 / 7 phút • ♾️ Phiến quân tràn tới không giới hạn',
        terrain: 'highland', terrainLabel: 'Đồn Biên phòng núi rừng (2400×1500)',
        weather: 'rain', difficulty: '★★★★★ (CẦM CỰ)', diffColor: 'text-amber-400',
        briefing: 'Hàng trăm phiến quân vũ trang từ bên kia biên giới đang tổng tấn công Đồn Biên Phòng Belarus-223 không ngừng nghỉ! Triển khai đội hình tối đa 9 chiến sĩ, bám trụ các chòi canh Điểm cao, chiến hào bao cát và khe núi — cầm cự đủ thời gian (3 / 5 / 7 phút) cho tới khi Quân Tiếp Viện & Không quân tới giải vây!',
        extraction: { x: 1200, y: 1020, r: 95, label: 'ĐỒN BIÊN PHÒNG BELARUS-223', type: 'heli' },
        requireSquadExtract: false,
        waveSpawns: [
            { x: 420, y: 110, dir: 'TÂY BẮC' },
            { x: 1200, y: 95, dir: 'CHÍNH BẮC' },
            { x: 1980, y: 110, dir: 'ĐÔNG BẮC' },
            { x: 140, y: 680, dir: 'SƯỜN TÂY' },
            { x: 2260, y: 680, dir: 'SƯỜN ĐÔNG' }
        ],
        squadSpawns: [
            { x: 1200, y: 920 }, { x: 960, y: 820 }, { x: 1440, y: 820 },
            { x: 1080, y: 1040 }, { x: 1200, y: 1080 }, { x: 1320, y: 1040 },
            { x: 960, y: 1180 }, { x: 1440, y: 1180 }, { x: 1200, y: 800 }
        ],
        floors: [
            { x: 960, y: 860, w: 480, h: 360, color: '#272a23', label: 'DOANH TRẠI BELARUS-223' },
            { x: 740, y: 940, w: 150, h: 180, color: '#242720', label: 'KHO VŨ KHÍ' },
            { x: 1510, y: 940, w: 150, h: 180, color: '#242720', label: 'TRẠM QUÂN Y' }
        ],
        mountains: [
            { x: 520, y: 460, rx: 145, ry: 95, label: 'ĐỒI ĐÁ TÂY' },
            { x: 1880, y: 460, rx: 145, ry: 95, label: 'ĐỒI ĐÁ ĐÔNG' },
            { x: 320, y: 1240, rx: 140, ry: 90, label: 'VÁCH NÚI NAM' },
            { x: 2080, y: 1240, rx: 140, ry: 90, label: 'VÁCH NÚI ĐÔNG NAM' }
        ],
        vantagePoints: [
            { x: 970, y: 870, r: 44, label: '🗼 CHÒI CANH TÂY BẮC' },
            { x: 1430, y: 870, r: 44, label: '🗼 CHÒI CANH ĐÔNG BẮC' },
            { x: 970, y: 1210, r: 44, label: '🗼 CHÒI CANH TÂY NAM' },
            { x: 1430, y: 1210, r: 44, label: '🗼 CHÒI CANH ĐÔNG NAM' }
        ],
        walls: [
            ...boxWalls('outpost18', 960, 860, 480, 360, [
                { side: 'top', start: 180, end: 300 },
                { side: 'left', start: 130, end: 230 },
                { side: 'right', start: 130, end: 230 },
                { side: 'bottom', start: 190, end: 290 }
            ]),
            { id: 'sb18_1', x1: 1080, y1: 720, x2: 1320, y2: 720, type: 'sandbag' },
            { id: 'sb18_2', x1: 820, y1: 820, x2: 820, y2: 920, type: 'sandbag' },
            { id: 'sb18_3', x1: 1580, y1: 820, x2: 1580, y2: 920, type: 'sandbag' },
            { id: 'sb18_4', x1: 1040, y1: 560, x2: 1360, y2: 560, type: 'sandbag' },
            { id: 'sb18_5', x1: 780, y1: 680, x2: 920, y2: 680, type: 'sandbag' },
            { id: 'sb18_6', x1: 1480, y1: 680, x2: 1620, y2: 680, type: 'sandbag' }
        ],
        coverZones: [
            { x: 860, y: 360, r: 62 }, { x: 1540, y: 360, r: 62 },
            { x: 1200, y: 310, r: 58 }, { x: 640, y: 740, r: 55 },
            { x: 1760, y: 740, r: 55 }, { x: 1200, y: 640, r: 46 },
            { x: 460, y: 920, r: 56 }, { x: 1940, y: 920, r: 56 }
        ],
        barrels: [
            { id: 'b18_1', x: 1200, y: 470 }, { id: 'b18_2', x: 910, y: 630 },
            { id: 'b18_3', x: 1490, y: 630 }, { id: 'b18_4', x: 690, y: 860 },
            { id: 'b18_5', x: 1710, y: 860 }
        ],
        tunnels: [], cameras: [], lasers: [], breakers: [], hostages: [], intels: [], c4Targets: [],
        enemies: [
            { id: 'e18_init1', role: 'rifle', x: 1200, y: 150, hp: 90, visionRange: 235, fov: 1.15, patrol: [{ x: 1200, y: 150 }, { x: 1200, y: 780 }], lookAngle: Math.PI / 2 },
            { id: 'e18_init2', role: 'rifle', x: 480, y: 170, hp: 90, visionRange: 235, fov: 1.15, patrol: [{ x: 480, y: 170 }, { x: 960, y: 820 }], lookAngle: Math.PI / 2 },
            { id: 'e18_init3', role: 'rifle', x: 1920, y: 170, hp: 90, visionRange: 235, fov: 1.15, patrol: [{ x: 1920, y: 170 }, { x: 1440, y: 820 }], lookAngle: Math.PI / 2 }
        ]
    },

    // OP-19 CĂN CỨ TRUNG ĐÔNG AL-ASAD (DEFENSE MODE - 9 OPERATORS + APC - BOMBERS + WALL-BREACH AT + BRIBED POLICE MOLES)
    {
        id: 19, code: 'OP-19', samDoctrine: 'ru_soviet', baseReward: 1750, fogOfWar: false,
        isDefense: true, defenseType: 'survive', waveInterval: 23,
        hasBombers: true, hasBreachAt: true,
        alliedApcSpawn: { x: 1200, y: 940 },
        worldW: 2400, worldH: 1500,
        name: 'CĂN CỨ TRUNG ĐÔNG AL-ASAD',
        inspiration: '🛡️ PHÒNG THỦ CĂN CỨ MỸ (9 người + Bọc thép) • 💣 Lính Cảm tử • 🚀 AT phá tường/cửa • 👮 Cảnh sát nội gián phản bội',
        terrain: 'desert', terrainLabel: 'Căn cứ quân sự sa mạc Trung Đông (2400×1500)',
        weather: 'sand', difficulty: '★★★★★ (CỰC HẠN)', diffColor: 'text-red-400',
        briefing: 'Căn cứ Al-Asad giữa sa mạc Trung Đông đang bị bao vây! Địch tung LÍNH ÔM BOM CẢM TỬ lao thẳng vào đội hình và lính CHỐNG TĂNG RPG bắn sập cửa/tường yếu doanh trại! CẢNH BÁO TỐI MẬT: 3 cảnh sát địa phương đang gác bên trong căn cứ đã bị mua chuộc — chúng sẽ bất ngờ PHẢN BỘI nổ súng sau lưng! Phối hợp 9 đặc nhiệm + Xe Bọc Thép [0] cầm cự tới khi trực thăng tiếp viện đến!',
        extraction: { x: 1200, y: 760, r: 100, label: 'SÂN TRUNG TÂM AL-ASAD', type: 'heli' },
        requireSquadExtract: false,
        waveSpawns: [
            { x: 1200, y: 95, dir: 'CỔNG BẮC' },
            { x: 1200, y: 1410, dir: 'CỔNG NAM' },
            { x: 130, y: 750, dir: 'SA MẠC TÂY' },
            { x: 2270, y: 750, dir: 'SA MẠC ĐÔNG' }
        ],
        squadSpawns: [
            { x: 1200, y: 660 }, { x: 980, y: 620 }, { x: 1420, y: 620 },
            { x: 980, y: 880 }, { x: 1200, y: 780 }, { x: 1420, y: 880 },
            { x: 860, y: 750 }, { x: 1540, y: 750 }, { x: 1200, y: 540 }
        ],
        floors: [
            { x: 760, y: 460, w: 880, h: 580, color: '#383024', label: 'KHU DOANH TRẠI AL-ASAD' },
            { x: 1040, y: 620, w: 320, h: 240, color: '#2b251c', label: 'TRUNG TÂM CHỈ HUY (TOC)' },
            { x: 810, y: 510, w: 180, h: 140, color: '#2e271d', label: 'NHÀ LÍNH TÂY' },
            { x: 1410, y: 510, w: 180, h: 140, color: '#2e271d', label: 'NHÀ LÍNH ĐÔNG' }
        ],
        vantagePoints: [
            { x: 790, y: 490, r: 44, label: '🗼 THÁP CANH TÂY BẮC' },
            { x: 1610, y: 490, r: 44, label: '🗼 THÁP CANH ĐÔNG BẮC' },
            { x: 790, y: 1010, r: 44, label: '🗼 THÁP CANH TÂY NAM' },
            { x: 1610, y: 1010, r: 44, label: '🗼 THÁP CANH ĐÔNG NAM' }
        ],
        walls: [
            // Outer compound wall with BREACHABLE weak_wall gates & barracks walls
            ...boxWalls('base19', 760, 460, 880, 580, [
                { side: 'top', start: 370, end: 510 },
                { side: 'bottom', start: 370, end: 510 },
                { side: 'left', start: 230, end: 350 },
                { side: 'right', start: 230, end: 350 }
            ]),
            // Breachable gates / weak walls (enemy AT & Bombers can blow these open!)
            { id: 'weak19_n', x1: 1130, y1: 460, x2: 1270, y2: 460, type: 'weak_wall' },
            { id: 'weak19_s', x1: 1130, y1: 1040, x2: 1270, y2: 1040, type: 'weak_wall' },
            { id: 'weak19_w', x1: 760, y1: 690, x2: 760, y2: 810, type: 'weak_wall' },
            { id: 'weak19_e', x1: 1640, y1: 690, x2: 1640, y2: 810, type: 'weak_wall' },
            // Inner TOC walls
            ...boxWalls('toc19', 1040, 620, 320, 240, [
                { side: 'top', start: 110, end: 210 },
                { side: 'bottom', start: 110, end: 210 }
            ]),
            // HESCO Sandbags
            { id: 'sb19_1', x1: 1110, y1: 530, x2: 1290, y2: 530, type: 'sandbag' },
            { id: 'sb19_2', x1: 1110, y1: 970, x2: 1290, y2: 970, type: 'sandbag' },
            { id: 'sb19_3', x1: 840, y1: 680, x2: 840, y2: 820, type: 'sandbag' },
            { id: 'sb19_4', x1: 1560, y1: 680, x2: 1560, y2: 820, type: 'sandbag' }
        ],
        coverZones: [
            { x: 520, y: 380, r: 48 }, { x: 1880, y: 380, r: 48 },
            { x: 520, y: 1120, r: 48 }, { x: 1880, y: 1120, r: 48 }
        ],
        barrels: [
            { id: 'b19_1', x: 1200, y: 360 }, { id: 'b19_2', x: 1200, y: 1140 },
            { id: 'b19_3', x: 640, y: 750 }, { id: 'b19_4', x: 1760, y: 750 },
            { id: 'b19_5', x: 960, y: 380 }, { id: 'b19_6', x: 1440, y: 1120 }
        ],
        tunnels: [], cameras: [], lasers: [], breakers: [], hostages: [], intels: [], c4Targets: [],
        enemies: [
            // 3 Bribed Local Police Moles stationed INSIDE the US Base!
            { id: 'mole19_1', role: 'mole', moleDisguised: true, betrayAt: 32, name: 'CẢNH SÁT ĐỊA PHƯƠNG #1', x: 910, y: 580, hp: 135, visionRange: 240, fov: 1.25, patrol: [{ x: 910, y: 580 }, { x: 1000, y: 580 }], lookAngle: Math.PI / 2 },
            { id: 'mole19_2', role: 'mole', moleDisguised: true, betrayAt: 88, name: 'CẢNH SÁT ĐỊA PHƯƠNG #2', x: 1490, y: 580, hp: 135, visionRange: 240, fov: 1.25, patrol: [{ x: 1490, y: 580 }, { x: 1400, y: 580 }], lookAngle: Math.PI / 2 },
            { id: 'mole19_3', role: 'mole', moleDisguised: true, betrayAt: 150, name: 'CẢNH SÁT ĐỊA PHƯƠNG #3', x: 1020, y: 950, hp: 145, visionRange: 250, fov: 1.3, patrol: [{ x: 1020, y: 950 }, { x: 1380, y: 950 }], lookAngle: -Math.PI / 2 },
            // Initial vanguard attackers
            { id: 'e19_init1', role: 'rifle', x: 1200, y: 160, hp: 95, visionRange: 240, fov: 1.15, patrol: [{ x: 1200, y: 160 }, { x: 1200, y: 600 }], lookAngle: Math.PI / 2 },
            { id: 'e19_init2', role: 'bomber', x: 210, y: 750, hp: 85, visionRange: 280, fov: 1.4, patrol: [{ x: 210, y: 750 }, { x: 950, y: 750 }], lookAngle: 0 },
            { id: 'e19_init3', role: 'at', x: 2180, y: 750, hp: 125, visionRange: 290, fov: 1.2, patrol: [{ x: 2180, y: 750 }, { x: 1600, y: 750 }], lookAngle: Math.PI }
        ]
    },

    // OP-20 GỌNG KÌM HAI HƯỚNG (A & B) — TÁI HIỆN BẢN ĐỒ CHIẾN THUẬT PHÂN TÁN & NGHI BINH
    {
        id: 20, code: 'OP-20', baseReward: 1680, fogOfWar: false,
        worldW: 2400, worldH: 1600,
        name: 'GỌNG KÌM HAI HƯỚNG (A & B)',
        inspiration: '⚔️ Tiếp cận 2 hướng A (Núi Cao 1000m) & B (Đồi Trực Thăng) • 🎭 Nghi binh kéo địch • 👨‍💼 Cứu Con tin + Tài liệu mật + Kho vũ khí',
        terrain: 'jungle', terrainLabel: 'Thung lũng sông uốn lượn, Núi A & Đồi B (2400×1600)',
        weather: 'none', difficulty: '★★★★★ (TỰ DO CHIẾN THUẬT)', diffColor: 'text-cyan-300',
        briefing: 'Đội hình đổ bộ cùng lúc từ HAI HƯỚNG ĐỘC LẬP: Nhóm B (Chỉ huy, Công binh, Quân Y) đáp trực thăng tại Đồi Tây Bắc (B), còn Nhóm A (Bắn tỉa, Liên lạc) chiếm đỉnh Núi Cao 1000m phía Tây Nam (A). Bạn có thể để 1 cánh nổ súng/ném mồi nhử gây chiến quanh Cầu Gỗ & Tháp Canh để kéo quân đồn trú xuống phía Nam, mở toang đường cho cánh còn lại luồn vào Tòa nhà 25m×7.15m giải cứu Con tin, hủy Tài liệu mật, đặt C4 phá Kho vũ khí rồi rút về Bãi đáp [H]!',
        extraction: { x: 185, y: 1465, r: 85, label: 'BÃI ĐÁP [H] — NÚI A', type: 'heli' },
        requireSquadExtract: false,
        isDualFlankAB: true,
        riverPoints: [
            { x: -30, y: 545, w: 82 }, { x: 260, y: 555, w: 80 }, { x: 540, y: 610, w: 78 },
            { x: 790, y: 755, w: 82 }, { x: 960, y: 970, w: 82 }, { x: 1220, y: 1085, w: 80 },
            { x: 1580, y: 1125, w: 80 }, { x: 1960, y: 1150, w: 82 }, { x: 2440, y: 1175, w: 84 }
        ],
        shallowFord: { x: 1960, y: 1148, r: 72 },
        bridge: { cx: 795, cy: 760, angle: -0.62, length: 185, width: 64 },
        // Split insertion: [1] Leader, [3] Demo, [5] Medic at Hill B (NW); [2] Sniper, [4] Comms at Mountain A (SW)
        squadSpawns: [
            { x: 250, y: 165 },  // [1] Chỉ huy -> Hướng B (Đồi Trực Thăng)
            { x: 375, y: 1425 }, // [2] Bắn tỉa -> Hướng A (Núi Cao 1000m)
            { x: 165, y: 235 },  // [3] Công binh -> Hướng B
            { x: 465, y: 1460 }, // [4] Liên lạc -> Hướng A
            { x: 320, y: 120 }   // [5] Quân Y -> Hướng B
        ],
        floors: [
            { x: 1320, y: 95, w: 295, h: 470, color: '#3b362e', label: 'TÒA NHÀ 25m × 7.15m' },
            { x: 1350, y: 585, w: 235, h: 145, color: '#472b28', label: 'SÂN GÁC TRƯỚC' },
            { x: 1420, y: 895, w: 92, h: 92, color: '#2b2e2a', label: 'CHÂN THÁP CANH' }
        ],
        mountains: [
            { x: 135, y: 1190, rx: 115, ry: 78, label: 'VÁCH NÚI 500m' },
            { x: 655, y: 1495, rx: 130, ry: 82, label: 'ĐỈNH NÚI 1000m' }
        ],
        vantagePoints: [
            { x: 265, y: 245, r: 52, label: '⛰️ ĐỒI B (ĐỔ BỘ)' },
            { x: 335, y: 1225, r: 48, label: '⛰️ NÚI A — 500m' },
            { x: 525, y: 1335, r: 50, label: '⛰️ NÚI A — 600m' },
            { x: 390, y: 1455, r: 52, label: '⛰️ NÚI A — 1000m' },
            { x: 1466, y: 940, r: 42, label: '🗼 THÁP CANH CAO' },
            { x: 1965, y: 420, r: 46, label: '⛰️ ĐỒI QUAN SÁT ĐÔNG' }
        ],
        walls: [
            // Main 25m x 7.15m target compound with multiple entry doors + breachable rear wall
            ...boxWalls('b20', 1320, 95, 295, 470, [
                { side: 'top', start: 115, end: 185 },
                { side: 'bottom', start: 110, end: 190 },
                { side: 'left', start: 175, end: 235 },
                { side: 'right', start: 290, end: 360 }
            ]),
            // Breachable weak wall on East side of building (creative flank entry!)
            { id: 'weak20_e', x1: 1615, y1: 180, x2: 1615, y2: 265, type: 'weak_wall' },
            // Interior partitions matching the sketch's 3-room layout
            { id: 'int20_1', x1: 1320, y1: 235, x2: 1525, y2: 235, type: 'wall' },
            { id: 'int20_2', x1: 1320, y1: 390, x2: 1525, y2: 390, type: 'wall' },
            // Courtyard sandbags & tactical cover around bridge/watchtower
            { id: 'sb20_1', x1: 1350, y1: 730, x2: 1585, y2: 730, type: 'sandbag' },
            { id: 'sb20_2', x1: 965, y1: 715, x2: 1015, y2: 815, type: 'sandbag' },
            { id: 'sb20_3', x1: 1210, y1: 905, x2: 1325, y2: 905, type: 'sandbag' },
            { id: 'sb20_4', x1: 1730, y1: 690, x2: 1850, y2: 690, type: 'sandbag' },
            { id: 'sb20_5', x1: 580, y1: 1220, x2: 710, y2: 1220, type: 'sandbag' }
        ],
        coverZones: [
            // Northwest woods near Hill B
            { x: 565, y: 415, r: 62 }, { x: 855, y: 295, r: 58 }, { x: 965, y: 475, r: 52 },
            // Green hedge right alongside the West wall of the 25m building (from sketch!)
            { x: 1278, y: 310, r: 34, style: 'hedge' }, { x: 1278, y: 385, r: 34, style: 'hedge' }, { x: 1278, y: 465, r: 34, style: 'hedge' },
            // Central grove between river & building
            { x: 1120, y: 565, r: 64 }, { x: 1250, y: 845, r: 46 }, { x: 1625, y: 825, r: 58 },
            // East dense forest (for wide stealth flanking!)
            { x: 1995, y: 585, r: 68 }, { x: 2045, y: 895, r: 72 }, { x: 1845, y: 255, r: 56 },
            // Riverbank & South Mountain A dense bushes (from sketch!)
            { x: 340, y: 785, r: 68 }, { x: 705, y: 1030, r: 54 }, { x: 1485, y: 1265, r: 58 }, { x: 2060, y: 1315, r: 56 },
            { x: 350, y: 1170, r: 52 }, { x: 760, y: 1265, r: 60 }, { x: 990, y: 1415, r: 66 }, { x: 210, y: 1300, r: 50 }
        ],
        barrels: [
            { id: 'brl20_1', x: 1380, y: 660 }, { id: 'brl20_2', x: 1140, y: 770 },
            { id: 'brl20_3', x: 1540, y: 940 }, { id: 'brl20_4', x: 1750, y: 465 },
            { id: 'brl20_5', x: 930, y: 240 }
        ],
        tunnels: [
            { id: 'tun20_1', ax: 640, ay: 1150, bx: 1775, by: 765, label: 'HANG XUYÊN SÔNG' }
        ],
        cameras: [
            { id: 'cam20_1', x: 1320, y: 565, baseAngle: Math.PI * 0.72, sweep: 0.7, range: 235, fov: 0.9, speed: 0.55 },
            { id: 'cam20_2', x: 1615, y: 95, baseAngle: Math.PI * 0.2, sweep: 0.65, range: 230, fov: 0.9, speed: 0.6 }
        ],
        lasers: [], breakers: [],
        hostages: [
            { id: 'h20_1', label: 'CON TIN QUAN TRỌNG', x: 1455, y: 312 }
        ],
        intels: [
            { id: 'int20_1', label: 'TÀI LIỆU MẬT', x: 1455, y: 160 }
        ],
        c4Targets: [
            { id: 'c4_20_1', label: 'KHO VŨ KHÍ', x: 1455, y: 480 }
        ],
        enemies: [
            // Northern flank patrol (blocking Hill B approach)
            { id: 'e20_n1', role: 'rifle', x: 1060, y: 135, hp: 95, visionRange: 235, fov: 1.15, patrol: [{ x: 1000, y: 135 }, { x: 1240, y: 175 }], lookAngle: Math.PI },
            { id: 'e20_n2', role: 'rifle', x: 1085, y: 265, hp: 95, visionRange: 230, fov: 1.15, patrol: [{ x: 1050, y: 245 }, { x: 1160, y: 380 }], lookAngle: Math.PI },
            { id: 'e20_n3', role: 'officer', x: 1155, y: 415, hp: 110, visionRange: 240, fov: 1.2, patrol: [{ x: 1120, y: 365 }, { x: 1190, y: 470 }], lookAngle: Math.PI },
            // East flank guards
            { id: 'e20_e1', role: 'rifle', x: 1790, y: 155, hp: 95, visionRange: 235, fov: 1.15, patrol: [{ x: 1740, y: 155 }, { x: 1960, y: 230 }], lookAngle: 0.4 },
            { id: 'e20_e2', role: 'heavy', x: 1865, y: 345, hp: 190, visionRange: 225, fov: 1.1, patrol: [{ x: 1820, y: 320 }, { x: 2050, y: 375 }], lookAngle: Math.PI / 2 },
            { id: 'e20_e3', role: 'rifle', x: 1935, y: 745, hp: 95, visionRange: 235, fov: 1.15, patrol: [{ x: 1860, y: 720 }, { x: 2140, y: 790 }], lookAngle: Math.PI },
            // Front Red Courtyard Garrison (3 guards — pullable via diversion!)
            { id: 'e20_c1', role: 'rifle', x: 1410, y: 625, hp: 100, visionRange: 235, fov: 1.2, patrol: [{ x: 1390, y: 620 }, { x: 1525, y: 620 }], lookAngle: Math.PI / 2 },
            { id: 'e20_c2', role: 'heavy', x: 1495, y: 675, hp: 195, visionRange: 225, fov: 1.15, patrol: [{ x: 1405, y: 685 }, { x: 1545, y: 685 }], lookAngle: Math.PI / 2 },
            { id: 'e20_c3', role: 'rifle', x: 1445, y: 655, hp: 100, visionRange: 235, fov: 1.2, patrol: [{ x: 1445, y: 655 }, { x: 1445, y: 750 }], lookAngle: Math.PI / 2 },
            // Bridge & Mid-Valley patrols (ideal targets for Team A diversion!)
            { id: 'e20_m1', role: 'rifle', x: 1045, y: 725, hp: 95, visionRange: 240, fov: 1.15, patrol: [{ x: 960, y: 710 }, { x: 1185, y: 785 }], lookAngle: Math.PI },
            { id: 'e20_m2', role: 'rifle', x: 1185, y: 845, hp: 95, visionRange: 235, fov: 1.15, patrol: [{ x: 1060, y: 830 }, { x: 1290, y: 895 }], lookAngle: Math.PI },
            // Watchtower Sniper + 2 Base Guards (from sketch!)
            { id: 'e20_wt_sn', role: 'sniper', x: 1466, y: 940, hp: 105, visionRange: 420, fov: 0.95, patrol: [{ x: 1466, y: 940 }], lookAngle: Math.PI * 0.85 },
            { id: 'e20_wt1', role: 'rifle', x: 1535, y: 995, hp: 95, visionRange: 230, fov: 1.15, patrol: [{ x: 1510, y: 970 }, { x: 1650, y: 1015 }], lookAngle: Math.PI / 2 },
            { id: 'e20_wt2', role: 'rifle', x: 1615, y: 920, hp: 95, visionRange: 230, fov: 1.15, patrol: [{ x: 1580, y: 880 }, { x: 1715, y: 955 }], lookAngle: 0 },
            // Building Boss / Commander guarding inner rooms
            { id: 'boss_20', role: 'boss', isBoss: true, name: 'CHỈ HUY CĂN CỨ', x: 1545, y: 465, hp: 280, visionRange: 255, fov: 1.25, patrol: [{ x: 1545, y: 465 }, { x: 1545, y: 280 }], lookAngle: Math.PI }
        ]
    },

    // OP-21 ĐẶC CÔNG HÀ GIANG 1979 — PHÁ HỦY RADAR PHẢN PHÁO (ASYMMETRIC HISTORICAL STEALTH)
    {
        id: 21, code: 'OP-21', baseReward: 1950, fogOfWar: true,
        historical1979: true,
        worldW: 2600, worldH: 1600,
        name: 'PHÁ RADAR PHẢN PHÁO CỦA QUÂN PLB',
        inspiration: '🎬 Kịch bản hư cấu • ⛰️ Cao nguyên đá tai mèo ban đêm • 📡 Phá 2 Radar phản pháo quân PLB • ⚠️ Trang bị ta yếu hơn địch (Không UAV/CAS/NVG)',
        terrain: 'karst1979', terrainLabel: 'Cao nguyên đá tai mèo biên giới (3000×1850)',
        weather: 'night', difficulty: '★★★★★ (BẤT ĐỐI XỨNG)', diffColor: 'text-red-400',
        briefing: 'KỊCH BẢN HƯ CẤU: Trong đêm sương mù trên cao nguyên đá tai mèo, phân đội đặc nhiệm được lệnh bí mật vượt suối biên giới luồn sâu vào trận địa quân PLB để phá hủy 2 TRẠM RADAR PHẢN PHÁO đang chỉ điểm nã pháo. LƯU Ý BẤT ĐỐI XỨNG: Trang bị của ta yếu hơn địch (không có UAV, Không kích A-10 hay Kính nhìn đêm, giáp mỏng và tầm bắn ngắn hơn) nhưng đội luồn rừng cực nhanh — hãy tận dụng bóng đêm, hang đá ngầm, bụi rậm, hạ gục lén, nhặt súng địch, đặt C4 phá 2 Radar rồi rút toàn đội về Điểm Tập Kết Biên Giới!',
        extraction: { x: 260, y: 1440, r: 90, label: 'ĐIỂM TẬP KẾT BIÊN GIỚI', type: 'apc' },
        requireSquadExtract: true,
        riverPoints: [
            { x: -30, y: 1090, w: 72 }, { x: 380, y: 1120, w: 70 }, { x: 820, y: 1040, w: 72 },
            { x: 1280, y: 1110, w: 74 }, { x: 1760, y: 1030, w: 72 }, { x: 2220, y: 1080, w: 74 }, { x: 2640, y: 1060, w: 76 }
        ],
        shallowFord: { x: 1760, y: 1035, r: 74 },
        bridge: { cx: 1280, cy: 1108, angle: 0.08, length: 165, width: 58 },
        squadSpawns: [
            { x: 220, y: 1410 }, { x: 280, y: 1400 }, { x: 335, y: 1435 },
            { x: 255, y: 1475 }, { x: 315, y: 1485 }
        ],
        floors: [
            { x: 520, y: 210, w: 360, h: 270, color: '#2b2c25', label: 'TRẬN ĐỊA RADAR TÂY' },
            { x: 1720, y: 210, w: 360, h: 270, color: '#2b2c25', label: 'TRẬN ĐỊA RADAR ĐÔNG' },
            { x: 1110, y: 310, w: 380, h: 240, color: '#262520', label: 'HẦM CHỈ HUY PHÁO BINH PLB' },
            { x: 1160, y: 740, w: 280, h: 150, color: '#292922', label: 'TRẠM GÁC CẦU SUỐI' }
        ],
        mountains: [
            { x: 240, y: 690, rx: 145, ry: 95, r: 120, label: 'NÚI ĐÁ TAI MÈO TÂY' },
            { x: 960, y: 610, rx: 115, ry: 80, r: 96, label: 'VÁCH ĐÁ GIỮA' },
            { x: 1640, y: 610, rx: 115, ry: 80, r: 96, label: 'VÁCH ĐÁ ĐÔNG' },
            { x: 2360, y: 680, rx: 145, ry: 95, r: 120, label: 'ĐỈNH ĐÁ BIÊN GIỚI' }
        ],
        vantagePoints: [
            { x: 430, y: 840, r: 46, label: '⛰️ MỎM ĐÁ TAI MÈO NAM' },
            { x: 960, y: 470, r: 44, label: '🗼 CHÒI CANH TÂY' },
            { x: 1640, y: 470, r: 44, label: '🗼 CHÒI CANH ĐÔNG' },
            { x: 2150, y: 820, r: 46, label: '⛰️ ĐỈNH 1509 QUAN SÁT' }
        ],
        walls: [
            ...boxWalls('rad21_w', 520, 210, 360, 270, [
                { side: 'bottom', start: 130, end: 230 },
                { side: 'right', start: 95, end: 175 }
            ]),
            { id: 'weak21_w', x1: 520, y1: 300, x2: 520, y2: 390, type: 'weak_wall' },
            ...boxWalls('rad21_e', 1720, 210, 360, 270, [
                { side: 'bottom', start: 130, end: 230 },
                { side: 'left', start: 95, end: 175 }
            ]),
            { id: 'weak21_e', x1: 2080, y1: 300, x2: 2080, y2: 390, type: 'weak_wall' },
            ...boxWalls('hq21', 1110, 310, 380, 240, [
                { side: 'bottom', start: 140, end: 240 },
                { side: 'left', start: 80, end: 160 },
                { side: 'right', start: 80, end: 160 }
            ]),
            // Trenches & sandbag emplacements
            { id: 'sb21_1', x1: 1180, y1: 930, x2: 1380, y2: 930, type: 'sandbag' },
            { id: 'sb21_2', x1: 620, y1: 560, x2: 780, y2: 560, type: 'sandbag' },
            { id: 'sb21_3', x1: 1820, y1: 560, x2: 1980, y2: 560, type: 'sandbag' },
            { id: 'sb21_4', x1: 1210, y1: 630, x2: 1390, y2: 630, type: 'sandbag' }
        ],
        coverZones: [
            { x: 460, y: 1320, r: 58, style: 'darkbush' }, { x: 760, y: 1280, r: 62, style: 'darkbush' },
            { x: 1040, y: 1300, r: 58, style: 'darkbush' }, { x: 1560, y: 1270, r: 64, style: 'darkbush' },
            { x: 1960, y: 1240, r: 62, style: 'darkbush' }, { x: 640, y: 860, r: 60, style: 'darkbush' },
            { x: 880, y: 830, r: 56, style: 'darkbush' }, { x: 1580, y: 840, r: 60, style: 'darkbush' },
            { x: 1920, y: 850, r: 62, style: 'darkbush' }, { x: 390, y: 470, r: 56, style: 'darkbush' },
            { x: 2210, y: 470, r: 56, style: 'darkbush' }, { x: 1300, y: 170, r: 54, style: 'darkbush' }
        ],
        tunnels: [
            { id: 'tun21_w', ax: 560, ay: 1210, bx: 450, by: 540, label: 'HANG ĐÁ XUYÊN NÚI TÂY' },
            { id: 'tun21_e', ax: 2040, ay: 1210, bx: 2180, by: 540, label: 'HANG ĐÁ XUYÊN NÚI ĐÔNG' }
        ],
        barrels: [
            { id: 'brl21_1', x: 700, y: 440 }, { id: 'brl21_2', x: 1900, y: 440 },
            { id: 'brl21_3', x: 1300, y: 810 }, { id: 'brl21_4', x: 1200, y: 470 },
            { id: 'brl21_5', x: 1400, y: 470 }
        ],
        cameras: [], lasers: [],
        breakers: [
            { id: 'brk21_1', x: 1300, y: 380, label: 'MÁY PHÁT ĐIỆN TRẬN ĐỊA', required: false }
        ],
        hostages: [],
        intels: [
            { id: 'int21_1', label: 'BẢN ĐỒ TỌA ĐỘ PHÁO BINH', x: 1300, y: 430 }
        ],
        c4Targets: [
            { id: 'c4_21_w', label: 'RADAR PHẢN PHÁO TÂY', x: 700, y: 325 },
            { id: 'c4_21_e', label: 'RADAR PHẢN PHÁO ĐÔNG', x: 1900, y: 325 }
        ],
        enemies: [
            // Bridge & Riverbank outpost guards
            { id: 'e21_b1', role: 'rifle', x: 1220, y: 900, hp: 110, visionRange: 245, fov: 1.2, patrol: [{ x: 1180, y: 900 }, { x: 1380, y: 900 }], lookAngle: Math.PI / 2 },
            { id: 'e21_b2', role: 'heavy', x: 1340, y: 820, hp: 215, visionRange: 235, fov: 1.15, patrol: [{ x: 1240, y: 820 }, { x: 1410, y: 820 }], lookAngle: Math.PI / 2 },
            { id: 'e21_b3', role: 'rifle', x: 1760, y: 900, hp: 110, visionRange: 245, fov: 1.2, patrol: [{ x: 1680, y: 890 }, { x: 1880, y: 910 }], lookAngle: Math.PI / 2 },
            { id: 'e21_b4', role: 'rifle', x: 780, y: 900, hp: 110, visionRange: 245, fov: 1.2, patrol: [{ x: 680, y: 900 }, { x: 920, y: 900 }], lookAngle: Math.PI / 2 },
            // Watchtower snipers
            { id: 'e21_sn1', role: 'sniper', x: 960, y: 470, hp: 110, visionRange: 420, fov: 1.0, patrol: [{ x: 960, y: 470 }], lookAngle: Math.PI * 0.72 },
            { id: 'e21_sn2', role: 'sniper', x: 1640, y: 470, hp: 110, visionRange: 420, fov: 1.0, patrol: [{ x: 1640, y: 470 }], lookAngle: Math.PI * 0.28 },
            // West Counter-Battery Radar Garrison
            { id: 'e21_w1', role: 'heavy', x: 660, y: 520, hp: 215, visionRange: 240, fov: 1.15, patrol: [{ x: 580, y: 520 }, { x: 820, y: 520 }], lookAngle: Math.PI / 2 },
            { id: 'e21_w2', role: 'rifle', x: 620, y: 340, hp: 115, visionRange: 240, fov: 1.2, patrol: [{ x: 580, y: 280 }, { x: 810, y: 410 }], lookAngle: 0 },
            { id: 'e21_w3', role: 'officer', x: 790, y: 285, hp: 125, visionRange: 250, fov: 1.2, patrol: [{ x: 760, y: 265 }, { x: 820, y: 380 }], lookAngle: Math.PI },
            { id: 'e21_w4', role: 'at', x: 455, y: 345, hp: 135, visionRange: 270, fov: 1.15, patrol: [{ x: 455, y: 260 }, { x: 455, y: 440 }], lookAngle: Math.PI },
            // East Counter-Battery Radar Garrison
            { id: 'e21_e1', role: 'heavy', x: 1940, y: 520, hp: 215, visionRange: 240, fov: 1.15, patrol: [{ x: 1780, y: 520 }, { x: 2020, y: 520 }], lookAngle: Math.PI / 2 },
            { id: 'e21_e2', role: 'rifle', x: 1830, y: 340, hp: 115, visionRange: 240, fov: 1.2, patrol: [{ x: 1790, y: 280 }, { x: 2010, y: 410 }], lookAngle: Math.PI },
            { id: 'e21_e3', role: 'officer', x: 1990, y: 285, hp: 125, visionRange: 250, fov: 1.2, patrol: [{ x: 1960, y: 265 }, { x: 2020, y: 380 }], lookAngle: 0 },
            { id: 'e21_e4', role: 'at', x: 2145, y: 345, hp: 135, visionRange: 270, fov: 1.15, patrol: [{ x: 2145, y: 260 }, { x: 2145, y: 440 }], lookAngle: 0 },
            // Artillery Command Bunker Garrison & Commander
            { id: 'e21_h1', role: 'rifle', x: 1200, y: 600, hp: 115, visionRange: 245, fov: 1.2, patrol: [{ x: 1140, y: 600 }, { x: 1460, y: 600 }], lookAngle: Math.PI / 2 },
            { id: 'e21_h2', role: 'heavy', x: 1380, y: 495, hp: 220, visionRange: 240, fov: 1.15, patrol: [{ x: 1180, y: 495 }, { x: 1420, y: 495 }], lookAngle: Math.PI / 2 },
            { id: 'boss_21', role: 'boss', isBoss: true, name: 'CHỈ HUY TRẬN ĐỊA PHÁO', x: 1300, y: 350, hp: 340, visionRange: 265, fov: 1.25, patrol: [{ x: 1200, y: 350 }, { x: 1400, y: 350 }], lookAngle: Math.PI / 2 }
        ]
    },

    // OP-22 ANTONOV 2022 — ĐỔ BỘ TỪ BELARUS (PHE NGA / VDV TẤN CÔNG SÂN BAY)
    {
        id: 22, code: 'OP-22', samDoctrine: 'ru_soviet', baseReward: 1850, fogOfWar: false,
        alliedApcSpawn: { x: 340, y: 230 },
        worldW: 2800, worldH: 1700,
        name: 'ANTONOV 2022: ĐỔ BỘ TỪ BELARUS',
        inspiration: '🚁 Phe Nga (VDV) tiếp cận từ hướng Belarus • ✈️ Sân bay Antonov siêu rộng (2800×1700) • 🚙 Có Xe Bọc Thép BMD-4 • 🗼 Chiếm Đài ATC & Phá Phòng không',
        terrain: 'airfield', terrainLabel: 'Sân bay Quốc tế Antonov / Hostomel (2800×1700)',
        weather: 'none', difficulty: '★★★★★ (TỔNG LỰC)', diffColor: 'text-red-400',
        briefing: 'Ngày 24/02/2022 — Vào vai lực lượng đổ bộ đường không Nga (VDV) tiếp cận Sân bay Antonov (Hostomel) từ hướng Bắc Belarus cùng Xe Bọc Thép BMD-4 [6]. Sân bay rộng lớn được phòng thủ chặt chẽ dọc Nhà chứa An-225, Nhà ga hàng hóa, Đài không lưu ATC và đường băng chính! Nhiệm vụ: Chiếm quyền kiểm soát Đài không lưu ATC, đặt C4 phá hủy 2 Trận địa Phòng không sân bay, hạ Chỉ huy phòng thủ rồi tập kết kiểm soát Đường băng chính!',
        extraction: { x: 1430, y: 1160, r: 105, label: 'ĐƯỜNG BĂNG CHÍNH ANTONOV', type: 'heli' },
        requireSquadExtract: false,
        squadSpawns: [
            { x: 180, y: 190 }, { x: 245, y: 170 }, { x: 260, y: 240 },
            { x: 195, y: 265 }, { x: 145, y: 230 }
        ],
        floors: [
            { x: 640, y: 260, w: 460, h: 320, color: '#34393e', label: 'NHÀ CHỨA MÁY BAY AN-225 MRIYA' },
            { x: 1320, y: 270, w: 380, h: 270, color: '#33363b', label: 'NHÀ GA HÀNG HÓA' },
            { x: 1860, y: 290, w: 280, h: 240, color: '#2f343a', label: 'KHU ĐÀI KHÔNG LƯU (ATC)' },
            { x: 680, y: 660, w: 240, h: 145, color: '#38342e', label: 'KHO NHIÊN LIỆU SÂN BAY' },
            { x: 1860, y: 650, w: 260, h: 155, color: '#323632', label: 'DOANH TRẠI VỆ BINH' }
        ],
        mountains: [
            { x: 240, y: 820, rx: 120, ry: 80, r: 98, label: 'GÒ ĐẤT RỪNG TÂY' },
            { x: 2560, y: 780, rx: 125, ry: 85, r: 102, label: 'GÒ ĐẤT ĐÔNG' }
        ],
        vantagePoints: [
            { x: 2000, y: 410, r: 46, label: '🗼 ĐÀI KHÔNG LƯU ATC' },
            { x: 470, y: 440, r: 46, label: '🗼 CHÒI CANH TÂY BẮC' },
            { x: 2360, y: 440, r: 46, label: '🗼 CHÒI CANH ĐÔNG BẮC' },
            { x: 1430, y: 1450, r: 48, label: '⛰️ ĐỒI QUAN SÁT NAM ĐƯỜNG BĂNG' }
        ],
        walls: [
            ...boxWalls('h225_22', 640, 260, 460, 320, [
                { side: 'bottom', start: 160, end: 300 },
                { side: 'left', start: 110, end: 210 },
                { side: 'right', start: 110, end: 210 }
            ]),
            { id: 'weak22_h', x1: 800, y1: 260, x2: 920, y2: 260, type: 'weak_wall' },
            ...boxWalls('term_22', 1320, 270, 380, 270, [
                { side: 'bottom', start: 130, end: 250 },
                { side: 'left', start: 90, end: 180 },
                { side: 'right', start: 90, end: 180 }
            ]),
            ...boxWalls('atc_22', 1860, 290, 280, 240, [
                { side: 'bottom', start: 95, end: 185 },
                { side: 'left', start: 80, end: 160 }
            ]),
            // Perimeter barbed-wire fences & HESCO sandbag barricades along taxiways
            { id: 'f22_n1', x1: 540, y1: 185, x2: 1220, y2: 185, type: 'fence' },
            { id: 'f22_n2', x1: 1580, y1: 185, x2: 2320, y2: 185, type: 'fence' },
            { id: 'sb22_1', x1: 720, y1: 890, x2: 880, y2: 890, type: 'sandbag' },
            { id: 'sb22_2', x1: 1340, y1: 890, x2: 1520, y2: 890, type: 'sandbag' },
            { id: 'sb22_3', x1: 1960, y1: 890, x2: 2120, y2: 890, type: 'sandbag' },
            { id: 'sb22_4', x1: 1150, y1: 420, x2: 1150, y2: 540, type: 'sandbag' },
            { id: 'sb22_5', x1: 1760, y1: 420, x2: 1760, y2: 540, type: 'sandbag' }
        ],
        coverZones: [
            { x: 420, y: 260, r: 58 }, { x: 350, y: 580, r: 64 }, { x: 480, y: 740, r: 58 },
            { x: 1180, y: 220, r: 54 }, { x: 1740, y: 220, r: 54 }, { x: 2440, y: 280, r: 64 },
            { x: 2480, y: 600, r: 62 }, { x: 360, y: 1410, r: 66 }, { x: 960, y: 1440, r: 62 },
            { x: 1920, y: 1440, r: 64 }, { x: 2420, y: 1410, r: 66 }, { x: 1140, y: 740, r: 48, style: 'crates' },
            { x: 1620, y: 740, r: 48, style: 'crates' }
        ],
        tunnels: [
            { id: 'tun22_1', ax: 520, ay: 680, bx: 1020, by: 740, label: 'HẦM KỸ THUẬT NHIÊN LIỆU' },
            { id: 'tun22_2', ax: 1680, ay: 720, bx: 2040, by: 560, label: 'HẦM CÁP ĐÀI ATC' }
        ],
        barrels: [
            { id: 'brl22_1', x: 740, y: 720 }, { id: 'brl22_2', x: 860, y: 720 },
            { id: 'brl22_3', x: 1240, y: 580 }, { id: 'brl22_4', x: 1780, y: 610 },
            { id: 'brl22_5', x: 1430, y: 980 }, { id: 'brl22_6', x: 2180, y: 740 }
        ],
        cameras: [
            { id: 'cam22_1', x: 640, y: 580, baseAngle: Math.PI * 0.75, sweep: 0.75, range: 240, fov: 0.9, speed: 0.55 },
            { id: 'cam22_2', x: 1860, y: 530, baseAngle: Math.PI * 0.65, sweep: 0.75, range: 245, fov: 0.9, speed: 0.6 }
        ],
        lasers: [], breakers: [], hostages: [],
        intels: [
            { id: 'int22_atc', label: 'HỆ THỐNG ĐÀI KHÔNG LƯU ATC', x: 2000, y: 380 }
        ],
        c4Targets: [
            { id: 'c4_22_aa1', label: 'TRẬN ĐỊA PHÒNG KHÔNG TÂY', x: 870, y: 420 },
            { id: 'c4_22_aa2', label: 'TRẬN ĐỊA PHÒNG KHÔNG NAM', x: 1430, y: 1380 }
        ],
        enemies: [
            // Hangar An-225 defenders
            { id: 'e22_h1', role: 'heavy', x: 820, y: 510, hp: 205, visionRange: 235, fov: 1.15, patrol: [{ x: 720, y: 510 }, { x: 1020, y: 510 }], lookAngle: Math.PI / 2 },
            { id: 'e22_h2', role: 'rifle', x: 960, y: 360, hp: 105, visionRange: 240, fov: 1.2, patrol: [{ x: 740, y: 340 }, { x: 1030, y: 380 }], lookAngle: Math.PI },
            { id: 'e22_h3', role: 'at', x: 615, y: 635, hp: 130, visionRange: 280, fov: 1.15, patrol: [{ x: 580, y: 635 }, { x: 710, y: 635 }], lookAngle: Math.PI },
            // Cargo Terminal & Central Apron defenders
            { id: 'e22_t1', role: 'rifle', x: 1440, y: 410, hp: 105, visionRange: 240, fov: 1.2, patrol: [{ x: 1380, y: 360 }, { x: 1620, y: 460 }], lookAngle: Math.PI / 2 },
            { id: 'e22_t2', role: 'officer', x: 1580, y: 340, hp: 120, visionRange: 250, fov: 1.2, patrol: [{ x: 1520, y: 340 }, { x: 1640, y: 340 }], lookAngle: Math.PI },
            { id: 'e22_t3', role: 'heavy', x: 1430, y: 840, hp: 205, visionRange: 235, fov: 1.15, patrol: [{ x: 1320, y: 840 }, { x: 1540, y: 840 }], lookAngle: -Math.PI / 2 },
            // ATC Tower & East Barracks defenders
            { id: 'e22_a1', role: 'sniper', x: 2000, y: 410, hp: 105, visionRange: 440, fov: 1.0, patrol: [{ x: 2000, y: 410 }], lookAngle: Math.PI * 0.8 },
            { id: 'e22_a2', role: 'rifle', x: 1940, y: 600, hp: 105, visionRange: 240, fov: 1.2, patrol: [{ x: 1860, y: 600 }, { x: 2120, y: 600 }], lookAngle: Math.PI },
            { id: 'e22_a3', role: 'at', x: 2180, y: 520, hp: 130, visionRange: 280, fov: 1.2, patrol: [{ x: 2180, y: 420 }, { x: 2180, y: 660 }], lookAngle: 0 },
            // Runway Patrol + Enemy APC + Commander
            { id: 'e22_apc1', role: 'apc', x: 1520, y: 1160, hp: 520, visionRange: 300, fov: 1.2, patrol: [{ x: 860, y: 1160 }, { x: 2060, y: 1160 }], lookAngle: Math.PI },
            { id: 'e22_r1', role: 'rifle', x: 1340, y: 1340, hp: 105, visionRange: 245, fov: 1.2, patrol: [{ x: 1220, y: 1340 }, { x: 1580, y: 1340 }], lookAngle: -Math.PI / 2 },
            { id: 'e22_r2', role: 'sniper', x: 1430, y: 1450, hp: 105, visionRange: 430, fov: 1.0, patrol: [{ x: 1430, y: 1450 }], lookAngle: -Math.PI / 2 },
            { id: 'boss_22', role: 'boss', isBoss: true, name: 'CHỈ HUY PHÒNG THỦ SÂN BAY', x: 1990, y: 720, hp: 350, visionRange: 265, fov: 1.25, patrol: [{ x: 1900, y: 720 }, { x: 2080, y: 720 }], lookAngle: Math.PI }
        ]
    },

    // OP-23 ANTONOV 2022 — PHÒNG THỦ SÂN BAY (PHE UKRAINE — CHẾ ĐỘ PHÒNG THỦ 9 NGƯỜI + BỌC THÉP)
    {
        id: 23, code: 'OP-23', baseReward: 1900, fogOfWar: false,
        isDefense: true, defenseType: 'survive', waveInterval: 21, hasBreachAt: true,
        alliedApcSpawn: { x: 1430, y: 810 },
        worldW: 2800, worldH: 1700,
        name: 'ANTONOV 2022: PHÒNG THỦ SÂN BAY',
        inspiration: '🛡️ Phe Ukraine cố thủ Sân bay Antonov (tối đa 23 thành viên + Tổ Tải Đạn + Bọc thép [0]) • ⏱️ Cầm cự 3 / 5 / 7 phút • 🚁 Đẩy lùi các đợt đổ bộ VDV Nga không giới hạn',
        terrain: 'airfield', terrainLabel: 'Sân bay Quốc tế Antonov / Hostomel (2800×1700)',
        weather: 'none', difficulty: '★★★★★ (PHÒNG THỦ)', diffColor: 'text-amber-400',
        briefing: 'Ngày 24/02/2022 — Vào vai lực lượng Vệ binh & Đặc nhiệm Ukraine cố thủ Sân bay Antonov trước các đợt đổ bộ đường không VDV dồn dập từ hướng Bắc Belarus! Triển khai tối đa 9 chiến sĩ cùng Xe Bọc Thép BTR-4 [0], chiếm Đài không lưu ATC, Nhà chứa An-225, Nhà ga hàng hóa và tuyến bao cát đường băng — cầm cự đủ 3 / 5 / 7 phút cho tới khi Lữ đoàn Phản công Ukraine tiến tới giải vây!',
        extraction: { x: 1430, y: 660, r: 105, label: 'TRUNG TÂM SÂN BAY ANTONOV', type: 'heli' },
        requireSquadExtract: false,
        waveSpawns: [
            { x: 220, y: 140, dir: 'BELARUS TÂY BẮC' },
            { x: 1430, y: 95, dir: 'BELARUS CHÍNH BẮC' },
            { x: 2580, y: 140, dir: 'BELARUS ĐÔNG BẮC' },
            { x: 160, y: 1160, dir: 'ĐẦU ĐƯỜNG BĂNG TÂY' },
            { x: 2640, y: 1160, dir: 'ĐẦU ĐƯỜNG BĂNG ĐÔNG' }
        ],
        squadSpawns: [
            { x: 1430, y: 580 }, { x: 870, y: 510 }, { x: 2000, y: 410 },
            { x: 1180, y: 660 }, { x: 1680, y: 660 }, { x: 820, y: 840 },
            { x: 1430, y: 940 }, { x: 2040, y: 840 }, { x: 1500, y: 420 }
        ],
        floors: [
            { x: 640, y: 260, w: 460, h: 320, color: '#34393e', label: 'NHÀ CHỨA MÁY BAY AN-225 MRIYA' },
            { x: 1320, y: 270, w: 380, h: 270, color: '#33363b', label: 'NHÀ GA HÀNG HÓA' },
            { x: 1860, y: 290, w: 280, h: 240, color: '#2f343a', label: 'KHU ĐÀI KHÔNG LƯU (ATC)' },
            { x: 680, y: 660, w: 240, h: 145, color: '#38342e', label: 'KHO NHIÊN LIỆU SÂN BAY' },
            { x: 1860, y: 650, w: 260, h: 155, color: '#323632', label: 'DOANH TRẠI VỆ BINH' }
        ],
        mountains: [
            { x: 240, y: 820, rx: 120, ry: 80, r: 98, label: 'GÒ ĐẤT RỪNG TÂY' },
            { x: 2560, y: 780, rx: 125, ry: 85, r: 102, label: 'GÒ ĐẤT ĐÔNG' }
        ],
        vantagePoints: [
            { x: 2000, y: 410, r: 46, label: '🗼 ĐÀI KHÔNG LƯU ATC' },
            { x: 470, y: 440, r: 46, label: '🗼 CHÒI CANH TÂY BẮC' },
            { x: 2360, y: 440, r: 46, label: '🗼 CHÒI CANH ĐÔNG BẮC' },
            { x: 1430, y: 1450, r: 48, label: '⛰️ ĐỒI QUAN SÁT NAM' }
        ],
        walls: [
            ...boxWalls('h225_23', 640, 260, 460, 320, [
                { side: 'bottom', start: 160, end: 300 },
                { side: 'left', start: 110, end: 210 },
                { side: 'right', start: 110, end: 210 }
            ]),
            { id: 'weak23_h', x1: 800, y1: 260, x2: 920, y2: 260, type: 'weak_wall' },
            ...boxWalls('term_23', 1320, 270, 380, 270, [
                { side: 'bottom', start: 130, end: 250 },
                { side: 'left', start: 90, end: 180 },
                { side: 'right', start: 90, end: 180 }
            ]),
            { id: 'weak23_t', x1: 1450, y1: 270, x2: 1570, y2: 270, type: 'weak_wall' },
            ...boxWalls('atc_23', 1860, 290, 280, 240, [
                { side: 'bottom', start: 95, end: 185 },
                { side: 'left', start: 80, end: 160 }
            ]),
            { id: 'sb23_1', x1: 720, y1: 890, x2: 880, y2: 890, type: 'sandbag' },
            { id: 'sb23_2', x1: 1340, y1: 890, x2: 1520, y2: 890, type: 'sandbag' },
            { id: 'sb23_3', x1: 1960, y1: 890, x2: 2120, y2: 890, type: 'sandbag' },
            { id: 'sb23_4', x1: 1150, y1: 420, x2: 1150, y2: 540, type: 'sandbag' },
            { id: 'sb23_5', x1: 1760, y1: 420, x2: 1760, y2: 540, type: 'sandbag' }
        ],
        coverZones: [
            { x: 420, y: 260, r: 58 }, { x: 350, y: 580, r: 64 }, { x: 480, y: 740, r: 58 },
            { x: 1180, y: 220, r: 54 }, { x: 1740, y: 220, r: 54 }, { x: 2440, y: 280, r: 64 },
            { x: 2480, y: 600, r: 62 }, { x: 360, y: 1410, r: 66 }, { x: 960, y: 1440, r: 62 },
            { x: 1920, y: 1440, r: 64 }, { x: 2420, y: 1410, r: 66 }
        ],
        tunnels: [
            { id: 'tun23_1', ax: 520, ay: 680, bx: 1020, by: 740, label: 'HẦM KỸ THUẬT NHIÊN LIỆU' },
            { id: 'tun23_2', ax: 1680, ay: 720, bx: 2040, by: 560, label: 'HẦM CÁP ĐÀI ATC' }
        ],
        barrels: [
            { id: 'brl23_1', x: 740, y: 720 }, { id: 'brl23_2', x: 860, y: 720 },
            { id: 'brl23_3', x: 1240, y: 580 }, { id: 'brl23_4', x: 1780, y: 610 },
            { id: 'brl23_5', x: 1430, y: 980 }, { id: 'brl23_6', x: 2180, y: 740 }
        ],
        cameras: [], lasers: [], breakers: [], hostages: [], intels: [], c4Targets: [],
        enemies: [
            // First VDV air-assault vanguard approaching from Belarus (North & Runway ends)
            { id: 'e23_v1', role: 'rifle', x: 280, y: 160, hp: 105, visionRange: 250, fov: 1.2, patrol: [{ x: 280, y: 160 }, { x: 820, y: 420 }], lookAngle: 0.4 },
            { id: 'e23_v2', role: 'at', x: 1430, y: 110, hp: 130, visionRange: 290, fov: 1.2, patrol: [{ x: 1430, y: 110 }, { x: 1430, y: 340 }], lookAngle: Math.PI / 2 },
            { id: 'e23_v3', role: 'heavy', x: 2520, y: 160, hp: 205, visionRange: 240, fov: 1.2, patrol: [{ x: 2520, y: 160 }, { x: 2040, y: 420 }], lookAngle: Math.PI - 0.4 },
            { id: 'e23_v4', role: 'rifle', x: 240, y: 1160, hp: 105, visionRange: 250, fov: 1.2, patrol: [{ x: 240, y: 1160 }, { x: 1200, y: 900 }], lookAngle: 0 }
        ]
    },

    // OP-24 ĐỘI X LÀM NHIỆM VỤ QUỐC TẾ — GIẢI CỨU NHÀ NGOẠI GIAO & QUAN CHỨC
    {
        id: 24, code: 'OP-24', baseReward: 2050, fogOfWar: false,
        historical1979: true,
        worldW: 2700, worldH: 1650,
        name: 'ĐỘI X LÀM NHIỆM VỤ QUỐC TẾ',
        inspiration: '🌍 Đội X làm nhiệm vụ quốc tế • 🛕 Rừng rậm & Quần thể Chùa cổ • 👨‍💼 Giải cứu 3 Nhà ngoại giao & Quan chức • ⚠️ Quân địch cực đông',
        terrain: 'cambodia', terrainLabel: 'Rừng đất đỏ & Quần thể Chùa cổ (2950×1800)',
        weather: 'rain', difficulty: '★★★★★ (NHIỆM VỤ QUỐC TẾ)', diffColor: 'text-amber-400',
        briefing: 'Trong chiến dịch làm nhiệm vụ quốc tế, Đội X nhận lệnh hành quân đường rừng xuyên qua địa hình lầy lội, không có đường lớn để tập kích quần thể Chùa cổ bị lực lượng vũ trang cực đoan chiếm làm trại giam. Địch rất đông (28+ tay súng)! Hãy luồn rừng, tận dụng hang rễ cây cổ thụ & bụi rậm, giải cứu cả 3 NHÀ NGOẠI GIAO & QUAN CHỨC, phá Kho đạn địch và hộ tống tất cả về Điểm tập kết Đội X!',
        extraction: { x: 250, y: 1470, r: 95, label: 'ĐIỂM TẬP KẾT ĐỘI X', type: 'apc' },
        requireSquadExtract: false,
        riverPoints: [
            { x: -30, y: 960, w: 68 }, { x: 480, y: 990, w: 70 }, { x: 980, y: 910, w: 72 },
            { x: 1480, y: 980, w: 70 }, { x: 2020, y: 920, w: 72 }, { x: 2740, y: 950, w: 74 }
        ],
        shallowFord: { x: 1480, y: 978, r: 78 },
        bridge: { cx: 820, cy: 938, angle: -0.14, length: 155, width: 46 },
        squadSpawns: [
            { x: 195, y: 1440 }, { x: 265, y: 1425 }, { x: 325, y: 1455 },
            { x: 230, y: 1505 }, { x: 295, y: 1515 }
        ],
        floors: [
            { x: 1080, y: 180, w: 460, h: 320, color: '#3b3326', label: 'CHÁNH ĐIỆN CHÙA CỔ (TRẠI GIAM)' },
            { x: 460, y: 270, w: 280, h: 230, color: '#383024', label: 'THÁP CHÙA TÂY (NGOẠI GIAO)' },
            { x: 1860, y: 260, w: 300, h: 240, color: '#383024', label: 'THÁP CHÙA ĐÔNG (QUAN CHỨC)' },
            { x: 1180, y: 620, w: 260, h: 150, color: '#302b22', label: 'SÂN CHÙA & KHO ĐẠN' }
        ],
        mountains: [
            { x: 220, y: 660, rx: 120, ry: 82, r: 100, label: 'ĐỒI RỪNG RẬM TÂY' },
            { x: 2460, y: 640, rx: 130, ry: 86, r: 106, label: 'NÚI ĐÁ RỪNG ĐÔNG' },
            { x: 960, y: 1280, rx: 110, ry: 72, r: 90, label: 'GÒ ĐÁ RỪNG NAM' }
        ],
        vantagePoints: [
            { x: 1310, y: 155, r: 44, label: '🛕 ĐỈNH THÁP CHÙA BẮC' },
            { x: 600, y: 650, r: 44, label: '⛰️ MỎM ĐÁ RỪNG TÂY' },
            { x: 2010, y: 660, r: 44, label: '⛰️ MỎM ĐÁ RỪNG ĐÔNG' },
            { x: 1820, y: 1260, r: 46, label: '⛰️ ĐỒI RỪNG NAM SUỐI' }
        ],
        walls: [
            ...boxWalls('pag24_c', 1080, 180, 460, 320, [
                { side: 'bottom', start: 170, end: 290 },
                { side: 'left', start: 110, end: 210 },
                { side: 'right', start: 110, end: 210 }
            ]),
            { id: 'weak24_c', x1: 1250, y1: 180, x2: 1370, y2: 180, type: 'weak_wall' },
            ...boxWalls('pag24_w', 460, 270, 280, 230, [
                { side: 'bottom', start: 95, end: 185 },
                { side: 'right', start: 75, end: 155 }
            ]),
            { id: 'weak24_w', x1: 460, y1: 340, x2: 460, y2: 430, type: 'weak_wall' },
            ...boxWalls('pag24_e', 1860, 260, 300, 240, [
                { side: 'bottom', start: 100, end: 200 },
                { side: 'left', start: 75, end: 165 }
            ]),
            { id: 'sb24_1', x1: 1180, y1: 810, x2: 1440, y2: 810, type: 'sandbag' },
            { id: 'sb24_2', x1: 740, y1: 840, x2: 900, y2: 840, type: 'sandbag' },
            { id: 'sb24_3', x1: 1400, y1: 880, x2: 1560, y2: 880, type: 'sandbag' },
            { id: 'sb24_4', x1: 840, y1: 460, x2: 980, y2: 460, type: 'sandbag' },
            { id: 'sb24_5', x1: 1640, y1: 460, x2: 1780, y2: 460, type: 'sandbag' }
        ],
        coverZones: [
            { x: 520, y: 1360, r: 64 }, { x: 740, y: 1220, r: 62 }, { x: 1180, y: 1260, r: 66 },
            { x: 1480, y: 1210, r: 64 }, { x: 2120, y: 1280, r: 66 }, { x: 2380, y: 1180, r: 62 },
            { x: 420, y: 810, r: 64 }, { x: 1020, y: 740, r: 58 }, { x: 1660, y: 740, r: 60 },
            { x: 2240, y: 800, r: 64 }, { x: 350, y: 420, r: 60 }, { x: 860, y: 240, r: 58 },
            { x: 1720, y: 240, r: 58 }, { x: 2320, y: 380, r: 62 }
        ],
        tunnels: [
            { id: 'tun24_w', ax: 560, ay: 1120, bx: 410, by: 540, label: 'LỐI MÒN RỄ CÂY TÂY' },
            { id: 'tun24_e', ax: 2180, ay: 1120, bx: 2220, by: 540, label: 'HANG CỔ THỤ ĐÔNG' }
        ],
        barrels: [
            { id: 'brl24_1', x: 1310, y: 740 }, { id: 'brl24_2', x: 920, y: 520 },
            { id: 'brl24_3', x: 1700, y: 520 }, { id: 'brl24_4', x: 820, y: 810 },
            { id: 'brl24_5', x: 1480, y: 850 }
        ],
        cameras: [], lasers: [], breakers: [], intels: [],
        hostages: [
            { id: 'h24_1', label: 'NHÀ NGOẠI GIAO #1', x: 590, y: 365 },
            { id: 'h24_2', label: 'NHÀ NGOẠI GIAO #2', x: 1310, y: 295 },
            { id: 'h24_3', label: 'QUAN CHỨC QUỐC TẾ', x: 2010, y: 365 }
        ],
        c4Targets: [
            { id: 'c4_24_1', label: 'KHO ĐẠN TRẠI GIAM', x: 1310, y: 695 }
        ],
        enemies: [
            // Heavy jungle patrols along river & bamboo bridge
            { id: 'e24_1', role: 'rifle', x: 780, y: 820, hp: 95, visionRange: 235, fov: 1.2, patrol: [{ x: 700, y: 820 }, { x: 920, y: 820 }], lookAngle: Math.PI / 2 },
            { id: 'e24_2', role: 'rifle', x: 890, y: 760, hp: 95, visionRange: 235, fov: 1.2, patrol: [{ x: 820, y: 760 }, { x: 1020, y: 780 }], lookAngle: Math.PI / 2 },
            { id: 'e24_3', role: 'rifle', x: 1420, y: 840, hp: 95, visionRange: 235, fov: 1.2, patrol: [{ x: 1340, y: 840 }, { x: 1580, y: 840 }], lookAngle: Math.PI / 2 },
            { id: 'e24_4', role: 'heavy', x: 1520, y: 790, hp: 185, visionRange: 225, fov: 1.15, patrol: [{ x: 1440, y: 790 }, { x: 1620, y: 790 }], lookAngle: Math.PI / 2 },
            { id: 'e24_5', role: 'rifle', x: 1960, y: 830, hp: 95, visionRange: 235, fov: 1.2, patrol: [{ x: 1840, y: 830 }, { x: 2140, y: 830 }], lookAngle: Math.PI / 2 },
            { id: 'e24_6', role: 'rifle', x: 1180, y: 1140, hp: 95, visionRange: 230, fov: 1.15, patrol: [{ x: 1080, y: 1140 }, { x: 1360, y: 1160 }], lookAngle: Math.PI },
            { id: 'e24_7', role: 'rifle', x: 1780, y: 1160, hp: 95, visionRange: 230, fov: 1.15, patrol: [{ x: 1640, y: 1160 }, { x: 1980, y: 1140 }], lookAngle: Math.PI },
            // Courtyard & Ammo Depot Guards
            { id: 'e24_8', role: 'heavy', x: 1250, y: 760, hp: 190, visionRange: 230, fov: 1.15, patrol: [{ x: 1190, y: 760 }, { x: 1410, y: 760 }], lookAngle: Math.PI / 2 },
            { id: 'e24_9', role: 'rifle', x: 1370, y: 650, hp: 95, visionRange: 235, fov: 1.2, patrol: [{ x: 1200, y: 650 }, { x: 1420, y: 650 }], lookAngle: Math.PI / 2 },
            { id: 'e24_10', role: 'officer', x: 1310, y: 560, hp: 115, visionRange: 245, fov: 1.2, patrol: [{ x: 1180, y: 560 }, { x: 1440, y: 560 }], lookAngle: Math.PI / 2 },
            { id: 'e24_11', role: 'at', x: 1120, y: 580, hp: 125, visionRange: 270, fov: 1.15, patrol: [{ x: 1040, y: 580 }, { x: 1160, y: 680 }], lookAngle: Math.PI },
            // West Pagoda (Diplomat #1) Garrison
            { id: 'e24_w1', role: 'rifle', x: 560, y: 530, hp: 95, visionRange: 235, fov: 1.2, patrol: [{ x: 480, y: 530 }, { x: 720, y: 530 }], lookAngle: Math.PI / 2 },
            { id: 'e24_w2', role: 'heavy', x: 640, y: 420, hp: 185, visionRange: 225, fov: 1.15, patrol: [{ x: 520, y: 440 }, { x: 700, y: 440 }], lookAngle: Math.PI },
            { id: 'e24_w3', role: 'rifle', x: 820, y: 380, hp: 95, visionRange: 235, fov: 1.2, patrol: [{ x: 780, y: 310 }, { x: 960, y: 430 }], lookAngle: 0 },
            // Main Pagoda (Diplomat #2) Garrison + Boss
            { id: 'e24_c1', role: 'rifle', x: 1160, y: 390, hp: 100, visionRange: 235, fov: 1.2, patrol: [{ x: 1120, y: 280 }, { x: 1180, y: 450 }], lookAngle: Math.PI / 2 },
            { id: 'e24_c2', role: 'rifle', x: 1460, y: 390, hp: 100, visionRange: 235, fov: 1.2, patrol: [{ x: 1440, y: 280 }, { x: 1490, y: 450 }], lookAngle: Math.PI / 2 },
            { id: 'e24_c3', role: 'sniper', x: 1310, y: 155, hp: 95, visionRange: 410, fov: 1.0, patrol: [{ x: 1310, y: 155 }], lookAngle: Math.PI / 2 },
            { id: 'boss_24', role: 'boss', isBoss: true, name: 'CHỈ HUY TRẠI GIAM', x: 1310, y: 425, hp: 310, visionRange: 255, fov: 1.25, patrol: [{ x: 1210, y: 425 }, { x: 1410, y: 425 }], lookAngle: Math.PI / 2 },
            // East Pagoda (Cambodian Official) Garrison
            { id: 'e24_e1', role: 'rifle', x: 1960, y: 530, hp: 95, visionRange: 235, fov: 1.2, patrol: [{ x: 1860, y: 530 }, { x: 2140, y: 530 }], lookAngle: Math.PI / 2 },
            { id: 'e24_e2', role: 'heavy', x: 1930, y: 420, hp: 185, visionRange: 225, fov: 1.15, patrol: [{ x: 1900, y: 440 }, { x: 2110, y: 440 }], lookAngle: Math.PI },
            { id: 'e24_e3', role: 'officer', x: 1740, y: 380, hp: 115, visionRange: 245, fov: 1.2, patrol: [{ x: 1640, y: 310 }, { x: 1820, y: 430 }], lookAngle: Math.PI },
            { id: 'e24_e4', role: 'at', x: 2220, y: 420, hp: 125, visionRange: 270, fov: 1.15, patrol: [{ x: 2220, y: 310 }, { x: 2220, y: 530 }], lookAngle: 0 }
        ]
    },

    // OP-25 ĐẶC CÔNG ĐÁNH SÂN BAY U-TAPAO 1972 — PHÁ HỦY 4 PHÁO ĐÀI BAY B-52 (3000x1850)
    {
        id: 25, code: 'OP-25', baseReward: 2250, fogOfWar: false,
        historical1979: true,
        worldW: 3000, worldH: 1850,
        name: 'U-TAPAO 1972: ĐÁNH BOM PHÁO ĐÀI BAY B-52',
        inspiration: '🇻🇳 Đặc công VN tập kích sân bay U-Tapao (Thái Lan) • ✈️ Phá hủy 4 Pháo đài bay B-52 • 🌙 Đêm đột nhập cống ngầm & cắt hàng rào an ninh',
        terrain: 'utapao', terrainLabel: 'Căn cứ Không quân Chiến lược U-Tapao, Thái Lan (3000×1850)',
        weather: 'night', difficulty: '★★★★★ (LỊCH SỬ 1972)', diffColor: 'text-red-400',
        briefing: 'Đêm 10/01/1972 — Căn cứ Không quân U-Tapao (Thái Lan) rộng lớn, nơi đậu hàng loạt Pháo đài bay chiến lược B-52 được canh phòng dày đặc bởi lực lượng Mỹ & Thái cùng hàng rào dây thép gai, đèn pha tháp canh và cảm biến an ninh! Phân đội Đặc công Việt Nam (chuẩn trang bị gọn nhẹ 1972 — không UAV/CAS/NVG) phải cắt điện vành đai, luồn qua cống thoát nước hoặc rừng dừa ven biển, bí mật đặt bộc phá C4 phá hủy cả 4 CHIẾC B-52 STRATOFORTRESS rồi rút toàn đội về Rừng dừa ven biển an toàn!',
        extraction: { x: 250, y: 1640, r: 95, label: 'RỪNG DỪA VEN BIỂN (RÚT QUÂN)', type: 'apc' },
        requireSquadExtract: true,
        squadSpawns: [
            { x: 190, y: 1610 }, { x: 255, y: 1590 }, { x: 315, y: 1620 },
            { x: 225, y: 1675 }, { x: 295, y: 1685 }
        ],
        floors: [
            { x: 460, y: 240, w: 2080, h: 520, color: '#3b3f42', label: 'SÂN ĐỖ CHIẾN LƯỢC PHÁO ĐÀI BAY B-52 (4 Ụ BÊ TÔNG)' },
            { x: 1220, y: 840, w: 560, h: 170, color: '#333638', label: 'TRUNG TÂM AN NINH & TRẠM ĐIỆN VÀNH ĐAI' },
            { x: 480, y: 860, w: 320, h: 150, color: '#36322b', label: 'KHO NHIÊN LIỆU PHẢN LỰC JP-4' },
            { x: 2200, y: 860, w: 320, h: 150, color: '#313633', label: 'DOANH TRẠI CẢNH VỆ SÂN BAY' }
        ],
        mountains: [],
        vantagePoints: [
            { x: 420, y: 220, r: 44, label: '🗼 THÁP CANH TÂY BẮC' },
            { x: 2580, y: 220, r: 44, label: '🗼 THÁP CANH ĐÔNG BẮC' },
            { x: 1080, y: 1030, r: 44, label: '🗼 THÁP CANH TRUNG TÂM TÂY' },
            { x: 1920, y: 1030, r: 44, label: '🗼 THÁP CANH TRUNG TÂM ĐÔNG' }
        ],
        walls: [
            // Blast revetment walls separating the 4 giant B-52 parking bays
            { id: 'rev25_1', x1: 980, y1: 240, x2: 980, y2: 720, type: 'wall' },
            { id: 'rev25_2', x1: 1500, y1: 240, x2: 1500, y2: 720, type: 'wall' },
            { id: 'rev25_3', x1: 2020, y1: 240, x2: 2020, y2: 720, type: 'wall' },
            { id: 'rev25_back', x1: 460, y1: 240, x2: 2540, y2: 240, type: 'wall' },
            // Security & Power Station walls
            ...boxWalls('sec25', 1220, 840, 560, 170, [
                { side: 'top', start: 220, end: 340 },
                { side: 'bottom', start: 220, end: 340 },
                { side: 'left', start: 50, end: 120 },
                { side: 'right', start: 50, end: 120 }
            ]),
            // Outer barbed-wire perimeter fence with breachable weak gates
            { id: 'f25_s1', x1: 380, y1: 1470, x2: 1180, y2: 1470, type: 'fence' },
            { id: 'weak25_g1', x1: 1180, y1: 1470, x2: 1320, y2: 1470, type: 'weak_wall' },
            { id: 'f25_s2', x1: 1320, y1: 1470, x2: 2060, y2: 1470, type: 'fence' },
            { id: 'weak25_g2', x1: 2060, y1: 1470, x2: 2200, y2: 1470, type: 'weak_wall' },
            { id: 'f25_s3', x1: 2200, y1: 1470, x2: 2660, y2: 1470, type: 'fence' },
            // Sandbag guard posts along tarmac
            { id: 'sb25_1', x1: 680, y1: 790, x2: 820, y2: 790, type: 'sandbag' },
            { id: 'sb25_2', x1: 1220, y1: 790, x2: 1360, y2: 790, type: 'sandbag' },
            { id: 'sb25_3', x1: 1640, y1: 790, x2: 1780, y2: 790, type: 'sandbag' },
            { id: 'sb25_4', x1: 2180, y1: 790, x2: 2320, y2: 790, type: 'sandbag' }
        ],
        coverZones: [
            { x: 460, y: 1580, r: 62 }, { x: 760, y: 1600, r: 64 }, { x: 1060, y: 1580, r: 58 },
            { x: 1560, y: 1600, r: 64 }, { x: 1920, y: 1580, r: 60 }, { x: 2420, y: 1600, r: 66 },
            { x: 280, y: 1180, r: 62 }, { x: 280, y: 780, r: 60 }, { x: 2740, y: 1160, r: 64 },
            { x: 2740, y: 760, r: 62 }, { x: 960, y: 940, r: 44, style: 'crates' }, { x: 2040, y: 940, r: 44, style: 'crates' }
        ],
        tunnels: [
            { id: 'tun25_w', ax: 560, ay: 1540, bx: 540, by: 1020, label: 'CỐNG THOÁT NƯỚC TÂY' },
            { id: 'tun25_e', ax: 2460, ay: 1540, bx: 2480, by: 1020, label: 'CỐNG THOÁT NƯỚC ĐÔNG' }
        ],
        barrels: [
            { id: 'brl25_1', x: 560, y: 930 }, { id: 'brl25_2', x: 710, y: 930 },
            { id: 'brl25_3', x: 1120, y: 810 }, { id: 'brl25_4', x: 1880, y: 810 },
            { id: 'brl25_5', x: 2320, y: 930 }, { id: 'brl25_6', x: 1500, y: 1160 }
        ],
        cameras: [
            { id: 'cam25_1', x: 980, y: 720, baseAngle: Math.PI * 0.5, sweep: 0.8, range: 245, fov: 0.9, speed: 0.55 },
            { id: 'cam25_2', x: 1500, y: 720, baseAngle: Math.PI * 0.5, sweep: 0.8, range: 245, fov: 0.9, speed: 0.6 },
            { id: 'cam25_3', x: 2020, y: 720, baseAngle: Math.PI * 0.5, sweep: 0.8, range: 245, fov: 0.9, speed: 0.55 }
        ],
        lasers: [
            { id: 'las25_1', x1: 660, y1: 745, x2: 780, y2: 745, zone: 'apron' },
            { id: 'las25_2', x1: 1180, y1: 745, x2: 1300, y2: 745, zone: 'apron' },
            { id: 'las25_3', x1: 1700, y1: 745, x2: 1820, y2: 745, zone: 'apron' },
            { id: 'las25_4', x1: 2220, y1: 745, x2: 2340, y2: 745, zone: 'apron' }
        ],
        breakers: [
            { id: 'brk25_1', x: 1500, y: 925, label: 'TRẠM ĐIỆN CẢM BIẾN SÂN ĐỖ B-52', zone: 'apron', required: true }
        ],
        hostages: [], intels: [],
        // 4 GIANT B-52 STRATOFORTRESS BOMBERS TO DESTROY WITH C4!
        c4Targets: [
            { id: 'b52_1', label: 'PHÁO ĐÀI BAY B-52 #1', isB52: true, x: 720, y: 490 },
            { id: 'b52_2', label: 'PHÁO ĐÀI BAY B-52 #2', isB52: true, x: 1240, y: 490 },
            { id: 'b52_3', label: 'PHÁO ĐÀI BAY B-52 #3', isB52: true, x: 1760, y: 490 },
            { id: 'b52_4', label: 'PHÁO ĐÀI BAY B-52 #4', isB52: true, x: 2280, y: 490 }
        ],
        enemies: [
            // Runway & Perimeter Patrols
            { id: 'e25_p1', role: 'rifle', x: 840, y: 1360, hp: 100, visionRange: 240, fov: 1.2, patrol: [{ x: 620, y: 1360 }, { x: 1180, y: 1360 }], lookAngle: Math.PI / 2 },
            { id: 'e25_p2', role: 'rifle', x: 1740, y: 1360, hp: 100, visionRange: 240, fov: 1.2, patrol: [{ x: 1460, y: 1360 }, { x: 2140, y: 1360 }], lookAngle: Math.PI / 2 },
            { id: 'e25_p3', role: 'apc', x: 1500, y: 1220, hp: 480, visionRange: 290, fov: 1.2, patrol: [{ x: 640, y: 1220 }, { x: 2360, y: 1220 }], lookAngle: Math.PI },
            // Watchtower Snipers
            { id: 'e25_sn1', role: 'sniper', x: 1080, y: 1030, hp: 100, visionRange: 420, fov: 1.0, patrol: [{ x: 1080, y: 1030 }], lookAngle: Math.PI * 0.65 },
            { id: 'e25_sn2', role: 'sniper', x: 1920, y: 1030, hp: 100, visionRange: 420, fov: 1.0, patrol: [{ x: 1920, y: 1030 }], lookAngle: Math.PI * 0.35 },
            // Security & Power Station Guards
            { id: 'e25_s1', role: 'heavy', x: 1360, y: 925, hp: 195, visionRange: 230, fov: 1.15, patrol: [{ x: 1280, y: 925 }, { x: 1460, y: 925 }], lookAngle: Math.PI / 2 },
            { id: 'e25_s2', role: 'officer', x: 1640, y: 925, hp: 120, visionRange: 245, fov: 1.2, patrol: [{ x: 1560, y: 925 }, { x: 1720, y: 925 }], lookAngle: Math.PI / 2 },
            { id: 'e25_f1', role: 'rifle', x: 640, y: 930, hp: 100, visionRange: 235, fov: 1.2, patrol: [{ x: 520, y: 930 }, { x: 760, y: 930 }], lookAngle: Math.PI / 2 },
            { id: 'e25_b1', role: 'heavy', x: 2360, y: 930, hp: 195, visionRange: 235, fov: 1.15, patrol: [{ x: 2240, y: 930 }, { x: 2480, y: 930 }], lookAngle: Math.PI / 2 },
            // B-52 Bay Direct Sentries (1-2 guards per bomber bay)
            { id: 'e25_bay1', role: 'rifle', x: 720, y: 690, hp: 105, visionRange: 235, fov: 1.2, patrol: [{ x: 580, y: 690 }, { x: 860, y: 690 }], lookAngle: Math.PI / 2 },
            { id: 'e25_bay2', role: 'heavy', x: 1240, y: 690, hp: 195, visionRange: 235, fov: 1.15, patrol: [{ x: 1100, y: 690 }, { x: 1380, y: 690 }], lookAngle: Math.PI / 2 },
            { id: 'e25_bay3', role: 'rifle', x: 1760, y: 690, hp: 105, visionRange: 235, fov: 1.2, patrol: [{ x: 1620, y: 690 }, { x: 1900, y: 690 }], lookAngle: Math.PI / 2 },
            { id: 'e25_bay4', role: 'officer', x: 2280, y: 690, hp: 120, visionRange: 245, fov: 1.2, patrol: [{ x: 2140, y: 690 }, { x: 2420, y: 690 }], lookAngle: Math.PI / 2 },
            { id: 'boss_25', role: 'boss', isBoss: true, name: 'CHỈ HUY AN NINH U-TAPAO', x: 1500, y: 805, hp: 310, visionRange: 255, fov: 1.25, patrol: [{ x: 1340, y: 805 }, { x: 1660, y: 805 }], lookAngle: Math.PI / 2 }
        ]
    },

    // OP-26 GIẢI CỨU KHUÔN VIÊN BÁCH KHOA HÀ NỘI (HƯ CẤU — SIÊU BẢN ĐỒ LỚN NHẤT 3400x2400!)
    {
        id: 26, code: 'OP-26', baseReward: 2400, fogOfWar: false,
        alliedApcSpawn: { x: 350, y: 1340 },
        worldW: 3400, worldH: 2400,
        name: 'CÔNG VIÊN X',
        inspiration: '🌳 Siêu bản đồ Khu Phức Hợp Công Viên X lớn nhất game (3400×2400) • ⛲ Đài phun nước, Hồ Trung Tâm X, Thư viện & 18 khu nhà • 👨‍💼 Cứu 4 nhóm Học sinh, Sinh viên & Giáo viên',
        terrain: 'hust', terrainLabel: 'Khu Phức Hợp Công Viên X (3400×2400)',
        weather: 'none', difficulty: '★★★★★ (SIÊU CHIẾN DỊCH)', diffColor: 'text-cyan-300',
        briefing: 'KỊCH BẢN HƯ CẤU: Một tổ chức khủng bố vũ trang đã đột nhập chiếm giữ Khu Phức Hợp Công Viên X rộng lớn và bắt cóc Học sinh, Sinh viên cùng Giáo viên tại Hội trường X1, Thư viện Trung tâm X, Tòa nhà X7 và Trung tâm Triển lãm X! Triển khai đội đặc nhiệm cùng Xe Bọc Thép [6] từ Cổng Tây Công Viên X — tận dụng hàng chục hàng cây xanh rợp bóng, Hầm gửi xe X7, Đài phun nước và mái nhà Điểm cao để cắt Trạm điện khu X4, tiêu diệt toàn bộ khủng bố & Thủ lĩnh, giải cứu cả 4 nhóm con tin về Cổng Tây!',
        extraction: { x: 240, y: 1340, r: 105, label: 'CỔNG TÂY CÔNG VIÊN X (RÚT QUÂN)', type: 'apc' },
        requireSquadExtract: false,
        lakeRect: { x: 1290, y: 1860, w: 460, h: 430 },
        squadSpawns: [
            { x: 180, y: 1290 }, { x: 245, y: 1275 }, { x: 295, y: 1320 },
            { x: 210, y: 1385 }, { x: 275, y: 1400 }
        ],
        floors: [
            // Exact HUST Campus Buildings matching user's map!
            { x: 760, y: 270, w: 1240, h: 140, color: '#243447', label: 'HỘI TRƯỜNG X1' },
            { x: 2070, y: 310, w: 200, h: 120, color: '#2b394a', label: 'C1B' },
            { x: 610, y: 540, w: 230, h: 390, color: '#243447', label: 'TÒA C2' },
            { x: 310, y: 1010, w: 660, h: 105, color: '#2b394a', label: 'TÒA C9' },
            { x: 1670, y: 560, w: 700, h: 105, color: '#243447', label: 'TÒA C3' },
            { x: 2040, y: 700, w: 440, h: 95, color: '#2b394a', label: 'C4B' },
            { x: 1670, y: 825, w: 780, h: 105, color: '#243447', label: 'TÒA C4' },
            { x: 1670, y: 1050, w: 780, h: 105, color: '#243447', label: 'TÒA C5' },
            { x: 1670, y: 1280, w: 780, h: 115, color: '#243447', label: 'NHÀ NGHIÊN CỨU X10' },
            { x: 2590, y: 950, w: 460, h: 520, color: '#203042', label: 'TÒA NHÀ X7 (TRUNG TÂM)' },
            { x: 800, y: 1660, w: 240, h: 110, color: '#2b394a', label: 'D2A' },
            { x: 1300, y: 1660, w: 430, h: 145, color: '#27384a', label: 'TRUNG TÂM TRIỂN LÃM X' },
            { x: 780, y: 1940, w: 440, h: 95, color: '#243447', label: 'D6' },
            { x: 780, y: 2140, w: 440, h: 130, color: '#243447', label: 'D8' },
            { x: 1880, y: 1790, w: 610, h: 250, color: '#1f2f40', label: 'THƯ VIỆN TRUNG TÂM X' },
            { x: 1880, y: 2170, w: 610, h: 120, color: '#243447', label: 'TÒA D9' },
            { x: 2630, y: 1670, w: 460, h: 115, color: '#243447', label: 'D3' },
            { x: 2630, y: 1920, w: 430, h: 115, color: '#243447', label: 'D5' }
        ],
        mountains: [],
        vantagePoints: [
            { x: 1380, y: 340, r: 46, label: '🗼 MÁI HỘI TRƯỜNG X1' },
            { x: 725, y: 730, r: 44, label: '🗼 MÁI KHU X2' },
            { x: 2820, y: 1210, r: 48, label: '🗼 MÁI TÒA X7' },
            { x: 2185, y: 1915, r: 48, label: '🗼 MÁI THƯ VIỆN TRUNG TÂM X' },
            { x: 1515, y: 1730, r: 44, label: '🗼 MÁI TRUNG TÂM TRIỂN LÃM X' }
        ],
        walls: [
            // Open-campus architecture: only compact tactical lobbies & short structural walls — NO long blocking walls across campus!
            ...boxWalls('c1_26', 1180, 270, 400, 140, [
                { side: 'bottom', start: 130, end: 270 },
                { side: 'top', start: 140, end: 260 },
                { side: 'left', start: 25, end: 115 },
                { side: 'right', start: 25, end: 115 }
            ]),
            ...boxWalls('c7_26', 2680, 1090, 280, 240, [
                { side: 'left', start: 70, end: 170 },
                { side: 'top', start: 85, end: 195 },
                { side: 'bottom', start: 85, end: 195 },
                { side: 'right', start: 70, end: 170 }
            ]),
            ...boxWalls('lib_26', 2010, 1810, 350, 210, [
                { side: 'top', start: 110, end: 240 },
                { side: 'bottom', start: 110, end: 240 },
                { side: 'left', start: 60, end: 150 },
                { side: 'right', start: 60, end: 150 }
            ]),
            // Short tactical sandbag barricades around squares & entrances (easy to flank & walk around!)
            { id: 'sb26_1', x1: 1300, y1: 1120, x2: 1410, y2: 1120, type: 'sandbag' },
            { id: 'sb26_2', x1: 1300, y1: 470, x2: 1410, y2: 470, type: 'sandbag' },
            { id: 'sb26_3', x1: 1800, y1: 1580, x2: 1910, y2: 1580, type: 'sandbag' },
            { id: 'sb26_4', x1: 2520, y1: 1160, x2: 2520, y2: 1260, type: 'sandbag' }
        ],
        coverZones: [
            // Dense green campus gardens & park hedges everywhere
            { x: 420, y: 660, r: 58 }, { x: 420, y: 880, r: 58 }, { x: 960, y: 680, r: 54 },
            { x: 1180, y: 600, r: 52 }, { x: 1520, y: 600, r: 52 }, { x: 1180, y: 980, r: 52 },
            { x: 1520, y: 980, r: 52 }, { x: 540, y: 1240, r: 58 }, { x: 820, y: 1240, r: 58 },
            { x: 1160, y: 1380, r: 62 }, { x: 1540, y: 1420, r: 56 }, { x: 1960, y: 1440, r: 56 },
            { x: 2380, y: 1440, r: 58 }, { x: 1160, y: 1780, r: 56 }, { x: 1960, y: 1680, r: 54 },
            { x: 2380, y: 1680, r: 54 }, { x: 1520, y: 2330, r: 52 }, { x: 2680, y: 660, r: 62 },
            { x: 2980, y: 740, r: 60 }, { x: 3120, y: 1320, r: 56 }, { x: 2840, y: 1850, r: 54 }
        ],
        trees: [
            // Iconic lush green tree-lined boulevards of Bách Khoa Hà Nội!
            { x: 320, y: 210, r: 44 }, { x: 560, y: 200, r: 42 }, { x: 1120, y: 190, r: 44 }, { x: 1620, y: 190, r: 44 },
            { x: 2360, y: 260, r: 46 }, { x: 2680, y: 420, r: 46 }, { x: 3020, y: 640, r: 44 },
            { x: 340, y: 520, r: 44 }, { x: 340, y: 760, r: 44 }, { x: 960, y: 540, r: 40 }, { x: 960, y: 880, r: 42 },
            { x: 1160, y: 790, r: 38 }, { x: 1550, y: 790, r: 38 },
            { x: 360, y: 1190, r: 40 }, { x: 680, y: 1190, r: 40 }, { x: 960, y: 1190, r: 40 },
            { x: 460, y: 1480, r: 44 }, { x: 760, y: 1480, r: 44 }, { x: 1060, y: 1480, r: 42 },
            { x: 1640, y: 1480, r: 44 }, { x: 2120, y: 1480, r: 44 }, { x: 2520, y: 1520, r: 44 },
            { x: 1810, y: 2020, r: 42 }, { x: 1810, y: 2240, r: 42 },
            { x: 2550, y: 1840, r: 42 }, { x: 2550, y: 2140, r: 42 }, { x: 3140, y: 1740, r: 44 }, { x: 3140, y: 2040, r: 44 }
        ],
        tunnels: [
            { id: 'tun26_c7', ax: 2520, ay: 940, bx: 2180, by: 1740, label: 'HẦM GỬI XE X7 ↔ THƯ VIỆN X' },
            { id: 'tun26_c1', ax: 520, ay: 1140, bx: 940, by: 450, label: 'HẦM KỸ THUẬT X9 ↔ X1' }
        ],
        barrels: [
            { id: 'brl26_1', x: 1355, y: 1080 }, { id: 'brl26_2', x: 1355, y: 450 },
            { id: 'brl26_3', x: 2490, y: 1210 }, { id: 'brl26_4', x: 1830, y: 1880 },
            { id: 'brl26_5', x: 1520, y: 1610 }, { id: 'brl26_6', x: 2060, y: 980 }
        ],
        cameras: [
            { id: 'cam26_1', x: 1380, y: 410, baseAngle: Math.PI / 2, sweep: 0.8, range: 250, fov: 0.9, speed: 0.55 },
            { id: 'cam26_2', x: 2590, y: 1210, baseAngle: Math.PI, sweep: 0.8, range: 250, fov: 0.9, speed: 0.55 },
            { id: 'cam26_3', x: 2185, y: 1790, baseAngle: -Math.PI / 2, sweep: 0.8, range: 250, fov: 0.9, speed: 0.6 }
        ],
        lasers: [
            { id: 'las26_1', x1: 1300, y1: 410, x2: 1460, y2: 410, zone: 'campus' },
            { id: 'las26_2', x1: 2120, y1: 1790, x2: 2250, y2: 1790, zone: 'campus' }
        ],
        breakers: [
            { id: 'brk26_1', x: 2060, y: 875, label: 'TRẠM ĐIỆN KHU X4', zone: 'campus', required: true }
        ],
        hostages: [
            { id: 'h26_c1', label: 'GIÁO VIÊN (HỘI TRƯỜNG X1)', x: 1380, y: 335 },
            { id: 'h26_lib', label: 'SINH VIÊN (THƯ VIỆN TRUNG TÂM X)', x: 2185, y: 1935 },
            { id: 'h26_c7', label: 'HỌC SINH & SINH VIÊN (TÒA X7)', x: 2820, y: 1210 },
            { id: 'h26_vd', label: 'GIẢNG VIÊN (TRUNG TÂM TRIỂN LÃM X)', x: 1515, y: 1730 }
        ],
        intels: [], c4Targets: [],
        enemies: [
            // Đài Phun Nước & Quảng trường Ngã 5 patrols
            { id: 'e26_1', role: 'rifle', x: 1220, y: 1160, hp: 100, visionRange: 240, fov: 1.2, patrol: [{ x: 1120, y: 1160 }, { x: 1540, y: 1160 }], lookAngle: Math.PI },
            { id: 'e26_2', role: 'heavy', x: 1440, y: 1080, hp: 195, visionRange: 235, fov: 1.15, patrol: [{ x: 1260, y: 1080 }, { x: 1520, y: 1080 }], lookAngle: Math.PI / 2 },
            { id: 'e26_3', role: 'rifle', x: 1020, y: 780, hp: 100, visionRange: 240, fov: 1.2, patrol: [{ x: 1020, y: 600 }, { x: 1020, y: 980 }], lookAngle: Math.PI },
            { id: 'e26_4', role: 'officer', x: 1610, y: 780, hp: 120, visionRange: 250, fov: 1.2, patrol: [{ x: 1610, y: 600 }, { x: 1610, y: 980 }], lookAngle: Math.PI },
            // Hội trường C1 Garrison
            { id: 'e26_c1a', role: 'heavy', x: 1240, y: 340, hp: 195, visionRange: 235, fov: 1.15, patrol: [{ x: 1080, y: 340 }, { x: 1320, y: 340 }], lookAngle: Math.PI / 2 },
            { id: 'e26_c1b', role: 'rifle', x: 1560, y: 340, hp: 105, visionRange: 240, fov: 1.2, patrol: [{ x: 1440, y: 340 }, { x: 1740, y: 340 }], lookAngle: Math.PI / 2 },
            { id: 'e26_c1sn', role: 'sniper', x: 1380, y: 340, hp: 100, visionRange: 440, fov: 1.0, patrol: [{ x: 1380, y: 340 }], lookAngle: Math.PI / 2 },
            // Cụm C3-C4-C5-C10 & Trạm điện C4
            { id: 'e26_c4a', role: 'rifle', x: 1920, y: 875, hp: 105, visionRange: 240, fov: 1.2, patrol: [{ x: 1760, y: 875 }, { x: 2040, y: 875 }], lookAngle: Math.PI },
            { id: 'e26_c4b', role: 'heavy', x: 2220, y: 875, hp: 195, visionRange: 235, fov: 1.15, patrol: [{ x: 2100, y: 875 }, { x: 2380, y: 875 }], lookAngle: 0 },
            { id: 'e26_c5', role: 'rifle', x: 2040, y: 1210, hp: 100, visionRange: 240, fov: 1.2, patrol: [{ x: 1780, y: 1210 }, { x: 2340, y: 1210 }], lookAngle: Math.PI },
            // Tòa C7 Garrison
            { id: 'e26_c7a', role: 'heavy', x: 2680, y: 1120, hp: 200, visionRange: 235, fov: 1.15, patrol: [{ x: 2650, y: 1040 }, { x: 2740, y: 1320 }], lookAngle: Math.PI },
            { id: 'e26_c7b', role: 'rifle', x: 2920, y: 1210, hp: 105, visionRange: 240, fov: 1.2, patrol: [{ x: 2840, y: 1060 }, { x: 2960, y: 1360 }], lookAngle: Math.PI },
            { id: 'e26_c7at', role: 'at', x: 2470, y: 1210, hp: 130, visionRange: 280, fov: 1.2, patrol: [{ x: 2470, y: 1080 }, { x: 2470, y: 1340 }], lookAngle: Math.PI },
            // Trung tâm Việt Đức & Hồ Tiền
            { id: 'e26_vd1', role: 'rifle', x: 1420, y: 1730, hp: 105, visionRange: 240, fov: 1.2, patrol: [{ x: 1340, y: 1730 }, { x: 1640, y: 1730 }], lookAngle: -Math.PI / 2 },
            { id: 'e26_vd2', role: 'heavy', x: 1180, y: 1610, hp: 195, visionRange: 235, fov: 1.15, patrol: [{ x: 1040, y: 1610 }, { x: 1420, y: 1610 }], lookAngle: -Math.PI / 2 },
            // Thư viện Tạ Quang Bửu Garrison + Terrorist Leader Boss!
            { id: 'e26_lib1', role: 'heavy', x: 2020, y: 1910, hp: 205, visionRange: 235, fov: 1.15, patrol: [{ x: 1940, y: 1860 }, { x: 2080, y: 1980 }], lookAngle: Math.PI },
            { id: 'e26_lib2', role: 'officer', x: 2340, y: 1910, hp: 120, visionRange: 250, fov: 1.2, patrol: [{ x: 2260, y: 1850 }, { x: 2420, y: 1980 }], lookAngle: Math.PI },
            { id: 'e26_libsn', role: 'sniper', x: 2185, y: 1830, hp: 105, visionRange: 440, fov: 1.0, patrol: [{ x: 2185, y: 1830 }], lookAngle: -Math.PI / 2 },
            { id: 'e26_d5', role: 'rifle', x: 2580, y: 1860, hp: 100, visionRange: 240, fov: 1.2, patrol: [{ x: 2560, y: 1720 }, { x: 2560, y: 2060 }], lookAngle: Math.PI },
            { id: 'boss_26', role: 'boss', isBoss: true, name: 'THỦ LĨNH KHỦNG BỐ', x: 2185, y: 1995, hp: 380, visionRange: 270, fov: 1.25, patrol: [{ x: 2060, y: 1995 }, { x: 2320, y: 1995 }], lookAngle: -Math.PI / 2 }
        ]
    },

    // OP-27 ĐỔ BỘ QUẦN ĐẢO HOÀNG SA — 2 MŨI A & B (HƯ CẤU — SIÊU ĐẢO ĐA GIÁC 4000x2500!)
    {
        id: 27, code: 'OP-27', baseReward: 2700, fogOfWar: false,
        worldW: 4000, worldH: 2500,
        name: 'CHIẾN DỊCH A2',
        inspiration: '🏝️ Siêu đảo quân sự A2 cực đại (4000×2500, dáng đảo cải tạo góc cạnh) • ⚔️ 2 Mũi A & B • ✈️ Đường băng 3000m, Sân bóng, Nhà ăn, Khu nhà ở & Hầm hào',
        terrain: 'hoangsa', terrainLabel: 'Đảo Quân Sự Cải Tạo A2 — Đa giác (4000×2500)',
        weather: 'none', difficulty: '★★★★★ (SIÊU ĐỔ BỘ)', diffColor: 'text-cyan-300',
        briefing: 'KỊCH BẢN HƯ CẤU: Chiến dịch A2 diễn ra trên bản đồ siêu rộng 4000×2500 mô phỏng hòn đảo quân sự cải tạo góc cạnh với bán đảo Đường băng 05/23 vươn dài phía Bắc, Vịnh Cầu cảng khoét sâu phía Tây Nam, Sân bóng đá, Khu nhà ở, Nhà ăn, Sở chỉ huy, Kho tên lửa và hệ thống hầm hào dày đặc! Đội hình tách 2 MŨI ĐỔ BỘ: Mũi A (Chỉ huy, Công binh, Quân Y) đánh từ Cầu cảng Tây Nam; Mũi B (Bắn tỉa, Liên lạc) đánh từ Đê chắn sóng Đông Bắc. Tự do phối hợp nghi binh, hầm ngầm, cắt điện, phá Radar & Kho tên lửa, lấy tài liệu Sở chỉ huy và hạ Tư lệnh đảo!',
        extraction: { x: 2020, y: 1360, r: 110, label: 'BÃI ĐÁP TRỰC THĂNG TRUNG TÂM ĐẢO', type: 'heli' },
        requireSquadExtract: false,
        // Authentic angular reclaimed island polygon (NOT an ellipse! Features NE runway cape & recessed SW harbor basin)
        islandPoly: [
            { x: 520, y: 420 }, { x: 1180, y: 260 }, { x: 2450, y: 240 }, { x: 3680, y: 340 },
            { x: 3760, y: 740 }, { x: 3420, y: 980 }, { x: 3320, y: 1580 }, { x: 2980, y: 2140 },
            { x: 2240, y: 2240 }, { x: 1220, y: 2180 }, { x: 860, y: 1960 },
            // Recessed SW Military Harbor Basin + Concrete Pier A
            { x: 860, y: 1840 }, { x: 460, y: 1840 }, { x: 460, y: 1640 }, { x: 740, y: 1640 },
            { x: 740, y: 1460 }, { x: 380, y: 1240 }, { x: 320, y: 760 }
        ],
        islandZone: { cx: 2000, cy: 1250, rx: 1680, ry: 980 },
        // Split insertion: Mũi A on SW Concrete Pier; Mũi B on NE Runway Breakwater
        squadSpawns: [
            { x: 540, y: 1730 },  // [1] Chỉ huy -> Mũi A (Cầu cảng Tây Nam)
            { x: 3560, y: 560 },  // [2] Bắn tỉa -> Mũi B (Đê Đông Bắc)
            { x: 610, y: 1710 },  // [3] Công binh -> Mũi A
            { x: 3490, y: 615 },  // [4] Liên lạc -> Mũi B
            { x: 580, y: 1775 }   // [5] Quân Y -> Mũi A
        ],
        floors: [
            { x: 1820, y: 840, w: 420, h: 270, color: '#2b333a', label: 'SỞ CHỈ HUY ĐẢO (HQ)' },
            { x: 1120, y: 820, w: 420, h: 230, color: '#33362f', label: 'KHU NHÀ Ở SĨ QUAN & LÍNH' },
            { x: 1180, y: 1620, w: 390, h: 180, color: '#38342a', label: 'NHÀ ĂN & HẬU CẦN DOANH TRẠI' },
            { x: 2480, y: 830, w: 410, h: 240, color: '#2e3538', label: 'KHO TÊN LỬA PHÒNG KHÔNG' },
            { x: 2420, y: 1320, w: 380, h: 230, color: '#303430', label: 'TRẠM ĐIỆN & KỸ THUẬT ĐẢO' },
            { x: 760, y: 780, w: 220, h: 200, color: '#2c3135', label: 'NHÀ CHỨA MÁY BAY' },
            { x: 2940, y: 1220, w: 260, h: 220, color: '#32362e', label: 'DOANH TRẠI CẢNH VỆ ĐÔNG' }
        ],
        mountains: [],
        vantagePoints: [
            { x: 2030, y: 760, r: 48, label: '🗼 THÁP KHÔNG LƯU SÂN BAY' },
            { x: 860, y: 1260, r: 48, label: '🗼 Ụ PHÁO PHÒNG THỦ TÂY' },
            { x: 3120, y: 1120, r: 48, label: '🗼 Ụ PHÁO PHÒNG THỦ ĐÔNG' },
            { x: 2020, y: 2090, r: 48, label: '⛰️ ĐÀI QUAN SÁT BỜ NAM' },
            { x: 3060, y: 360, r: 46, label: '🗼 THÁP CANH ĐẦU ĐƯỜNG BĂNG' }
        ],
        walls: [
            ...boxWalls('hq27', 1820, 840, 420, 270, [
                { side: 'bottom', start: 145, end: 275 },
                { side: 'top', start: 145, end: 275 },
                { side: 'left', start: 80, end: 190 },
                { side: 'right', start: 80, end: 190 }
            ]),
            ...boxWalls('sam27', 2480, 830, 410, 240, [
                { side: 'bottom', start: 135, end: 275 },
                { side: 'left', start: 70, end: 170 }
            ]),
            { id: 'weak27_sam', x1: 2890, y1: 900, x2: 2890, y2: 995, type: 'weak_wall' },
            ...boxWalls('pwr27', 2420, 1320, 380, 230, [
                { side: 'top', start: 125, end: 255 },
                { side: 'bottom', start: 125, end: 255 },
                { side: 'left', start: 65, end: 165 }
            ]),
            { id: 'sb27_1', x1: 1140, y1: 1960, x2: 1320, y2: 1960, type: 'sandbag' },
            { id: 'sb27_2', x1: 1840, y1: 2020, x2: 2040, y2: 2020, type: 'sandbag' },
            { id: 'sb27_3', x1: 2560, y1: 1940, x2: 2740, y2: 1940, type: 'sandbag' },
            { id: 'sb27_4', x1: 1680, y1: 1280, x2: 1680, y2: 1440, type: 'sandbag' },
            { id: 'sb27_5', x1: 2320, y1: 920, x2: 2320, y2: 1060, type: 'sandbag' },
            { id: 'sb27_6', x1: 3040, y1: 780, x2: 3040, y2: 920, type: 'sandbag' }
        ],
        coverZones: [
            { x: 960, y: 1640, r: 62 }, { x: 940, y: 1460, r: 60 }, { x: 640, y: 1080, r: 64 },
            { x: 1720, y: 1640, r: 62 }, { x: 2220, y: 1640, r: 62 }, { x: 2920, y: 1620, r: 64 },
            { x: 3180, y: 1460, r: 62 }, { x: 3260, y: 880, r: 58 }, { x: 2740, y: 340, r: 58 },
            { x: 1840, y: 340, r: 58 }, { x: 1040, y: 340, r: 58 }, { x: 560, y: 780, r: 62 },
            { x: 1660, y: 980, r: 48, style: 'crates' }, { x: 2320, y: 1220, r: 48, style: 'crates' }
        ],
        tunnels: [
            { id: 'tun27_w', ax: 1020, ay: 1860, bx: 1380, by: 1080, label: 'HẦM HÀO BỜ NAM ↔ KHU NHÀ Ở' },
            { id: 'tun27_e', ax: 3060, ay: 1020, bx: 2220, by: 1180, label: 'HẦM NGẦM ĐÔNG ↔ SỞ CHỈ HUY' }
        ],
        barrels: [
            { id: 'brl27_1', x: 1340, y: 1720 }, { id: 'brl27_2', x: 1740, y: 1380 },
            { id: 'brl27_3', x: 2380, y: 960 }, { id: 'brl27_4', x: 2020, y: 1180 },
            { id: 'brl27_5', x: 2840, y: 1440 }, { id: 'brl27_6', x: 1420, y: 740 }
        ],
        cameras: [
            { id: 'cam27_1', x: 1820, y: 1110, baseAngle: Math.PI * 0.72, sweep: 0.8, range: 260, fov: 0.9, speed: 0.55 },
            { id: 'cam27_2', x: 2480, y: 1070, baseAngle: Math.PI * 0.5, sweep: 0.8, range: 260, fov: 0.9, speed: 0.6 },
            { id: 'cam27_3', x: 2420, y: 1320, baseAngle: -Math.PI * 0.5, sweep: 0.75, range: 255, fov: 0.9, speed: 0.55 }
        ],
        lasers: [
            { id: 'las27_1', x1: 2615, y1: 1070, x2: 2755, y2: 1070, zone: 'island' },
            { id: 'las27_2', x1: 1965, y1: 1110, x2: 2095, y2: 1110, zone: 'island' }
        ],
        breakers: [
            { id: 'brk27_1', x: 2610, y: 1435, label: 'TRẠM ĐIỆN TRUNG TÂM ĐẢO', zone: 'island', required: true }
        ],
        hostages: [],
        intels: [
            { id: 'int27_hq', label: 'TÀI LIỆU MẬT SỞ CHỈ HUY ĐẢO', x: 2030, y: 970 }
        ],
        c4Targets: [
            { id: 'c4_27_rad', label: 'TRẠM RADAR ĐẢO A2', x: 1380, y: 365 },
            { id: 'c4_27_sam', label: 'KHO TÊN LỬA PHÒNG KHÔNG', x: 2685, y: 950 }
        ],
        enemies: [
            { id: 'e27_apc', role: 'apc', x: 2020, y: 535, hp: 540, visionRange: 310, fov: 1.2, patrol: [{ x: 1080, y: 535 }, { x: 2880, y: 535 }], lookAngle: 0 },
            { id: 'e27_r1', role: 'rifle', x: 1380, y: 420, hp: 105, visionRange: 245, fov: 1.2, patrol: [{ x: 1220, y: 420 }, { x: 1560, y: 420 }], lookAngle: Math.PI / 2 },
            { id: 'e27_r2', role: 'sniper', x: 2030, y: 760, hp: 105, visionRange: 440, fov: 1.0, patrol: [{ x: 2030, y: 760 }], lookAngle: Math.PI * 0.65 },
            { id: 'e27_r3', role: 'at', x: 2880, y: 700, hp: 130, visionRange: 285, fov: 1.2, patrol: [{ x: 2740, y: 700 }, { x: 3020, y: 700 }], lookAngle: 0 },
            { id: 'e27_f1', role: 'rifle', x: 1380, y: 1360, hp: 105, visionRange: 245, fov: 1.2, patrol: [{ x: 1180, y: 1360 }, { x: 1580, y: 1360 }], lookAngle: Math.PI },
            { id: 'e27_f2', role: 'heavy', x: 1360, y: 1710, hp: 200, visionRange: 235, fov: 1.15, patrol: [{ x: 1220, y: 1710 }, { x: 1540, y: 1710 }], lookAngle: Math.PI },
            { id: 'e27_f3', role: 'rifle', x: 1320, y: 940, hp: 105, visionRange: 245, fov: 1.2, patrol: [{ x: 1160, y: 940 }, { x: 1500, y: 940 }], lookAngle: Math.PI / 2 },
            { id: 'e27_f4', role: 'officer', x: 1690, y: 1420, hp: 120, visionRange: 250, fov: 1.2, patrol: [{ x: 1650, y: 1260 }, { x: 1740, y: 1560 }], lookAngle: Math.PI },
            { id: 'e27_s1', role: 'heavy', x: 2640, y: 950, hp: 205, visionRange: 235, fov: 1.15, patrol: [{ x: 2520, y: 950 }, { x: 2820, y: 950 }], lookAngle: Math.PI / 2 },
            { id: 'e27_s2', role: 'rifle', x: 2620, y: 1190, hp: 105, visionRange: 245, fov: 1.2, patrol: [{ x: 2460, y: 1190 }, { x: 2820, y: 1190 }], lookAngle: 0 },
            { id: 'e27_s3', role: 'heavy', x: 2610, y: 1450, hp: 200, visionRange: 235, fov: 1.15, patrol: [{ x: 2460, y: 1450 }, { x: 2760, y: 1450 }], lookAngle: Math.PI / 2 },
            { id: 'e27_s4', role: 'sniper', x: 3120, y: 1120, hp: 105, visionRange: 440, fov: 1.0, patrol: [{ x: 3120, y: 1120 }], lookAngle: Math.PI },
            { id: 'e27_t1', role: 'rifle', x: 1920, y: 1980, hp: 105, visionRange: 245, fov: 1.2, patrol: [{ x: 1640, y: 1980 }, { x: 2240, y: 1980 }], lookAngle: Math.PI / 2 },
            { id: 'e27_t2', role: 'at', x: 2620, y: 1900, hp: 130, visionRange: 285, fov: 1.2, patrol: [{ x: 2440, y: 1900 }, { x: 2840, y: 1900 }], lookAngle: Math.PI / 2 },
            { id: 'e27_hq1', role: 'heavy', x: 1920, y: 990, hp: 205, visionRange: 235, fov: 1.15, patrol: [{ x: 1860, y: 920 }, { x: 1980, y: 1060 }], lookAngle: Math.PI / 2 },
            { id: 'e27_hq2', role: 'officer', x: 2140, y: 990, hp: 120, visionRange: 250, fov: 1.2, patrol: [{ x: 2080, y: 920 }, { x: 2200, y: 1060 }], lookAngle: Math.PI / 2 },
            { id: 'boss_27', role: 'boss', isBoss: true, name: 'TƯ LỆNH ĐẢO', x: 2030, y: 900, hp: 390, visionRange: 275, fov: 1.25, patrol: [{ x: 1900, y: 900 }, { x: 2160, y: 900 }], lookAngle: Math.PI / 2 }
        ]
    },

    // OP-28 TRUNG TÂM VŨ TRỤ CAPE CANAVERAL — SPACEX (HƯ CẤU — 2 GIAI ĐOẠN LẬT MẶT NỘI GIÁN!)
    {
        id: 28, code: 'OP-28', baseReward: 2850, fogOfWar: false,
        alliedApcSpawn: { x: 495, y: 1940 },
        hasTraitorRevealTwist: true,
        worldW: 3600, worldH: 2300,
        name: 'CAPE CANAVERAL: GIẢI CỨU TRUNG TÂM VŨ TRỤ',
        inspiration: '🚀 Khu phóng tàu vũ trụ & vệ tinh SpaceX (3600×2300) • 👨‍💼 Giải cứu Elon Musk & các Nhà khoa học • 🕵️ Cú twist: Elon Musk chỉ điểm 3 Nhà khoa học bị mua chuộc để truy lùng tiêu diệt!',
        terrain: 'spaceport', terrainLabel: 'Trung tâm Phóng Tàu Vũ trụ Cape Canaveral (3600×2300)',
        weather: 'none', difficulty: '★★★★★ (SIÊU TÌNH BÁO)', diffColor: 'text-cyan-300',
        briefing: 'KỊCH BẢN HƯ CẤU: Liên minh đặc vụ tình báo đối địch đã bất ngờ đánh chiếm Trung tâm phóng tên lửa & vệ tinh SpaceX tại Mũi Canaveral, bắt giữ Elon Musk và các nhà khoa học đầu ngành! Xuất phát từ Bãi hạ cánh LZ-1 cùng Xe Bọc Thép [6]: (1) Giải cứu ELON MUSK tại Trung tâm Điều khiển Phóng cùng 2 Nhà khoa học trung thành; (2) Ngay khi tiếp cận được Elon Musk, ông sẽ cung cấp danh tính 3 NHÀ KHOA HỌC BỊ MUA CHUỘC đang cải trang lẩn trốn trong Nhà lắp ráp VAB, Lab Starlink & Bệ phóng LC-39A — hãy truy lùng và tiêu diệt cả 3 kẻ phản bội để ngăn công nghệ tên lửa bị đánh cắp, rồi hộ tống con tin về LZ-1!',
        extraction: { x: 340, y: 1940, r: 115, label: 'BÃI HẠ CÁNH LZ-1 (RÚT QUÂN)', type: 'heli' },
        requireSquadExtract: false,
        squadSpawns: [
            { x: 255, y: 1890 }, { x: 310, y: 1855 }, { x: 380, y: 1875 },
            { x: 270, y: 1995 }, { x: 350, y: 2020 }
        ],
        floors: [
            { x: 760, y: 340, w: 560, h: 380, color: '#27313b', label: 'NHÀ LẮP RÁP TÊN LỬA (VAB)' },
            { x: 1520, y: 960, w: 520, h: 340, color: '#25323d', label: 'TRUNG TÂM ĐIỀU KHIỂN PHÓNG (MCC)' },
            { x: 2260, y: 1280, w: 520, h: 320, color: '#24303a', label: 'PHÒNG LAB VỆ TINH STARLINK' },
            { x: 1460, y: 1640, w: 420, h: 220, color: '#2b3336', label: 'TRẠM ĐIỆN & MÁY CHỦ DỮ LIỆU' },
            { x: 780, y: 1120, w: 360, h: 240, color: '#2e3438', label: 'KHU HÀNH CHÍNH & AN NINH' }
        ],
        mountains: [],
        vantagePoints: [
            { x: 2780, y: 365, r: 46, label: '🗼 THÁP PHÓNG LC-39A' },
            { x: 1040, y: 340, r: 46, label: '🗼 MÁI NHÀ LẮP RÁP VAB' },
            { x: 1780, y: 960, r: 46, label: '🗼 MÁI TRUNG TÂM ĐIỀU KHIỂN' },
            { x: 2520, y: 1280, r: 46, label: '🗼 MÁI LAB STARLINK' },
            { x: 3060, y: 1180, r: 46, label: '🗼 ĐÀI QUAN SÁT BỜ BIỂN' }
        ],
        walls: [
            ...boxWalls('vab28', 760, 340, 560, 380, [
                { side: 'bottom', start: 210, end: 350 },
                { side: 'right', start: 130, end: 250 },
                { side: 'left', start: 130, end: 250 }
            ]),
            ...boxWalls('mcc28', 1520, 960, 520, 340, [
                { side: 'bottom', start: 190, end: 330 },
                { side: 'top', start: 190, end: 330 },
                { side: 'left', start: 110, end: 230 },
                { side: 'right', start: 110, end: 230 }
            ]),
            ...boxWalls('lab28', 2260, 1280, 520, 320, [
                { side: 'left', start: 100, end: 220 },
                { side: 'top', start: 190, end: 330 },
                { side: 'bottom', start: 190, end: 330 }
            ]),
            { id: 'weak28_lab', x1: 2780, y1: 1390, x2: 2780, y2: 1490, type: 'weak_wall' },
            ...boxWalls('srv28', 1460, 1640, 420, 220, [
                { side: 'left', start: 60, end: 160 },
                { side: 'right', start: 60, end: 160 },
                { side: 'top', start: 150, end: 270 }
            ]),
            { id: 'sb28_1', x1: 1220, y1: 1520, x2: 1380, y2: 1520, type: 'sandbag' },
            { id: 'sb28_2', x1: 1700, y1: 1420, x2: 1860, y2: 1420, type: 'sandbag' },
            { id: 'sb28_3', x1: 2120, y1: 1080, x2: 2120, y2: 1240, type: 'sandbag' },
            { id: 'sb28_4', x1: 2380, y1: 680, x2: 2540, y2: 680, type: 'sandbag' },
            { id: 'sb28_5', x1: 1380, y1: 620, x2: 1540, y2: 620, type: 'sandbag' }
        ],
        coverZones: [
            { x: 640, y: 1580, r: 62 }, { x: 980, y: 1640, r: 62 }, { x: 1280, y: 1840, r: 60 },
            { x: 2040, y: 1820, r: 62 }, { x: 2620, y: 1840, r: 64 }, { x: 2940, y: 1560, r: 62 },
            { x: 2980, y: 920, r: 62 }, { x: 2120, y: 760, r: 58 }, { x: 1520, y: 740, r: 58 },
            { x: 560, y: 860, r: 62 }, { x: 560, y: 520, r: 60 }, { x: 1620, y: 320, r: 58 },
            { x: 1240, y: 1080, r: 48, style: 'crates' }, { x: 2160, y: 1440, r: 48, style: 'crates' }
        ],
        tunnels: [
            { id: 'tun28_1', ax: 1240, ay: 680, bx: 2540, by: 640, label: 'HẦM CÁP BỆ PHÓNG VAB ↔ LC-39A' },
            { id: 'tun28_2', ax: 1680, ay: 1560, bx: 2340, by: 1560, label: 'HẦM KỸ THUẬT MÁY CHỦ ↔ STARLINK' }
        ],
        barrels: [
            { id: 'brl28_1', x: 1420, y: 1120 }, { id: 'brl28_2', x: 2180, y: 1360 },
            { id: 'brl28_3', x: 2620, y: 535 }, { id: 'brl28_4', x: 1060, y: 780 },
            { id: 'brl28_5', x: 1960, y: 1720 }, { id: 'brl28_6', x: 1840, y: 535 }
        ],
        cameras: [
            { id: 'cam28_1', x: 1520, y: 1300, baseAngle: Math.PI * 0.72, sweep: 0.8, range: 260, fov: 0.9, speed: 0.55 },
            { id: 'cam28_2', x: 2260, y: 1280, baseAngle: Math.PI, sweep: 0.8, range: 260, fov: 0.9, speed: 0.6 },
            { id: 'cam28_3', x: 1320, y: 340, baseAngle: Math.PI * 0.2, sweep: 0.75, range: 255, fov: 0.9, speed: 0.55 }
        ],
        lasers: [
            { id: 'las28_1', x1: 1710, y1: 1300, x2: 1850, y2: 1300, zone: 'spacex' },
            { id: 'las28_2', x1: 2260, y1: 1380, x2: 2260, y2: 1500, zone: 'spacex' }
        ],
        breakers: [
            { id: 'brk28_1', x: 1670, y: 1750, label: 'TRẠM ĐIỆN AN NINH SPACEX', zone: 'spacex', required: true }
        ],
        // Rescuing Elon Musk (isElonMusk: true) reveals the 3 bribed traitor scientists!
        hostages: [
            { id: 'h28_elon', isElonMusk: true, label: 'ELON MUSK (CEO SPACEX)', x: 1780, y: 1125 },
            { id: 'h28_sci1', label: 'NHÀ KHOA HỌC TRƯỞNG (VAB)', x: 960, y: 520 },
            { id: 'h28_sci2', label: 'KỸ SƯ VỆ TINH (STARLINK)', x: 2560, y: 1460 }
        ],
        intels: [], c4Targets: [],
        enemies: [
            // 3 Bribed Traitor Scientists (disguised until Elon Musk is reached & reveals their names!)
            { id: 'traitor28_1', role: 'traitor_sci', isTraitorSci: true, moleDisguised: true, name: 'DR. VOLKOV (PHẢN BỘI)', x: 1160, y: 470, hp: 140, visionRange: 245, fov: 1.25, patrol: [{ x: 1080, y: 440 }, { x: 1240, y: 580 }], lookAngle: Math.PI / 2 },
            { id: 'traitor28_2', role: 'traitor_sci', isTraitorSci: true, moleDisguised: true, name: 'DR. CHEN (PHẢN BỘI)', x: 2420, y: 1380, hp: 140, visionRange: 245, fov: 1.25, patrol: [{ x: 2350, y: 1360 }, { x: 2660, y: 1380 }], lookAngle: Math.PI },
            { id: 'traitor28_3', role: 'traitor_sci', isTraitorSci: true, moleDisguised: true, name: 'DR. KIROV (PHẢN BỘI)', x: 2780, y: 635, hp: 150, visionRange: 255, fov: 1.25, patrol: [{ x: 2640, y: 635 }, { x: 2920, y: 635 }], lookAngle: Math.PI },
            // Hostile Intelligence Commandos, Snipers, APC & Commander
            { id: 'e28_apc', role: 'apc', x: 1840, y: 535, hp: 540, visionRange: 310, fov: 1.2, patrol: [{ x: 1360, y: 535 }, { x: 2480, y: 535 }], lookAngle: 0 },
            { id: 'e28_1', role: 'rifle', x: 960, y: 1240, hp: 105, visionRange: 245, fov: 1.2, patrol: [{ x: 820, y: 1240 }, { x: 1120, y: 1240 }], lookAngle: Math.PI },
            { id: 'e28_2', role: 'heavy', x: 1620, y: 1750, hp: 200, visionRange: 235, fov: 1.15, patrol: [{ x: 1520, y: 1750 }, { x: 1820, y: 1750 }], lookAngle: Math.PI },
            { id: 'e28_3', role: 'officer', x: 1640, y: 1125, hp: 125, visionRange: 250, fov: 1.2, patrol: [{ x: 1580, y: 1040 }, { x: 1680, y: 1220 }], lookAngle: Math.PI },
            { id: 'e28_4', role: 'heavy', x: 1920, y: 1125, hp: 205, visionRange: 235, fov: 1.15, patrol: [{ x: 1860, y: 1040 }, { x: 1980, y: 1220 }], lookAngle: 0 },
            { id: 'e28_5', role: 'sniper', x: 1780, y: 960, hp: 105, visionRange: 440, fov: 1.0, patrol: [{ x: 1780, y: 960 }], lookAngle: Math.PI / 2 },
            { id: 'e28_6', role: 'rifle', x: 860, y: 610, hp: 105, visionRange: 245, fov: 1.2, patrol: [{ x: 810, y: 440 }, { x: 920, y: 660 }], lookAngle: Math.PI / 2 },
            { id: 'e28_7', role: 'heavy', x: 1040, y: 650, hp: 200, visionRange: 235, fov: 1.15, patrol: [{ x: 860, y: 650 }, { x: 1240, y: 650 }], lookAngle: Math.PI / 2 },
            { id: 'e28_8', role: 'rifle', x: 2480, y: 1520, hp: 105, visionRange: 245, fov: 1.2, patrol: [{ x: 2320, y: 1520 }, { x: 2700, y: 1520 }], lookAngle: Math.PI },
            { id: 'e28_9', role: 'at', x: 2180, y: 1180, hp: 130, visionRange: 285, fov: 1.2, patrol: [{ x: 2180, y: 1060 }, { x: 2180, y: 1320 }], lookAngle: Math.PI },
            { id: 'e28_10', role: 'sniper', x: 2780, y: 365, hp: 105, visionRange: 440, fov: 1.0, patrol: [{ x: 2780, y: 365 }], lookAngle: Math.PI * 0.75 },
            { id: 'e28_11', role: 'rifle', x: 2660, y: 740, hp: 105, visionRange: 245, fov: 1.2, patrol: [{ x: 2540, y: 740 }, { x: 2880, y: 740 }], lookAngle: Math.PI / 2 },
            { id: 'boss_28', role: 'boss', isBoss: true, name: 'ĐẶC VỤ TRƯỞNG CHIẾN DỊCH', x: 1780, y: 1240, hp: 380, visionRange: 270, fov: 1.25, patrol: [{ x: 1640, y: 1240 }, { x: 1920, y: 1240 }], lookAngle: Math.PI / 2 }
        ]
    },

    // OP-29 CHIẾN DỊCH A3 — SIÊU ĐẢO SAN HÔ & ĐÁNH CHÌM TÀU SÂN BAY (HƯ CẤU — SIÊU MAP CỰC ĐẠI 4600x3200!)
    {
        id: 29, code: 'OP-29', baseReward: 3600, fogOfWar: false,
        hasCarrierSinkObjective: true,
        worldW: 4600, worldH: 3200,
        name: 'CHIẾN DỊCH A3: TÁI CHIẾM ĐẢO & ĐÁNH CHÌM TÀU SÂN BAY',
        inspiration: '🏝️ Siêu đảo san hô 4600×3200 (lớn & khó nhất game) • 🚤 Xuồng A & B bơi bí mật • 📡 Tor-M1 & HQ-19 • 🚙 10 Xe bọc thép ZBD-05 • 🚢 Tàu sân bay J-20 & Treo cờ VNA!',
        insertionBoats: [{ x: 260, y: 300, rx: 88, ry: 68 }, { x: 295, y: 2925, rx: 88, ry: 68 }],
        terrain: 'atoll_a3', terrainLabel: 'Đảo San Hô Cải Tạo & Tàu Sân Bay Địch (4600×3200)',
        weather: 'none', difficulty: '★★★★★ (SIÊU CỰC KHÓ)', diffColor: 'text-red-400',
        briefing: 'KỊCH BẢN HƯ CẤU: Quân đội VNA mở Chiến dịch A3 tái chiếm đảo san hô bị PLB chiếm đóng trái phép với hệ thống phòng thủ cực dày: chiến hào zic-zac, 5 Xe bọc thép ZBD-05, trận địa phòng không Tor-M1, HQ-19 và Tàu Sân Bay địch (có HQ-19 & tiêm kích J-20) neo ngoài khơi Đông Bắc! Xuất phát từ 2 xuồng đổ bộ bí mật Hướng A (Tây Bắc) & Hướng B (Tây Nam) — canh lính gác quay đi để bơi bí mật lên đảo: (1) Tiếp cận Tàu Sân Bay diệt 4 lính trực chiến hệ thống phòng thủ; (2) Hack Hệ thống Tên lửa Chống Hạm tại Khu A2 để bắn chìm Tàu Sân Bay; (3) Lấy Tài liệu mật, Treo cờ VNA tại Nhà Chỉ Huy & tiêu diệt Chỉ huy PLB!',
        extraction: { x: 3180, y: 2320, r: 115, label: 'QUẢNG TRƯỜNG CỘT CỜ VNA (CHIẾM ĐẢO)', type: 'heli' },
        requireSquadExtract: false,
        flagPole: { x: 3180, y: 2295, label: 'CỘT CỜ VNA TRÊN ĐẢO' },
        carrierRect: { x: 3180, y: 150, w: 1260, h: 390 },
        // Exact C-shaped horseshoe atoll polygon matching hand-drawn sketch!
        islandPoly: [
            { x: 1460, y: 150 }, { x: 1760, y: 210 }, { x: 1960, y: 560 }, { x: 1840, y: 840 },
            { x: 1480, y: 920 }, { x: 1320, y: 1260 }, { x: 1620, y: 1780 }, { x: 2280, y: 2040 },
            { x: 2880, y: 1920 }, { x: 3060, y: 1620 }, { x: 3160, y: 1220 }, { x: 3440, y: 1220 },
            { x: 3680, y: 1740 }, { x: 3740, y: 2440 }, { x: 3440, y: 2740 }, { x: 2360, y: 2760 },
            { x: 1460, y: 2560 }, { x: 760, y: 2080 }, { x: 440, y: 1580 }, { x: 560, y: 960 },
            { x: 960, y: 420 }
        ],
        // Inner turquoise lagoon carved inside the horseshoe
        lagoonPoly: [
            { x: 1520, y: 960 }, { x: 1980, y: 860 }, { x: 2640, y: 1020 }, { x: 3060, y: 1340 },
            { x: 2940, y: 1820 }, { x: 2320, y: 2020 }, { x: 1740, y: 1740 }, { x: 1420, y: 1280 }
        ],
        // Walkable concrete piers extending into the lagoon
        pierPolys: [
            // Bến tàu Bắc
            [{ x: 1280, y: 920 }, { x: 1740, y: 1080 }, { x: 1700, y: 1170 }, { x: 1240, y: 1010 }],
            // Bến tàu Nam (T-pier)
            [{ x: 1620, y: 2120 }, { x: 2220, y: 1660 }, { x: 2300, y: 1750 }, { x: 1700, y: 2210 }],
            [{ x: 2060, y: 1560 }, { x: 2540, y: 1980 }, { x: 2460, y: 2050 }, { x: 1980, y: 1630 }]
        ],
        // Zigzag coastal trenches from user's sketch!
        trenches: [
            // NW outer seawall zigzag trench
            [{ x: 640, y: 1120 }, { x: 760, y: 980 }, { x: 690, y: 860 }, { x: 860, y: 720 }, { x: 860, y: 610 }, { x: 980, y: 460 }, { x: 1120, y: 340 }],
            // North tip zigzag trench
            [{ x: 1640, y: 340 }, { x: 1760, y: 460 }, { x: 1680, y: 580 }, { x: 1840, y: 700 }, { x: 1660, y: 790 }],
            // SW Outer Coastal zigzag trench (right between the SW sea and Hangar 1 & Hangar 2!)
            [{ x: 580, y: 1640 }, { x: 710, y: 1720 }, { x: 640, y: 1830 }, { x: 790, y: 1920 }, { x: 760, y: 2020 }, { x: 930, y: 2130 }, { x: 960, y: 2200 }, { x: 1120, y: 2280 }, { x: 1280, y: 2370 }],
            // SW Hangar inner lagoon-side zigzag trench
            [{ x: 1320, y: 1520 }, { x: 1420, y: 1630 }, { x: 1350, y: 1740 }, { x: 1500, y: 1860 }, { x: 1440, y: 1980 }, { x: 1580, y: 2080 }],
            // South A1-A2-A3 outer zigzag trench
            [{ x: 1380, y: 2420 }, { x: 1560, y: 2340 }, { x: 1740, y: 2480 }, { x: 1960, y: 2400 }, { x: 2180, y: 2560 }, { x: 2440, y: 2460 }, { x: 2680, y: 2600 }],
            // East seawall zigzag trench up to Radar Tower
            [{ x: 3480, y: 2320 }, { x: 3380, y: 2180 }, { x: 3510, y: 2040 }, { x: 3390, y: 1880 }, { x: 3500, y: 1720 }, { x: 3360, y: 1560 }, { x: 3440, y: 1420 }]
        ],
        // Explicit 4 Air-Defense SAM Systems: 2x Tor-M1 on island + HQ-19 on island + HQ-19 on Aircraft Carrier!
        samSites: [
            { x: 1640, y: 740, label: 'TOR-M1 (ĐƯỜNG BĂNG BẮC)' },
            { x: 1980, y: 2450, label: 'TOR-M1 (KHU A1-A2 NAM)' },
            { x: 3260, y: 1560, label: 'HQ-19 (THÁP RADAR ĐÔNG)' },
            { x: 3920, y: 290, label: 'HQ-19 (TÀU SÂN BAY ĐỊCH)' }
        ],
        // Split Stealth Amphibious Insertion: Boat A (NW Ocean) & Boat B (SW Ocean)
        squadSpawns: [
            { x: 245, y: 270 },   // [1] Chỉ huy -> Hướng A (Bơi bí mật vào đường băng Bắc)
            { x: 280, y: 2900 },  // [2] Bắn tỉa -> Hướng B (Bơi bí mật vào Hangar / A1)
            { x: 290, y: 315 },   // [3] Công binh -> Hướng A
            { x: 325, y: 2945 },  // [4] Liên lạc -> Hướng B
            { x: 225, y: 325 }    // [5] Quân Y -> Hướng A
        ],
        floors: [
            { x: 920, y: 1710, w: 310, h: 165, color: '#2b333a', label: 'HANGAR 1 (BẢO DƯỠNG TIÊM KÍCH)' },
            { x: 1080, y: 1930, w: 310, h: 165, color: '#2b333a', label: 'HANGAR 2 (KHO VŨ KHÍ KHÔNG QUÂN)' },
            { x: 1420, y: 2140, w: 260, h: 210, color: '#33362e', label: 'KHU A1 (DOANH TRẠI & KHO ĐẠN)' },
            { x: 1780, y: 2220, w: 380, h: 220, color: '#2d3538', label: 'KHU A2 (TÊN LỬA CHỐNG HẠM YJ-18)' },
            { x: 2260, y: 2300, w: 280, h: 200, color: '#33362e', label: 'KHU A3 (HẬU CẦN & NHÀ ĂN PLB)' },
            { x: 2920, y: 2340, w: 520, h: 240, color: '#3a2926', label: 'NHÀ CHỈ HUY ĐẢO PLB (HQ)' },
            { x: 1520, y: 510, w: 260, h: 170, color: '#2e3430', label: 'TRẠM ĐIỀU HÀNH ĐƯỜNG BĂNG BẮC' },
            { x: 3120, y: 1680, w: 260, h: 190, color: '#323630', label: 'DOANH TRẠI PHÒNG KHÔNG ĐÔNG' }
        ],
        mountains: [],
        vantagePoints: [
            { x: 1700, y: 310, r: 46, label: '🗼 CHÒI GÁC ĐẦU BẮC' },
            { x: 560, y: 1520, r: 46, label: '🗼 CHÒI GÁC TÂY ĐƯỜNG BĂNG' },
            { x: 1320, y: 2240, r: 46, label: '🗼 CHÒI GÁC KHU A1' },
            { x: 2560, y: 2520, r: 46, label: '🗼 CHÒI GÁC KHU A3' },
            { x: 3280, y: 1340, r: 52, label: '🗼 THÁP RADAR & HẢI ĐĂNG ĐÔNG' },
            { x: 3560, y: 2440, r: 46, label: '🗼 CHÒI GÁC ĐÔNG NAM HQ' }
        ],
        walls: [
            ...boxWalls('h1_29', 920, 1710, 310, 165, [{ side: 'left', start: 40, end: 125 }, { side: 'right', start: 40, end: 125 }, { side: 'bottom', start: 105, end: 205 }]),
            ...boxWalls('h2_29', 1080, 1930, 310, 165, [{ side: 'left', start: 40, end: 125 }, { side: 'right', start: 40, end: 125 }, { side: 'top', start: 105, end: 205 }]),
            ...boxWalls('a2_29', 1780, 2220, 380, 220, [
                { side: 'top', start: 120, end: 260 },
                { side: 'left', start: 60, end: 160 },
                { side: 'right', start: 60, end: 160 }
            ]),
            { id: 'weak29_a2', x1: 1910, y1: 2440, x2: 2030, y2: 2440, type: 'weak_wall' },
            ...boxWalls('hq29', 2920, 2340, 520, 240, [
                { side: 'top', start: 190, end: 330 },
                { side: 'left', start: 70, end: 170 },
                { side: 'right', start: 70, end: 170 }
            ]),
            { id: 'weak29_hq', x1: 3120, y1: 2580, x2: 3240, y2: 2580, type: 'weak_wall' },
            // Sandbags along trenches & HQ approaches
            { id: 'sb29_1', x1: 1510, y1: 720, x2: 1650, y2: 720, type: 'sandbag' },
            { id: 'sb29_2', x1: 1460, y1: 1980, x2: 1620, y2: 1980, type: 'sandbag' },
            { id: 'sb29_3', x1: 2680, y1: 2380, x2: 2820, y2: 2380, type: 'sandbag' },
            { id: 'sb29_4', x1: 3120, y1: 1960, x2: 3280, y2: 1960, type: 'sandbag' },
            { id: 'sb29_5', x1: 3560, y1: 310, x2: 3560, y2: 430, type: 'sandbag' },
            { id: 'sb29_sw1', x1: 720, y1: 1770, x2: 830, y2: 1840, type: 'sandbag' },
            { id: 'sb29_sw2', x1: 870, y1: 2030, x2: 990, y2: 2110, type: 'sandbag' }
        ],
        coverZones: [
            { x: 860, y: 1280, r: 58 }, { x: 1180, y: 920, r: 58 }, { x: 760, y: 1640, r: 56 }, { x: 1680, y: 2460, r: 58 },
            { x: 2180, y: 2580, r: 58 }, { x: 2740, y: 2560, r: 62 }, { x: 2960, y: 2120, r: 56 },
            { x: 3380, y: 2160, r: 58 }, { x: 3520, y: 1940, r: 58 }, { x: 3420, y: 1620, r: 56 },
            { x: 3340, y: 1160, r: 52 }, { x: 1040, y: 620, r: 54 }, { x: 1460, y: 420, r: 52 }
        ],
        trees: [
            { x: 920, y: 760, r: 40 }, { x: 1080, y: 840, r: 42 }, { x: 1680, y: 480, r: 38 },
            { x: 1720, y: 2540, r: 42 },
            { x: 2580, y: 2420, r: 44 }, { x: 2840, y: 2240, r: 44 }, { x: 3020, y: 2140, r: 42 },
            { x: 3360, y: 2140, r: 42 }, { x: 3540, y: 2220, r: 44 }, { x: 3560, y: 1840, r: 42 },
            { x: 3440, y: 1460, r: 40 }, { x: 2880, y: 2620, r: 44 }
        ],
        tunnels: [
            { id: 'tun29_1', ax: 1410, ay: 2010, bx: 2380, by: 2360, label: 'HẦM NGẦM HANGAR ↔ KHU A3' },
            { id: 'tun29_2', ax: 3040, ay: 2220, bx: 3260, by: 1460, label: 'HẦM ĐỊA ĐẠO HQ ↔ THÁP RADAR ĐÔNG' }
        ],
        barrels: [
            { id: 'brl29_1', x: 1260, y: 1830 }, { id: 'brl29_2', x: 1680, y: 2260 },
            { id: 'brl29_3', x: 2220, y: 2380 }, { id: 'brl29_4', x: 2860, y: 2440 },
            { id: 'brl29_5', x: 3320, y: 1760 }, { id: 'brl29_6', x: 1500, y: 620 },
            { id: 'brl29_7', x: 3680, y: 340 }
        ],
        cameras: [
            { id: 'cam29_1', x: 1780, y: 2220, baseAngle: -Math.PI * 0.65, sweep: 0.85, range: 265, fov: 0.9, speed: 0.55 },
            { id: 'cam29_2', x: 2920, y: 2340, baseAngle: -Math.PI * 0.75, sweep: 0.85, range: 270, fov: 0.9, speed: 0.6 },
            { id: 'cam29_3', x: 3280, y: 1340, baseAngle: Math.PI * 0.5, sweep: 0.9, range: 275, fov: 0.95, speed: 0.55 }
        ],
        lasers: [
            { id: 'las29_1', x1: 1900, y1: 2220, x2: 2040, y2: 2220, zone: 'a3_sec' },
            { id: 'las29_2', x1: 3110, y1: 2340, x2: 3250, y2: 2340, zone: 'a3_sec' }
        ],
        breakers: [
            { id: 'brk29_1', x: 2400, y: 2390, label: 'TRẠM ĐIỆN AN NINH KHU A3', zone: 'a3_sec', required: false }
        ],
        hostages: [],
        // 6 Chengdu J-20 Stealth Fighters parked on the 3000m NW Runway (destroy with C4, LAW, Grenades, Artillery, or CAS!)
        c4Targets: [
            { id: 'j20_29_1', label: 'TIÊM KÍCH J-20 #1', isJ20: true, angle: -0.98, x: 735, y: 1490 },
            { id: 'j20_29_2', label: 'TIÊM KÍCH J-20 #2', isJ20: true, angle: -0.98, x: 900, y: 1320 },
            { id: 'j20_29_3', label: 'TIÊM KÍCH J-20 #3', isJ20: true, angle: -0.98, x: 995, y: 1100 },
            { id: 'j20_29_4', label: 'TIÊM KÍCH J-20 #4', isJ20: true, angle: -0.98, x: 1165, y: 928 },
            { id: 'j20_29_5', label: 'TIÊM KÍCH J-20 #5', isJ20: true, angle: -0.98, x: 1260, y: 708 },
            { id: 'j20_29_6', label: 'TIÊM KÍCH J-20 #6', isJ20: true, angle: -0.98, x: 1428, y: 536 }
        ],
        // 2 Key Intels: Classified HQ Docs + Anti-Ship Missile System (requires clearing 4 Carrier Crew first!)
        intels: [
            { id: 'int29_docs', label: 'TÀI LIỆU MẬT NHÀ CHỈ HUY PLB', x: 3180, y: 2460 },
            { id: 'int29_asm', isAntiShipBattery: true, label: 'HỆ THỐNG TÊN LỬA CHỐNG HẠM (BẮN TÀU SÂN BAY)', x: 1970, y: 2330 }
        ],
        enemies: [
            // 10 Patrolling ZBD-05 Armored Vehicles (mật độ thiết giáp dày đặc toàn đảo!)
            { id: 'zbd29_1', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #1', x: 1180, y: 1040, hp: 540, visionRange: 305, fov: 1.15, patrol: [{ x: 960, y: 1460 }, { x: 1440, y: 680 }], lookAngle: -0.9 },
            { id: 'zbd29_2', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #2', x: 800, y: 1920, hp: 540, visionRange: 305, fov: 1.15, patrol: [{ x: 690, y: 1740 }, { x: 1080, y: 2240 }], lookAngle: 0.6 },
            { id: 'zbd29_3', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #3', x: 1440, y: 1980, hp: 540, visionRange: 305, fov: 1.15, patrol: [{ x: 1340, y: 1780 }, { x: 1640, y: 2140 }], lookAngle: 0.4 },
            { id: 'zbd29_4', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #4', x: 2040, y: 2510, hp: 560, visionRange: 310, fov: 1.15, patrol: [{ x: 1680, y: 2470 }, { x: 2420, y: 2540 }], lookAngle: 0 },
            { id: 'zbd29_5', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #5', x: 2660, y: 2520, hp: 560, visionRange: 310, fov: 1.15, patrol: [{ x: 2380, y: 2520 }, { x: 2890, y: 2460 }], lookAngle: Math.PI },
            { id: 'zbd29_6', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #6', x: 3180, y: 2210, hp: 560, visionRange: 310, fov: 1.15, patrol: [{ x: 2840, y: 2260 }, { x: 3480, y: 2180 }], lookAngle: Math.PI },
            { id: 'zbd29_7', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #7', x: 3440, y: 1760, hp: 540, visionRange: 305, fov: 1.15, patrol: [{ x: 3460, y: 2060 }, { x: 3340, y: 1460 }], lookAngle: -Math.PI / 2 },
            { id: 'zbd29_8', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #8', x: 1310, y: 1280, hp: 540, visionRange: 300, fov: 1.15, patrol: [{ x: 1220, y: 1080 }, { x: 1420, y: 1520 }], lookAngle: 0.9 },
            { id: 'zbd29_9', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #9', x: 1960, y: 2120, hp: 540, visionRange: 305, fov: 1.15, patrol: [{ x: 1720, y: 2080 }, { x: 2340, y: 2180 }], lookAngle: 0 },
            { id: 'zbd29_10', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #10', x: 1620, y: 740, hp: 540, visionRange: 305, fov: 1.15, patrol: [{ x: 1520, y: 420 }, { x: 1720, y: 780 }], lookAngle: 1.2 },
            // 4 Aircraft Carrier Air-Defense Crew (MUST eliminate before launching Anti-Ship Missiles!)
            { id: 'cc29_1', role: 'officer', isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY #1', x: 3440, y: 310, hp: 145, visionRange: 260, fov: 1.2, patrol: [{ x: 3320, y: 260 }, { x: 3560, y: 380 }], lookAngle: Math.PI },
            { id: 'cc29_2', role: 'heavy', isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY #2', x: 3740, y: 360, hp: 225, visionRange: 250, fov: 1.15, patrol: [{ x: 3640, y: 310 }, { x: 3860, y: 410 }], lookAngle: Math.PI },
            { id: 'cc29_3', role: 'rifle', isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY #3', x: 4060, y: 280, hp: 130, visionRange: 255, fov: 1.2, patrol: [{ x: 3960, y: 240 }, { x: 4180, y: 360 }], lookAngle: Math.PI },
            { id: 'cc29_4', role: 'heavy', isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY #4', x: 4260, y: 380, hp: 225, visionRange: 250, fov: 1.15, patrol: [{ x: 4140, y: 340 }, { x: 4340, y: 440 }], lookAngle: Math.PI },
            // NW Runway & North Coastal Trench Sentries (Boat A stealth entry zone)
            { id: 'e29_t1', role: 'rifle', x: 740, y: 1020, hp: 115, visionRange: 250, fov: 1.15, patrol: [{ x: 640, y: 1120 }, { x: 860, y: 740 }], lookAngle: 0.6 },
            { id: 'e29_t2', role: 'rifle', x: 1020, y: 440, hp: 115, visionRange: 250, fov: 1.15, patrol: [{ x: 860, y: 580 }, { x: 1180, y: 340 }], lookAngle: 0.4 },
            { id: 'e29_t3', role: 'sniper', x: 1700, y: 310, hp: 115, visionRange: 460, fov: 1.05, patrol: [{ x: 1700, y: 310 }], lookAngle: Math.PI * 0.75 },
            { id: 'e29_t4', role: 'heavy', x: 1740, y: 580, hp: 220, visionRange: 245, fov: 1.15, patrol: [{ x: 1640, y: 440 }, { x: 1800, y: 740 }], lookAngle: 0 },
            { id: 'e29_n1', role: 'officer', x: 1640, y: 590, hp: 135, visionRange: 260, fov: 1.2, patrol: [{ x: 1560, y: 550 }, { x: 1730, y: 640 }], lookAngle: Math.PI },
            { id: 'e29_n2', role: 'at', x: 1420, y: 1040, hp: 145, visionRange: 290, fov: 1.2, patrol: [{ x: 1320, y: 980 }, { x: 1640, y: 1110 }], lookAngle: 0.3 },
            { id: 'e29_n3', role: 'heavy', x: 700, y: 1360, hp: 215, visionRange: 240, fov: 1.15, patrol: [{ x: 600, y: 1220 }, { x: 740, y: 1500 }], lookAngle: Math.PI },
            // SW Outer Coastal Trench Sentries (RIGHT BETWEEN SW SEA & HANGAR 1/2 — Boat B stealth choke!)
            { id: 'e29_sw1', role: 'rifle', x: 650, y: 1740, hp: 115, visionRange: 255, fov: 1.15, patrol: [{ x: 570, y: 1640 }, { x: 740, y: 1880 }], lookAngle: Math.PI * 0.75 },
            { id: 'e29_sw2', role: 'heavy', x: 760, y: 1980, hp: 220, visionRange: 245, fov: 1.15, patrol: [{ x: 680, y: 1880 }, { x: 890, y: 2140 }], lookAngle: Math.PI * 0.72 },
            { id: 'e29_sw3', role: 'officer', x: 1060, y: 2220, hp: 135, visionRange: 260, fov: 1.2, patrol: [{ x: 910, y: 2120 }, { x: 1240, y: 2340 }], lookAngle: Math.PI * 0.65 },
            { id: 'e29_sw4', role: 'sniper', x: 560, y: 1520, hp: 115, visionRange: 450, fov: 1.05, patrol: [{ x: 560, y: 1520 }], lookAngle: Math.PI * 0.65 },
            // Hangar 1 & Hangar 2 Inner/Outer Garrison
            { id: 'e29_t5', role: 'rifle', x: 1060, y: 1790, hp: 115, visionRange: 245, fov: 1.15, patrol: [{ x: 960, y: 1760 }, { x: 1180, y: 1830 }], lookAngle: -0.6 },
            { id: 'e29_h2', role: 'heavy', x: 1220, y: 2010, hp: 220, visionRange: 245, fov: 1.15, patrol: [{ x: 1120, y: 1980 }, { x: 1340, y: 2050 }], lookAngle: Math.PI },
            { id: 'e29_h3', role: 'at', x: 1390, y: 1720, hp: 145, visionRange: 285, fov: 1.2, patrol: [{ x: 1330, y: 1560 }, { x: 1480, y: 1920 }], lookAngle: 0 },
            // Khu A1, A2 (Anti-Ship Missile Battery) & A3 Heavy Fortified Garrison
            { id: 'e29_t6', role: 'heavy', x: 1540, y: 2240, hp: 220, visionRange: 245, fov: 1.15, patrol: [{ x: 1440, y: 2180 }, { x: 1660, y: 2320 }], lookAngle: Math.PI },
            { id: 'e29_a1s', role: 'sniper', x: 1320, y: 2240, hp: 115, visionRange: 450, fov: 1.05, patrol: [{ x: 1320, y: 2240 }], lookAngle: Math.PI * 0.85 },
            { id: 'e29_a1g', role: 'rifle', x: 1580, y: 2410, hp: 115, visionRange: 250, fov: 1.15, patrol: [{ x: 1410, y: 2420 }, { x: 1750, y: 2480 }], lookAngle: Math.PI / 2 },
            { id: 'e29_t7', role: 'officer', x: 1960, y: 2320, hp: 140, visionRange: 260, fov: 1.2, patrol: [{ x: 1840, y: 2280 }, { x: 2100, y: 2360 }], lookAngle: Math.PI / 2 },
            { id: 'e29_a2h', role: 'heavy', x: 1960, y: 2160, hp: 225, visionRange: 250, fov: 1.15, patrol: [{ x: 1820, y: 2160 }, { x: 2120, y: 2180 }], lookAngle: -Math.PI / 2 },
            { id: 'e29_a2at', role: 'at', x: 1840, y: 2490, hp: 150, visionRange: 295, fov: 1.2, patrol: [{ x: 1740, y: 2480 }, { x: 2040, y: 2510 }], lookAngle: Math.PI / 2 },
            { id: 'e29_a2dog', role: 'robodog', x: 840, y: 2020, hp: 175, visionRange: 275, fov: 1.25, patrol: [{ x: 640, y: 1740 }, { x: 1120, y: 2280 }], lookAngle: Math.PI * 0.7 },
            { id: 'e29_t8', role: 'at', x: 2380, y: 2410, hp: 150, visionRange: 295, fov: 1.2, patrol: [{ x: 2280, y: 2360 }, { x: 2520, y: 2460 }], lookAngle: Math.PI },
            { id: 'e29_a3h', role: 'heavy', x: 2420, y: 2560, hp: 220, visionRange: 245, fov: 1.15, patrol: [{ x: 2220, y: 2560 }, { x: 2680, y: 2600 }], lookAngle: Math.PI / 2 },
            { id: 'e29_t9', role: 'sniper', x: 2560, y: 2520, hp: 115, visionRange: 455, fov: 1.05, patrol: [{ x: 2560, y: 2520 }], lookAngle: Math.PI * 0.85 },
            // East Seawall Trench, Radar Peninsula & HQ Citadel Elite Guard
            { id: 'e29_t10', role: 'rifle', x: 3440, y: 2060, hp: 115, visionRange: 250, fov: 1.15, patrol: [{ x: 3480, y: 2280 }, { x: 3380, y: 1840 }], lookAngle: 0 },
            { id: 'e29_e1', role: 'rifle', x: 3460, y: 1620, hp: 115, visionRange: 250, fov: 1.15, patrol: [{ x: 3500, y: 1740 }, { x: 3420, y: 1420 }], lookAngle: 0 },
            { id: 'e29_t11', role: 'heavy', x: 3260, y: 1760, hp: 220, visionRange: 245, fov: 1.15, patrol: [{ x: 3160, y: 1740 }, { x: 3360, y: 1780 }], lookAngle: Math.PI / 2 },
            { id: 'e29_e2', role: 'at', x: 3240, y: 1560, hp: 150, visionRange: 295, fov: 1.2, patrol: [{ x: 3160, y: 1560 }, { x: 3360, y: 1560 }], lookAngle: Math.PI },
            { id: 'e29_t12', role: 'sniper', x: 3280, y: 1340, hp: 120, visionRange: 470, fov: 1.05, patrol: [{ x: 3280, y: 1340 }], lookAngle: Math.PI * 0.65 },
            { id: 'e29_hqdog', role: 'robodog', x: 3440, y: 1960, hp: 175, visionRange: 275, fov: 1.25, patrol: [{ x: 3480, y: 2300 }, { x: 3390, y: 1500 }], lookAngle: 0 },
            { id: 'e29_hqoff', role: 'officer', x: 3180, y: 2280, hp: 145, visionRange: 265, fov: 1.2, patrol: [{ x: 2980, y: 2280 }, { x: 3380, y: 2280 }], lookAngle: -Math.PI / 2 },
            { id: 'e29_hqs', role: 'sniper', x: 3560, y: 2440, hp: 120, visionRange: 460, fov: 1.05, patrol: [{ x: 3560, y: 2440 }], lookAngle: Math.PI },
            { id: 'e29_t13', role: 'at', x: 2980, y: 2460, hp: 150, visionRange: 295, fov: 1.2, patrol: [{ x: 2940, y: 2390 }, { x: 3060, y: 2520 }], lookAngle: Math.PI },
            { id: 'e29_t14', role: 'heavy', x: 3340, y: 2460, hp: 225, visionRange: 245, fov: 1.15, patrol: [{ x: 3260, y: 2400 }, { x: 3400, y: 2520 }], lookAngle: Math.PI },
            { id: 'tur29_1', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #1 (CHIẾN HÀO TÂY BẮC)', x: 820, y: 840, hp: 265, visionRange: 305, fov: 1.15, patrol: [{ x: 820, y: 840 }], lookAngle: Math.PI * 0.85 },
            { id: 'tur29_2', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #2 (CHIẾN HÀO TÂY NAM)', x: 760, y: 1890, hp: 270, visionRange: 305, fov: 1.15, patrol: [{ x: 760, y: 1890 }], lookAngle: Math.PI * 0.72 },
            { id: 'tur29_3', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #3 (CHIẾN HÀO NAM)', x: 2180, y: 2530, hp: 275, visionRange: 310, fov: 1.15, patrol: [{ x: 2180, y: 2530 }], lookAngle: Math.PI / 2 },
            { id: 'tur29_4', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #4 (CHIẾN HÀO ĐÔNG)', x: 3460, y: 1980, hp: 280, visionRange: 310, fov: 1.15, patrol: [{ x: 3460, y: 1980 }], lookAngle: 0 },
            { id: 'boss_29', role: 'boss', isBoss: true, name: 'TƯ LỆNH ĐẢO PLB (A3)', x: 3180, y: 2480, hp: 460, visionRange: 285, fov: 1.25, patrol: [{ x: 3040, y: 2480 }, { x: 3320, y: 2480 }], lookAngle: -Math.PI / 2 }
        ]
    },
    // =========================================================================
    // OP-30 CHIẾN DỊCH A4 — SIÊU ĐẢO PHÁO ĐÀI & CANO TUẦN TRA (HƯ CẤU — CỰC KHÓ 4800x3000!)
    // =========================================================================
    {
        id: 30,
        code: 'OP-30',
        name: 'CHIẾN DỊCH A4: PHÁO ĐÀI SAN HÔ & CANO TUẦN TRA',
        inspiration: '🏝️ Siêu đảo pháo đài 4800×3000 (khó nhất game!) • 🚤 6 Cano tuần tra vũ trang quanh đảo • 🚙 12 Xe ZBD-05 • 📡 6 Trận địa Tor-M1 & HQ-19 • ✈️ 8 Tiêm kích J-20',
        insertionBoats: [{ x: 270, y: 455, rx: 88, ry: 68 }, { x: 305, y: 2705, rx: 88, ry: 68 }],
        terrain: 'atoll_a4', terrainLabel: 'Đảo Pháo Đài San Hô A4 & Vòng Vây Cano Tuần Tra (4800×3000)',
        worldW: 4800, worldH: 3000,
        briefing: 'KỊCH BẢN HƯ CẤU — ĐỘ KHÓ CỰC ĐẠI: Đảo pháo đài A4 có đường băng Đông–Tây cực dài, cảng khoét sâu Tây Bắc, rừng rậm trung tâm và khu doanh trại Đông cực dày quân PLB. Quanh đảo có 6 Cano tuần tra vũ trang chạy liên tục trên biển, 12 xe bọc thép ZBD-05, 6 trận địa phòng không Tor-M1/HQ-19 và 8 chiếc J-20 trên đường băng. Đổ bộ bí mật từ hướng A/B tránh cano tuần tra, phá 8 J-20, diệt lính trực chiến tàu sân bay → hack Tên lửa Chống Hạm đánh chìm tàu sân bay, thu tài liệu mật, treo cờ VNA và hạ Tư lệnh Pháo đài A4!',
        extraction: { x: 2450, y: 1840, r: 108, label: 'SÂN ĐỖ TRUNG TÂM ĐẢO A4', type: 'heli' },
        hasCarrierSinkObjective: true,
        carrierRect: { x: 3440, y: 130, w: 1200, h: 360 },
        flagPole: { x: 3560, y: 1620 },
        // Satellite-accurate angular reclaimed island polygon matching user's A4 photo
        islandPoly: [
            { x: 1120, y: 620 }, { x: 2280, y: 620 }, { x: 2860, y: 640 }, { x: 3420, y: 820 },
            { x: 3880, y: 1180 }, { x: 4120, y: 1620 }, { x: 4240, y: 1980 }, { x: 4240, y: 2290 },
            { x: 3720, y: 2290 }, { x: 3420, y: 2440 }, { x: 2420, y: 2450 }, { x: 1980, y: 2320 },
            { x: 660, y: 2300 }, { x: 660, y: 2000 }, { x: 1680, y: 1980 }, { x: 1560, y: 1620 },
            { x: 1240, y: 1340 }, { x: 1120, y: 1180 }
        ],
        // Recessed NW Harbor Basin
        lagoonPoly: [
            { x: 1120, y: 695 }, { x: 1860, y: 695 }, { x: 1860, y: 1205 }, { x: 1120, y: 1205 }
        ],
        // Walkable concrete breakwater piers enclosing the NW harbor basin
        pierPolys: [
            // North breakwater arm
            [{ x: 1120, y: 615 }, { x: 1900, y: 615 }, { x: 1900, y: 695 }, { x: 1120, y: 695 }],
            // West hook breakwater
            [{ x: 1120, y: 615 }, { x: 1210, y: 615 }, { x: 1210, y: 880 }, { x: 1120, y: 880 }],
            // South harbor seawall quay
            [{ x: 1140, y: 1205 }, { x: 1900, y: 1205 }, { x: 1900, y: 1295 }, { x: 1140, y: 1295 }]
        ],
        // 6 Zigzag coastal & inland defense trenches
        trenches: [
            // NW harbor quay trench
            [{ x: 1980, y: 740 }, { x: 2100, y: 820 }, { x: 2020, y: 920 }, { x: 2140, y: 1020 }, { x: 2040, y: 1120 }],
            // NE curved sandy beach zigzag trench
            [{ x: 2560, y: 700 }, { x: 2740, y: 780 }, { x: 2940, y: 740 }, { x: 3140, y: 860 }, { x: 3340, y: 860 }, { x: 3560, y: 1020 }, { x: 3740, y: 1160 }],
            // East garrison coast zigzag trench
            [{ x: 3860, y: 1280 }, { x: 3960, y: 1420 }, { x: 3880, y: 1560 }, { x: 4020, y: 1700 }, { x: 3920, y: 1840 }, { x: 4060, y: 1960 }],
            // West beach & spit coastal trench
            [{ x: 1380, y: 1360 }, { x: 1520, y: 1460 }, { x: 1460, y: 1580 }, { x: 1620, y: 1700 }, { x: 1560, y: 1840 }, { x: 1720, y: 1940 }],
            // South beach strip below runway
            [{ x: 2140, y: 2330 }, { x: 2340, y: 2380 }, { x: 2560, y: 2330 }, { x: 2780, y: 2390 }, { x: 3020, y: 2340 }, { x: 3260, y: 2390 }],
            // Central jungle fortress inner trench
            [{ x: 2480, y: 1180 }, { x: 2660, y: 1260 }, { x: 2840, y: 1180 }, { x: 3020, y: 1260 }, { x: 3200, y: 1190 }]
        ],
        // 6 Air-Defense SAM Systems: 3x Tor-M1 + 3x HQ-19 (extreme anti-air umbrella!)
        samSites: [
            { x: 2140, y: 635, label: 'TOR-M1 (CẢNG TÂY BẮC)' },
            { x: 1860, y: 1820, label: 'TOR-M1 (ĐẦU ĐƯỜNG BĂNG TÂY)' },
            { x: 3160, y: 1880, label: 'TOR-M1 (DOANH TRẠI NAM)' },
            { x: 2880, y: 1020, label: 'HQ-19 (PHÁO ĐÀI RỪNG BẮC)' },
            { x: 3820, y: 1440, label: 'HQ-19 (THÁP RADAR ĐÔNG)' },
            { x: 4140, y: 280, label: 'HQ-19 (TÀU SÂN BAY ĐỊCH)' }
        ],
        // Split Stealth Amphibious Insertion: Boat A (NW Ocean) & Boat B (SW Ocean)
        squadSpawns: [
            { x: 260, y: 420 },   // [1] Chỉ huy -> Hướng A (Cảng Tây Bắc)
            { x: 280, y: 2680 },  // [2] Bắn tỉa -> Hướng B (Đường băng Nam)
            { x: 310, y: 465 },   // [3] Công binh -> Hướng A
            { x: 330, y: 2725 },  // [4] Liên lạc -> Hướng B
            { x: 240, y: 475 }    // [5] Quân Y -> Hướng A
        ],
        floors: [
            { x: 1960, y: 740, w: 320, h: 200, color: '#31363b', label: 'KHO HẬU CẦN CẢNG TÂY BẮC' },
            { x: 2240, y: 1440, w: 420, h: 200, color: '#2b333a', label: 'HANGAR TRUNG TÂM TIÊM KÍCH J-20' },
            { x: 2680, y: 1040, w: 360, h: 210, color: '#2d3538', label: 'HẦM TÊN LỬA CHỐNG HẠM YJ-18 (PHÁO ĐÀI RỪNG)' },
            { x: 1680, y: 1520, w: 300, h: 180, color: '#33362e', label: 'DOANH TRẠI CƠ GIỚI TÂY' },
            { x: 3260, y: 1320, w: 360, h: 210, color: '#33362e', label: 'KHU DOANH TRẠI CHỦ LỰC ĐÔNG' },
            { x: 3360, y: 1680, w: 460, h: 230, color: '#3a2926', label: 'BỘ TƯ LỆNH PHÁO ĐÀI ĐẢO A4 (HQ)' },
            { x: 2840, y: 1620, w: 300, h: 180, color: '#2e3430', label: 'TRẠM ĐIỀU HÀNH KHÔNG LƯU & ĐIỆN LỰC' }
        ],
        mountains: [],
        vantagePoints: [
            { x: 1180, y: 660, r: 46, label: '🗼 CHÒI GÁC MŨI ĐÊ CẢNG' },
            { x: 2460, y: 710, r: 46, label: '🗼 CHÒI GÁC BÃI BẮC' },
            { x: 3440, y: 920, r: 46, label: '🗼 CHÒI GÁC ĐÔNG BẮC' },
            { x: 4020, y: 1560, r: 50, label: '🗼 THÁP RADAR & HẢI ĐĂNG ĐÔNG' },
            { x: 4160, y: 2000, r: 46, label: '🗼 CHÒI GÁC ĐẦU ĐƯỜNG BĂNG ĐÔNG' },
            { x: 820, y: 2020, r: 46, label: '🗼 CHÒI GÁC ĐẦU ĐƯỜNG BĂNG TÂY' },
            { x: 1740, y: 1890, r: 46, label: '🗼 CHÒI GÁC BỜ TÂY' },
            { x: 2740, y: 2380, r: 46, label: '🗼 CHÒI GÁC BÃI NAM' }
        ],
        walls: [
            ...boxWalls('h1_30', 2240, 1440, 420, 200, [{ side: 'bottom', start: 130, end: 290 }, { side: 'left', start: 55, end: 145 }, { side: 'right', start: 55, end: 145 }]),
            ...boxWalls('asm30', 2680, 1040, 360, 210, [{ side: 'top', start: 120, end: 240 }, { side: 'left', start: 60, end: 150 }, { side: 'right', start: 60, end: 150 }]),
            { id: 'weak30_asm', x1: 2800, y1: 1250, x2: 2920, y2: 1250, type: 'weak_wall' },
            ...boxWalls('hq30', 3360, 1680, 460, 230, [{ side: 'top', start: 160, end: 300 }, { side: 'left', start: 65, end: 165 }, { side: 'right', start: 65, end: 165 }]),
            { id: 'weak30_hq', x1: 3530, y1: 1910, x2: 3650, y2: 1910, type: 'weak_wall' },
            ...boxWalls('port30', 1960, 740, 320, 200, [{ side: 'bottom', start: 100, end: 220 }, { side: 'right', start: 50, end: 150 }]),
            ...boxWalls('bar30', 3260, 1320, 360, 210, [{ side: 'bottom', start: 120, end: 240 }, { side: 'left', start: 55, end: 155 }]),
            // Tactical sandbag bunkers across choke points
            { id: 'sb30_1', x1: 1840, y1: 1240, x2: 1990, y2: 1240, type: 'sandbag' },
            { id: 'sb30_2', x1: 2380, y1: 1040, x2: 2540, y2: 1040, type: 'sandbag' },
            { id: 'sb30_3', x1: 3120, y1: 1580, x2: 3260, y2: 1580, type: 'sandbag' },
            { id: 'sb30_4', x1: 3780, y1: 1940, x2: 3940, y2: 1940, type: 'sandbag' },
            { id: 'sb30_5', x1: 3820, y1: 260, x2: 3820, y2: 380, type: 'sandbag' }
        ],
        coverZones: [
            { x: 2380, y: 820, r: 58 }, { x: 2660, y: 860, r: 60 }, { x: 3060, y: 920, r: 58 },
            { x: 2460, y: 1260, r: 58 }, { x: 3120, y: 1220, r: 58 }, { x: 3660, y: 1240, r: 58 },
            { x: 1820, y: 1380, r: 56 }, { x: 2060, y: 1680, r: 58 }, { x: 3180, y: 1780, r: 58 },
            { x: 2420, y: 2370, r: 54 }, { x: 3120, y: 2370, r: 54 }
        ],
        trees: [
            { x: 2440, y: 880, r: 44 }, { x: 2580, y: 940, r: 46 }, { x: 2780, y: 840, r: 44 },
            { x: 2980, y: 860, r: 46 }, { x: 3180, y: 980, r: 44 }, { x: 3320, y: 1080, r: 44 },
            { x: 2360, y: 1120, r: 44 }, { x: 2540, y: 1320, r: 42 }, { x: 3060, y: 1380, r: 44 },
            { x: 2100, y: 1380, r: 42 }, { x: 2260, y: 2360, r: 36 }, { x: 2580, y: 2380, r: 36 },
            { x: 2940, y: 2360, r: 36 }, { x: 3320, y: 2360, r: 36 }
        ],
        tunnels: [
            { id: 'tun30_1', ax: 2120, ay: 960, bx: 2960, by: 1260, label: 'HẦM NGẦM CẢNG TÂY BẮC ↔ PHÁO ĐÀI RỪNG' },
            { id: 'tun30_2', ax: 2450, ay: 1540, bx: 3580, by: 1790, label: 'HẦM ĐỊA ĐẠO HANGAR ↔ BỘ TƯ LỆNH A4' }
        ],
        barrels: [
            { id: 'brl30_1', x: 2180, y: 920 }, { id: 'brl30_2', x: 2560, y: 1540 },
            { id: 'brl30_3', x: 2880, y: 1200 }, { id: 'brl30_4', x: 3440, y: 1460 },
            { id: 'brl30_5', x: 3620, y: 1800 }, { id: 'brl30_6', x: 1840, y: 1620 },
            { id: 'brl30_7', x: 3920, y: 310 }
        ],
        cameras: [
            { id: 'cam30_1', x: 2680, y: 1040, baseAngle: Math.PI * 0.75, sweep: 0.9, range: 275, fov: 0.95, speed: 0.6 },
            { id: 'cam30_2', x: 3360, y: 1680, baseAngle: -Math.PI * 0.75, sweep: 0.9, range: 280, fov: 0.95, speed: 0.62 },
            { id: 'cam30_3', x: 2240, y: 1440, baseAngle: Math.PI * 0.5, sweep: 0.85, range: 270, fov: 0.9, speed: 0.58 },
            { id: 'cam30_4', x: 1960, y: 740, baseAngle: Math.PI, sweep: 0.85, range: 270, fov: 0.9, speed: 0.55 }
        ],
        lasers: [
            { id: 'las30_1', x1: 2800, y1: 1040, x2: 2920, y2: 1040, zone: 'a4_sec' },
            { id: 'las30_2', x1: 3520, y1: 1680, x2: 3660, y2: 1680, zone: 'a4_sec' }
        ],
        breakers: [
            { id: 'brk30_1', x: 2990, y: 1710, label: 'TRẠM ĐIỆN AN NINH PHÁO ĐÀI A4', zone: 'a4_sec', required: false }
        ],
        hostages: [],
        // 8 Destroyable Chengdu J-20 Stealth Fighters lined up along the giant Southern E-W Runway!
        c4Targets: [
            { id: 'j20_30_1', label: 'TIÊM KÍCH J-20 #1', isJ20: true, angle: 0, x: 960, y: 2150 },
            { id: 'j20_30_2', label: 'TIÊM KÍCH J-20 #2', isJ20: true, angle: 0, x: 1360, y: 2150 },
            { id: 'j20_30_3', label: 'TIÊM KÍCH J-20 #3', isJ20: true, angle: 0, x: 1760, y: 2150 },
            { id: 'j20_30_4', label: 'TIÊM KÍCH J-20 #4', isJ20: true, angle: 0, x: 2160, y: 2150 },
            { id: 'j20_30_5', label: 'TIÊM KÍCH J-20 #5', isJ20: true, angle: 0, x: 2660, y: 2150 },
            { id: 'j20_30_6', label: 'TIÊM KÍCH J-20 #6', isJ20: true, angle: 0, x: 3060, y: 2150 },
            { id: 'j20_30_7', label: 'TIÊM KÍCH J-20 #7', isJ20: true, angle: 0, x: 3460, y: 2150 },
            { id: 'j20_30_8', label: 'TIÊM KÍCH J-20 #8', isJ20: true, angle: 0, x: 3860, y: 2150 }
        ],
        intels: [
            { id: 'int30_docs', label: 'TÀI LIỆU MẬT BỘ TƯ LỆNH A4', x: 3590, y: 1795 },
            { id: 'int30_asm', isAntiShipBattery: true, label: 'HỆ THỐNG TÊN LỬA CHỐNG HẠM YJ-18 (BẮN TÀU SÂN BAY)', x: 2860, y: 1145 }
        ],
        enemies: [
            // 6 ARMED PATROL BOATS (CANO TUẦN TRA VŨ TRANG QUANH ĐẢO!)
            { id: 'boat30_1', role: 'patrol_boat', name: 'CANO TUẦN TRA VŨ TRANG #1 (BẮC)', x: 1820, y: 340, hp: 380, visionRange: 340, fov: 1.25, patrol: [{ x: 860, y: 340 }, { x: 2960, y: 360 }], lookAngle: 0 },
            { id: 'boat30_2', role: 'patrol_boat', name: 'CANO TUẦN TRA VŨ TRANG #2 (CỬA CẢNG TÂY)', x: 840, y: 1020, hp: 380, visionRange: 340, fov: 1.25, patrol: [{ x: 780, y: 740 }, { x: 1460, y: 980 }, { x: 820, y: 1480 }], lookAngle: 0.4 },
            { id: 'boat30_3', role: 'patrol_boat', name: 'CANO TUẦN TRA VŨ TRANG #3 (TÂY NAM)', x: 960, y: 2660, hp: 380, visionRange: 340, fov: 1.25, patrol: [{ x: 460, y: 2480 }, { x: 1960, y: 2740 }], lookAngle: 0 },
            { id: 'boat30_4', role: 'patrol_boat', name: 'CANO TUẦN TRA VŨ TRANG #4 (BIỂN NAM)', x: 3120, y: 2720, hp: 380, visionRange: 340, fov: 1.25, patrol: [{ x: 2240, y: 2740 }, { x: 4280, y: 2640 }], lookAngle: 0 },
            { id: 'boat30_5', role: 'patrol_boat', name: 'CANO TUẦN TRA VŨ TRANG #5 (BIỂN ĐÔNG)', x: 4480, y: 1620, hp: 400, visionRange: 345, fov: 1.25, patrol: [{ x: 4480, y: 2380 }, { x: 4420, y: 980 }], lookAngle: -Math.PI / 2 },
            { id: 'boat30_6', role: 'patrol_boat', name: 'CANO TUẦN TRA VŨ TRANG #6 (HỘ TỐNG TÀU SÂN BAY)', x: 3260, y: 580, hp: 400, visionRange: 345, fov: 1.25, patrol: [{ x: 3020, y: 420 }, { x: 4160, y: 820 }], lookAngle: 0.5 },

            // 12 Patrolling ZBD-05 Armored Vehicles (lực lượng thiết giáp cực đông!)
            { id: 'zbd30_1', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #1', x: 2040, y: 1060, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 1960, y: 980 }, { x: 2360, y: 1220 }], lookAngle: 0.5 },
            { id: 'zbd30_2', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #2', x: 2660, y: 860, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 2360, y: 760 }, { x: 3180, y: 960 }], lookAngle: 0.3 },
            { id: 'zbd30_3', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #3', x: 1860, y: 1460, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 1620, y: 1380 }, { x: 2140, y: 1680 }], lookAngle: 0.7 },
            { id: 'zbd30_4', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #4', x: 1960, y: 1920, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 1680, y: 1920 }, { x: 2220, y: 1940 }], lookAngle: 0 },
            { id: 'zbd30_5', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #5', x: 2450, y: 1840, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 2240, y: 1820 }, { x: 2680, y: 1860 }], lookAngle: Math.PI / 2 },
            { id: 'zbd30_6', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #6', x: 2860, y: 1420, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 2640, y: 1360 }, { x: 3180, y: 1460 }], lookAngle: 0 },
            { id: 'zbd30_7', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #7', x: 3180, y: 1640, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 2940, y: 1540 }, { x: 3320, y: 1880 }], lookAngle: 0.6 },
            { id: 'zbd30_8', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #8', x: 3580, y: 1220, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 3280, y: 1120 }, { x: 3820, y: 1380 }], lookAngle: 0.4 },
            { id: 'zbd30_9', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #9', x: 3880, y: 1640, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 3860, y: 1340 }, { x: 3940, y: 1940 }], lookAngle: Math.PI / 2 },
            { id: 'zbd30_10', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #10', x: 3240, y: 1960, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 2780, y: 1960 }, { x: 3840, y: 1960 }], lookAngle: Math.PI },
            { id: 'zbd30_11', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #11', x: 2560, y: 2360, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 2160, y: 2350 }, { x: 3240, y: 2360 }], lookAngle: 0 },
            { id: 'zbd30_12', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #12', x: 1360, y: 2010, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 860, y: 2010 }, { x: 1860, y: 2010 }], lookAngle: 0 },

            // 4 Aircraft Carrier Air-Defense Crew (MUST eliminate before launching Anti-Ship Missiles!)
            { id: 'cc30_1', role: 'officer', isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY #1', x: 3680, y: 280, hp: 160, visionRange: 270, fov: 1.2, patrol: [{ x: 3560, y: 240 }, { x: 3780, y: 360 }], lookAngle: Math.PI },
            { id: 'cc30_2', role: 'heavy', isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY #2', x: 3960, y: 330, hp: 250, visionRange: 260, fov: 1.15, patrol: [{ x: 3860, y: 280 }, { x: 4080, y: 380 }], lookAngle: Math.PI },
            { id: 'cc30_3', role: 'at', isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY #3', x: 4260, y: 260, hp: 170, visionRange: 295, fov: 1.2, patrol: [{ x: 4160, y: 220 }, { x: 4360, y: 340 }], lookAngle: Math.PI },
            { id: 'cc30_4', role: 'heavy', isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY #4', x: 4460, y: 350, hp: 250, visionRange: 260, fov: 1.15, patrol: [{ x: 4360, y: 310 }, { x: 4540, y: 410 }], lookAngle: Math.PI },

            // NW Harbor Breakwater & Logistics Quay Heavy Garrison
            { id: 'e30_p1', role: 'sniper', x: 1180, y: 660, hp: 125, visionRange: 470, fov: 1.05, patrol: [{ x: 1180, y: 660 }], lookAngle: Math.PI * 0.85 },
            { id: 'e30_p2', role: 'heavy', x: 1580, y: 655, hp: 240, visionRange: 255, fov: 1.15, patrol: [{ x: 1320, y: 655 }, { x: 1840, y: 655 }], lookAngle: -Math.PI / 2 },
            { id: 'e30_p3', role: 'officer', x: 2120, y: 840, hp: 150, visionRange: 270, fov: 1.2, patrol: [{ x: 2020, y: 780 }, { x: 2220, y: 900 }], lookAngle: Math.PI },
            { id: 'e30_p4', role: 'at', x: 2060, y: 1080, hp: 165, visionRange: 300, fov: 1.2, patrol: [{ x: 1980, y: 1020 }, { x: 2140, y: 1140 }], lookAngle: Math.PI },
            { id: 'e30_p5', role: 'heavy', x: 1520, y: 1250, hp: 240, visionRange: 255, fov: 1.15, patrol: [{ x: 1240, y: 1250 }, { x: 1820, y: 1250 }], lookAngle: -Math.PI / 2 },

            // NE Curved Beach & Central Jungle Fortress (YJ-18 Anti-Ship Bunker)
            { id: 'e30_n1', role: 'sniper', x: 2460, y: 710, hp: 125, visionRange: 470, fov: 1.05, patrol: [{ x: 2460, y: 710 }], lookAngle: -Math.PI * 0.6 },
            { id: 'e30_n2', role: 'rifle', x: 2740, y: 760, hp: 125, visionRange: 260, fov: 1.15, patrol: [{ x: 2560, y: 710 }, { x: 2960, y: 760 }], lookAngle: -Math.PI / 2 },
            { id: 'e30_n3', role: 'heavy', x: 3160, y: 860, hp: 240, visionRange: 255, fov: 1.15, patrol: [{ x: 2980, y: 780 }, { x: 3340, y: 900 }], lookAngle: -0.7 },
            { id: 'e30_n4', role: 'sniper', x: 3440, y: 920, hp: 125, visionRange: 470, fov: 1.05, patrol: [{ x: 3440, y: 920 }], lookAngle: -0.5 },
            { id: 'e30_n5', role: 'officer', x: 2860, y: 1145, hp: 155, visionRange: 270, fov: 1.2, patrol: [{ x: 2740, y: 1110 }, { x: 2980, y: 1180 }], lookAngle: Math.PI / 2 },
            { id: 'e30_n6', role: 'heavy', x: 2720, y: 1260, hp: 245, visionRange: 255, fov: 1.15, patrol: [{ x: 2520, y: 1220 }, { x: 2940, y: 1260 }], lookAngle: Math.PI / 2 },
            { id: 'e30_n7', role: 'at', x: 3080, y: 1160, hp: 165, visionRange: 305, fov: 1.2, patrol: [{ x: 3060, y: 1040 }, { x: 3180, y: 1260 }], lookAngle: 0 },
            { id: 'e30_n8', role: 'robodog', x: 2880, y: 760, hp: 190, visionRange: 285, fov: 1.25, patrol: [{ x: 2480, y: 710 }, { x: 3560, y: 1020 }], lookAngle: -Math.PI / 2 },

            // West Coast Trench, Western Barracks & Central Hangar
            { id: 'e30_w1', role: 'rifle', x: 1480, y: 1480, hp: 125, visionRange: 260, fov: 1.15, patrol: [{ x: 1380, y: 1380 }, { x: 1580, y: 1640 }], lookAngle: Math.PI },
            { id: 'e30_w2', role: 'heavy', x: 1820, y: 1610, hp: 240, visionRange: 255, fov: 1.15, patrol: [{ x: 1720, y: 1560 }, { x: 1940, y: 1660 }], lookAngle: Math.PI },
            { id: 'e30_w3', role: 'sniper', x: 1740, y: 1890, hp: 125, visionRange: 470, fov: 1.05, patrol: [{ x: 1740, y: 1890 }], lookAngle: Math.PI * 0.8 },
            { id: 'e30_w4', role: 'sniper', x: 820, y: 2020, hp: 125, visionRange: 470, fov: 1.05, patrol: [{ x: 820, y: 2020 }], lookAngle: Math.PI * 0.7 },
            { id: 'e30_w5', role: 'officer', x: 2440, y: 1540, hp: 155, visionRange: 270, fov: 1.2, patrol: [{ x: 2300, y: 1500 }, { x: 2580, y: 1580 }], lookAngle: Math.PI / 2 },
            { id: 'e30_w6', role: 'heavy', x: 2460, y: 1720, hp: 245, visionRange: 260, fov: 1.15, patrol: [{ x: 2260, y: 1700 }, { x: 2660, y: 1740 }], lookAngle: Math.PI / 2 },
            { id: 'e30_w7', role: 'at', x: 2980, y: 1710, hp: 165, visionRange: 305, fov: 1.2, patrol: [{ x: 2880, y: 1660 }, { x: 3080, y: 1760 }], lookAngle: Math.PI },
            { id: 'e30_w8', role: 'robodog', x: 2640, y: 2350, hp: 190, visionRange: 285, fov: 1.25, patrol: [{ x: 2160, y: 2340 }, { x: 3320, y: 2370 }], lookAngle: Math.PI / 2 },

            // Southern Runway & Beach Defense Line
            { id: 'e30_s1', role: 'heavy', x: 1220, y: 2040, hp: 240, visionRange: 260, fov: 1.15, patrol: [{ x: 960, y: 2040 }, { x: 1560, y: 2040 }], lookAngle: Math.PI / 2 },
            { id: 'e30_s2', role: 'at', x: 2280, y: 2340, hp: 165, visionRange: 305, fov: 1.2, patrol: [{ x: 2140, y: 2340 }, { x: 2520, y: 2360 }], lookAngle: Math.PI / 2 },
            { id: 'e30_s3', role: 'sniper', x: 2740, y: 2380, hp: 125, visionRange: 470, fov: 1.05, patrol: [{ x: 2740, y: 2380 }], lookAngle: Math.PI * 0.55 },
            { id: 'e30_s4', role: 'heavy', x: 3180, y: 2360, hp: 240, visionRange: 260, fov: 1.15, patrol: [{ x: 2940, y: 2350 }, { x: 3380, y: 2380 }], lookAngle: Math.PI / 2 },
            { id: 'e30_s5', role: 'sniper', x: 4160, y: 2000, hp: 125, visionRange: 470, fov: 1.05, patrol: [{ x: 4160, y: 2000 }], lookAngle: Math.PI * 0.9 },

            // Eastern Garrison Town & Fortress HQ Citadel Elite Guard
            { id: 'e30_e1', role: 'heavy', x: 3440, y: 1420, hp: 245, visionRange: 260, fov: 1.15, patrol: [{ x: 3320, y: 1380 }, { x: 3560, y: 1460 }], lookAngle: Math.PI },
            { id: 'e30_e2', role: 'officer', x: 3740, y: 1280, hp: 155, visionRange: 270, fov: 1.2, patrol: [{ x: 3640, y: 1180 }, { x: 3860, y: 1420 }], lookAngle: 0 },
            { id: 'e30_e3', role: 'sniper', x: 4020, y: 1560, hp: 130, visionRange: 480, fov: 1.05, patrol: [{ x: 4020, y: 1560 }], lookAngle: Math.PI * 0.8 },
            { id: 'e30_e4', role: 'rifle', x: 3940, y: 1740, hp: 125, visionRange: 260, fov: 1.15, patrol: [{ x: 3900, y: 1580 }, { x: 4020, y: 1900 }], lookAngle: 0 },
            { id: 'e30_e5', role: 'at', x: 3420, y: 1780, hp: 170, visionRange: 305, fov: 1.2, patrol: [{ x: 3380, y: 1720 }, { x: 3480, y: 1860 }], lookAngle: Math.PI },
            { id: 'e30_e6', role: 'heavy', x: 3740, y: 1790, hp: 250, visionRange: 260, fov: 1.15, patrol: [{ x: 3680, y: 1730 }, { x: 3790, y: 1860 }], lookAngle: Math.PI },
            { id: 'e30_e7', role: 'robodog', x: 3940, y: 1580, hp: 195, visionRange: 285, fov: 1.25, patrol: [{ x: 3860, y: 1280 }, { x: 4040, y: 1920 }], lookAngle: 0 },
            { id: 'tur30_1', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #1 (CHIẾN HÀO CẢNG TÂY BẮC)', x: 2020, y: 920, hp: 275, visionRange: 310, fov: 1.15, patrol: [{ x: 2020, y: 920 }], lookAngle: Math.PI },
            { id: 'tur30_2', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #2 (BÃI BẮC — RỪNG CÂY)', x: 2980, y: 780, hp: 280, visionRange: 310, fov: 1.15, patrol: [{ x: 2980, y: 780 }], lookAngle: -Math.PI * 0.45 },
            { id: 'tur30_3', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #3 (CHIẾN HÀO BỜ TÂY)', x: 1520, y: 1560, hp: 280, visionRange: 310, fov: 1.15, patrol: [{ x: 1520, y: 1560 }], lookAngle: Math.PI * 0.9 },
            { id: 'tur30_4', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #4 (CHIẾN HÀO BỜ ĐÔNG)', x: 3940, y: 1520, hp: 290, visionRange: 315, fov: 1.15, patrol: [{ x: 3940, y: 1520 }], lookAngle: 0 },
            { id: 'tur30_5', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #5 (CHIẾN HÀO BÃI NAM)', x: 2720, y: 2360, hp: 285, visionRange: 310, fov: 1.15, patrol: [{ x: 2720, y: 2360 }], lookAngle: Math.PI / 2 },
            { id: 'boss_30', role: 'boss', isBoss: true, name: 'TƯ LỆNH PHÁO ĐÀI ĐẢO A4', x: 3590, y: 1810, hp: 520, visionRange: 300, fov: 1.25, patrol: [{ x: 3460, y: 1810 }, { x: 3720, y: 1810 }], lookAngle: -Math.PI / 2 }
        ]
    },
    // =========================================================================
    // OP-31 CHIẾN DỊCH A5 — PHÒNG THỦ ĐẢO PHÁO ĐÀI (CHỐNG ĐỔ BỘ TÂY BẮC — 4600x3000!)
    // =========================================================================
    {
        id: 31,
        code: 'OP-31',
        baseReward: 2600,
        fogOfWar: false,
        isDefense: true,
        isAmphibiousDefense: true,
        defenseType: 'survive',
        waveInterval: 25,
        hasBreachAt: true,
        requireSquadExtract: false,
        alliedApcSpawn: { x: 1960, y: 1360 },
        worldW: 4600, worldH: 3000,
        name: 'CHIẾN DỊCH A5: PHÒNG THỦ ĐẢO PHÁO ĐÀI (CHỐNG ĐỔ BỘ TÂY BẮC)',
        inspiration: '🛡️ Phe ta thủ đảo pháo đài 4600×3000 (tối đa 23 thành viên + Tổ Tải Đạn + Bọc thép [0]) • 🌊 Địch đổ bộ 1 hướng Tây Bắc • 🚢 Phải đánh chìm Tàu đổ bộ trước khi cập bờ (chở 6 xe ZBD!) • 🚤 Xuồng cao tốc & ZBD lội nước',
        terrain: 'atoll_a5', terrainLabel: 'Đảo Pháo Đài San Hô A5 — Phòng Thủ Chống Đổ Bộ Tây Bắc (4600×3000)',
        weather: 'none', difficulty: '★★★★★ (PHÒNG THỦ CỰC KHÓ)', diffColor: 'text-rose-400',
        briefing: 'KỊCH BẢN HƯ CẤU — PHÒNG THỦ ĐẢO: Quân ta cố thủ Đảo Pháo Đài A5 (không có tàu sân bay địch) với 9 chiến sĩ và Xe bọc thép [0]. Hạm đội đổ bộ địch tấn công dồn dập từ MỘT HƯỚNG DUY NHẤT: TÂY BẮC gồm Xe thiết giáp lội nước ZBD-05, từng bầy Xuồng cao tốc chở lính thủy đánh bộ và TÀU ĐỔ BỘ HẠNG NẶNG. CẢNH BÁO TỐI QUAN TRỌNG: Nếu không tập trung hỏa lực (LAW, Pháo binh [X], Không kích [V], Xe bọc thép [0]) đánh chìm Tàu đổ bộ trước khi cập bờ Tây Bắc, nó sẽ đổ thành công 6 XE BỌC THÉP ZBD-05 lên đảo!',
        extraction: { x: 2240, y: 1580, r: 110, label: 'BỘ CHỈ HUY PHÒNG THỦ ĐẢO A5', type: 'heli' },
        // Satellite-matched island polygon (IMG_7610: West harbor, SW harbor, SE-NE diagonal runway, central green core)
        islandPoly: [
            { x: 1260, y: 1080 }, { x: 1760, y: 920 }, { x: 2380, y: 980 }, { x: 2740, y: 820 },
            { x: 2940, y: 580 }, { x: 3560, y: 520 }, { x: 3820, y: 720 }, { x: 3040, y: 1520 },
            { x: 2560, y: 2040 }, { x: 1740, y: 2780 }, { x: 1460, y: 2660 }, { x: 1420, y: 2380 },
            { x: 1220, y: 2040 }, { x: 1120, y: 1620 }, { x: 960, y: 1380 }
        ],
        // NW Harbor Basin carved on West side
        lagoonPoly: [
            { x: 960, y: 1260 }, { x: 1280, y: 1260 }, { x: 1280, y: 1620 }, { x: 980, y: 1620 }
        ],
        // Walkable concrete breakwater arms around NW harbor
        pierPolys: [
            [{ x: 930, y: 1200 }, { x: 1320, y: 1200 }, { x: 1320, y: 1265 }, { x: 930, y: 1265 }],
            [{ x: 930, y: 1460 }, { x: 1060, y: 1680 }, { x: 1300, y: 1680 }, { x: 1300, y: 1615 }, { x: 1100, y: 1615 }, { x: 990, y: 1430 }]
        ],
        // NW Coastal Defense Trenches manned by our VNA defenders!
        trenches: [
            // Primary NW beachhead zigzag defense trench
            [{ x: 1360, y: 1120 }, { x: 1540, y: 1040 }, { x: 1720, y: 1110 }, { x: 1920, y: 1020 }, { x: 2120, y: 1100 }, { x: 2320, y: 1040 }, { x: 2520, y: 1110 }],
            // Secondary inner reserve trench protecting HQ & Stadium
            [{ x: 1520, y: 1360 }, { x: 1720, y: 1290 }, { x: 1940, y: 1380 }, { x: 2180, y: 1300 }, { x: 2420, y: 1380 }],
            // West harbor quay trench
            [{ x: 1320, y: 1280 }, { x: 1380, y: 1420 }, { x: 1320, y: 1560 }, { x: 1400, y: 1700 }]
        ],
        samSites: [], // We defend the island — our air support is clear!
        // Enemy amphibious wave spawns STRICTLY from NORTHWEST!
        waveSpawns: [
            { x: 240, y: 240, dir: 'BIỂN TÂY BẮC (TÀU ĐỔ BỘ)' },
            { x: 520, y: 190, dir: 'BIỂN TÂY BẮC (XUỒNG CAO TỐC)' },
            { x: 220, y: 540, dir: 'BIỂN TÂY BẮC (ZBD LỘI NƯỚC)' },
            { x: 860, y: 180, dir: 'BIỂN BẮC-TÂY BẮC' }
        ],
        // 9-Man Full VNA Defense Squad deployed along NW trenches, Stadium & HQ!
        squadSpawns: [
            { x: 1860, y: 1180 }, // [1] Chỉ huy — trung tâm chiến hào Tây Bắc
            { x: 1620, y: 1120 }, // [2] Bắn tỉa — tuyến đầu Tây Bắc
            { x: 2120, y: 1160 }, // [3] Công binh — tuyến đầu Đông-Tây Bắc
            { x: 1420, y: 1240 }, // [4] Liên lạc — cánh cảng Tây Bắc
            { x: 1960, y: 1480 }, // [5] Quân Y — dự bị trung tâm
            { x: 2360, y: 1140 }, // [6] Đột kích — cánh phải bãi Bắc
            { x: 1740, y: 1440 }, // [7] Giáp nặng — tuyến hai Sân vận động
            { x: 2220, y: 1440 }, // [8] Xạ thủ — tuyến hai Bộ Chỉ Huy
            { x: 1540, y: 1540 }  // [9] Công binh 2 — cánh Tây
        ],
        floors: [
            { x: 2040, y: 1480, w: 420, h: 220, color: '#2b3932', label: 'BỘ CHỈ HUY PHÒNG THỦ ĐẢO A5 (HQ)' },
            { x: 1460, y: 1680, w: 300, h: 180, color: '#313630', label: 'KHO ĐẠN & CƠ GIỚI TÂY' },
            { x: 2660, y: 1020, w: 320, h: 190, color: '#2e3438', label: 'DOANH TRẠI DỰ BỊ ĐÔNG BẮC' },
            { x: 2360, y: 1760, w: 300, h: 170, color: '#2b333a', label: 'NHÀ CHỨA MÁY BAY & HẬU CẦN' }
        ],
        mountains: [],
        vantagePoints: [
            { x: 1320, y: 1140, r: 46, label: '🗼 LÔ CỐT CẢNG TÂY BẮC' },
            { x: 1860, y: 1040, r: 46, label: '🗼 LÔ CỐT BÃI ĐỔ BỘ TÂY BẮC' },
            { x: 2460, y: 1040, r: 46, label: '🗼 THÁP CANH BÃI BẮC' },
            { x: 2880, y: 740, r: 48, label: '🗼 THÁP RADAR ĐẦU BẮC' },
            { x: 2240, y: 1580, r: 46, label: '🗼 ĐÀI QUAN SÁT BỘ CHỈ HUY' }
        ],
        walls: [
            ...boxWalls('hq31', 2040, 1480, 420, 220, [{ side: 'top', start: 140, end: 280 }, { side: 'left', start: 60, end: 160 }, { side: 'right', start: 60, end: 160 }, { side: 'bottom', start: 140, end: 280 }]),
            ...boxWalls('arm31', 1460, 1680, 300, 180, [{ side: 'top', start: 90, end: 210 }, { side: 'right', start: 45, end: 135 }]),
            ...boxWalls('ne31', 2660, 1020, 320, 190, [{ side: 'left', start: 50, end: 140 }, { side: 'bottom', start: 100, end: 220 }]),
            // Defensive sandbag bunkers lining the NW beachhead!
            { id: 'sb31_1', x1: 1440, y1: 1070, x2: 1620, y2: 1040, type: 'sandbag' },
            { id: 'sb31_2', x1: 1740, y1: 1020, x2: 1960, y2: 1020, type: 'sandbag' },
            { id: 'sb31_3', x1: 2060, y1: 1040, x2: 2280, y2: 1050, type: 'sandbag' },
            { id: 'sb31_4', x1: 1620, y1: 1310, x2: 1840, y2: 1310, type: 'sandbag' },
            { id: 'sb31_5', x1: 2040, y1: 1310, x2: 2260, y2: 1310, type: 'sandbag' }
        ],
        coverZones: [
            { x: 1520, y: 1180, r: 54 }, { x: 1960, y: 1160, r: 56 }, { x: 2320, y: 1180, r: 54 },
            { x: 1760, y: 1540, r: 56 }, { x: 2480, y: 1440, r: 56 }, { x: 1920, y: 1760, r: 56 }
        ],
        trees: [
            { x: 1580, y: 1260, r: 40 }, { x: 2060, y: 1240, r: 42 }, { x: 2460, y: 1240, r: 42 },
            { x: 1860, y: 1660, r: 42 }, { x: 2140, y: 1820, r: 42 }, { x: 1640, y: 1940, r: 40 }
        ],
        tunnels: [],
        barrels: [
            { id: 'brl31_1', x: 1560, y: 980 }, { id: 'brl31_2', x: 1880, y: 960 },
            { id: 'brl31_3', x: 2220, y: 990 }, { id: 'brl31_4', x: 1360, y: 1180 }
        ],
        cameras: [], lasers: [], breakers: [], hostages: [], c4Targets: [], intels: [],
        // Initial NW Amphibious Assault Vanguard: 1 Heavy Landing Ship (6 ZBDs!) + 2 Amphibious ZBD-05 + 4 Speedboats!
        enemies: [
            { id: 'lst31_1', role: 'landing_ship', name: 'TÀU ĐỔ BỘ HẠNG NẶNG #1 (CHỞ 6 XE ZBD)', x: 280, y: 260, hp: 1350, cargoZbd: 6, beachTarget: { x: 1760, y: 970 }, visionRange: 380, fov: 1.3, patrol: [{ x: 1760, y: 970 }], lookAngle: 0.45 },
            { id: 'azbd31_1', role: 'amphib_zbd', name: 'ZBD-05 LỘI NƯỚC #1', x: 480, y: 420, hp: 480, visionRange: 310, fov: 1.2, patrol: [{ x: 1620, y: 1020 }, { x: 2180, y: 1540 }], lookAngle: 0.5 },
            { id: 'azbd31_2', role: 'amphib_zbd', name: 'ZBD-05 LỘI NƯỚC #2', x: 640, y: 280, hp: 480, visionRange: 310, fov: 1.2, patrol: [{ x: 1960, y: 1020 }, { x: 2240, y: 1580 }], lookAngle: 0.55 },
            { id: 'sb31_b1', role: 'speed_boat', name: 'XUỒNG CAO TỐC ĐỔ BỘ #1', x: 340, y: 520, hp: 220, cargoTroops: 3, beachTarget: { x: 1460, y: 1060 }, visionRange: 320, fov: 1.2, patrol: [{ x: 1460, y: 1060 }], lookAngle: 0.45 },
            { id: 'sb31_b2', role: 'speed_boat', name: 'XUỒNG CAO TỐC ĐỔ BỘ #2', x: 560, y: 180, hp: 220, cargoTroops: 3, beachTarget: { x: 1780, y: 960 }, visionRange: 320, fov: 1.2, patrol: [{ x: 1780, y: 960 }], lookAngle: 0.55 },
            { id: 'sb31_b3', role: 'speed_boat', name: 'XUỒNG CAO TỐC ĐỔ BỘ #3', x: 820, y: 210, hp: 220, cargoTroops: 3, beachTarget: { x: 2120, y: 980 }, visionRange: 320, fov: 1.2, patrol: [{ x: 2120, y: 980 }], lookAngle: 0.58 },
            { id: 'sb31_b4', role: 'speed_boat', name: 'XUỒNG CAO TỐC ĐỔ BỘ #4', x: 220, y: 740, hp: 220, cargoTroops: 3, beachTarget: { x: 1340, y: 1180 }, visionRange: 320, fov: 1.2, patrol: [{ x: 1340, y: 1180 }], lookAngle: 0.35 }
        ]
    },
    // =========================================================================
    // OP-32 PRISTINA 1999 — SÂN BAY SLATINA & HẦM NGẦM NÚI GOLEŠ (12/06/1999 — SIÊU MAP 5000x3200 KHÓ NHẤT GAME!)
    // =========================================================================
    {
        id: 32,
        code: 'OP-32', samDoctrine: 'ru_soviet',
        baseReward: 3200,
        fogOfWar: true,
        worldW: 5000, worldH: 3200,
        name: 'PRISTINA 1999: CHIẾN DỊCH SÂN BAY SLATINA',
        inspiration: '📜 12/06/1999 — Sương mù sáng sớm Sân bay Slatina (5000×3200, KHÓ NHẤT GAME!) • ⛰️ Hầm chứa máy bay trong lòng núi Goleš • 🚙 14 Xe BTR-80 chắn đường băng • 🚀 Dàn AT & 6 Trận địa SAM phòng không dày đặc',
        terrain: 'slatina', terrainLabel: 'Sân bay Quốc tế Slatina & Hầm Ngầm Núi Goleš — Pristina 1999 (5000×3200)',
        weather: 'none', difficulty: '★★★★★★ (SIÊU KHÓ — CẤP ĐỘ ĐỈNH CAO)', diffColor: 'text-rose-400',
        briefing: 'Sáng sớm 12/06/1999, sương mù chưa kịp tan quanh Sân bay Quốc tế Slatina (ngoại ô Pristina) giữa mùi khói lửa sau gần 3 tháng không kích. Vừa qua khúc cua cuối, lực lượng tiên phong lập tức khựng lại: chắn ngang đường băng là 14 chiếc xe bọc thép BTR-80 màu xanh ô-liu cùng chiến tuyến bao cát của lính Đổ bộ Đường không VDV đội mũ nồi xanh, vai vác súng chống tăng đã lên đạn, phía sau là hệ thống Hầm chứa máy bay kiên cố khoét sâu trong lòng núi Goleš và 6 trận địa phòng không! Chọc thủng phòng tuyến Slatina, phá 4 mục tiêu trọng yếu, thu 2 hồ sơ mật, treo cờ kiểm soát Quảng trường Nhà ga và hạ Tư lệnh VDV trong Hầm Núi #2!',
        extraction: { x: 460, y: 2740, r: 105, label: 'KHÚC CUA CUỐI — BÃI RÚT QUÂN', type: 'heli' },
        flagPole: { x: 2560, y: 1240, label: '🚩 Cắm Cờ Kiểm Soát Quảng Trường Nhà Ga Slatina' },
        samSites: [
            { x: 1120, y: 1360, label: 'BUK-M1 (ĐẦU ĐƯỜNG BĂNG TÂY)' },
            { x: 2140, y: 920, label: 'S-125 NEVA/PECHORA (CỬA HẦM NÚI #1)' },
            { x: 3260, y: 920, label: 'S-125 NEVA/PECHORA (CỬA HẦM NÚI #2)' },
            { x: 4160, y: 1360, label: 'BUK-M1 (ĐẦU ĐƯỜNG BĂNG ĐÔNG)' },
            { x: 2680, y: 2495, label: 'TOR-M1 (KHO NHIÊN LIỆU NAM)' },
            { x: 3780, y: 2495, label: 'S-300P (ĐỒI PHÒNG KHÔNG ĐÔNG NAM)' }
        ],
        // Two tactical approaches from the misty Southwest Last Bend & South Valley Road
        squadSpawns: [
            { x: 320, y: 2680 },
            { x: 390, y: 2760 },
            { x: 480, y: 2660 },
            { x: 360, y: 2840 },
            { x: 540, y: 2760 }
        ],
        floors: [
            // 2 Massive Underground Mountain Aircraft Shelters carved into Mount Goleš (North)
            { x: 1240, y: 340, w: 680, h: 360, color: '#262b2f', label: '⛰️ HẦM NGẦM MÁY BAY TRONG LÒNG NÚI GOLEŠ #1' },
            { x: 3060, y: 340, w: 720, h: 360, color: '#2a2426', label: '⛰️ HẦM NGẦM MÁY BAY TRONG LÒNG NÚI GOLEŠ #2 (SỞ CHỈ HUY VDV)' },
            // Central Slatina Airport Terminal & ATC Tower
            { x: 2280, y: 880, w: 540, h: 270, color: '#30363b', label: '🏢 NHÀ GA QUỐC TẾ SLATINA & ĐÀI KHÔNG LƯU (ATC)' },
            // West & East Apron Hangars
            { x: 740, y: 980, w: 380, h: 220, color: '#2d3338', label: 'HANGAR BẢO DƯỠNG TÂY' },
            { x: 3920, y: 980, w: 380, h: 220, color: '#2d3338', label: 'HANGAR KỸ THUẬT ĐÔNG' },
            // South Checkpoint & Bomb-Scarred Fuel Depot
            { x: 1180, y: 2140, w: 380, h: 210, color: '#33362e', label: 'TRẠM GÁC CỔNG CHÍNH SLATINA' },
            { x: 2440, y: 2160, w: 460, h: 230, color: '#3a3228', label: '⛽ KHO NHIÊN LIỆU & ĐẠN DƯỢC SÂN BAY' },
            { x: 3540, y: 2140, w: 420, h: 220, color: '#323630', label: 'DOANH TRẠI DỰ BỊ VDV ĐÔNG NAM' }
        ],
        mountains: [
            { x: 560, y: 380, rx: 220, ry: 150, r: 180, label: '⛰️ SƯỜN NÚI GOLEŠ TÂY' },
            { x: 2460, y: 320, rx: 260, ry: 150, r: 195, label: '⛰️ ĐỈNH ĐÁ VÔI GOLEŠ TRUNG TÂM' },
            { x: 4380, y: 380, rx: 230, ry: 155, r: 185, label: '⛰️ SƯỜN NÚI GOLEŠ ĐÔNG' }
        ],
        vantagePoints: [
            { x: 960, y: 580, r: 48, label: '⛰️ MỎM ĐÁ BẮN TỈA GOLEŠ TÂY' },
            { x: 2140, y: 660, r: 48, label: '⛰️ SƯỜN ĐÁ TRUNG TÂM GOLEŠ' },
            { x: 2880, y: 660, r: 48, label: '⛰️ MỎM ĐÁ CỬA HẦM #2' },
            { x: 4120, y: 620, r: 48, label: '⛰️ ĐỒI QUAN SÁT GOLEŠ ĐÔNG' },
            { x: 2550, y: 1015, r: 52, label: '🗼 ĐÀI KHÔNG LƯU SLATINA (ATC)' },
            { x: 1020, y: 2260, r: 46, label: '🗼 CHÒI GÁC CỔNG TÂY NAM' },
            { x: 2220, y: 2460, r: 46, label: '🗼 THÁP CANH KHO NHIÊN LIỆU' },
            { x: 4180, y: 2320, r: 46, label: '🗼 CHÒI GÁC ĐÔNG NAM' }
        ],
        walls: [
            ...boxWalls('m1_32', 1240, 340, 680, 360, [{ side: 'bottom', start: 240, end: 440 }, { side: 'right', start: 120, end: 240 }]),
            { id: 'weak32_m1', x1: 1240, y1: 480, x2: 1240, y2: 590, type: 'weak_wall' },
            ...boxWalls('m2_32', 3060, 340, 720, 360, [{ side: 'bottom', start: 260, end: 460 }, { side: 'left', start: 120, end: 240 }]),
            { id: 'weak32_m2', x1: 3780, y1: 480, x2: 3780, y2: 590, type: 'weak_wall' },
            ...boxWalls('atc_32', 2280, 880, 540, 270, [{ side: 'bottom', start: 200, end: 340 }, { side: 'left', start: 85, end: 185 }, { side: 'right', start: 85, end: 185 }]),
            ...boxWalls('h1_32', 740, 980, 380, 220, [{ side: 'bottom', start: 130, end: 250 }, { side: 'right', start: 60, end: 160 }]),
            ...boxWalls('h2_32', 3920, 980, 380, 220, [{ side: 'bottom', start: 130, end: 250 }, { side: 'left', start: 60, end: 160 }]),
            ...boxWalls('chk_32', 1180, 2140, 380, 210, [{ side: 'top', start: 130, end: 250 }, { side: 'left', start: 55, end: 155 }, { side: 'right', start: 55, end: 155 }]),
            ...boxWalls('fuel_32', 2440, 2160, 460, 230, [{ side: 'top', start: 160, end: 300 }, { side: 'left', start: 65, end: 165 }, { side: 'right', start: 65, end: 165 }]),
            ...boxWalls('bar_32', 3540, 2140, 420, 220, [{ side: 'top', start: 150, end: 270 }, { side: 'left', start: 60, end: 160 }]),
            // Iconic VDV Sandbag Barricades stretching across the Slatina Runway & Gate approaches!
            { id: 'sb32_1', x1: 860, y1: 1960, x2: 1120, y2: 1960, type: 'sandbag' },
            { id: 'sb32_2', x1: 1580, y1: 1940, x2: 1860, y2: 1940, type: 'sandbag' },
            { id: 'sb32_3', x1: 2320, y1: 1940, x2: 2660, y2: 1940, type: 'sandbag' },
            { id: 'sb32_4', x1: 3140, y1: 1940, x2: 3440, y2: 1940, type: 'sandbag' },
            { id: 'sb32_5', x1: 1460, y1: 1440, x2: 1740, y2: 1440, type: 'sandbag' },
            { id: 'sb32_6', x1: 2420, y1: 1440, x2: 2720, y2: 1440, type: 'sandbag' },
            { id: 'sb32_7', x1: 3320, y1: 1440, x2: 3600, y2: 1440, type: 'sandbag' },
            { id: 'sb32_8', x1: 1460, y1: 790, x2: 1720, y2: 790, type: 'sandbag' },
            { id: 'sb32_9', x1: 3280, y1: 790, x2: 3560, y2: 790, type: 'sandbag' }
        ],
        coverZones: [
            { x: 760, y: 2480, r: 58 }, { x: 1640, y: 2480, r: 60 }, { x: 2120, y: 2040, r: 56 },
            { x: 3120, y: 2440, r: 60 }, { x: 4280, y: 2160, r: 58 }, { x: 1260, y: 1240, r: 58 },
            { x: 1960, y: 1220, r: 58 }, { x: 3060, y: 1220, r: 58 }, { x: 3740, y: 1240, r: 58 }
        ],
        trees: [
            { x: 660, y: 2360, r: 44 }, { x: 880, y: 2560, r: 46 }, { x: 1740, y: 2580, r: 44 },
            { x: 2020, y: 2420, r: 44 }, { x: 3180, y: 2580, r: 46 }, { x: 4380, y: 2480, r: 44 },
            { x: 4420, y: 1240, r: 44 }, { x: 520, y: 1220, r: 44 }, { x: 2040, y: 540, r: 42 },
            { x: 2940, y: 540, r: 42 }
        ],
        tunnels: [
            // Secret Underground Blast Corridor linking Mountain Hangar #1 <-> Mountain Hangar #2 inside Mount Goleš!
            { id: 'tun32_1', ax: 1840, ay: 520, bx: 3140, by: 520, label: '🚇 ĐƯỜNG HẦM BÊ TÔNG TRONG LÒNG NÚI GOLEŠ (#1 ↔ #2)' },
            // Underground Airport Service Duct linking Gate Checkpoint <-> ATC Terminal
            { id: 'tun32_2', ax: 1360, ay: 2240, bx: 2360, by: 1020, label: '🕳️ CỐNG KỸ THUẬT NGẦM CỔNG CHÍNH ↔ ĐÀI KHÔNG LƯU' }
        ],
        barrels: [
            { id: 'brl32_1', x: 1320, y: 1960 }, { id: 'brl32_2', x: 2660, y: 2280 },
            { id: 'brl32_3', x: 3680, y: 2240 }, { id: 'brl32_4', x: 1580, y: 520 },
            { id: 'brl32_5', x: 3420, y: 520 }, { id: 'brl32_6', x: 2560, y: 1020 }
        ],
        cameras: [
            { id: 'cam32_1', x: 1580, y: 700, baseAngle: Math.PI / 2, sweep: 0.95, range: 285, fov: 0.95, speed: 0.62 },
            { id: 'cam32_2', x: 3420, y: 700, baseAngle: Math.PI / 2, sweep: 0.95, range: 285, fov: 0.95, speed: 0.65 },
            { id: 'cam32_3', x: 2550, y: 1150, baseAngle: Math.PI / 2, sweep: 0.9, range: 280, fov: 0.95, speed: 0.6 },
            { id: 'cam32_4', x: 1360, y: 2140, baseAngle: Math.PI * 0.75, sweep: 0.9, range: 275, fov: 0.9, speed: 0.58 }
        ],
        lasers: [
            { id: 'las32_1', x1: 1480, y1: 700, x2: 1680, y2: 700, zone: 'slatina_sec' },
            { id: 'las32_2', x1: 3320, y1: 700, x2: 3520, y2: 700, zone: 'slatina_sec' }
        ],
        breakers: [
            { id: 'brk32_1', x: 2720, y: 1015, label: 'TRẠM ĐIỆN HẦM NGẦM NÚI GOLEŠ', zone: 'slatina_sec', required: false }
        ],
        hostages: [],
        c4Targets: [
            { id: 'c4_32_1', label: 'TRẠM RADAR ĐỈNH GOLEŠ', x: 2480, y: 580 },
            { id: 'c4_32_2', label: 'KHO ĐẠN HẦM NÚI #1', x: 1420, y: 480 },
            { id: 'c4_32_3', label: 'KHO NHIÊN LIỆU SÂN BAY SLATINA', x: 2670, y: 2275 },
            { id: 'c4_32_4', label: 'TRẠM LIÊN LẠC ĐÀI KHÔNG LƯU', x: 2440, y: 980 }
        ],
        intels: [
            { id: 'int32_1', label: 'BẢN ĐỒ HẦM NGẦM NÚI GOLEŠ (ATC)', x: 2620, y: 1020 },
            { id: 'int32_2', label: 'MẬT LỆNH KIỂM SOÁT SLATINA (HẦM NÚI #1)', x: 1680, y: 520 }
        ],
        enemies: [
            // 14 OLIVE-DRAB BTR-80 / BMD-2 ARMORED VEHICLES BLOCKING RUNWAY, GATE, TAXIWAYS & MOUNTAIN HANGARS!
            { id: 'btr32_1', role: 'apc', name: 'XE BỌC THÉP BTR-80 #1 (CHẶN CỔNG)', x: 980, y: 2020, hp: 620, visionRange: 325, fov: 1.2, patrol: [{ x: 860, y: 2020 }, { x: 1180, y: 2020 }], lookAngle: Math.PI * 0.75 },
            { id: 'btr32_2', role: 'apc', name: 'XE BỌC THÉP BTR-80 #2 (ĐƯỜNG BĂNG TÂY)', x: 1180, y: 1700, hp: 620, visionRange: 330, fov: 1.2, patrol: [{ x: 840, y: 1700 }, { x: 1640, y: 1700 }], lookAngle: Math.PI / 2 },
            { id: 'btr32_3', role: 'apc', name: 'XE BỌC THÉP BTR-80 #3 (CHẮN GIỮA ĐƯỜNG BĂNG)', x: 2140, y: 1700, hp: 620, visionRange: 330, fov: 1.2, patrol: [{ x: 1780, y: 1700 }, { x: 2560, y: 1700 }], lookAngle: Math.PI / 2 },
            { id: 'btr32_4', role: 'apc', name: 'XE BỌC THÉP BTR-80 #4 (ĐƯỜNG BĂNG ĐÔNG)', x: 3180, y: 1700, hp: 620, visionRange: 330, fov: 1.2, patrol: [{ x: 2740, y: 1700 }, { x: 3640, y: 1700 }], lookAngle: Math.PI / 2 },
            { id: 'btr32_5', role: 'apc', name: 'XE BỌC THÉP BTR-80 #5 (ĐẦU ĐÔNG 35)', x: 4080, y: 1700, hp: 620, visionRange: 330, fov: 1.2, patrol: [{ x: 3740, y: 1700 }, { x: 4380, y: 1700 }], lookAngle: Math.PI },
            { id: 'btr32_6', role: 'apc', name: 'XE BỌC THÉP BMD-2 #6 (KHO NHIÊN LIỆU)', x: 2180, y: 2240, hp: 620, visionRange: 325, fov: 1.2, patrol: [{ x: 1760, y: 2240 }, { x: 2380, y: 2240 }], lookAngle: Math.PI },
            { id: 'btr32_7', role: 'apc', name: 'XE BỌC THÉP BMD-2 #7 (NAM ĐÔNG)', x: 3220, y: 2240, hp: 620, visionRange: 325, fov: 1.2, patrol: [{ x: 2960, y: 2240 }, { x: 3480, y: 2240 }], lookAngle: Math.PI / 2 },
            { id: 'btr32_8', role: 'apc', name: 'XE BỌC THÉP BTR-80 #8 (SÂN ĐỖ TÂY)', x: 1420, y: 1320, hp: 620, visionRange: 325, fov: 1.2, patrol: [{ x: 1180, y: 1320 }, { x: 1860, y: 1320 }], lookAngle: Math.PI / 2 },
            { id: 'btr32_9', role: 'apc', name: 'XE BỌC THÉP BTR-80 #9 (QUẢNG TRƯỜNG ATC)', x: 2560, y: 1320, hp: 640, visionRange: 330, fov: 1.2, patrol: [{ x: 2180, y: 1320 }, { x: 2940, y: 1320 }], lookAngle: Math.PI / 2 },
            { id: 'btr32_10', role: 'apc', name: 'XE BỌC THÉP BTR-80 #10 (SÂN ĐỖ ĐÔNG)', x: 3560, y: 1320, hp: 620, visionRange: 325, fov: 1.2, patrol: [{ x: 3160, y: 1320 }, { x: 3920, y: 1320 }], lookAngle: Math.PI / 2 },
            { id: 'btr32_11', role: 'apc', name: 'XE BỌC THÉP BMD-2 #11 (CỬA HẦM NÚI #1)', x: 1580, y: 820, hp: 640, visionRange: 330, fov: 1.2, patrol: [{ x: 1320, y: 820 }, { x: 1860, y: 820 }], lookAngle: Math.PI / 2 },
            { id: 'btr32_12', role: 'apc', name: 'XE BỌC THÉP BMD-2 #12 (CỬA HẦM NÚI #2)', x: 3420, y: 820, hp: 640, visionRange: 330, fov: 1.2, patrol: [{ x: 3140, y: 820 }, { x: 3720, y: 820 }], lookAngle: Math.PI / 2 },
            { id: 'btr32_13', role: 'apc', name: 'XE BỌC THÉP BTR-80 #13 (ĐƯỜNG LĂN TÂY)', x: 1020, y: 1460, hp: 620, visionRange: 325, fov: 1.2, patrol: [{ x: 960, y: 1260 }, { x: 1080, y: 1540 }], lookAngle: Math.PI / 2 },
            { id: 'btr32_14', role: 'apc', name: 'XE BỌC THÉP BTR-80 #14 (ĐƯỜNG LĂN ĐÔNG)', x: 4060, y: 1460, hp: 620, visionRange: 325, fov: 1.2, patrol: [{ x: 4020, y: 1260 }, { x: 4120, y: 1540 }], lookAngle: Math.PI / 2 },

            // VDV ANTI-TANK & SANDBAG BARRICADE LINE ("áo kẻ sọc xanh trắng, mũ nồi xanh, vai vác súng chống tăng đã lên đạn!")
            { id: 'e32_at1', role: 'at', x: 940, y: 1930, hp: 175, visionRange: 315, fov: 1.25, patrol: [{ x: 870, y: 1930 }, { x: 1080, y: 1930 }], lookAngle: Math.PI / 2 },
            { id: 'e32_at2', role: 'at', x: 1680, y: 1910, hp: 175, visionRange: 315, fov: 1.25, patrol: [{ x: 1580, y: 1910 }, { x: 1840, y: 1910 }], lookAngle: Math.PI / 2 },
            { id: 'e32_at3', role: 'at', x: 2480, y: 1910, hp: 175, visionRange: 315, fov: 1.25, patrol: [{ x: 2340, y: 1910 }, { x: 2640, y: 1910 }], lookAngle: Math.PI / 2 },
            { id: 'e32_at4', role: 'at', x: 3280, y: 1910, hp: 175, visionRange: 315, fov: 1.25, patrol: [{ x: 3160, y: 1910 }, { x: 3420, y: 1910 }], lookAngle: Math.PI / 2 },
            { id: 'e32_at5', role: 'at', x: 1580, y: 1410, hp: 175, visionRange: 315, fov: 1.25, patrol: [{ x: 1470, y: 1410 }, { x: 1720, y: 1410 }], lookAngle: Math.PI / 2 },
            { id: 'e32_at6', role: 'at', x: 2560, y: 1410, hp: 175, visionRange: 315, fov: 1.25, patrol: [{ x: 2440, y: 1410 }, { x: 2700, y: 1410 }], lookAngle: Math.PI / 2 },
            { id: 'e32_at7', role: 'at', x: 3440, y: 1410, hp: 175, visionRange: 315, fov: 1.25, patrol: [{ x: 3340, y: 1410 }, { x: 3580, y: 1410 }], lookAngle: Math.PI / 2 },
            { id: 'e32_at8', role: 'at', x: 1580, y: 760, hp: 180, visionRange: 320, fov: 1.25, patrol: [{ x: 1460, y: 760 }, { x: 1700, y: 760 }], lookAngle: Math.PI / 2 },
            { id: 'e32_at9', role: 'at', x: 3420, y: 760, hp: 180, visionRange: 320, fov: 1.25, patrol: [{ x: 3290, y: 760 }, { x: 3540, y: 760 }], lookAngle: Math.PI / 2 },
            { id: 'e32_at10', role: 'at', x: 1360, y: 2240, hp: 175, visionRange: 310, fov: 1.25, patrol: [{ x: 1240, y: 2220 }, { x: 1480, y: 2260 }], lookAngle: Math.PI * 0.75 },
            { id: 'e32_at11', role: 'at', x: 2660, y: 2260, hp: 175, visionRange: 310, fov: 1.25, patrol: [{ x: 2520, y: 2240 }, { x: 2820, y: 2300 }], lookAngle: Math.PI / 2 },
            { id: 'e32_at12', role: 'at', x: 3740, y: 2240, hp: 175, visionRange: 310, fov: 1.25, patrol: [{ x: 3600, y: 2220 }, { x: 3880, y: 2280 }], lookAngle: Math.PI },

            // 8 MOUNTAIN RIDGE & WATCHTOWER SNIPERS (490m range!)
            { id: 'e32_s1', role: 'sniper', x: 960, y: 580, hp: 135, visionRange: 490, fov: 1.05, patrol: [{ x: 960, y: 580 }], lookAngle: Math.PI * 0.55 },
            { id: 'e32_s2', role: 'sniper', x: 2140, y: 660, hp: 135, visionRange: 490, fov: 1.05, patrol: [{ x: 2140, y: 660 }], lookAngle: Math.PI * 0.55 },
            { id: 'e32_s3', role: 'sniper', x: 2880, y: 660, hp: 135, visionRange: 490, fov: 1.05, patrol: [{ x: 2880, y: 660 }], lookAngle: Math.PI * 0.45 },
            { id: 'e32_s4', role: 'sniper', x: 4120, y: 620, hp: 135, visionRange: 490, fov: 1.05, patrol: [{ x: 4120, y: 620 }], lookAngle: Math.PI * 0.65 },
            { id: 'e32_s5', role: 'sniper', x: 2550, y: 1015, hp: 140, visionRange: 500, fov: 1.1, patrol: [{ x: 2550, y: 1015 }], lookAngle: Math.PI * 0.5 },
            { id: 'e32_s6', role: 'sniper', x: 1020, y: 2260, hp: 135, visionRange: 485, fov: 1.05, patrol: [{ x: 1020, y: 2260 }], lookAngle: Math.PI * 0.75 },
            { id: 'e32_s7', role: 'sniper', x: 2220, y: 2460, hp: 135, visionRange: 485, fov: 1.05, patrol: [{ x: 2220, y: 2460 }], lookAngle: Math.PI * 0.8 },
            { id: 'e32_s8', role: 'sniper', x: 4180, y: 2320, hp: 135, visionRange: 485, fov: 1.05, patrol: [{ x: 4180, y: 2320 }], lookAngle: Math.PI * 0.85 },

            // VDV ELITE INFANTRY, HEAVIES, OFFICERS & ROBODOGS ACROSS GATE, RUNWAY, HANGARS & MOUNTAIN VAULTS
            { id: 'e32_g1', role: 'heavy', x: 1080, y: 2180, hp: 260, visionRange: 270, fov: 1.2, patrol: [{ x: 880, y: 2160 }, { x: 1220, y: 2380 }], lookAngle: Math.PI * 0.75 },
            { id: 'e32_g2', role: 'officer', x: 1440, y: 2260, hp: 170, visionRange: 280, fov: 1.25, patrol: [{ x: 1260, y: 2240 }, { x: 1520, y: 2280 }], lookAngle: Math.PI },
            { id: 'e32_g3', role: 'rifle', x: 1780, y: 2040, hp: 135, visionRange: 270, fov: 1.2, patrol: [{ x: 1560, y: 2040 }, { x: 2040, y: 2040 }], lookAngle: Math.PI / 2 },
            { id: 'e32_g4', role: 'heavy', x: 2520, y: 2040, hp: 260, visionRange: 270, fov: 1.2, patrol: [{ x: 2240, y: 2040 }, { x: 2840, y: 2040 }], lookAngle: Math.PI / 2 },
            { id: 'e32_g5', role: 'officer', x: 2760, y: 2280, hp: 170, visionRange: 280, fov: 1.25, patrol: [{ x: 2520, y: 2280 }, { x: 2860, y: 2320 }], lookAngle: Math.PI },
            { id: 'e32_g6', role: 'heavy', x: 3640, y: 2240, hp: 260, visionRange: 270, fov: 1.2, patrol: [{ x: 3560, y: 2200 }, { x: 3920, y: 2300 }], lookAngle: Math.PI },
            { id: 'e32_g7', role: 'rifle', x: 3320, y: 2040, hp: 135, visionRange: 270, fov: 1.2, patrol: [{ x: 3040, y: 2040 }, { x: 3680, y: 2040 }], lookAngle: Math.PI / 2 },
            { id: 'e32_g8', role: 'heavy', x: 920, y: 1090, hp: 260, visionRange: 270, fov: 1.2, patrol: [{ x: 780, y: 1060 }, { x: 1080, y: 1140 }], lookAngle: Math.PI / 2 },
            { id: 'e32_g9', role: 'rifle', x: 1220, y: 1120, hp: 135, visionRange: 270, fov: 1.2, patrol: [{ x: 1140, y: 980 }, { x: 1340, y: 1260 }], lookAngle: Math.PI / 2 },
            { id: 'e32_g10', role: 'heavy', x: 4120, y: 1090, hp: 260, visionRange: 270, fov: 1.2, patrol: [{ x: 3960, y: 1060 }, { x: 4260, y: 1140 }], lookAngle: Math.PI / 2 },
            { id: 'e32_g11', role: 'officer', x: 2440, y: 1020, hp: 170, visionRange: 280, fov: 1.25, patrol: [{ x: 2320, y: 960 }, { x: 2740, y: 1080 }], lookAngle: Math.PI / 2 },
            { id: 'e32_g12', role: 'heavy', x: 2680, y: 1020, hp: 265, visionRange: 270, fov: 1.2, patrol: [{ x: 2360, y: 1080 }, { x: 2780, y: 960 }], lookAngle: Math.PI / 2 },
            { id: 'e32_g13', role: 'robodog', x: 2560, y: 1240, hp: 210, visionRange: 295, fov: 1.25, patrol: [{ x: 2220, y: 1240 }, { x: 2880, y: 1240 }], lookAngle: Math.PI / 2 },
            { id: 'e32_g14', role: 'robodog', x: 1580, y: 940, hp: 210, visionRange: 295, fov: 1.25, patrol: [{ x: 1320, y: 940 }, { x: 1860, y: 940 }], lookAngle: Math.PI / 2 },
            { id: 'e32_g15', role: 'robodog', x: 3420, y: 940, hp: 210, visionRange: 295, fov: 1.25, patrol: [{ x: 3140, y: 940 }, { x: 3720, y: 940 }], lookAngle: Math.PI / 2 },
            // Inside Mountain Hangar #1 (Goleš West Vault)
            { id: 'e32_m1_1', role: 'heavy', x: 1420, y: 520, hp: 270, visionRange: 270, fov: 1.2, patrol: [{ x: 1320, y: 440 }, { x: 1540, y: 620 }], lookAngle: Math.PI / 2 },
            { id: 'e32_m1_2', role: 'officer', x: 1680, y: 520, hp: 175, visionRange: 280, fov: 1.25, patrol: [{ x: 1560, y: 460 }, { x: 1820, y: 580 }], lookAngle: Math.PI / 2 },
            { id: 'e32_m1_3', role: 'heavy', x: 1820, y: 440, hp: 270, visionRange: 270, fov: 1.2, patrol: [{ x: 1720, y: 400 }, { x: 1860, y: 620 }], lookAngle: Math.PI },
            // Inside Mountain Hangar #2 (Goleš East Vault — VDV Command Citadel!)
            { id: 'e32_m2_1', role: 'heavy', x: 3220, y: 520, hp: 275, visionRange: 275, fov: 1.2, patrol: [{ x: 3140, y: 440 }, { x: 3320, y: 620 }], lookAngle: Math.PI / 2 },
            { id: 'e32_m2_2', role: 'at', x: 3620, y: 520, hp: 185, visionRange: 315, fov: 1.25, patrol: [{ x: 3540, y: 440 }, { x: 3720, y: 620 }], lookAngle: Math.PI / 2 },
            { id: 'e32_m2_3', role: 'officer', x: 3420, y: 620, hp: 180, visionRange: 285, fov: 1.25, patrol: [{ x: 3240, y: 620 }, { x: 3620, y: 620 }], lookAngle: Math.PI / 2 },
            { id: 'tur32_1', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #1 (BAO CÁT & RỪNG TÂY NAM)', x: 960, y: 1930, hp: 285, visionRange: 310, fov: 1.15, patrol: [{ x: 960, y: 1930 }], lookAngle: Math.PI * 0.72 },
            { id: 'tur32_2', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #2 (VÀNH ĐAI CÂY NAM)', x: 2480, y: 1920, hp: 290, visionRange: 315, fov: 1.15, patrol: [{ x: 2480, y: 1920 }], lookAngle: Math.PI / 2 },
            { id: 'tur32_3', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #3 (SƯỜN NÚI GOLEŠ TÂY)', x: 1320, y: 790, hp: 295, visionRange: 315, fov: 1.15, patrol: [{ x: 1320, y: 790 }], lookAngle: Math.PI / 2 },
            { id: 'tur32_4', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #4 (SƯỜN NÚI GOLEŠ ĐÔNG)', x: 3580, y: 790, hp: 300, visionRange: 320, fov: 1.15, patrol: [{ x: 3580, y: 790 }], lookAngle: Math.PI / 2 },
            { id: 'boss_32', role: 'boss', isBoss: true, name: 'TƯ LỆNH LỮ ĐOÀN VDV (SLATINA 1999)', x: 3420, y: 460, hp: 580, visionRange: 315, fov: 1.3, patrol: [{ x: 3260, y: 460 }, { x: 3580, y: 460 }], lookAngle: Math.PI / 2 }
        ]
    },
    // =========================================================================
    // OP-33 CHIẾN DỊCH A6 — SIÊU VÒNG CUNG ĐẢO SAN HÔ (HƯ CẤU — SIÊU MAP LỚN & KHÓ NHẤT GAME 5400x3600!)
    // =========================================================================
    {
        id: 33,
        code: 'OP-33',
        baseReward: 3800,
        fogOfWar: true,
        hasCarrierSinkObjective: true,
        carrierRect: { x: 4160, y: 110, w: 1120, h: 350 },
        flagPole: { x: 3680, y: 760, label: '🇻🇳 Treo Cờ VNA trên Thành phố Pháo đài Bắc (Đảo A6)' },
        worldW: 5400, worldH: 3600,
        name: 'CHIẾN DỊCH A6: CHINH PHỤC SIÊU VÒNG CUNG SAN HÔ',
        inspiration: '🏝️ Siêu vòng cung san hô 5400×3600 (LỚN & KHÓ NHẤT GAME!) • 🚤 8 Cano tuần tra (biển ngoài + đầm giữa) • 🚙 16 Xe ZBD-05 • 📡 8 Trận địa Tor-M1 & HQ-19 • ✈️ 10 Tiêm kích J-20',
        insertionBoats: [{ x: 250, y: 390, rx: 88, ry: 68 }, { x: 190, y: 3415, rx: 88, ry: 68 }],
        terrain: 'atoll_a6', terrainLabel: 'Siêu Vòng Cung Đảo San Hô A6 & Đầm Phá Trung Tâm (5400×3600)',
        weather: 'none', difficulty: '★★★★★★★ (HUYỀN THOẠI — LỚN & KHÓ NHẤT)', diffColor: 'text-rose-400',
        briefing: 'KỊCH BẢN HƯ CẤU — THỬ THÁCH ĐỈNH CAO NHẤT GAME (5400×3600, MÙ THÔNG TIN): Siêu vòng cung đảo san hô A6 bao bọc đầm phá khổng lồ với đường băng chéo Tây Nam–Đông Bắc dài 3500m xếp kín 10 tiêm kích J-20, thành phố pháo đài Bắc, mũi radar Đông và căn cứ cánh Nam. Địch bố trí 8 Cano tuần tra vũ trang chạy cả ngoài biển lẫn trong đầm phá, 16 xe bọc thép ZBD-05, 8 trận địa phòng không Tor-M1/HQ-19 và Tàu sân bay địch phía Đông Bắc. Hãy tung Lính Trinh Sát [6] thăm dò trước trong sương mù, phá 10 J-20, diệt lính trực chiến tàu sân bay → hack Tên lửa Chống Hạm YJ-21 đánh chìm tàu sân bay, thu 2 hồ sơ mật, treo cờ VNA và hạ Đô đốc Tư lệnh A6!',
        extraction: { x: 3680, y: 760, r: 115, label: 'QUẢNG TRƯỜNG PHÁO ĐÀI BẮC A6', type: 'heli' },
        // Satellite-matched giant crescent horseshoe atoll polygon (image_29ed5b.jpg!)
        islandPoly: [
            // Outer perimeter going clockwise from SW bulge -> West arm -> North apex -> East spit
            { x: 540, y: 2980 }, { x: 760, y: 2560 }, { x: 1620, y: 1680 }, { x: 2740, y: 660 }, { x: 3480, y: 420 }, { x: 4040, y: 480 }, { x: 4460, y: 920 },
            { x: 4980, y: 1280 }, { x: 4940, y: 1520 }, { x: 4680, y: 1560 }, { x: 4120, y: 1140 },
            // Inner lagoon northern rim going counter-clockwise back to SW bulge -> South arm
            { x: 3560, y: 880 }, { x: 2720, y: 1080 }, { x: 2120, y: 1840 }, { x: 1560, y: 2660 },
            { x: 1940, y: 3120 }, { x: 2680, y: 3180 }, { x: 3460, y: 3100 }, { x: 3480, y: 3340 },
            { x: 2560, y: 3440 }, { x: 1480, y: 3360 }, { x: 720, y: 3260 }
        ],
        // Walkable concrete logistics pier jutting south from North Fortress City into the central lagoon
        pierPolys: [
            [{ x: 3740, y: 880 }, { x: 3920, y: 980 }, { x: 3860, y: 1070 }, { x: 3680, y: 970 }]
        ],
        // 6 Zigzag coastal defense trenches across all arms of the crescent atoll
        trenches: [
            // West outer runway coast trench
            [{ x: 1180, y: 2280 }, { x: 1320, y: 2160 }, { x: 1280, y: 2040 }, { x: 1480, y: 1900 }, { x: 1440, y: 1780 }, { x: 1680, y: 1620 }],
            // North-West approach trench
            [{ x: 2340, y: 920 }, { x: 2540, y: 840 }, { x: 2740, y: 900 }, { x: 2940, y: 780 }, { x: 3160, y: 840 }],
            // North Fortress City outer coast trench
            [{ x: 3360, y: 500 }, { x: 3580, y: 470 }, { x: 3800, y: 530 }, { x: 4020, y: 560 }, { x: 4220, y: 740 }],
            // East Radar Spit trench
            [{ x: 4280, y: 1080 }, { x: 4460, y: 1140 }, { x: 4620, y: 1280 }, { x: 4820, y: 1380 }],
            // SW Bulge outer coast trench
            [{ x: 640, y: 2960 }, { x: 760, y: 3120 }, { x: 960, y: 3200 }, { x: 1180, y: 3240 }],
            // South Arm outer coast trench
            [{ x: 1860, y: 3240 }, { x: 2160, y: 3320 }, { x: 2480, y: 3260 }, { x: 2820, y: 3320 }, { x: 3160, y: 3220 }]
        ],
        // 8 Air-Defense SAM Systems: 4x Tor-M1 + 4x HQ-19!
        samSites: [
            { x: 1580, y: 3140, label: 'TOR-M1 (CĂN CỨ TÂY NAM)' },
            { x: 2960, y: 3220, label: 'TOR-M1 (CÁNH ĐẢO NAM)' },
            { x: 2540, y: 920, label: 'TOR-M1 (ĐẦU ĐƯỜNG BĂNG BẮC)' },
            { x: 4320, y: 1040, label: 'TOR-M1 (CỔ MŨI ĐÔNG)' },
            { x: 3420, y: 485, label: 'HQ-19 (PHÁO ĐÀI BẮC #1)' },
            { x: 4325, y: 620, label: 'HQ-19 (PHÁO ĐÀI BẮC #2)' },
            { x: 4780, y: 1420, label: 'HQ-19 (MŨI RADAR ĐÔNG)' },
            { x: 4740, y: 260, label: 'HQ-19 (TÀU SÂN BAY ĐỊCH)' }
        ],
        // Dual Stealth Amphibious Insertion: Boat A (NW Ocean) & Boat B (SW Ocean)
        squadSpawns: [
            { x: 240, y: 360 },   // [1] Chỉ huy -> Hướng A (Biển Tây Bắc an toàn)
            { x: 155, y: 3410 },  // [2] Bắn tỉa -> Hướng B (Biển Tây Nam an toàn)
            { x: 295, y: 400 },   // [3] Công binh -> Hướng A
            { x: 205, y: 3460 },  // [4] Liên lạc -> Hướng B
            { x: 215, y: 420 },   // [5] Quân Y -> Hướng A
            { x: 215, y: 3365 }   // [6] Trinh Sát -> Hướng B
        ],
        floors: [
            { x: 1180, y: 2960, w: 320, h: 180, color: '#2b333a', label: 'HANGAR BẢO DƯỠNG TÂY NAM' },
            { x: 2220, y: 3200, w: 340, h: 165, color: '#33362e', label: 'DOANH TRẠI & KHO ĐẠN CÁNH NAM' },
            { x: 2740, y: 720, w: 340, h: 185, color: '#2e3438', label: 'TRẠM ĐIỀU HÀNH KHÔNG LƯU BẮC' },
            { x: 3340, y: 560, w: 460, h: 240, color: '#3a2926', label: 'BỘ TƯ LỆNH VÒNG CUNG ĐẢO A6 (HQ)' },
            { x: 3860, y: 660, w: 360, h: 210, color: '#2d3538', label: 'HẦM TÊN LỬA CHỐNG HẠM YJ-21' },
            { x: 4460, y: 1220, w: 340, h: 180, color: '#323630', label: 'TRẠM RADAR & TÁC CHIẾN ĐIỆN TỬ MŨI ĐÔNG' }
        ],
        mountains: [],
        vantagePoints: [
            { x: 760, y: 3060, r: 46, label: '🗼 CHÒI GÁC MŨI TÂY NAM' },
            { x: 1820, y: 3220, r: 46, label: '🗼 CHÒI GÁC GÓC NAM' },
            { x: 3340, y: 3220, r: 48, label: '🗼 THÁP CANH MŨI ĐÔNG NAM' },
            { x: 1480, y: 1940, r: 46, label: '🗼 CHÒI GÁC GIỮA ĐƯỜNG BĂNG' },
            { x: 2460, y: 840, r: 46, label: '🗼 CHÒI GÁC ĐẦU ĐƯỜNG BĂNG BẮC' },
            { x: 3560, y: 480, r: 48, label: '🗼 THÁP CANH PHÁO ĐÀI BẮC' },
            { x: 4220, y: 860, r: 46, label: '🗼 CHÒI GÁC ĐÔNG BẮC' },
            { x: 4880, y: 1440, r: 52, label: '🗼 THÁP RADAR & HẢI ĐĂNG MŨI ĐÔNG' }
        ],
        walls: [
            ...boxWalls('h1_33', 1180, 2960, 320, 180, [{ side: 'top', start: 100, end: 220 }, { side: 'right', start: 45, end: 135 }]),
            ...boxWalls('s1_33', 2220, 3200, 340, 165, [{ side: 'left', start: 40, end: 125 }, { side: 'right', start: 40, end: 125 }]),
            ...boxWalls('hq33', 3340, 560, 460, 240, [{ side: 'bottom', start: 160, end: 300 }, { side: 'left', start: 70, end: 170 }, { side: 'right', start: 70, end: 170 }]),
            { id: 'weak33_hq', x1: 3510, y1: 560, x2: 3630, y2: 560, type: 'weak_wall' },
            ...boxWalls('asm33', 3860, 660, 360, 210, [{ side: 'left', start: 60, end: 150 }, { side: 'bottom', start: 120, end: 240 }]),
            { id: 'weak33_asm', x1: 4220, y1: 715, x2: 4220, y2: 815, type: 'weak_wall' },
            ...boxWalls('e33', 4460, 1220, 340, 180, [{ side: 'left', start: 45, end: 135 }, { side: 'top', start: 110, end: 230 }]),
            { id: 'sb33_1', x1: 1640, y1: 3060, x2: 1780, y2: 3120, type: 'sandbag' },
            { id: 'sb33_2', x1: 3140, y1: 780, x2: 3280, y2: 780, type: 'sandbag' },
            { id: 'sb33_3', x1: 4260, y1: 1140, x2: 4380, y2: 1200, type: 'sandbag' },
            { id: 'sb33_4', x1: 4520, y1: 230, x2: 4520, y2: 350, type: 'sandbag' }
        ],
        coverZones: [
            { x: 960, y: 3160, r: 54 }, { x: 1960, y: 3260, r: 56 }, { x: 2740, y: 3280, r: 56 },
            { x: 3180, y: 3220, r: 54 }, { x: 2640, y: 940, r: 54 }, { x: 3160, y: 660, r: 56 },
            { x: 4320, y: 940, r: 54 }
        ],
        trees: [
            { x: 860, y: 3180, r: 38 }, { x: 2040, y: 3320, r: 40 }, { x: 2860, y: 3320, r: 40 },
            { x: 3260, y: 3180, r: 38 }, { x: 3140, y: 600, r: 40 }, { x: 4360, y: 1020, r: 38 }
        ],
        tunnels: [
            { id: 'tun33_1', ax: 1340, ay: 3060, bx: 2900, by: 820, label: '🚇 HẦM NGẦM DỌC ĐƯỜNG BĂNG (TÂY NAM ↔ BẮC)' },
            { id: 'tun33_2', ax: 3580, ay: 720, bx: 4620, by: 1320, label: '🚇 HẦM ĐỊA ĐẠO PHÁO ĐÀI BẮC ↔ MŨI RADAR ĐÔNG' }
        ],
        barrels: [
            { id: 'brl33_1', x: 1520, y: 3040 }, { id: 'brl33_2', x: 2580, y: 3260 },
            { id: 'brl33_3', x: 3060, y: 820 }, { id: 'brl33_4', x: 3820, y: 740 },
            { id: 'brl33_5', x: 4440, y: 1300 }, { id: 'brl33_6', x: 4620, y: 280 }
        ],
        cameras: [
            { id: 'cam33_1', x: 3340, y: 560, baseAngle: Math.PI * 0.65, sweep: 0.95, range: 290, fov: 0.95, speed: 0.65 },
            { id: 'cam33_2', x: 3860, y: 660, baseAngle: Math.PI * 0.75, sweep: 0.95, range: 290, fov: 0.95, speed: 0.65 },
            { id: 'cam33_3', x: 4460, y: 1220, baseAngle: Math.PI, sweep: 0.9, range: 285, fov: 0.95, speed: 0.6 },
            { id: 'cam33_4', x: 1180, y: 2960, baseAngle: -Math.PI * 0.35, sweep: 0.9, range: 280, fov: 0.9, speed: 0.6 }
        ],
        lasers: [
            { id: 'las33_1', x1: 3500, y1: 800, x2: 3640, y2: 800, zone: 'a6_sec' },
            { id: 'las33_2', x1: 3860, y1: 720, x2: 3860, y2: 810, zone: 'a6_sec' }
        ],
        breakers: [
            { id: 'brk33_1', x: 2920, y: 810, label: 'TRẠM ĐIỆN AN NINH PHÁO ĐÀI BẮC A6', zone: 'a6_sec', required: false }
        ],
        hostages: [],
        // 10 Destroyable Chengdu J-20 Stealth Fighters parked along the giant 3500m West Diagonal Runway!
        c4Targets: [
            { id: 'j20_33_1', label: 'TIÊM KÍCH J-20 #1', isJ20: true, angle: -0.90, x: 1020, y: 2920 },
            { id: 'j20_33_2', label: 'TIÊM KÍCH J-20 #2', isJ20: true, angle: -0.90, x: 1170, y: 2730 },
            { id: 'j20_33_3', label: 'TIÊM KÍCH J-20 #3', isJ20: true, angle: -0.90, x: 1320, y: 2540 },
            { id: 'j20_33_4', label: 'TIÊM KÍCH J-20 #4', isJ20: true, angle: -0.90, x: 1470, y: 2350 },
            { id: 'j20_33_5', label: 'TIÊM KÍCH J-20 #5', isJ20: true, angle: -0.90, x: 1620, y: 2160 },
            { id: 'j20_33_6', label: 'TIÊM KÍCH J-20 #6', isJ20: true, angle: -0.90, x: 1770, y: 1970 },
            { id: 'j20_33_7', label: 'TIÊM KÍCH J-20 #7', isJ20: true, angle: -0.90, x: 1920, y: 1780 },
            { id: 'j20_33_8', label: 'TIÊM KÍCH J-20 #8', isJ20: true, angle: -0.90, x: 2070, y: 1590 },
            { id: 'j20_33_9', label: 'TIÊM KÍCH J-20 #9', isJ20: true, angle: -0.90, x: 2220, y: 1400 },
            { id: 'j20_33_10', label: 'TIÊM KÍCH J-20 #10', isJ20: true, angle: -0.90, x: 2370, y: 1210 }
        ],
        intels: [
            { id: 'int33_hq', label: 'HỒ SƠ MẬT BỘ TƯ LỆNH A6', x: 3560, y: 680 },
            { id: 'int33_rad', label: 'MẬT MÃ RADAR MŨI ĐÔNG', x: 4630, y: 1310 },
            { id: 'int33_asm', isAntiShipBattery: true, label: 'HỆ THỐNG TÊN LỬA CHỐNG HẠM YJ-21 (BẮN TÀU SÂN BAY)', x: 4040, y: 765 }
        ],
        enemies: [
            // 8 ARMED PATROL BOATS (4 in Outer Ocean + 4 inside the Giant Central Lagoon!)
            { id: 'boat33_1', role: 'patrol_boat', name: 'CANO TUẦN TRA #1 (BIỂN TÂY BẮC)', x: 1420, y: 1240, hp: 420, visionRange: 355, fov: 1.25, patrol: [{ x: 960, y: 1780 }, { x: 2140, y: 540 }], lookAngle: -0.8 },
            { id: 'boat33_2', role: 'patrol_boat', name: 'CANO TUẦN TRA #2 (BIỂN BẮC)', x: 3320, y: 210, hp: 420, visionRange: 355, fov: 1.25, patrol: [{ x: 2440, y: 280 }, { x: 3980, y: 210 }], lookAngle: 0 },
            { id: 'boat33_3', role: 'patrol_boat', name: 'CANO TUẦN TRA #3 (BIỂN NAM)', x: 1640, y: 3500, hp: 420, visionRange: 355, fov: 1.25, patrol: [{ x: 1220, y: 3490 }, { x: 2640, y: 3530 }], lookAngle: 0 },
            { id: 'boat33_4', role: 'patrol_boat', name: 'CANO TUẦN TRA #4 (CỬA LUỒNG ĐÔNG NAM)', x: 4240, y: 3120, hp: 420, visionRange: 355, fov: 1.25, patrol: [{ x: 3740, y: 3380 }, { x: 4920, y: 2240 }], lookAngle: -0.7 },
            { id: 'boat33_5', role: 'patrol_boat', name: 'CANO TUẦN TRA #5 (ĐẦM PHÁ TÂY)', x: 2440, y: 2240, hp: 420, visionRange: 355, fov: 1.25, patrol: [{ x: 1960, y: 2620 }, { x: 2740, y: 1480 }], lookAngle: -0.8 },
            { id: 'boat33_6', role: 'patrol_boat', name: 'CANO TUẦN TRA #6 (ĐẦM PHÁ BẮC)', x: 3380, y: 1280, hp: 420, visionRange: 355, fov: 1.25, patrol: [{ x: 2860, y: 1320 }, { x: 4160, y: 1620 }], lookAngle: 0.2 },
            { id: 'boat33_7', role: 'patrol_boat', name: 'CANO TUẦN TRA #7 (ĐẦM PHÁ NAM)', x: 3060, y: 2780, hp: 420, visionRange: 355, fov: 1.25, patrol: [{ x: 2260, y: 2820 }, { x: 3920, y: 2680 }], lookAngle: 0 },
            { id: 'boat33_8', role: 'patrol_boat', name: 'CANO TUẦN TRA #8 (HỘ TỐNG TÀU SÂN BAY)', x: 4720, y: 680, hp: 440, visionRange: 360, fov: 1.25, patrol: [{ x: 4280, y: 560 }, { x: 5180, y: 980 }], lookAngle: 0.5 },

            // 16 PATROLLING ZBD-05 ARMORED VEHICLES (650 HP!)
            { id: 'zbd33_1', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #1', x: 860, y: 3120, hp: 650, visionRange: 330, fov: 1.2, patrol: [{ x: 740, y: 3020 }, { x: 1120, y: 3200 }], lookAngle: 0.3 },
            { id: 'zbd33_2', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #2', x: 1580, y: 3080, hp: 650, visionRange: 330, fov: 1.2, patrol: [{ x: 1520, y: 2940 }, { x: 1920, y: 3220 }], lookAngle: 0.5 },
            { id: 'zbd33_3', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #3', x: 2120, y: 3260, hp: 650, visionRange: 330, fov: 1.2, patrol: [{ x: 1860, y: 3220 }, { x: 2180, y: 3280 }], lookAngle: 0 },
            { id: 'zbd33_4', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #4', x: 2740, y: 3260, hp: 650, visionRange: 330, fov: 1.2, patrol: [{ x: 2600, y: 3260 }, { x: 3280, y: 3220 }], lookAngle: 0 },
            { id: 'zbd33_5', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #5', x: 1320, y: 2240, hp: 650, visionRange: 330, fov: 1.2, patrol: [{ x: 1080, y: 2560 }, { x: 1620, y: 1880 }], lookAngle: -0.9 },
            { id: 'zbd33_6', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #6', x: 1960, y: 1560, hp: 650, visionRange: 330, fov: 1.2, patrol: [{ x: 1740, y: 1840 }, { x: 2280, y: 1180 }], lookAngle: -0.9 },
            { id: 'zbd33_7', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #7', x: 2480, y: 940, hp: 650, visionRange: 330, fov: 1.2, patrol: [{ x: 2340, y: 1040 }, { x: 2680, y: 840 }], lookAngle: -0.5 },
            { id: 'zbd33_8', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #8', x: 3180, y: 820, hp: 650, visionRange: 330, fov: 1.2, patrol: [{ x: 3100, y: 860 }, { x: 3320, y: 740 }], lookAngle: 0 },
            { id: 'zbd33_9', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #9', x: 3560, y: 840, hp: 660, visionRange: 335, fov: 1.2, patrol: [{ x: 3360, y: 840 }, { x: 3820, y: 840 }], lookAngle: Math.PI },
            { id: 'zbd33_10', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #10', x: 3560, y: 500, hp: 660, visionRange: 335, fov: 1.2, patrol: [{ x: 3340, y: 500 }, { x: 3920, y: 540 }], lookAngle: 0 },
            { id: 'zbd33_11', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #11', x: 4040, y: 920, hp: 660, visionRange: 335, fov: 1.2, patrol: [{ x: 3860, y: 900 }, { x: 4240, y: 1020 }], lookAngle: 0.4 },
            { id: 'zbd33_12', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #12', x: 4340, y: 1120, hp: 650, visionRange: 330, fov: 1.2, patrol: [{ x: 4220, y: 1040 }, { x: 4440, y: 1220 }], lookAngle: 0.6 },
            { id: 'zbd33_13', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #13', x: 4840, y: 1380, hp: 650, visionRange: 330, fov: 1.2, patrol: [{ x: 4780, y: 1320 }, { x: 4900, y: 1460 }], lookAngle: 0.6 },
            { id: 'zbd33_14', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #14', x: 1620, y: 2740, hp: 650, visionRange: 330, fov: 1.2, patrol: [{ x: 1520, y: 2620 }, { x: 1760, y: 2940 }], lookAngle: 0.8 },
            { id: 'zbd33_15', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #15', x: 3120, y: 660, hp: 650, visionRange: 330, fov: 1.2, patrol: [{ x: 2980, y: 660 }, { x: 3300, y: 620 }], lookAngle: -0.2 },
            { id: 'zbd33_16', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #16', x: 4160, y: 740, hp: 660, visionRange: 335, fov: 1.2, patrol: [{ x: 4080, y: 620 }, { x: 4260, y: 880 }], lookAngle: 0.8 },

            // 4 AIRCRAFT CARRIER AIR-DEFENSE CREW (MUST eliminate before launching YJ-21 Anti-Ship Missiles!)
            { id: 'cc33_1', role: 'officer', isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY #1', x: 4380, y: 260, hp: 175, visionRange: 280, fov: 1.25, patrol: [{ x: 4260, y: 210 }, { x: 4480, y: 330 }], lookAngle: Math.PI },
            { id: 'cc33_2', role: 'heavy', isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY #2', x: 4640, y: 310, hp: 270, visionRange: 270, fov: 1.2, patrol: [{ x: 4540, y: 250 }, { x: 4740, y: 360 }], lookAngle: Math.PI },
            { id: 'cc33_3', role: 'at', isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY #3', x: 4920, y: 240, hp: 185, visionRange: 310, fov: 1.25, patrol: [{ x: 4820, y: 200 }, { x: 5020, y: 320 }], lookAngle: Math.PI },
            { id: 'cc33_4', role: 'heavy', isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY #4', x: 5120, y: 330, hp: 270, visionRange: 270, fov: 1.2, patrol: [{ x: 5020, y: 280 }, { x: 5200, y: 380 }], lookAngle: Math.PI },

            // SW BULGE, SOUTH ARM & WEST RUNWAY DEFENDERS
            { id: 'e33_sw1', role: 'sniper', x: 790, y: 3040, hp: 140, visionRange: 460, fov: 1.0, patrol: [{ x: 790, y: 3040 }], lookAngle: Math.PI * 0.25 },
            { id: 'e33_sw2', role: 'heavy', x: 1020, y: 3180, hp: 275, visionRange: 275, fov: 1.2, patrol: [{ x: 860, y: 3140 }, { x: 1160, y: 3220 }], lookAngle: Math.PI },
            { id: 'e33_sw3', role: 'officer', x: 1340, y: 3050, hp: 180, visionRange: 285, fov: 1.25, patrol: [{ x: 1220, y: 3020 }, { x: 1460, y: 3090 }], lookAngle: Math.PI },
            { id: 'e33_sw4', role: 'at', x: 1680, y: 3140, hp: 190, visionRange: 320, fov: 1.25, patrol: [{ x: 1580, y: 3080 }, { x: 1820, y: 3200 }], lookAngle: Math.PI / 2 },
            { id: 'e33_s1', role: 'sniper', x: 1820, y: 3220, hp: 140, visionRange: 490, fov: 1.05, patrol: [{ x: 1820, y: 3220 }], lookAngle: Math.PI * 0.65 },
            { id: 'e33_s2', role: 'heavy', x: 2380, y: 3280, hp: 275, visionRange: 275, fov: 1.2, patrol: [{ x: 2260, y: 3260 }, { x: 2520, y: 3320 }], lookAngle: Math.PI },
            { id: 'e33_s3', role: 'at', x: 2880, y: 3260, hp: 190, visionRange: 320, fov: 1.25, patrol: [{ x: 2680, y: 3260 }, { x: 3140, y: 3220 }], lookAngle: Math.PI / 2 },
            { id: 'e33_s4', role: 'sniper', x: 3340, y: 3220, hp: 140, visionRange: 490, fov: 1.05, patrol: [{ x: 3340, y: 3220 }], lookAngle: Math.PI },
            { id: 'e33_w1', role: 'rifle', x: 1280, y: 2140, hp: 145, visionRange: 275, fov: 1.2, patrol: [{ x: 1180, y: 2280 }, { x: 1420, y: 1960 }], lookAngle: Math.PI },
            { id: 'e33_w2', role: 'sniper', x: 1480, y: 1940, hp: 140, visionRange: 490, fov: 1.05, patrol: [{ x: 1480, y: 1940 }], lookAngle: Math.PI * 0.8 },
            { id: 'e33_w3', role: 'heavy', x: 1640, y: 1660, hp: 275, visionRange: 275, fov: 1.2, patrol: [{ x: 1520, y: 1820 }, { x: 1780, y: 1520 }], lookAngle: Math.PI },
            { id: 'e33_w4', role: 'at', x: 2140, y: 1140, hp: 190, visionRange: 320, fov: 1.25, patrol: [{ x: 1980, y: 1320 }, { x: 2320, y: 980 }], lookAngle: Math.PI },

            // NORTH FORTRESS CITY, YJ-21 BUNKER & EAST RADAR SPIT ELITE GARRISON
            { id: 'e33_n1', role: 'sniper', x: 2460, y: 840, hp: 140, visionRange: 495, fov: 1.05, patrol: [{ x: 2460, y: 840 }], lookAngle: Math.PI * 0.75 },
            { id: 'e33_n2', role: 'heavy', x: 2920, y: 810, hp: 280, visionRange: 275, fov: 1.2, patrol: [{ x: 2780, y: 780 }, { x: 3040, y: 860 }], lookAngle: Math.PI },
            { id: 'e33_n3', role: 'officer', x: 3180, y: 720, hp: 185, visionRange: 285, fov: 1.25, patrol: [{ x: 3080, y: 680 }, { x: 3280, y: 780 }], lookAngle: Math.PI },
            { id: 'e33_n4', role: 'sniper', x: 3560, y: 480, hp: 145, visionRange: 500, fov: 1.05, patrol: [{ x: 3560, y: 480 }], lookAngle: Math.PI * 0.65 },
            { id: 'e33_n5', role: 'robodog', x: 3580, y: 490, hp: 225, visionRange: 300, fov: 1.25, patrol: [{ x: 3180, y: 560 }, { x: 4080, y: 560 }], lookAngle: -Math.PI / 2 },
            { id: 'e33_n6', role: 'heavy', x: 3420, y: 680, hp: 285, visionRange: 280, fov: 1.2, patrol: [{ x: 3380, y: 610 }, { x: 3520, y: 760 }], lookAngle: Math.PI / 2 },
            { id: 'e33_n7', role: 'at', x: 3740, y: 680, hp: 195, visionRange: 320, fov: 1.25, patrol: [{ x: 3680, y: 610 }, { x: 3780, y: 760 }], lookAngle: Math.PI / 2 },
            { id: 'e33_n8', role: 'officer', x: 4040, y: 765, hp: 185, visionRange: 285, fov: 1.25, patrol: [{ x: 3920, y: 720 }, { x: 4160, y: 810 }], lookAngle: Math.PI },
            { id: 'e33_n9', role: 'heavy', x: 3960, y: 720, hp: 280, visionRange: 275, fov: 1.2, patrol: [{ x: 3890, y: 690 }, { x: 4180, y: 820 }], lookAngle: Math.PI / 2 },
            { id: 'e33_n10', role: 'sniper', x: 4220, y: 860, hp: 145, visionRange: 500, fov: 1.05, patrol: [{ x: 4220, y: 860 }], lookAngle: Math.PI * 0.75 },
            { id: 'e33_e1', role: 'at', x: 4380, y: 1120, hp: 195, visionRange: 320, fov: 1.25, patrol: [{ x: 4280, y: 1060 }, { x: 4460, y: 1200 }], lookAngle: Math.PI },
            { id: 'e33_e2', role: 'heavy', x: 4620, y: 1310, hp: 280, visionRange: 275, fov: 1.2, patrol: [{ x: 4520, y: 1260 }, { x: 4740, y: 1360 }], lookAngle: Math.PI },
            { id: 'e33_e3', role: 'robodog', x: 4540, y: 1160, hp: 225, visionRange: 300, fov: 1.25, patrol: [{ x: 4240, y: 980 }, { x: 4860, y: 1380 }], lookAngle: -0.5 },
            { id: 'e33_e4', role: 'sniper', x: 4880, y: 1440, hp: 145, visionRange: 500, fov: 1.05, patrol: [{ x: 4880, y: 1440 }], lookAngle: Math.PI * 0.85 },
            { id: 'tur33_1', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #1 (CHIẾN HÀO TÂY NAM)', x: 960, y: 3200, hp: 295, visionRange: 315, fov: 1.15, patrol: [{ x: 960, y: 3200 }], lookAngle: Math.PI * 0.45 },
            { id: 'tur33_2', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #2 (CHIẾN HÀO BỜ TÂY)', x: 1360, y: 2040, hp: 295, visionRange: 315, fov: 1.15, patrol: [], lookAngle: Math.PI * 0.9 },
            { id: 'tur33_3', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #3 (CHIẾN HÀO BỜ NAM)', x: 2560, y: 3290, hp: 300, visionRange: 320, fov: 1.15, patrol: [{ x: 2560, y: 3290 }], lookAngle: Math.PI / 2 },
            { id: 'tur33_4', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #4 (CHIẾN HÀO BỜ BẮC)', x: 3580, y: 495, hp: 305, visionRange: 320, fov: 1.15, patrol: [{ x: 3580, y: 495 }], lookAngle: -Math.PI / 2 },
            { id: 'tur33_5', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #5 (CHIẾN HÀO MŨI ĐÔNG)', x: 4620, y: 1270, hp: 305, visionRange: 320, fov: 1.15, patrol: [{ x: 4620, y: 1270 }], lookAngle: -0.4 },
            { id: 'dog33_sw', role: 'robodog', name: 'CHÓ ROBOT TUẦN TRA BỜ NAM', x: 2140, y: 3300, hp: 220, visionRange: 295, fov: 1.25, patrol: [{ x: 1840, y: 3250 }, { x: 3180, y: 3220 }], lookAngle: Math.PI / 2 },
            { id: 'dog33_n', role: 'robodog', name: 'CHÓ ROBOT TUẦN TRA BỜ TÂY BẮC', x: 1520, y: 1820, hp: 225, visionRange: 295, fov: 1.25, patrol: [{ x: 1220, y: 2240 }, { x: 1740, y: 1580 }], lookAngle: Math.PI },
            { id: 'boss_33', role: 'boss', isBoss: true, name: 'ĐÔ ĐỐC TƯ LỆNH VÒNG CUNG A6', x: 3580, y: 680, hp: 640, visionRange: 325, fov: 1.3, patrol: [{ x: 3440, y: 680 }, { x: 3720, y: 680 }], lookAngle: Math.PI / 2 }
        ]
    },
    // =========================================================================
    // OP-34 CHIẾN DỊCH A7 — CÔNG PHÁ PHÁO ĐÀI HẢI ĐĂNG (HƯ CẤU — SIÊU MAP 5600x3800 KHÓ NHẤT GAME!)
    // =========================================================================
    {
        id: 34,
        code: 'OP-34',
        baseReward: 4600,
        fogOfWar: true,
        hasCarrierSinkObjective: true,
        carrierRect: { x: 4280, y: 120, w: 1140, h: 350 },
        flagPole: { x: 2640, y: 1190, label: '🇻🇳 Treo Cờ VNA tại Sân Đáp Trực Thăng [H] Pháo Đài A7' },
        insertionBoats: [{ x: 240, y: 340, rx: 88, ry: 68 }, { x: 260, y: 3680, rx: 88, ry: 68 }],
        worldW: 6000, worldH: 4000,
        name: 'CHIẾN DỊCH A7: CÔNG PHÁ PHÁO ĐÀI HẢI ĐĂNG',
        inspiration: '🏝️ Pháo đài chữ D siêu kiên cố 6000×4000 (TO & KHÓ NHẤT GAME!) • 🏠 9 Khu đóng quân & Sân vườn cây xanh • 🚤 10 Cano tuần tra • 🚙 20 Xe ZBD-05 • 🔫 10 Ụ súng tự động & 8 Chó Robot • 📡 8 Trận địa SAM',
        terrain: 'atoll_a7', terrainLabel: 'Pháo Đài Hải Đăng A7 — Vòng Thành Đồng Tâm, Khuôn Viên Vườn Cây & 9 Doanh Trại (6000×4000)',
        weather: 'none', difficulty: '★★★★★★★★ (TUYỆT ĐỐI — LỚN & KHÓ NHẤT)', diffColor: 'text-rose-400',
        briefing: 'KỊCH BẢN HƯ CẤU — THỬ THÁCH CỰC HẠN (5600×3800, MÙ THÔNG TIN): Đảo Pháo Đài Hải Đăng A7 dáng chữ D được xây dựng như một pháo đài bất khả xâm phạm với cầu cảng Tây Bắc, bãi đáp trực thăng [H] giữa mê cung chiến hào đồng tâm, tháp Hải đăng đỏ-trắng, Trạm điện mặt trời khổng lồ, 4 vòm radar vệ tinh và Pháo đài Bộ Tư Lệnh nhiều tầng phía Tây Nam. Vòng ngoài có 10 Cano tuần tra vũ trang, 7 Ụ súng tự động ẩn sau chiến hào/cây cối, 6 Chó Robot tuần tra viền đảo, 18 xe ZBD-05, 8 trận địa phòng không và Tàu sân bay Đông Bắc! Lái Xuồng A/B [7]/[8] áp sát, dùng Trinh Sát [6] + Lựu đạn EMP [Y] chọc thủng vòng ngoài, đánh chìm Tàu sân bay, phá 4 mục tiêu trọng yếu, thu 2 hồ sơ mật, treo cờ VNA tại [H] và hạ Đại tướng Tư lệnh A7!',
        extraction: { x: 2640, y: 1190, r: 115, label: 'BÃI ĐÁP TRỰC THĂNG [H] — PHÁO ĐÀI A7', type: 'heli' },
        // Satellite-accurate D-shaped citadel island polygon matching image_462fa4.jpg!
        islandPoly: [
            { x: 1620, y: 420 }, { x: 2120, y: 680 }, { x: 3180, y: 1220 }, { x: 3960, y: 1580 },
            { x: 4320, y: 1960 }, { x: 4440, y: 2440 }, { x: 4240, y: 2940 }, { x: 3740, y: 3380 },
            { x: 3140, y: 3620 }, { x: 2420, y: 3560 }, { x: 1520, y: 3380 }, { x: 1380, y: 3160 },
            { x: 1540, y: 2240 }, { x: 1720, y: 1420 }, { x: 1520, y: 1020 }, { x: 1280, y: 860 }
        ],
        // Concentric outer coastal zigzag trenches following the D-shaped seawall!
        trenches: [
            // West outer seawall trench
            [{ x: 1740, y: 1480 }, { x: 1640, y: 1720 }, { x: 1720, y: 1960 }, { x: 1580, y: 2220 }, { x: 1660, y: 2480 }, { x: 1500, y: 2780 }, { x: 1560, y: 3060 }],
            // NE straight seawall & curve trench
            [{ x: 2260, y: 840 }, { x: 2560, y: 980 }, { x: 2860, y: 1120 }, { x: 3220, y: 1320 }, { x: 3580, y: 1480 }, { x: 3940, y: 1720 }],
            // East curved outer trench
            [{ x: 4060, y: 1860 }, { x: 4220, y: 2120 }, { x: 4280, y: 2420 }, { x: 4160, y: 2740 }, { x: 3920, y: 3040 }],
            // South outer seawall trench
            [{ x: 3640, y: 3280 }, { x: 3240, y: 3480 }, { x: 2820, y: 3480 }, { x: 2380, y: 3440 }, { x: 1920, y: 3360 }],
            // Inner concentric garden/trench belt around Helipad [H]
            [{ x: 2240, y: 1380 }, { x: 2440, y: 1520 }, { x: 2740, y: 1520 }, { x: 2980, y: 1440 }]
        ],
        // 8 Air-Defense SAM Systems: 4x Tor-M1 + 4x HQ-19!
        samSites: [
            { x: 1940, y: 920, label: 'TOR-M1 (CẦU CẢNG TÂY BẮC)' },
            { x: 3480, y: 1540, label: 'TOR-M1 (CÁNH ĐÔNG BẮC)' },
            { x: 1980, y: 2320, label: 'TOR-M1 (VÀNH ĐAI TÂY)' },
            { x: 3440, y: 3180, label: 'TOR-M1 (VÒM RADAR XANH NAM)' },
            { x: 2320, y: 920, label: 'HQ-19 (VÒM RADAR BẮC)' },
            { x: 3840, y: 2495, label: 'HQ-19 (VÒM RADAR ĐÔNG)' },
            { x: 2460, y: 3140, label: 'HQ-19 (PHÁO ĐÀI TÂY NAM)' },
            { x: 4860, y: 270, label: 'HQ-19 (TÀU SÂN BAY ĐỊCH)' }
        ],
        // Safe deep-ocean dual boat insertion (Boat A NW + Boat B SW)
        squadSpawns: [
            { x: 220, y: 320 },   // [1] Chỉ huy -> Xuồng A
            { x: 240, y: 3660 },  // [2] Bắn tỉa -> Xuồng B
            { x: 265, y: 355 },   // [3] Công binh -> Xuồng A
            { x: 285, y: 3700 },  // [4] Liên lạc -> Xuồng B
            { x: 215, y: 370 },   // [5] Quân Y -> Xuồng A
            { x: 280, y: 3640 }   // [6] Trinh Sát -> Xuồng B
        ],
        floors: [
            { x: 1740, y: 660, w: 300, h: 190, color: '#33363b', label: 'KHO ĐẠN & NHÀ CẢNG TÂY BẮC' },
            { x: 1860, y: 1240, w: 220, h: 360, color: '#313630', label: 'DOANH TRẠI CẢNH VỆ TÂY' },
            { x: 2960, y: 1260, w: 320, h: 200, color: '#323830', label: 'DOANH TRẠI CƠ ĐỘNG BẮC' },
            { x: 3680, y: 1680, w: 340, h: 210, color: '#323830', label: 'DOANH TRẠI BỘ BINH ĐÔNG BẮC' },
            { x: 3560, y: 2080, w: 420, h: 250, color: '#2d3538', label: 'HẦM TÊN LỬA CHỐNG HẠM YJ-21 (VÒM RADAR ĐÔNG)' },
            { x: 3680, y: 2520, w: 340, h: 210, color: '#313630', label: 'DOANH TRẠI PHÁO BINH ĐÔNG NAM' },
            { x: 2920, y: 2420, w: 440, h: 720, color: '#172554', label: '⚡ TRẠM ĐIỆN MẶT TRỜI KHỔNG LỒ A7' },
            { x: 2420, y: 2540, w: 320, h: 220, color: '#33362e', label: 'DOANH TRẠI HẬU CẦN & NHÀ ĂN QUÂN KHU' },
            { x: 1660, y: 2600, w: 660, h: 620, color: '#3a2926', label: '🏰 PHÁO ĐÀI BỘ TƯ LỆNH A7 (HQ NHIỀU TẦNG)' }
        ],
        mountains: [],
        vantagePoints: [
            { x: 1580, y: 620, r: 46, label: '🗼 CHÒI GÁC MŨI CẢNG TÂY BẮC' },
            { x: 2020, y: 1860, r: 54, label: '🗼 THÁP HẢI ĐĂNG ĐỎ TRẮNG A7' },
            { x: 2320, y: 920, r: 48, label: '📡 ĐÀI VÒM RADAR BẮC' },
            { x: 3260, y: 1420, r: 46, label: '🗼 CHÒI GÁC ĐÔNG BẮC' },
            { x: 4260, y: 2380, r: 48, label: '🗼 CHÒI GÁC MŨI ĐÔNG' },
            { x: 3680, y: 3020, r: 48, label: '📡 VÒM RADAR XANH ĐÔNG NAM' },
            { x: 2880, y: 3480, r: 46, label: '🗼 CHÒI GÁC CỰC NAM' },
            { x: 1580, y: 3240, r: 48, label: '🗼 THÁP CANH PHÁO ĐÀI TÂY NAM' }
        ],
        walls: [
            ...boxWalls('port34', 1740, 660, 300, 190, [{ side: 'bottom', start: 90, end: 210 }, { side: 'right', start: 50, end: 140 }]),
            ...boxWalls('wbar34', 1860, 1240, 220, 360, [{ side: 'right', start: 120, end: 240 }, { side: 'bottom', start: 60, end: 160 }]),
            ...boxWalls('asm34', 3560, 2080, 420, 250, [{ side: 'left', start: 70, end: 180 }, { side: 'top', start: 140, end: 280 }]),
            { id: 'weak34_asm', x1: 3710, y1: 2330, x2: 3830, y2: 2330, type: 'weak_wall' },
            ...boxWalls('hq34', 1660, 2600, 660, 620, [{ side: 'top', start: 260, end: 400 }, { side: 'right', start: 240, end: 380 }]),
            { id: 'weak34_hq', x1: 1660, y1: 2840, x2: 1660, y2: 2980, type: 'weak_wall' },
            ...boxWalls('nb34', 2960, 1260, 320, 200, [{ side: 'left', start: 55, end: 145 }, { side: 'bottom', start: 100, end: 220 }]),
            ...boxWalls('neb34', 3680, 1680, 340, 210, [{ side: 'left', start: 55, end: 155 }, { side: 'bottom', start: 110, end: 230 }]),
            ...boxWalls('seb34', 3680, 2520, 340, 210, [{ side: 'left', start: 55, end: 155 }, { side: 'top', start: 110, end: 230 }]),
            ...boxWalls('log34', 2420, 2540, 320, 220, [{ side: 'top', start: 100, end: 220 }, { side: 'right', start: 60, end: 160 }]),
            { id: 'sb34_1', x1: 2140, y1: 1080, x2: 2320, y2: 1080, type: 'sandbag' },
            { id: 'sb34_2', x1: 2480, y1: 2180, x2: 2680, y2: 2180, type: 'sandbag' },
            { id: 'sb34_3', x1: 2420, y1: 2740, x2: 2560, y2: 2880, type: 'sandbag' },
            { id: 'sb34_4', x1: 4680, y1: 240, x2: 4680, y2: 360, type: 'sandbag' }
        ],
        coverZones: [
            { x: 1820, y: 1720, r: 58 }, { x: 2220, y: 1680, r: 58 }, { x: 2560, y: 1680, r: 60 },
            { x: 2940, y: 1660, r: 58 }, { x: 3340, y: 1680, r: 58 }, { x: 3680, y: 1960, r: 58 },
            { x: 4060, y: 2240, r: 58 }, { x: 3780, y: 2780, r: 58 }, { x: 3420, y: 3180, r: 58 },
            { x: 2620, y: 3280, r: 58 }, { x: 2540, y: 2260, r: 60 }, { x: 2240, y: 2140, r: 58 },
            { x: 1660, y: 2360, r: 58 }, { x: 2140, y: 1120, r: 56 }, { x: 3080, y: 1120, r: 56 }
        ],
        trees: [
            { x: 1760, y: 1640, r: 42 }, { x: 2160, y: 1760, r: 44 }, { x: 2360, y: 1640, r: 44 },
            { x: 2580, y: 1780, r: 46 }, { x: 2840, y: 1740, r: 44 }, { x: 3140, y: 1660, r: 44 },
            { x: 3440, y: 1640, r: 44 }, { x: 3560, y: 1840, r: 42 }, { x: 4140, y: 2160, r: 42 },
            { x: 4160, y: 2480, r: 42 }, { x: 4080, y: 2680, r: 42 }, { x: 3860, y: 2880, r: 42 },
            { x: 3560, y: 3260, r: 42 }, { x: 3180, y: 3360, r: 44 }, { x: 2680, y: 3420, r: 44 },
            { x: 2140, y: 3320, r: 42 }, { x: 1620, y: 2480, r: 42 }, { x: 1680, y: 2080, r: 42 },
            { x: 2140, y: 2240, r: 44 }, { x: 2480, y: 2160, r: 46 }, { x: 2720, y: 2320, r: 44 },
            { x: 2320, y: 1480, r: 42 }, { x: 2740, y: 1520, r: 42 }, { x: 2220, y: 1180, r: 40 },
            { x: 3480, y: 1460, r: 40 }, { x: 3820, y: 1580, r: 40 }, { x: 2040, y: 1020, r: 40 }
        ],
        tunnels: [
            { id: 'tun34_1', ax: 1960, ay: 1420, bx: 3760, by: 2200, label: '🚇 HẦM NGẦM DOANH TRẠI TÂY ↔ HẦM YJ-21 ĐÔNG' },
            { id: 'tun34_2', ax: 2020, ay: 1860, bx: 1980, by: 2910, label: '🚇 HẦM ĐỊA ĐẠO THÁP HẢI ĐĂNG ↔ PHÁO ĐÀI HQ A7' }
        ],
        barrels: [
            { id: 'brl34_1', x: 1880, y: 780 }, { id: 'brl34_2', x: 2560, y: 1460 },
            { id: 'brl34_3', x: 3140, y: 2780 }, { id: 'brl34_4', x: 3760, y: 2180 },
            { id: 'brl34_5', x: 2040, y: 2840 }, { id: 'brl34_6', x: 4780, y: 290 }
        ],
        cameras: [
            { id: 'cam34_1', x: 1660, y: 2600, baseAngle: -Math.PI * 0.4, sweep: 0.95, range: 295, fov: 0.95, speed: 0.65 },
            { id: 'cam34_2', x: 2320, y: 2600, baseAngle: -Math.PI * 0.6, sweep: 0.95, range: 295, fov: 0.95, speed: 0.65 },
            { id: 'cam34_3', x: 3560, y: 2080, baseAngle: Math.PI, sweep: 0.95, range: 290, fov: 0.95, speed: 0.62 },
            { id: 'cam34_4', x: 2640, y: 1190, baseAngle: Math.PI / 2, sweep: 0.95, range: 290, fov: 0.95, speed: 0.62 }
        ],
        lasers: [
            { id: 'las34_1', x1: 1920, y1: 2600, x2: 2060, y2: 2600, zone: 'a7_sec' },
            { id: 'las34_2', x1: 3560, y1: 2150, x2: 3560, y2: 2260, zone: 'a7_sec' }
        ],
        breakers: [
            { id: 'brk34_1', x: 3140, y: 2780, label: 'TRẠM ĐIỆN MẶT TRỜI AN NINH A7', zone: 'a7_sec', required: false }
        ],
        hostages: [],
        c4Targets: [
            { id: 'c4_34_1', label: 'TRẠM ĐIỆN MẶT TRỜI A7', x: 3140, y: 2620 },
            { id: 'c4_34_2', label: 'VÒM RADAR VỆ TINH BẮC', x: 2320, y: 920 },
            { id: 'c4_34_3', label: 'VÒM RADAR XANH ĐÔNG NAM', x: 3680, y: 3020 },
            { id: 'c4_34_4', label: 'KHO ĐẠN CẦU CẢNG TÂY BẮC', x: 1880, y: 740 }
        ],
        intels: [
            { id: 'int34_hq', label: 'HỒ SƠ MẬT PHÁO ĐÀI HẢI ĐĂNG A7', x: 1990, y: 2920 },
            { id: 'int34_lh', label: 'MÃ KHÓA RADAR HẢI ĐĂNG', x: 2020, y: 1860 },
            { id: 'int34_asm', isAntiShipBattery: true, label: 'HỆ THỐNG TÊN LỬA CHỐNG HẠM YJ-21 (BẮN TÀU SÂN BAY)', x: 3770, y: 2205 }
        ],
        enemies: [
            // 10 ARMED PATROL BOATS RINGING THE ENTIRE ISLAND PERIMETER (safe away from Boat A/B spawns!)
            { id: 'boat34_1', role: 'patrol_boat', name: 'CANO TUẦN TRA #1 (CẦU CẢNG BẮC)', x: 1260, y: 380, hp: 440, visionRange: 360, fov: 1.25, patrol: [{ x: 960, y: 540 }, { x: 1860, y: 220 }], lookAngle: -0.4 },
            { id: 'boat34_2', role: 'patrol_boat', name: 'CANO TUẦN TRA #2 (BIỂN ĐÔNG BẮC #1)', x: 2760, y: 660, hp: 440, visionRange: 360, fov: 1.25, patrol: [{ x: 2280, y: 420 }, { x: 3440, y: 980 }], lookAngle: 0.45 },
            { id: 'boat34_3', role: 'patrol_boat', name: 'CANO TUẦN TRA #3 (HỘ TỐNG TÀU SÂN BAY)', x: 4260, y: 740, hp: 450, visionRange: 365, fov: 1.25, patrol: [{ x: 3860, y: 620 }, { x: 4860, y: 960 }], lookAngle: 0.4 },
            { id: 'boat34_4', role: 'patrol_boat', name: 'CANO TUẦN TRA #4 (BIỂN ĐÔNG #1)', x: 4760, y: 1940, hp: 440, visionRange: 360, fov: 1.25, patrol: [{ x: 4680, y: 1420 }, { x: 4840, y: 2560 }], lookAngle: Math.PI / 2 },
            { id: 'boat34_5', role: 'patrol_boat', name: 'CANO TUẦN TRA #5 (BIỂN ĐÔNG NAM)', x: 4520, y: 3120, hp: 440, visionRange: 360, fov: 1.25, patrol: [{ x: 4720, y: 2740 }, { x: 3980, y: 3560 }], lookAngle: 2.3 },
            { id: 'boat34_6', role: 'patrol_boat', name: 'CANO TUẦN TRA #6 (BIỂN NAM)', x: 2960, y: 3720, hp: 440, visionRange: 360, fov: 1.25, patrol: [{ x: 3640, y: 3680 }, { x: 2120, y: 3700 }], lookAngle: Math.PI },
            { id: 'boat34_7', role: 'patrol_boat', name: 'CANO TUẦN TRA #7 (BIỂN TÂY NAM)', x: 1320, y: 3560, hp: 440, visionRange: 360, fov: 1.25, patrol: [{ x: 1860, y: 3660 }, { x: 980, y: 3260 }], lookAngle: -2.4 },
            { id: 'boat34_8', role: 'patrol_boat', name: 'CANO TUẦN TRA #8 (BIỂN TÂY #1)', x: 1040, y: 2480, hp: 440, visionRange: 360, fov: 1.25, patrol: [{ x: 960, y: 2960 }, { x: 1180, y: 1960 }], lookAngle: -Math.PI / 2 },
            { id: 'boat34_9', role: 'patrol_boat', name: 'CANO TUẦN TRA #9 (BIỂN TÂY #2)', x: 1120, y: 1420, hp: 440, visionRange: 360, fov: 1.25, patrol: [{ x: 1220, y: 1820 }, { x: 960, y: 1020 }], lookAngle: -Math.PI / 2 },
            { id: 'boat34_10', role: 'patrol_boat', name: 'CANO TUẦN TRA #10 (BẮC-ĐÔNG BẮC)', x: 3480, y: 360, hp: 450, visionRange: 365, fov: 1.25, patrol: [{ x: 2820, y: 280 }, { x: 4060, y: 380 }], lookAngle: 0 },

            // 18 PATROLLING ZBD-05 ARMORED VEHICLES (680 HP!)
            { id: 'zbd34_1', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #1', x: 1680, y: 880, hp: 680, visionRange: 335, fov: 1.2, patrol: [{ x: 1520, y: 780 }, { x: 2040, y: 980 }], lookAngle: 0.4 },
            { id: 'zbd34_2', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #2', x: 2440, y: 1060, hp: 680, visionRange: 335, fov: 1.2, patrol: [{ x: 2120, y: 980 }, { x: 2960, y: 1280 }], lookAngle: 0.4 },
            { id: 'zbd34_3', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #3', x: 3360, y: 1520, hp: 680, visionRange: 335, fov: 1.2, patrol: [{ x: 3040, y: 1340 }, { x: 3860, y: 1760 }], lookAngle: 0.5 },
            { id: 'zbd34_4', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #4', x: 4160, y: 2120, hp: 680, visionRange: 335, fov: 1.2, patrol: [{ x: 3980, y: 1840 }, { x: 4260, y: 2560 }], lookAngle: Math.PI / 2 },
            { id: 'zbd34_5', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #5', x: 3980, y: 2880, hp: 680, visionRange: 335, fov: 1.2, patrol: [{ x: 4220, y: 2620 }, { x: 3680, y: 3260 }], lookAngle: 2.3 },
            { id: 'zbd34_6', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #6', x: 3120, y: 3420, hp: 680, visionRange: 335, fov: 1.2, patrol: [{ x: 3560, y: 3340 }, { x: 2540, y: 3420 }], lookAngle: Math.PI },
            { id: 'zbd34_7', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #7', x: 2040, y: 3340, hp: 680, visionRange: 335, fov: 1.2, patrol: [{ x: 2440, y: 3380 }, { x: 1620, y: 3280 }], lookAngle: Math.PI },
            { id: 'zbd34_8', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #8', x: 1580, y: 2680, hp: 680, visionRange: 335, fov: 1.2, patrol: [{ x: 1540, y: 3060 }, { x: 1680, y: 2220 }], lookAngle: -Math.PI / 2 },
            { id: 'zbd34_9', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #9', x: 1760, y: 1840, hp: 680, visionRange: 335, fov: 1.2, patrol: [{ x: 1680, y: 2140 }, { x: 1840, y: 1460 }], lookAngle: -Math.PI / 2 },
            { id: 'zbd34_10', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #10', x: 2240, y: 1980, hp: 690, visionRange: 340, fov: 1.2, patrol: [{ x: 1920, y: 1980 }, { x: 2780, y: 2080 }], lookAngle: 0 },
            { id: 'zbd34_11', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #11', x: 3180, y: 2140, hp: 690, visionRange: 340, fov: 1.2, patrol: [{ x: 2820, y: 2120 }, { x: 3480, y: 2160 }], lookAngle: 0 },
            { id: 'zbd34_12', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #12', x: 2640, y: 2460, hp: 690, visionRange: 340, fov: 1.2, patrol: [{ x: 2440, y: 2240 }, { x: 2780, y: 2940 }], lookAngle: Math.PI / 2 },
            { id: 'zbd34_13', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #13', x: 2640, y: 1460, hp: 690, visionRange: 340, fov: 1.2, patrol: [{ x: 2280, y: 1460 }, { x: 3020, y: 1520 }], lookAngle: 0 },
            { id: 'zbd34_14', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #14', x: 3560, y: 2560, hp: 690, visionRange: 340, fov: 1.2, patrol: [{ x: 3440, y: 2380 }, { x: 3920, y: 2720 }], lookAngle: 0.6 },
            { id: 'zbd34_15', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #15', x: 2480, y: 2980, hp: 690, visionRange: 340, fov: 1.2, patrol: [{ x: 2380, y: 2660 }, { x: 2680, y: 3260 }], lookAngle: Math.PI / 2 },
            { id: 'zbd34_16', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #16', x: 3220, y: 1840, hp: 690, visionRange: 340, fov: 1.2, patrol: [{ x: 2960, y: 1680 }, { x: 3520, y: 1960 }], lookAngle: 0.4 },
            { id: 'zbd34_17', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #17', x: 2140, y: 2460, hp: 690, visionRange: 340, fov: 1.2, patrol: [{ x: 1840, y: 2460 }, { x: 2440, y: 2480 }], lookAngle: Math.PI },
            { id: 'zbd34_18', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #18', x: 3820, y: 1940, hp: 690, visionRange: 340, fov: 1.2, patrol: [{ x: 3560, y: 1860 }, { x: 4080, y: 2040 }], lookAngle: 0.3 },

            // 7 PERIMETER AUTOMATED SENTRY TURRETS (Camouflaged right beside outer coastal trenches & trees!)
            { id: 'tur34_1', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #1 (CẦU CẢNG TÂY BẮC)', x: 1660, y: 840, hp: 310, visionRange: 325, fov: 1.15, patrol: [{ x: 1660, y: 840 }], lookAngle: -Math.PI * 0.75 },
            { id: 'tur34_2', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #2 (CHIẾN HÀO TÂY)', x: 1680, y: 1740, hp: 310, visionRange: 325, fov: 1.15, patrol: [{ x: 1680, y: 1740 }], lookAngle: Math.PI },
            { id: 'tur34_3', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #3 (CHIẾN HÀO TÂY NAM)', x: 1580, y: 2620, hp: 310, visionRange: 325, fov: 1.15, patrol: [{ x: 1580, y: 2620 }], lookAngle: Math.PI },
            { id: 'tur34_4', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #4 (CHIẾN HÀO NAM)', x: 2740, y: 3460, hp: 315, visionRange: 325, fov: 1.15, patrol: [{ x: 2740, y: 3460 }], lookAngle: Math.PI / 2 },
            { id: 'tur34_5', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #5 (CHIẾN HÀO ĐÔNG NAM)', x: 3920, y: 3040, hp: 315, visionRange: 325, fov: 1.15, patrol: [{ x: 3920, y: 3040 }], lookAngle: 0.75 },
            { id: 'tur34_6', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #6 (CHIẾN HÀO MŨI ĐÔNG)', x: 4260, y: 2380, hp: 320, visionRange: 330, fov: 1.15, patrol: [{ x: 4260, y: 2380 }], lookAngle: 0 },
            { id: 'tur34_7', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #7 (CHIẾN HÀO ĐÔNG BẮC)', x: 3340, y: 1380, hp: 320, visionRange: 330, fov: 1.15, patrol: [{ x: 3340, y: 1380 }], lookAngle: -0.95 },

            // 6 PERIMETER ARMED ROBOT DOGS patrolling the outer coastal trench ring!
            { id: 'dog34_1', role: 'robodog', name: 'CHÓ ROBOT TUẦN TRA BỜ TÂY #1', x: 1680, y: 1960, hp: 235, visionRange: 305, fov: 1.25, patrol: [{ x: 1720, y: 1520 }, { x: 1580, y: 2440 }], lookAngle: Math.PI },
            { id: 'dog34_2', role: 'robodog', name: 'CHÓ ROBOT TUẦN TRA BỜ TÂY NAM', x: 1560, y: 2980, hp: 235, visionRange: 305, fov: 1.25, patrol: [{ x: 1540, y: 2560 }, { x: 1980, y: 3360 }], lookAngle: Math.PI },
            { id: 'dog34_3', role: 'robodog', name: 'CHÓ ROBOT TUẦN TRA BỜ NAM', x: 3140, y: 3460, hp: 235, visionRange: 305, fov: 1.25, patrol: [{ x: 2340, y: 3440 }, { x: 3740, y: 3240 }], lookAngle: Math.PI / 2 },
            { id: 'dog34_4', role: 'robodog', name: 'CHÓ ROBOT TUẦN TRA BỜ ĐÔNG', x: 4220, y: 2460, hp: 240, visionRange: 305, fov: 1.25, patrol: [{ x: 4040, y: 1860 }, { x: 4040, y: 2960 }], lookAngle: 0 },
            { id: 'dog34_5', role: 'robodog', name: 'CHÓ ROBOT TUẦN TRA BỜ ĐÔNG BẮC', x: 3180, y: 1320, hp: 240, visionRange: 305, fov: 1.25, patrol: [{ x: 2440, y: 940 }, { x: 3920, y: 1720 }], lookAngle: -0.8 },
            { id: 'dog34_6', role: 'robodog', name: 'CHÓ ROBOT TUẦN TRA VÀNH ĐAI [H]', x: 2640, y: 1480, hp: 240, visionRange: 305, fov: 1.25, patrol: [{ x: 2220, y: 1420 }, { x: 3040, y: 1480 }], lookAngle: Math.PI / 2 },

            // 4 AIRCRAFT CARRIER AIR-DEFENSE CREW
            { id: 'cc34_1', role: 'officer', isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY #1', x: 4520, y: 270, hp: 185, visionRange: 285, fov: 1.25, patrol: [{ x: 4380, y: 220 }, { x: 4620, y: 340 }], lookAngle: Math.PI },
            { id: 'cc34_2', role: 'heavy', isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY #2', x: 4780, y: 320, hp: 285, visionRange: 275, fov: 1.2, patrol: [{ x: 4680, y: 260 }, { x: 4880, y: 370 }], lookAngle: Math.PI },
            { id: 'cc34_3', role: 'at', isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY #3', x: 5060, y: 250, hp: 195, visionRange: 315, fov: 1.25, patrol: [{ x: 4960, y: 210 }, { x: 5160, y: 330 }], lookAngle: Math.PI },
            { id: 'cc34_4', role: 'heavy', isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY #4', x: 5260, y: 340, hp: 285, visionRange: 275, fov: 1.2, patrol: [{ x: 5160, y: 290 }, { x: 5340, y: 390 }], lookAngle: Math.PI },

            // 8 WATCHTOWER & LIGHTHOUSE SNIPERS + HEAVY ELITE FORTRESS GARRISON
            { id: 'e34_s1', role: 'sniper', x: 1580, y: 620, hp: 145, visionRange: 500, fov: 1.05, patrol: [{ x: 1580, y: 620 }], lookAngle: Math.PI * 0.2 },
            { id: 'e34_s2', role: 'sniper', x: 2020, y: 1860, hp: 150, visionRange: 510, fov: 1.1, patrol: [{ x: 2020, y: 1860 }], lookAngle: Math.PI * 0.85 },
            { id: 'e34_s3', role: 'sniper', x: 2320, y: 920, hp: 145, visionRange: 500, fov: 1.05, patrol: [{ x: 2320, y: 920 }], lookAngle: -0.6 },
            { id: 'e34_s4', role: 'sniper', x: 3260, y: 1420, hp: 145, visionRange: 500, fov: 1.05, patrol: [{ x: 3260, y: 1420 }], lookAngle: -0.5 },
            { id: 'e34_s5', role: 'sniper', x: 4260, y: 2380, hp: 145, visionRange: 500, fov: 1.05, patrol: [{ x: 4260, y: 2380 }], lookAngle: 0.2 },
            { id: 'e34_s6', role: 'sniper', x: 3680, y: 3020, hp: 145, visionRange: 500, fov: 1.05, patrol: [{ x: 3680, y: 3020 }], lookAngle: 0.7 },
            { id: 'e34_s7', role: 'sniper', x: 2880, y: 3480, hp: 145, visionRange: 500, fov: 1.05, patrol: [{ x: 2880, y: 3480 }], lookAngle: Math.PI * 0.4 },
            { id: 'e34_s8', role: 'sniper', x: 1580, y: 3240, hp: 150, visionRange: 500, fov: 1.05, patrol: [{ x: 1580, y: 3240 }], lookAngle: Math.PI * 0.2 },

            { id: 'e34_g1', role: 'heavy', x: 1920, y: 760, hp: 285, visionRange: 280, fov: 1.2, patrol: [{ x: 1780, y: 720 }, { x: 2020, y: 820 }], lookAngle: Math.PI },
            { id: 'e34_g2', role: 'at', x: 1980, y: 1420, hp: 200, visionRange: 325, fov: 1.25, patrol: [{ x: 1900, y: 1320 }, { x: 2040, y: 1560 }], lookAngle: Math.PI },
            { id: 'e34_g3', role: 'officer', x: 2640, y: 1190, hp: 190, visionRange: 290, fov: 1.25, patrol: [{ x: 2480, y: 1120 }, { x: 2800, y: 1260 }], lookAngle: Math.PI / 2 },
            { id: 'e34_g4', role: 'heavy', x: 3760, y: 2200, hp: 290, visionRange: 280, fov: 1.2, patrol: [{ x: 3620, y: 2140 }, { x: 3920, y: 2260 }], lookAngle: Math.PI },
            { id: 'e34_g5', role: 'at', x: 3560, y: 2200, hp: 200, visionRange: 325, fov: 1.25, patrol: [{ x: 3460, y: 2100 }, { x: 3520, y: 2340 }], lookAngle: Math.PI },
            { id: 'e34_g6', role: 'officer', x: 3140, y: 2780, hp: 190, visionRange: 290, fov: 1.25, patrol: [{ x: 2980, y: 2560 }, { x: 3280, y: 2980 }], lookAngle: Math.PI },
            { id: 'e34_g7', role: 'heavy', x: 1840, y: 2780, hp: 295, visionRange: 285, fov: 1.2, patrol: [{ x: 1740, y: 2680 }, { x: 2220, y: 2760 }], lookAngle: -Math.PI / 2 },
            { id: 'e34_g8', role: 'at', x: 2180, y: 3060, hp: 205, visionRange: 325, fov: 1.25, patrol: [{ x: 1760, y: 3120 }, { x: 2240, y: 2960 }], lookAngle: 0 },
            { id: 'e34_g9', role: 'officer', x: 1980, y: 2720, hp: 195, visionRange: 290, fov: 1.25, patrol: [{ x: 1840, y: 2720 }, { x: 2140, y: 2720 }], lookAngle: -Math.PI / 2 },
            { id: 'zbd34_19', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #19', x: 3360, y: 1840, hp: 700, visionRange: 340, fov: 1.2, patrol: [{ x: 3060, y: 1780 }, { x: 3620, y: 1940 }], lookAngle: 0 },
            { id: 'zbd34_20', role: 'apc', name: 'XE BỌC THÉP ZBD-05 #20', x: 2620, y: 2280, hp: 700, visionRange: 340, fov: 1.2, patrol: [{ x: 2240, y: 2240 }, { x: 2880, y: 2360 }], lookAngle: Math.PI },
            { id: 'tur34_8', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #8 (VƯỜN CÂY ĐÔNG BẮC)', x: 3620, y: 1620, hp: 320, visionRange: 330, fov: 1.15, patrol: [{ x: 3620, y: 1620 }], lookAngle: -0.7 },
            { id: 'tur34_9', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #9 (SÂN VƯỜN TRUNG TÂM)', x: 2560, y: 1720, hp: 320, visionRange: 330, fov: 1.15, patrol: [{ x: 2560, y: 1720 }], lookAngle: Math.PI / 2 },
            { id: 'tur34_10', role: 'turret', name: 'Ụ SÚNG TỰ ĐỘNG #10 (VÀNH ĐAI ĐÔNG NAM)', x: 3980, y: 2720, hp: 320, visionRange: 330, fov: 1.15, patrol: [{ x: 3980, y: 2720 }], lookAngle: 0.4 },
            { id: 'dog34_7', role: 'robodog', name: 'CHÓ ROBOT TUẦN TRA VƯỜN CÂY TÂY', x: 2180, y: 1780, hp: 245, visionRange: 310, fov: 1.25, patrol: [{ x: 1840, y: 1760 }, { x: 2640, y: 1840 }], lookAngle: 0 },
            { id: 'dog34_8', role: 'robodog', name: 'CHÓ ROBOT TUẦN TRA KHU DOANH TRẠI ĐÔNG', x: 3640, y: 2580, hp: 245, visionRange: 310, fov: 1.25, patrol: [{ x: 3440, y: 2460 }, { x: 3980, y: 2740 }], lookAngle: Math.PI },
            // Additional Barracks & Garden Courtyard Elite Garrison (18 troops)
            { id: 'e34_b1', role: 'heavy', x: 3120, y: 1360, hp: 295, visionRange: 285, fov: 1.2, patrol: [{ x: 3000, y: 1320 }, { x: 3240, y: 1420 }], lookAngle: Math.PI },
            { id: 'e34_b2', role: 'officer', x: 3820, y: 1780, hp: 195, visionRange: 295, fov: 1.25, patrol: [{ x: 3720, y: 1740 }, { x: 3960, y: 1840 }], lookAngle: Math.PI },
            { id: 'e34_b3', role: 'at', x: 3760, y: 2620, hp: 205, visionRange: 330, fov: 1.25, patrol: [{ x: 3700, y: 2560 }, { x: 3960, y: 2680 }], lookAngle: Math.PI },
            { id: 'e34_b4', role: 'heavy', x: 2580, y: 2640, hp: 295, visionRange: 285, fov: 1.2, patrol: [{ x: 2460, y: 2580 }, { x: 2700, y: 2720 }], lookAngle: Math.PI },
            { id: 'e34_b5', role: 'rifle', x: 2360, y: 1720, hp: 150, visionRange: 280, fov: 1.2, patrol: [{ x: 2140, y: 1680 }, { x: 2740, y: 1760 }], lookAngle: Math.PI },
            { id: 'e34_b6', role: 'heavy', x: 2980, y: 1860, hp: 295, visionRange: 285, fov: 1.2, patrol: [{ x: 2760, y: 1840 }, { x: 3260, y: 1920 }], lookAngle: Math.PI },
            { id: 'e34_b7', role: 'at', x: 3440, y: 1920, hp: 205, visionRange: 330, fov: 1.25, patrol: [{ x: 3280, y: 1880 }, { x: 3640, y: 2000 }], lookAngle: Math.PI },
            { id: 'e34_b8', role: 'officer', x: 2560, y: 2240, hp: 195, visionRange: 295, fov: 1.25, patrol: [{ x: 2360, y: 2200 }, { x: 2780, y: 2280 }], lookAngle: Math.PI },
            { id: 'e34_b9', role: 'rifle', x: 1840, y: 1980, hp: 150, visionRange: 280, fov: 1.2, patrol: [{ x: 1720, y: 1760 }, { x: 1880, y: 2260 }], lookAngle: Math.PI },
            { id: 'e34_b10', role: 'heavy', x: 2180, y: 2880, hp: 295, visionRange: 285, fov: 1.2, patrol: [{ x: 1880, y: 2860 }, { x: 2280, y: 3140 }], lookAngle: 0 },
            { id: 'e34_b11', role: 'at', x: 3380, y: 2940, hp: 205, visionRange: 330, fov: 1.25, patrol: [{ x: 3380, y: 2620 }, { x: 3480, y: 3180 }], lookAngle: 0 },
            { id: 'e34_b12', role: 'rifle', x: 3960, y: 2420, hp: 150, visionRange: 280, fov: 1.2, patrol: [{ x: 3960, y: 2140 }, { x: 4080, y: 2740 }], lookAngle: 0 },
            { id: 'e34_b13', role: 'heavy', x: 2780, y: 3180, hp: 295, visionRange: 285, fov: 1.2, patrol: [{ x: 2540, y: 3220 }, { x: 3040, y: 3260 }], lookAngle: Math.PI / 2 },
            { id: 'e34_b14', role: 'officer', x: 2140, y: 1020, hp: 195, visionRange: 295, fov: 1.25, patrol: [{ x: 1960, y: 980 }, { x: 2340, y: 1080 }], lookAngle: -Math.PI / 2 },
            { id: 'e34_b15', role: 'heavy', x: 2960, y: 1180, hp: 295, visionRange: 285, fov: 1.2, patrol: [{ x: 2740, y: 1160 }, { x: 3180, y: 1220 }], lookAngle: -Math.PI / 2 },
            { id: 'e34_b16', role: 'at', x: 3560, y: 1520, hp: 205, visionRange: 330, fov: 1.25, patrol: [{ x: 3360, y: 1460 }, { x: 3780, y: 1580 }], lookAngle: -0.6 },
            { id: 'e34_b17', role: 'rifle', x: 1920, y: 3140, hp: 150, visionRange: 280, fov: 1.2, patrol: [{ x: 1720, y: 3140 }, { x: 2180, y: 3160 }], lookAngle: Math.PI / 2 },
            { id: 'e34_b18', role: 'heavy', x: 2340, y: 2360, hp: 295, visionRange: 285, fov: 1.2, patrol: [{ x: 2180, y: 2340 }, { x: 2520, y: 2400 }], lookAngle: Math.PI },
            { id: 'boss_34', role: 'boss', isBoss: true, name: 'ĐẠI TƯỚNG TƯ LỆNH PHÁO ĐÀI HẢI ĐĂNG A7', x: 1990, y: 2920, hp: 720, visionRange: 335, fov: 1.3, patrol: [{ x: 1840, y: 2920 }, { x: 2140, y: 2920 }], lookAngle: -Math.PI / 2 }
        ]
    },
    // =========================================================================
    // OP-35 CHIẾN DỊCH A8 — PHÒNG THỦ SIÊU PHÁO ĐÀI ĐẢO CÁT SAN HÔ (7200x4400 — RỘNG & KHÓ NHẤT GAME!)
    // =========================================================================
    {
        id: 35,
        code: 'OP-35',
        baseReward: 5600,
        fogOfWar: false,
        isDefense: true,
        isAmphibiousDefense: true,
        isMultiFrontAmphibious: true,
        defenseType: 'survive',
        waveInterval: 23,
        hasBreachAt: true,
        requireSquadExtract: false,
        alliedApcSpawn: { x: 3500, y: 1840 },
        defenseFocus: { x: 3500, y: 1840 },
        worldW: 7200, worldH: 4400,
        name: 'CHIẾN DỊCH A8: PHÒNG THỦ ĐẢO & SƠ TÁN YẾU NHÂN (2 MẶT TRẬN BẮC–NAM)',
        inspiration: '🏫 Khu Trường học & 🏢 Khối Văn phòng UBND Đảo • 🚁 Sơ tán & Bảo vệ 6 Yếu nhân (Quan chức, Giáo viên, Học sinh) về Sân đáp [H] • 🔫 12 Ụ súng 12.7mm cố định & 20 Bãi cọc chống đổ bộ!',
        terrain: 'atoll_a8', terrainLabel: 'Thị Trấn Pháo Đài Đảo A8 — Phòng Thủ & Sơ Tán Yếu Nhân (7200×4400)',
        weather: 'none', difficulty: '★★★★★★★★★ (PHÒNG THỦ & SƠ TÁN CỰC HẠN)', diffColor: 'text-rose-400',
        briefing: 'KỊCH BẢN HƯ CẤU — PHÒNG THỦ ĐẢO & SƠ TÁN DÂN SỰ (7200×4400): Ngoài hệ thống pháo đài, 12 ụ 12.7mm cố định và 20 bãi cọc chống đổ bộ, trên đảo còn có Khu Trường học và Khối Văn phòng UBND Đảo! Hạm đội địch đổ bộ KÉP cả 2 mặt Bắc–Nam: vừa phải giữ vững trận địa chờ Quân Tiếp Viện, vừa phải cử tổ công tác tiếp cận, BẢO VỆ và SƠ TÁN an toàn 6 YẾU NHÂN (2 Quan chức UBND, 2 Giáo viên, 2 nhóm Học sinh) về Sân đáp trực thăng [H] cực Đông trước khi địch áp sát bắt giữ!',
        extraction: { x: 6360, y: 2220, r: 185, label: 'SÂN ĐÁP SƠ TÁN [H] CỰC ĐÔNG', type: 'heli' },
        islandPoly: [
            { x: 320, y: 2460 }, { x: 760, y: 2240 }, { x: 980, y: 1840 }, { x: 1380, y: 1380 }, { x: 2120, y: 1060 }, { x: 3040, y: 880 }, { x: 4180, y: 900 }, { x: 5360, y: 1140 }, { x: 6280, y: 1520 }, { x: 6840, y: 1980 }, { x: 6880, y: 2380 }, { x: 6540, y: 2820 }, { x: 5720, y: 3140 }, { x: 4680, y: 2980 }, { x: 3760, y: 2720 }, { x: 2760, y: 2560 }, { x: 1760, y: 2460 }, { x: 1140, y: 2580 }, { x: 560, y: 2720 }
        ],
        pierPolys: [
            [{ x: 3740, y: 2660 }, { x: 3860, y: 2660 }, { x: 3860, y: 3260 }, { x: 3740, y: 3260 }],
            [{ x: 3680, y: 3200 }, { x: 3920, y: 3200 }, { x: 3920, y: 3280 }, { x: 3680, y: 3280 }]
        ],
        // 12 Fixed 12.7mm Heavy Machine Gun Emplacements (Ụ súng 12.7mm cố định — bất kỳ thành viên nào chạy tới đều dùng được!)
        mgNests: [
            // 5 North Coast 12.7mm Emplacements
            { id: 'mg35_n1', x: 1880, y: 1300, angle: -Math.PI / 2, label: 'Ụ 12.7mm BẮC #1' },
            { id: 'mg35_n2', x: 2745, y: 1005, angle: -Math.PI / 2, label: 'Ụ 12.7mm BẮC #2' },
            { id: 'mg35_n3', x: 3480, y: 985,  angle: -Math.PI / 2, label: 'Ụ 12.7mm BẮC #3' },
            { id: 'mg35_n4', x: 4340, y: 1060, angle: -Math.PI / 2, label: 'Ụ 12.7mm BẮC #4' },
            { id: 'mg35_n5', x: 5360, y: 1310, angle: -Math.PI / 2, label: 'Ụ 12.7mm BẮC #5' },
            // 5 South Coast & Pier 12.7mm Emplacements
            { id: 'mg35_s1', x: 1920, y: 2320, angle: Math.PI / 2, label: 'Ụ 12.7mm NAM #1' },
            { id: 'mg35_s2', x: 2880, y: 2420, angle: Math.PI / 2, label: 'Ụ 12.7mm NAM #2' },
            { id: 'mg35_s3', x: 3800, y: 2740, angle: Math.PI / 2, label: 'Ụ 12.7mm CẦU TÀU NAM' },
            { id: 'mg35_s4', x: 4720, y: 2760, angle: Math.PI / 2, label: 'Ụ 12.7mm NAM #4' },
            { id: 'mg35_s5', x: 5680, y: 2900, angle: Math.PI / 2, label: 'Ụ 12.7mm NAM #5' },
            // 2 West Radome & East Helipad Flank 12.7mm Emplacements
            { id: 'mg35_w1', x: 1280, y: 1980, angle: Math.PI, label: 'Ụ 12.7mm RADAR TÂY' },
            { id: 'mg35_e1', x: 6040, y: 2180, angle: 0,       label: 'Ụ 12.7mm SÂN ĐÁP ĐÔNG' },
            { id: 'mg35_e2', x: 6180, y: 1640, angle: -Math.PI / 3, label: 'Ụ 12.7mm BOONG-KE ĐÔNG BẮC' },
            { id: 'mg35_e3', x: 6460, y: 2640, angle: Math.PI / 3,  label: 'Ụ 12.7mm BOONG-KE ĐÔNG NAM' },
            { id: 'mg35_e4', x: 6680, y: 2040, angle: 0,            label: 'Ụ 12.7mm MŨI CỰC ĐÔNG' }
        ],
        // 20 Coastal Anti-Landing Stake Fields (Bãi cọc chống đổ bộ + chông sắt + răng rồng bê tông!)
        antiLandingStakes: [
            { x: 1520, y: 1260, r: 125, angle: -0.45, side: 'N' },
            { x: 1960, y: 1060, r: 135, angle: -0.32, side: 'N' },
            { x: 2460, y: 930, r: 140, angle: -0.2, side: 'N' },
            { x: 2980, y: 840, r: 145, angle: -0.06, side: 'N' },
            { x: 3520, y: 835, r: 145, angle: 0.02, side: 'N' },
            { x: 4080, y: 855, r: 145, angle: 0.08, side: 'N' },
            { x: 4640, y: 950, r: 145, angle: 0.18, side: 'N' },
            { x: 5180, y: 1065, r: 140, angle: 0.22, side: 'N' },
            { x: 5720, y: 1245, r: 135, angle: 0.34, side: 'N' },
            { x: 6220, y: 1460, r: 125, angle: 0.42, side: 'N' },
            { x: 1480, y: 2540, r: 125, angle: -0.18, side: 'S' },
            { x: 2020, y: 2520, r: 135, angle: 0.08, side: 'S' },
            { x: 2540, y: 2580, r: 140, angle: 0.12, side: 'S' },
            { x: 3060, y: 2660, r: 145, angle: 0.15, side: 'S' },
            { x: 3520, y: 2740, r: 130, angle: 0.16, side: 'S' },
            { x: 4140, y: 2880, r: 145, angle: 0.24, side: 'S' },
            { x: 4680, y: 3020, r: 145, angle: 0.2, side: 'S' },
            { x: 5220, y: 3120, r: 145, angle: 0.14, side: 'S' },
            { x: 5760, y: 3160, r: 140, angle: -0.16, side: 'S' },
            { x: 6240, y: 2980, r: 130, angle: -0.38, side: 'S' }
        ],
        // 10 Multi-layered Zigzag Trenches & North-South Communication Trenches!
        trenches: [
            // 1. Outer North Coastal Zigzag Trench (full beach length)
            [{ x: 1460, y: 1460 }, { x: 1840, y: 1260 }, { x: 2280, y: 1120 }, { x: 2680, y: 1020 }, { x: 3180, y: 970 }, { x: 3680, y: 970 }, { x: 4220, y: 1020 }, { x: 4780, y: 1140 }, { x: 5380, y: 1290 }, { x: 5940, y: 1520 }, { x: 6320, y: 1740 }],
            // 2. Inner North Secondary Defense Trench
            [{ x: 2040, y: 1620 }, { x: 2560, y: 1580 }, { x: 3060, y: 1520 }, { x: 3940, y: 1520 }, { x: 4580, y: 1680 }, { x: 5260, y: 1800 }],
            // 3. Outer South Coastal Zigzag Trench (full beach length)
            [{ x: 1440, y: 2380 }, { x: 1880, y: 2360 }, { x: 2380, y: 2420 }, { x: 2880, y: 2460 }, { x: 3380, y: 2540 }, { x: 3980, y: 2640 }, { x: 4540, y: 2760 }, { x: 5120, y: 2920 }, { x: 5680, y: 2980 }, { x: 6180, y: 2780 }],
            // 4. Inner South Secondary Defense Trench
            [{ x: 2120, y: 2140 }, { x: 2760, y: 2160 }, { x: 3360, y: 2140 }, { x: 4080, y: 2220 }, { x: 4740, y: 2460 }, { x: 5440, y: 2580 }],
            // 5-8. North-South Communication Trenches (Hào giao thông cơ động giữa 2 mặt trận!)
            [{ x: 1980, y: 1220 }, { x: 2020, y: 1580 }, { x: 1960, y: 1960 }, { x: 1980, y: 2360 }],
            [{ x: 3080, y: 980 }, { x: 3060, y: 1460 }, { x: 3080, y: 2040 }, { x: 3120, y: 2480 }],
            [{ x: 4040, y: 1000 }, { x: 4020, y: 1560 }, { x: 4060, y: 2160 }, { x: 4100, y: 2640 }],
            [{ x: 5340, y: 1280 }, { x: 5340, y: 1780 }, { x: 5380, y: 2360 }, { x: 5380, y: 2920 }],
            // 9-10. West Radome & East Helipad Flank Trenches
            [{ x: 1120, y: 1740 }, { x: 1140, y: 2280 }],
            [{ x: 5980, y: 1780 }, { x: 6040, y: 2180 }, { x: 5960, y: 2620 }],
            // 11-12. Eastern Bunker Belt Ring Trenches (Hào gấp khúc nối cụm 7 Boong-ke bọc quanh Sân đáp [H]!)
            [{ x: 5580, y: 1620 }, { x: 5980, y: 1760 }, { x: 6440, y: 1940 }, { x: 6680, y: 2120 }],
            [{ x: 6680, y: 2320 }, { x: 6320, y: 2540 }, { x: 5980, y: 2680 }, { x: 5620, y: 2680 }]
        ],
        samSites: [],
        waveSpawns: [
            { x: 2480, y: 200, dir: 'BIỂN BẮC — MŨI TÂY' },
            { x: 4680, y: 200, dir: 'BIỂN BẮC — MŨI ĐÔNG' },
            { x: 2560, y: 4180, dir: 'BIỂN NAM — MŨI TÂY' },
            { x: 4860, y: 4180, dir: 'BIỂN NAM — MŨI ĐÔNG' }
        ],
        squadSpawns: [
            { x: 3480, y: 1840 }, { x: 3120, y: 1620 }, { x: 3880, y: 1620 }, { x: 3480, y: 1520 }, { x: 3480, y: 2120 }, { x: 2840, y: 1560 }, { x: 4020, y: 1840 }, { x: 2740, y: 1180 }, { x: 3920, y: 1180 }, { x: 5040, y: 1380 }, { x: 2560, y: 2140 }, { x: 4540, y: 2460 }, { x: 5620, y: 2640 }, { x: 2060, y: 1620 }, { x: 4740, y: 1660 }, { x: 5360, y: 1980 }, { x: 3140, y: 2320 }, { x: 4080, y: 2420 }, { x: 1760, y: 1880 }, { x: 5980, y: 2060 }
        ],
        floors: [
            { x: 3220, y: 1680, w: 560, h: 320, color: '#7c2d12', label: '🏛️ BỘ CHỈ HUY MÁI NGÓI ĐỎ TRUNG TÂM A8 (HQ)' },
            { x: 3260, y: 1220, w: 420, h: 200, color: '#9a3412', label: 'NHÀ TÁC CHIẾN & THÔNG TIN BỜ BẮC' },
            { x: 2660, y: 1340, w: 340, h: 175, color: '#334155', label: 'TRẠM QUÂN Y & HẬU CẦN DÃ CHIẾN' },
            { x: 2480, y: 1700, w: 460, h: 165, color: '#b45309', label: '🏫 TRƯỜNG TIỂU HỌC & THCS ĐẢO A8 (DÃY PHÒNG HỌC)' },
            { x: 2480, y: 1935, w: 220, h: 155, color: '#d97706', label: '📚 NHÀ HIỆU BỘ & THƯ VIỆN' },
            { x: 3560, y: 2240, w: 360, h: 200, color: '#3f3f46', label: 'TRẠM GÁC CẦU TÀU & KHO CẢNG NAM' },
            { x: 1580, y: 1560, w: 380, h: 220, color: '#2f3a30', label: 'DOANH TRẠI PHÒNG KHÔNG & RADAR TÂY' },
            { x: 2140, y: 1320, w: 360, h: 200, color: '#313830', label: 'DOANH TRẠI ĐẠI ĐỘI 1 (TÂY BẮC)' },
            { x: 2020, y: 1880, w: 360, h: 200, color: '#3a342a', label: 'KHO ĐẠN & HẦM CƠ GIỚI TÂY NAM' },
            { x: 4160, y: 1360, w: 420, h: 220, color: '#2f3a32', label: 'DOANH TRẠI CHỦ LỰC ĐÔNG BẮC' },
            { x: 4160, y: 1740, w: 460, h: 230, color: '#1e40af', label: '🏢 KHỐI VĂN PHÒNG & UBND HÀNH CHÍNH ĐẢO A8' },
            { x: 4160, y: 2035, w: 340, h: 165, color: '#0369a1', label: '🏛️ TRUNG TÂM DỊCH VỤ CÔNG & NHÀ VĂN HÓA' },
            { x: 4860, y: 1540, w: 380, h: 220, color: '#363a2e', label: 'TRẬN ĐỊA CỐI & TÊN LỬA BỜ ĐÔNG' },
            { x: 4880, y: 2180, w: 420, h: 220, color: '#2f3630', label: 'DOANH TRẠI PHÒNG THỦ ĐÔNG NAM' },
            { x: 5480, y: 1860, w: 340, h: 200, color: '#334155', label: 'TRẠM ĐIỆN MẶT TRỜI & ĐIỀU HÀNH [H]' },
            { x: 5540, y: 2360, w: 340, h: 190, color: '#313630', label: 'DOANH TRẠI BẢO VỆ SÂN ĐÁP ĐÔNG' },
            { x: 2660, y: 1040, w: 170, h: 105, color: '#4b5563', label: 'LÔ CỐT BẮC #1' },
            { x: 3840, y: 1040, w: 170, h: 105, color: '#4b5563', label: 'LÔ CỐT BẮC #2' },
            { x: 4960, y: 1220, w: 170, h: 105, color: '#4b5563', label: 'LÔ CỐT BẮC #3' },
            { x: 2480, y: 2240, w: 170, h: 105, color: '#4b5563', label: 'LÔ CỐT NAM #1' },
            { x: 4460, y: 2560, w: 170, h: 105, color: '#4b5563', label: 'LÔ CỐT NAM #2' },
            { x: 5540, y: 2740, w: 170, h: 105, color: '#4b5563', label: 'LÔ CỐT NAM #3' },
            { x: 5560, y: 1440, w: 210, h: 130, color: '#475569', label: '🏰 BOONG-KE BỜ ĐÔNG BẮC #1' },
            { x: 5900, y: 1580, w: 220, h: 140, color: '#475569', label: '🏰 BOONG-KE CHỈ HUY ĐÔNG BẮC #2' },
            { x: 5920, y: 1930, w: 195, h: 135, color: '#475569', label: '🏰 BOONG-KE CỬA NGÕ SÂN ĐÁP [H]' },
            { x: 5940, y: 2480, w: 210, h: 140, color: '#475569', label: '🏰 BOONG-KE HẦM ĐẠN ĐÔNG NAM #4' },
            { x: 6220, y: 2580, w: 200, h: 125, color: '#475569', label: '🏰 BOONG-KE BỜ BIỂN ĐÔNG NAM #5' },
            { x: 6360, y: 1780, w: 190, h: 120, color: '#475569', label: '🏰 BOONG-KE BẢO VỆ MŨI ĐÔNG BẮC #6' },
            { x: 6595, y: 2145, w: 175, h: 145, color: '#475569', label: '🏰 BOONG-KE TIỀN TIÊU MŨI CỰC ĐÔNG #7' }
        ],
        mountains: [],
        vantagePoints: [
            { x: 840, y: 2280, r: 46, label: '🗼 ĐÀI QUAN SÁT MŨI CÁT TÂY' },
            { x: 1340, y: 1780, r: 52, label: '📡 VÒM RADAR TRẮNG PHÒNG KHÔNG TÂY' },
            { x: 2745, y: 1090, r: 44, label: '🏰 THÁP CANH LÔ CỐT BẮC #1' },
            { x: 3500, y: 1840, r: 52, label: '🗼 ĐÀI CHỈ HUY MÁI NGÓI ĐỎ TRUNG TÂM' },
            { x: 5045, y: 1270, r: 44, label: '🏰 THÁP CANH LÔ CỐT BẮC #3' },
            { x: 3740, y: 2340, r: 46, label: '🗼 THÁP CANH CẦU TÀU NAM' },
            { x: 5625, y: 2790, r: 44, label: '🏰 THÁP CANH LÔ CỐT ĐÔNG NAM' },
            { x: 6360, y: 2220, r: 56, label: '🚁 SÂN ĐÁP BÁT GIÁC [H] CỰC ĐÔNG' }
        ],
        walls: [
            ...boxWalls('hq35', 3220, 1680, 560, 320, [{ side: 'top', start: 200, end: 360 }, { side: 'bottom', start: 200, end: 360 }, { side: 'left', start: 100, end: 220 }, { side: 'right', start: 100, end: 220 }]),
            ...boxWalls('nops35', 3260, 1220, 420, 200, [{ side: 'top', start: 150, end: 270 }, { side: 'bottom', start: 150, end: 270 }, { side: 'right', start: 60, end: 140 }]),
            ...boxWalls('med35', 2660, 1340, 340, 175, [{ side: 'top', start: 110, end: 230 }, { side: 'right', start: 45, end: 130 }]),
            ...boxWalls('school_a', 2480, 1700, 460, 165, [{ side: 'top', start: 170, end: 290 }, { side: 'bottom', start: 170, end: 290 }, { side: 'right', start: 45, end: 120 }]),
            ...boxWalls('school_b', 2480, 1935, 220, 155, [{ side: 'top', start: 60, end: 160 }, { side: 'right', start: 40, end: 115 }]),
            ...boxWalls('pierhq35', 3560, 2240, 360, 200, [{ side: 'top', start: 120, end: 240 }, { side: 'bottom', start: 120, end: 240 }, { side: 'left', start: 55, end: 145 }]),
            ...boxWalls('wrad35', 1580, 1560, 380, 220, [{ side: 'top', start: 130, end: 250 }, { side: 'right', start: 60, end: 160 }]),
            ...boxWalls('wbar35', 2140, 1320, 360, 200, [{ side: 'top', start: 120, end: 240 }, { side: 'bottom', start: 120, end: 240 }]),
            ...boxWalls('wammo35', 2020, 1880, 360, 200, [{ side: 'top', start: 120, end: 240 }, { side: 'right', start: 55, end: 145 }]),
            ...boxWalls('ebar1', 4160, 1360, 420, 220, [{ side: 'top', start: 150, end: 270 }, { side: 'bottom', start: 150, end: 270 }]),
            ...boxWalls('office_hq', 4160, 1740, 460, 230, [{ side: 'top', start: 170, end: 290 }, { side: 'bottom', start: 170, end: 290 }, { side: 'left', start: 65, end: 165 }, { side: 'right', start: 65, end: 165 }]),
            ...boxWalls('office_anx', 4160, 2035, 340, 165, [{ side: 'top', start: 110, end: 230 }, { side: 'right', start: 45, end: 120 }]),
            ...boxWalls('eart35', 4860, 1540, 380, 220, [{ side: 'top', start: 130, end: 250 }, { side: 'bottom', start: 130, end: 250 }]),
            ...boxWalls('eseb35', 4880, 2180, 420, 220, [{ side: 'top', start: 150, end: 270 }, { side: 'bottom', start: 150, end: 270 }]),
            ...boxWalls('epwr35', 5480, 1860, 340, 200, [{ side: 'left', start: 55, end: 145 }, { side: 'right', start: 55, end: 145 }]),
            ...boxWalls('ehel35', 5540, 2360, 340, 190, [{ side: 'top', start: 110, end: 230 }, { side: 'bottom', start: 110, end: 230 }]),
            ...boxWalls('pbn1', 2660, 1040, 170, 105, [{ side: 'top', start: 50, end: 120 }, { side: 'bottom', start: 50, end: 120 }]),
            ...boxWalls('pbn2', 3840, 1040, 170, 105, [{ side: 'top', start: 50, end: 120 }, { side: 'bottom', start: 50, end: 120 }]),
            ...boxWalls('pbn3', 4960, 1220, 170, 105, [{ side: 'top', start: 50, end: 120 }, { side: 'bottom', start: 50, end: 120 }]),
            ...boxWalls('pbs1', 2480, 2240, 170, 105, [{ side: 'top', start: 50, end: 120 }, { side: 'bottom', start: 50, end: 120 }]),
            ...boxWalls('pbs2', 4460, 2560, 170, 105, [{ side: 'top', start: 50, end: 120 }, { side: 'bottom', start: 50, end: 120 }]),
            ...boxWalls('pbs3', 5540, 2740, 170, 105, [{ side: 'top', start: 50, end: 120 }, { side: 'bottom', start: 50, end: 120 }]),
            ...boxWalls('bk_e1', 5560, 1440, 210, 130, [{ side: 'top', start: 65, end: 145 }, { side: 'bottom', start: 65, end: 145 }, { side: 'right', start: 35, end: 95 }]),
            ...boxWalls('bk_e2', 5900, 1580, 220, 140, [{ side: 'top', start: 70, end: 150 }, { side: 'bottom', start: 70, end: 150 }, { side: 'left', start: 40, end: 100 }]),
            ...boxWalls('bk_e3', 5920, 1930, 195, 135, [{ side: 'left', start: 35, end: 100 }, { side: 'right', start: 35, end: 100 }, { side: 'bottom', start: 60, end: 135 }]),
            ...boxWalls('bk_e4', 5940, 2480, 210, 140, [{ side: 'top', start: 65, end: 145 }, { side: 'bottom', start: 65, end: 145 }, { side: 'right', start: 40, end: 100 }]),
            ...boxWalls('bk_e5', 6220, 2580, 200, 125, [{ side: 'top', start: 60, end: 140 }, { side: 'bottom', start: 60, end: 140 }, { side: 'left', start: 32, end: 92 }]),
            ...boxWalls('bk_e6', 6360, 1780, 190, 120, [{ side: 'top', start: 55, end: 135 }, { side: 'bottom', start: 55, end: 135 }]),
            ...boxWalls('bk_e7', 6595, 2145, 175, 145, [{ side: 'left', start: 40, end: 105 }, { side: 'top', start: 50, end: 125 }, { side: 'bottom', start: 50, end: 125 }]),
            { id: 'sb35_n1', x1: 1840, y1: 1260, x2: 2120, y2: 1180, type: 'sandbag' },
            { id: 'sb35_n2', x1: 2360, y1: 1080, x2: 2600, y2: 1040, type: 'sandbag' },
            { id: 'sb35_n3', x1: 2920, y1: 990, x2: 3220, y2: 980, type: 'sandbag' },
            { id: 'sb35_n4', x1: 3480, y1: 980, x2: 3780, y2: 990, type: 'sandbag' },
            { id: 'sb35_n5', x1: 4120, y1: 1020, x2: 4440, y2: 1060, type: 'sandbag' },
            { id: 'sb35_n6', x1: 4640, y1: 1120, x2: 4900, y2: 1170, type: 'sandbag' },
            { id: 'sb35_n7', x1: 5240, y1: 1260, x2: 5560, y2: 1340, type: 'sandbag' },
            { id: 'sb35_n8', x1: 5760, y1: 1460, x2: 6040, y2: 1580, type: 'sandbag' },
            { id: 'sb35_s1', x1: 1820, y1: 2340, x2: 2120, y2: 2360, type: 'sandbag' },
            { id: 'sb35_s2', x1: 2740, y1: 2400, x2: 3060, y2: 2440, type: 'sandbag' },
            { id: 'sb35_s3', x1: 3320, y1: 2500, x2: 3620, y2: 2540, type: 'sandbag' },
            { id: 'sb35_s4', x1: 3960, y1: 2600, x2: 4280, y2: 2660, type: 'sandbag' },
            { id: 'sb35_s5', x1: 4740, y1: 2780, x2: 5060, y2: 2840, type: 'sandbag' },
            { id: 'sb35_s6', x1: 5240, y1: 2880, x2: 5500, y2: 2900, type: 'sandbag' },
            { id: 'sb35_s7', x1: 5820, y1: 2900, x2: 6100, y2: 2800, type: 'sandbag' },
            { id: 'sb35_i1', x1: 3020, y1: 1740, x2: 3020, y2: 1940, type: 'sandbag' },
            { id: 'sb35_i2', x1: 3960, y1: 1740, x2: 3960, y2: 1940, type: 'sandbag' },
            { id: 'sb35_i3', x1: 3700, y1: 2680, x2: 3900, y2: 2680, type: 'sandbag' }
        ],
        coverZones: [
            { x: 1480, y: 1840, r: 58, style: 'bush' }, { x: 1860, y: 1960, r: 60, style: 'bush' }, { x: 2280, y: 1620, r: 60, style: 'bush' }, { x: 2620, y: 1540, r: 62, style: 'bush' }, { x: 3080, y: 2060, r: 60, style: 'bush' }, { x: 3440, y: 1540, r: 56, style: 'bush' }, { x: 3940, y: 1660, r: 62, style: 'bush' }, { x: 4040, y: 2180, r: 60, style: 'bush' }, { x: 4760, y: 2320, r: 60, style: 'bush' }, { x: 5280, y: 1640, r: 60, style: 'bush' }, { x: 5360, y: 2320, r: 60, style: 'bush' }, { x: 5860, y: 1760, r: 58, style: 'bush' }, { x: 5920, y: 2380, r: 58, style: 'bush' }, { x: 2420, y: 2080, r: 58, style: 'bush' }, { x: 3620, y: 1080, r: 56, style: 'bush' }, { x: 4460, y: 1180, r: 56, style: 'bush' }
        ],
        trees: [
            { x: 1180, y: 1980, r: 42 }, { x: 1260, y: 2140, r: 44 }, { x: 1440, y: 1960, r: 44 }, { x: 1480, y: 2180, r: 46 }, { x: 1680, y: 2120, r: 44 }, { x: 1860, y: 2240, r: 42 }, { x: 1760, y: 1400, r: 42 }, { x: 1960, y: 1460, r: 44 }, { x: 2040, y: 1680, r: 46 }, { x: 1920, y: 2060, r: 42 }, { x: 2220, y: 2220, r: 44 }, { x: 2420, y: 1680, r: 44 }, { x: 2560, y: 1440, r: 46 }, { x: 2640, y: 1280, r: 44 }, { x: 2940, y: 1240, r: 42 }, { x: 2780, y: 2120, r: 44 }, { x: 2980, y: 2280, r: 46 }, { x: 3120, y: 2140, r: 44 }, { x: 3120, y: 1520, r: 42 }, { x: 2480, y: 1840, r: 44 }, { x: 2320, y: 1640, r: 42 }, { x: 2180, y: 1180, r: 40 }, { x: 2460, y: 1160, r: 42 }, { x: 3060, y: 1780, r: 44 }, { x: 3080, y: 1980, r: 42 }, { x: 3360, y: 2160, r: 46 }, { x: 3440, y: 2420, r: 42 }, { x: 3860, y: 1520, r: 44 }, { x: 3920, y: 1780, r: 46 }, { x: 3960, y: 2060, r: 44 }, { x: 4040, y: 2280, r: 46 }, { x: 4020, y: 1240, r: 44 }, { x: 3760, y: 1340, r: 42 }, { x: 3160, y: 1080, r: 42 }, { x: 3560, y: 1060, r: 42 }, { x: 4260, y: 1720, r: 44 }, { x: 4520, y: 1720, r: 46 }, { x: 4680, y: 1420, r: 44 }, { x: 4720, y: 1840, r: 46 }, { x: 4720, y: 2060, r: 44 }, { x: 4740, y: 2440, r: 44 }, { x: 4240, y: 2320, r: 46 }, { x: 4120, y: 2520, r: 44 }, { x: 4480, y: 1200, r: 44 }, { x: 4720, y: 1260, r: 42 }, { x: 4840, y: 2660, r: 44 }, { x: 5080, y: 2620, r: 46 }, { x: 5320, y: 1480, r: 44 }, { x: 5360, y: 1720, r: 46 }, { x: 5380, y: 2160, r: 44 }, { x: 5360, y: 2480, r: 46 }, { x: 5240, y: 2780, r: 44 }, { x: 5820, y: 1620, r: 46 }, { x: 5940, y: 1880, r: 44 }, { x: 5960, y: 2180, r: 46 }, { x: 5880, y: 2760, r: 42 }, { x: 6120, y: 1760, r: 42 }, { x: 6140, y: 2680, r: 44 }, { x: 6560, y: 2540, r: 40 }, { x: 5740, y: 2160, r: 42 }, { x: 5180, y: 1940, r: 44 }, { x: 4580, y: 2260, r: 44 }, { x: 3680, y: 1540, r: 40 }, { x: 1060, y: 2020, r: 42 }, { x: 1180, y: 1780, r: 40 }, { x: 1380, y: 1540, r: 42 }, { x: 1640, y: 1380, r: 42 }, { x: 1940, y: 1240, r: 40 }, { x: 2380, y: 1160, r: 42 }, { x: 2880, y: 1080, r: 40 }, { x: 3360, y: 1080, r: 42 }, { x: 3680, y: 1080, r: 40 }, { x: 4140, y: 1140, r: 42 }, { x: 4620, y: 1240, r: 44 }, { x: 5180, y: 1380, r: 42 }, { x: 1440, y: 2280, r: 42 }, { x: 1740, y: 2280, r: 40 }, { x: 2140, y: 2280, r: 44 }, { x: 2740, y: 2320, r: 42 }, { x: 3240, y: 2380, r: 44 }, { x: 3640, y: 2520, r: 40 }, { x: 4340, y: 2480, r: 42 }, { x: 4880, y: 2680, r: 44 }, { x: 5420, y: 2820, r: 42 }, { x: 5960, y: 2660, r: 44 }, { x: 6280, y: 2580, r: 40 }, { x: 6580, y: 2120, r: 40 }, { x: 3060, y: 1380, r: 40 }, { x: 3980, y: 1440, r: 42 }, { x: 4720, y: 1660, r: 42 }, { x: 5280, y: 2120, r: 42 }
        ],
        tunnels: [
            { id: 'tun_35_n', ax: 3500, ay: 1720, bx: 3500, by: 1120, label: 'HẦM NGẦM HQ ↔ BỜ BẮC' },
            { id: 'tun_35_s', ax: 3500, ay: 1960, bx: 3740, by: 2480, label: 'HẦM NGẦM HQ ↔ CẦU TÀU NAM' },
            { id: 'tun_35_e', ax: 3740, ay: 1840, bx: 4920, by: 1840, label: 'HẦM NGẦM HQ ↔ KHU ĐÔNG' },
            { id: 'tun_35_ebk', ax: 6010, ay: 1650, bx: 6045, by: 2550, label: 'HẦM NGẦM CỤM BOONG-KE ĐÔNG' }
        ],
        barrels: [
            { id: 'brl35_1', x: 2480, y: 1040 }, { id: 'brl35_2', x: 3520, y: 1020 },
            { id: 'brl35_3', x: 4680, y: 1160 }, { id: 'brl35_4', x: 2940, y: 2420 },
            { id: 'brl35_5', x: 4160, y: 2660 }, { id: 'brl35_6', x: 5180, y: 2880 }
        ],
        cameras: [], lasers: [], breakers: [],
        // 6 Evacuable VIPs & Civilians: Quan chức (Officials), Giáo viên (Teachers) & Học sinh (Students)!
        hostages: [
            { id: 'vip35_off1', vipType: 'official', x: 4390, y: 1855, label: '👨‍💼 CHỦ TỊCH UBND ĐẢO (QUAN CHỨC)' },
            { id: 'vip35_off2', vipType: 'official', x: 4330, y: 2115, label: '👩‍💼 PHÓ CHỦ TỊCH ĐẢO (QUAN CHỨC)' },
            { id: 'vip35_tch1', vipType: 'teacher',  x: 2630, y: 1785, label: '👩‍🏫 CÔ GIÁO CHỦ NHIỆM (GIÁO VIÊN)' },
            { id: 'vip35_tch2', vipType: 'teacher',  x: 2590, y: 2015, label: '👨‍🏫 THẦY HIỆU TRƯỞNG (GIÁO VIÊN)' },
            { id: 'vip35_stu1', vipType: 'student',  x: 2810, y: 1785, label: '🎒 NHÓM HỌC SINH TIỂU HỌC' },
            { id: 'vip35_stu2', vipType: 'student',  x: 2820, y: 2015, label: '🎒 NHÓM HỌC SINH THCS (SÂN TRƯỜNG)' }
        ],
        c4Targets: [], intels: [],
        // MASSIVE TWO-FRONT INITIAL VANGUARD: 2 Heavy Landing Ships (12 ZBDs!) + 4 Amphibious ZBDs + 6 Speedboats!
        enemies: [
            // NORTH FRONT ASSAULT
            { id: 'lst35_n1', role: 'landing_ship', name: 'TÀU ĐỔ BỘ BẮC #1 (CHỞ 6 XE ZBD!)', x: 3120, y: 200, hp: 1650, cargoZbd: 6, beachTarget: { x: 3160, y: 920 }, visionRange: 390, fov: 1.3, patrol: [{ x: 3160, y: 920 }], lookAngle: Math.PI / 2 },
            { id: 'azbd35_n1', role: 'amphib_zbd', name: 'ZBD-05 LỘI NƯỚC BẮC #1', x: 2240, y: 310, hp: 540, visionRange: 320, fov: 1.2, patrol: [{ x: 2340, y: 1040 }, { x: 3500, y: 1840 }], lookAngle: Math.PI / 2 },
            { id: 'azbd35_n2', role: 'amphib_zbd', name: 'ZBD-05 LỘI NƯỚC BẮC #2', x: 4560, y: 290, hp: 540, visionRange: 320, fov: 1.2, patrol: [{ x: 4540, y: 1080 }, { x: 3500, y: 1840 }], lookAngle: Math.PI / 2 },
            { id: 'sb35_n1', role: 'speed_boat', name: 'XUỒNG CAO TỐC BẮC #1', x: 1680, y: 300, hp: 250, cargoTroops: 3, beachTarget: { x: 1760, y: 1220 }, visionRange: 330, fov: 1.2, patrol: [{ x: 1760, y: 1220 }], lookAngle: Math.PI / 2 },
            { id: 'sb35_n2', role: 'speed_boat', name: 'XUỒNG CAO TỐC BẮC #2', x: 3840, y: 240, hp: 250, cargoTroops: 3, beachTarget: { x: 3860, y: 940 }, visionRange: 330, fov: 1.2, patrol: [{ x: 3860, y: 940 }], lookAngle: Math.PI / 2 },
            { id: 'sb35_n3', role: 'speed_boat', name: 'XUỒNG CAO TỐC BẮC #3', x: 5520, y: 380, hp: 250, cargoTroops: 3, beachTarget: { x: 5480, y: 1240 }, visionRange: 330, fov: 1.2, patrol: [{ x: 5480, y: 1240 }], lookAngle: Math.PI / 2 },
            // SOUTH FRONT ASSAULT
            { id: 'lst35_s1', role: 'landing_ship', name: 'TÀU ĐỔ BỘ NAM #1 (CHỞ 6 XE ZBD!)', x: 4520, y: 4160, hp: 1650, cargoZbd: 6, beachTarget: { x: 4480, y: 2900 }, visionRange: 390, fov: 1.3, patrol: [{ x: 4480, y: 2900 }], lookAngle: -Math.PI / 2 },
            { id: 'azbd35_s1', role: 'amphib_zbd', name: 'ZBD-05 LỘI NƯỚC NAM #1', x: 2540, y: 4040, hp: 540, visionRange: 320, fov: 1.2, patrol: [{ x: 2620, y: 2540 }, { x: 3500, y: 1840 }], lookAngle: -Math.PI / 2 },
            { id: 'azbd35_s2', role: 'amphib_zbd', name: 'ZBD-05 LỘI NƯỚC NAM #2', x: 5360, y: 4080, hp: 540, visionRange: 320, fov: 1.2, patrol: [{ x: 5340, y: 3060 }, { x: 3500, y: 1840 }], lookAngle: -Math.PI / 2 },
            { id: 'sb35_s1', role: 'speed_boat', name: 'XUỒNG CAO TỐC NAM #1', x: 1880, y: 4020, hp: 250, cargoTroops: 3, beachTarget: { x: 1940, y: 2480 }, visionRange: 330, fov: 1.2, patrol: [{ x: 1940, y: 2480 }], lookAngle: -Math.PI / 2 },
            { id: 'sb35_s2', role: 'speed_boat', name: 'XUỒNG CAO TỐC NAM #2', x: 3320, y: 4100, hp: 250, cargoTroops: 3, beachTarget: { x: 3340, y: 2640 }, visionRange: 330, fov: 1.2, patrol: [{ x: 3340, y: 2640 }], lookAngle: -Math.PI / 2 },
            { id: 'sb35_s3', role: 'speed_boat', name: 'XUỒNG CAO TỐC NAM #3', x: 6040, y: 3980, hp: 250, cargoTroops: 3, beachTarget: { x: 5980, y: 3020 }, visionRange: 330, fov: 1.2, patrol: [{ x: 5980, y: 3020 }], lookAngle: -Math.PI / 2 }
        ]
                },
    // =========================================================================
    // OP-36 CHIẾN DỊCH BÃO SA MẠC ZAGROS — GIẢI CỨU PHI CÔNG TẠI IRAN (7600x4600 — RỘNG & KHÓ NHẤT GAME!)
    // =========================================================================
    {
        id: 36,
        code: 'OP-36', samDoctrine: 'ru_soviet',
        baseReward: 6200,
        fogOfWar: true,
        enemyFaction: 'iran_militia',
        requireSquadExtract: true,
        worldW: 7600, worldH: 4600,
        name: 'CHIẾN DỊCH BÃO SA MẠC ZAGROS: GIẢI CỨU PHI CÔNG TẠI IRAN',
        inspiration: '🏜️ Cao nguyên sa mạc Zagros Iran (7600×4600 — RỘNG & KHÓ NHẤT GAME!) • 👳‍♂️ Hơn 100 tay súng khoác khăn trắng cầm AK + 14 Bọc thép + 6 SAM + Ụ súng & Chó Robot • 👨‍✈️ Giải cứu 2 Phi công & thu hồi Hộp đen!',
        terrain: 'iran_desert', terrainLabel: 'Cao Nguyên Sa Mạc Zagros — Iran (7600×4600)',
        weather: 'sand', difficulty: '★★★★★★★★★★ (GIẢI CỨU CỰC HẠN)', diffColor: 'text-rose-400',
        briefing: 'KỊCH BẢN HƯ CẤU — GIẢI CỨU PHI CÔNG TẠI IRAN (7600×4600): Một tiêm kích đã bị tên lửa phòng không bắn rơi trên thung lũng sa mạc Zagros. Hai phi công nhảy dù sống sót nhưng đã bị lực lượng tay súng khoác khăn trắng cầm AK bắt giam tại Pháo đài Đông Bắc! Điểm đổ bộ bí mật tại hẻm núi Tây Nam hoàn toàn an toàn. Nhiệm vụ của đội đặc nhiệm: đột nhập sâu qua thị trấn sa mạc, thu hồi Hộp đen tại xác tiêm kích rơi, phá hủy 2 kho tên lửa/cơ giới, vô hiệu hóa 6 dàn SAM, giải cứu cả 2 Phi công và hộ tống toàn đội rút an toàn về bãi đáp trực thăng LZ-EAGLE!',
        extraction: { x: 520, y: 4160, r: 165, label: 'BÃI ĐÁP TRỰC THĂNG CỨU HỘ LZ-EAGLE', type: 'heli' },
        squadSpawns: [
            { x: 380, y: 4140 }, { x: 460, y: 4100 }, { x: 540, y: 4140 },
            { x: 420, y: 4220 }, { x: 520, y: 4240 }, { x: 600, y: 4180 }
        ],
        // 6 Mobile Desert SAM Launchers guarding Iranian plateau airspace
        samSites: [
            { id: 'sam36_1', x: 2660, y: 1220, label: 'SAM BAVAR-373 TÂY BẮC' },
            { id: 'sam36_2', x: 4120, y: 820,  label: 'S-300PMU-2 ZAGROS BẮC' },
            { id: 'sam36_3', x: 5360, y: 780,  label: 'BUK-M2E PHÁO ĐÀI ĐÔNG BẮC' },
            { id: 'sam36_4', x: 6780, y: 1460, label: 'SAM CỰC ĐÔNG' },
            { id: 'sam36_5', x: 4580, y: 3180, label: 'SAM THUNG LŨNG NAM' },
            { id: 'sam36_6', x: 5940, y: 3240, label: 'S-125 PECHORA ĐÔNG NAM' }
        ],
        // 6 Crenellated Zigzag Desert Defense Trenches (gấp khúc chữ chi chống sóng xung kích!)
        trenches: [
            [{ x: 1420, y: 2940 }, { x: 1860, y: 2820 }, { x: 2280, y: 2740 }],
            [{ x: 2780, y: 2260 }, { x: 3260, y: 1940 }, { x: 3880, y: 1880 }],
            [{ x: 3420, y: 1240 }, { x: 4080, y: 1240 }, { x: 4620, y: 1120 }],
            [{ x: 5360, y: 1080 }, { x: 5620, y: 1420 }, { x: 5620, y: 1880 }],
            [{ x: 5080, y: 2560 }, { x: 5720, y: 2560 }, { x: 6260, y: 2380 }],
            [{ x: 6580, y: 920 },  { x: 6680, y: 1480 }, { x: 6680, y: 2040 }]
        ],
        mountains: [
            { x: 1080, y: 3680, r: 240, label: 'ĐÈO ĐÁ ZAGROS TÂY NAM' },
            { x: 1120, y: 1920, r: 280, label: 'DÃY NÚI ĐÁ TÂY' },
            { x: 1580, y: 980,  r: 260, label: 'ĐỈNH TÂY BẮC' },
            { x: 3120, y: 3920, r: 270, label: 'NÚI ĐÁ NAM THUNG LŨNG' },
            { x: 4920, y: 3840, r: 290, label: 'CAO ĐIỂM ĐÔNG NAM' },
            { x: 7060, y: 740,  r: 250, label: 'ĐỈNH PHÁO ĐÀI ĐÔNG BẮC' }
        ],
        floors: [
            { x: 5760, y: 820,  w: 680, h: 420, color: '#785a3c', label: '🏰 PHÁO ĐÀI GIAM GIỮ PHI CÔNG (CITADEL)' },
            { x: 6160, y: 1520, w: 420, h: 240, color: '#856544', label: '🔒 KHU THẨM VẤN PHI CÔNG #2' },
            { x: 4720, y: 1240, w: 460, h: 260, color: '#6b533b', label: '🏛️ TRUNG TÂM CHỈ HUY VỆ BINH ZAGROS' },
            { x: 3680, y: 920,  w: 420, h: 240, color: '#57534e', label: '🚀 KHO TÊN LỬA PHÒNG KHÔNG BẮC' },
            { x: 3320, y: 2040, w: 480, h: 260, color: '#5c5346', label: '🛡️ DOANH TRẠI CƠ GIỚI TRUNG TÂM' },
            { x: 2180, y: 1740, w: 340, h: 200, color: '#7c6248', label: 'TRẠM KIỂM SOÁT XÁC MÁY BAY RƠI' },
            { x: 1540, y: 3180, w: 320, h: 190, color: '#8a6d4b', label: 'TRẠM GÁC ĐÈO TÂY NAM' },
            { x: 2060, y: 2840, w: 340, h: 210, color: '#9c7c56', label: 'KHU NHÀ ĐẤT NUNG TÂY THỊ TRẤN' },
            { x: 2560, y: 2920, w: 380, h: 220, color: '#9c7c56', label: 'CHỢ CỔ SA MẠC & QUẢNG TRƯỜNG' },
            { x: 2820, y: 2540, w: 320, h: 190, color: '#8f7250', label: 'NHÀ KHO LƯƠNG THỰC THỊ TRẤN' },
            { x: 5280, y: 2740, w: 440, h: 240, color: '#69553e', label: 'DOANH TRẠI PHÒNG THỦ ĐÔNG NAM' },
            { x: 6260, y: 2560, w: 380, h: 220, color: '#5c5346', label: 'TRẠM KỸ THUẬT & HẬU CẦN ĐÔNG' }
        ],
        vantagePoints: [
            { x: 1120, y: 3440, r: 46, label: '🗼 MỎM ĐÁ TRINH SÁT TÂY NAM' },
            { x: 2360, y: 2460, r: 44, label: '🗼 THÁP CANH CHỢ SA MẠC' },
            { x: 3560, y: 1740, r: 46, label: '🗼 ĐÀI QUAN SÁT TRUNG TÂM' },
            { x: 4940, y: 1360, r: 48, label: '🗼 THÁP CHỈ HUY ZAGROS' },
            { x: 6100, y: 1020, r: 50, label: '🏰 THÁP CANH PHÁO ĐÀI CITADEL' }
        ],
        walls: [
            ...boxWalls('cit36', 5760, 820, 680, 420, [{ side: 'left', start: 140, end: 280 }, { side: 'bottom', start: 260, end: 420 }, { side: 'right', start: 150, end: 270 }]),
            ...boxWalls('int36', 6160, 1520, 420, 240, [{ side: 'top', start: 140, end: 280 }, { side: 'left', start: 65, end: 175 }]),
            ...boxWalls('cmd36', 4720, 1240, 460, 260, [{ side: 'left', start: 70, end: 190 }, { side: 'bottom', start: 160, end: 300 }, { side: 'right', start: 70, end: 190 }]),
            ...boxWalls('samd36', 3680, 920, 420, 240, [{ side: 'bottom', start: 140, end: 280 }, { side: 'right', start: 65, end: 175 }]),
            ...boxWalls('dep36', 3320, 2040, 480, 260, [{ side: 'top', start: 170, end: 310 }, { side: 'bottom', start: 170, end: 310 }, { side: 'left', start: 70, end: 190 }]),
            ...boxWalls('crsh36', 2180, 1740, 340, 200, [{ side: 'top', start: 110, end: 230 }, { side: 'bottom', start: 110, end: 230 }]),
            ...boxWalls('chk36', 1540, 3180, 320, 190, [{ side: 'left', start: 45, end: 145 }, { side: 'right', start: 45, end: 145 }]),
            ...boxWalls('twn1', 2060, 2840, 340, 210, [{ side: 'top', start: 110, end: 230 }, { side: 'right', start: 55, end: 155 }]),
            ...boxWalls('twn2', 2560, 2920, 380, 220, [{ side: 'top', start: 120, end: 260 }, { side: 'bottom', start: 120, end: 260 }]),
            ...boxWalls('se36', 5280, 2740, 440, 240, [{ side: 'top', start: 150, end: 290 }, { side: 'left', start: 65, end: 175 }]),
            { id: 'sb36_1', x1: 1440, y1: 3120, x2: 1620, y2: 3060, type: 'sandbag' },
            { id: 'sb36_2', x1: 2380, y1: 1680, x2: 2620, y2: 1680, type: 'sandbag' },
            { id: 'sb36_3', x1: 5580, y1: 960,  x2: 5580, y2: 1180, type: 'sandbag' },
            { id: 'sb36_4', x1: 6020, y1: 1460, x2: 6240, y2: 1460, type: 'sandbag' }
        ],
        coverZones: [
            { x: 840, y: 3920, r: 64, style: 'bush' }, { x: 1320, y: 3440, r: 62, style: 'bush' },
            { x: 1940, y: 2560, r: 64, style: 'bush' }, { x: 2480, y: 2220, r: 64, style: 'bush' },
            { x: 3060, y: 1760, r: 62, style: 'bush' }, { x: 4220, y: 1860, r: 64, style: 'bush' },
            { x: 4680, y: 2480, r: 62, style: 'bush' }, { x: 5440, y: 1980, r: 64, style: 'bush' },
            { x: 5520, y: 1240, r: 60, style: 'bush' }, { x: 6020, y: 2240, r: 62, style: 'bush' }
        ],
        trees: [
            { x: 760, y: 3860, r: 42 }, { x: 1480, y: 2660, r: 44 }, { x: 1840, y: 2380, r: 42 },
            { x: 2440, y: 2740, r: 44 }, { x: 2520, y: 2820, r: 42 }, { x: 2980, y: 2840, r: 44 },
            { x: 3180, y: 2360, r: 42 }, { x: 4040, y: 1580, r: 44 }, { x: 4480, y: 1560, r: 42 },
            { x: 4860, y: 1840, r: 44 }, { x: 5340, y: 2180, r: 42 }, { x: 5860, y: 2140, r: 44 },
            { x: 6480, y: 2180, r: 42 }, { x: 5980, y: 1420, r: 42 }
        ],
        tunnels: [
            { id: 'tun_36_cit', ax: 5920, ay: 1140, bx: 5280, by: 1920, label: 'HẦM NGẦM THOÁT HIỂM CITADEL' },
            { id: 'tun_36_twn', ax: 2240, ay: 2940, bx: 2940, by: 2280, label: 'HẦM ĐỊA ĐẠO CHỢ SA MẠC' }
        ],
        barrels: [
            { id: 'brl36_1', x: 1720, y: 3260 }, { id: 'brl36_2', x: 2440, y: 1820 },
            { id: 'brl36_3', x: 3560, y: 2140 }, { id: 'brl36_4', x: 3880, y: 1060 },
            { id: 'brl36_5', x: 5960, y: 1020 }, { id: 'brl36_6', x: 6320, y: 1620 }
        ],
        cameras: [
            { id: 'cam36_1', x: 5760, y: 820,  baseAngle: Math.PI * 0.75, sweepArc: 1.3, sweepSpeed: 0.7, range: 260, fov: 0.72 },
            { id: 'cam36_2', x: 6440, y: 1240, baseAngle: Math.PI * 0.25, sweepArc: 1.3, sweepSpeed: 0.7, range: 260, fov: 0.72 },
            { id: 'cam36_3', x: 4720, y: 1240, baseAngle: Math.PI,        sweepArc: 1.2, sweepSpeed: 0.65, range: 245, fov: 0.7 }
        ],
        lasers: [
            { id: 'las36_1', x1: 5760, y1: 960,  x2: 5760, y2: 1100, zone: 'citadel' },
            { id: 'las36_2', x1: 6160, y1: 1585, x2: 6160, y2: 1695, zone: 'citadel' }
        ],
        breakers: [
            { id: 'brk36_1', x: 5560, y: 1120, required: false, zone: 'citadel', label: 'TRẠM ĐIỆN PHÁO ĐÀI CITADEL' }
        ],
        hostages: [
            { id: 'pilot36_1', vipType: 'official', x: 6140, y: 980,  label: '👨‍✈️ PHI CÔNG CHÍNH (TRUNG TÁ)' },
            { id: 'pilot36_2', vipType: 'official', x: 6380, y: 1640, label: '👨‍✈️ HOA TIÊU VŨ KHÍ (THIẾU TÁ)' }
        ],
        intels: [
            { id: 'int36_bb',  x: 2480, y: 1560, label: 'HỘP ĐEN TIÊM KÍCH (XÁC MÁY BAY RƠI)' },
            { id: 'int36_map', x: 4950, y: 1360, label: 'MẬT MÃ PHÒNG KHÔNG ZAGROS' }
        ],
        c4Targets: [
            { id: 'c4_36_sam', x: 3890, y: 1040, label: 'KHO TÊN LỬA PHÒNG KHÔNG BẮC' },
            { id: 'c4_36_dep', x: 3560, y: 2170, label: 'TRẠM PHÁ SÓNG & CƠ GIỚI TRUNG TÂM' }
        ],
        enemies: [
            { id: 'apc36_1', role: 'apc', x: 1880, y: 2940, hp: 560, visionRange: 315, fov: 1.15, patrol: [{ x: 1880, y: 2940 }, { x: 2420, y: 2720 }], lookAngle: 2.4, name: 'BỌC THÉP SA MẠC #1' },
            { id: 'apc36_2', role: 'apc', x: 2720, y: 2460, hp: 560, visionRange: 315, fov: 1.15, patrol: [{ x: 2720, y: 2460 }, { x: 3240, y: 2260 }], lookAngle: 2.4, name: 'BỌC THÉP SA MẠC #2' },
            { id: 'apc36_3', role: 'apc', x: 2980, y: 1520, hp: 560, visionRange: 315, fov: 1.15, patrol: [{ x: 2980, y: 1520 }, { x: 3560, y: 1340 }], lookAngle: 2.4, name: 'BỌC THÉP SA MẠC #3' },
            { id: 'apc36_4', role: 'apc', x: 3620, y: 1680, hp: 560, visionRange: 315, fov: 1.15, patrol: [{ x: 3620, y: 1680 }, { x: 4240, y: 1680 }], lookAngle: 2.4, name: 'BỌC THÉP SA MẠC #4' },
            { id: 'apc36_5', role: 'apc', x: 4380, y: 2240, hp: 560, visionRange: 315, fov: 1.15, patrol: [{ x: 4380, y: 2240 }, { x: 4980, y: 2240 }], lookAngle: 2.4, name: 'BỌC THÉP SA MẠC #5' },
            { id: 'apc36_6', role: 'apc', x: 4180, y: 2980, hp: 560, visionRange: 315, fov: 1.15, patrol: [{ x: 4180, y: 2980 }, { x: 4880, y: 2980 }], lookAngle: 2.4, name: 'BỌC THÉP SA MẠC #6' },
            { id: 'apc36_7', role: 'apc', x: 5120, y: 2420, hp: 560, visionRange: 315, fov: 1.15, patrol: [{ x: 5120, y: 2420 }, { x: 5760, y: 2420 }], lookAngle: 2.4, name: 'BỌC THÉP SA MẠC #7' },
            { id: 'apc36_8', role: 'apc', x: 5360, y: 1680, hp: 560, visionRange: 315, fov: 1.15, patrol: [{ x: 5360, y: 1680 }, { x: 5880, y: 1680 }], lookAngle: 2.4, name: 'BỌC THÉP SA MẠC #8' },
            { id: 'apc36_9', role: 'apc', x: 4820, y: 960, hp: 560, visionRange: 315, fov: 1.15, patrol: [{ x: 4820, y: 960 }, { x: 5440, y: 960 }], lookAngle: 2.4, name: 'BỌC THÉP SA MẠC #9' },
            { id: 'apc36_10', role: 'apc', x: 5680, y: 1360, hp: 560, visionRange: 315, fov: 1.15, patrol: [{ x: 5680, y: 1360 }, { x: 6240, y: 1360 }], lookAngle: 2.4, name: 'BỌC THÉP SA MẠC #10' },
            { id: 'apc36_11', role: 'apc', x: 6640, y: 1280, hp: 560, visionRange: 315, fov: 1.15, patrol: [{ x: 6640, y: 1280 }, { x: 6640, y: 1880 }], lookAngle: 2.4, name: 'BỌC THÉP SA MẠC #11' },
            { id: 'apc36_12', role: 'apc', x: 6120, y: 2120, hp: 560, visionRange: 315, fov: 1.15, patrol: [{ x: 6120, y: 2120 }, { x: 6680, y: 2120 }], lookAngle: 2.4, name: 'BỌC THÉP SA MẠC #12' },
            { id: 'apc36_13', role: 'apc', x: 5680, y: 3260, hp: 560, visionRange: 315, fov: 1.15, patrol: [{ x: 5680, y: 3260 }, { x: 6320, y: 3160 }], lookAngle: 2.4, name: 'BỌC THÉP SA MẠC #13' },
            { id: 'apc36_14', role: 'apc', x: 3260, y: 3360, hp: 560, visionRange: 315, fov: 1.15, patrol: [{ x: 3260, y: 3360 }, { x: 3880, y: 3320 }], lookAngle: 2.4, name: 'BỌC THÉP SA MẠC #14' },
            { id: 'tur36_1', role: 'turret', x: 1780, y: 3040, hp: 320, visionRange: 330, fov: 1.35, patrol: [{ x: 1780, y: 3040 }], lookAngle: 2.6, name: 'Ụ SÚNG TỰ ĐỘNG #1' },
            { id: 'tur36_2', role: 'turret', x: 2620, y: 1980, hp: 320, visionRange: 330, fov: 1.35, patrol: [{ x: 2620, y: 1980 }], lookAngle: 2.4, name: 'Ụ SÚNG TỰ ĐỘNG #2' },
            { id: 'tur36_3', role: 'turret', x: 3540, y: 1220, hp: 320, visionRange: 330, fov: 1.35, patrol: [{ x: 3540, y: 1220 }], lookAngle: 2.2, name: 'Ụ SÚNG TỰ ĐỘNG #3' },
            { id: 'tur36_4', role: 'turret', x: 4640, y: 1140, hp: 320, visionRange: 330, fov: 1.35, patrol: [{ x: 4640, y: 1140 }], lookAngle: 2.4, name: 'Ụ SÚNG TỰ ĐỘNG #4' },
            { id: 'tur36_5', role: 'turret', x: 5620, y: 920, hp: 320, visionRange: 330, fov: 1.35, patrol: [{ x: 5620, y: 920 }], lookAngle: 2.8, name: 'Ụ SÚNG TỰ ĐỘNG #5' },
            { id: 'tur36_6', role: 'turret', x: 6480, y: 1180, hp: 320, visionRange: 330, fov: 1.35, patrol: [{ x: 6480, y: 1180 }], lookAngle: 0.8, name: 'Ụ SÚNG TỰ ĐỘNG #6' },
            { id: 'tur36_7', role: 'turret', x: 5980, y: 1860, hp: 320, visionRange: 330, fov: 1.35, patrol: [{ x: 5980, y: 1860 }], lookAngle: 1.6, name: 'Ụ SÚNG TỰ ĐỘNG #7' },
            { id: 'tur36_8', role: 'turret', x: 5180, y: 2660, hp: 320, visionRange: 330, fov: 1.35, patrol: [{ x: 5180, y: 2660 }], lookAngle: 2.4, name: 'Ụ SÚNG TỰ ĐỘNG #8' },
            { id: 'dog36_1', role: 'robodog', x: 2160, y: 2760, hp: 230, visionRange: 270, fov: 1.4, patrol: [{ x: 2160, y: 2760 }, { x: 2480, y: 2560 }], lookAngle: 2.2, name: 'CHÓ ROBOT TUẦN TRA #1' },
            { id: 'dog36_2', role: 'robodog', x: 2860, y: 1820, hp: 230, visionRange: 270, fov: 1.4, patrol: [{ x: 2860, y: 1820 }, { x: 3180, y: 1680 }], lookAngle: 2.2, name: 'CHÓ ROBOT TUẦN TRA #2' },
            { id: 'dog36_3', role: 'robodog', x: 3980, y: 1340, hp: 230, visionRange: 270, fov: 1.4, patrol: [{ x: 3980, y: 1340 }, { x: 4340, y: 1340 }], lookAngle: 2.2, name: 'CHÓ ROBOT TUẦN TRA #3' },
            { id: 'dog36_4', role: 'robodog', x: 4940, y: 1680, hp: 230, visionRange: 270, fov: 1.4, patrol: [{ x: 4940, y: 1680 }, { x: 5280, y: 1680 }], lookAngle: 2.2, name: 'CHÓ ROBOT TUẦN TRA #4' },
            { id: 'dog36_5', role: 'robodog', x: 5560, y: 1180, hp: 230, visionRange: 270, fov: 1.4, patrol: [{ x: 5560, y: 1180 }, { x: 5720, y: 1480 }], lookAngle: 2.2, name: 'CHÓ ROBOT TUẦN TRA #5' },
            { id: 'dog36_6', role: 'robodog', x: 6520, y: 1520, hp: 230, visionRange: 270, fov: 1.4, patrol: [{ x: 6520, y: 1520 }, { x: 6520, y: 1880 }], lookAngle: 2.2, name: 'CHÓ ROBOT TUẦN TRA #6' },
            { id: 'dog36_7', role: 'robodog', x: 5480, y: 2480, hp: 230, visionRange: 270, fov: 1.4, patrol: [{ x: 5480, y: 2480 }, { x: 5880, y: 2480 }], lookAngle: 2.2, name: 'CHÓ ROBOT TUẦN TRA #7' },
            { id: 'dog36_8', role: 'robodog', x: 4460, y: 2720, hp: 230, visionRange: 270, fov: 1.4, patrol: [{ x: 4460, y: 2720 }, { x: 4840, y: 2720 }], lookAngle: 2.2, name: 'CHÓ ROBOT TUẦN TRA #8' },
            { id: 'mil36_1', role: 'rifle', x: 1620, y: 3260, hp: 110, visionRange: 220, fov: 1.15, patrol: [{ x: 1620, y: 3260 }, { x: 1550, y: 3220 }], lookAngle: 2.2 },
            { id: 'mil36_2', role: 'rifle', x: 1740, y: 3340, hp: 110, visionRange: 220, fov: 1.15, patrol: [{ x: 1740, y: 3340 }, { x: 1810, y: 3300 }], lookAngle: 2.2 },
            { id: 'mil36_3', role: 'at', x: 1820, y: 3220, hp: 125, visionRange: 220, fov: 1.15, patrol: [{ x: 1820, y: 3220 }, { x: 1750, y: 3270 }], lookAngle: 2.2 },
            { id: 'mil36_4', role: 'sniper', x: 1680, y: 3080, hp: 105, visionRange: 310, fov: 1.15, patrol: [{ x: 1680, y: 3080 }, { x: 1750, y: 3040 }], lookAngle: 2.2 },
            { id: 'mil36_5', role: 'rifle', x: 2160, y: 2940, hp: 110, visionRange: 220, fov: 1.15, patrol: [{ x: 2160, y: 2940 }, { x: 2090, y: 2900 }], lookAngle: 2.2 },
            { id: 'mil36_6', role: 'rifle', x: 2340, y: 3060, hp: 110, visionRange: 220, fov: 1.15, patrol: [{ x: 2340, y: 3060 }, { x: 2410, y: 3110 }], lookAngle: 2.2 },
            { id: 'mil36_7', role: 'heavy', x: 2480, y: 2920, hp: 185, visionRange: 220, fov: 1.15, patrol: [{ x: 2480, y: 2920 }, { x: 2410, y: 2880 }], lookAngle: 2.2 },
            { id: 'mil36_8', role: 'officer', x: 2280, y: 2820, hp: 130, visionRange: 245, fov: 1.15, patrol: [{ x: 2280, y: 2820 }, { x: 2350, y: 2780 }], lookAngle: 2.2 },
            { id: 'mil36_9', role: 'rifle', x: 2680, y: 3140, hp: 110, visionRange: 220, fov: 1.15, patrol: [{ x: 2680, y: 3140 }, { x: 2610, y: 3190 }], lookAngle: 2.2 },
            { id: 'mil36_10', role: 'rifle', x: 2880, y: 2960, hp: 110, visionRange: 220, fov: 1.15, patrol: [{ x: 2880, y: 2960 }, { x: 2950, y: 2920 }], lookAngle: 2.2 },
            { id: 'mil36_11', role: 'at', x: 2960, y: 3180, hp: 125, visionRange: 220, fov: 1.15, patrol: [{ x: 2960, y: 3180 }, { x: 2890, y: 3140 }], lookAngle: 2.2 },
            { id: 'mil36_12', role: 'sniper', x: 2560, y: 3280, hp: 105, visionRange: 310, fov: 1.15, patrol: [{ x: 2560, y: 3280 }, { x: 2630, y: 3330 }], lookAngle: 2.2 },
            { id: 'mil36_13', role: 'rifle', x: 3080, y: 2780, hp: 110, visionRange: 220, fov: 1.15, patrol: [{ x: 3080, y: 2780 }, { x: 3010, y: 2740 }], lookAngle: 2.2 },
            { id: 'mil36_14', role: 'heavy', x: 2840, y: 2680, hp: 185, visionRange: 220, fov: 1.15, patrol: [{ x: 2840, y: 2680 }, { x: 2910, y: 2640 }], lookAngle: 2.2 },
            { id: 'mil36_15', role: 'rifle', x: 2420, y: 2560, hp: 110, visionRange: 220, fov: 1.15, patrol: [{ x: 2420, y: 2560 }, { x: 2350, y: 2610 }], lookAngle: 2.2 },
            { id: 'mil36_16', role: 'rifle', x: 2120, y: 2480, hp: 110, visionRange: 220, fov: 1.15, patrol: [{ x: 2120, y: 2480 }, { x: 2190, y: 2440 }], lookAngle: 2.2 },
            { id: 'mil36_17', role: 'rifle', x: 2280, y: 1820, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 2280, y: 1820 }, { x: 2210, y: 1780 }], lookAngle: 2.2 },
            { id: 'mil36_18', role: 'rifle', x: 2440, y: 1680, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 2440, y: 1680 }, { x: 2510, y: 1730 }], lookAngle: 2.2 },
            { id: 'mil36_19', role: 'officer', x: 2560, y: 1520, hp: 135, visionRange: 245, fov: 1.15, patrol: [{ x: 2560, y: 1520 }, { x: 2490, y: 1480 }], lookAngle: 2.2 },
            { id: 'mil36_20', role: 'heavy', x: 2680, y: 1660, hp: 190, visionRange: 220, fov: 1.15, patrol: [{ x: 2680, y: 1660 }, { x: 2750, y: 1620 }], lookAngle: 2.2 },
            { id: 'mil36_21', role: 'sniper', x: 2320, y: 1460, hp: 110, visionRange: 310, fov: 1.15, patrol: [{ x: 2320, y: 1460 }, { x: 2250, y: 1510 }], lookAngle: 2.2 },
            { id: 'mil36_22', role: 'at', x: 2740, y: 1840, hp: 130, visionRange: 220, fov: 1.15, patrol: [{ x: 2740, y: 1840 }, { x: 2810, y: 1800 }], lookAngle: 2.2 },
            { id: 'mil36_23', role: 'rifle', x: 2160, y: 1640, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 2160, y: 1640 }, { x: 2090, y: 1600 }], lookAngle: 2.2 },
            { id: 'mil36_24', role: 'rifle', x: 2580, y: 1860, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 2580, y: 1860 }, { x: 2650, y: 1910 }], lookAngle: 2.2 },
            { id: 'mil36_25', role: 'rifle', x: 3420, y: 2140, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 3420, y: 2140 }, { x: 3350, y: 2100 }], lookAngle: 2.2 },
            { id: 'mil36_26', role: 'rifle', x: 3620, y: 2240, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 3620, y: 2240 }, { x: 3690, y: 2200 }], lookAngle: 2.2 },
            { id: 'mil36_27', role: 'heavy', x: 3520, y: 2060, hp: 195, visionRange: 220, fov: 1.15, patrol: [{ x: 3520, y: 2060 }, { x: 3450, y: 2110 }], lookAngle: 2.2 },
            { id: 'mil36_28', role: 'officer', x: 3720, y: 2120, hp: 135, visionRange: 245, fov: 1.15, patrol: [{ x: 3720, y: 2120 }, { x: 3790, y: 2080 }], lookAngle: 2.2 },
            { id: 'mil36_29', role: 'at', x: 3360, y: 2340, hp: 130, visionRange: 220, fov: 1.15, patrol: [{ x: 3360, y: 2340 }, { x: 3290, y: 2300 }], lookAngle: 2.2 },
            { id: 'mil36_30', role: 'sniper', x: 3840, y: 2020, hp: 110, visionRange: 310, fov: 1.15, patrol: [{ x: 3840, y: 2020 }, { x: 3910, y: 2070 }], lookAngle: 2.2 },
            { id: 'mil36_31', role: 'rifle', x: 3240, y: 1960, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 3240, y: 1960 }, { x: 3170, y: 1920 }], lookAngle: 2.2 },
            { id: 'mil36_32', role: 'rifle', x: 3960, y: 2280, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 3960, y: 2280 }, { x: 4030, y: 2240 }], lookAngle: 2.2 },
            { id: 'mil36_33', role: 'rifle', x: 3640, y: 2580, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 3640, y: 2580 }, { x: 3570, y: 2630 }], lookAngle: 2.2 },
            { id: 'mil36_34', role: 'at', x: 3920, y: 2660, hp: 130, visionRange: 220, fov: 1.15, patrol: [{ x: 3920, y: 2660 }, { x: 3990, y: 2620 }], lookAngle: 2.2 },
            { id: 'mil36_35', role: 'heavy', x: 4180, y: 2460, hp: 195, visionRange: 220, fov: 1.15, patrol: [{ x: 4180, y: 2460 }, { x: 4110, y: 2420 }], lookAngle: 2.2 },
            { id: 'mil36_36', role: 'rifle', x: 4420, y: 2380, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 4420, y: 2380 }, { x: 4490, y: 2430 }], lookAngle: 2.2 },
            { id: 'mil36_37', role: 'rifle', x: 3760, y: 1020, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 3760, y: 1020 }, { x: 3690, y: 980 }], lookAngle: 2.2 },
            { id: 'mil36_38', role: 'rifle', x: 3980, y: 1080, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 3980, y: 1080 }, { x: 4050, y: 1040 }], lookAngle: 2.2 },
            { id: 'mil36_39', role: 'heavy', x: 3880, y: 960, hp: 195, visionRange: 220, fov: 1.15, patrol: [{ x: 3880, y: 960 }, { x: 3810, y: 1010 }], lookAngle: 2.2 },
            { id: 'mil36_40', role: 'officer', x: 4060, y: 980, hp: 135, visionRange: 245, fov: 1.15, patrol: [{ x: 4060, y: 980 }, { x: 4130, y: 940 }], lookAngle: 2.2 },
            { id: 'mil36_41', role: 'at', x: 3640, y: 1140, hp: 130, visionRange: 220, fov: 1.15, patrol: [{ x: 3640, y: 1140 }, { x: 3570, y: 1100 }], lookAngle: 2.2 },
            { id: 'mil36_42', role: 'sniper', x: 4240, y: 920, hp: 110, visionRange: 310, fov: 1.15, patrol: [{ x: 4240, y: 920 }, { x: 4310, y: 970 }], lookAngle: 2.2 },
            { id: 'mil36_43', role: 'rifle', x: 4360, y: 1120, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 4360, y: 1120 }, { x: 4290, y: 1080 }], lookAngle: 2.2 },
            { id: 'mil36_44', role: 'rifle', x: 3480, y: 960, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 3480, y: 960 }, { x: 3550, y: 920 }], lookAngle: 2.2 },
            { id: 'mil36_45', role: 'rifle', x: 4820, y: 1340, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 4820, y: 1340 }, { x: 4750, y: 1390 }], lookAngle: 2.2 },
            { id: 'mil36_46', role: 'rifle', x: 5040, y: 1380, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 5040, y: 1380 }, { x: 5110, y: 1340 }], lookAngle: 2.2 },
            { id: 'mil36_47', role: 'heavy', x: 4920, y: 1260, hp: 200, visionRange: 220, fov: 1.15, patrol: [{ x: 4920, y: 1260 }, { x: 4850, y: 1220 }], lookAngle: 2.2 },
            { id: 'mil36_48', role: 'officer', x: 5120, y: 1320, hp: 140, visionRange: 245, fov: 1.15, patrol: [{ x: 5120, y: 1320 }, { x: 5190, y: 1370 }], lookAngle: 2.2 },
            { id: 'mil36_49', role: 'sniper', x: 4740, y: 1520, hp: 110, visionRange: 310, fov: 1.15, patrol: [{ x: 4740, y: 1520 }, { x: 4670, y: 1480 }], lookAngle: 2.2 },
            { id: 'mil36_50', role: 'at', x: 5240, y: 1460, hp: 135, visionRange: 220, fov: 1.15, patrol: [{ x: 5240, y: 1460 }, { x: 5310, y: 1420 }], lookAngle: 2.2 },
            { id: 'mil36_51', role: 'rifle', x: 4620, y: 1440, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 4620, y: 1440 }, { x: 4550, y: 1490 }], lookAngle: 2.2 },
            { id: 'mil36_52', role: 'rifle', x: 5060, y: 1580, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 5060, y: 1580 }, { x: 5130, y: 1540 }], lookAngle: 2.2 },
            { id: 'mil36_53', role: 'rifle', x: 5380, y: 2840, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 5380, y: 2840 }, { x: 5310, y: 2800 }], lookAngle: 2.2 },
            { id: 'mil36_54', role: 'rifle', x: 5580, y: 2880, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 5580, y: 2880 }, { x: 5650, y: 2930 }], lookAngle: 2.2 },
            { id: 'mil36_55', role: 'heavy', x: 5480, y: 2760, hp: 195, visionRange: 220, fov: 1.15, patrol: [{ x: 5480, y: 2760 }, { x: 5410, y: 2720 }], lookAngle: 2.2 },
            { id: 'mil36_56', role: 'at', x: 5720, y: 2820, hp: 130, visionRange: 220, fov: 1.15, patrol: [{ x: 5720, y: 2820 }, { x: 5790, y: 2780 }], lookAngle: 2.2 },
            { id: 'mil36_57', role: 'rifle', x: 6340, y: 2640, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 6340, y: 2640 }, { x: 6270, y: 2690 }], lookAngle: 2.2 },
            { id: 'mil36_58', role: 'sniper', x: 6480, y: 2760, hp: 110, visionRange: 310, fov: 1.15, patrol: [{ x: 6480, y: 2760 }, { x: 6550, y: 2720 }], lookAngle: 2.2 },
            { id: 'mil36_59', role: 'officer', x: 6280, y: 2480, hp: 135, visionRange: 245, fov: 1.15, patrol: [{ x: 6280, y: 2480 }, { x: 6210, y: 2440 }], lookAngle: 2.2 },
            { id: 'mil36_60', role: 'rifle', x: 6040, y: 2680, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 6040, y: 2680 }, { x: 6110, y: 2730 }], lookAngle: 2.2 },
            { id: 'mil36_61', role: 'rifle', x: 5840, y: 940, hp: 125, visionRange: 220, fov: 1.15, patrol: [{ x: 5840, y: 940 }, { x: 5770, y: 900 }], lookAngle: 2.2 },
            { id: 'mil36_62', role: 'rifle', x: 5980, y: 880, hp: 125, visionRange: 220, fov: 1.15, patrol: [{ x: 5980, y: 880 }, { x: 6050, y: 840 }], lookAngle: 2.2 },
            { id: 'mil36_63', role: 'heavy', x: 6120, y: 920, hp: 210, visionRange: 220, fov: 1.15, patrol: [{ x: 6120, y: 920 }, { x: 6050, y: 970 }], lookAngle: 2.2 },
            { id: 'mil36_64', role: 'officer', x: 6260, y: 980, hp: 145, visionRange: 245, fov: 1.15, patrol: [{ x: 6260, y: 980 }, { x: 6330, y: 940 }], lookAngle: 2.2 },
            { id: 'mil36_65', role: 'at', x: 5820, y: 1180, hp: 135, visionRange: 220, fov: 1.15, patrol: [{ x: 5820, y: 1180 }, { x: 5750, y: 1140 }], lookAngle: 2.2 },
            { id: 'mil36_66', role: 'sniper', x: 6380, y: 860, hp: 115, visionRange: 310, fov: 1.15, patrol: [{ x: 6380, y: 860 }, { x: 6450, y: 910 }], lookAngle: 2.2 },
            { id: 'mil36_67', role: 'rifle', x: 6180, y: 1180, hp: 125, visionRange: 220, fov: 1.15, patrol: [{ x: 6180, y: 1180 }, { x: 6110, y: 1140 }], lookAngle: 2.2 },
            { id: 'mil36_68', role: 'heavy', x: 5960, y: 1160, hp: 210, visionRange: 220, fov: 1.15, patrol: [{ x: 5960, y: 1160 }, { x: 6030, y: 1120 }], lookAngle: 2.2 },
            { id: 'mil36_69', role: 'rifle', x: 6240, y: 1580, hp: 125, visionRange: 220, fov: 1.15, patrol: [{ x: 6240, y: 1580 }, { x: 6170, y: 1630 }], lookAngle: 2.2 },
            { id: 'mil36_70', role: 'rifle', x: 6460, y: 1660, hp: 125, visionRange: 220, fov: 1.15, patrol: [{ x: 6460, y: 1660 }, { x: 6530, y: 1620 }], lookAngle: 2.2 },
            { id: 'mil36_71', role: 'heavy', x: 6360, y: 1540, hp: 210, visionRange: 220, fov: 1.15, patrol: [{ x: 6360, y: 1540 }, { x: 6290, y: 1500 }], lookAngle: 2.2 },
            { id: 'mil36_72', role: 'at', x: 6180, y: 1740, hp: 135, visionRange: 220, fov: 1.15, patrol: [{ x: 6180, y: 1740 }, { x: 6250, y: 1790 }], lookAngle: 2.2 },
            { id: 'mil36_73', role: 'sniper', x: 6580, y: 1580, hp: 115, visionRange: 310, fov: 1.15, patrol: [{ x: 6580, y: 1580 }, { x: 6510, y: 1540 }], lookAngle: 2.2 },
            { id: 'mil36_74', role: 'officer', x: 6420, y: 1740, hp: 145, visionRange: 245, fov: 1.15, patrol: [{ x: 6420, y: 1740 }, { x: 6490, y: 1700 }], lookAngle: 2.2 },
            { id: 'boss_36', role: 'boss', x: 6080, y: 1080, hp: 820, visionRange: 340, fov: 1.35, patrol: [{ x: 5940, y: 1080 }, { x: 6240, y: 1080 }], lookAngle: 2.4, isBoss: true, name: 'TƯ LỆNH VỆ BINH CAO NGUYÊN ZAGROS' }
        ]
                },
    // =========================================================================
    // OP-37 CHIẾN DỊCH IVORY COAST (21/11/1970) — GIẢI CỨU PHI CÔNG MỸ TẠI SƠN TÂY (7800x4800!)
    // =========================================================================
    {
        id: 37,
        code: 'OP-37', samDoctrine: 'ru_soviet',
        baseReward: 6800,
        fogOfWar: true,
        requireSquadExtract: true,
        worldW: 7800, worldH: 4800,
        name: 'IVORY COAST (1970): TẬP KÍCH TRẠI SƠN TÂY GIẢI CỨU PHI CÔNG MỸ',
        inspiration: '📜 Tái hiện Chiến dịch Ivory Coast (21/11/1970 — Sơn Tây, Việt Nam • 7800×4800 RỘNG & KHÓ NHẤT GAME!) • 🌙 Đột kích đêm Sông Con, xác trực thăng HH-3E Banana One & doanh trại Trường Kỹ Thuật • 👨‍✈️ Giải cứu 3 Phi công Mỹ!',
        terrain: 'sontay_1970', terrainLabel: 'Đồng Bằng Sông Con & Trại Sơn Tây — Đêm 21/11/1970 (7800×4800)',
        weather: 'night', difficulty: '★★★★★★★★★★ (LỊCH SỬ CỰC HẠN)', diffColor: 'text-amber-400',
        briefing: 'TÁI HIỆN LỊCH SỬ — CHIẾN DỊCH IVORY COAST (ĐÊM 21/11/1970, SƠN TÂY — 7800×4800): Lấy cảm hứng từ cuộc đột kích đêm táo bạo giải cứu tù binh phi công Mỹ cách Hà Nội 37km về phía Tây. Kịch bản chiến thuật đặt ra tình huống 3 phi công Mỹ vẫn đang bị giam giữ tại 3 khu phòng giam trong Trại Sơn Tây giữa vòng vây dày đặc của hơn 120 quân phòng thủ, doanh trại "Trường Kỹ Thuật" phía Nam sông Con, 12 xe bọc thép và 6 dàn tên lửa SAM-2! Xuất phát bí mật từ lũy tre bờ Tây sông Con: đột nhập Trại Sơn Tây, giải cứu cả 3 phi công, thu thập hồ sơ tù binh, phá 2 kho phòng không rồi rút toàn đội về bãi đáp trực thăng HH-53 (LZ-APPLE)!',
        extraction: { x: 520, y: 2320, r: 165, label: 'BÃI ĐÁP HH-53 SUPER JOLLY (LZ-APPLE)', type: 'heli' },
        squadSpawns: [
            { x: 380, y: 2260 }, { x: 460, y: 2220 }, { x: 540, y: 2260 },
            { x: 400, y: 2360 }, { x: 490, y: 2400 }, { x: 580, y: 2340 }
        ],
        // Real Song Con River & 2 Wooden Bridges Physics (matches painted quadratic curves!)
        riverPoints: [
            { x: 1520, y: -40, w: 120 }, { x: 1472, y: 550, w: 118 }, { x: 1455, y: 1140, w: 118 },
            { x: 1478, y: 1730, w: 118 }, { x: 1540, y: 2320, w: 120 }, { x: 1590, y: 2955, w: 120 },
            { x: 1598, y: 3590, w: 120 }, { x: 1550, y: 4225, w: 120 }, { x: 1460, y: 4860, w: 120 }
        ],
        bridges: [
            { cx: 1555, cy: 2276, angle: 0, length: 225, width: 72 },
            { cx: 1590, cy: 3261, angle: 0, length: 235, width: 72 }
        ],
        // 6 Historical SAM-2 (S-75 Dvina) Sites ringing Son Tay
        samSites: [
            { id: 'sam37_1', x: 3560, y: 880,  label: 'SAM-2 S-75 DVINA TÂY BẮC' },
            { id: 'sam37_2', x: 5180, y: 840,  label: 'S-125 NEVA (SAM-3) BẮC' },
            { id: 'sam37_3', x: 6640, y: 1120, label: 'SAM-2 S-75 DVINA ĐÔNG BẮC' },
            { id: 'sam37_4', x: 6960, y: 2460, label: 'SAM-2 S-75 DVINA ĐÔNG' },
            { id: 'sam37_5', x: 5360, y: 3860, label: 'SAM-2 S-75 DVINA NAM' },
            { id: 'sam37_6', x: 6580, y: 3680, label: 'SAM-2 S-75 DVINA ĐÔNG NAM' }
        ],
        // 7 Crenellated Zigzag Trenches along Song Con dikes, Son Tay Compound & Secondary School!
        trenches: [
            [{ x: 1760, y: 1680 }, { x: 1840, y: 2120 }, { x: 1820, y: 2680 }, { x: 1860, y: 3180 }],
            [{ x: 3920, y: 1640 }, { x: 4480, y: 1620 }, { x: 5180, y: 1640 }],
            [{ x: 3940, y: 2660 }, { x: 4520, y: 2680 }, { x: 5220, y: 2660 }],
            [{ x: 4120, y: 3060 }, { x: 4680, y: 3040 }, { x: 5240, y: 3080 }],
            [{ x: 5620, y: 1120 }, { x: 5620, y: 1680 }, { x: 5640, y: 2380 }],
            [{ x: 5820, y: 2880 }, { x: 6420, y: 2880 }, { x: 6880, y: 2740 }],
            [{ x: 3320, y: 1140 }, { x: 4080, y: 1140 }, { x: 4860, y: 1080 }]
        ],
        mountains: [],
        floors: [
            // SON TAY PRISON COMPOUND (Central-East)
            { x: 4220, y: 1820, w: 340, h: 175, color: '#6b533b', label: '🔒 KHU GIAM A — TRẠI SƠN TÂY' },
            { x: 4680, y: 1820, w: 340, h: 175, color: '#6b533b', label: '🔒 KHU GIAM B — TRẠI SƠN TÂY' },
            { x: 4220, y: 2300, w: 340, h: 175, color: '#785a3c', label: '🔒 KHU GIAM C — TRẠI SƠN TÂY' },
            { x: 4680, y: 2300, w: 340, h: 175, color: '#5c4b3b', label: '🏛️ NHÀ GÁC & SỞ CHỈ HUY TRẠI SƠN TÂY' },
            // "SECONDARY SCHOOL" BARRACKS (South across River — TB1 Austere Military Palette)
            { x: 4260, y: 3200, w: 460, h: 210, color: '#4c5444', label: '🏫 TRƯỜNG KỸ THUẬT ("SECONDARY SCHOOL" — DOANH TRẠI NAM)' },
            { x: 4820, y: 3240, w: 360, h: 195, color: '#444b40', label: 'DOANH TRẠI CƠ ĐỘNG PHÍA NAM SÔNG CON' },
            // NE Air-Defense & East Command Garrison
            { x: 5780, y: 1180, w: 460, h: 240, color: '#3f453d', label: '🚀 KHO ĐẠN & TÊN LỬA SAM-2 ĐÔNG BẮC' },
            { x: 5940, y: 2080, w: 540, h: 290, color: '#3b423c', label: '🏛️ SỞ CHỈ HUY CỤM PHÒNG THỦ SƠN TÂY' },
            { x: 5840, y: 3080, w: 460, h: 240, color: '#434a42', label: 'KHO VŨ KHÍ & HẬU CẦN ĐÔNG NAM' },
            // River Bridge & Village Outposts
            { x: 1960, y: 2180, w: 280, h: 165, color: '#785a3c', label: 'TRẠM GÁC CẦU SÔNG CON BẮC' },
            { x: 2020, y: 3180, w: 280, h: 165, color: '#785a3c', label: 'TRẠM GÁC BẾN ĐÒ NAM SÔNG CON' },
            { x: 2960, y: 1920, w: 340, h: 190, color: '#854d0e', label: 'NHÀ DÂN & CHỐT TUẦN TRA LÀNG SƠN TÂY' }
        ],
        vantagePoints: [
            { x: 4180, y: 1780, r: 42, label: '🗼 THÁP CANH TÂY BẮC TRẠI SƠN TÂY' },
            { x: 5060, y: 1780, r: 42, label: '🗼 THÁP CANH ĐÔNG BẮC TRẠI SƠN TÂY' },
            { x: 4180, y: 2520, r: 42, label: '🗼 THÁP CANH TÂY NAM TRẠI SƠN TÂY' },
            { x: 5060, y: 2520, r: 42, label: '🗼 THÁP CANH ĐÔNG NAM TRẠI SƠN TÂY' },
            { x: 6210, y: 2225, r: 48, label: '🗼 ĐÀI QUAN SÁT SỞ CHỈ HUY ĐÔNG' }
        ],
        walls: [
            // Outer perimeter compound wall around Son Tay Prison (with West, East & South breaches/gates!)
            ...boxWalls('st_outer', 4120, 1740, 1000, 820, [{ side: 'left', start: 340, end: 480 }, { side: 'right', start: 340, end: 480 }, { side: 'bottom', start: 430, end: 570 }]),
            ...boxWalls('st_a', 4220, 1820, 340, 175, [{ side: 'bottom', start: 110, end: 230 }, { side: 'right', start: 45, end: 130 }]),
            ...boxWalls('st_b', 4680, 1820, 340, 175, [{ side: 'bottom', start: 110, end: 230 }, { side: 'left', start: 45, end: 130 }]),
            ...boxWalls('st_c', 4220, 2300, 340, 175, [{ side: 'top', start: 110, end: 230 }, { side: 'right', start: 45, end: 130 }]),
            ...boxWalls('st_g', 4680, 2300, 340, 175, [{ side: 'top', start: 110, end: 230 }, { side: 'left', start: 45, end: 130 }]),
            ...boxWalls('sec_sch', 4260, 3200, 460, 210, [{ side: 'top', start: 170, end: 290 }, { side: 'bottom', start: 170, end: 290 }]),
            ...boxWalls('st_samd', 5780, 1180, 460, 240, [{ side: 'left', start: 65, end: 175 }, { side: 'bottom', start: 160, end: 300 }]),
            ...boxWalls('st_hq', 5940, 2080, 540, 290, [{ side: 'left', start: 90, end: 200 }, { side: 'top', start: 200, end: 340 }, { side: 'bottom', start: 200, end: 340 }]),
            ...boxWalls('st_se', 5840, 3080, 460, 240, [{ side: 'top', start: 160, end: 300 }, { side: 'left', start: 65, end: 175 }]),
            { id: 'sb37_1', x1: 1860, y1: 2140, x2: 1860, y2: 2440, type: 'sandbag' },
            { id: 'sb37_2', x1: 3960, y1: 2040, x2: 3960, y2: 2260, type: 'sandbag' },
            { id: 'sb37_3', x1: 4460, y1: 2740, x2: 4780, y2: 2740, type: 'sandbag' },
            { id: 'sb37_4', x1: 5740, y1: 2120, x2: 5740, y2: 2340, type: 'sandbag' },
            // Hàng rào dây thép gai chuẩn TB1 bao quanh Doanh Trại Nam (Trường Kỹ Thuật & Cơ Động — chừa cổng đường chính)
            { id: 'st37_w_s1', x1: 4140, y1: 3110, x2: 4540, y2: 3110, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'st37_w_s2', x1: 4700, y1: 3110, x2: 5260, y2: 3110, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'st37_w_s3', x1: 4140, y1: 3540, x2: 4560, y2: 3540, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'st37_w_s4', x1: 4720, y1: 3540, x2: 5260, y2: 3540, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'st37_w_sw', x1: 4140, y1: 3110, x2: 4140, y2: 3250, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'st37_w_sw2', x1: 4140, y1: 3390, x2: 4140, y2: 3540, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'st37_w_se', x1: 5260, y1: 3110, x2: 5260, y2: 3250, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'st37_w_se2', x1: 5260, y1: 3390, x2: 5260, y2: 3540, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            // Hàng rào dây thép gai bảo vệ Kho SAM-2 Đông Bắc, Sở Chỉ Huy Đông & Kho Hậu Cần Đông Nam
            { id: 'st37_w_ne1', x1: 5720, y1: 1120, x2: 6320, y2: 1120, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'st37_w_ne2', x1: 6320, y1: 1120, x2: 6320, y2: 1480, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'st37_w_hq1', x1: 5860, y1: 2000, x2: 6110, y2: 2000, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'st37_w_hq2', x1: 6270, y1: 2000, x2: 6540, y2: 2000, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'st37_w_hq3', x1: 6540, y1: 2000, x2: 6540, y2: 2440, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'st37_w_hq4', x1: 5860, y1: 2440, x2: 6110, y2: 2440, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'st37_w_hq5', x1: 6270, y1: 2440, x2: 6540, y2: 2440, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'st37_w_se3', x1: 5780, y1: 3380, x2: 6380, y2: 3380, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true },
            { id: 'st37_w_se4', x1: 6380, y1: 3020, x2: 6380, y2: 3380, type: 'fence', isBarbedWire: true, blocksSight: false, blocksMove: true }
        ],
        coverZones: [
            { x: 740, y: 2280, r: 66, style: 'bush' }, { x: 1180, y: 2080, r: 64, style: 'bush' },
            { x: 1180, y: 2560, r: 64, style: 'bush' }, { x: 2460, y: 1840, r: 62, style: 'bush' },
            { x: 3560, y: 2180, r: 62, style: 'bush' },
            { x: 3740, y: 2920, r: 64, style: 'bush' }, { x: 5380, y: 1760, r: 64, style: 'bush' },
            { x: 5420, y: 2860, r: 62, style: 'bush' }, { x: 6480, y: 1740, r: 60, style: 'bush' }
        ],
        trees: [
            { x: 640, y: 2140, r: 44 }, { x: 680, y: 2480, r: 44 }, { x: 960, y: 1940, r: 46 },
            { x: 1020, y: 2660, r: 44 }, { x: 2280, y: 1960, r: 44 }, { x: 2420, y: 2520, r: 44 },
            { x: 2780, y: 2360, r: 46 }, { x: 3360, y: 1980, r: 44 }, { x: 3520, y: 2480, r: 44 },
            { x: 3860, y: 1620, r: 44 }, { x: 3920, y: 2840, r: 44 }, { x: 4620, y: 2140, r: 46 },
            { x: 5340, y: 2160, r: 44 }, { x: 5460, y: 2580, r: 44 }, { x: 5560, y: 1520, r: 44 },
            { x: 6580, y: 1880, r: 44 }, { x: 6580, y: 2680, r: 44 }
        ],
        tunnels: [
            { id: 'tun_37_1', ax: 4860, ay: 2380, bx: 3740, by: 2880, label: 'HẦM THOÁT NƯỚC TRẠI SƠN TÂY' }
        ],
        barrels: [
            { id: 'brl37_1', x: 2120, y: 2260 }, { id: 'brl37_2', x: 4460, y: 2060 },
            { id: 'brl37_3', x: 4880, y: 2180 }, { id: 'brl37_4', x: 4540, y: 3320 },
            { id: 'brl37_5', x: 5980, y: 1320 }, { id: 'brl37_6', x: 6160, y: 2240 }
        ],
        cameras: [], lasers: [], breakers: [],
        hostages: [
            { id: 'pow37_1', vipType: 'official', x: 4380, y: 1905, label: '👨‍✈️ PHI CÔNG MỸ #1 (F-4 PHANTOM)' },
            { id: 'pow37_2', vipType: 'official', x: 4840, y: 1905, label: '👨‍✈️ PHI CÔNG MỸ #2 (F-105 THUNDERCHIEF)' },
            { id: 'pow37_3', vipType: 'official', x: 4380, y: 2385, label: '👨‍✈️ PHI CÔNG MỸ #3 (A-6 INTRUDER)' }
        ],
        intels: [
            { id: 'int37_pow', x: 4840, y: 2385, label: 'SỔ DANH SÁCH TÙ BINH PHI CÔNG SƠN TÂY' },
            { id: 'int37_sam', x: 6220, y: 2220, label: 'MẬT MÃ RADAR PHÒNG KHÔNG SAM-2' }
        ],
        c4Targets: [
            { id: 'c4_37_sam', x: 6010, y: 1300, label: 'KHO TÊN LỬA SAM-2 ĐÔNG BẮC' },
            { id: 'c4_37_se',  x: 6060, y: 3200, label: 'KHO ĐẠN PHÁO PHÒNG KHÔNG ĐÔNG NAM' }
        ],
        enemies: [
            { id: 'apc37_1', role: 'apc', x: 2420, y: 2120, hp: 540, visionRange: 295, fov: 1.15, patrol: [{ x: 2420, y: 2120 }, { x: 3120, y: 2120 }], lookAngle: 3.14, name: 'BỌC THÉP BTR-50/PT-76 #1' },
            { id: 'apc37_2', role: 'apc', x: 2680, y: 3180, hp: 540, visionRange: 295, fov: 1.15, patrol: [{ x: 2680, y: 3180 }, { x: 3440, y: 3180 }], lookAngle: 3.14, name: 'BỌC THÉP BTR-50/PT-76 #2' },
            { id: 'apc37_3', role: 'apc', x: 3620, y: 1480, hp: 540, visionRange: 295, fov: 1.15, patrol: [{ x: 3620, y: 1480 }, { x: 4380, y: 1480 }], lookAngle: 3.14, name: 'BỌC THÉP BTR-50/PT-76 #3' },
            { id: 'apc37_4', role: 'apc', x: 3680, y: 2680, hp: 540, visionRange: 295, fov: 1.15, patrol: [{ x: 3680, y: 2680 }, { x: 4460, y: 2680 }], lookAngle: 3.14, name: 'BỌC THÉP BTR-50/PT-76 #4' },
            { id: 'apc37_5', role: 'apc', x: 5240, y: 1980, hp: 540, visionRange: 295, fov: 1.15, patrol: [{ x: 5240, y: 1980 }, { x: 5240, y: 2720 }], lookAngle: 3.14, name: 'BỌC THÉP BTR-50/PT-76 #5' },
            { id: 'apc37_6', role: 'apc', x: 5480, y: 1280, hp: 540, visionRange: 295, fov: 1.15, patrol: [{ x: 5480, y: 1280 }, { x: 6240, y: 1280 }], lookAngle: 3.14, name: 'BỌC THÉP BTR-50/PT-76 #6' },
            { id: 'apc37_7', role: 'apc', x: 5560, y: 3260, hp: 540, visionRange: 295, fov: 1.15, patrol: [{ x: 5560, y: 3260 }, { x: 6360, y: 3260 }], lookAngle: 3.14, name: 'BỌC THÉP BTR-50/PT-76 #7' },
            { id: 'apc37_8', role: 'apc', x: 6120, y: 2180, hp: 540, visionRange: 295, fov: 1.15, patrol: [{ x: 6120, y: 2180 }, { x: 6840, y: 2180 }], lookAngle: 3.14, name: 'BỌC THÉP BTR-50/PT-76 #8' },
            { id: 'apc37_9', role: 'apc', x: 4120, y: 3820, hp: 540, visionRange: 295, fov: 1.15, patrol: [{ x: 4120, y: 3820 }, { x: 4980, y: 3820 }], lookAngle: 3.14, name: 'BỌC THÉP BTR-50/PT-76 #9' },
            { id: 'apc37_10', role: 'apc', x: 3120, y: 1020, hp: 540, visionRange: 295, fov: 1.15, patrol: [{ x: 3120, y: 1020 }, { x: 3980, y: 1020 }], lookAngle: 3.14, name: 'BỌC THÉP BTR-50/PT-76 #10' },
            { id: 'apc37_11', role: 'apc', x: 6680, y: 1520, hp: 540, visionRange: 295, fov: 1.15, patrol: [{ x: 6680, y: 1520 }, { x: 6680, y: 2420 }], lookAngle: 3.14, name: 'BỌC THÉP BTR-50/PT-76 #11' },
            { id: 'apc37_12', role: 'apc', x: 4680, y: 920, hp: 540, visionRange: 295, fov: 1.15, patrol: [{ x: 4680, y: 920 }, { x: 5480, y: 920 }], lookAngle: 3.14, name: 'BỌC THÉP BTR-50/PT-76 #12' },
            { id: 'st37_1', role: 'rifle', x: 1860, y: 2240, hp: 110, visionRange: 210, fov: 1.15, patrol: [{ x: 1860, y: 2240 }, { x: 1795, y: 2195 }], lookAngle: 3.14 },
            { id: 'st37_2', role: 'rifle', x: 1940, y: 2380, hp: 110, visionRange: 210, fov: 1.15, patrol: [{ x: 1940, y: 2380 }, { x: 2005, y: 2335 }], lookAngle: 3.14 },
            { id: 'st37_3', role: 'heavy', x: 2020, y: 2280, hp: 185, visionRange: 210, fov: 1.15, patrol: [{ x: 2020, y: 2280 }, { x: 1955, y: 2325 }], lookAngle: 3.14 },
            { id: 'st37_4', role: 'at', x: 2120, y: 2420, hp: 125, visionRange: 210, fov: 1.15, patrol: [{ x: 2120, y: 2420 }, { x: 2185, y: 2375 }], lookAngle: 3.14 },
            { id: 'st37_5', role: 'sniper', x: 1980, y: 2060, hp: 105, visionRange: 295, fov: 1.15, patrol: [{ x: 1980, y: 2060 }, { x: 1915, y: 2015 }], lookAngle: 3.14 },
            { id: 'st37_6', role: 'officer', x: 2180, y: 2260, hp: 130, visionRange: 235, fov: 1.15, patrol: [{ x: 2180, y: 2260 }, { x: 2245, y: 2305 }], lookAngle: 3.14 },
            { id: 'st37_7', role: 'rifle', x: 1920, y: 3240, hp: 110, visionRange: 210, fov: 1.15, patrol: [{ x: 1920, y: 3240 }, { x: 1855, y: 3195 }], lookAngle: 3.14 },
            { id: 'st37_8', role: 'rifle', x: 2080, y: 3360, hp: 110, visionRange: 210, fov: 1.15, patrol: [{ x: 2080, y: 3360 }, { x: 2145, y: 3315 }], lookAngle: 3.14 },
            { id: 'st37_9', role: 'heavy', x: 2180, y: 3220, hp: 185, visionRange: 210, fov: 1.15, patrol: [{ x: 2180, y: 3220 }, { x: 2115, y: 3265 }], lookAngle: 3.14 },
            { id: 'st37_10', role: 'sniper', x: 2040, y: 3040, hp: 105, visionRange: 295, fov: 1.15, patrol: [{ x: 2040, y: 3040 }, { x: 2105, y: 2995 }], lookAngle: 3.14 },
            { id: 'st37_11', role: 'rifle', x: 2280, y: 1520, hp: 110, visionRange: 210, fov: 1.15, patrol: [{ x: 2280, y: 1520 }, { x: 2215, y: 1475 }], lookAngle: 3.14 },
            { id: 'st37_12', role: 'rifle', x: 2440, y: 1640, hp: 110, visionRange: 210, fov: 1.15, patrol: [{ x: 2440, y: 1640 }, { x: 2505, y: 1685 }], lookAngle: 3.14 },
            { id: 'st37_13', role: 'rifle', x: 2840, y: 1860, hp: 110, visionRange: 210, fov: 1.15, patrol: [{ x: 2840, y: 1860 }, { x: 2775, y: 1815 }], lookAngle: 3.14 },
            { id: 'st37_14', role: 'rifle', x: 3020, y: 1960, hp: 110, visionRange: 210, fov: 1.15, patrol: [{ x: 3020, y: 1960 }, { x: 3085, y: 1915 }], lookAngle: 3.14 },
            { id: 'st37_15', role: 'officer', x: 3160, y: 2140, hp: 130, visionRange: 235, fov: 1.15, patrol: [{ x: 3160, y: 2140 }, { x: 3095, y: 2185 }], lookAngle: 3.14 },
            { id: 'st37_16', role: 'heavy', x: 2980, y: 2380, hp: 185, visionRange: 210, fov: 1.15, patrol: [{ x: 2980, y: 2380 }, { x: 3045, y: 2335 }], lookAngle: 3.14 },
            { id: 'st37_17', role: 'rifle', x: 3240, y: 2560, hp: 110, visionRange: 210, fov: 1.15, patrol: [{ x: 3240, y: 2560 }, { x: 3175, y: 2515 }], lookAngle: 3.14 },
            { id: 'st37_18', role: 'at', x: 3380, y: 2420, hp: 125, visionRange: 210, fov: 1.15, patrol: [{ x: 3380, y: 2420 }, { x: 3445, y: 2465 }], lookAngle: 3.14 },
            { id: 'st37_19', role: 'sniper', x: 3120, y: 2760, hp: 105, visionRange: 295, fov: 1.15, patrol: [{ x: 3120, y: 2760 }, { x: 3055, y: 2715 }], lookAngle: 3.14 },
            { id: 'st37_20', role: 'rifle', x: 2860, y: 2880, hp: 110, visionRange: 210, fov: 1.15, patrol: [{ x: 2860, y: 2880 }, { x: 2925, y: 2835 }], lookAngle: 3.14 },
            { id: 'st37_21', role: 'rifle', x: 3320, y: 1640, hp: 110, visionRange: 210, fov: 1.15, patrol: [{ x: 3320, y: 1640 }, { x: 3255, y: 1685 }], lookAngle: 3.14 },
            { id: 'st37_22', role: 'heavy', x: 3480, y: 1780, hp: 185, visionRange: 210, fov: 1.15, patrol: [{ x: 3480, y: 1780 }, { x: 3545, y: 1735 }], lookAngle: 3.14 },
            { id: 'st37_23', role: 'rifle', x: 3560, y: 1260, hp: 110, visionRange: 210, fov: 1.15, patrol: [{ x: 3560, y: 1260 }, { x: 3495, y: 1215 }], lookAngle: 3.14 },
            { id: 'st37_24', role: 'at', x: 3720, y: 1180, hp: 125, visionRange: 210, fov: 1.15, patrol: [{ x: 3720, y: 1180 }, { x: 3785, y: 1225 }], lookAngle: 3.14 },
            { id: 'st37_25', role: 'rifle', x: 3840, y: 2280, hp: 115, visionRange: 210, fov: 1.15, patrol: [{ x: 3840, y: 2280 }, { x: 3775, y: 2235 }], lookAngle: 3.14 },
            { id: 'st37_26', role: 'rifle', x: 3920, y: 2060, hp: 115, visionRange: 210, fov: 1.15, patrol: [{ x: 3920, y: 2060 }, { x: 3985, y: 2015 }], lookAngle: 3.14 },
            { id: 'st37_27', role: 'sniper', x: 3880, y: 1840, hp: 105, visionRange: 295, fov: 1.15, patrol: [{ x: 3880, y: 1840 }, { x: 3815, y: 1885 }], lookAngle: 3.14 },
            { id: 'st37_28', role: 'officer', x: 3960, y: 2460, hp: 130, visionRange: 235, fov: 1.15, patrol: [{ x: 3960, y: 2460 }, { x: 4025, y: 2415 }], lookAngle: 3.14 },
            { id: 'st37_29', role: 'sniper', x: 4180, y: 1780, hp: 115, visionRange: 295, fov: 1.15, patrol: [{ x: 4180, y: 1780 }, { x: 4115, y: 1735 }], lookAngle: 3.14 },
            { id: 'st37_30', role: 'sniper', x: 5060, y: 1780, hp: 115, visionRange: 295, fov: 1.15, patrol: [{ x: 5060, y: 1780 }, { x: 5125, y: 1825 }], lookAngle: 3.14 },
            { id: 'st37_31', role: 'sniper', x: 4180, y: 2520, hp: 115, visionRange: 295, fov: 1.15, patrol: [{ x: 4180, y: 2520 }, { x: 4115, y: 2475 }], lookAngle: 3.14 },
            { id: 'st37_32', role: 'sniper', x: 5060, y: 2520, hp: 115, visionRange: 295, fov: 1.15, patrol: [{ x: 5060, y: 2520 }, { x: 5125, y: 2475 }], lookAngle: 3.14 },
            { id: 'st37_33', role: 'rifle', x: 4320, y: 1920, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 4320, y: 1920 }, { x: 4255, y: 1965 }], lookAngle: 3.14 },
            { id: 'st37_34', role: 'rifle', x: 4480, y: 1880, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 4480, y: 1880 }, { x: 4545, y: 1835 }], lookAngle: 3.14 },
            { id: 'st37_35', role: 'heavy', x: 4620, y: 1940, hp: 200, visionRange: 210, fov: 1.15, patrol: [{ x: 4620, y: 1940 }, { x: 4555, y: 1895 }], lookAngle: 3.14 },
            { id: 'st37_36', role: 'officer', x: 4780, y: 1880, hp: 140, visionRange: 235, fov: 1.15, patrol: [{ x: 4780, y: 1880 }, { x: 4845, y: 1925 }], lookAngle: 3.14 },
            { id: 'st37_37', role: 'rifle', x: 4940, y: 1960, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 4940, y: 1960 }, { x: 4875, y: 1915 }], lookAngle: 3.14 },
            { id: 'st37_38', role: 'rifle', x: 4340, y: 2160, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 4340, y: 2160 }, { x: 4405, y: 2115 }], lookAngle: 3.14 },
            { id: 'st37_39', role: 'heavy', x: 4580, y: 2140, hp: 200, visionRange: 210, fov: 1.15, patrol: [{ x: 4580, y: 2140 }, { x: 4515, y: 2185 }], lookAngle: 3.14 },
            { id: 'st37_40', role: 'at', x: 4760, y: 2180, hp: 135, visionRange: 210, fov: 1.15, patrol: [{ x: 4760, y: 2180 }, { x: 4825, y: 2135 }], lookAngle: 3.14 },
            { id: 'st37_41', role: 'rifle', x: 4920, y: 2220, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 4920, y: 2220 }, { x: 4855, y: 2175 }], lookAngle: 3.14 },
            { id: 'st37_42', role: 'rifle', x: 4360, y: 2380, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 4360, y: 2380 }, { x: 4425, y: 2425 }], lookAngle: 3.14 },
            { id: 'st37_43', role: 'officer', x: 4620, y: 2380, hp: 140, visionRange: 235, fov: 1.15, patrol: [{ x: 4620, y: 2380 }, { x: 4555, y: 2335 }], lookAngle: 3.14 },
            { id: 'st37_44', role: 'heavy', x: 4880, y: 2420, hp: 200, visionRange: 210, fov: 1.15, patrol: [{ x: 4880, y: 2420 }, { x: 4945, y: 2375 }], lookAngle: 3.14 },
            { id: 'st37_45', role: 'rifle', x: 4520, y: 2040, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 4520, y: 2040 }, { x: 4455, y: 2085 }], lookAngle: 3.14 },
            { id: 'st37_46', role: 'rifle', x: 4720, y: 2060, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 4720, y: 2060 }, { x: 4785, y: 2015 }], lookAngle: 3.14 },
            { id: 'st37_47', role: 'rifle', x: 4460, y: 2280, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 4460, y: 2280 }, { x: 4395, y: 2235 }], lookAngle: 3.14 },
            { id: 'st37_48', role: 'rifle', x: 4820, y: 2280, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 4820, y: 2280 }, { x: 4885, y: 2325 }], lookAngle: 3.14 },
            { id: 'st37_49', role: 'rifle', x: 4320, y: 3260, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 4320, y: 3260 }, { x: 4255, y: 3215 }], lookAngle: 3.14 },
            { id: 'st37_50', role: 'rifle', x: 4480, y: 3340, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 4480, y: 3340 }, { x: 4545, y: 3295 }], lookAngle: 3.14 },
            { id: 'st37_51', role: 'heavy', x: 4620, y: 3280, hp: 195, visionRange: 210, fov: 1.15, patrol: [{ x: 4620, y: 3280 }, { x: 4555, y: 3325 }], lookAngle: 3.14 },
            { id: 'st37_52', role: 'officer', x: 4780, y: 3320, hp: 135, visionRange: 235, fov: 1.15, patrol: [{ x: 4780, y: 3320 }, { x: 4845, y: 3275 }], lookAngle: 3.14 },
            { id: 'st37_53', role: 'at', x: 4920, y: 3260, hp: 130, visionRange: 210, fov: 1.15, patrol: [{ x: 4920, y: 3260 }, { x: 4855, y: 3215 }], lookAngle: 3.14 },
            { id: 'st37_54', role: 'sniper', x: 5080, y: 3220, hp: 110, visionRange: 295, fov: 1.15, patrol: [{ x: 5080, y: 3220 }, { x: 5145, y: 3265 }], lookAngle: 3.14 },
            { id: 'st37_55', role: 'rifle', x: 4380, y: 3520, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 4380, y: 3520 }, { x: 4315, y: 3475 }], lookAngle: 3.14 },
            { id: 'st37_56', role: 'rifle', x: 4560, y: 3560, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 4560, y: 3560 }, { x: 4625, y: 3515 }], lookAngle: 3.14 },
            { id: 'st37_57', role: 'heavy', x: 4740, y: 3540, hp: 195, visionRange: 210, fov: 1.15, patrol: [{ x: 4740, y: 3540 }, { x: 4675, y: 3585 }], lookAngle: 3.14 },
            { id: 'st37_58', role: 'at', x: 4940, y: 3560, hp: 130, visionRange: 210, fov: 1.15, patrol: [{ x: 4940, y: 3560 }, { x: 5005, y: 3515 }], lookAngle: 3.14 },
            { id: 'st37_59', role: 'rifle', x: 5120, y: 3480, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 5120, y: 3480 }, { x: 5055, y: 3435 }], lookAngle: 3.14 },
            { id: 'st37_60', role: 'officer', x: 4640, y: 3420, hp: 135, visionRange: 235, fov: 1.15, patrol: [{ x: 4640, y: 3420 }, { x: 4705, y: 3465 }], lookAngle: 3.14 },
            { id: 'st37_61', role: 'rifle', x: 3920, y: 3340, hp: 115, visionRange: 210, fov: 1.15, patrol: [{ x: 3920, y: 3340 }, { x: 3855, y: 3295 }], lookAngle: 3.14 },
            { id: 'st37_62', role: 'rifle', x: 4080, y: 3460, hp: 115, visionRange: 210, fov: 1.15, patrol: [{ x: 4080, y: 3460 }, { x: 4145, y: 3415 }], lookAngle: 3.14 },
            { id: 'st37_63', role: 'heavy', x: 3760, y: 3420, hp: 190, visionRange: 210, fov: 1.15, patrol: [{ x: 3760, y: 3420 }, { x: 3695, y: 3465 }], lookAngle: 3.14 },
            { id: 'st37_64', role: 'at', x: 3580, y: 3320, hp: 125, visionRange: 210, fov: 1.15, patrol: [{ x: 3580, y: 3320 }, { x: 3645, y: 3275 }], lookAngle: 3.14 },
            { id: 'st37_65', role: 'rifle', x: 4420, y: 1140, hp: 115, visionRange: 210, fov: 1.15, patrol: [{ x: 4420, y: 1140 }, { x: 4355, y: 1095 }], lookAngle: 3.14 },
            { id: 'st37_66', role: 'rifle', x: 4620, y: 1180, hp: 115, visionRange: 210, fov: 1.15, patrol: [{ x: 4620, y: 1180 }, { x: 4685, y: 1225 }], lookAngle: 3.14 },
            { id: 'st37_67', role: 'heavy', x: 4820, y: 1120, hp: 195, visionRange: 210, fov: 1.15, patrol: [{ x: 4820, y: 1120 }, { x: 4755, y: 1075 }], lookAngle: 3.14 },
            { id: 'st37_68', role: 'at', x: 4980, y: 1160, hp: 130, visionRange: 210, fov: 1.15, patrol: [{ x: 4980, y: 1160 }, { x: 5045, y: 1115 }], lookAngle: 3.14 },
            { id: 'st37_69', role: 'sniper', x: 4560, y: 960, hp: 110, visionRange: 295, fov: 1.15, patrol: [{ x: 4560, y: 960 }, { x: 4495, y: 1005 }], lookAngle: 3.14 },
            { id: 'st37_70', role: 'officer', x: 4880, y: 1020, hp: 135, visionRange: 235, fov: 1.15, patrol: [{ x: 4880, y: 1020 }, { x: 4945, y: 975 }], lookAngle: 3.14 },
            { id: 'st37_71', role: 'rifle', x: 5240, y: 1140, hp: 115, visionRange: 210, fov: 1.15, patrol: [{ x: 5240, y: 1140 }, { x: 5175, y: 1095 }], lookAngle: 3.14 },
            { id: 'st37_72', role: 'rifle', x: 5460, y: 1080, hp: 115, visionRange: 210, fov: 1.15, patrol: [{ x: 5460, y: 1080 }, { x: 5525, y: 1125 }], lookAngle: 3.14 },
            { id: 'st37_73', role: 'rifle', x: 5820, y: 1240, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 5820, y: 1240 }, { x: 5755, y: 1195 }], lookAngle: 3.14 },
            { id: 'st37_74', role: 'rifle', x: 6020, y: 1280, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 6020, y: 1280 }, { x: 6085, y: 1235 }], lookAngle: 3.14 },
            { id: 'st37_75', role: 'heavy', x: 6180, y: 1220, hp: 200, visionRange: 210, fov: 1.15, patrol: [{ x: 6180, y: 1220 }, { x: 6115, y: 1265 }], lookAngle: 3.14 },
            { id: 'st37_76', role: 'officer', x: 6360, y: 1260, hp: 140, visionRange: 235, fov: 1.15, patrol: [{ x: 6360, y: 1260 }, { x: 6425, y: 1215 }], lookAngle: 3.14 },
            { id: 'st37_77', role: 'at', x: 5940, y: 1440, hp: 135, visionRange: 210, fov: 1.15, patrol: [{ x: 5940, y: 1440 }, { x: 5875, y: 1395 }], lookAngle: 3.14 },
            { id: 'st37_78', role: 'sniper', x: 6480, y: 1180, hp: 115, visionRange: 295, fov: 1.15, patrol: [{ x: 6480, y: 1180 }, { x: 6545, y: 1225 }], lookAngle: 3.14 },
            { id: 'st37_79', role: 'rifle', x: 6280, y: 1460, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 6280, y: 1460 }, { x: 6215, y: 1415 }], lookAngle: 3.14 },
            { id: 'st37_80', role: 'rifle', x: 5720, y: 1420, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 5720, y: 1420 }, { x: 5785, y: 1375 }], lookAngle: 3.14 },
            { id: 'st37_81', role: 'rifle', x: 5880, y: 2140, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 5880, y: 2140 }, { x: 5815, y: 2185 }], lookAngle: 3.14 },
            { id: 'st37_82', role: 'rifle', x: 6080, y: 2240, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 6080, y: 2240 }, { x: 6145, y: 2195 }], lookAngle: 3.14 },
            { id: 'st37_83', role: 'heavy', x: 6240, y: 2160, hp: 205, visionRange: 210, fov: 1.15, patrol: [{ x: 6240, y: 2160 }, { x: 6175, y: 2115 }], lookAngle: 3.14 },
            { id: 'st37_84', role: 'officer', x: 6420, y: 2220, hp: 140, visionRange: 235, fov: 1.15, patrol: [{ x: 6420, y: 2220 }, { x: 6485, y: 2265 }], lookAngle: 3.14 },
            { id: 'st37_85', role: 'at', x: 5960, y: 2420, hp: 135, visionRange: 210, fov: 1.15, patrol: [{ x: 5960, y: 2420 }, { x: 5895, y: 2375 }], lookAngle: 3.14 },
            { id: 'st37_86', role: 'sniper', x: 6540, y: 2060, hp: 115, visionRange: 295, fov: 1.15, patrol: [{ x: 6540, y: 2060 }, { x: 6605, y: 2015 }], lookAngle: 3.14 },
            { id: 'st37_87', role: 'rifle', x: 6340, y: 2440, hp: 120, visionRange: 210, fov: 1.15, patrol: [{ x: 6340, y: 2440 }, { x: 6275, y: 2485 }], lookAngle: 3.14 },
            { id: 'st37_88', role: 'heavy', x: 6120, y: 2460, hp: 205, visionRange: 210, fov: 1.15, patrol: [{ x: 6120, y: 2460 }, { x: 6185, y: 2415 }], lookAngle: 3.14 },
            { id: 'st37_89', role: 'rifle', x: 5540, y: 2260, hp: 115, visionRange: 210, fov: 1.15, patrol: [{ x: 5540, y: 2260 }, { x: 5475, y: 2215 }], lookAngle: 3.14 },
            { id: 'st37_90', role: 'rifle', x: 5680, y: 2420, hp: 115, visionRange: 210, fov: 1.15, patrol: [{ x: 5680, y: 2420 }, { x: 5745, y: 2465 }], lookAngle: 3.14 },
            { id: 'st37_91', role: 'at', x: 5420, y: 2480, hp: 130, visionRange: 210, fov: 1.15, patrol: [{ x: 5420, y: 2480 }, { x: 5355, y: 2435 }], lookAngle: 3.14 },
            { id: 'st37_92', role: 'sniper', x: 5580, y: 1960, hp: 110, visionRange: 295, fov: 1.15, patrol: [{ x: 5580, y: 1960 }, { x: 5645, y: 1915 }], lookAngle: 3.14 },
            { id: 'st37_93', role: 'rifle', x: 5860, y: 3140, hp: 115, visionRange: 210, fov: 1.15, patrol: [{ x: 5860, y: 3140 }, { x: 5795, y: 3185 }], lookAngle: 3.14 },
            { id: 'st37_94', role: 'rifle', x: 6080, y: 3220, hp: 115, visionRange: 210, fov: 1.15, patrol: [{ x: 6080, y: 3220 }, { x: 6145, y: 3175 }], lookAngle: 3.14 },
            { id: 'st37_95', role: 'heavy', x: 6240, y: 3160, hp: 195, visionRange: 210, fov: 1.15, patrol: [{ x: 6240, y: 3160 }, { x: 6175, y: 3115 }], lookAngle: 3.14 },
            { id: 'st37_96', role: 'officer', x: 6420, y: 3240, hp: 135, visionRange: 235, fov: 1.15, patrol: [{ x: 6420, y: 3240 }, { x: 6485, y: 3285 }], lookAngle: 3.14 },
            { id: 'st37_97', role: 'at', x: 5940, y: 3440, hp: 130, visionRange: 210, fov: 1.15, patrol: [{ x: 5940, y: 3440 }, { x: 5875, y: 3395 }], lookAngle: 3.14 },
            { id: 'st37_98', role: 'sniper', x: 6560, y: 3120, hp: 110, visionRange: 295, fov: 1.15, patrol: [{ x: 6560, y: 3120 }, { x: 6625, y: 3075 }], lookAngle: 3.14 },
            { id: 'st37_99', role: 'rifle', x: 6360, y: 3480, hp: 115, visionRange: 210, fov: 1.15, patrol: [{ x: 6360, y: 3480 }, { x: 6295, y: 3525 }], lookAngle: 3.14 },
            { id: 'st37_100', role: 'rifle', x: 5620, y: 3540, hp: 115, visionRange: 210, fov: 1.15, patrol: [{ x: 5620, y: 3540 }, { x: 5685, y: 3495 }], lookAngle: 3.14 },
            { id: 'st37_101', role: 'rifle', x: 6840, y: 1780, hp: 115, visionRange: 210, fov: 1.15, patrol: [{ x: 6840, y: 1780 }, { x: 6775, y: 1735 }], lookAngle: 3.14 },
            { id: 'st37_102', role: 'rifle', x: 6920, y: 2240, hp: 115, visionRange: 210, fov: 1.15, patrol: [{ x: 6920, y: 2240 }, { x: 6985, y: 2285 }], lookAngle: 3.14 },
            { id: 'st37_103', role: 'heavy', x: 6860, y: 2680, hp: 195, visionRange: 210, fov: 1.15, patrol: [{ x: 6860, y: 2680 }, { x: 6795, y: 2635 }], lookAngle: 3.14 },
            { id: 'st37_104', role: 'at', x: 6740, y: 2940, hp: 130, visionRange: 210, fov: 1.15, patrol: [{ x: 6740, y: 2940 }, { x: 6805, y: 2895 }], lookAngle: 3.14 },
            { id: 'st37_105', role: 'rifle', x: 3440, y: 960, hp: 115, visionRange: 210, fov: 1.15, patrol: [{ x: 3440, y: 960 }, { x: 3375, y: 1005 }], lookAngle: 3.14 },
            { id: 'st37_106', role: 'rifle', x: 3780, y: 940, hp: 115, visionRange: 210, fov: 1.15, patrol: [{ x: 3780, y: 940 }, { x: 3845, y: 895 }], lookAngle: 3.14 },
            { id: 'st37_107', role: 'sniper', x: 4160, y: 920, hp: 110, visionRange: 295, fov: 1.15, patrol: [{ x: 4160, y: 920 }, { x: 4095, y: 875 }], lookAngle: 3.14 },
            { id: 'st37_108', role: 'officer', x: 5180, y: 1520, hp: 135, visionRange: 235, fov: 1.15, patrol: [{ x: 5180, y: 1520 }, { x: 5245, y: 1565 }], lookAngle: 3.14 },
            { id: 'boss_37', role: 'boss', x: 6220, y: 2280, hp: 840, visionRange: 330, fov: 1.35, patrol: [{ x: 6060, y: 2280 }, { x: 6380, y: 2280 }], lookAngle: 3.14, isBoss: true, name: 'CHỈ HUY TRƯỞNG CỤM PHÒNG THỦ SƠN TÂY' }
        ]
                },
    // =========================================================================
    // OP-38 CHIẾN DỊCH BÌNH MINH ANDAMAN — GIẢI CỨU YẾU NHÂN APEC PHUKET 2027 (8000x5000 HƯ CẤU!)
    // =========================================================================
    {
        id: 38,
        code: 'OP-38',
        baseReward: 7500,
        fogOfWar: true,
        requireSquadExtract: true,
        worldW: 8000, worldH: 5000,
        name: 'APEC PHUKET 2027: GIẢI CỨU YẾU NHÂN KHỎI NHÓM KHỦNG BỐ (HƯ CẤU)',
        inspiration: '🌴 Siêu bản đồ bán đảo Phuket 2027 (8000×5000 — RỘNG & KHÓ NHẤT GAME!) • 🏛️ Trung tâm Hội nghị APEC, Khách sạn 5 sao Hồ bơi vô cực, Phố cổ & Bến du thuyền • 💼 Giải cứu 4 Yếu nhân APEC trước gần 140 khủng bố!',
        terrain: 'phuket_apec_2027', terrainLabel: 'Bán Đảo Phuket & Trung Tâm Hội Nghị APEC 2027 — Thái Lan (8000×5000)',
        weather: 'none', difficulty: '★★★★★★★★★★ (CHỐNG KHỦNG BỐ CỰC HẠN)', diffColor: 'text-rose-400',
        briefing: 'KỊCH BẢN HƯ CẤU — CHỐNG KHỦNG BỐ APEC PHUKET 2027 (8000×5000): Một tổ chức khủng bố vũ trang hạng nặng đã đánh úp và phong tỏa toàn bộ khu tổ hợp Hội nghị APEC bên bờ biển Andaman (Phuket, Thái Lan), bắt giữ 4 Yếu nhân cấp cao tại Hội trường APEC, Khách sạn 5 sao Andaman Grand và Trung tâm Báo chí! Xuất phát bí mật tại vịnh đá hẻo lánh Tây Nam (LZ-ANDAMAN): đột nhập qua Phố cổ Phuket và bãi biển Patong, vô hiệu hóa 6 dàn tên lửa phòng không, phá 2 quả bom/trạm phá sóng, thu máy chủ khủng bố, tiêu diệt thủ lĩnh "Bóng Ma Andaman" và giải cứu an toàn cả 4 Yếu nhân về LZ-ANDAMAN!',
        extraction: { x: 1620, y: 4360, r: 170, label: 'BÃI ĐÁP CỨU HỘ VỊNH TÂY NAM (LZ-ANDAMAN)', type: 'heli' },
        squadSpawns: [
            { x: 1520, y: 4300 }, { x: 1600, y: 4260 }, { x: 1680, y: 4300 },
            { x: 1540, y: 4400 }, { x: 1620, y: 4440 }, { x: 1700, y: 4380 }
        ],
        // 6 Mobile Terrorist MANPADS / SAM Batteries protecting Phuket airspace
        samSites: [
            { id: 'sam38_1', x: 2660, y: 1180, label: 'TỔ HỢP SAM BỜ BIỂN BẮC' },
            { id: 'sam38_2', x: 4720, y: 920,  label: 'TỔ HỢP SAM ĐỒI BẮC APEC' },
            { id: 'sam38_3', x: 7040, y: 1020, label: 'TỔ HỢP SAM MŨI ĐÔNG BẮC' },
            { id: 'sam38_4', x: 7160, y: 2480, label: 'TỔ HỢP SAM CỰC ĐÔNG' },
            { id: 'sam38_5', x: 4920, y: 3960, label: 'TỔ HỢP SAM ĐẠI LỘ NAM' },
            { id: 'sam38_6', x: 6780, y: 3780, label: 'TỔ HỢP SAM ĐÔNG NAM' }
        ],
        // 7 Crenellated Zigzag Defense Trenches along coastal road, resort & APEC perimeter!
        trenches: [
            [{ x: 2140, y: 3180 }, { x: 2560, y: 2940 }, { x: 3040, y: 2820 }],
            [{ x: 2240, y: 2180 }, { x: 2680, y: 1960 }, { x: 3160, y: 1860 }],
            [{ x: 3480, y: 1320 }, { x: 4160, y: 1280 }, { x: 4860, y: 1220 }],
            [{ x: 5420, y: 1080 }, { x: 5440, y: 1580 }, { x: 5620, y: 1880 }],
            [{ x: 4680, y: 2680 }, { x: 5360, y: 2680 }, { x: 6040, y: 2580 }],
            [{ x: 5460, y: 3580 }, { x: 6180, y: 3640 }, { x: 6760, y: 3440 }],
            [{ x: 6820, y: 1240 }, { x: 6920, y: 1860 }, { x: 6880, y: 2540 }]
        ],
        mountains: [
            { x: 1860, y: 4720, r: 220, label: 'MŨI ĐÁ TÂY NAM CHE CHẮN' },
            { x: 7420, y: 680,  r: 280, label: 'ĐỒI CÂY NHIỆT ĐỚI ĐÔNG BẮC' },
            { x: 7460, y: 4180, r: 290, label: 'ĐỒI XANH PHUKET ĐÔNG NAM' }
        ],
        floors: [
            // GRAND APEC PHUKET 2027 CONVENTION HALL (NE Flagship)
            { x: 5640, y: 920,  w: 1040, h: 660, color: '#0f4c5c', label: '🏛️ TRUNG TÂM HỘI NGHỊ APEC PHUKET 2027 (HỘI TRƯỜNG CHÍNH)' },
            // 5-STAR ANDAMAN GRAND RESORT (2 Wings flanking the Infinity Pool!)
            { x: 3440, y: 1480, w: 980, h: 240, color: '#9a3412', label: '🏨 KHÁCH SẠN 5 SAO ANDAMAN GRAND — CÁNH BẮC' },
            { x: 3440, y: 2020, w: 980, h: 230, color: '#b45309', label: '🏨 KHÁCH SẠN 5 SAO ANDAMAN GRAND — CÁNH NAM' },
            // INTERNATIONAL MEDIA CENTER & DELEGATE OFFICES
            { x: 4860, y: 2140, w: 620, h: 380, color: '#1e3a8a', label: '📡 TRUNG TÂM BÁO CHÍ QUỐC TẾ & VĂN PHÒNG APEC' },
            // TERRORIST STAGING YARD & POWER STATION (SE)
            { x: 5680, y: 2780, w: 580, h: 260, color: '#3f3f46', label: '🛡️ KHU BẢO AN & CĂN CỨ DÃ CHIẾN KHỦNG BỐ' },
            { x: 5820, y: 3180, w: 560, h: 280, color: '#475569', label: '💣 KHO VŨ KHÍ & TRẠM PHÁ SÓNG KHỦNG BỐ' },
            // OLD TOWN PHUKET SINO-PORTUGUESE SHOPHOUSES & NIGHT MARKET
            { x: 2480, y: 3020, w: 380, h: 210, color: '#c2410c', label: '🛍️ PHỐ CỔ PHUKET — DÃY NHÀ SINO-PORTUGUESE TÂY' },
            { x: 2980, y: 2980, w: 420, h: 220, color: '#0369a1', label: '🏮 CHỢ ĐÊM PHUKET & QUẢNG TRƯỜNG DU LỊCH' },
            { x: 3120, y: 3360, w: 420, h: 210, color: '#a16207', label: '🛍️ PHỐ CỔ PHUKET — KHU THƯƠNG MẠI NAM' },
            // BEACHFRONT MARINA CLUBHOUSE & GATEHOUSE
            { x: 2160, y: 1480, w: 360, h: 220, color: '#0f766e', label: '⛵ NHÀ ĐIỀU HÀNH BẾN DU THUYỀN MARINA' },
            { x: 2180, y: 2240, w: 340, h: 210, color: '#4d7c0f', label: 'TRẠM KIỂM SOÁT BÃI BIỂN PATONG' }
        ],
        vantagePoints: [
            { x: 2340, y: 1590, r: 46, label: '🗼 THÁP QUAN SÁT BẾN DU THUYỀN' },
            { x: 3190, y: 3090, r: 46, label: '🗼 SÂN THƯỢNG PHỐ CỔ PHUKET' },
            { x: 3930, y: 1600, r: 48, label: '🏨 SÂN THƯỢNG KHÁCH SẠN ANDAMAN GRAND' },
            { x: 5170, y: 2330, r: 46, label: '📡 NÓC TRUNG TÂM BÁO CHÍ APEC' },
            { x: 6160, y: 1250, r: 52, label: '🏛️ ĐÀI QUAN SÁT HỘI TRƯỜNG APEC 2027' }
        ],
        walls: [
            ...boxWalls('apec38', 5640, 920, 1040, 660, [{ side: 'left', start: 250, end: 410 }, { side: 'bottom', start: 420, end: 620 }, { side: 'right', start: 260, end: 400 }]),
            ...boxWalls('resN38', 3440, 1480, 980, 240, [{ side: 'bottom', start: 400, end: 580 }, { side: 'left', start: 65, end: 175 }, { side: 'right', start: 65, end: 175 }]),
            ...boxWalls('resS38', 3440, 2020, 980, 230, [{ side: 'top', start: 400, end: 580 }, { side: 'bottom', start: 400, end: 580 }]),
            ...boxWalls('med38', 4860, 2140, 620, 380, [{ side: 'top', start: 220, end: 400 }, { side: 'bottom', start: 220, end: 400 }, { side: 'left', start: 120, end: 260 }]),
            ...boxWalls('stg38', 5680, 2780, 580, 260, [{ side: 'top', start: 210, end: 370 }, { side: 'left', start: 70, end: 190 }]),
            ...boxWalls('wep38', 5820, 3180, 560, 280, [{ side: 'top', start: 200, end: 360 }, { side: 'bottom', start: 200, end: 360 }]),
            ...boxWalls('ot1_38', 2480, 3020, 380, 210, [{ side: 'top', start: 120, end: 260 }, { side: 'right', start: 55, end: 155 }]),
            ...boxWalls('ot2_38', 2980, 2980, 420, 220, [{ side: 'top', start: 140, end: 280 }, { side: 'bottom', start: 140, end: 280 }]),
            ...boxWalls('mar38', 2160, 1480, 360, 220, [{ side: 'bottom', start: 110, end: 250 }, { side: 'right', start: 55, end: 165 }]),
            { id: 'sb38_1', x1: 2340, y1: 3260, x2: 2560, y2: 3260, type: 'sandbag' },
            { id: 'sb38_2', x1: 3560, y1: 1860, x2: 3820, y2: 1860, type: 'sandbag' },
            { id: 'sb38_3', x1: 5480, y1: 1160, x2: 5480, y2: 1440, type: 'sandbag' },
            { id: 'sb38_4', x1: 5980, y1: 1740, x2: 6320, y2: 1740, type: 'sandbag' }
        ],
        coverZones: [
            { x: 1880, y: 4040, r: 66, style: 'bush' }, { x: 3180, y: 2340, r: 66, style: 'bush' },
            { x: 3920, y: 2480, r: 64, style: 'bush' }, { x: 4620, y: 1960, r: 64, style: 'bush' },
            { x: 4840, y: 1580, r: 62, style: 'bush' }, { x: 5480, y: 1960, r: 64, style: 'bush' },
            { x: 5560, y: 2540, r: 62, style: 'bush' }, { x: 6440, y: 2160, r: 64, style: 'bush' }
        ],
        trees: [
            { x: 1760, y: 4080, r: 44 }, { x: 1980, y: 3820, r: 44 }, { x: 1960, y: 3360, r: 44 },
            { x: 1980, y: 2740, r: 44 }, { x: 1960, y: 1960, r: 44 }, { x: 2780, y: 2520, r: 46 },
            { x: 3260, y: 1940, r: 44 }, { x: 3640, y: 2540, r: 44 }, { x: 4540, y: 1620, r: 44 },
            { x: 4640, y: 2340, r: 44 }, { x: 5280, y: 1680, r: 44 }, { x: 5580, y: 2180, r: 46 },
            { x: 6680, y: 2040, r: 44 }, { x: 6560, y: 2680, r: 44 }, { x: 4380, y: 3340, r: 44 },
            { x: 5140, y: 3260, r: 44 }
        ],
        tunnels: [
            { id: 'tun_38_apec', ax: 4340, ay: 1620, bx: 5760, by: 1460, label: 'HẦM KỸ THUẬT RESORT ↔ HỘI NGHỊ APEC' },
            { id: 'tun_38_town', ax: 3320, ay: 3120, bx: 4960, by: 2440, label: 'HẦM CỐNG PHỐ CỔ ↔ TRUNG TÂM BÁO CHÍ' }
        ],
        barrels: [
            { id: 'brl38_1', x: 2820, y: 3120 }, { id: 'brl38_2', x: 3740, y: 1860 },
            { id: 'brl38_3', x: 5080, y: 2340 }, { id: 'brl38_4', x: 5980, y: 2920 },
            { id: 'brl38_5', x: 5940, y: 1180 }, { id: 'brl38_6', x: 6420, y: 1220 }
        ],
        cameras: [
            { id: 'cam38_1', x: 5640, y: 920,  baseAngle: Math.PI * 0.75, sweepArc: 1.35, sweepSpeed: 0.7, range: 265, fov: 0.72 },
            { id: 'cam38_2', x: 6680, y: 1580, baseAngle: Math.PI * 0.25, sweepArc: 1.35, sweepSpeed: 0.7, range: 265, fov: 0.72 },
            { id: 'cam38_3', x: 3440, y: 1480, baseAngle: Math.PI * 0.75, sweepArc: 1.25, sweepSpeed: 0.65, range: 250, fov: 0.7 },
            { id: 'cam38_4', x: 4860, y: 2140, baseAngle: Math.PI,        sweepArc: 1.25, sweepSpeed: 0.65, range: 250, fov: 0.7 }
        ],
        lasers: [
            { id: 'las38_1', x1: 5640, y1: 1170, x2: 5640, y2: 1330, zone: 'apec' },
            { id: 'las38_2', x1: 6060, y1: 1580, x2: 6260, y2: 1580, zone: 'apec' },
            { id: 'las38_3', x1: 4860, y1: 2260, x2: 4860, y2: 2400, zone: 'media' }
        ],
        breakers: [
            { id: 'brk38_1', x: 5520, y: 1440, required: false, zone: 'apec',  label: 'TRẠM ĐIỆN HỘI TRƯỜNG APEC' },
            { id: 'brk38_2', x: 4760, y: 2440, required: false, zone: 'media', label: 'CẦU DAO TRUNG TÂM BÁO CHÍ' }
        ],
        hostages: [
            { id: 'vip38_1', vipType: 'official', x: 6120, y: 1160, label: '👨‍💼 TRƯỞNG ĐOÀN CẤP CAO APEC #1' },
            { id: 'vip38_2', vipType: 'official', x: 6440, y: 1380, label: '👩‍💼 TRƯỞNG ĐOÀN CẤP CAO APEC #2' },
            { id: 'vip38_3', vipType: 'official', x: 3940, y: 1600, label: '👨‍💼 BỘ TRƯỞNG NGOẠI GIAO APEC' },
            { id: 'vip38_4', vipType: 'official', x: 5180, y: 2340, label: '👩‍💼 TỔNG THƯ KÝ HỘI NGHỊ APEC' }
        ],
        intels: [
            { id: 'int38_srv', x: 5060, y: 2240, label: 'MÁY CHỦ KẾ HOẠCH KHỦNG BỐ APEC 2027' }
        ],
        c4Targets: [
            { id: 'c4_38_bomb', x: 5860, y: 1120, label: 'BOM HẸN GIỜ HỘI TRƯỜNG APEC' },
            { id: 'c4_38_jam',  x: 6100, y: 3320, label: 'TRẠM PHÁ SÓNG & KHO VŨ KHÍ KHỦNG BỐ' }
        ],
        enemies: [
            { id: 'apc38_1', role: 'apc', x: 2640, y: 3680, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 2640, y: 3680 }, { x: 3360, y: 3680 }], lookAngle: 2.5, name: 'XE BỌC THÉP KHỦNG BỐ #1' },
            { id: 'apc38_2', role: 'apc', x: 2280, y: 2680, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 2280, y: 2680 }, { x: 2280, y: 1980 }], lookAngle: 2.5, name: 'XE BỌC THÉP KHỦNG BỐ #2' },
            { id: 'apc38_3', role: 'apc', x: 3140, y: 2620, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 3140, y: 2620 }, { x: 3860, y: 2620 }], lookAngle: 2.5, name: 'XE BỌC THÉP KHỦNG BỐ #3' },
            { id: 'apc38_4', role: 'apc', x: 3620, y: 1260, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 3620, y: 1260 }, { x: 4380, y: 1260 }], lookAngle: 2.5, name: 'XE BỌC THÉP KHỦNG BỐ #4' },
            { id: 'apc38_5', role: 'apc', x: 4640, y: 1780, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 4640, y: 1780 }, { x: 4640, y: 2480 }], lookAngle: 2.5, name: 'XE BỌC THÉP KHỦNG BỐ #5' },
            { id: 'apc38_6', role: 'apc', x: 4380, y: 2880, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 4380, y: 2880 }, { x: 5180, y: 2880 }], lookAngle: 2.5, name: 'XE BỌC THÉP KHỦNG BỐ #6' },
            { id: 'apc38_7', role: 'apc', x: 5280, y: 1840, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 5280, y: 1840 }, { x: 5980, y: 1840 }], lookAngle: 2.5, name: 'XE BỌC THÉP KHỦNG BỐ #7' },
            { id: 'apc38_8', role: 'apc', x: 5520, y: 820, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 5520, y: 820 }, { x: 6380, y: 820 }], lookAngle: 2.5, name: 'XE BỌC THÉP KHỦNG BỐ #8' },
            { id: 'apc38_9', role: 'apc', x: 6840, y: 1460, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 6840, y: 1460 }, { x: 6840, y: 2240 }], lookAngle: 2.5, name: 'XE BỌC THÉP KHỦNG BỐ #9' },
            { id: 'apc38_10', role: 'apc', x: 6360, y: 2380, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 6360, y: 2380 }, { x: 6980, y: 2380 }], lookAngle: 2.5, name: 'XE BỌC THÉP KHỦNG BỐ #10' },
            { id: 'apc38_11', role: 'apc', x: 5480, y: 3420, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 5480, y: 3420 }, { x: 6340, y: 3420 }], lookAngle: 2.5, name: 'XE BỌC THÉP KHỦNG BỐ #11' },
            { id: 'apc38_12', role: 'apc', x: 6680, y: 3180, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 6680, y: 3180 }, { x: 6680, y: 3860 }], lookAngle: 2.5, name: 'XE BỌC THÉP KHỦNG BỐ #12' },
            { id: 'apc38_13', role: 'apc', x: 4240, y: 3920, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 4240, y: 3920 }, { x: 5120, y: 3920 }], lookAngle: 2.5, name: 'XE BỌC THÉP KHỦNG BỐ #13' },
            { id: 'apc38_14', role: 'apc', x: 2620, y: 1460, hp: 580, visionRange: 315, fov: 1.15, patrol: [{ x: 2620, y: 1460 }, { x: 3240, y: 1460 }], lookAngle: 2.5, name: 'XE BỌC THÉP KHỦNG BỐ #14' },
            { id: 'tur38_1', role: 'turret', x: 2340, y: 3380, hp: 330, visionRange: 335, fov: 1.35, patrol: [{ x: 2340, y: 3380 }], lookAngle: 2.4, name: 'Ụ SÚNG TỰ ĐỘNG #1' },
            { id: 'tur38_2', role: 'turret', x: 2420, y: 2240, hp: 330, visionRange: 335, fov: 1.35, patrol: [{ x: 2420, y: 2240 }], lookAngle: 2.8, name: 'Ụ SÚNG TỰ ĐỘNG #2' },
            { id: 'tur38_3', role: 'turret', x: 3340, y: 1520, hp: 330, visionRange: 335, fov: 1.35, patrol: [{ x: 3340, y: 1520 }], lookAngle: 2.5, name: 'Ụ SÚNG TỰ ĐỘNG #3' },
            { id: 'tur38_4', role: 'turret', x: 4460, y: 1340, hp: 330, visionRange: 335, fov: 1.35, patrol: [{ x: 4460, y: 1340 }], lookAngle: 2.2, name: 'Ụ SÚNG TỰ ĐỘNG #4' },
            { id: 'tur38_5', role: 'turret', x: 5480, y: 1080, hp: 330, visionRange: 335, fov: 1.35, patrol: [{ x: 5480, y: 1080 }], lookAngle: 2.6, name: 'Ụ SÚNG TỰ ĐỘNG #5' },
            { id: 'tur38_6', role: 'turret', x: 6740, y: 1180, hp: 330, visionRange: 335, fov: 1.35, patrol: [{ x: 6740, y: 1180 }], lookAngle: 0.7, name: 'Ụ SÚNG TỰ ĐỘNG #6' },
            { id: 'tur38_7', role: 'turret', x: 5680, y: 1780, hp: 330, visionRange: 335, fov: 1.35, patrol: [{ x: 5680, y: 1780 }], lookAngle: 1.8, name: 'Ụ SÚNG TỰ ĐỘNG #7' },
            { id: 'tur38_8', role: 'turret', x: 4780, y: 2280, hp: 330, visionRange: 335, fov: 1.35, patrol: [{ x: 4780, y: 2280 }], lookAngle: 2.4, name: 'Ụ SÚNG TỰ ĐỘNG #8' },
            { id: 'tur38_9', role: 'turret', x: 5520, y: 2940, hp: 330, visionRange: 335, fov: 1.35, patrol: [{ x: 5520, y: 2940 }], lookAngle: 2.3, name: 'Ụ SÚNG TỰ ĐỘNG #9' },
            { id: 'tur38_10', role: 'turret', x: 6540, y: 2820, hp: 330, visionRange: 335, fov: 1.35, patrol: [{ x: 6540, y: 2820 }], lookAngle: 1.2, name: 'Ụ SÚNG TỰ ĐỘNG #10' },
            { id: 'dog38_1', role: 'robodog', x: 2680, y: 3260, hp: 240, visionRange: 275, fov: 1.4, patrol: [{ x: 2680, y: 3260 }, { x: 3080, y: 3260 }], lookAngle: 2.3, name: 'CHÓ ROBOT AN NINH #1' },
            { id: 'dog38_2', role: 'robodog', x: 2540, y: 1860, hp: 240, visionRange: 275, fov: 1.4, patrol: [{ x: 2540, y: 1860 }, { x: 2940, y: 1860 }], lookAngle: 2.3, name: 'CHÓ ROBOT AN NINH #2' },
            { id: 'dog38_3', role: 'robodog', x: 3680, y: 2340, hp: 240, visionRange: 275, fov: 1.4, patrol: [{ x: 3680, y: 2340 }, { x: 4160, y: 2340 }], lookAngle: 2.3, name: 'CHÓ ROBOT AN NINH #3' },
            { id: 'dog38_4', role: 'robodog', x: 4580, y: 1540, hp: 240, visionRange: 275, fov: 1.4, patrol: [{ x: 4580, y: 1540 }, { x: 4980, y: 1540 }], lookAngle: 2.3, name: 'CHÓ ROBOT AN NINH #4' },
            { id: 'dog38_5', role: 'robodog', x: 5460, y: 1460, hp: 240, visionRange: 275, fov: 1.4, patrol: [{ x: 5460, y: 1460 }, { x: 5460, y: 1860 }], lookAngle: 2.3, name: 'CHÓ ROBOT AN NINH #5' },
            { id: 'dog38_6', role: 'robodog', x: 6680, y: 1680, hp: 240, visionRange: 275, fov: 1.4, patrol: [{ x: 6680, y: 1680 }, { x: 6680, y: 2120 }], lookAngle: 2.3, name: 'CHÓ ROBOT AN NINH #6' },
            { id: 'dog38_7', role: 'robodog', x: 5260, y: 2660, hp: 240, visionRange: 275, fov: 1.4, patrol: [{ x: 5260, y: 2660 }, { x: 5760, y: 2660 }], lookAngle: 2.3, name: 'CHÓ ROBOT AN NINH #7' },
            { id: 'dog38_8', role: 'robodog', x: 6160, y: 2620, hp: 240, visionRange: 275, fov: 1.4, patrol: [{ x: 6160, y: 2620 }, { x: 6560, y: 2620 }], lookAngle: 2.3, name: 'CHÓ ROBOT AN NINH #8' },
            { id: 'dog38_9', role: 'robodog', x: 4820, y: 3440, hp: 240, visionRange: 275, fov: 1.4, patrol: [{ x: 4820, y: 3440 }, { x: 5320, y: 3440 }], lookAngle: 2.3, name: 'CHÓ ROBOT AN NINH #9' },
            { id: 'dog38_10', role: 'robodog', x: 3840, y: 3380, hp: 240, visionRange: 275, fov: 1.4, patrol: [{ x: 3840, y: 3380 }, { x: 4280, y: 3380 }], lookAngle: 2.3, name: 'CHÓ ROBOT AN NINH #10' },
            { id: 'ter38_1', role: 'rifle', x: 2520, y: 3120, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 2520, y: 3120 }, { x: 2455, y: 3075 }], lookAngle: 2.4 },
            { id: 'ter38_2', role: 'rifle', x: 2740, y: 3040, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 2740, y: 3040 }, { x: 2805, y: 2995 }], lookAngle: 2.4 },
            { id: 'ter38_3', role: 'heavy', x: 2880, y: 3180, hp: 195, visionRange: 220, fov: 1.15, patrol: [{ x: 2880, y: 3180 }, { x: 2815, y: 3225 }], lookAngle: 2.4 },
            { id: 'ter38_4', role: 'officer', x: 2680, y: 3340, hp: 135, visionRange: 245, fov: 1.15, patrol: [{ x: 2680, y: 3340 }, { x: 2745, y: 3295 }], lookAngle: 2.4 },
            { id: 'ter38_5', role: 'at', x: 3060, y: 3120, hp: 130, visionRange: 220, fov: 1.15, patrol: [{ x: 3060, y: 3120 }, { x: 2995, y: 3075 }], lookAngle: 2.4 },
            { id: 'ter38_6', role: 'sniper', x: 2940, y: 2940, hp: 110, visionRange: 315, fov: 1.15, patrol: [{ x: 2940, y: 2940 }, { x: 3005, y: 2985 }], lookAngle: 2.4 },
            { id: 'ter38_7', role: 'rifle', x: 3240, y: 3260, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 3240, y: 3260 }, { x: 3175, y: 3215 }], lookAngle: 2.4 },
            { id: 'ter38_8', role: 'rifle', x: 3420, y: 3080, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 3420, y: 3080 }, { x: 3485, y: 3035 }], lookAngle: 2.4 },
            { id: 'ter38_9', role: 'heavy', x: 3540, y: 3240, hp: 195, visionRange: 220, fov: 1.15, patrol: [{ x: 3540, y: 3240 }, { x: 3475, y: 3285 }], lookAngle: 2.4 },
            { id: 'ter38_10', role: 'at', x: 3320, y: 3480, hp: 130, visionRange: 220, fov: 1.15, patrol: [{ x: 3320, y: 3480 }, { x: 3385, y: 3435 }], lookAngle: 2.4 },
            { id: 'ter38_11', role: 'rifle', x: 3080, y: 3540, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 3080, y: 3540 }, { x: 3015, y: 3495 }], lookAngle: 2.4 },
            { id: 'ter38_12', role: 'sniper', x: 3620, y: 3520, hp: 110, visionRange: 315, fov: 1.15, patrol: [{ x: 3620, y: 3520 }, { x: 3685, y: 3565 }], lookAngle: 2.4 },
            { id: 'ter38_13', role: 'rifle', x: 2460, y: 3520, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 2460, y: 3520 }, { x: 2395, y: 3475 }], lookAngle: 2.4 },
            { id: 'ter38_14', role: 'officer', x: 3480, y: 2960, hp: 135, visionRange: 245, fov: 1.15, patrol: [{ x: 3480, y: 2960 }, { x: 3545, y: 2915 }], lookAngle: 2.4 },
            { id: 'ter38_15', role: 'rifle', x: 3780, y: 3140, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 3780, y: 3140 }, { x: 3715, y: 3185 }], lookAngle: 2.4 },
            { id: 'ter38_16', role: 'rifle', x: 3960, y: 3280, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 3960, y: 3280 }, { x: 4025, y: 3235 }], lookAngle: 2.4 },
            { id: 'ter38_17', role: 'rifle', x: 2140, y: 2920, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 2140, y: 2920 }, { x: 2075, y: 2875 }], lookAngle: 2.4 },
            { id: 'ter38_18', role: 'rifle', x: 2180, y: 2480, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 2180, y: 2480 }, { x: 2245, y: 2525 }], lookAngle: 2.4 },
            { id: 'ter38_19', role: 'sniper', x: 2120, y: 2140, hp: 110, visionRange: 315, fov: 1.15, patrol: [{ x: 2120, y: 2140 }, { x: 2055, y: 2095 }], lookAngle: 2.4 },
            { id: 'ter38_20', role: 'heavy', x: 2260, y: 1780, hp: 195, visionRange: 220, fov: 1.15, patrol: [{ x: 2260, y: 1780 }, { x: 2325, y: 1735 }], lookAngle: 2.4 },
            { id: 'ter38_21', role: 'at', x: 2380, y: 1520, hp: 130, visionRange: 220, fov: 1.15, patrol: [{ x: 2380, y: 1520 }, { x: 2315, y: 1565 }], lookAngle: 2.4 },
            { id: 'ter38_22', role: 'rifle', x: 2480, y: 1320, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 2480, y: 1320 }, { x: 2545, y: 1275 }], lookAngle: 2.4 },
            { id: 'ter38_23', role: 'officer', x: 2280, y: 2320, hp: 135, visionRange: 245, fov: 1.15, patrol: [{ x: 2280, y: 2320 }, { x: 2215, y: 2275 }], lookAngle: 2.4 },
            { id: 'ter38_24', role: 'rifle', x: 2640, y: 2380, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 2640, y: 2380 }, { x: 2705, y: 2425 }], lookAngle: 2.4 },
            { id: 'ter38_25', role: 'rifle', x: 2860, y: 2140, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 2860, y: 2140 }, { x: 2795, y: 2095 }], lookAngle: 2.4 },
            { id: 'ter38_26', role: 'heavy', x: 2980, y: 1760, hp: 195, visionRange: 220, fov: 1.15, patrol: [{ x: 2980, y: 1760 }, { x: 3045, y: 1715 }], lookAngle: 2.4 },
            { id: 'ter38_27', role: 'sniper', x: 2840, y: 1360, hp: 110, visionRange: 315, fov: 1.15, patrol: [{ x: 2840, y: 1360 }, { x: 2775, y: 1405 }], lookAngle: 2.4 },
            { id: 'ter38_28', role: 'rifle', x: 3160, y: 1680, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 3160, y: 1680 }, { x: 3225, y: 1635 }], lookAngle: 2.4 },
            { id: 'ter38_29', role: 'rifle', x: 3520, y: 1620, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 3520, y: 1620 }, { x: 3455, y: 1575 }], lookAngle: 2.4 },
            { id: 'ter38_30', role: 'rifle', x: 3720, y: 1580, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 3720, y: 1580 }, { x: 3785, y: 1625 }], lookAngle: 2.4 },
            { id: 'ter38_31', role: 'heavy', x: 3860, y: 1680, hp: 205, visionRange: 220, fov: 1.15, patrol: [{ x: 3860, y: 1680 }, { x: 3795, y: 1635 }], lookAngle: 2.4 },
            { id: 'ter38_32', role: 'officer', x: 4080, y: 1620, hp: 140, visionRange: 245, fov: 1.15, patrol: [{ x: 4080, y: 1620 }, { x: 4145, y: 1575 }], lookAngle: 2.4 },
            { id: 'ter38_33', role: 'at', x: 3540, y: 1940, hp: 135, visionRange: 220, fov: 1.15, patrol: [{ x: 3540, y: 1940 }, { x: 3475, y: 1985 }], lookAngle: 2.4 },
            { id: 'ter38_34', role: 'sniper', x: 4320, y: 1560, hp: 115, visionRange: 315, fov: 1.15, patrol: [{ x: 4320, y: 1560 }, { x: 4385, y: 1515 }], lookAngle: 2.4 },
            { id: 'ter38_35', role: 'rifle', x: 3760, y: 2060, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 3760, y: 2060 }, { x: 3695, y: 2015 }], lookAngle: 2.4 },
            { id: 'ter38_36', role: 'heavy', x: 4040, y: 2080, hp: 205, visionRange: 220, fov: 1.15, patrol: [{ x: 4040, y: 2080 }, { x: 4105, y: 2125 }], lookAngle: 2.4 },
            { id: 'ter38_37', role: 'rifle', x: 4280, y: 1960, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 4280, y: 1960 }, { x: 4215, y: 1915 }], lookAngle: 2.4 },
            { id: 'ter38_38', role: 'officer', x: 3920, y: 1840, hp: 140, visionRange: 245, fov: 1.15, patrol: [{ x: 3920, y: 1840 }, { x: 3985, y: 1795 }], lookAngle: 2.4 },
            { id: 'ter38_39', role: 'rifle', x: 3640, y: 2180, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 3640, y: 2180 }, { x: 3575, y: 2225 }], lookAngle: 2.4 },
            { id: 'ter38_40', role: 'at', x: 4220, y: 2220, hp: 135, visionRange: 220, fov: 1.15, patrol: [{ x: 4220, y: 2220 }, { x: 4285, y: 2175 }], lookAngle: 2.4 },
            { id: 'ter38_41', role: 'rifle', x: 4460, y: 1860, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 4460, y: 1860 }, { x: 4395, y: 1815 }], lookAngle: 2.4 },
            { id: 'ter38_42', role: 'sniper', x: 3440, y: 2140, hp: 115, visionRange: 315, fov: 1.15, patrol: [{ x: 3440, y: 2140 }, { x: 3505, y: 2185 }], lookAngle: 2.4 },
            { id: 'ter38_43', role: 'rifle', x: 3880, y: 1420, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 3880, y: 1420 }, { x: 3815, y: 1375 }], lookAngle: 2.4 },
            { id: 'ter38_44', role: 'heavy', x: 4180, y: 1420, hp: 205, visionRange: 220, fov: 1.15, patrol: [{ x: 4180, y: 1420 }, { x: 4245, y: 1375 }], lookAngle: 2.4 },
            { id: 'ter38_45', role: 'rifle', x: 4940, y: 2220, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 4940, y: 2220 }, { x: 4875, y: 2265 }], lookAngle: 2.4 },
            { id: 'ter38_46', role: 'rifle', x: 5120, y: 2180, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 5120, y: 2180 }, { x: 5185, y: 2135 }], lookAngle: 2.4 },
            { id: 'ter38_47', role: 'heavy', x: 5280, y: 2260, hp: 205, visionRange: 220, fov: 1.15, patrol: [{ x: 5280, y: 2260 }, { x: 5215, y: 2215 }], lookAngle: 2.4 },
            { id: 'ter38_48', role: 'officer', x: 5380, y: 2380, hp: 140, visionRange: 245, fov: 1.15, patrol: [{ x: 5380, y: 2380 }, { x: 5445, y: 2425 }], lookAngle: 2.4 },
            { id: 'ter38_49', role: 'at', x: 4920, y: 2480, hp: 135, visionRange: 220, fov: 1.15, patrol: [{ x: 4920, y: 2480 }, { x: 4855, y: 2435 }], lookAngle: 2.4 },
            { id: 'ter38_50', role: 'sniper', x: 5440, y: 2160, hp: 115, visionRange: 315, fov: 1.15, patrol: [{ x: 5440, y: 2160 }, { x: 5505, y: 2115 }], lookAngle: 2.4 },
            { id: 'ter38_51', role: 'rifle', x: 5060, y: 2460, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 5060, y: 2460 }, { x: 4995, y: 2505 }], lookAngle: 2.4 },
            { id: 'ter38_52', role: 'rifle', x: 5240, y: 2480, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 5240, y: 2480 }, { x: 5305, y: 2435 }], lookAngle: 2.4 },
            { id: 'ter38_53', role: 'rifle', x: 4740, y: 2580, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 4740, y: 2580 }, { x: 4675, y: 2535 }], lookAngle: 2.4 },
            { id: 'ter38_54', role: 'heavy', x: 4980, y: 2740, hp: 205, visionRange: 220, fov: 1.15, patrol: [{ x: 4980, y: 2740 }, { x: 5045, y: 2785 }], lookAngle: 2.4 },
            { id: 'ter38_55', role: 'at', x: 5340, y: 2760, hp: 135, visionRange: 220, fov: 1.15, patrol: [{ x: 5340, y: 2760 }, { x: 5275, y: 2715 }], lookAngle: 2.4 },
            { id: 'ter38_56', role: 'rifle', x: 4560, y: 2680, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 4560, y: 2680 }, { x: 4625, y: 2635 }], lookAngle: 2.4 },
            { id: 'ter38_57', role: 'rifle', x: 5720, y: 2820, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 5720, y: 2820 }, { x: 5655, y: 2865 }], lookAngle: 2.4 },
            { id: 'ter38_58', role: 'rifle', x: 5940, y: 2860, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 5940, y: 2860 }, { x: 6005, y: 2815 }], lookAngle: 2.4 },
            { id: 'ter38_59', role: 'heavy', x: 6120, y: 2940, hp: 205, visionRange: 220, fov: 1.15, patrol: [{ x: 6120, y: 2940 }, { x: 6055, y: 2895 }], lookAngle: 2.4 },
            { id: 'ter38_60', role: 'officer', x: 6280, y: 2880, hp: 140, visionRange: 245, fov: 1.15, patrol: [{ x: 6280, y: 2880 }, { x: 6345, y: 2925 }], lookAngle: 2.4 },
            { id: 'ter38_61', role: 'at', x: 5780, y: 3160, hp: 135, visionRange: 220, fov: 1.15, patrol: [{ x: 5780, y: 3160 }, { x: 5715, y: 3115 }], lookAngle: 2.4 },
            { id: 'ter38_62', role: 'sniper', x: 6480, y: 2840, hp: 115, visionRange: 315, fov: 1.15, patrol: [{ x: 6480, y: 2840 }, { x: 6545, y: 2795 }], lookAngle: 2.4 },
            { id: 'ter38_63', role: 'rifle', x: 5980, y: 3260, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 5980, y: 3260 }, { x: 5915, y: 3305 }], lookAngle: 2.4 },
            { id: 'ter38_64', role: 'heavy', x: 6240, y: 3220, hp: 205, visionRange: 220, fov: 1.15, patrol: [{ x: 6240, y: 3220 }, { x: 6305, y: 3175 }], lookAngle: 2.4 },
            { id: 'ter38_65', role: 'rifle', x: 6460, y: 3140, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 6460, y: 3140 }, { x: 6395, y: 3095 }], lookAngle: 2.4 },
            { id: 'ter38_66', role: 'at', x: 6320, y: 3480, hp: 135, visionRange: 220, fov: 1.15, patrol: [{ x: 6320, y: 3480 }, { x: 6385, y: 3525 }], lookAngle: 2.4 },
            { id: 'ter38_67', role: 'rifle', x: 5840, y: 3520, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 5840, y: 3520 }, { x: 5775, y: 3475 }], lookAngle: 2.4 },
            { id: 'ter38_68', role: 'officer', x: 6140, y: 3440, hp: 140, visionRange: 245, fov: 1.15, patrol: [{ x: 6140, y: 3440 }, { x: 6205, y: 3395 }], lookAngle: 2.4 },
            { id: 'ter38_69', role: 'rifle', x: 5440, y: 3180, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 5440, y: 3180 }, { x: 5375, y: 3225 }], lookAngle: 2.4 },
            { id: 'ter38_70', role: 'sniper', x: 5260, y: 3620, hp: 115, visionRange: 315, fov: 1.15, patrol: [{ x: 5260, y: 3620 }, { x: 5325, y: 3575 }], lookAngle: 2.4 },
            { id: 'ter38_71', role: 'heavy', x: 5680, y: 3680, hp: 205, visionRange: 220, fov: 1.15, patrol: [{ x: 5680, y: 3680 }, { x: 5615, y: 3635 }], lookAngle: 2.4 },
            { id: 'ter38_72', role: 'rifle', x: 6740, y: 2960, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 6740, y: 2960 }, { x: 6805, y: 3005 }], lookAngle: 2.4 },
            { id: 'ter38_73', role: 'rifle', x: 5680, y: 1020, hp: 125, visionRange: 220, fov: 1.15, patrol: [{ x: 5680, y: 1020 }, { x: 5615, y: 975 }], lookAngle: 2.4 },
            { id: 'ter38_74', role: 'rifle', x: 5840, y: 980, hp: 125, visionRange: 220, fov: 1.15, patrol: [{ x: 5840, y: 980 }, { x: 5905, y: 935 }], lookAngle: 2.4 },
            { id: 'ter38_75', role: 'heavy', x: 6020, y: 1040, hp: 215, visionRange: 220, fov: 1.15, patrol: [{ x: 6020, y: 1040 }, { x: 5955, y: 1085 }], lookAngle: 2.4 },
            { id: 'ter38_76', role: 'officer', x: 6180, y: 980, hp: 145, visionRange: 245, fov: 1.15, patrol: [{ x: 6180, y: 980 }, { x: 6245, y: 935 }], lookAngle: 2.4 },
            { id: 'ter38_77', role: 'rifle', x: 6360, y: 1020, hp: 125, visionRange: 220, fov: 1.15, patrol: [{ x: 6360, y: 1020 }, { x: 6295, y: 975 }], lookAngle: 2.4 },
            { id: 'ter38_78', role: 'heavy', x: 6540, y: 1060, hp: 215, visionRange: 220, fov: 1.15, patrol: [{ x: 6540, y: 1060 }, { x: 6605, y: 1105 }], lookAngle: 2.4 },
            { id: 'ter38_79', role: 'sniper', x: 6640, y: 940, hp: 120, visionRange: 315, fov: 1.15, patrol: [{ x: 6640, y: 940 }, { x: 6575, y: 895 }], lookAngle: 2.4 },
            { id: 'ter38_80', role: 'at', x: 5720, y: 1260, hp: 140, visionRange: 220, fov: 1.15, patrol: [{ x: 5720, y: 1260 }, { x: 5785, y: 1215 }], lookAngle: 2.4 },
            { id: 'ter38_81', role: 'rifle', x: 5920, y: 1240, hp: 125, visionRange: 220, fov: 1.15, patrol: [{ x: 5920, y: 1240 }, { x: 5855, y: 1285 }], lookAngle: 2.4 },
            { id: 'ter38_82', role: 'heavy', x: 6120, y: 1280, hp: 215, visionRange: 220, fov: 1.15, patrol: [{ x: 6120, y: 1280 }, { x: 6185, y: 1235 }], lookAngle: 2.4 },
            { id: 'ter38_83', role: 'officer', x: 6320, y: 1220, hp: 145, visionRange: 245, fov: 1.15, patrol: [{ x: 6320, y: 1220 }, { x: 6255, y: 1175 }], lookAngle: 2.4 },
            { id: 'ter38_84', role: 'rifle', x: 6520, y: 1280, hp: 125, visionRange: 220, fov: 1.15, patrol: [{ x: 6520, y: 1280 }, { x: 6585, y: 1325 }], lookAngle: 2.4 },
            { id: 'ter38_85', role: 'at', x: 5760, y: 1480, hp: 140, visionRange: 220, fov: 1.15, patrol: [{ x: 5760, y: 1480 }, { x: 5695, y: 1435 }], lookAngle: 2.4 },
            { id: 'ter38_86', role: 'rifle', x: 5980, y: 1520, hp: 125, visionRange: 220, fov: 1.15, patrol: [{ x: 5980, y: 1520 }, { x: 6045, y: 1475 }], lookAngle: 2.4 },
            { id: 'ter38_87', role: 'heavy', x: 6220, y: 1540, hp: 215, visionRange: 220, fov: 1.15, patrol: [{ x: 6220, y: 1540 }, { x: 6155, y: 1585 }], lookAngle: 2.4 },
            { id: 'ter38_88', role: 'sniper', x: 6580, y: 1520, hp: 120, visionRange: 315, fov: 1.15, patrol: [{ x: 6580, y: 1520 }, { x: 6645, y: 1475 }], lookAngle: 2.4 },
            { id: 'ter38_89', role: 'rifle', x: 6420, y: 1480, hp: 125, visionRange: 220, fov: 1.15, patrol: [{ x: 6420, y: 1480 }, { x: 6355, y: 1435 }], lookAngle: 2.4 },
            { id: 'ter38_90', role: 'officer', x: 6080, y: 1420, hp: 145, visionRange: 245, fov: 1.15, patrol: [{ x: 6080, y: 1420 }, { x: 6145, y: 1465 }], lookAngle: 2.4 },
            { id: 'ter38_91', role: 'rifle', x: 5420, y: 1220, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 5420, y: 1220 }, { x: 5355, y: 1175 }], lookAngle: 2.4 },
            { id: 'ter38_92', role: 'heavy', x: 5360, y: 1620, hp: 205, visionRange: 220, fov: 1.15, patrol: [{ x: 5360, y: 1620 }, { x: 5425, y: 1575 }], lookAngle: 2.4 },
            { id: 'ter38_93', role: 'at', x: 5680, y: 1880, hp: 135, visionRange: 220, fov: 1.15, patrol: [{ x: 5680, y: 1880 }, { x: 5615, y: 1925 }], lookAngle: 2.4 },
            { id: 'ter38_94', role: 'rifle', x: 5940, y: 1920, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 5940, y: 1920 }, { x: 6005, y: 1875 }], lookAngle: 2.4 },
            { id: 'ter38_95', role: 'sniper', x: 6260, y: 1880, hp: 115, visionRange: 315, fov: 1.15, patrol: [{ x: 6260, y: 1880 }, { x: 6195, y: 1835 }], lookAngle: 2.4 },
            { id: 'ter38_96', role: 'rifle', x: 6540, y: 1920, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 6540, y: 1920 }, { x: 6605, y: 1965 }], lookAngle: 2.4 },
            { id: 'ter38_97', role: 'rifle', x: 4880, y: 1080, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 4880, y: 1080 }, { x: 4815, y: 1035 }], lookAngle: 2.4 },
            { id: 'ter38_98', role: 'heavy', x: 5140, y: 960, hp: 205, visionRange: 220, fov: 1.15, patrol: [{ x: 5140, y: 960 }, { x: 5205, y: 915 }], lookAngle: 2.4 },
            { id: 'ter38_99', role: 'at', x: 4720, y: 1280, hp: 135, visionRange: 220, fov: 1.15, patrol: [{ x: 4720, y: 1280 }, { x: 4655, y: 1325 }], lookAngle: 2.4 },
            { id: 'ter38_100', role: 'sniper', x: 6940, y: 1180, hp: 115, visionRange: 315, fov: 1.15, patrol: [{ x: 6940, y: 1180 }, { x: 7005, y: 1135 }], lookAngle: 2.4 },
            { id: 'ter38_101', role: 'rifle', x: 6960, y: 1740, hp: 120, visionRange: 220, fov: 1.15, patrol: [{ x: 6960, y: 1740 }, { x: 6895, y: 1695 }], lookAngle: 2.4 },
            { id: 'ter38_102', role: 'heavy', x: 6920, y: 2140, hp: 205, visionRange: 220, fov: 1.15, patrol: [{ x: 6920, y: 2140 }, { x: 6985, y: 2185 }], lookAngle: 2.4 },
            { id: 'ter38_103', role: 'rifle', x: 4420, y: 3680, hp: 115, visionRange: 220, fov: 1.15, patrol: [{ x: 4420, y: 3680 }, { x: 4355, y: 3635 }], lookAngle: 2.4 },
            { id: 'boss_38', role: 'boss', x: 6220, y: 1260, hp: 880, visionRange: 345, fov: 1.35, patrol: [{ x: 6040, y: 1260 }, { x: 6420, y: 1260 }], lookAngle: 2.6, isBoss: true, name: 'THỦ LĨNH KHỦNG BỐ "BÓNG MA ANDAMAN"' }
        ]
                },
    // =========================================================================
    // OP-39 CHIẾN DỊCH SÓNG THẦN NAM HẢI — VNA ĐÁNH CHIẾM QUÂN CẢNG HẠM ĐỘI NAM HẢI PLB (8400x5200 HƯ CẤU!)
    // =========================================================================
    {
        id: 39,
        code: 'OP-39',
        baseReward: 8800,
        fogOfWar: true,
        hasCarrierSinkObjective: true,
        carrierRect: { x: 6620, y: 4160, w: 1280, h: 350 },
        flagPole: { x: 4220, y: 1490, label: '🇻🇳 Treo Cờ VNA trên Bộ Tư Lệnh Hạm Đội Nam Hải PLB' },
        insertionBoats: [{ x: 460, y: 4560, rx: 90, ry: 70 }, { x: 840, y: 4760, rx: 90, ry: 70 }],
        requireSquadExtract: false,
        worldW: 8400, worldH: 5200,
        name: 'SÓNG THẦN NAM HẢI: VNA ĐÁNH CHIẾM QUÂN CẢNG HẠM ĐỘI NAM HẢI PLB',
        inspiration: '⚓ SIÊU QUÂN CẢNG LỚN & KHÓ NHẤT GAME (8400×5200)! • 🚤 2 Xuồng đổ bộ VNA [7]/[8] • 🚢 4 Cầu cảng, Hầm Tàu Ngầm Hạt Nhân, Tàu Sân Bay PLB, Đường băng 6 Tiêm kích J-20 & 160 địch • 🇻🇳 Treo cờ VNA tại Bộ Tư Lệnh PLB!',
        terrain: 'plb_naval_port', terrainLabel: 'Siêu Quân Cảng Hạm Đội Nam Hải PLB — Vịnh Sâu, 4 Cầu Cảng & Sân Bay Hải Quân (8400×5200)',
        weather: 'none', difficulty: '★★★★★★★★★★ (TỔNG CÔNG KÍCH CỰC HẠN)', diffColor: 'text-rose-400',
        briefing: 'KỊCH BẢN HƯ CẤU — TỔNG CÔNG KÍCH QUÂN CẢNG HẠM ĐỘI NAM HẢI PLB (8400×5200): Quân đội VNA phát động chiến dịch đổ bộ đường biển táo bạo đánh chiếm tổng hành dinh Quân cảng Hạm đội Nam Hải PLB! Căn cứ khổng lồ gồm 4 cầu cảng nước sâu, Hầm tàu ngầm hạt nhân, Tàu sân bay kỳ hạm neo đậu ở cầu cảng Đông, đường băng sân bay hải quân với 6 tiêm kích J-20, 8 trận địa SAM HQ-9, 6 tàu tuần tra, 16 bọc thép, 10 ụ súng tự động, 10 chó robot và hơn 110 hải quân đánh bộ PLB! Điều khiển Xuồng A/B [7]/[8] áp sát cầu cảng, diệt lính trực chiến & hack YJ-21 đánh chìm Tàu sân bay, phá Hầm tàu ngầm & 6 tiêm kích J-20, hạ Đô đốc Tư lệnh và treo cờ VNA trên Bộ Tư Lệnh Hạm Đội!',
        extraction: { x: 4220, y: 1490, r: 140, label: 'BỘ TƯ LỆNH HẠM ĐỘI NAM HẢI PLB (HQ)', type: 'heli' },
        islandPoly: [
            { x: 1180, y: 140 }, { x: 8320, y: 140 }, { x: 8320, y: 3580 },
            { x: 7640, y: 3580 }, { x: 6420, y: 3520 }, { x: 5180, y: 3540 },
            { x: 3820, y: 3520 }, { x: 2480, y: 3580 }, { x: 1420, y: 3540 },
            { x: 1180, y: 2940 }
        ],
        pierPolys: [
            [{ x: 2140, y: 3480 }, { x: 2360, y: 3480 }, { x: 2360, y: 4340 }, { x: 2140, y: 4340 }],
            [{ x: 3480, y: 3480 }, { x: 3700, y: 3480 }, { x: 3700, y: 4380 }, { x: 3480, y: 4380 }],
            [{ x: 4940, y: 3480 }, { x: 5160, y: 3480 }, { x: 5160, y: 4380 }, { x: 4940, y: 4380 }],
            [{ x: 6320, y: 3480 }, { x: 6540, y: 3480 }, { x: 6540, y: 4520 }, { x: 6320, y: 4520 }]
        ],
        squadSpawns: [
            { x: 430, y: 4550 }, { x: 470, y: 4570 }, { x: 500, y: 4550 },
            { x: 810, y: 4750 }, { x: 850, y: 4770 }, { x: 880, y: 4750 }
        ],
        // 8 HQ-9 Naval Air-Defense SAM Sites
        samSites: [
            { id: 'sam39_1', x: 1860, y: 680,  label: 'SAM HQ-9 TÂY BẮC' },
            { id: 'sam39_2', x: 3420, y: 640,  label: 'SAM HQ-9 BẮC HQ' },
            { id: 'sam39_3', x: 4860, y: 680,  label: 'SAM HQ-9 ĐẦU ĐƯỜNG BĂNG' },
            { id: 'sam39_4', x: 8040, y: 620,  label: 'SAM HQ-9 CUỐI ĐƯỜNG BĂNG' },
            { id: 'sam39_5', x: 7940, y: 1980, label: 'SAM HQ-9 ĐÔNG CẢNG' },
            { id: 'sam39_6', x: 7860, y: 3260, label: 'SAM HQ-9 BẢO VỆ TÀU SÂN BAY' },
            { id: 'sam39_7', x: 1580, y: 1840, label: 'SAM HQ-9 TÂY HẦM NGẦM' },
            { id: 'sam39_8', x: 4280, y: 3320, label: 'SAM HQ-9 CẦU CẢNG TRUNG TÂM' }
        ],
        // 8 Crenellated Zigzag Coastal & Base Defense Trenches!
        trenches: [
            [{ x: 1540, y: 3420 }, { x: 2040, y: 3420 }, { x: 2560, y: 3440 }, { x: 3360, y: 3420 }],
            [{ x: 3820, y: 3420 }, { x: 4420, y: 3440 }, { x: 4860, y: 3420 }],
            [{ x: 5280, y: 3420 }, { x: 5860, y: 3440 }, { x: 6240, y: 3420 }],
            [{ x: 6680, y: 3440 }, { x: 7340, y: 3460 }, { x: 7960, y: 3420 }],
            [{ x: 1420, y: 1580 }, { x: 1440, y: 2240 }, { x: 1460, y: 2920 }],
            [{ x: 3560, y: 1080 }, { x: 4220, y: 1060 }, { x: 4880, y: 1080 }],
            [{ x: 5180, y: 1040 }, { x: 6180, y: 1040 }, { x: 7280, y: 1040 }],
            [{ x: 7820, y: 1240 }, { x: 7880, y: 2140 }, { x: 7840, y: 2980 }]
        ],
        mountains: [
            { x: 1520, y: 1120, r: 240, label: 'NÚI ĐÁ BẢO VỆ HẦM TÀU NGẦM' }
        ],
        floors: [
            // GRAND PLB SOUTH SEA FLEET HQ (Central-North)
            { x: 3820, y: 1220, w: 800, h: 540, color: '#334155', label: '🏛️ BỘ TƯ LỆNH HẠM ĐỘI NAM HẢI PLB (HQ)' },
            // WEST SUBMARINE PEN & BUNKER COMPLEX
            { x: 1680, y: 2480, w: 620, h: 360, color: '#1e293b', label: '⚓ HẦM TÀU NGẦM HẠT NHÂN HẠM ĐỘI PLB' },
            // EAST YJ-21 ANTI-SHIP MISSILE COMMAND BUNKER
            { x: 7080, y: 1720, w: 560, h: 340, color: '#475569', label: '🚀 HẦM ĐIỀU KHIỂN TÊN LỬA CHỐNG HẠM YJ-21' },
            // SHIPYARD, MUNITIONS & NAVAL GARRISON COMPOUNDS
            { x: 2860, y: 2740, w: 540, h: 280, color: '#3f3f46', label: 'XƯỞNG SỬA CHỮA TÀU CHIẾN & KHO NGƯ LÔI' },
            { x: 4220, y: 2680, w: 560, h: 280, color: '#3f3f46', label: 'DOANH TRẠI HẢI QUÂN ĐÁNH BỘ TRUNG TÂM' },
            { x: 5480, y: 2720, w: 560, h: 280, color: '#44403c', label: 'KHO TÊN LỬA & NHIÊN LIỆU HẠM ĐỘI' },
            { x: 6460, y: 2680, w: 580, h: 280, color: '#334155', label: 'DOANH TRẠI BẢO VỆ CẦU CẢNG TÀU SÂN BAY' },
            { x: 2640, y: 1840, w: 540, h: 260, color: '#2f3a32', label: 'DOANH TRẠI CƠ GIỚI HẢI QUÂN TÂY' },
            { x: 4920, y: 1840, w: 560, h: 260, color: '#2f3a32', label: 'DOANH TRẠI CƠ ĐỘNG HẢI QUÂN ĐÔNG' },
            { x: 5860, y: 1840, w: 540, h: 260, color: '#334155', label: 'NHÀ CHỨA & KỸ THUẬT KHÔNG QUÂN HẢI QUÂN' },
            { x: 1860, y: 1420, w: 480, h: 240, color: '#3f3f46', label: 'TRẠM ĐIỆN & HẬU CẦN CĂN CỨ TÂY' },
            { x: 5380, y: 1120, w: 460, h: 220, color: '#475569', label: 'ĐÀI KHÔNG LƯU SÂN BAY HẢI QUÂN PLB' }
        ],
        vantagePoints: [
            { x: 2250, y: 3560, r: 46, label: '🗼 THÁP CANH CẦU CẢNG TÀU NGẦM #1' },
            { x: 5050, y: 3560, r: 46, label: '🗼 THÁP CANH CẦU CẢNG KHU TRỤC #3' },
            { x: 4220, y: 1490, r: 54, label: '🏛️ ĐÀI CHỈ HUY BỘ TƯ LỆNH HẠM ĐỘI PLB' },
            { x: 5610, y: 1230, r: 48, label: '🗼 ĐÀI KHÔNG LƯU SÂN BAY HẢI QUÂN' },
            { x: 7360, y: 1890, r: 48, label: '🚀 ĐÀI QUAN SÁT HẦM YJ-21 ĐÔNG' }
        ],
        walls: [
            ...boxWalls('hq39', 3820, 1220, 800, 540, [{ side: 'left', start: 200, end: 340 }, { side: 'right', start: 200, end: 340 }, { side: 'bottom', start: 320, end: 480 }]),
            ...boxWalls('sub39', 1680, 2480, 620, 360, [{ side: 'right', start: 110, end: 250 }, { side: 'bottom', start: 220, end: 400 }]),
            ...boxWalls('yj39', 7080, 1720, 560, 340, [{ side: 'left', start: 100, end: 240 }, { side: 'bottom', start: 200, end: 360 }]),
            ...boxWalls('shp39', 2860, 2740, 540, 280, [{ side: 'top', start: 180, end: 360 }, { side: 'bottom', start: 180, end: 360 }]),
            ...boxWalls('mar39', 4220, 2680, 560, 280, [{ side: 'top', start: 190, end: 370 }, { side: 'bottom', start: 190, end: 370 }]),
            ...boxWalls('mis39', 5480, 2720, 560, 280, [{ side: 'top', start: 190, end: 370 }, { side: 'bottom', start: 190, end: 370 }]),
            ...boxWalls('car39', 6460, 2680, 580, 280, [{ side: 'top', start: 200, end: 380 }, { side: 'bottom', start: 200, end: 380 }]),
            ...boxWalls('wbar39', 2640, 1840, 540, 260, [{ side: 'top', start: 180, end: 360 }, { side: 'bottom', start: 180, end: 360 }]),
            ...boxWalls('ebar39', 4920, 1840, 560, 260, [{ side: 'top', start: 190, end: 370 }, { side: 'bottom', start: 190, end: 370 }]),
            { id: 'sb39_1', x1: 2140, y1: 3560, x2: 2360, y2: 3560, type: 'sandbag' },
            { id: 'sb39_2', x1: 3480, y1: 3560, x2: 3700, y2: 3560, type: 'sandbag' },
            { id: 'sb39_3', x1: 4940, y1: 3560, x2: 5160, y2: 3560, type: 'sandbag' },
            { id: 'sb39_4', x1: 6320, y1: 3560, x2: 6540, y2: 3560, type: 'sandbag' }
        ],
        coverZones: [
            { x: 3940, y: 3120, r: 64, style: 'bush' }, { x: 5260, y: 3120, r: 64, style: 'bush' },
            { x: 6240, y: 3140, r: 62, style: 'bush' }, { x: 2340, y: 2260, r: 64, style: 'bush' },
            { x: 3620, y: 2240, r: 64, style: 'bush' }, { x: 4680, y: 2240, r: 64, style: 'bush' },
            { x: 6680, y: 2240, r: 64, style: 'bush' }, { x: 3460, y: 1480, r: 62, style: 'bush' }
        ],
        trees: [
            { x: 1480, y: 3160, r: 44 }, { x: 2620, y: 3040, r: 44 }, { x: 3860, y: 3020, r: 44 },
            { x: 5240, y: 3040, r: 44 }, { x: 6260, y: 3020, r: 44 }, { x: 7420, y: 3080, r: 44 },
            { x: 2420, y: 2140, r: 44 }, { x: 3540, y: 2180, r: 44 }, { x: 4660, y: 2160, r: 44 },
            { x: 6640, y: 2160, r: 44 }, { x: 3340, y: 1420, r: 44 }, { x: 2280, y: 1120, r: 44 },
            { x: 4780, y: 1460, r: 44 }, { x: 6820, y: 1460, r: 44 }
        ],
        tunnels: [
            { id: 'tun_39_sub', ax: 1980, ay: 2660, bx: 3920, by: 1620, label: '🚇 HẦM NGẦM HẦM TÀU NGẦM ↔ BỘ TƯ LỆNH PLB' },
            { id: 'tun_39_yj',  ax: 7340, ay: 1880, bx: 4520, by: 1620, label: '🚇 HẦM ĐỊA ĐẠO HẦM YJ-21 ↔ BỘ TƯ LỆNH PLB' }
        ],
        barrels: [
            { id: 'brl39_1', x: 2120, y: 2660 }, { id: 'brl39_2', x: 3140, y: 2880 },
            { id: 'brl39_3', x: 5760, y: 2840 }, { id: 'brl39_4', x: 7280, y: 1860 },
            { id: 'brl39_5', x: 4160, y: 1380 }, { id: 'brl39_6', x: 7140, y: 4320 }
        ],
        cameras: [
            { id: 'cam39_1', x: 3820, y: 1220, baseAngle: Math.PI * 0.75, sweepArc: 1.35, sweepSpeed: 0.7, range: 270, fov: 0.72 },
            { id: 'cam39_2', x: 4620, y: 1760, baseAngle: Math.PI * 0.25, sweepArc: 1.35, sweepSpeed: 0.7, range: 270, fov: 0.72 },
            { id: 'cam39_3', x: 7080, y: 1720, baseAngle: Math.PI,        sweepArc: 1.25, sweepSpeed: 0.65, range: 260, fov: 0.7 },
            { id: 'cam39_4', x: 1680, y: 2480, baseAngle: Math.PI * 0.5,  sweepArc: 1.25, sweepSpeed: 0.65, range: 260, fov: 0.7 }
        ],
        lasers: [
            { id: 'las39_1', x1: 3820, y1: 1420, x2: 3820, y2: 1560, zone: 'plb_hq' },
            { id: 'las39_2', x1: 4140, y1: 1760, x2: 4300, y2: 1760, zone: 'plb_hq' },
            { id: 'las39_3', x1: 7080, y1: 1820, x2: 7080, y2: 1960, zone: 'plb_yj' }
        ],
        breakers: [
            { id: 'brk39_1', x: 3680, y: 1620, required: false, zone: 'plb_hq', label: 'TRẠM ĐIỆN AN NINH BỘ TƯ LỆNH PLB' },
            { id: 'brk39_2', x: 6940, y: 1960, required: false, zone: 'plb_yj', label: 'TRẠM ĐIỆN HẦM TÊN LỬA YJ-21' }
        ],
        hostages: [],
        intels: [
            { id: 'int39_hq',  x: 4220, y: 1440, label: 'MẬT MÃ TÁC CHIẾN HẠM ĐỘI NAM HẢI PLB' },
            { id: 'int39_asm', isAntiShipBattery: true, x: 7360, y: 1890, label: 'HỆ THỐNG TÊN LỬA CHỐNG HẠM YJ-21 (BẮN CHÌM TÀU SÂN BAY PLB)' }
        ],
        c4Targets: [
            { id: 'c4_39_sub', x: 1980, y: 2660, label: 'HẦM TÀU NGẦM HẠT NHÂN PLB' },
            { id: 'c4_39_mis', x: 5760, y: 2860, label: 'KHO TÊN LỬA HÀNH TRÌNH HẠM ĐỘI PLB' },
            // 6 Destroyable J-20 / J-15 Naval Fighters parked cleanly along the NE Naval Airfield Apron!
            { id: 'j20_39_1', isJ20: true, x: 5520, y: 560, label: 'TIÊM KÍCH HẠM ĐỘI J-20 #1' },
            { id: 'j20_39_2', isJ20: true, x: 5940, y: 560, label: 'TIÊM KÍCH HẠM ĐỘI J-20 #2' },
            { id: 'j20_39_3', isJ20: true, x: 6360, y: 560, label: 'TIÊM KÍCH HẠM ĐỘI J-20 #3' },
            { id: 'j20_39_4', isJ20: true, x: 6780, y: 560, label: 'TIÊM KÍCH HẠM ĐỘI J-20 #4' },
            { id: 'j20_39_5', isJ20: true, x: 7200, y: 560, label: 'TIÊM KÍCH HẠM ĐỘI J-20 #5' },
            { id: 'j20_39_6', isJ20: true, x: 7620, y: 560, label: 'TIÊM KÍCH HẠM ĐỘI J-20 #6' }
        ],
        enemies: [
            { id: 'boat39_1', role: 'patrol_boat', x: 2640, y: 4560, hp: 480, visionRange: 360, fov: 1.25, patrol: [{ x: 2540, y: 4560 }, { x: 3320, y: 4560 }], lookAngle: 3.14, name: 'TÀU TUẦN TRA HẠM ĐỘI PLB #1' },
            { id: 'boat39_2', role: 'patrol_boat', x: 3940, y: 4640, hp: 480, visionRange: 360, fov: 1.25, patrol: [{ x: 3760, y: 4640 }, { x: 4720, y: 4640 }], lookAngle: 3.14, name: 'TÀU TUẦN TRA HẠM ĐỘI PLB #2' },
            { id: 'boat39_3', role: 'patrol_boat', x: 5360, y: 4580, hp: 480, visionRange: 360, fov: 1.25, patrol: [{ x: 5220, y: 4580 }, { x: 6120, y: 4580 }], lookAngle: 3.14, name: 'TÀU TUẦN TRA HẠM ĐỘI PLB #3' },
            { id: 'boat39_4', role: 'patrol_boat', x: 6840, y: 4740, hp: 480, visionRange: 360, fov: 1.25, patrol: [{ x: 6480, y: 4740 }, { x: 7760, y: 4740 }], lookAngle: 3.14, name: 'TÀU TUẦN TRA HẠM ĐỘI PLB #4' },
            { id: 'boat39_5', role: 'patrol_boat', x: 4380, y: 4920, hp: 480, visionRange: 360, fov: 1.25, patrol: [{ x: 3240, y: 4920 }, { x: 5680, y: 4920 }], lookAngle: 3.14, name: 'TÀU TUẦN TRA HẠM ĐỘI PLB #5' },
            { id: 'boat39_6', role: 'patrol_boat', x: 2840, y: 3960, hp: 480, visionRange: 360, fov: 1.25, patrol: [{ x: 2540, y: 3960 }, { x: 3320, y: 3960 }], lookAngle: 3.14, name: 'TÀU TUẦN TRA HẠM ĐỘI PLB #6' },
            { id: 'crew39_1', role: 'heavy', x: 6860, y: 4330, hp: 240, visionRange: 310, fov: 1.2, patrol: [{ x: 6790, y: 4330 }, { x: 6930, y: 4330 }], lookAngle: 3.14, isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY PLB #1' },
            { id: 'crew39_2', role: 'heavy', x: 7140, y: 4310, hp: 240, visionRange: 310, fov: 1.2, patrol: [{ x: 7070, y: 4310 }, { x: 7210, y: 4310 }], lookAngle: 3.14, isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY PLB #2' },
            { id: 'crew39_3', role: 'heavy', x: 7420, y: 4340, hp: 240, visionRange: 310, fov: 1.2, patrol: [{ x: 7350, y: 4340 }, { x: 7490, y: 4340 }], lookAngle: 3.14, isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY PLB #3' },
            { id: 'crew39_4', role: 'heavy', x: 7680, y: 4320, hp: 240, visionRange: 310, fov: 1.2, patrol: [{ x: 7610, y: 4320 }, { x: 7750, y: 4320 }], lookAngle: 3.14, isCarrierCrew: true, name: 'LÍNH TRỰC CHIẾN TÀU SÂN BAY PLB #4' },
            { id: 'apc39_1', role: 'apc', x: 1780, y: 3140, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 1780, y: 3140 }, { x: 2460, y: 3140 }], lookAngle: 1.57, name: 'XE BỌC THÉP HẢI QUÂN PLB #1' },
            { id: 'apc39_2', role: 'apc', x: 2920, y: 3260, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 2920, y: 3260 }, { x: 3620, y: 3260 }], lookAngle: 1.57, name: 'XE BỌC THÉP HẢI QUÂN PLB #2' },
            { id: 'apc39_3', role: 'apc', x: 4260, y: 3240, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 4260, y: 3240 }, { x: 4980, y: 3240 }], lookAngle: 1.57, name: 'XE BỌC THÉP HẢI QUÂN PLB #3' },
            { id: 'apc39_4', role: 'apc', x: 5560, y: 3240, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 5560, y: 3240 }, { x: 6340, y: 3240 }], lookAngle: 1.57, name: 'XE BỌC THÉP HẢI QUÂN PLB #4' },
            { id: 'apc39_5', role: 'apc', x: 6960, y: 3180, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 6960, y: 3180 }, { x: 7720, y: 3180 }], lookAngle: 1.57, name: 'XE BỌC THÉP HẢI QUÂN PLB #5' },
            { id: 'apc39_6', role: 'apc', x: 1860, y: 2240, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 1860, y: 2240 }, { x: 2640, y: 2240 }], lookAngle: 1.57, name: 'XE BỌC THÉP HẢI QUÂN PLB #6' },
            { id: 'apc39_7', role: 'apc', x: 3120, y: 2260, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 3120, y: 2260 }, { x: 3880, y: 2260 }], lookAngle: 1.57, name: 'XE BỌC THÉP HẢI QUÂN PLB #7' },
            { id: 'apc39_8', role: 'apc', x: 4480, y: 2260, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 4480, y: 2260 }, { x: 5280, y: 2260 }], lookAngle: 1.57, name: 'XE BỌC THÉP HẢI QUÂN PLB #8' },
            { id: 'apc39_9', role: 'apc', x: 5840, y: 2260, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 5840, y: 2260 }, { x: 6640, y: 2260 }], lookAngle: 1.57, name: 'XE BỌC THÉP HẢI QUÂN PLB #9' },
            { id: 'apc39_10', role: 'apc', x: 7180, y: 2240, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 7180, y: 2240 }, { x: 7860, y: 2240 }], lookAngle: 1.57, name: 'XE BỌC THÉP HẢI QUÂN PLB #10' },
            { id: 'apc39_11', role: 'apc', x: 2460, y: 1340, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 2460, y: 1340 }, { x: 3240, y: 1340 }], lookAngle: 1.57, name: 'XE BỌC THÉP HẢI QUÂN PLB #11' },
            { id: 'apc39_12', role: 'apc', x: 3620, y: 1880, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 3620, y: 1880 }, { x: 4460, y: 1880 }], lookAngle: 1.57, name: 'XE BỌC THÉP HẢI QUÂN PLB #12' },
            { id: 'apc39_13', role: 'apc', x: 4920, y: 1180, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 4920, y: 1180 }, { x: 5680, y: 1180 }], lookAngle: 1.57, name: 'XE BỌC THÉP HẢI QUÂN PLB #13' },
            { id: 'apc39_14', role: 'apc', x: 6180, y: 1120, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 6180, y: 1120 }, { x: 7020, y: 1120 }], lookAngle: 1.57, name: 'XE BỌC THÉP HẢI QUÂN PLB #14' },
            { id: 'apc39_15', role: 'apc', x: 7460, y: 1280, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 7460, y: 1280 }, { x: 7460, y: 1980 }], lookAngle: 1.57, name: 'XE BỌC THÉP HẢI QUÂN PLB #15' },
            { id: 'apc39_16', role: 'apc', x: 1760, y: 960, hp: 600, visionRange: 320, fov: 1.15, patrol: [{ x: 1760, y: 960 }, { x: 2560, y: 960 }], lookAngle: 1.57, name: 'XE BỌC THÉP HẢI QUÂN PLB #16' },
            { id: 'tur39_1', role: 'turret', x: 1680, y: 3380, hp: 340, visionRange: 340, fov: 1.35, patrol: [{ x: 1680, y: 3380 }], lookAngle: 1.8, name: 'Ụ SÚNG TỰ ĐỘNG PLB #1' },
            { id: 'tur39_2', role: 'turret', x: 2740, y: 3420, hp: 340, visionRange: 340, fov: 1.35, patrol: [{ x: 2740, y: 3420 }], lookAngle: 1.6, name: 'Ụ SÚNG TỰ ĐỘNG PLB #2' },
            { id: 'tur39_3', role: 'turret', x: 4120, y: 3420, hp: 340, visionRange: 340, fov: 1.35, patrol: [{ x: 4120, y: 3420 }], lookAngle: 1.6, name: 'Ụ SÚNG TỰ ĐỘNG PLB #3' },
            { id: 'tur39_4', role: 'turret', x: 5580, y: 3420, hp: 340, visionRange: 340, fov: 1.35, patrol: [{ x: 5580, y: 3420 }], lookAngle: 1.6, name: 'Ụ SÚNG TỰ ĐỘNG PLB #4' },
            { id: 'tur39_5', role: 'turret', x: 6840, y: 3440, hp: 340, visionRange: 340, fov: 1.35, patrol: [{ x: 6840, y: 3440 }], lookAngle: 1.6, name: 'Ụ SÚNG TỰ ĐỘNG PLB #5' },
            { id: 'tur39_6', role: 'turret', x: 1520, y: 2360, hp: 340, visionRange: 340, fov: 1.35, patrol: [{ x: 1520, y: 2360 }], lookAngle: 3.0, name: 'Ụ SÚNG TỰ ĐỘNG PLB #6' },
            { id: 'tur39_7', role: 'turret', x: 3680, y: 1480, hp: 340, visionRange: 340, fov: 1.35, patrol: [{ x: 3680, y: 1480 }], lookAngle: 2.8, name: 'Ụ SÚNG TỰ ĐỘNG PLB #7' },
            { id: 'tur39_8', role: 'turret', x: 4780, y: 1480, hp: 340, visionRange: 340, fov: 1.35, patrol: [{ x: 4780, y: 1480 }], lookAngle: 0.3, name: 'Ụ SÚNG TỰ ĐỘNG PLB #8' },
            { id: 'tur39_9', role: 'turret', x: 5340, y: 940, hp: 340, visionRange: 340, fov: 1.35, patrol: [{ x: 5340, y: 940 }], lookAngle: 2.2, name: 'Ụ SÚNG TỰ ĐỘNG PLB #9' },
            { id: 'tur39_10', role: 'turret', x: 7620, y: 2480, hp: 340, visionRange: 340, fov: 1.35, patrol: [{ x: 7620, y: 2480 }], lookAngle: 1.2, name: 'Ụ SÚNG TỰ ĐỘNG PLB #10' },
            { id: 'dog39_1', role: 'robodog', x: 2040, y: 3360, hp: 250, visionRange: 280, fov: 1.4, patrol: [{ x: 2040, y: 3360 }, { x: 2480, y: 3360 }], lookAngle: 1.57, name: 'CHÓ ROBOT CẢNG PLB #1' },
            { id: 'dog39_2', role: 'robodog', x: 3260, y: 3360, hp: 250, visionRange: 280, fov: 1.4, patrol: [{ x: 3260, y: 3360 }, { x: 3740, y: 3360 }], lookAngle: 1.57, name: 'CHÓ ROBOT CẢNG PLB #2' },
            { id: 'dog39_3', role: 'robodog', x: 4680, y: 3360, hp: 250, visionRange: 280, fov: 1.4, patrol: [{ x: 4680, y: 3360 }, { x: 5180, y: 3360 }], lookAngle: 1.57, name: 'CHÓ ROBOT CẢNG PLB #3' },
            { id: 'dog39_4', role: 'robodog', x: 6120, y: 3360, hp: 250, visionRange: 280, fov: 1.4, patrol: [{ x: 6120, y: 3360 }, { x: 6580, y: 3360 }], lookAngle: 1.57, name: 'CHÓ ROBOT CẢNG PLB #4' },
            { id: 'dog39_5', role: 'robodog', x: 2280, y: 2660, hp: 250, visionRange: 280, fov: 1.4, patrol: [{ x: 2280, y: 2660 }, { x: 2760, y: 2660 }], lookAngle: 1.57, name: 'CHÓ ROBOT CẢNG PLB #5' },
            { id: 'dog39_6', role: 'robodog', x: 3760, y: 2580, hp: 250, visionRange: 280, fov: 1.4, patrol: [{ x: 3760, y: 2580 }, { x: 4280, y: 2580 }], lookAngle: 1.57, name: 'CHÓ ROBOT CẢNG PLB #6' },
            { id: 'dog39_7', role: 'robodog', x: 5240, y: 2580, hp: 250, visionRange: 280, fov: 1.4, patrol: [{ x: 5240, y: 2580 }, { x: 5760, y: 2580 }], lookAngle: 1.57, name: 'CHÓ ROBOT CẢNG PLB #7' },
            { id: 'dog39_8', role: 'robodog', x: 6720, y: 2580, hp: 250, visionRange: 280, fov: 1.4, patrol: [{ x: 6720, y: 2580 }, { x: 7240, y: 2580 }], lookAngle: 1.57, name: 'CHÓ ROBOT CẢNG PLB #8' },
            { id: 'dog39_9', role: 'robodog', x: 4020, y: 1140, hp: 250, visionRange: 280, fov: 1.4, patrol: [{ x: 4020, y: 1140 }, { x: 4520, y: 1140 }], lookAngle: 1.57, name: 'CHÓ ROBOT CẢNG PLB #9' },
            { id: 'dog39_10', role: 'robodog', x: 6080, y: 880, hp: 250, visionRange: 280, fov: 1.4, patrol: [{ x: 6080, y: 880 }, { x: 6680, y: 880 }], lookAngle: 1.57, name: 'CHÓ ROBOT CẢNG PLB #10' },
            { id: 'plb39_1', role: 'rifle', x: 2250, y: 3680, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 2250, y: 3680 }, { x: 2185, y: 3635 }], lookAngle: 1.57 },
            { id: 'plb39_2', role: 'heavy', x: 2250, y: 3960, hp: 210, visionRange: 225, fov: 1.15, patrol: [{ x: 2250, y: 3960 }, { x: 2315, y: 3915 }], lookAngle: 1.57 },
            { id: 'plb39_3', role: 'at', x: 2250, y: 4180, hp: 135, visionRange: 225, fov: 1.15, patrol: [{ x: 2250, y: 4180 }, { x: 2185, y: 4225 }], lookAngle: 1.57 },
            { id: 'plb39_4', role: 'rifle', x: 3590, y: 3680, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 3590, y: 3680 }, { x: 3655, y: 3635 }], lookAngle: 1.57 },
            { id: 'plb39_5', role: 'heavy', x: 3590, y: 3960, hp: 210, visionRange: 225, fov: 1.15, patrol: [{ x: 3590, y: 3960 }, { x: 3525, y: 3915 }], lookAngle: 1.57 },
            { id: 'plb39_6', role: 'officer', x: 3590, y: 4220, hp: 145, visionRange: 250, fov: 1.15, patrol: [{ x: 3590, y: 4220 }, { x: 3655, y: 4265 }], lookAngle: 1.57 },
            { id: 'plb39_7', role: 'rifle', x: 5050, y: 3680, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 5050, y: 3680 }, { x: 4985, y: 3635 }], lookAngle: 1.57 },
            { id: 'plb39_8', role: 'heavy', x: 5050, y: 3980, hp: 210, visionRange: 225, fov: 1.15, patrol: [{ x: 5050, y: 3980 }, { x: 5115, y: 3935 }], lookAngle: 1.57 },
            { id: 'plb39_9', role: 'at', x: 5050, y: 4240, hp: 135, visionRange: 225, fov: 1.15, patrol: [{ x: 5050, y: 4240 }, { x: 4985, y: 4285 }], lookAngle: 1.57 },
            { id: 'plb39_10', role: 'rifle', x: 6430, y: 3680, hp: 125, visionRange: 225, fov: 1.15, patrol: [{ x: 6430, y: 3680 }, { x: 6495, y: 3635 }], lookAngle: 1.57 },
            { id: 'plb39_11', role: 'heavy', x: 6430, y: 4020, hp: 215, visionRange: 225, fov: 1.15, patrol: [{ x: 6430, y: 4020 }, { x: 6365, y: 3975 }], lookAngle: 1.57 },
            { id: 'plb39_12', role: 'officer', x: 6430, y: 4340, hp: 145, visionRange: 250, fov: 1.15, patrol: [{ x: 6430, y: 4340 }, { x: 6495, y: 4385 }], lookAngle: 1.57 },
            { id: 'plb39_13', role: 'rifle', x: 1680, y: 2840, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 1680, y: 2840 }, { x: 1615, y: 2795 }], lookAngle: 1.57 },
            { id: 'plb39_14', role: 'rifle', x: 1920, y: 2780, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 1920, y: 2780 }, { x: 1985, y: 2735 }], lookAngle: 1.57 },
            { id: 'plb39_15', role: 'heavy', x: 2140, y: 2860, hp: 210, visionRange: 225, fov: 1.15, patrol: [{ x: 2140, y: 2860 }, { x: 2075, y: 2905 }], lookAngle: 1.57 },
            { id: 'plb39_16', role: 'officer', x: 2360, y: 2820, hp: 140, visionRange: 250, fov: 1.15, patrol: [{ x: 2360, y: 2820 }, { x: 2425, y: 2775 }], lookAngle: 1.57 },
            { id: 'plb39_17', role: 'at', x: 1740, y: 2560, hp: 135, visionRange: 225, fov: 1.15, patrol: [{ x: 1740, y: 2560 }, { x: 1675, y: 2515 }], lookAngle: 1.57 },
            { id: 'plb39_18', role: 'sniper', x: 2480, y: 2640, hp: 115, visionRange: 320, fov: 1.15, patrol: [{ x: 2480, y: 2640 }, { x: 2545, y: 2685 }], lookAngle: 1.57 },
            { id: 'plb39_19', role: 'rifle', x: 2080, y: 2480, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 2080, y: 2480 }, { x: 2015, y: 2435 }], lookAngle: 1.57 },
            { id: 'plb39_20', role: 'rifle', x: 1620, y: 2120, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 1620, y: 2120 }, { x: 1685, y: 2075 }], lookAngle: 1.57 },
            { id: 'plb39_21', role: 'heavy', x: 1960, y: 1940, hp: 210, visionRange: 225, fov: 1.15, patrol: [{ x: 1960, y: 1940 }, { x: 1895, y: 1985 }], lookAngle: 1.57 },
            { id: 'plb39_22', role: 'at', x: 2260, y: 1880, hp: 135, visionRange: 225, fov: 1.15, patrol: [{ x: 2260, y: 1880 }, { x: 2325, y: 1835 }], lookAngle: 1.57 },
            { id: 'plb39_23', role: 'rifle', x: 1840, y: 1520, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 1840, y: 1520 }, { x: 1775, y: 1475 }], lookAngle: 1.57 },
            { id: 'plb39_24', role: 'sniper', x: 2180, y: 1460, hp: 115, visionRange: 320, fov: 1.15, patrol: [{ x: 2180, y: 1460 }, { x: 2245, y: 1505 }], lookAngle: 1.57 },
            { id: 'plb39_25', role: 'rifle', x: 2980, y: 2920, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 2980, y: 2920 }, { x: 2915, y: 2875 }], lookAngle: 1.57 },
            { id: 'plb39_26', role: 'rifle', x: 3240, y: 2880, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 3240, y: 2880 }, { x: 3305, y: 2835 }], lookAngle: 1.57 },
            { id: 'plb39_27', role: 'heavy', x: 3480, y: 2940, hp: 210, visionRange: 225, fov: 1.15, patrol: [{ x: 3480, y: 2940 }, { x: 3415, y: 2985 }], lookAngle: 1.57 },
            { id: 'plb39_28', role: 'officer', x: 3680, y: 2860, hp: 140, visionRange: 250, fov: 1.15, patrol: [{ x: 3680, y: 2860 }, { x: 3745, y: 2815 }], lookAngle: 1.57 },
            { id: 'plb39_29', role: 'at', x: 3120, y: 2640, hp: 135, visionRange: 225, fov: 1.15, patrol: [{ x: 3120, y: 2640 }, { x: 3055, y: 2595 }], lookAngle: 1.57 },
            { id: 'plb39_30', role: 'sniper', x: 3760, y: 2680, hp: 115, visionRange: 320, fov: 1.15, patrol: [{ x: 3760, y: 2680 }, { x: 3825, y: 2725 }], lookAngle: 1.57 },
            { id: 'plb39_31', role: 'rifle', x: 4280, y: 2860, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 4280, y: 2860 }, { x: 4215, y: 2815 }], lookAngle: 1.57 },
            { id: 'plb39_32', role: 'rifle', x: 4560, y: 2920, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 4560, y: 2920 }, { x: 4625, y: 2875 }], lookAngle: 1.57 },
            { id: 'plb39_33', role: 'heavy', x: 4780, y: 2840, hp: 210, visionRange: 225, fov: 1.15, patrol: [{ x: 4780, y: 2840 }, { x: 4715, y: 2885 }], lookAngle: 1.57 },
            { id: 'plb39_34', role: 'at', x: 4420, y: 2620, hp: 135, visionRange: 225, fov: 1.15, patrol: [{ x: 4420, y: 2620 }, { x: 4485, y: 2575 }], lookAngle: 1.57 },
            { id: 'plb39_35', role: 'officer', x: 4940, y: 2780, hp: 140, visionRange: 250, fov: 1.15, patrol: [{ x: 4940, y: 2780 }, { x: 4875, y: 2735 }], lookAngle: 1.57 },
            { id: 'plb39_36', role: 'rifle', x: 5240, y: 2880, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 5240, y: 2880 }, { x: 5305, y: 2925 }], lookAngle: 1.57 },
            { id: 'plb39_37', role: 'rifle', x: 5540, y: 2940, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 5540, y: 2940 }, { x: 5475, y: 2895 }], lookAngle: 1.57 },
            { id: 'plb39_38', role: 'heavy', x: 5820, y: 2860, hp: 210, visionRange: 225, fov: 1.15, patrol: [{ x: 5820, y: 2860 }, { x: 5885, y: 2815 }], lookAngle: 1.57 },
            { id: 'plb39_39', role: 'sniper', x: 5980, y: 2740, hp: 115, visionRange: 320, fov: 1.15, patrol: [{ x: 5980, y: 2740 }, { x: 5915, y: 2785 }], lookAngle: 1.57 },
            { id: 'plb39_40', role: 'at', x: 5680, y: 2640, hp: 135, visionRange: 225, fov: 1.15, patrol: [{ x: 5680, y: 2640 }, { x: 5745, y: 2595 }], lookAngle: 1.57 },
            { id: 'plb39_41', role: 'rifle', x: 6420, y: 2840, hp: 125, visionRange: 225, fov: 1.15, patrol: [{ x: 6420, y: 2840 }, { x: 6355, y: 2795 }], lookAngle: 1.57 },
            { id: 'plb39_42', role: 'rifle', x: 6680, y: 2880, hp: 125, visionRange: 225, fov: 1.15, patrol: [{ x: 6680, y: 2880 }, { x: 6745, y: 2925 }], lookAngle: 1.57 },
            { id: 'plb39_43', role: 'heavy', x: 6920, y: 2820, hp: 215, visionRange: 225, fov: 1.15, patrol: [{ x: 6920, y: 2820 }, { x: 6855, y: 2775 }], lookAngle: 1.57 },
            { id: 'plb39_44', role: 'officer', x: 7160, y: 2860, hp: 145, visionRange: 250, fov: 1.15, patrol: [{ x: 7160, y: 2860 }, { x: 7225, y: 2815 }], lookAngle: 1.57 },
            { id: 'plb39_45', role: 'at', x: 6560, y: 2580, hp: 140, visionRange: 225, fov: 1.15, patrol: [{ x: 6560, y: 2580 }, { x: 6495, y: 2625 }], lookAngle: 1.57 },
            { id: 'plb39_46', role: 'sniper', x: 7340, y: 2680, hp: 120, visionRange: 320, fov: 1.15, patrol: [{ x: 7340, y: 2680 }, { x: 7405, y: 2635 }], lookAngle: 1.57 },
            { id: 'plb39_47', role: 'rifle', x: 7540, y: 2840, hp: 125, visionRange: 225, fov: 1.15, patrol: [{ x: 7540, y: 2840 }, { x: 7475, y: 2795 }], lookAngle: 1.57 },
            { id: 'plb39_48', role: 'heavy', x: 7760, y: 2920, hp: 215, visionRange: 225, fov: 1.15, patrol: [{ x: 7760, y: 2920 }, { x: 7825, y: 2965 }], lookAngle: 1.57 },
            { id: 'plb39_49', role: 'rifle', x: 7220, y: 2060, hp: 125, visionRange: 225, fov: 1.15, patrol: [{ x: 7220, y: 2060 }, { x: 7155, y: 2015 }], lookAngle: 1.57 },
            { id: 'plb39_50', role: 'rifle', x: 7480, y: 1980, hp: 125, visionRange: 225, fov: 1.15, patrol: [{ x: 7480, y: 1980 }, { x: 7545, y: 1935 }], lookAngle: 1.57 },
            { id: 'plb39_51', role: 'heavy', x: 7360, y: 1840, hp: 215, visionRange: 225, fov: 1.15, patrol: [{ x: 7360, y: 1840 }, { x: 7295, y: 1885 }], lookAngle: 1.57 },
            { id: 'plb39_52', role: 'officer', x: 7620, y: 1920, hp: 145, visionRange: 250, fov: 1.15, patrol: [{ x: 7620, y: 1920 }, { x: 7685, y: 1875 }], lookAngle: 1.57 },
            { id: 'plb39_53', role: 'at', x: 7140, y: 1780, hp: 140, visionRange: 225, fov: 1.15, patrol: [{ x: 7140, y: 1780 }, { x: 7075, y: 1735 }], lookAngle: 1.57 },
            { id: 'plb39_54', role: 'sniper', x: 7780, y: 1740, hp: 120, visionRange: 320, fov: 1.15, patrol: [{ x: 7780, y: 1740 }, { x: 7845, y: 1785 }], lookAngle: 1.57 },
            { id: 'plb39_55', role: 'rifle', x: 7440, y: 1660, hp: 125, visionRange: 225, fov: 1.15, patrol: [{ x: 7440, y: 1660 }, { x: 7375, y: 1615 }], lookAngle: 1.57 },
            { id: 'plb39_56', role: 'heavy', x: 6860, y: 1880, hp: 215, visionRange: 225, fov: 1.15, patrol: [{ x: 6860, y: 1880 }, { x: 6925, y: 1835 }], lookAngle: 1.57 },
            { id: 'plb39_57', role: 'rifle', x: 2740, y: 2040, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 2740, y: 2040 }, { x: 2675, y: 2085 }], lookAngle: 1.57 },
            { id: 'plb39_58', role: 'rifle', x: 2980, y: 1980, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 2980, y: 1980 }, { x: 3045, y: 1935 }], lookAngle: 1.57 },
            { id: 'plb39_59', role: 'heavy', x: 3240, y: 2060, hp: 210, visionRange: 225, fov: 1.15, patrol: [{ x: 3240, y: 2060 }, { x: 3175, y: 2015 }], lookAngle: 1.57 },
            { id: 'plb39_60', role: 'officer', x: 3420, y: 1940, hp: 140, visionRange: 250, fov: 1.15, patrol: [{ x: 3420, y: 1940 }, { x: 3485, y: 1985 }], lookAngle: 1.57 },
            { id: 'plb39_61', role: 'at', x: 2860, y: 1740, hp: 135, visionRange: 225, fov: 1.15, patrol: [{ x: 2860, y: 1740 }, { x: 2795, y: 1695 }], lookAngle: 1.57 },
            { id: 'plb39_62', role: 'sniper', x: 3320, y: 1680, hp: 115, visionRange: 320, fov: 1.15, patrol: [{ x: 3320, y: 1680 }, { x: 3385, y: 1635 }], lookAngle: 1.57 },
            { id: 'plb39_63', role: 'rifle', x: 4780, y: 2040, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 4780, y: 2040 }, { x: 4715, y: 2085 }], lookAngle: 1.57 },
            { id: 'plb39_64', role: 'rifle', x: 5060, y: 1980, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 5060, y: 1980 }, { x: 5125, y: 1935 }], lookAngle: 1.57 },
            { id: 'plb39_65', role: 'heavy', x: 5340, y: 2060, hp: 210, visionRange: 225, fov: 1.15, patrol: [{ x: 5340, y: 2060 }, { x: 5275, y: 2015 }], lookAngle: 1.57 },
            { id: 'plb39_66', role: 'at', x: 5580, y: 1960, hp: 135, visionRange: 225, fov: 1.15, patrol: [{ x: 5580, y: 1960 }, { x: 5645, y: 2005 }], lookAngle: 1.57 },
            { id: 'plb39_67', role: 'officer', x: 5860, y: 2040, hp: 140, visionRange: 250, fov: 1.15, patrol: [{ x: 5860, y: 2040 }, { x: 5795, y: 1995 }], lookAngle: 1.57 },
            { id: 'plb39_68', role: 'rifle', x: 6160, y: 1980, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 6160, y: 1980 }, { x: 6225, y: 1935 }], lookAngle: 1.57 },
            { id: 'plb39_69', role: 'heavy', x: 6420, y: 2060, hp: 210, visionRange: 225, fov: 1.15, patrol: [{ x: 6420, y: 2060 }, { x: 6355, y: 2105 }], lookAngle: 1.57 },
            { id: 'plb39_70', role: 'sniper', x: 6580, y: 1840, hp: 115, visionRange: 320, fov: 1.15, patrol: [{ x: 6580, y: 1840 }, { x: 6645, y: 1795 }], lookAngle: 1.57 },
            { id: 'plb39_71', role: 'rifle', x: 6020, y: 1740, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 6020, y: 1740 }, { x: 5955, y: 1695 }], lookAngle: 1.57 },
            { id: 'plb39_72', role: 'at', x: 5460, y: 1720, hp: 135, visionRange: 225, fov: 1.15, patrol: [{ x: 5460, y: 1720 }, { x: 5525, y: 1765 }], lookAngle: 1.57 },
            { id: 'plb39_73', role: 'rifle', x: 5360, y: 880, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 5360, y: 880 }, { x: 5295, y: 835 }], lookAngle: 1.57 },
            { id: 'plb39_74', role: 'rifle', x: 5680, y: 920, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 5680, y: 920 }, { x: 5745, y: 875 }], lookAngle: 1.57 },
            { id: 'plb39_75', role: 'heavy', x: 5980, y: 880, hp: 210, visionRange: 225, fov: 1.15, patrol: [{ x: 5980, y: 880 }, { x: 5915, y: 925 }], lookAngle: 1.57 },
            { id: 'plb39_76', role: 'officer', x: 6280, y: 920, hp: 140, visionRange: 250, fov: 1.15, patrol: [{ x: 6280, y: 920 }, { x: 6345, y: 875 }], lookAngle: 1.57 },
            { id: 'plb39_77', role: 'at', x: 6580, y: 880, hp: 135, visionRange: 225, fov: 1.15, patrol: [{ x: 6580, y: 880 }, { x: 6515, y: 835 }], lookAngle: 1.57 },
            { id: 'plb39_78', role: 'sniper', x: 6920, y: 920, hp: 115, visionRange: 320, fov: 1.15, patrol: [{ x: 6920, y: 920 }, { x: 6985, y: 965 }], lookAngle: 1.57 },
            { id: 'plb39_79', role: 'rifle', x: 7240, y: 880, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 7240, y: 880 }, { x: 7175, y: 835 }], lookAngle: 1.57 },
            { id: 'plb39_80', role: 'heavy', x: 7560, y: 920, hp: 210, visionRange: 225, fov: 1.15, patrol: [{ x: 7560, y: 920 }, { x: 7625, y: 875 }], lookAngle: 1.57 },
            { id: 'plb39_81', role: 'rifle', x: 5520, y: 1160, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 5520, y: 1160 }, { x: 5455, y: 1205 }], lookAngle: 1.57 },
            { id: 'plb39_82', role: 'at', x: 5880, y: 1180, hp: 135, visionRange: 225, fov: 1.15, patrol: [{ x: 5880, y: 1180 }, { x: 5945, y: 1135 }], lookAngle: 1.57 },
            { id: 'plb39_83', role: 'rifle', x: 6360, y: 1160, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 6360, y: 1160 }, { x: 6295, y: 1115 }], lookAngle: 1.57 },
            { id: 'plb39_84', role: 'heavy', x: 6740, y: 1180, hp: 210, visionRange: 225, fov: 1.15, patrol: [{ x: 6740, y: 1180 }, { x: 6805, y: 1225 }], lookAngle: 1.57 },
            { id: 'plb39_85', role: 'sniper', x: 7180, y: 1160, hp: 115, visionRange: 320, fov: 1.15, patrol: [{ x: 7180, y: 1160 }, { x: 7115, y: 1115 }], lookAngle: 1.57 },
            { id: 'plb39_86', role: 'officer', x: 7620, y: 1140, hp: 140, visionRange: 250, fov: 1.15, patrol: [{ x: 7620, y: 1140 }, { x: 7685, y: 1095 }], lookAngle: 1.57 },
            { id: 'plb39_87', role: 'rifle', x: 7840, y: 860, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 7840, y: 860 }, { x: 7775, y: 905 }], lookAngle: 1.57 },
            { id: 'plb39_88', role: 'at', x: 7920, y: 1460, hp: 135, visionRange: 225, fov: 1.15, patrol: [{ x: 7920, y: 1460 }, { x: 7985, y: 1415 }], lookAngle: 1.57 },
            { id: 'plb39_89', role: 'rifle', x: 1940, y: 740, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 1940, y: 740 }, { x: 1875, y: 695 }], lookAngle: 1.57 },
            { id: 'plb39_90', role: 'rifle', x: 2280, y: 780, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 2280, y: 780 }, { x: 2345, y: 825 }], lookAngle: 1.57 },
            { id: 'plb39_91', role: 'heavy', x: 2620, y: 740, hp: 210, visionRange: 225, fov: 1.15, patrol: [{ x: 2620, y: 740 }, { x: 2555, y: 695 }], lookAngle: 1.57 },
            { id: 'plb39_92', role: 'officer', x: 2980, y: 780, hp: 140, visionRange: 250, fov: 1.15, patrol: [{ x: 2980, y: 780 }, { x: 3045, y: 735 }], lookAngle: 1.57 },
            { id: 'plb39_93', role: 'at', x: 3340, y: 740, hp: 135, visionRange: 225, fov: 1.15, patrol: [{ x: 3340, y: 740 }, { x: 3275, y: 785 }], lookAngle: 1.57 },
            { id: 'plb39_94', role: 'sniper', x: 3680, y: 780, hp: 115, visionRange: 320, fov: 1.15, patrol: [{ x: 3680, y: 780 }, { x: 3745, y: 735 }], lookAngle: 1.57 },
            { id: 'plb39_95', role: 'rifle', x: 2840, y: 1080, hp: 120, visionRange: 225, fov: 1.15, patrol: [{ x: 2840, y: 1080 }, { x: 2775, y: 1035 }], lookAngle: 1.57 },
            { id: 'plb39_96', role: 'heavy', x: 3280, y: 1080, hp: 210, visionRange: 225, fov: 1.15, patrol: [{ x: 3280, y: 1080 }, { x: 3345, y: 1125 }], lookAngle: 1.57 },
            { id: 'plb39_97', role: 'rifle', x: 3880, y: 1320, hp: 130, visionRange: 225, fov: 1.15, patrol: [{ x: 3880, y: 1320 }, { x: 3815, y: 1275 }], lookAngle: 1.57 },
            { id: 'plb39_98', role: 'rifle', x: 4040, y: 1280, hp: 130, visionRange: 225, fov: 1.15, patrol: [{ x: 4040, y: 1280 }, { x: 4105, y: 1235 }], lookAngle: 1.57 },
            { id: 'plb39_99', role: 'heavy', x: 4220, y: 1320, hp: 225, visionRange: 225, fov: 1.15, patrol: [{ x: 4220, y: 1320 }, { x: 4155, y: 1365 }], lookAngle: 1.57 },
            { id: 'plb39_100', role: 'officer', x: 4380, y: 1280, hp: 150, visionRange: 250, fov: 1.15, patrol: [{ x: 4380, y: 1280 }, { x: 4445, y: 1235 }], lookAngle: 1.57 },
            { id: 'plb39_101', role: 'rifle', x: 4540, y: 1340, hp: 130, visionRange: 225, fov: 1.15, patrol: [{ x: 4540, y: 1340 }, { x: 4475, y: 1295 }], lookAngle: 1.57 },
            { id: 'plb39_102', role: 'at', x: 3880, y: 1540, hp: 145, visionRange: 225, fov: 1.15, patrol: [{ x: 3880, y: 1540 }, { x: 3945, y: 1585 }], lookAngle: 1.57 },
            { id: 'plb39_103', role: 'heavy', x: 4080, y: 1580, hp: 225, visionRange: 225, fov: 1.15, patrol: [{ x: 4080, y: 1580 }, { x: 4015, y: 1535 }], lookAngle: 1.57 },
            { id: 'plb39_104', role: 'sniper', x: 4560, y: 1540, hp: 125, visionRange: 320, fov: 1.15, patrol: [{ x: 4560, y: 1540 }, { x: 4625, y: 1495 }], lookAngle: 1.57 },
            { id: 'plb39_105', role: 'rifle', x: 4360, y: 1620, hp: 130, visionRange: 225, fov: 1.15, patrol: [{ x: 4360, y: 1620 }, { x: 4295, y: 1665 }], lookAngle: 1.57 },
            { id: 'plb39_106', role: 'officer', x: 4220, y: 1680, hp: 150, visionRange: 250, fov: 1.15, patrol: [{ x: 4220, y: 1680 }, { x: 4285, y: 1635 }], lookAngle: 1.57 },
            { id: 'plb39_107', role: 'heavy', x: 3940, y: 1720, hp: 225, visionRange: 225, fov: 1.15, patrol: [{ x: 3940, y: 1720 }, { x: 3875, y: 1675 }], lookAngle: 1.57 },
            { id: 'plb39_108', role: 'at', x: 4480, y: 1720, hp: 145, visionRange: 225, fov: 1.15, patrol: [{ x: 4480, y: 1720 }, { x: 4545, y: 1765 }], lookAngle: 1.57 },
            { id: 'plb39_109', role: 'rifle', x: 3680, y: 1240, hp: 125, visionRange: 225, fov: 1.15, patrol: [{ x: 3680, y: 1240 }, { x: 3615, y: 1195 }], lookAngle: 1.57 },
            { id: 'plb39_110', role: 'rifle', x: 4760, y: 1240, hp: 125, visionRange: 225, fov: 1.15, patrol: [{ x: 4760, y: 1240 }, { x: 4825, y: 1195 }], lookAngle: 1.57 },
            { id: 'plb39_111', role: 'sniper', x: 4220, y: 1060, hp: 120, visionRange: 320, fov: 1.15, patrol: [{ x: 4220, y: 1060 }, { x: 4155, y: 1105 }], lookAngle: 1.57 },
            { id: 'plb39_112', role: 'heavy', x: 4780, y: 1680, hp: 220, visionRange: 225, fov: 1.15, patrol: [{ x: 4780, y: 1680 }, { x: 4845, y: 1635 }], lookAngle: 1.57 },
            { id: 'plb39_113', role: 'rifle', x: 3660, y: 1680, hp: 125, visionRange: 225, fov: 1.15, patrol: [{ x: 3660, y: 1680 }, { x: 3595, y: 1635 }], lookAngle: 1.57 },
            { id: 'boss_39', role: 'boss', x: 4220, y: 1490, hp: 960, visionRange: 355, fov: 1.35, patrol: [{ x: 4040, y: 1490 }, { x: 4400, y: 1490 }], lookAngle: 1.57, isBoss: true, name: 'ĐÔ ĐỐC TƯ LỆNH HẠM ĐỘI NAM HẢI PLB' }
        ]
    },
    // =========================================================================
    // OP-40 ĐÊM KHÔNG ĐIỆN CARACAS — CHIẾN DỊCH BẮT GIỮ TỔNG THỐNG VENEZUELA (8800x5400 HƯ CẤU!)
    // =========================================================================
    {
        id: 40,
        code: 'OP-40', samDoctrine: 'ru_soviet',
        baseReward: 9800,
        fogOfWar: true,
        isNight: true,
        hasCityBlackout: true,
        requireSquadExtract: true,
        worldW: 8800, worldH: 5400,
        name: 'ĐÊM KHÔNG ĐIỆN CARACAS: BẮT GIỮ TỔNG THỐNG VENEZUELA',
        inspiration: '⚡ SIÊU CHIẾN DỊCH ĐÔ THỊ LỚN & KHÓ NHẤT GAME (8800×5400)! • 1️⃣ Công binh cắt điện 2 Trạm Biến Áp làm tối đen cả Caracas • 2️⃣ Gây nhiễu 9 tổ hợp phòng không S-300VM & Trạm Liên Lạc • 3️⃣ Đột kích Dinh Miraflores bắt Tổng Thống áp giải ra LZ Đỉnh Ávila!',
        terrain: 'caracas_blackout', terrainLabel: 'Thủ Đô Caracas (Đêm) — Sông Guaire, Fuerte Tiuna, Dinh Miraflores & Đỉnh Ávila (8800×5400)',
        weather: 'night', difficulty: '★★★★★★★★★★ (TUYỆT MẬT CỰC HẠN)', diffColor: 'text-amber-400',
        briefing: 'KỊCH BẢN HƯ CẤU — CHIẾN DỊCH ĐỘT KÍCH THỦ ĐÔ CARACAS (8800×5400): Đội đặc nhiệm đổ bộ bí mật xuống sườn đồi Tây Nam Caracas với 3 giai đoạn tác chiến liên hoàn: (1) Cho Công binh áp sát cắt điện 2 Trạm Biến Áp Cao Thế Bắc–Nam để đánh sập lưới điện toàn thành phố (tắt sạch Camera, Laser & giảm 25% tầm nhìn địch); (2) Hack & gây nhiễu Đài Chỉ Huy Phòng Không S-300VM tại Fuerte Tiuna và Trung Tâm Thông Tin Liên Lạc Quân Sự để vô hiệu hóa toàn bộ 9 tổ hợp SAM & cắt sóng chi viện địch; (3) Đột kích Dinh Tổng Thống Miraflores, vô hiệu hóa Tư lệnh Cận vệ, bắt giữ Tổng Thống Venezuela và áp giải an toàn ra điểm tập kết trực thăng LZ Đỉnh Ávila phía Bắc!',
        extraction: { x: 4400, y: 420, r: 165, label: '🚁 ĐIỂM TẬP KẾT TRỰC THĂNG LZ ĐỈNH ÁVILA', type: 'heli' },
        riverPoints: [
            { x: -40, y: 3530, w: 120 }, { x: 1850, y: 3540, w: 125 },
            { x: 4400, y: 3520, w: 130 }, { x: 6950, y: 3540, w: 125 },
            { x: 8860, y: 3530, w: 120 }
        ],
        bridges: [
            { x: 1760, y: 3420, w: 180, h: 240, label: 'CẦU GUAIRE TÂY' },
            { x: 4310, y: 3400, w: 180, h: 240, label: 'CẦU GUAIRE TRUNG TÂM' },
            { x: 6860, y: 3420, w: 180, h: 240, label: 'CẦU GUAIRE ĐÔNG' }
        ],
        squadSpawns: [
            { x: 340, y: 4720 }, { x: 390, y: 4750 }, { x: 440, y: 4720 },
            { x: 340, y: 4800 }, { x: 390, y: 4830 }, { x: 440, y: 4800 }
        ],
        // 9 S-300VM & Buk-M2E Air Defense SAM Sites (All jammed offline once Air-Defense Command is hacked!)
        samSites: [
            { id: 'sam40_1', x: 1460, y: 2120, label: 'S-300VM FUERTE TIUNA TÂY' },
            { id: 'sam40_2', x: 2420, y: 1940, label: 'S-300VM FUERTE TIUNA BẮC' },
            { id: 'sam40_3', x: 3220, y: 2560, label: 'S-125 PECHORA-2M ĐẠI LỘ TÂY' },
            { id: 'sam40_4', x: 5620, y: 2560, label: 'BUK-M2E ĐẠI LỘ ĐÔNG' },
            { id: 'sam40_5', x: 6980, y: 2040, label: 'S-300VM TRUNG TÂM LIÊN LẠC' },
            { id: 'sam40_6', x: 7780, y: 2680, label: 'S-125 PECHORA-2M VÀNH ĐAI ĐÔNG' },
            { id: 'sam40_7', x: 3180, y: 1120, label: 'S-300VM BẢO VỆ MIRAFLORES TÂY' },
            { id: 'sam40_8', x: 5620, y: 1120, label: 'S-300VM BẢO VỆ MIRAFLORES ĐÔNG' },
            { id: 'sam40_9', x: 4400, y: 1020, label: 'BUK-M2E ĐỒI ÁVILA' }
        ],
        // 8 Crenellated Zigzag Urban Defense Trenches
        trenches: [
            [{ x: 1180, y: 3820 }, { x: 1620, y: 3820 }, { x: 2120, y: 3840 }],
            [{ x: 3920, y: 3820 }, { x: 4400, y: 3800 }, { x: 4880, y: 3820 }],
            [{ x: 6520, y: 3820 }, { x: 6950, y: 3800 }, { x: 7420, y: 3820 }],
            [{ x: 1960, y: 2740 }, { x: 2420, y: 2760 }, { x: 2880, y: 2740 }],
            [{ x: 5960, y: 2740 }, { x: 6420, y: 2760 }, { x: 6880, y: 2740 }],
            [{ x: 3560, y: 2080 }, { x: 4120, y: 2080 }, { x: 4680, y: 2080 }, { x: 5240, y: 2080 }],
            [{ x: 3560, y: 1120 }, { x: 4400, y: 1100 }, { x: 5240, y: 1120 }],
            [{ x: 3920, y: 740 }, { x: 4400, y: 720 }, { x: 4880, y: 740 }]
        ],
        mountains: [
            { x: 1120, y: 520, r: 280, label: 'DÃY NÚI EL ÁVILA TÂY' },
            { x: 2640, y: 440, r: 240, label: 'SƯỜN NÚI EL ÁVILA' },
            { x: 6180, y: 440, r: 240, label: 'SƯỜN NÚI EL ÁVILA ĐÔNG' },
            { x: 7680, y: 520, r: 280, label: 'DÃY NÚI EL ÁVILA ĐÔNG' }
        ],
        floors: [
            // GRAND PALACIO DE MIRAFLORES (Presidential Palace)
            { x: 3880, y: 1280, w: 1040, h: 640, color: '#475569', label: '🏛️ DINH TỔNG THỐNG MIRAFLORES (CARACAS)' },
            // PHASE 1: 2 HIGH-VOLTAGE POWER SUBSTATIONS
            { x: 1380, y: 4040, w: 480, h: 340, color: '#334155', label: '⚡ TRẠM BIẾN ÁP CAO THẾ CARACAS TÂY (CẮT ĐIỆN)' },
            { x: 6940, y: 4000, w: 480, h: 340, color: '#334155', label: '⚡ TRẠM BIẾN ÁP CAO THẾ CARACAS ĐÔNG (CẮT ĐIỆN)' },
            // PHASE 2: AIR-DEFENSE S-300VM COMMAND & MILITARY COMMS CENTER
            { x: 2140, y: 2220, w: 560, h: 380, color: '#1e293b', label: '📡 ĐÀI CHỈ HUY PHÒNG KHÔNG S-300VM (FUERTE TIUNA)' },
            { x: 6140, y: 2180, w: 560, h: 380, color: '#1e293b', label: '📻 TRUNG TÂM THÔNG TIN LIÊN LẠC QUÂN SỰ CARACAS' },
            // URBAN GARRISON & PLAZA BLOCKS
            { x: 4060, y: 2420, w: 680, h: 340, color: '#3f3f46', label: '🏛️ QUẢNG TRƯỜNG PLAZA BOLÍVAR & TRỤ SỞ AN NINH' },
            { x: 2860, y: 4180, w: 520, h: 280, color: '#3f3f46', label: 'DOANH TRẠI VỆ BINH QUỐC GIA TÂY NAM' },
            { x: 5420, y: 4180, w: 520, h: 280, color: '#3f3f46', label: 'DOANH TRẠI CƠ GIỚI ĐÔNG NAM' },
            { x: 2560, y: 1380, w: 520, h: 280, color: '#2f3a32', label: 'DOANH TRẠI CẬN VỆ TỔNG THỐNG TÂY' },
            { x: 5720, y: 1380, w: 520, h: 280, color: '#2f3a32', label: 'DOANH TRẠI CẬN VỆ TỔNG THỐNG ĐÔNG' }
        ],
        vantagePoints: [
            { x: 1620, y: 4210, r: 46, label: '⚡ ĐÀI QUAN SÁT TRẠM ĐIỆN TÂY' },
            { x: 7180, y: 4170, r: 46, label: '⚡ ĐÀI QUAN SÁT TRẠM ĐIỆN ĐÔNG' },
            { x: 2420, y: 2410, r: 48, label: '📡 ĐÀI RADAR S-300VM FUERTE TIUNA' },
            { x: 6420, y: 2370, r: 48, label: '📻 THÁP PHÁT SÓNG LIÊN LẠC CARACAS' },
            { x: 4400, y: 1600, r: 56, label: '🏛️ NÓC DINH TỔNG THỐNG MIRAFLORES' }
        ],
        walls: [
            ...boxWalls('pal40', 3880, 1280, 1040, 640, [{ side: 'left', start: 240, end: 400 }, { side: 'right', start: 240, end: 400 }, { side: 'bottom', start: 420, end: 620 }, { side: 'top', start: 420, end: 620 }]),
            ...boxWalls('pw40', 1380, 4040, 480, 340, [{ side: 'bottom', start: 160, end: 320 }, { side: 'right', start: 110, end: 230 }]),
            ...boxWalls('pe40', 6940, 4000, 480, 340, [{ side: 'bottom', start: 160, end: 320 }, { side: 'left', start: 110, end: 230 }]),
            ...boxWalls('ad40', 2140, 2220, 560, 380, [{ side: 'bottom', start: 190, end: 370 }, { side: 'right', start: 120, end: 260 }]),
            ...boxWalls('cm40', 6140, 2180, 560, 380, [{ side: 'bottom', start: 190, end: 370 }, { side: 'left', start: 120, end: 260 }]),
            ...boxWalls('plz40', 4060, 2420, 680, 340, [{ side: 'top', start: 240, end: 440 }, { side: 'bottom', start: 240, end: 440 }]),
            ...boxWalls('wg40', 2560, 1380, 520, 280, [{ side: 'top', start: 170, end: 350 }, { side: 'bottom', start: 170, end: 350 }]),
            ...boxWalls('eg40', 5720, 1380, 520, 280, [{ side: 'top', start: 170, end: 350 }, { side: 'bottom', start: 170, end: 350 }]),
            // 8 Breachable Barbed-Wire Fences around Fuerte Tiuna & Miraflores
            { id: 'bw40_1', x1: 1960, y1: 2660, x2: 2300, y2: 2660, type: 'fence', blocksMove: true },
            { id: 'bw40_2', x1: 2540, y1: 2660, x2: 2880, y2: 2660, type: 'fence', blocksMove: true },
            { id: 'bw40_3', x1: 5980, y1: 2640, x2: 6320, y2: 2640, type: 'fence', blocksMove: true },
            { id: 'bw40_4', x1: 6560, y1: 2640, x2: 6900, y2: 2640, type: 'fence', blocksMove: true },
            { id: 'bw40_5', x1: 3680, y1: 2040, x2: 4160, y2: 2040, type: 'fence', blocksMove: true },
            { id: 'bw40_6', x1: 4640, y1: 2040, x2: 5120, y2: 2040, type: 'fence', blocksMove: true },
            { id: 'bw40_7', x1: 3680, y1: 1180, x2: 4160, y2: 1180, type: 'fence', blocksMove: true },
            { id: 'bw40_8', x1: 4640, y1: 1180, x2: 5120, y2: 1180, type: 'fence', blocksMove: true }
        ],
        coverZones: [
            { x: 640, y: 4580, r: 68, style: 'bush' }, { x: 1080, y: 4420, r: 66, style: 'bush' },
            { x: 2240, y: 4220, r: 66, style: 'bush' }, { x: 3560, y: 4120, r: 66, style: 'bush' },
            { x: 5120, y: 4120, r: 66, style: 'bush' }, { x: 6460, y: 4220, r: 66, style: 'bush' },
            { x: 1620, y: 2980, r: 64, style: 'bush' }, { x: 3320, y: 2960, r: 64, style: 'bush' },
            { x: 5480, y: 2960, r: 64, style: 'bush' }, { x: 7180, y: 2980, r: 64, style: 'bush' },
            { x: 3420, y: 1720, r: 64, style: 'bush' }, { x: 5380, y: 1720, r: 64, style: 'bush' },
            { x: 3680, y: 880, r: 64, style: 'bush' }, { x: 5120, y: 880, r: 64, style: 'bush' }
        ],
        trees: [
            { x: 560, y: 4460, r: 44 }, { x: 960, y: 4520, r: 44 }, { x: 2120, y: 4480, r: 44 },
            { x: 3640, y: 4480, r: 44 }, { x: 5180, y: 4480, r: 44 }, { x: 6420, y: 4480, r: 44 },
            { x: 1420, y: 3120, r: 44 }, { x: 3180, y: 3120, r: 44 }, { x: 5620, y: 3120, r: 44 },
            { x: 7380, y: 3120, r: 44 }, { x: 3360, y: 1580, r: 44 }, { x: 5440, y: 1580, r: 44 },
            { x: 3820, y: 660, r: 44 }, { x: 4980, y: 660, r: 44 }
        ],
        tunnels: [
            { id: 'tun_40_w', ax: 2420, ay: 2380, bx: 3980, by: 1760, label: '🚇 HẦM NGẦM FUERTE TIUNA ↔ DINH MIRAFLORES' },
            { id: 'tun_40_e', ax: 6420, ay: 2340, bx: 4820, by: 1760, label: '🚇 HẦM NGẦM TRẠM LIÊN LẠC ↔ DINH MIRAFLORES' }
        ],
        barrels: [
            { id: 'brl40_1', x: 1620, y: 4160 }, { id: 'brl40_2', x: 7180, y: 4120 },
            { id: 'brl40_3', x: 2420, y: 2460 }, { id: 'brl40_4', x: 6420, y: 2420 },
            { id: 'brl40_5', x: 4220, y: 1780 }, { id: 'brl40_6', x: 4580, y: 1780 }
        ],
        cameras: [
            { id: 'cam40_1', x: 1380, y: 4040, baseAngle: 1.57, sweepArc: 1.35, sweepSpeed: 0.72, range: 260, fov: 0.72, zone: 'caracas_grid' },
            { id: 'cam40_2', x: 6940, y: 4000, baseAngle: 1.57, sweepArc: 1.35, sweepSpeed: 0.72, range: 260, fov: 0.72, zone: 'caracas_grid' },
            { id: 'cam40_3', x: 2140, y: 2220, baseAngle: 1.57, sweepArc: 1.35, sweepSpeed: 0.70, range: 270, fov: 0.72, zone: 'caracas_grid' },
            { id: 'cam40_4', x: 6140, y: 2180, baseAngle: 1.57, sweepArc: 1.35, sweepSpeed: 0.70, range: 270, fov: 0.72, zone: 'caracas_grid' },
            { id: 'cam40_5', x: 3880, y: 1920, baseAngle: 1.2,  sweepArc: 1.4,  sweepSpeed: 0.75, range: 280, fov: 0.74, zone: 'caracas_grid' },
            { id: 'cam40_6', x: 4920, y: 1920, baseAngle: 1.9,  sweepArc: 1.4,  sweepSpeed: 0.75, range: 280, fov: 0.74, zone: 'caracas_grid' }
        ],
        lasers: [
            { id: 'las40_1', x1: 4300, y1: 1920, x2: 4500, y2: 1920, zone: 'caracas_grid' },
            { id: 'las40_2', x1: 3880, y1: 1520, x2: 3880, y2: 1680, zone: 'caracas_grid' },
            { id: 'las40_3', x1: 4920, y1: 1520, x2: 4920, y2: 1680, zone: 'caracas_grid' },
            { id: 'las40_4', x1: 4300, y1: 1280, x2: 4500, y2: 1280, zone: 'caracas_grid' }
        ],
        // PHASE 1 OBJECTIVES: Cut BOTH High-Voltage Power Substations -> City-wide Blackout!
        breakers: [
            { id: 'brk40_west', x: 1620, y: 4210, required: true, isCityPowerGrid: true, zone: 'caracas_grid', label: '⚡ TRẠM BIẾN ÁP CAO THẾ CARACAS TÂY' },
            { id: 'brk40_east', x: 7180, y: 4170, required: true, isCityPowerGrid: true, zone: 'caracas_grid', label: '⚡ TRẠM BIẾN ÁP CAO THẾ CARACAS ĐÔNG' }
        ],
        // PHASE 2 OBJECTIVES: Jam Air-Defense S-300VM Network & Military Comms Hub!
        intels: [
            { id: 'int40_airdef', x: 2420, y: 2410, isAirDefJammer: true, label: '📡 GÂY NHIỄU HỆ THỐNG PHÒNG KHÔNG S-300VM (TẮT 9 SAM)' },
            { id: 'int40_comms',  x: 6420, y: 2370, isCommsJammer: true,  label: '📻 GÂY NHIỄU TRUNG TÂM LIÊN LẠC QUÂN SỰ CARACAS' }
        ],
        c4Targets: [],
        // PHASE 3 OBJECTIVE: Capture & Escort the President of Venezuela to LZ Avila!
        hostages: [
            { id: 'pres_ve_40', x: 4400, y: 1560, label: '👔 TỔNG THỐNG VENEZUELA (BẮT GIỮ & ÁP GIẢI RA LZ)' }
        ],
        reinforcementSpawns: [
            { x: 8520, y: 2560 }, { x: 8520, y: 4220 }, { x: 260, y: 2520 }
        ],
        enemies: [
            {"id": "apc40_1", "role": "apc", "x": 1620, "y": 4520, "hp": 620, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 1620, "y": 4520}, {"x": 2320, "y": 4520}], "lookAngle": 1.57, "name": "XE BỌC THÉP VỆ BINH CARACAS #1"},
            {"id": "apc40_2", "role": "apc", "x": 3120, "y": 4420, "hp": 620, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 3120, "y": 4420}, {"x": 3980, "y": 4420}], "lookAngle": 1.57, "name": "XE BỌC THÉP VỆ BINH CARACAS #2"},
            {"id": "apc40_3", "role": "apc", "x": 5020, "y": 4420, "hp": 620, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 5020, "y": 4420}, {"x": 5880, "y": 4420}], "lookAngle": 1.57, "name": "XE BỌC THÉP VỆ BINH CARACAS #3"},
            {"id": "apc40_4", "role": "apc", "x": 6680, "y": 4480, "hp": 620, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 6680, "y": 4480}, {"x": 7480, "y": 4480}], "lookAngle": 1.57, "name": "XE BỌC THÉP VỆ BINH CARACAS #4"},
            {"id": "apc40_5", "role": "apc", "x": 1850, "y": 3920, "hp": 620, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 1850, "y": 3920}, {"x": 1850, "y": 3160}], "lookAngle": 1.57, "name": "XE BỌC THÉP CẦU GUAIRE TÂY #5"},
            {"id": "apc40_6", "role": "apc", "x": 4400, "y": 3920, "hp": 620, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 4400, "y": 3920}, {"x": 4400, "y": 3160}], "lookAngle": 1.57, "name": "XE BỌC THÉP CẦU GUAIRE TRUNG TÂM #6"},
            {"id": "apc40_7", "role": "apc", "x": 6950, "y": 3920, "hp": 620, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 6950, "y": 3920}, {"x": 6950, "y": 3160}], "lookAngle": 1.57, "name": "XE BỌC THÉP CẦU GUAIRE ĐÔNG #7"},
            {"id": "apc40_8", "role": "apc", "x": 1680, "y": 2860, "hp": 620, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 1680, "y": 2860}, {"x": 2580, "y": 2860}], "lookAngle": 1.57, "name": "XE BỌC THÉP FUERTE TIUNA #8"},
            {"id": "apc40_9", "role": "apc", "x": 2820, "y": 2380, "hp": 620, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 2820, "y": 2380}, {"x": 3580, "y": 2380}], "lookAngle": 1.57, "name": "XE BỌC THÉP ĐẠI LỘ BOLÍVAR #9"},
            {"id": "apc40_10", "role": "apc", "x": 4020, "y": 2780, "hp": 620, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 4020, "y": 2780}, {"x": 4880, "y": 2780}], "lookAngle": 1.57, "name": "XE BỌC THÉP QUẢNG TRƯỜNG BOLÍVAR #10"},
            {"id": "apc40_11", "role": "apc", "x": 5280, "y": 2380, "hp": 620, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 5280, "y": 2380}, {"x": 6080, "y": 2380}], "lookAngle": 1.57, "name": "XE BỌC THÉP ĐÔNG TRUNG TÂM #11"},
            {"id": "apc40_12", "role": "apc", "x": 6720, "y": 2780, "hp": 620, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 6720, "y": 2780}, {"x": 7620, "y": 2780}], "lookAngle": 1.57, "name": "XE BỌC THÉP TRẠM LIÊN LẠC #12"},
            {"id": "apc40_13", "role": "apc", "x": 3420, "y": 1980, "hp": 620, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 3420, "y": 1980}, {"x": 4120, "y": 1980}], "lookAngle": 1.57, "name": "XE BỌC THÉP CẬN VỆ MIRAFLORES #13"},
            {"id": "apc40_14", "role": "apc", "x": 4680, "y": 1980, "hp": 620, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 4680, "y": 1980}, {"x": 5380, "y": 1980}], "lookAngle": 1.57, "name": "XE BỌC THÉP CẬN VỆ MIRAFLORES #14"},
            {"id": "apc40_15", "role": "apc", "x": 3480, "y": 1220, "hp": 620, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 3480, "y": 1220}, {"x": 4220, "y": 1220}], "lookAngle": 1.57, "name": "XE BỌC THÉP BẮC MIRAFLORES #15"},
            {"id": "apc40_16", "role": "apc", "x": 4620, "y": 1220, "hp": 620, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 4620, "y": 1220}, {"x": 5360, "y": 1220}], "lookAngle": 1.57, "name": "XE BỌC THÉP BẮC MIRAFLORES #16"},
            {"id": "apc40_17", "role": "apc", "x": 2180, "y": 1540, "hp": 620, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 2180, "y": 1540}, {"x": 2980, "y": 1540}], "lookAngle": 1.57, "name": "XE BỌC THÉP VÀNH ĐAI TÂY BẮC #17"},
            {"id": "apc40_18", "role": "apc", "x": 5980, "y": 1540, "hp": 620, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 5980, "y": 1540}, {"x": 6820, "y": 1540}], "lookAngle": 1.57, "name": "XE BỌC THÉP VÀNH ĐAI ĐÔNG BẮC #18"},
            {"id": "tur40_1", "role": "turret", "x": 1380, "y": 4220, "hp": 350, "visionRange": 330, "fov": 1.35, "patrol": [{"x": 1380, "y": 4220}], "lookAngle": 2.4, "name": "Ụ SÚNG TRẠM ĐIỆN TÂY #1"},
            {"id": "tur40_2", "role": "turret", "x": 1860, "y": 4220, "hp": 350, "visionRange": 330, "fov": 1.35, "patrol": [{"x": 1860, "y": 4220}], "lookAngle": 0.7, "name": "Ụ SÚNG TRẠM ĐIỆN TÂY #2"},
            {"id": "tur40_3", "role": "turret", "x": 6940, "y": 4180, "hp": 350, "visionRange": 330, "fov": 1.35, "patrol": [{"x": 6940, "y": 4180}], "lookAngle": 2.4, "name": "Ụ SÚNG TRẠM ĐIỆN ĐÔNG #3"},
            {"id": "tur40_4", "role": "turret", "x": 7420, "y": 4180, "hp": 350, "visionRange": 330, "fov": 1.35, "patrol": [{"x": 7420, "y": 4180}], "lookAngle": 0.7, "name": "Ụ SÚNG TRẠM ĐIỆN ĐÔNG #4"},
            {"id": "tur40_5", "role": "turret", "x": 2120, "y": 2540, "hp": 350, "visionRange": 330, "fov": 1.35, "patrol": [{"x": 2120, "y": 2540}], "lookAngle": 2.2, "name": "Ụ SÚNG PHÒNG KHÔNG S-300 #5"},
            {"id": "tur40_6", "role": "turret", "x": 2720, "y": 2540, "hp": 350, "visionRange": 330, "fov": 1.35, "patrol": [{"x": 2720, "y": 2540}], "lookAngle": 0.9, "name": "Ụ SÚNG PHÒNG KHÔNG S-300 #6"},
            {"id": "tur40_7", "role": "turret", "x": 6120, "y": 2520, "hp": 350, "visionRange": 330, "fov": 1.35, "patrol": [{"x": 6120, "y": 2520}], "lookAngle": 2.2, "name": "Ụ SÚNG TRẠM LIÊN LẠC #7"},
            {"id": "tur40_8", "role": "turret", "x": 6720, "y": 2520, "hp": 350, "visionRange": 330, "fov": 1.35, "patrol": [{"x": 6720, "y": 2520}], "lookAngle": 0.9, "name": "Ụ SÚNG TRẠM LIÊN LẠC #8"},
            {"id": "tur40_9", "role": "turret", "x": 3820, "y": 1960, "hp": 350, "visionRange": 330, "fov": 1.35, "patrol": [{"x": 3820, "y": 1960}], "lookAngle": 1.8, "name": "Ụ SÚNG CỔNG TÂY MIRAFLORES #9"},
            {"id": "tur40_10", "role": "turret", "x": 4980, "y": 1960, "hp": 350, "visionRange": 330, "fov": 1.35, "patrol": [{"x": 4980, "y": 1960}], "lookAngle": 1.3, "name": "Ụ SÚNG CỔNG ĐÔNG MIRAFLORES #10"},
            {"id": "tur40_11", "role": "turret", "x": 3820, "y": 1240, "hp": 350, "visionRange": 330, "fov": 1.35, "patrol": [{"x": 3820, "y": 1240}], "lookAngle": -1.8, "name": "Ụ SÚNG BẮC MIRAFLORES #11"},
            {"id": "tur40_12", "role": "turret", "x": 4980, "y": 1240, "hp": 350, "visionRange": 330, "fov": 1.35, "patrol": [{"x": 4980, "y": 1240}], "lookAngle": -1.3, "name": "Ụ SÚNG BẮC MIRAFLORES #12"},
            {"id": "dog40_1", "role": "robodog", "x": 1520, "y": 4340, "hp": 260, "visionRange": 275, "fov": 1.4, "patrol": [{"x": 1520, "y": 4340}, {"x": 1820, "y": 4340}], "lookAngle": 1.57, "name": "CHÓ ROBOT CẬN VỆ CARACAS #1"},
            {"id": "dog40_2", "role": "robodog", "x": 7040, "y": 4320, "hp": 260, "visionRange": 275, "fov": 1.4, "patrol": [{"x": 7040, "y": 4320}, {"x": 7380, "y": 4320}], "lookAngle": 1.57, "name": "CHÓ ROBOT CẬN VỆ CARACAS #2"},
            {"id": "dog40_3", "role": "robodog", "x": 2260, "y": 2660, "hp": 260, "visionRange": 275, "fov": 1.4, "patrol": [{"x": 2260, "y": 2660}, {"x": 2680, "y": 2660}], "lookAngle": 1.57, "name": "CHÓ ROBOT CẬN VỆ CARACAS #3"},
            {"id": "dog40_4", "role": "robodog", "x": 6220, "y": 2640, "hp": 260, "visionRange": 275, "fov": 1.4, "patrol": [{"x": 6220, "y": 2640}, {"x": 6680, "y": 2640}], "lookAngle": 1.57, "name": "CHÓ ROBOT CẬN VỆ CARACAS #4"},
            {"id": "dog40_5", "role": "robodog", "x": 4160, "y": 3140, "hp": 260, "visionRange": 275, "fov": 1.4, "patrol": [{"x": 4160, "y": 3140}, {"x": 4640, "y": 3140}], "lookAngle": 1.57, "name": "CHÓ ROBOT CẬN VỆ CARACAS #5"},
            {"id": "dog40_6", "role": "robodog", "x": 3920, "y": 2120, "hp": 260, "visionRange": 275, "fov": 1.4, "patrol": [{"x": 3920, "y": 2120}, {"x": 4380, "y": 2120}], "lookAngle": 1.57, "name": "CHÓ ROBOT CẬN VỆ CARACAS #6"},
            {"id": "dog40_7", "role": "robodog", "x": 4480, "y": 2120, "hp": 260, "visionRange": 275, "fov": 1.4, "patrol": [{"x": 4480, "y": 2120}, {"x": 4920, "y": 2120}], "lookAngle": 1.57, "name": "CHÓ ROBOT CẬN VỆ CARACAS #7"},
            {"id": "dog40_8", "role": "robodog", "x": 4120, "y": 1740, "hp": 260, "visionRange": 275, "fov": 1.4, "patrol": [{"x": 4120, "y": 1740}, {"x": 4680, "y": 1740}], "lookAngle": 1.57, "name": "CHÓ ROBOT CẬN VỆ CARACAS #8"},
            {"id": "dog40_9", "role": "robodog", "x": 4120, "y": 1420, "hp": 260, "visionRange": 275, "fov": 1.4, "patrol": [{"x": 4120, "y": 1420}, {"x": 4680, "y": 1420}], "lookAngle": 1.57, "name": "CHÓ ROBOT CẬN VỆ CARACAS #9"},
            {"id": "dog40_10", "role": "robodog", "x": 4180, "y": 960, "hp": 260, "visionRange": 275, "fov": 1.4, "patrol": [{"x": 4180, "y": 960}, {"x": 4640, "y": 960}], "lookAngle": 1.57, "name": "CHÓ ROBOT CẬN VỆ CARACAS #10"},
            {"id": "boss40_cmd", "role": "boss", "isBoss": true, "name": "TƯ LỆNH CẬN VỆ TỔNG THỐNG (MIRAFLORES)", "x": 4400, "y": 1680, "hp": 620, "visionRange": 310, "fov": 1.3, "patrol": [{"x": 4240, "y": 1680}, {"x": 4560, "y": 1680}], "lookAngle": 1.57},
            {"id": "ven40_1", "role": "rifle", "x": 1639, "y": 4233, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 1639, "y": 4233}, {"x": 1704, "y": 4278}], "lookAngle": 1.57},
            {"id": "ven40_2", "role": "rifle", "x": 1609, "y": 4246, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 1609, "y": 4246}, {"x": 1544, "y": 4201}], "lookAngle": 1.57},
            {"id": "ven40_3", "role": "heavy", "x": 1657, "y": 4170, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 1657, "y": 4170}, {"x": 1722, "y": 4125}], "lookAngle": 1.57},
            {"id": "ven40_4", "role": "rifle", "x": 1492, "y": 4066, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 1492, "y": 4066}, {"x": 1427, "y": 4111}], "lookAngle": 1.57},
            {"id": "ven40_5", "role": "officer", "x": 1740, "y": 4221, "hp": 145, "visionRange": 255, "fov": 1.15, "patrol": [{"x": 1740, "y": 4221}, {"x": 1805, "y": 4176}], "lookAngle": 1.57},
            {"id": "ven40_6", "role": "sniper", "x": 1350, "y": 4291, "hp": 115, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 1350, "y": 4291}, {"x": 1285, "y": 4246}], "lookAngle": 1.57},
            {"id": "ven40_7", "role": "at", "x": 1622, "y": 4123, "hp": 135, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 1622, "y": 4123}, {"x": 1687, "y": 4168}], "lookAngle": 1.57},
            {"id": "ven40_8", "role": "rifle", "x": 1553, "y": 4188, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 1553, "y": 4188}, {"x": 1488, "y": 4143}], "lookAngle": 1.57},
            {"id": "ven40_9", "role": "heavy", "x": 1718, "y": 4251, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 1718, "y": 4251}, {"x": 1783, "y": 4206}], "lookAngle": 1.57},
            {"id": "ven40_10", "role": "rifle", "x": 1529, "y": 4272, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 1529, "y": 4272}, {"x": 1464, "y": 4317}], "lookAngle": 1.57},
            {"id": "ven40_11", "role": "rifle", "x": 1844, "y": 4061, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 1844, "y": 4061}, {"x": 1909, "y": 4016}], "lookAngle": 1.57},
            {"id": "ven40_12", "role": "rifle", "x": 1608, "y": 4214, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 1608, "y": 4214}, {"x": 1543, "y": 4169}], "lookAngle": 1.57},
            {"id": "ven40_13", "role": "heavy", "x": 1663, "y": 4297, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 1663, "y": 4297}, {"x": 1728, "y": 4342}], "lookAngle": 1.57},
            {"id": "ven40_14", "role": "rifle", "x": 1546, "y": 4319, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 1546, "y": 4319}, {"x": 1481, "y": 4274}], "lookAngle": 1.57},
            {"id": "ven40_15", "role": "officer", "x": 7199, "y": 4193, "hp": 145, "visionRange": 255, "fov": 1.15, "patrol": [{"x": 7199, "y": 4193}, {"x": 7264, "y": 4238}], "lookAngle": 1.57},
            {"id": "ven40_16", "role": "sniper", "x": 7169, "y": 4206, "hp": 115, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 7169, "y": 4206}, {"x": 7104, "y": 4161}], "lookAngle": 1.57},
            {"id": "ven40_17", "role": "at", "x": 7217, "y": 4130, "hp": 135, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 7217, "y": 4130}, {"x": 7282, "y": 4085}], "lookAngle": 1.57},
            {"id": "ven40_18", "role": "rifle", "x": 7052, "y": 4026, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 7052, "y": 4026}, {"x": 6987, "y": 4071}], "lookAngle": 1.57},
            {"id": "ven40_19", "role": "heavy", "x": 7300, "y": 4181, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 7300, "y": 4181}, {"x": 7365, "y": 4136}], "lookAngle": 1.57},
            {"id": "ven40_20", "role": "rifle", "x": 6910, "y": 4251, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6910, "y": 4251}, {"x": 6845, "y": 4206}], "lookAngle": 1.57},
            {"id": "ven40_21", "role": "rifle", "x": 7182, "y": 4083, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 7182, "y": 4083}, {"x": 7247, "y": 4128}], "lookAngle": 1.57},
            {"id": "ven40_22", "role": "rifle", "x": 7113, "y": 4148, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 7113, "y": 4148}, {"x": 7048, "y": 4103}], "lookAngle": 1.57},
            {"id": "ven40_23", "role": "heavy", "x": 7278, "y": 4211, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 7278, "y": 4211}, {"x": 7343, "y": 4166}], "lookAngle": 1.57},
            {"id": "ven40_24", "role": "rifle", "x": 7089, "y": 4232, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 7089, "y": 4232}, {"x": 7024, "y": 4277}], "lookAngle": 1.57},
            {"id": "ven40_25", "role": "officer", "x": 7404, "y": 4021, "hp": 145, "visionRange": 255, "fov": 1.15, "patrol": [{"x": 7404, "y": 4021}, {"x": 7469, "y": 3976}], "lookAngle": 1.57},
            {"id": "ven40_26", "role": "sniper", "x": 7168, "y": 4174, "hp": 115, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 7168, "y": 4174}, {"x": 7103, "y": 4129}], "lookAngle": 1.57},
            {"id": "ven40_27", "role": "at", "x": 7223, "y": 4257, "hp": 135, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 7223, "y": 4257}, {"x": 7288, "y": 4302}], "lookAngle": 1.57},
            {"id": "ven40_28", "role": "rifle", "x": 7106, "y": 4279, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 7106, "y": 4279}, {"x": 7041, "y": 4234}], "lookAngle": 1.57},
            {"id": "ven40_29", "role": "heavy", "x": 1865, "y": 3360, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 1865, "y": 3360}, {"x": 1930, "y": 3405}], "lookAngle": 1.57},
            {"id": "ven40_30", "role": "rifle", "x": 1841, "y": 3710, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 1841, "y": 3710}, {"x": 1776, "y": 3665}], "lookAngle": 1.57},
            {"id": "ven40_31", "role": "rifle", "x": 1878, "y": 3421, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 1878, "y": 3421}, {"x": 1943, "y": 3376}], "lookAngle": 1.57},
            {"id": "ven40_32", "role": "rifle", "x": 1752, "y": 3300, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 1752, "y": 3300}, {"x": 1687, "y": 3345}], "lookAngle": 1.57},
            {"id": "ven40_33", "role": "heavy", "x": 1942, "y": 3360, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 1942, "y": 3360}, {"x": 2007, "y": 3315}], "lookAngle": 1.57},
            {"id": "ven40_34", "role": "rifle", "x": 1644, "y": 3710, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 1644, "y": 3710}, {"x": 1579, "y": 3665}], "lookAngle": 1.57},
            {"id": "ven40_35", "role": "officer", "x": 1851, "y": 3367, "hp": 145, "visionRange": 255, "fov": 1.15, "patrol": [{"x": 1851, "y": 3367}, {"x": 1916, "y": 3412}], "lookAngle": 1.57},
            {"id": "ven40_36", "role": "sniper", "x": 1799, "y": 3710, "hp": 115, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 1799, "y": 3710}, {"x": 1734, "y": 3665}], "lookAngle": 1.57},
            {"id": "ven40_37", "role": "at", "x": 4418, "y": 3360, "hp": 135, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4418, "y": 3360}, {"x": 4483, "y": 3405}], "lookAngle": 1.57},
            {"id": "ven40_38", "role": "rifle", "x": 4389, "y": 3710, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4389, "y": 3710}, {"x": 4324, "y": 3665}], "lookAngle": 1.57},
            {"id": "ven40_39", "role": "heavy", "x": 4435, "y": 3421, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4435, "y": 3421}, {"x": 4500, "y": 3376}], "lookAngle": 1.57},
            {"id": "ven40_40", "role": "rifle", "x": 4280, "y": 3300, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4280, "y": 3300}, {"x": 4215, "y": 3345}], "lookAngle": 1.57},
            {"id": "ven40_41", "role": "rifle", "x": 4513, "y": 3360, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4513, "y": 3360}, {"x": 4578, "y": 3315}], "lookAngle": 1.57},
            {"id": "ven40_42", "role": "rifle", "x": 4146, "y": 3710, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4146, "y": 3710}, {"x": 4081, "y": 3665}], "lookAngle": 1.57},
            {"id": "ven40_43", "role": "heavy", "x": 4402, "y": 3367, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4402, "y": 3367}, {"x": 4467, "y": 3412}], "lookAngle": 1.57},
            {"id": "ven40_44", "role": "rifle", "x": 4337, "y": 3710, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4337, "y": 3710}, {"x": 4272, "y": 3665}], "lookAngle": 1.57},
            {"id": "ven40_45", "role": "officer", "x": 6965, "y": 3360, "hp": 145, "visionRange": 255, "fov": 1.15, "patrol": [{"x": 6965, "y": 3360}, {"x": 7030, "y": 3405}], "lookAngle": 1.57},
            {"id": "ven40_46", "role": "sniper", "x": 6941, "y": 3710, "hp": 115, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 6941, "y": 3710}, {"x": 6876, "y": 3665}], "lookAngle": 1.57},
            {"id": "ven40_47", "role": "at", "x": 6978, "y": 3421, "hp": 135, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6978, "y": 3421}, {"x": 7043, "y": 3376}], "lookAngle": 1.57},
            {"id": "ven40_48", "role": "rifle", "x": 6852, "y": 3300, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6852, "y": 3300}, {"x": 6787, "y": 3345}], "lookAngle": 1.57},
            {"id": "ven40_49", "role": "heavy", "x": 7042, "y": 3360, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 7042, "y": 3360}, {"x": 7107, "y": 3315}], "lookAngle": 1.57},
            {"id": "ven40_50", "role": "rifle", "x": 6744, "y": 3710, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6744, "y": 3710}, {"x": 6679, "y": 3665}], "lookAngle": 1.57},
            {"id": "ven40_51", "role": "rifle", "x": 6951, "y": 3367, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6951, "y": 3367}, {"x": 7016, "y": 3412}], "lookAngle": 1.57},
            {"id": "ven40_52", "role": "rifle", "x": 6899, "y": 3710, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6899, "y": 3710}, {"x": 6834, "y": 3665}], "lookAngle": 1.57},
            {"id": "ven40_53", "role": "heavy", "x": 2446, "y": 2438, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 2446, "y": 2438}, {"x": 2511, "y": 2483}], "lookAngle": 1.57},
            {"id": "ven40_54", "role": "rifle", "x": 2405, "y": 2455, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 2405, "y": 2455}, {"x": 2340, "y": 2410}], "lookAngle": 1.57},
            {"id": "ven40_55", "role": "officer", "x": 2471, "y": 2353, "hp": 145, "visionRange": 255, "fov": 1.15, "patrol": [{"x": 2471, "y": 2353}, {"x": 2536, "y": 2308}], "lookAngle": 1.57},
            {"id": "ven40_56", "role": "sniper", "x": 2247, "y": 2214, "hp": 115, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 2247, "y": 2214}, {"x": 2182, "y": 2259}], "lookAngle": 1.57},
            {"id": "ven40_57", "role": "at", "x": 2583, "y": 2421, "hp": 135, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 2583, "y": 2421}, {"x": 2648, "y": 2376}], "lookAngle": 1.57},
            {"id": "ven40_58", "role": "rifle", "x": 2055, "y": 2515, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 2055, "y": 2515}, {"x": 1990, "y": 2470}], "lookAngle": 1.57},
            {"id": "ven40_59", "role": "heavy", "x": 2423, "y": 2291, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 2423, "y": 2291}, {"x": 2488, "y": 2336}], "lookAngle": 1.57},
            {"id": "ven40_60", "role": "rifle", "x": 2329, "y": 2378, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 2329, "y": 2378}, {"x": 2264, "y": 2333}], "lookAngle": 1.57},
            {"id": "ven40_61", "role": "rifle", "x": 2552, "y": 2462, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 2552, "y": 2462}, {"x": 2617, "y": 2417}], "lookAngle": 1.57},
            {"id": "ven40_62", "role": "rifle", "x": 2298, "y": 2489, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 2298, "y": 2489}, {"x": 2233, "y": 2534}], "lookAngle": 1.57},
            {"id": "ven40_63", "role": "heavy", "x": 2723, "y": 2208, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 2723, "y": 2208}, {"x": 2788, "y": 2163}], "lookAngle": 1.57},
            {"id": "ven40_64", "role": "rifle", "x": 2404, "y": 2412, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 2404, "y": 2412}, {"x": 2339, "y": 2367}], "lookAngle": 1.57},
            {"id": "ven40_65", "role": "officer", "x": 2478, "y": 2523, "hp": 145, "visionRange": 255, "fov": 1.15, "patrol": [{"x": 2478, "y": 2523}, {"x": 2543, "y": 2568}], "lookAngle": 1.57},
            {"id": "ven40_66", "role": "sniper", "x": 2321, "y": 2553, "hp": 115, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 2321, "y": 2553}, {"x": 2256, "y": 2508}], "lookAngle": 1.57},
            {"id": "ven40_67", "role": "at", "x": 2672, "y": 2388, "hp": 135, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 2672, "y": 2388}, {"x": 2737, "y": 2343}], "lookAngle": 1.57},
            {"id": "ven40_68", "role": "rifle", "x": 2172, "y": 2370, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 2172, "y": 2370}, {"x": 2107, "y": 2415}], "lookAngle": 1.57},
            {"id": "ven40_69", "role": "heavy", "x": 2443, "y": 2492, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 2443, "y": 2492}, {"x": 2508, "y": 2447}], "lookAngle": 1.57},
            {"id": "ven40_70", "role": "rifle", "x": 2388, "y": 2636, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 2388, "y": 2636}, {"x": 2323, "y": 2591}], "lookAngle": 1.57},
            {"id": "ven40_71", "role": "rifle", "x": 2489, "y": 2407, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 2489, "y": 2407}, {"x": 2554, "y": 2452}], "lookAngle": 1.57},
            {"id": "ven40_72", "role": "rifle", "x": 2215, "y": 2308, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 2215, "y": 2308}, {"x": 2150, "y": 2263}], "lookAngle": 1.57},
            {"id": "ven40_73", "role": "heavy", "x": 2617, "y": 2557, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 2617, "y": 2557}, {"x": 2682, "y": 2512}], "lookAngle": 1.57},
            {"id": "ven40_74", "role": "rifle", "x": 2007, "y": 2440, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 2007, "y": 2440}, {"x": 1942, "y": 2485}], "lookAngle": 1.57},
            {"id": "ven40_75", "role": "officer", "x": 6446, "y": 2398, "hp": 145, "visionRange": 255, "fov": 1.15, "patrol": [{"x": 6446, "y": 2398}, {"x": 6511, "y": 2443}], "lookAngle": 1.57},
            {"id": "ven40_76", "role": "sniper", "x": 6405, "y": 2415, "hp": 115, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 6405, "y": 2415}, {"x": 6340, "y": 2370}], "lookAngle": 1.57},
            {"id": "ven40_77", "role": "at", "x": 6471, "y": 2313, "hp": 135, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6471, "y": 2313}, {"x": 6536, "y": 2268}], "lookAngle": 1.57},
            {"id": "ven40_78", "role": "rifle", "x": 6247, "y": 2174, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6247, "y": 2174}, {"x": 6182, "y": 2219}], "lookAngle": 1.57},
            {"id": "ven40_79", "role": "heavy", "x": 6583, "y": 2381, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6583, "y": 2381}, {"x": 6648, "y": 2336}], "lookAngle": 1.57},
            {"id": "ven40_80", "role": "rifle", "x": 6055, "y": 2475, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6055, "y": 2475}, {"x": 5990, "y": 2430}], "lookAngle": 1.57},
            {"id": "ven40_81", "role": "rifle", "x": 6423, "y": 2251, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6423, "y": 2251}, {"x": 6488, "y": 2296}], "lookAngle": 1.57},
            {"id": "ven40_82", "role": "rifle", "x": 6329, "y": 2338, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6329, "y": 2338}, {"x": 6264, "y": 2293}], "lookAngle": 1.57},
            {"id": "ven40_83", "role": "heavy", "x": 6552, "y": 2422, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6552, "y": 2422}, {"x": 6617, "y": 2377}], "lookAngle": 1.57},
            {"id": "ven40_84", "role": "rifle", "x": 6298, "y": 2449, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6298, "y": 2449}, {"x": 6233, "y": 2494}], "lookAngle": 1.57},
            {"id": "ven40_85", "role": "officer", "x": 6723, "y": 2168, "hp": 145, "visionRange": 255, "fov": 1.15, "patrol": [{"x": 6723, "y": 2168}, {"x": 6788, "y": 2123}], "lookAngle": 1.57},
            {"id": "ven40_86", "role": "sniper", "x": 6404, "y": 2372, "hp": 115, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 6404, "y": 2372}, {"x": 6339, "y": 2327}], "lookAngle": 1.57},
            {"id": "ven40_87", "role": "at", "x": 6478, "y": 2483, "hp": 135, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6478, "y": 2483}, {"x": 6543, "y": 2528}], "lookAngle": 1.57},
            {"id": "ven40_88", "role": "rifle", "x": 6321, "y": 2513, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6321, "y": 2513}, {"x": 6256, "y": 2468}], "lookAngle": 1.57},
            {"id": "ven40_89", "role": "heavy", "x": 6672, "y": 2348, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6672, "y": 2348}, {"x": 6737, "y": 2303}], "lookAngle": 1.57},
            {"id": "ven40_90", "role": "rifle", "x": 6172, "y": 2330, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6172, "y": 2330}, {"x": 6107, "y": 2375}], "lookAngle": 1.57},
            {"id": "ven40_91", "role": "rifle", "x": 6443, "y": 2452, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6443, "y": 2452}, {"x": 6508, "y": 2407}], "lookAngle": 1.57},
            {"id": "ven40_92", "role": "rifle", "x": 6388, "y": 2596, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6388, "y": 2596}, {"x": 6323, "y": 2551}], "lookAngle": 1.57},
            {"id": "ven40_93", "role": "heavy", "x": 6489, "y": 2367, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6489, "y": 2367}, {"x": 6554, "y": 2412}], "lookAngle": 1.57},
            {"id": "ven40_94", "role": "rifle", "x": 6215, "y": 2268, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 6215, "y": 2268}, {"x": 6150, "y": 2223}], "lookAngle": 1.57},
            {"id": "ven40_95", "role": "officer", "x": 4430, "y": 2596, "hp": 145, "visionRange": 255, "fov": 1.15, "patrol": [{"x": 4430, "y": 2596}, {"x": 4495, "y": 2641}], "lookAngle": 1.57},
            {"id": "ven40_96", "role": "sniper", "x": 4383, "y": 2611, "hp": 115, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 4383, "y": 2611}, {"x": 4318, "y": 2566}], "lookAngle": 1.57},
            {"id": "ven40_97", "role": "at", "x": 4457, "y": 2521, "hp": 135, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4457, "y": 2521}, {"x": 4522, "y": 2476}], "lookAngle": 1.57},
            {"id": "ven40_98", "role": "rifle", "x": 4205, "y": 2400, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4205, "y": 2400}, {"x": 4140, "y": 2445}], "lookAngle": 1.57},
            {"id": "ven40_99", "role": "heavy", "x": 4584, "y": 2581, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4584, "y": 2581}, {"x": 4649, "y": 2536}], "lookAngle": 1.57},
            {"id": "ven40_100", "role": "rifle", "x": 3988, "y": 2663, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 3988, "y": 2663}, {"x": 3923, "y": 2618}], "lookAngle": 1.57},
            {"id": "ven40_101", "role": "rifle", "x": 4403, "y": 2467, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4403, "y": 2467}, {"x": 4468, "y": 2512}], "lookAngle": 1.57},
            {"id": "ven40_102", "role": "rifle", "x": 4298, "y": 2543, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4298, "y": 2543}, {"x": 4233, "y": 2498}], "lookAngle": 1.57},
            {"id": "ven40_103", "role": "heavy", "x": 4550, "y": 2617, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4550, "y": 2617}, {"x": 4615, "y": 2572}], "lookAngle": 1.57},
            {"id": "ven40_104", "role": "rifle", "x": 4262, "y": 2640, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4262, "y": 2640}, {"x": 4197, "y": 2685}], "lookAngle": 1.57},
            {"id": "ven40_105", "role": "officer", "x": 4743, "y": 2395, "hp": 145, "visionRange": 255, "fov": 1.15, "patrol": [{"x": 4743, "y": 2395}, {"x": 4808, "y": 2350}], "lookAngle": 1.57},
            {"id": "ven40_106", "role": "sniper", "x": 4382, "y": 2573, "hp": 115, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 4382, "y": 2573}, {"x": 4317, "y": 2528}], "lookAngle": 1.57},
            {"id": "ven40_107", "role": "at", "x": 4466, "y": 2670, "hp": 135, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4466, "y": 2670}, {"x": 4531, "y": 2715}], "lookAngle": 1.57},
            {"id": "ven40_108", "role": "rifle", "x": 4288, "y": 2696, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4288, "y": 2696}, {"x": 4223, "y": 2651}], "lookAngle": 1.57},
            {"id": "ven40_109", "role": "heavy", "x": 4685, "y": 2552, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4685, "y": 2552}, {"x": 4750, "y": 2507}], "lookAngle": 1.57},
            {"id": "ven40_110", "role": "rifle", "x": 4119, "y": 2536, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4119, "y": 2536}, {"x": 4054, "y": 2581}], "lookAngle": 1.57},
            {"id": "ven40_111", "role": "rifle", "x": 4426, "y": 2643, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4426, "y": 2643}, {"x": 4491, "y": 2598}], "lookAngle": 1.57},
            {"id": "ven40_112", "role": "rifle", "x": 4363, "y": 2769, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4363, "y": 2769}, {"x": 4298, "y": 2724}], "lookAngle": 1.57},
            {"id": "ven40_113", "role": "heavy", "x": 4432, "y": 1619, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4432, "y": 1619}, {"x": 4497, "y": 1664}], "lookAngle": 1.57},
            {"id": "ven40_114", "role": "rifle", "x": 4382, "y": 1637, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4382, "y": 1637}, {"x": 4317, "y": 1592}], "lookAngle": 1.57},
            {"id": "ven40_115", "role": "officer", "x": 4462, "y": 1529, "hp": 145, "visionRange": 255, "fov": 1.15, "patrol": [{"x": 4462, "y": 1529}, {"x": 4527, "y": 1484}], "lookAngle": 1.57},
            {"id": "ven40_116", "role": "sniper", "x": 4190, "y": 1381, "hp": 115, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 4190, "y": 1381}, {"x": 4125, "y": 1426}], "lookAngle": 1.57},
            {"id": "ven40_117", "role": "at", "x": 4599, "y": 1601, "hp": 135, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4599, "y": 1601}, {"x": 4664, "y": 1556}], "lookAngle": 1.57},
            {"id": "ven40_118", "role": "rifle", "x": 3956, "y": 1700, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 3956, "y": 1700}, {"x": 3891, "y": 1655}], "lookAngle": 1.57},
            {"id": "ven40_119", "role": "heavy", "x": 4403, "y": 1463, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4403, "y": 1463}, {"x": 4468, "y": 1508}], "lookAngle": 1.57},
            {"id": "ven40_120", "role": "rifle", "x": 4290, "y": 1555, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4290, "y": 1555}, {"x": 4225, "y": 1510}], "lookAngle": 1.57},
            {"id": "ven40_121", "role": "rifle", "x": 4561, "y": 1645, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4561, "y": 1645}, {"x": 4626, "y": 1600}], "lookAngle": 1.57},
            {"id": "ven40_122", "role": "rifle", "x": 4251, "y": 1673, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4251, "y": 1673}, {"x": 4186, "y": 1718}], "lookAngle": 1.57},
            {"id": "ven40_123", "role": "heavy", "x": 4769, "y": 1375, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4769, "y": 1375}, {"x": 4834, "y": 1330}], "lookAngle": 1.57},
            {"id": "ven40_124", "role": "rifle", "x": 4380, "y": 1592, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4380, "y": 1592}, {"x": 4315, "y": 1547}], "lookAngle": 1.57},
            {"id": "ven40_125", "role": "officer", "x": 4471, "y": 1709, "hp": 145, "visionRange": 255, "fov": 1.15, "patrol": [{"x": 4471, "y": 1709}, {"x": 4536, "y": 1754}], "lookAngle": 1.57},
            {"id": "ven40_126", "role": "sniper", "x": 4279, "y": 1741, "hp": 115, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 4279, "y": 1741}, {"x": 4214, "y": 1696}], "lookAngle": 1.57},
            {"id": "ven40_127", "role": "at", "x": 4707, "y": 1567, "hp": 135, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4707, "y": 1567}, {"x": 4772, "y": 1522}], "lookAngle": 1.57},
            {"id": "ven40_128", "role": "rifle", "x": 4098, "y": 1547, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4098, "y": 1547}, {"x": 4033, "y": 1592}], "lookAngle": 1.57},
            {"id": "ven40_129", "role": "heavy", "x": 4428, "y": 1676, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4428, "y": 1676}, {"x": 4493, "y": 1631}], "lookAngle": 1.57},
            {"id": "ven40_130", "role": "rifle", "x": 4361, "y": 1830, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4361, "y": 1830}, {"x": 4296, "y": 1785}], "lookAngle": 1.57},
            {"id": "ven40_131", "role": "rifle", "x": 4484, "y": 1586, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4484, "y": 1586}, {"x": 4549, "y": 1631}], "lookAngle": 1.57},
            {"id": "ven40_132", "role": "rifle", "x": 4150, "y": 1481, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4150, "y": 1481}, {"x": 4085, "y": 1436}], "lookAngle": 1.57},
            {"id": "ven40_133", "role": "heavy", "x": 4640, "y": 1745, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4640, "y": 1745}, {"x": 4705, "y": 1700}], "lookAngle": 1.57},
            {"id": "ven40_134", "role": "rifle", "x": 4427, "y": 890, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4427, "y": 890}, {"x": 4492, "y": 935}], "lookAngle": 1.57},
            {"id": "ven40_135", "role": "officer", "x": 4384, "y": 899, "hp": 145, "visionRange": 255, "fov": 1.15, "patrol": [{"x": 4384, "y": 899}, {"x": 4319, "y": 854}], "lookAngle": 1.57},
            {"id": "ven40_136", "role": "sniper", "x": 4453, "y": 842, "hp": 115, "visionRange": 320, "fov": 1.15, "patrol": [{"x": 4453, "y": 842}, {"x": 4518, "y": 797}], "lookAngle": 1.57},
            {"id": "ven40_137", "role": "at", "x": 4220, "y": 764, "hp": 135, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4220, "y": 764}, {"x": 4155, "y": 809}], "lookAngle": 1.57},
            {"id": "ven40_138", "role": "rifle", "x": 4570, "y": 881, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4570, "y": 881}, {"x": 4635, "y": 836}], "lookAngle": 1.57},
            {"id": "ven40_139", "role": "heavy", "x": 4019, "y": 933, "hp": 215, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4019, "y": 933}, {"x": 3954, "y": 888}], "lookAngle": 1.57},
            {"id": "ven40_140", "role": "rifle", "x": 4403, "y": 807, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4403, "y": 807}, {"x": 4468, "y": 852}], "lookAngle": 1.57},
            {"id": "ven40_141", "role": "rifle", "x": 4305, "y": 856, "hp": 125, "visionRange": 225, "fov": 1.15, "patrol": [{"x": 4305, "y": 856}, {"x": 4240, "y": 811}], "lookAngle": 1.57}
        ]
    },
    // =========================================================================
    // OP-41 BÃO TUYẾT ĐÊM ĐÔNG — ĐẶC NHIỆM MỸ GIẢI CỨU TỔNG THỐNG VLADIMIR PUTIN KHỎI PHE ĐẢO CHÍNH (9200x5600 HƯ CẤU!)
    // =========================================================================
    {
        id: 41,
        code: 'OP-41', samDoctrine: 'ru_soviet',
        baseReward: 10800,
        fogOfWar: true,
        isNight: true,
        requireSquadExtract: true,
        worldW: 9200, worldH: 5600,
        name: 'BÃO TUYẾT ĐÊM ĐÔNG: GIẢI CỨU TỔNG THỐNG VLADIMIR PUTIN (HƯ CẤU)',
        inspiration: '❄️ SIÊU CHIẾN DỊCH HƯ CẤU LỚN & KHÓ NHẤT GAME (9200×5600)! • 🇺🇸 Tổng thống Mỹ Joe Biden phái đặc nhiệm đột nhập căn cứ Nga bị phe đảo chính chiếm giữ • 🛡️ 208 địch, 10 trận địa S-300/Buk/S-125, Sân bay quân sự & Boong-ke Trung tâm • 🚁 Giải cứu Vladimir Putin đưa ra LZ Rừng Thông Tây Bắc!',
        terrain: 'moscow_coup_fortress', terrainLabel: 'Căn Cứ Quân Sự Nga Mùa Đông (Đêm Tuyết) — Sông Băng, Sân Bay & Boong-ke Trung Tâm (9200×5600)',
        weather: 'snow', difficulty: '★★★★★★★★★★ (SIÊU HƯ CẤU CỰC HẠN)', diffColor: 'text-sky-300',
        briefing: 'KỊCH BẢN HƯ CẤU — CHIẾN DỊCH GIẢI CỨU KHẨN CẤP (9200×5600): Một nhóm tướng lĩnh quân đội Nga bất ngờ phát động đảo chính và giam giữ Tổng thống Vladimir Putin bên trong Boong-ke Chỉ Huy Trung Tâm của một đại căn cứ quân sự phủ tuyết. Để ngăn chặn nguy cơ mất kiểm soát kho vũ khí hạt nhân toàn cầu, Tổng thống Mỹ Joe Biden ra lệnh khẩn cho đội đặc nhiệm tinh nhuệ xâm nhập bí mật từ rừng thông Tây Nam! Nhiệm vụ: (1) Cắt điện 2 Trạm Biến Áp đánh sập lưới an ninh căn cứ; (2) Gây nhiễu Đài Chỉ Huy S-300 & Trung tâm Liên lạc để vô hiệu hóa toàn bộ 10 tổ hợp phòng không S-300PMU-2/Buk-M2E/S-125 và cắt sóng chi viện; (3) Đột kích Boong-ke Trung Tâm, hạ Tướng cầm đầu đảo chính, giải cứu Tổng thống Vladimir Putin và hộ tống an toàn ra điểm tập kết trực thăng LZ Rừng Thông Tây Bắc!',
        extraction: { x: 1420, y: 520, r: 170, label: '🚁 ĐIỂM TẬP KẾT TRỰC THĂNG LZ RỪNG THÔNG TÂY BẮC', type: 'heli' },
        riverPoints: [
            { x: -40, y: 3820, w: 132 }, { x: 1250, y: 3740, w: 130 },
            { x: 1950, y: 3620, w: 128 }, { x: 3250, y: 3760, w: 136 },
            { x: 4600, y: 3580, w: 138 }, { x: 5950, y: 3740, w: 132 },
            { x: 7250, y: 3560, w: 130 }, { x: 8380, y: 3690, w: 132 },
            { x: 9260, y: 3610, w: 132 }
        ],
        bridges: [
            { x: 1860, y: 3490, w: 180, h: 265, label: 'CẦU PHAO GỖ TÂY' },
            { x: 4510, y: 3450, w: 190, h: 265, label: 'CẦU ĐÁ QUÂN SỰ TRUNG TÂM' },
            { x: 7160, y: 3430, w: 195, h: 265, label: 'CẦU SẮT ĐƯỜNG RAY ĐÔNG' }
        ],
        squadSpawns: [
            { x: 340, y: 4940 }, { x: 390, y: 4970 }, { x: 440, y: 4940 },
            { x: 340, y: 5020 }, { x: 390, y: 5050 }, { x: 440, y: 5020 }
        ],
        // 10 Layered Russian Air-Defense Batteries (S-300PMU-2, Buk-M2E, S-125 Pechora)
        samSites: [
            { id: 'sam41_1', x: 1520, y: 2180, label: 'S-300PMU-2 VÀNH ĐAI TÂY' },
            { id: 'sam41_2', x: 2560, y: 1980, label: 'S-300PMU-2 BẮC SỞ CHỈ HUY' },
            { id: 'sam41_3', x: 3380, y: 2620, label: 'S-125 PECHORA ĐẠI LỘ TÂY' },
            { id: 'sam41_4', x: 5820, y: 2620, label: 'BUK-M2E ĐẠI LỘ ĐÔNG' },
            { id: 'sam41_5', x: 7340, y: 2120, label: 'S-300PMU-2 TRUNG TÂM LIÊN LẠC' },
            { id: 'sam41_6', x: 8220, y: 2740, label: 'S-125 PECHORA VÀNH ĐAI ĐÔNG' },
            { id: 'sam41_7', x: 3360, y: 1120, label: 'BUK-M2E BẢO VỆ BOONG-KE TÂY' },
            { id: 'sam41_8', x: 5820, y: 1120, label: 'BUK-M2E BẢO VỆ BOONG-KE ĐÔNG' },
            { id: 'sam41_9', x: 4600, y: 980,  label: 'S-300PMU-2 ĐỒI BẮC BOONG-KE' },
            { id: 'sam41_10', x: 8560, y: 980, label: 'S-125 PECHORA SÂN BAY ĐÔNG BẮC' }
        ],
        // 10 Crenellated Zigzag Snow Defense Trenches
        trenches: [
            [{ x: 1220, y: 3960 }, { x: 1680, y: 3960 }, { x: 2220, y: 3980 }],
            [{ x: 4120, y: 3960 }, { x: 4600, y: 3940 }, { x: 5080, y: 3960 }],
            [{ x: 6780, y: 3960 }, { x: 7250, y: 3940 }, { x: 7780, y: 3960 }],
            [{ x: 2020, y: 2840 }, { x: 2500, y: 2860 }, { x: 2980, y: 2840 }],
            [{ x: 6220, y: 2840 }, { x: 6700, y: 2860 }, { x: 7180, y: 2840 }],
            [{ x: 3720, y: 2140 }, { x: 4320, y: 2140 }, { x: 4880, y: 2140 }, { x: 5480, y: 2140 }],
            [{ x: 3720, y: 1140 }, { x: 4600, y: 1120 }, { x: 5480, y: 1140 }],
            [{ x: 4120, y: 780 }, { x: 4600, y: 760 }, { x: 5080, y: 780 }],
            [{ x: 5980, y: 1020 }, { x: 7120, y: 1020 }, { x: 8220, y: 1020 }],
            [{ x: 2220, y: 1120 }, { x: 2760, y: 1120 }, { x: 3240, y: 1120 }]
        ],
        mountains: [
            { x: 840, y: 1420, r: 260, label: 'ĐỒI TUYẾT TAIGA TÂY' },
            { x: 2680, y: 480, r: 240, label: 'DÃY ĐỒI BẮC CĂN CỨ' },
            { x: 5180, y: 460, r: 230, label: 'ĐỒI THÔNG PHỦ TUYẾT' },
            { x: 8780, y: 1840, r: 260, label: 'SƯỜN NÚI ĐÔNG CĂN CỨ' }
        ],
        floors: [
            // GRAND UNDERGROUND COMMAND BUNKER (Holding Vladimir Putin)
            { x: 4040, y: 1320, w: 1120, h: 660, color: '#334155', label: '🏛️ BOONG-KE CHỈ HUY TRUNG TÂM (GIAM GIỮ TỔNG THỐNG PUTIN)' },
            // 2 HIGH-VOLTAGE POWER SUBSTATIONS
            { x: 1420, y: 4180, w: 500, h: 340, color: '#1e293b', label: '⚡ TRẠM BIẾN ÁP CĂN CỨ TÂY (CẮT ĐIỆN)' },
            { x: 7180, y: 4160, w: 500, h: 340, color: '#1e293b', label: '⚡ TRẠM BIẾN ÁP CĂN CỨ ĐÔNG (CẮT ĐIỆN)' },
            // AIR-DEFENSE S-300 COMMAND & MILITARY COMMS CENTER
            { x: 2220, y: 2280, w: 580, h: 380, color: '#1e293b', label: '📡 ĐÀI CHỈ HUY PHÒNG KHÔNG S-300PMU-2' },
            { x: 6420, y: 2260, w: 580, h: 380, color: '#1e293b', label: '📻 TRUNG TÂM THÔNG TIN & TÁC CHIẾN ĐIỆN TỬ' },
            // GARRISON & ARMOR DEPOTS
            { x: 4220, y: 2500, w: 760, h: 340, color: '#3f3f46', label: '🛡️ SÂN DUYỆT BINH & KHO CƠ GIỚI PHE ĐẢO CHÍNH' },
            { x: 2980, y: 4320, w: 540, h: 280, color: '#3f3f46', label: 'DOANH TRẠI CƠ GIỚI TÂY NAM' },
            { x: 5680, y: 4320, w: 540, h: 280, color: '#3f3f46', label: 'DOANH TRẠI ĐẶC NHIỆM ĐẢO CHÍNH ĐÔNG NAM' },
            { x: 2680, y: 1420, w: 540, h: 280, color: '#2f3a32', label: 'DOANH TRẠI CẬN VỆ BOONG-KE TÂY' },
            { x: 5980, y: 1420, w: 540, h: 280, color: '#2f3a32', label: 'NHÀ CHỨA KỸ THUẬT SÂN BAY QUÂN SỰ' }
        ],
        vantagePoints: [
            { x: 1740, y: 3920, r: 46, label: '🗼 CHÒI GÁC CẦU PHAO TÂY' },
            { x: 4340, y: 3860, r: 46, label: '🗼 CHÒI GÁC CẦU ĐÁ TRUNG TÂM' },
            { x: 7460, y: 3840, r: 46, label: '🗼 CHÒI GÁC CẦU ĐƯỜNG SẮT ĐÔNG' },
            { x: 1920, y: 2180, r: 48, label: '🗼 CHÒI GÁC HẦM TÊN LỬA ICBM TÂY' },
            { x: 7120, y: 2160, r: 48, label: '🗼 CHÒI GÁC TRẠM RADOME ĐÔNG' },
            { x: 3820, y: 2040, r: 50, label: '🗼 CHÒI GÁC ĐÈN PHA BOONG-KE TÂY' },
            { x: 5380, y: 2040, r: 50, label: '🗼 CHÒI GÁC ĐÈN PHA BOONG-KE ĐÔNG' },
            { x: 4600, y: 1650, r: 58, label: '🏛️ NÓC PHÁO ĐÀI BOONG-KE NGÔI SAO ĐỎ' }
        ],
        walls: [
            ...boxWalls('bnk41', 4040, 1320, 1120, 660, [{ side: 'left', start: 250, end: 410 }, { side: 'right', start: 250, end: 410 }, { side: 'bottom', start: 460, end: 660 }, { side: 'top', start: 460, end: 660 }]),
            ...boxWalls('pw41', 1420, 4180, 500, 340, [{ side: 'bottom', start: 170, end: 330 }, { side: 'right', start: 110, end: 230 }]),
            ...boxWalls('pe41', 7180, 4160, 500, 340, [{ side: 'bottom', start: 170, end: 330 }, { side: 'left', start: 110, end: 230 }]),
            ...boxWalls('ad41', 2220, 2280, 580, 380, [{ side: 'bottom', start: 200, end: 380 }, { side: 'right', start: 120, end: 260 }]),
            ...boxWalls('cm41', 6420, 2260, 580, 380, [{ side: 'bottom', start: 200, end: 380 }, { side: 'left', start: 120, end: 260 }]),
            ...boxWalls('dp41', 4220, 2500, 760, 340, [{ side: 'top', start: 280, end: 480 }, { side: 'bottom', start: 280, end: 480 }]),
            ...boxWalls('wg41', 2680, 1420, 540, 280, [{ side: 'top', start: 180, end: 360 }, { side: 'bottom', start: 180, end: 360 }]),
            ...boxWalls('eg41', 5980, 1420, 540, 280, [{ side: 'top', start: 180, end: 360 }, { side: 'bottom', start: 180, end: 360 }]),
            // 16 Breachable Barbed-Wire Perimeter Fences (ném lựu đạn [G] hoặc 40mm [U] để phá mở đường!)
            { id: 'bw41_1', x1: 1180, y1: 4580, x2: 1420, y2: 4580, type: 'fence', blocksMove: true },
            { id: 'bw41_2', x1: 1920, y1: 4580, x2: 2220, y2: 4580, type: 'fence', blocksMove: true },
            { id: 'bw41_3', x1: 6860, y1: 4560, x2: 7180, y2: 4560, type: 'fence', blocksMove: true },
            { id: 'bw41_4', x1: 7680, y1: 4560, x2: 7980, y2: 4560, type: 'fence', blocksMove: true },
            { id: 'bw41_5', x1: 2040, y1: 2720, x2: 2380, y2: 2720, type: 'fence', blocksMove: true },
            { id: 'bw41_6', x1: 2620, y1: 2720, x2: 2960, y2: 2720, type: 'fence', blocksMove: true },
            { id: 'bw41_7', x1: 6240, y1: 2700, x2: 6580, y2: 2700, type: 'fence', blocksMove: true },
            { id: 'bw41_8', x1: 6820, y1: 2700, x2: 7160, y2: 2700, type: 'fence', blocksMove: true },
            // Star Citadel Double Razor-Wire Ring
            { id: 'bw41_9',  x1: 3740, y1: 2080, x2: 4240, y2: 2080, type: 'fence', blocksMove: true },
            { id: 'bw41_10', x1: 4960, y1: 2080, x2: 5460, y2: 2080, type: 'fence', blocksMove: true },
            { id: 'bw41_11', x1: 3740, y1: 1220, x2: 3740, y2: 1580, type: 'fence', blocksMove: true },
            { id: 'bw41_12', x1: 3740, y1: 1740, x2: 3740, y2: 2080, type: 'fence', blocksMove: true },
            { id: 'bw41_13', x1: 5460, y1: 1220, x2: 5460, y2: 1580, type: 'fence', blocksMove: true },
            { id: 'bw41_14', x1: 5460, y1: 1740, x2: 5460, y2: 2080, type: 'fence', blocksMove: true },
            { id: 'bw41_15', x1: 3740, y1: 1220, x2: 4320, y2: 1220, type: 'fence', blocksMove: true },
            { id: 'bw41_16', x1: 4880, y1: 1220, x2: 5460, y2: 1220, type: 'fence', blocksMove: true },
            // 10 Sandbag Firing Emplacements guarding crossings & citadel approaches
            { id: 'sb41_1', x1: 1720, y1: 3420, x2: 2120, y2: 3420, type: 'sandbag' },
            { id: 'sb41_2', x1: 4360, y1: 3380, x2: 4840, y2: 3380, type: 'sandbag' },
            { id: 'sb41_3', x1: 7040, y1: 3360, x2: 7480, y2: 3360, type: 'sandbag' },
            { id: 'sb41_4', x1: 4340, y1: 2140, x2: 4860, y2: 2140, type: 'sandbag' },
            { id: 'sb41_5', x1: 3860, y1: 1620, x2: 3860, y2: 1860, type: 'sandbag' },
            { id: 'sb41_6', x1: 5340, y1: 1620, x2: 5340, y2: 1860, type: 'sandbag' },
            { id: 'sb41_7', x1: 2180, y1: 2060, x2: 2560, y2: 2060, type: 'sandbag' },
            { id: 'sb41_8', x1: 6520, y1: 2040, x2: 6920, y2: 2040, type: 'sandbag' },
            { id: 'sb41_9', x1: 4380, y1: 1120, x2: 4820, y2: 1120, type: 'sandbag' },
            { id: 'sb41_10', x1: 5860, y1: 920, x2: 6260, y2: 920, type: 'sandbag' },
            // Checkpoint КПП Sandbag Bunkers
            { id: 'sb41_cp1', x1: 1490, y1: 4510, x2: 1550, y2: 4440, type: 'sandbag' },
            { id: 'sb41_cp2', x1: 4520, y1: 4145, x2: 4660, y2: 4145, type: 'sandbag' },
            { id: 'sb41_cp3', x1: 7250, y1: 4110, x2: 7390, y2: 4110, type: 'sandbag' },
            { id: 'sb41_cp4', x1: 2760, y1: 2710, x2: 2880, y2: 2685, type: 'sandbag' },
            { id: 'sb41_cp5', x1: 6220, y1: 2610, x2: 6340, y2: 2635, type: 'sandbag' }
        ],
        coverZones: [
            { x: 660, y: 4780, r: 70, style: 'bush' }, { x: 1120, y: 4580, r: 66, style: 'bush' },
            { x: 2320, y: 4380, r: 66, style: 'bush' }, { x: 3720, y: 4260, r: 66, style: 'bush' },
            { x: 5360, y: 4260, r: 66, style: 'bush' }, { x: 6720, y: 4380, r: 66, style: 'bush' },
            { x: 3480, y: 3100, r: 64, style: 'bush' },
            { x: 5720, y: 3100, r: 64, style: 'bush' }, { x: 7520, y: 3120, r: 64, style: 'bush' },
            { x: 3560, y: 1760, r: 64, style: 'bush' }, { x: 5640, y: 1760, r: 64, style: 'bush' },
            { x: 2120, y: 860, r: 66, style: 'bush' }, { x: 3420, y: 860, r: 66, style: 'bush' }
        ],
        trees: [
            { x: 580, y: 4680, r: 44 }, { x: 980, y: 4740, r: 44 }, { x: 2180, y: 4680, r: 44 },
            { x: 3820, y: 4680, r: 44 }, { x: 5420, y: 4680, r: 44 }, { x: 6680, y: 4680, r: 44 },
            { x: 1460, y: 3260, r: 44 }, { x: 3320, y: 3260, r: 44 }, { x: 5880, y: 3260, r: 44 },
            { x: 7720, y: 3260, r: 44 }, { x: 3480, y: 1620, r: 44 }, { x: 5720, y: 1620, r: 44 },
            { x: 1860, y: 680, r: 44 }, { x: 1020, y: 680, r: 44 }
        ],
        tunnels: [
            { id: 'tun_41_w', ax: 2510, ay: 2470, bx: 4140, by: 1820, label: '🚇 HẦM NGẦM ĐÀI S-300 ↔ BOONG-KE TRUNG TÂM' },
            { id: 'tun_41_e', ax: 6710, ay: 2450, bx: 5060, by: 1820, label: '🚇 HẦM NGẦM TRẠM LIÊN LẠC ↔ BOONG-KE TRUNG TÂM' }
        ],
        barrels: [
            { id: 'brl41_1', x: 1670, y: 4300 }, { id: 'brl41_2', x: 7430, y: 4280 },
            { id: 'brl41_3', x: 2510, y: 2520 }, { id: 'brl41_4', x: 6710, y: 2500 },
            { id: 'brl41_5', x: 4380, y: 1840 }, { id: 'brl41_6', x: 4820, y: 1840 }
        ],
        cameras: [
            { id: 'cam41_1', x: 1420, y: 4180, baseAngle: 1.57, sweepArc: 1.35, sweepSpeed: 0.72, range: 265, fov: 0.72, zone: 'moscow_grid' },
            { id: 'cam41_2', x: 7180, y: 4160, baseAngle: 1.57, sweepArc: 1.35, sweepSpeed: 0.72, range: 265, fov: 0.72, zone: 'moscow_grid' },
            { id: 'cam41_3', x: 2220, y: 2280, baseAngle: 1.57, sweepArc: 1.35, sweepSpeed: 0.70, range: 275, fov: 0.72, zone: 'moscow_grid' },
            { id: 'cam41_4', x: 6420, y: 2260, baseAngle: 1.57, sweepArc: 1.35, sweepSpeed: 0.70, range: 275, fov: 0.72, zone: 'moscow_grid' },
            { id: 'cam41_5', x: 4040, y: 1980, baseAngle: 1.2,  sweepArc: 1.4,  sweepSpeed: 0.75, range: 285, fov: 0.74, zone: 'moscow_grid' },
            { id: 'cam41_6', x: 5160, y: 1980, baseAngle: 1.9,  sweepArc: 1.4,  sweepSpeed: 0.75, range: 285, fov: 0.74, zone: 'moscow_grid' }
        ],
        lasers: [
            { id: 'las41_1', x1: 4500, y1: 1980, x2: 4700, y2: 1980, zone: 'moscow_grid' },
            { id: 'las41_2', x1: 4040, y1: 1570, x2: 4040, y2: 1730, zone: 'moscow_grid' },
            { id: 'las41_3', x1: 5160, y1: 1570, x2: 5160, y2: 1730, zone: 'moscow_grid' },
            { id: 'las41_4', x1: 4500, y1: 1320, x2: 4700, y2: 1320, zone: 'moscow_grid' }
        ],
        breakers: [
            { id: 'brk41_west', x: 1670, y: 4350, required: true, isCityPowerGrid: true, zone: 'moscow_grid', label: '⚡ TRẠM BIẾN ÁP CĂN CỨ TÂY' },
            { id: 'brk41_east', x: 7430, y: 4330, required: true, isCityPowerGrid: true, zone: 'moscow_grid', label: '⚡ TRẠM BIẾN ÁP CĂN CỨ ĐÔNG' }
        ],
        intels: [
            { id: 'int41_airdef', x: 2510, y: 2470, isAirDefJammer: true, label: '📡 GÂY NHIỄU HỆ THỐNG PHÒNG KHÔNG S-300 (TẮT 10 SAM)' },
            { id: 'int41_comms',  x: 6710, y: 2450, isCommsJammer: true,  label: '📻 GÂY NHIỄU TRUNG TÂM LIÊN LẠC PHE ĐẢO CHÍNH' }
        ],
        c4Targets: [],
        hostages: [
            { id: 'vip_putin_41', x: 4600, y: 1580, label: '👔 TỔNG THỐNG VLADIMIR PUTIN (GIẢI CỨU & HỘ TỐNG RA LZ)' }
        ],
        reinforcementSpawns: [
            { x: 8920, y: 2680 }, { x: 8920, y: 4380 }, { x: 260, y: 2640 }
        ],
        enemies: [
            {"id": "apc41_1", "role": "apc", "x": 1680, "y": 4720, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 1680, "y": 4720}, {"x": 2480, "y": 4720}], "lookAngle": 1.57, "name": "XE BỌC THÉP BTR-82A PHE ĐẢO CHÍNH #1"},
            {"id": "apc41_2", "role": "apc", "x": 3280, "y": 4640, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 3280, "y": 4640}, {"x": 4180, "y": 4640}], "lookAngle": 1.57, "name": "XE BỌC THÉP BTR-82A PHE ĐẢO CHÍNH #2"},
            {"id": "apc41_3", "role": "apc", "x": 5120, "y": 4640, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 5120, "y": 4640}, {"x": 6040, "y": 4640}], "lookAngle": 1.57, "name": "XE BỌC THÉP BTR-82A PHE ĐẢO CHÍNH #3"},
            {"id": "apc41_4", "role": "apc", "x": 6880, "y": 4720, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 6880, "y": 4720}, {"x": 7820, "y": 4720}], "lookAngle": 1.57, "name": "XE BỌC THÉP BTR-82A PHE ĐẢO CHÍNH #4"},
            {"id": "apc41_5", "role": "apc", "x": 1950, "y": 4120, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 1950, "y": 4120}, {"x": 1950, "y": 3260}], "lookAngle": 1.57, "name": "XE BỌC THÉP CẦU BĂNG TÂY #5"},
            {"id": "apc41_6", "role": "apc", "x": 4600, "y": 4120, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 4600, "y": 4120}, {"x": 4600, "y": 3260}], "lookAngle": 1.57, "name": "XE BỌC THÉP CẦU BĂNG TRUNG TÂM #6"},
            {"id": "apc41_7", "role": "apc", "x": 7250, "y": 4120, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 7250, "y": 4120}, {"x": 7250, "y": 3260}], "lookAngle": 1.57, "name": "XE BỌC THÉP CẦU BĂNG ĐÔNG #7"},
            {"id": "apc41_8", "role": "apc", "x": 1620, "y": 2940, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 1620, "y": 2940}, {"x": 2580, "y": 2940}], "lookAngle": 1.57, "name": "XE BỌC THÉP KHO CƠ GIỚI TÂY #8"},
            {"id": "apc41_9", "role": "apc", "x": 2920, "y": 2480, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 2920, "y": 2480}, {"x": 3780, "y": 2480}], "lookAngle": 1.57, "name": "XE BỌC THÉP VÀNH ĐAI TÂY #9"},
            {"id": "apc41_10", "role": "apc", "x": 4180, "y": 2860, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 4180, "y": 2860}, {"x": 5020, "y": 2860}], "lookAngle": 1.57, "name": "XE BỌC THÉP SÂN CHỈ HUY #10"},
            {"id": "apc41_11", "role": "apc", "x": 5480, "y": 2480, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 5480, "y": 2480}, {"x": 6340, "y": 2480}], "lookAngle": 1.57, "name": "XE BỌC THÉP VÀNH ĐAI ĐÔNG #11"},
            {"id": "apc41_12", "role": "apc", "x": 6920, "y": 2880, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 6920, "y": 2880}, {"x": 7880, "y": 2880}], "lookAngle": 1.57, "name": "XE BỌC THÉP TRẠM RADAR ĐÔNG #12"},
            {"id": "apc41_13", "role": "apc", "x": 3520, "y": 2040, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 3520, "y": 2040}, {"x": 4280, "y": 2040}], "lookAngle": 1.57, "name": "XE BỌC THÉP CẬN VỆ BOONG-KE TÂY #13"},
            {"id": "apc41_14", "role": "apc", "x": 4920, "y": 2040, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 4920, "y": 2040}, {"x": 5680, "y": 2040}], "lookAngle": 1.57, "name": "XE BỌC THÉP CẬN VỆ BOONG-KE ĐÔNG #14"},
            {"id": "apc41_15", "role": "apc", "x": 3580, "y": 1260, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 3580, "y": 1260}, {"x": 4340, "y": 1260}], "lookAngle": 1.57, "name": "XE BỌC THÉP BẮC BOONG-KE #15"},
            {"id": "apc41_16", "role": "apc", "x": 4860, "y": 1260, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 4860, "y": 1260}, {"x": 5620, "y": 1260}], "lookAngle": 1.57, "name": "XE BỌC THÉP BẮC BOONG-KE #16"},
            {"id": "apc41_17", "role": "apc", "x": 2240, "y": 1620, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 2240, "y": 1620}, {"x": 3080, "y": 1620}], "lookAngle": 1.57, "name": "XE BỌC THÉP TUẦN TRA TÂY BẮC #17"},
            {"id": "apc41_18", "role": "apc", "x": 6120, "y": 1620, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 6120, "y": 1620}, {"x": 6980, "y": 1620}], "lookAngle": 1.57, "name": "XE BỌC THÉP SÂN BAY QUÂN SỰ #18"},
            {"id": "apc41_19", "role": "apc", "x": 6420, "y": 1080, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 6420, "y": 1080}, {"x": 7420, "y": 1080}], "lookAngle": 1.57, "name": "XE BỌC THÉP ĐƯỜNG BĂNG ĐÔNG BẮC #19"},
            {"id": "apc41_20", "role": "apc", "x": 7680, "y": 2120, "hp": 640, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 7680, "y": 2120}, {"x": 7680, "y": 2880}], "lookAngle": 1.57, "name": "XE BỌC THÉP VÀNH ĐAI ĐÔNG #20"},
            {"id": "tur41_1", "role": "turret", "x": 1380, "y": 4360, "hp": 360, "visionRange": 335, "fov": 1.35, "patrol": [{"x": 1380, "y": 4360}], "lookAngle": 2.3, "name": "Ụ SÚNG TRẠM ĐIỆN TÂY #1"},
            {"id": "tur41_2", "role": "turret", "x": 1940, "y": 4360, "hp": 360, "visionRange": 335, "fov": 1.35, "patrol": [{"x": 1940, "y": 4360}], "lookAngle": 0.8, "name": "Ụ SÚNG TRẠM ĐIỆN TÂY #2"},
            {"id": "tur41_3", "role": "turret", "x": 7140, "y": 4340, "hp": 360, "visionRange": 335, "fov": 1.35, "patrol": [{"x": 7140, "y": 4340}], "lookAngle": 2.3, "name": "Ụ SÚNG TRẠM ĐIỆN ĐÔNG #3"},
            {"id": "tur41_4", "role": "turret", "x": 7720, "y": 4340, "hp": 360, "visionRange": 335, "fov": 1.35, "patrol": [{"x": 7720, "y": 4340}], "lookAngle": 0.8, "name": "Ụ SÚNG TRẠM ĐIỆN ĐÔNG #4"},
            {"id": "tur41_5", "role": "turret", "x": 2160, "y": 2620, "hp": 360, "visionRange": 335, "fov": 1.35, "patrol": [{"x": 2160, "y": 2620}], "lookAngle": 2.1, "name": "Ụ SÚNG PHÒNG KHÔNG S-300 #5"},
            {"id": "tur41_6", "role": "turret", "x": 2840, "y": 2620, "hp": 360, "visionRange": 335, "fov": 1.35, "patrol": [{"x": 2840, "y": 2620}], "lookAngle": 1.0, "name": "Ụ SÚNG PHÒNG KHÔNG S-300 #6"},
            {"id": "tur41_7", "role": "turret", "x": 6360, "y": 2620, "hp": 360, "visionRange": 335, "fov": 1.35, "patrol": [{"x": 6360, "y": 2620}], "lookAngle": 2.1, "name": "Ụ SÚNG TRUNG TÂM LIÊN LẠC #7"},
            {"id": "tur41_8", "role": "turret", "x": 7040, "y": 2620, "hp": 360, "visionRange": 335, "fov": 1.35, "patrol": [{"x": 7040, "y": 2620}], "lookAngle": 1.0, "name": "Ụ SÚNG TRUNG TÂM LIÊN LẠC #8"},
            {"id": "tur41_9", "role": "turret", "x": 3980, "y": 2020, "hp": 360, "visionRange": 335, "fov": 1.35, "patrol": [{"x": 3980, "y": 2020}], "lookAngle": 1.8, "name": "Ụ SÚNG CỔNG TÂY BOONG-KE #9"},
            {"id": "tur41_10", "role": "turret", "x": 5220, "y": 2020, "hp": 360, "visionRange": 335, "fov": 1.35, "patrol": [{"x": 5220, "y": 2020}], "lookAngle": 1.3, "name": "Ụ SÚNG CỔNG ĐÔNG BOONG-KE #10"},
            {"id": "tur41_11", "role": "turret", "x": 3980, "y": 1280, "hp": 360, "visionRange": 335, "fov": 1.35, "patrol": [{"x": 3980, "y": 1280}], "lookAngle": -1.8, "name": "Ụ SÚNG BẮC BOONG-KE #11"},
            {"id": "tur41_12", "role": "turret", "x": 5220, "y": 1280, "hp": 360, "visionRange": 335, "fov": 1.35, "patrol": [{"x": 5220, "y": 1280}], "lookAngle": -1.3, "name": "Ụ SÚNG BẮC BOONG-KE #12"},
            {"id": "tur41_13", "role": "turret", "x": 5860, "y": 1020, "hp": 360, "visionRange": 335, "fov": 1.35, "patrol": [{"x": 5860, "y": 1020}], "lookAngle": 2.2, "name": "Ụ SÚNG ĐẦU ĐƯỜNG BĂNG #13"},
            {"id": "tur41_14", "role": "turret", "x": 8280, "y": 1020, "hp": 360, "visionRange": 335, "fov": 1.35, "patrol": [{"x": 8280, "y": 1020}], "lookAngle": 1.0, "name": "Ụ SÚNG CUỐI ĐƯỜNG BĂNG #14"},
            {"id": "dog41_1", "role": "robodog", "x": 1540, "y": 4480, "hp": 270, "visionRange": 280, "fov": 1.4, "patrol": [{"x": 1540, "y": 4480}, {"x": 1880, "y": 4480}], "lookAngle": 1.57, "name": "CHÓ ROBOT CĂN CỨ NGA #1"},
            {"id": "dog41_2", "role": "robodog", "x": 7240, "y": 4480, "hp": 270, "visionRange": 280, "fov": 1.4, "patrol": [{"x": 7240, "y": 4480}, {"x": 7620, "y": 4480}], "lookAngle": 1.57, "name": "CHÓ ROBOT CĂN CỨ NGA #2"},
            {"id": "dog41_3", "role": "robodog", "x": 2320, "y": 2740, "hp": 270, "visionRange": 280, "fov": 1.4, "patrol": [{"x": 2320, "y": 2740}, {"x": 2780, "y": 2740}], "lookAngle": 1.57, "name": "CHÓ ROBOT CĂN CỨ NGA #3"},
            {"id": "dog41_4", "role": "robodog", "x": 6480, "y": 2740, "hp": 270, "visionRange": 280, "fov": 1.4, "patrol": [{"x": 6480, "y": 2740}, {"x": 6940, "y": 2740}], "lookAngle": 1.57, "name": "CHÓ ROBOT CĂN CỨ NGA #4"},
            {"id": "dog41_5", "role": "robodog", "x": 4320, "y": 3220, "hp": 270, "visionRange": 280, "fov": 1.4, "patrol": [{"x": 4320, "y": 3220}, {"x": 4880, "y": 3220}], "lookAngle": 1.57, "name": "CHÓ ROBOT CĂN CỨ NGA #5"},
            {"id": "dog41_6", "role": "robodog", "x": 4040, "y": 2180, "hp": 270, "visionRange": 280, "fov": 1.4, "patrol": [{"x": 4040, "y": 2180}, {"x": 4520, "y": 2180}], "lookAngle": 1.57, "name": "CHÓ ROBOT CĂN CỨ NGA #6"},
            {"id": "dog41_7", "role": "robodog", "x": 4680, "y": 2180, "hp": 270, "visionRange": 280, "fov": 1.4, "patrol": [{"x": 4680, "y": 2180}, {"x": 5160, "y": 2180}], "lookAngle": 1.57, "name": "CHÓ ROBOT CĂN CỨ NGA #7"},
            {"id": "dog41_8", "role": "robodog", "x": 4280, "y": 1780, "hp": 270, "visionRange": 280, "fov": 1.4, "patrol": [{"x": 4280, "y": 1780}, {"x": 4920, "y": 1780}], "lookAngle": 1.57, "name": "CHÓ ROBOT CĂN CỨ NGA #8"},
            {"id": "dog41_9", "role": "robodog", "x": 4280, "y": 1460, "hp": 270, "visionRange": 280, "fov": 1.4, "patrol": [{"x": 4280, "y": 1460}, {"x": 4920, "y": 1460}], "lookAngle": 1.57, "name": "CHÓ ROBOT CĂN CỨ NGA #9"},
            {"id": "dog41_10", "role": "robodog", "x": 4320, "y": 1040, "hp": 270, "visionRange": 280, "fov": 1.4, "patrol": [{"x": 4320, "y": 1040}, {"x": 4880, "y": 1040}], "lookAngle": 1.57, "name": "CHÓ ROBOT CĂN CỨ NGA #10"},
            {"id": "dog41_11", "role": "robodog", "x": 6420, "y": 1240, "hp": 270, "visionRange": 280, "fov": 1.4, "patrol": [{"x": 6420, "y": 1240}, {"x": 7020, "y": 1240}], "lookAngle": 1.57, "name": "CHÓ ROBOT CĂN CỨ NGA #11"},
            {"id": "dog41_12", "role": "robodog", "x": 2620, "y": 1240, "hp": 270, "visionRange": 280, "fov": 1.4, "patrol": [{"x": 2620, "y": 1240}, {"x": 3180, "y": 1240}], "lookAngle": 1.57, "name": "CHÓ ROBOT CĂN CỨ NGA #12"},
            {"id": "boss41_gen", "role": "boss", "isBoss": true, "name": "TƯỚNG CẦM ĐẦU ĐẢO CHÍNH (BOONG-KE TRUNG TÂM)", "x": 4600, "y": 1720, "hp": 680, "visionRange": 320, "fov": 1.3, "patrol": [{"x": 4420, "y": 1720}, {"x": 4780, "y": 1720}], "lookAngle": 1.57},
            {"id": "ru41_1", "role": "rifle", "x": 1680, "y": 4353, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 1680, "y": 4353}, {"x": 1745, "y": 4398}], "lookAngle": 1.57},
            {"id": "ru41_2", "role": "rifle", "x": 1648, "y": 4366, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 1648, "y": 4366}, {"x": 1583, "y": 4321}], "lookAngle": 1.57},
            {"id": "ru41_3", "role": "heavy", "x": 1700, "y": 4290, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 1700, "y": 4290}, {"x": 1765, "y": 4245}], "lookAngle": 1.57},
            {"id": "ru41_4", "role": "rifle", "x": 1525, "y": 4186, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 1525, "y": 4186}, {"x": 1460, "y": 4231}], "lookAngle": 1.57},
            {"id": "ru41_5", "role": "officer", "x": 1788, "y": 4341, "hp": 150, "visionRange": 260, "fov": 1.15, "patrol": [{"x": 1788, "y": 4341}, {"x": 1853, "y": 4296}], "lookAngle": 1.57},
            {"id": "ru41_6", "role": "sniper", "x": 1374, "y": 4411, "hp": 120, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 1374, "y": 4411}, {"x": 1309, "y": 4366}], "lookAngle": 1.57},
            {"id": "ru41_7", "role": "at", "x": 1662, "y": 4243, "hp": 140, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 1662, "y": 4243}, {"x": 1727, "y": 4288}], "lookAngle": 1.57},
            {"id": "ru41_8", "role": "rifle", "x": 1589, "y": 4308, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 1589, "y": 4308}, {"x": 1524, "y": 4263}], "lookAngle": 1.57},
            {"id": "ru41_9", "role": "heavy", "x": 1764, "y": 4371, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 1764, "y": 4371}, {"x": 1829, "y": 4326}], "lookAngle": 1.57},
            {"id": "ru41_10", "role": "rifle", "x": 1564, "y": 4392, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 1564, "y": 4392}, {"x": 1499, "y": 4437}], "lookAngle": 1.57},
            {"id": "ru41_11", "role": "rifle", "x": 1897, "y": 4181, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 1897, "y": 4181}, {"x": 1962, "y": 4136}], "lookAngle": 1.57},
            {"id": "ru41_12", "role": "rifle", "x": 1647, "y": 4334, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 1647, "y": 4334}, {"x": 1582, "y": 4289}], "lookAngle": 1.57},
            {"id": "ru41_13", "role": "heavy", "x": 1705, "y": 4417, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 1705, "y": 4417}, {"x": 1770, "y": 4462}], "lookAngle": 1.57},
            {"id": "ru41_14", "role": "rifle", "x": 1582, "y": 4439, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 1582, "y": 4439}, {"x": 1517, "y": 4394}], "lookAngle": 1.57},
            {"id": "ru41_15", "role": "officer", "x": 1857, "y": 4316, "hp": 150, "visionRange": 260, "fov": 1.15, "patrol": [{"x": 1857, "y": 4316}, {"x": 1922, "y": 4271}], "lookAngle": 1.57},
            {"id": "ru41_16", "role": "sniper", "x": 7440, "y": 4333, "hp": 120, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 7440, "y": 4333}, {"x": 7505, "y": 4378}], "lookAngle": 1.57},
            {"id": "ru41_17", "role": "at", "x": 7408, "y": 4346, "hp": 140, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7408, "y": 4346}, {"x": 7343, "y": 4301}], "lookAngle": 1.57},
            {"id": "ru41_18", "role": "rifle", "x": 7460, "y": 4270, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7460, "y": 4270}, {"x": 7525, "y": 4225}], "lookAngle": 1.57},
            {"id": "ru41_19", "role": "heavy", "x": 7285, "y": 4166, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7285, "y": 4166}, {"x": 7220, "y": 4211}], "lookAngle": 1.57},
            {"id": "ru41_20", "role": "rifle", "x": 7548, "y": 4321, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7548, "y": 4321}, {"x": 7613, "y": 4276}], "lookAngle": 1.57},
            {"id": "ru41_21", "role": "rifle", "x": 7134, "y": 4391, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7134, "y": 4391}, {"x": 7069, "y": 4346}], "lookAngle": 1.57},
            {"id": "ru41_22", "role": "rifle", "x": 7422, "y": 4223, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7422, "y": 4223}, {"x": 7487, "y": 4268}], "lookAngle": 1.57},
            {"id": "ru41_23", "role": "heavy", "x": 7349, "y": 4288, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7349, "y": 4288}, {"x": 7284, "y": 4243}], "lookAngle": 1.57},
            {"id": "ru41_24", "role": "rifle", "x": 7524, "y": 4351, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7524, "y": 4351}, {"x": 7589, "y": 4306}], "lookAngle": 1.57},
            {"id": "ru41_25", "role": "officer", "x": 7324, "y": 4372, "hp": 150, "visionRange": 260, "fov": 1.15, "patrol": [{"x": 7324, "y": 4372}, {"x": 7259, "y": 4417}], "lookAngle": 1.57},
            {"id": "ru41_26", "role": "sniper", "x": 7657, "y": 4161, "hp": 120, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 7657, "y": 4161}, {"x": 7722, "y": 4116}], "lookAngle": 1.57},
            {"id": "ru41_27", "role": "at", "x": 7407, "y": 4314, "hp": 140, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7407, "y": 4314}, {"x": 7342, "y": 4269}], "lookAngle": 1.57},
            {"id": "ru41_28", "role": "rifle", "x": 7465, "y": 4397, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7465, "y": 4397}, {"x": 7530, "y": 4442}], "lookAngle": 1.57},
            {"id": "ru41_29", "role": "heavy", "x": 7342, "y": 4419, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7342, "y": 4419}, {"x": 7277, "y": 4374}], "lookAngle": 1.57},
            {"id": "ru41_30", "role": "rifle", "x": 7617, "y": 4296, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7617, "y": 4296}, {"x": 7682, "y": 4251}], "lookAngle": 1.57},
            {"id": "ru41_31", "role": "rifle", "x": 1966, "y": 3480, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 1966, "y": 3480}, {"x": 2031, "y": 3525}], "lookAngle": 1.57},
            {"id": "ru41_32", "role": "rifle", "x": 1941, "y": 3860, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 1941, "y": 3860}, {"x": 1876, "y": 3815}], "lookAngle": 1.57},
            {"id": "ru41_33", "role": "heavy", "x": 1981, "y": 3480, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 1981, "y": 3480}, {"x": 2046, "y": 3435}], "lookAngle": 1.57},
            {"id": "ru41_34", "role": "rifle", "x": 1845, "y": 3460, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 1845, "y": 3460}, {"x": 1780, "y": 3505}], "lookAngle": 1.57},
            {"id": "ru41_35", "role": "officer", "x": 2049, "y": 3480, "hp": 150, "visionRange": 260, "fov": 1.15, "patrol": [{"x": 2049, "y": 3480}, {"x": 2114, "y": 3435}], "lookAngle": 1.57},
            {"id": "ru41_36", "role": "sniper", "x": 1728, "y": 3860, "hp": 120, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 1728, "y": 3860}, {"x": 1663, "y": 3815}], "lookAngle": 1.57},
            {"id": "ru41_37", "role": "at", "x": 1951, "y": 3527, "hp": 140, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 1951, "y": 3527}, {"x": 2016, "y": 3572}], "lookAngle": 1.57},
            {"id": "ru41_38", "role": "rifle", "x": 1895, "y": 3860, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 1895, "y": 3860}, {"x": 1830, "y": 3815}], "lookAngle": 1.57},
            {"id": "ru41_39", "role": "heavy", "x": 2030, "y": 3480, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2030, "y": 3480}, {"x": 2095, "y": 3435}], "lookAngle": 1.57},
            {"id": "ru41_40", "role": "rifle", "x": 4618, "y": 3480, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4618, "y": 3480}, {"x": 4683, "y": 3525}], "lookAngle": 1.57},
            {"id": "ru41_41", "role": "rifle", "x": 4589, "y": 3860, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4589, "y": 3860}, {"x": 4524, "y": 3815}], "lookAngle": 1.57},
            {"id": "ru41_42", "role": "rifle", "x": 4635, "y": 3480, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4635, "y": 3480}, {"x": 4700, "y": 3435}], "lookAngle": 1.57},
            {"id": "ru41_43", "role": "heavy", "x": 4480, "y": 3460, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4480, "y": 3460}, {"x": 4415, "y": 3505}], "lookAngle": 1.57},
            {"id": "ru41_44", "role": "rifle", "x": 4713, "y": 3480, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4713, "y": 3480}, {"x": 4778, "y": 3435}], "lookAngle": 1.57},
            {"id": "ru41_45", "role": "officer", "x": 4346, "y": 3860, "hp": 150, "visionRange": 260, "fov": 1.15, "patrol": [{"x": 4346, "y": 3860}, {"x": 4281, "y": 3815}], "lookAngle": 1.57},
            {"id": "ru41_46", "role": "sniper", "x": 4602, "y": 3527, "hp": 120, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 4602, "y": 3527}, {"x": 4667, "y": 3572}], "lookAngle": 1.57},
            {"id": "ru41_47", "role": "at", "x": 4537, "y": 3860, "hp": 140, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4537, "y": 3860}, {"x": 4472, "y": 3815}], "lookAngle": 1.57},
            {"id": "ru41_48", "role": "rifle", "x": 4692, "y": 3480, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4692, "y": 3480}, {"x": 4757, "y": 3435}], "lookAngle": 1.57},
            {"id": "ru41_49", "role": "heavy", "x": 4515, "y": 3860, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4515, "y": 3860}, {"x": 4450, "y": 3905}], "lookAngle": 1.57},
            {"id": "ru41_50", "role": "rifle", "x": 7266, "y": 3480, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7266, "y": 3480}, {"x": 7331, "y": 3525}], "lookAngle": 1.57},
            {"id": "ru41_51", "role": "rifle", "x": 7241, "y": 3860, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7241, "y": 3860}, {"x": 7176, "y": 3815}], "lookAngle": 1.57},
            {"id": "ru41_52", "role": "rifle", "x": 7281, "y": 3480, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7281, "y": 3480}, {"x": 7346, "y": 3435}], "lookAngle": 1.57},
            {"id": "ru41_53", "role": "heavy", "x": 7145, "y": 3460, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7145, "y": 3460}, {"x": 7080, "y": 3505}], "lookAngle": 1.57},
            {"id": "ru41_54", "role": "rifle", "x": 7349, "y": 3480, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7349, "y": 3480}, {"x": 7414, "y": 3435}], "lookAngle": 1.57},
            {"id": "ru41_55", "role": "officer", "x": 7028, "y": 3860, "hp": 150, "visionRange": 260, "fov": 1.15, "patrol": [{"x": 7028, "y": 3860}, {"x": 6963, "y": 3815}], "lookAngle": 1.57},
            {"id": "ru41_56", "role": "sniper", "x": 7251, "y": 3527, "hp": 120, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 7251, "y": 3527}, {"x": 7316, "y": 3572}], "lookAngle": 1.57},
            {"id": "ru41_57", "role": "at", "x": 7195, "y": 3860, "hp": 140, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7195, "y": 3860}, {"x": 7130, "y": 3815}], "lookAngle": 1.57},
            {"id": "ru41_58", "role": "rifle", "x": 7330, "y": 3480, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7330, "y": 3480}, {"x": 7395, "y": 3435}], "lookAngle": 1.57},
            {"id": "ru41_59", "role": "heavy", "x": 2527, "y": 2498, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2527, "y": 2498}, {"x": 2592, "y": 2543}], "lookAngle": 1.57},
            {"id": "ru41_60", "role": "rifle", "x": 2484, "y": 2515, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2484, "y": 2515}, {"x": 2419, "y": 2470}], "lookAngle": 1.57},
            {"id": "ru41_61", "role": "rifle", "x": 2553, "y": 2413, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2553, "y": 2413}, {"x": 2618, "y": 2368}], "lookAngle": 1.57},
            {"id": "ru41_62", "role": "rifle", "x": 2320, "y": 2274, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2320, "y": 2274}, {"x": 2255, "y": 2319}], "lookAngle": 1.57},
            {"id": "ru41_63", "role": "heavy", "x": 2670, "y": 2481, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2670, "y": 2481}, {"x": 2735, "y": 2436}], "lookAngle": 1.57},
            {"id": "ru41_64", "role": "rifle", "x": 2119, "y": 2575, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2119, "y": 2575}, {"x": 2054, "y": 2530}], "lookAngle": 1.57},
            {"id": "ru41_65", "role": "officer", "x": 2503, "y": 2351, "hp": 150, "visionRange": 260, "fov": 1.15, "patrol": [{"x": 2503, "y": 2351}, {"x": 2568, "y": 2396}], "lookAngle": 1.57},
            {"id": "ru41_66", "role": "sniper", "x": 2405, "y": 2438, "hp": 120, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 2405, "y": 2438}, {"x": 2340, "y": 2393}], "lookAngle": 1.57},
            {"id": "ru41_67", "role": "at", "x": 2638, "y": 2522, "hp": 140, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2638, "y": 2522}, {"x": 2703, "y": 2477}], "lookAngle": 1.57},
            {"id": "ru41_68", "role": "rifle", "x": 2372, "y": 2549, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2372, "y": 2549}, {"x": 2307, "y": 2594}], "lookAngle": 1.57},
            {"id": "ru41_69", "role": "heavy", "x": 2816, "y": 2268, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2816, "y": 2268}, {"x": 2881, "y": 2223}], "lookAngle": 1.57},
            {"id": "ru41_70", "role": "rifle", "x": 2483, "y": 2472, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2483, "y": 2472}, {"x": 2418, "y": 2427}], "lookAngle": 1.57},
            {"id": "ru41_71", "role": "rifle", "x": 2561, "y": 2583, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2561, "y": 2583}, {"x": 2626, "y": 2628}], "lookAngle": 1.57},
            {"id": "ru41_72", "role": "rifle", "x": 2396, "y": 2613, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2396, "y": 2613}, {"x": 2331, "y": 2568}], "lookAngle": 1.57},
            {"id": "ru41_73", "role": "heavy", "x": 2763, "y": 2448, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2763, "y": 2448}, {"x": 2828, "y": 2403}], "lookAngle": 1.57},
            {"id": "ru41_74", "role": "rifle", "x": 2241, "y": 2430, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2241, "y": 2430}, {"x": 2176, "y": 2475}], "lookAngle": 1.57},
            {"id": "ru41_75", "role": "officer", "x": 2524, "y": 2552, "hp": 150, "visionRange": 260, "fov": 1.15, "patrol": [{"x": 2524, "y": 2552}, {"x": 2589, "y": 2507}], "lookAngle": 1.57},
            {"id": "ru41_76", "role": "sniper", "x": 2466, "y": 2696, "hp": 120, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 2466, "y": 2696}, {"x": 2401, "y": 2651}], "lookAngle": 1.57},
            {"id": "ru41_77", "role": "at", "x": 2572, "y": 2467, "hp": 140, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2572, "y": 2467}, {"x": 2637, "y": 2512}], "lookAngle": 1.57},
            {"id": "ru41_78", "role": "rifle", "x": 2286, "y": 2368, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2286, "y": 2368}, {"x": 2221, "y": 2323}], "lookAngle": 1.57},
            {"id": "ru41_79", "role": "heavy", "x": 2705, "y": 2617, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2705, "y": 2617}, {"x": 2770, "y": 2572}], "lookAngle": 1.57},
            {"id": "ru41_80", "role": "rifle", "x": 2069, "y": 2500, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2069, "y": 2500}, {"x": 2004, "y": 2545}], "lookAngle": 1.57},
            {"id": "ru41_81", "role": "rifle", "x": 2510, "y": 2424, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2510, "y": 2424}, {"x": 2575, "y": 2379}], "lookAngle": 1.57},
            {"id": "ru41_82", "role": "rifle", "x": 2452, "y": 2404, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 2452, "y": 2404}, {"x": 2387, "y": 2359}], "lookAngle": 1.57},
            {"id": "ru41_83", "role": "heavy", "x": 6727, "y": 2478, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6727, "y": 2478}, {"x": 6792, "y": 2523}], "lookAngle": 1.57},
            {"id": "ru41_84", "role": "rifle", "x": 6684, "y": 2495, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6684, "y": 2495}, {"x": 6619, "y": 2450}], "lookAngle": 1.57},
            {"id": "ru41_85", "role": "officer", "x": 6753, "y": 2393, "hp": 150, "visionRange": 260, "fov": 1.15, "patrol": [{"x": 6753, "y": 2393}, {"x": 6818, "y": 2348}], "lookAngle": 1.57},
            {"id": "ru41_86", "role": "sniper", "x": 6520, "y": 2254, "hp": 120, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 6520, "y": 2254}, {"x": 6455, "y": 2299}], "lookAngle": 1.57},
            {"id": "ru41_87", "role": "at", "x": 6870, "y": 2461, "hp": 140, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6870, "y": 2461}, {"x": 6935, "y": 2416}], "lookAngle": 1.57},
            {"id": "ru41_88", "role": "rifle", "x": 6319, "y": 2555, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6319, "y": 2555}, {"x": 6254, "y": 2510}], "lookAngle": 1.57},
            {"id": "ru41_89", "role": "heavy", "x": 6703, "y": 2331, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6703, "y": 2331}, {"x": 6768, "y": 2376}], "lookAngle": 1.57},
            {"id": "ru41_90", "role": "rifle", "x": 6605, "y": 2418, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6605, "y": 2418}, {"x": 6540, "y": 2373}], "lookAngle": 1.57},
            {"id": "ru41_91", "role": "rifle", "x": 6838, "y": 2502, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6838, "y": 2502}, {"x": 6903, "y": 2457}], "lookAngle": 1.57},
            {"id": "ru41_92", "role": "rifle", "x": 6572, "y": 2529, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6572, "y": 2529}, {"x": 6507, "y": 2574}], "lookAngle": 1.57},
            {"id": "ru41_93", "role": "heavy", "x": 7016, "y": 2248, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7016, "y": 2248}, {"x": 7081, "y": 2203}], "lookAngle": 1.57},
            {"id": "ru41_94", "role": "rifle", "x": 6683, "y": 2452, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6683, "y": 2452}, {"x": 6618, "y": 2407}], "lookAngle": 1.57},
            {"id": "ru41_95", "role": "officer", "x": 6761, "y": 2563, "hp": 150, "visionRange": 260, "fov": 1.15, "patrol": [{"x": 6761, "y": 2563}, {"x": 6826, "y": 2608}], "lookAngle": 1.57},
            {"id": "ru41_96", "role": "sniper", "x": 6596, "y": 2593, "hp": 120, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 6596, "y": 2593}, {"x": 6531, "y": 2548}], "lookAngle": 1.57},
            {"id": "ru41_97", "role": "at", "x": 6963, "y": 2428, "hp": 140, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6963, "y": 2428}, {"x": 7028, "y": 2383}], "lookAngle": 1.57},
            {"id": "ru41_98", "role": "rifle", "x": 6441, "y": 2410, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6441, "y": 2410}, {"x": 6376, "y": 2455}], "lookAngle": 1.57},
            {"id": "ru41_99", "role": "heavy", "x": 6724, "y": 2532, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6724, "y": 2532}, {"x": 6789, "y": 2487}], "lookAngle": 1.57},
            {"id": "ru41_100", "role": "rifle", "x": 6666, "y": 2676, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6666, "y": 2676}, {"x": 6601, "y": 2631}], "lookAngle": 1.57},
            {"id": "ru41_101", "role": "rifle", "x": 6772, "y": 2447, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6772, "y": 2447}, {"x": 6837, "y": 2492}], "lookAngle": 1.57},
            {"id": "ru41_102", "role": "rifle", "x": 6486, "y": 2348, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6486, "y": 2348}, {"x": 6421, "y": 2303}], "lookAngle": 1.57},
            {"id": "ru41_103", "role": "heavy", "x": 6905, "y": 2597, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6905, "y": 2597}, {"x": 6970, "y": 2552}], "lookAngle": 1.57},
            {"id": "ru41_104", "role": "rifle", "x": 6269, "y": 2480, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6269, "y": 2480}, {"x": 6204, "y": 2525}], "lookAngle": 1.57},
            {"id": "ru41_105", "role": "officer", "x": 4632, "y": 2677, "hp": 150, "visionRange": 260, "fov": 1.15, "patrol": [{"x": 4632, "y": 2677}, {"x": 4697, "y": 2722}], "lookAngle": 1.57},
            {"id": "ru41_106", "role": "sniper", "x": 4582, "y": 2693, "hp": 120, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 4582, "y": 2693}, {"x": 4517, "y": 2648}], "lookAngle": 1.57},
            {"id": "ru41_107", "role": "at", "x": 4662, "y": 2597, "hp": 140, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4662, "y": 2597}, {"x": 4727, "y": 2552}], "lookAngle": 1.57},
            {"id": "ru41_108", "role": "rifle", "x": 4390, "y": 2467, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4390, "y": 2467}, {"x": 4325, "y": 2512}], "lookAngle": 1.57},
            {"id": "ru41_109", "role": "heavy", "x": 4799, "y": 2661, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4799, "y": 2661}, {"x": 4864, "y": 2616}], "lookAngle": 1.57},
            {"id": "ru41_110", "role": "rifle", "x": 4156, "y": 2749, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4156, "y": 2749}, {"x": 4091, "y": 2704}], "lookAngle": 1.57},
            {"id": "ru41_111", "role": "rifle", "x": 4603, "y": 2539, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4603, "y": 2539}, {"x": 4668, "y": 2584}], "lookAngle": 1.57},
            {"id": "ru41_112", "role": "rifle", "x": 4490, "y": 2620, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4490, "y": 2620}, {"x": 4425, "y": 2575}], "lookAngle": 1.57},
            {"id": "ru41_113", "role": "heavy", "x": 4761, "y": 2699, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4761, "y": 2699}, {"x": 4826, "y": 2654}], "lookAngle": 1.57},
            {"id": "ru41_114", "role": "rifle", "x": 4451, "y": 2725, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4451, "y": 2725}, {"x": 4386, "y": 2770}], "lookAngle": 1.57},
            {"id": "ru41_115", "role": "officer", "x": 4969, "y": 2462, "hp": 150, "visionRange": 260, "fov": 1.15, "patrol": [{"x": 4969, "y": 2462}, {"x": 5034, "y": 2417}], "lookAngle": 1.57},
            {"id": "ru41_116", "role": "sniper", "x": 4580, "y": 2653, "hp": 120, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 4580, "y": 2653}, {"x": 4515, "y": 2608}], "lookAngle": 1.57},
            {"id": "ru41_117", "role": "at", "x": 4671, "y": 2756, "hp": 140, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4671, "y": 2756}, {"x": 4736, "y": 2801}], "lookAngle": 1.57},
            {"id": "ru41_118", "role": "rifle", "x": 4479, "y": 2784, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4479, "y": 2784}, {"x": 4414, "y": 2739}], "lookAngle": 1.57},
            {"id": "ru41_119", "role": "heavy", "x": 4907, "y": 2630, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4907, "y": 2630}, {"x": 4972, "y": 2585}], "lookAngle": 1.57},
            {"id": "ru41_120", "role": "rifle", "x": 4298, "y": 2613, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4298, "y": 2613}, {"x": 4233, "y": 2658}], "lookAngle": 1.57},
            {"id": "ru41_121", "role": "rifle", "x": 4628, "y": 2727, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4628, "y": 2727}, {"x": 4693, "y": 2682}], "lookAngle": 1.57},
            {"id": "ru41_122", "role": "rifle", "x": 4561, "y": 2863, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4561, "y": 2863}, {"x": 4496, "y": 2818}], "lookAngle": 1.57},
            {"id": "ru41_123", "role": "heavy", "x": 4684, "y": 2648, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4684, "y": 2648}, {"x": 4749, "y": 2693}], "lookAngle": 1.57},
            {"id": "ru41_124", "role": "rifle", "x": 4634, "y": 1660, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4634, "y": 1660}, {"x": 4699, "y": 1705}], "lookAngle": 1.57},
            {"id": "ru41_125", "role": "officer", "x": 4580, "y": 1679, "hp": 150, "visionRange": 260, "fov": 1.15, "patrol": [{"x": 4580, "y": 1679}, {"x": 4515, "y": 1634}], "lookAngle": 1.57},
            {"id": "ru41_126", "role": "sniper", "x": 4666, "y": 1565, "hp": 120, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 4666, "y": 1565}, {"x": 4731, "y": 1520}], "lookAngle": 1.57},
            {"id": "ru41_127", "role": "at", "x": 4375, "y": 1409, "hp": 140, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4375, "y": 1409}, {"x": 4310, "y": 1454}], "lookAngle": 1.57},
            {"id": "ru41_128", "role": "rifle", "x": 4813, "y": 1642, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4813, "y": 1642}, {"x": 4878, "y": 1597}], "lookAngle": 1.57},
            {"id": "ru41_129", "role": "heavy", "x": 4124, "y": 1746, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4124, "y": 1746}, {"x": 4059, "y": 1701}], "lookAngle": 1.57},
            {"id": "ru41_130", "role": "rifle", "x": 4604, "y": 1495, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4604, "y": 1495}, {"x": 4669, "y": 1540}], "lookAngle": 1.57},
            {"id": "ru41_131", "role": "rifle", "x": 4482, "y": 1592, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4482, "y": 1592}, {"x": 4417, "y": 1547}], "lookAngle": 1.57},
            {"id": "ru41_132", "role": "rifle", "x": 4773, "y": 1687, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4773, "y": 1687}, {"x": 4838, "y": 1642}], "lookAngle": 1.57},
            {"id": "ru41_133", "role": "heavy", "x": 4441, "y": 1718, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4441, "y": 1718}, {"x": 4376, "y": 1763}], "lookAngle": 1.57},
            {"id": "ru41_134", "role": "rifle", "x": 4996, "y": 1402, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4996, "y": 1402}, {"x": 5061, "y": 1357}], "lookAngle": 1.57},
            {"id": "ru41_135", "role": "officer", "x": 4579, "y": 1631, "hp": 150, "visionRange": 260, "fov": 1.15, "patrol": [{"x": 4579, "y": 1631}, {"x": 4514, "y": 1586}], "lookAngle": 1.57},
            {"id": "ru41_136", "role": "sniper", "x": 4676, "y": 1756, "hp": 120, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 4676, "y": 1756}, {"x": 4741, "y": 1801}], "lookAngle": 1.57},
            {"id": "ru41_137", "role": "at", "x": 4471, "y": 1789, "hp": 140, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4471, "y": 1789}, {"x": 4406, "y": 1744}], "lookAngle": 1.57},
            {"id": "ru41_138", "role": "rifle", "x": 4929, "y": 1605, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4929, "y": 1605}, {"x": 4994, "y": 1560}], "lookAngle": 1.57},
            {"id": "ru41_139", "role": "heavy", "x": 4276, "y": 1584, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4276, "y": 1584}, {"x": 4211, "y": 1629}], "lookAngle": 1.57},
            {"id": "ru41_140", "role": "rifle", "x": 4630, "y": 1721, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4630, "y": 1721}, {"x": 4695, "y": 1676}], "lookAngle": 1.57},
            {"id": "ru41_141", "role": "rifle", "x": 4558, "y": 1884, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4558, "y": 1884}, {"x": 4493, "y": 1839}], "lookAngle": 1.57},
            {"id": "ru41_142", "role": "rifle", "x": 4690, "y": 1625, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4690, "y": 1625}, {"x": 4755, "y": 1670}], "lookAngle": 1.57},
            {"id": "ru41_143", "role": "heavy", "x": 4332, "y": 1514, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4332, "y": 1514}, {"x": 4267, "y": 1469}], "lookAngle": 1.57},
            {"id": "ru41_144", "role": "rifle", "x": 4857, "y": 1794, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4857, "y": 1794}, {"x": 4922, "y": 1749}], "lookAngle": 1.57},
            {"id": "ru41_145", "role": "officer", "x": 4062, "y": 1663, "hp": 150, "visionRange": 260, "fov": 1.15, "patrol": [{"x": 4062, "y": 1663}, {"x": 3997, "y": 1708}], "lookAngle": 1.57},
            {"id": "ru41_146", "role": "sniper", "x": 4613, "y": 1577, "hp": 120, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 4613, "y": 1577}, {"x": 4678, "y": 1532}], "lookAngle": 1.57},
            {"id": "ru41_147", "role": "at", "x": 4540, "y": 1555, "hp": 140, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 4540, "y": 1555}, {"x": 4475, "y": 1510}], "lookAngle": 1.57},
            {"id": "ru41_148", "role": "rifle", "x": 7161, "y": 1051, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7161, "y": 1051}, {"x": 7226, "y": 1096}], "lookAngle": 1.57},
            {"id": "ru41_149", "role": "heavy", "x": 7097, "y": 1062, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7097, "y": 1062}, {"x": 7032, "y": 1017}], "lookAngle": 1.57},
            {"id": "ru41_150", "role": "rifle", "x": 7200, "y": 998, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7200, "y": 998}, {"x": 7265, "y": 953}], "lookAngle": 1.57},
            {"id": "ru41_151", "role": "rifle", "x": 6850, "y": 911, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6850, "y": 911}, {"x": 6785, "y": 956}], "lookAngle": 1.57},
            {"id": "ru41_152", "role": "rifle", "x": 7376, "y": 1041, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7376, "y": 1041}, {"x": 7441, "y": 996}], "lookAngle": 1.57},
            {"id": "ru41_153", "role": "heavy", "x": 6549, "y": 1099, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6549, "y": 1099}, {"x": 6484, "y": 1054}], "lookAngle": 1.57},
            {"id": "ru41_154", "role": "rifle", "x": 7124, "y": 959, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7124, "y": 959}, {"x": 7189, "y": 1004}], "lookAngle": 1.57},
            {"id": "ru41_155", "role": "officer", "x": 6978, "y": 1013, "hp": 150, "visionRange": 260, "fov": 1.15, "patrol": [{"x": 6978, "y": 1013}, {"x": 6913, "y": 968}], "lookAngle": 1.57},
            {"id": "ru41_156", "role": "sniper", "x": 7328, "y": 1066, "hp": 120, "visionRange": 325, "fov": 1.15, "patrol": [{"x": 7328, "y": 1066}, {"x": 7393, "y": 1021}], "lookAngle": 1.57},
            {"id": "ru41_157", "role": "at", "x": 6929, "y": 1083, "hp": 140, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6929, "y": 1083}, {"x": 6864, "y": 1128}], "lookAngle": 1.57},
            {"id": "ru41_158", "role": "rifle", "x": 7595, "y": 908, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7595, "y": 908}, {"x": 7660, "y": 863}], "lookAngle": 1.57},
            {"id": "ru41_159", "role": "heavy", "x": 7095, "y": 1035, "hp": 220, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7095, "y": 1035}, {"x": 7030, "y": 990}], "lookAngle": 1.57},
            {"id": "ru41_160", "role": "rifle", "x": 7211, "y": 1104, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 7211, "y": 1104}, {"x": 7276, "y": 1149}], "lookAngle": 1.57},
            {"id": "ru41_161", "role": "rifle", "x": 6965, "y": 1123, "hp": 130, "visionRange": 230, "fov": 1.15, "patrol": [{"x": 6965, "y": 1123}, {"x": 6900, "y": 1078}], "lookAngle": 1.57}
        ]
    },
    // =========================================================================
    // OP-42 CHIẾN DỊCH DEVI SHAKTI (KABUL 2021) — ĐẶC NHIỆM GARUD ẤN ĐỘ ĐỔ BỘ TRỰC THĂNG GIẢI CỨU ĐẠI SỨ QUÁN TẠI AFGHANISTAN (9600x5800!)
    // =========================================================================
    {
        id: 42,
        code: 'OP-42',
        baseReward: 11800,
        fogOfWar: true,
        enemyFaction: 'iran_militia',
        requireSquadExtract: true,
        worldW: 9600, worldH: 5800,
        name: 'DEVI SHAKTI (KABUL 2021): ĐẶC NHIỆM ẤN ĐỘ GIẢI CỨU ĐẠI SỨ QUÁN AFGHANISTAN',
        inspiration: '🇮🇳 LẤY CẢM HỨNG TỪ CHIẾN DỊCH DEVI SHAKTI (8/2021) — RỘNG & KHÓ NHẤT GAME (9600×5800)! • 🚁 Đặc nhiệm Garud Không quân Ấn Độ đổ bộ trực thăng xuống thung lũng Kabul • 🕌 Chợ cổ Kabul, Pháo đài đất Qala, 5 chốt kiểm soát & 225 tay súng + 11 trận địa phòng không • ✈️ Giải cứu Đại sứ & Kiều dân ra sân bay HKIA lên máy bay C-17!',
        terrain: 'kabul_devi_shakti', terrainLabel: 'Thung Lũng Kabul (Afghanistan) — Sông Kabul, Chợ Cổ, Đại Sứ Quán Ấn Độ & Sân Bay HKIA (9600×5800)',
        weather: 'none', difficulty: '★★★★★★★★★★ (CHIẾN DỊCH LỊCH SỬ CỰC HẠN)', diffColor: 'text-orange-400',
        briefing: 'LẤY CẢM HỨNG TỪ CHIẾN DỊCH DEVI SHAKTI (THÁNG 8/2021 — 9600×5800): Khi thủ đô Kabul rơi vào hỗn loạn, Không quân Ấn Độ (IAF) điều trực thăng Mi-17V5 đưa đội đặc nhiệm Garud Commandos luồn qua dãy núi Hindu Kush bí mật đổ bộ xuống sườn đồi Tây Nam Kabul! Nhiệm vụ: (1) Vượt sông Kabul, phá chốt kiểm soát & dây thép gai bằng lựu đạn [G]; (2) Vô hiệu hóa hệ thống phòng không & trạm liên lạc để mở hành lang bay an toàn cho vận tải cơ C-17 Globemaster III; (3) Phá vòng vây tại Đại Sứ Quán Ấn Độ, hạ Chỉ huy vây hãm, giải cứu Đại sứ Ấn Độ, Nhân viên Ngoại giao cùng Nhóm Kiều dân và hộ tống an toàn ra sân đỗ Sân bay Quốc tế Kabul (HKIA) phía Đông Bắc!',
        extraction: { x: 7620, y: 620, r: 185, label: '✈️ SÂN BAY KABUL (HKIA) — VẬN TẢI CƠ IAF C-17 & TRỰC THĂNG MI-17', type: 'heli' },
        riverPoints: [
            { x: -40, y: 3940, w: 128 }, { x: 1320, y: 3840, w: 126 },
            { x: 2040, y: 3720, w: 124 }, { x: 3420, y: 3880, w: 132 },
            { x: 4820, y: 3680, w: 134 }, { x: 6220, y: 3860, w: 128 },
            { x: 7580, y: 3660, w: 126 }, { x: 8740, y: 3820, w: 128 },
            { x: 9660, y: 3740, w: 128 }
        ],
        bridges: [
            { x: 1950, y: 3590, w: 180, h: 265, label: 'CẦU GẠCH CHỢ CŨ TÂY' },
            { x: 4730, y: 3550, w: 190, h: 265, label: 'CẦU SẮT BAILEY TRUNG TÂM' },
            { x: 7490, y: 3530, w: 195, h: 265, label: 'CẦU ĐẠI LỘ SÂN BAY ĐÔNG' }
        ],
        squadSpawns: [
            { x: 360, y: 5120 }, { x: 410, y: 5150 }, { x: 460, y: 5120 },
            { x: 360, y: 5200 }, { x: 410, y: 5230 }, { x: 460, y: 5200 }
        ],
        // 11 Air-Defense / Captured SAM & ZU-23/MANPADS Sites
        samSites: [
            { id: 'sam42_1', x: 1580, y: 2240, label: 'PHÒNG KHÔNG SA-13 TÂY' },
            { id: 'sam42_2', x: 2640, y: 2040, label: 'PHÒNG KHÔNG S-125 QALA TÂY' },
            { id: 'sam42_3', x: 3480, y: 2700, label: 'PHÒNG KHÔNG ZU-23 ĐẠI LỘ TÂY' },
            { id: 'sam42_4', x: 6040, y: 2700, label: 'PHÒNG KHÔNG SA-13 ĐẠI LỘ ĐÔNG' },
            { id: 'sam42_5', x: 7620, y: 2180, label: 'PHÒNG KHÔNG S-125 TRẠM LIÊN LẠC' },
            { id: 'sam42_6', x: 8580, y: 2820, label: 'PHÒNG KHÔNG ZU-23 VÀNH ĐAI ĐÔNG' },
            { id: 'sam42_7', x: 3320, y: 1160, label: 'PHÒNG KHÔNG VÂY ĐẠI SỨ QUÁN TÂY' },
            { id: 'sam42_8', x: 5640, y: 1160, label: 'PHÒNG KHÔNG VÂY ĐẠI SỨ QUÁN ĐÔNG' },
            { id: 'sam42_9', x: 4480, y: 980,  label: 'PHÒNG KHÔNG ĐỒI BẮC KABUL' },
            { id: 'sam42_10', x: 6320, y: 1020, label: 'PHÒNG KHÔNG ĐẦU ĐƯỜNG BĂNG HKIA' },
            { id: 'sam42_11', x: 8960, y: 1020, label: 'PHÒNG KHÔNG CUỐI ĐƯỜNG BĂNG HKIA' }
        ],
        trenches: [
            [{ x: 1260, y: 4080 }, { x: 1740, y: 4080 }, { x: 2280, y: 4100 }],
            [{ x: 4320, y: 4080 }, { x: 4820, y: 4060 }, { x: 5320, y: 4080 }],
            [{ x: 7080, y: 4080 }, { x: 7580, y: 4060 }, { x: 8120, y: 4080 }],
            [{ x: 2080, y: 2920 }, { x: 2580, y: 2940 }, { x: 3080, y: 2920 }],
            [{ x: 6420, y: 2920 }, { x: 6920, y: 2940 }, { x: 7420, y: 2920 }],
            [{ x: 3620, y: 2200 }, { x: 4220, y: 2200 }, { x: 4780, y: 2200 }, { x: 5380, y: 2200 }],
            [{ x: 3620, y: 1160 }, { x: 4480, y: 1140 }, { x: 5380, y: 1160 }],
            [{ x: 6220, y: 1040 }, { x: 7420, y: 1040 }, { x: 8560, y: 1040 }],
            [{ x: 2280, y: 1160 }, { x: 2820, y: 1160 }, { x: 3280, y: 1160 }],
            [{ x: 8420, y: 1840 }, { x: 8460, y: 2580 }, { x: 8420, y: 3240 }]
        ],
        mountains: [
            { x: 860, y: 1380, r: 290, label: 'DÃY NÚI HINDU KUSH TÂY' },
            { x: 2480, y: 480, r: 260, label: 'ĐỈNH ĐÁ HINDU KUSH BẮC' },
            { x: 5220, y: 460, r: 240, label: 'SƯỜN NÚI BẮC KABUL' },
            { x: 9120, y: 1880, r: 270, label: 'HẺM NÚI ĐÔNG KABUL' }
        ],
        floors: [
            // INDIAN EMBASSY DIPLOMATIC COMPOUND (Center-North)
            { x: 3940, y: 1340, w: 1080, h: 640, color: '#78350f', label: '🇮🇳 ĐẠI SỨ QUÁN ẤN ĐỘ TẠI KABUL (GIẢI CỨU ĐẠI SỨ & KIỀU DÂN)' },
            // MUD-BRICK QALA FORTRESS & POWER/COMMS COMPOUNDS
            { x: 1460, y: 4320, w: 520, h: 340, color: '#57534e', label: '⚡ TRẠM ĐIỆN TÂY KABUL (QALA TƯỜNG ĐẤT)' },
            { x: 7460, y: 4300, w: 520, h: 340, color: '#57534e', label: '🕌 CHỢ CỔ KABUL & TRẠM ĐIỆN ĐÔNG' },
            { x: 2280, y: 2340, w: 580, h: 380, color: '#44403c', label: '📡 SỞ CHỈ HUY PHÒNG KHÔNG & KHO VŨ KHÍ TÂY' },
            { x: 6620, y: 2320, w: 580, h: 380, color: '#44403c', label: '📻 TRẠM PHÁT SÓNG & LIÊN LẠC CHIẾN TRƯỜNG ĐÔNG' },
            { x: 4420, y: 2580, w: 780, h: 340, color: '#57534e', label: '🏛️ QUẢNG TRƯỜNG TRUNG TÂM & KHU CHỢ KABUL' },
            { x: 3080, y: 4460, w: 540, h: 280, color: '#44403c', label: 'PHÁO ĐÀI ĐẤT QALA TÂY NAM' },
            { x: 5880, y: 4460, w: 540, h: 280, color: '#44403c', label: 'KHO XE BÁN TẢI & ĐẠN DƯỢC ĐÔNG NAM' },
            { x: 2680, y: 1440, w: 540, h: 280, color: '#57534e', label: 'DOANH TRẠI VÂY HÃM TÂY' },
            { x: 6180, y: 1440, w: 560, h: 280, color: '#334155', label: 'NHÀ GA HÀNH KHÁCH SÂN BAY KABUL (HKIA)' }
        ],
        vantagePoints: [
            { x: 1820, y: 4040, r: 46, label: '🗼 CHÒI GÁC CẦU GẠCH TÂY' },
            { x: 4560, y: 3980, r: 46, label: '🗼 CHÒI GÁC CẦU BAILEY TRUNG TÂM' },
            { x: 7780, y: 3960, r: 46, label: '🗼 CHÒI GÁC CẦU SÂN BAY ĐÔNG' },
            { x: 2020, y: 2240, r: 48, label: '🗼 THÁP CANH QALA TÂY' },
            { x: 7340, y: 2220, r: 48, label: '🗼 THÁP CANH TRẠM LIÊN LẠC ĐÔNG' },
            { x: 3740, y: 2080, r: 50, label: '🗼 CHÒI GÁC ĐẠI SỨ QUÁN TÂY' },
            { x: 5220, y: 2080, r: 50, label: '🗼 CHÒI GÁC ĐẠI SỨ QUÁN ĐÔNG' },
            { x: 4480, y: 1660, r: 58, label: '🇮🇳 NÓC ĐẠI SỨ QUÁN ẤN ĐỘ' }
        ],
        walls: [
            ...boxWalls('emb42', 3940, 1340, 1080, 640, [{ side: 'left', start: 240, end: 400 }, { side: 'right', start: 240, end: 400 }, { side: 'bottom', start: 440, end: 640 }, { side: 'top', start: 440, end: 640 }]),
            ...boxWalls('pw42', 1460, 4320, 520, 340, [{ side: 'bottom', start: 170, end: 350 }, { side: 'right', start: 110, end: 230 }]),
            ...boxWalls('pe42', 7460, 4300, 520, 340, [{ side: 'bottom', start: 170, end: 350 }, { side: 'left', start: 110, end: 230 }]),
            ...boxWalls('ad42', 2280, 2340, 580, 380, [{ side: 'bottom', start: 200, end: 380 }, { side: 'right', start: 120, end: 260 }]),
            ...boxWalls('cm42', 6620, 2320, 580, 380, [{ side: 'bottom', start: 200, end: 380 }, { side: 'left', start: 120, end: 260 }]),
            ...boxWalls('sq42', 4420, 2580, 780, 340, [{ side: 'top', start: 280, end: 500 }, { side: 'bottom', start: 280, end: 500 }]),
            // 18 Breachable Barbed-Wire / Razor-Wire Perimeter Fences!
            { id: 'bw42_1', x1: 1220, y1: 4720, x2: 1480, y2: 4720, type: 'fence', blocksMove: true },
            { id: 'bw42_2', x1: 1980, y1: 4720, x2: 2280, y2: 4720, type: 'fence', blocksMove: true },
            { id: 'bw42_3', x1: 7160, y1: 4700, x2: 7460, y2: 4700, type: 'fence', blocksMove: true },
            { id: 'bw42_4', x1: 7980, y1: 4700, x2: 8280, y2: 4700, type: 'fence', blocksMove: true },
            { id: 'bw42_5', x1: 2100, y1: 2780, x2: 2440, y2: 2780, type: 'fence', blocksMove: true },
            { id: 'bw42_6', x1: 2680, y1: 2780, x2: 3020, y2: 2780, type: 'fence', blocksMove: true },
            { id: 'bw42_7', x1: 6440, y1: 2760, x2: 6780, y2: 2760, type: 'fence', blocksMove: true },
            { id: 'bw42_8', x1: 7020, y1: 2760, x2: 7360, y2: 2760, type: 'fence', blocksMove: true },
            { id: 'bw42_9',  x1: 3680, y1: 2120, x2: 4160, y2: 2120, type: 'fence', blocksMove: true },
            { id: 'bw42_10', x1: 4800, y1: 2120, x2: 5280, y2: 2120, type: 'fence', blocksMove: true },
            { id: 'bw42_11', x1: 3680, y1: 1240, x2: 3680, y2: 1600, type: 'fence', blocksMove: true },
            { id: 'bw42_12', x1: 3680, y1: 1760, x2: 3680, y2: 2120, type: 'fence', blocksMove: true },
            { id: 'bw42_13', x1: 5280, y1: 1240, x2: 5280, y2: 1600, type: 'fence', blocksMove: true },
            { id: 'bw42_14', x1: 5280, y1: 1760, x2: 5280, y2: 2120, type: 'fence', blocksMove: true },
            { id: 'bw42_15', x1: 3680, y1: 1240, x2: 4220, y2: 1240, type: 'fence', blocksMove: true },
            { id: 'bw42_16', x1: 4740, y1: 1240, x2: 5280, y2: 1240, type: 'fence', blocksMove: true },
            { id: 'bw42_17', x1: 6180, y1: 940,  x2: 6780, y2: 940,  type: 'fence', blocksMove: true },
            { id: 'bw42_18', x1: 8160, y1: 940,  x2: 8780, y2: 940,  type: 'fence', blocksMove: true },
            // 10 Sandbag Firing Emplacements
            { id: 'sb42_1', x1: 1820, y1: 3480, x2: 2220, y2: 3480, type: 'sandbag' },
            { id: 'sb42_2', x1: 4580, y1: 3440, x2: 5060, y2: 3440, type: 'sandbag' },
            { id: 'sb42_3', x1: 7340, y1: 3420, x2: 7780, y2: 3420, type: 'sandbag' },
            { id: 'sb42_4', x1: 4260, y1: 2180, x2: 4740, y2: 2180, type: 'sandbag' },
            { id: 'sb42_5', x1: 6360, y1: 1080, x2: 6820, y2: 1080, type: 'sandbag' }
        ],
        coverZones: [
            { x: 680, y: 4960, r: 72, style: 'bush' }, { x: 1160, y: 4760, r: 66, style: 'bush' },
            { x: 2420, y: 4540, r: 66, style: 'bush' }, { x: 3860, y: 4420, r: 66, style: 'bush' },
            { x: 5560, y: 4420, r: 66, style: 'bush' }, { x: 6960, y: 4540, r: 66, style: 'bush' },
            { x: 3620, y: 3200, r: 64, style: 'bush' },
            { x: 5960, y: 3200, r: 64, style: 'bush' }, { x: 7840, y: 3220, r: 64, style: 'bush' },
            { x: 3480, y: 1780, r: 64, style: 'bush' }, { x: 5520, y: 1780, r: 64, style: 'bush' }
        ],
        trees: [
            { x: 600, y: 4860, r: 44 }, { x: 1040, y: 4920, r: 44 }, { x: 2260, y: 4860, r: 44 },
            { x: 3960, y: 4860, r: 44 }, { x: 5620, y: 4860, r: 44 }, { x: 6920, y: 4860, r: 44 },
            { x: 1520, y: 3360, r: 44 }, { x: 3460, y: 3360, r: 44 }, { x: 6120, y: 3360, r: 44 },
            { x: 8040, y: 3360, r: 44 }, { x: 3380, y: 1660, r: 44 }, { x: 5620, y: 1660, r: 44 }
        ],
        tunnels: [
            { id: 'tun_42_w', ax: 2580, ay: 2520, bx: 4060, by: 1840, label: '🚇 ĐỊA ĐẠO QALA TÂY ↔ ĐẠI SỨ QUÁN ẤN ĐỘ' },
            { id: 'tun_42_e', ax: 6920, ay: 2500, bx: 4900, by: 1840, label: '🚇 ĐỊA ĐẠO CHỢ ĐÔNG ↔ ĐẠI SỨ QUÁN ẤN ĐỘ' }
        ],
        barrels: [
            { id: 'brl42_1', x: 1720, y: 4440 }, { id: 'brl42_2', x: 7720, y: 4420 },
            { id: 'brl42_3', x: 2580, y: 2580 }, { id: 'brl42_4', x: 6920, y: 2560 },
            { id: 'brl42_5', x: 4280, y: 1860 }, { id: 'brl42_6', x: 4680, y: 1860 }
        ],
        cameras: [
            { id: 'cam42_1', x: 3940, y: 1980, baseAngle: 1.2, sweepArc: 1.4, sweepSpeed: 0.72, range: 270, fov: 0.72, zone: 'kabul_grid' },
            { id: 'cam42_2', x: 5020, y: 1980, baseAngle: 1.9, sweepArc: 1.4, sweepSpeed: 0.72, range: 270, fov: 0.72, zone: 'kabul_grid' },
            { id: 'cam42_3', x: 6180, y: 1440, baseAngle: 1.57, sweepArc: 1.35, sweepSpeed: 0.7, range: 275, fov: 0.72, zone: 'kabul_grid' }
        ],
        lasers: [],
        breakers: [
            { id: 'brk42_west', x: 1720, y: 4490, required: false, zone: 'kabul_grid', label: '⚡ TRẠM ĐIỆN TÂY KABUL' }
        ],
        intels: [
            { id: 'int42_airdef', x: 2570, y: 2530, isAirDefJammer: true, label: '📡 GÂY NHIỄU 11 TRẬN ĐỊA PHÒNG KHÔNG MỞ ĐƯỜNG BAY C-17' },
            { id: 'int42_comms',  x: 6910, y: 2510, isCommsJammer: true,  label: '📻 PHÁ SÓNG LIÊN LẠC PHIẾN QUÂN KABUL' }
        ],
        c4Targets: [],
        // 3 VIP Evacuation Groups inside the Besieged Indian Embassy!
        hostages: [
            { id: 'vip_amb_42',  x: 4320, y: 1580, label: '🇮🇳 ĐẠI SỨ ẤN ĐỘ TẠI KABUL' },
            { id: 'vip_dip_42',  x: 4480, y: 1620, label: '💼 ĐOÀN NHÂN VIÊN NGOẠI GIAO ẤN ĐỘ' },
            { id: 'vip_cit_42',  x: 4640, y: 1580, label: '👥 NHÓM KIỀU DÂN ẤN ĐỘ & SIKH AFGHAN' }
        ],
        reinforcementSpawns: [
            { x: 9320, y: 2740 }, { x: 9320, y: 4520 }, { x: 280, y: 2720 }
        ],
        enemies: [
            {"id": "apc42_1", "role": "apc", "x": 1760, "y": 4880, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 1760, "y": 4880}, {"x": 2620, "y": 4880}], "lookAngle": 1.57, "name": "XE BỌC THÉP MRAP CHỐT TÂY NAM #1"},
            {"id": "apc42_2", "role": "apc", "x": 3420, "y": 4780, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 3420, "y": 4780}, {"x": 4340, "y": 4780}], "lookAngle": 1.57, "name": "XE BỌC THÉP MRAP ĐẠI LỘ KABUL #2"},
            {"id": "apc42_3", "role": "apc", "x": 5280, "y": 4780, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 5280, "y": 4780}, {"x": 6220, "y": 4780}], "lookAngle": 1.57, "name": "XE BỌC THÉP MRAP CHỢ CŨ #3"},
            {"id": "apc42_4", "role": "apc", "x": 7120, "y": 4880, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 7120, "y": 4880}, {"x": 8120, "y": 4880}], "lookAngle": 1.57, "name": "XE BỌC THÉP MRAP VÀNH ĐAI ĐÔNG #4"},
            {"id": "apc42_5", "role": "apc", "x": 2040, "y": 4240, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 2040, "y": 4240}, {"x": 2040, "y": 3360}], "lookAngle": 1.57, "name": "XE BỌC THÉP CẦU GẠCH TÂY #5"},
            {"id": "apc42_6", "role": "apc", "x": 4820, "y": 4240, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 4820, "y": 4240}, {"x": 4820, "y": 3360}], "lookAngle": 1.57, "name": "XE BỌC THÉP CẦU SẮT TRUNG TÂM #6"},
            {"id": "apc42_7", "role": "apc", "x": 7580, "y": 4240, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 7580, "y": 4240}, {"x": 7580, "y": 3360}], "lookAngle": 1.57, "name": "XE BỌC THÉP CẦU SÂN BAY ĐÔNG #7"},
            {"id": "apc42_8", "role": "apc", "x": 1680, "y": 3020, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 1680, "y": 3020}, {"x": 2680, "y": 3020}], "lookAngle": 1.57, "name": "XE BỌC THÉP KHU QALA TÂY #8"},
            {"id": "apc42_9", "role": "apc", "x": 3040, "y": 2560, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 3040, "y": 2560}, {"x": 3940, "y": 2560}], "lookAngle": 1.57, "name": "XE BỌC THÉP VÒNG VÂY ĐẠI SỨ QUÁN #9"},
            {"id": "apc42_10", "role": "apc", "x": 4380, "y": 2940, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 4380, "y": 2940}, {"x": 5260, "y": 2940}], "lookAngle": 1.57, "name": "XE BỌC THÉP QUẢNG TRƯỜNG KABUL #10"},
            {"id": "apc42_11", "role": "apc", "x": 5680, "y": 2560, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 5680, "y": 2560}, {"x": 6580, "y": 2560}], "lookAngle": 1.57, "name": "XE BỌC THÉP ĐẠI LỘ SÂN BAY #11"},
            {"id": "apc42_12", "role": "apc", "x": 7180, "y": 2940, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 7180, "y": 2940}, {"x": 8160, "y": 2940}], "lookAngle": 1.57, "name": "XE BỌC THÉP KHO ĐẠN ĐÔNG #12"},
            {"id": "apc42_13", "role": "apc", "x": 3420, "y": 2080, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 3420, "y": 2080}, {"x": 4220, "y": 2080}], "lookAngle": 1.57, "name": "XE BỌC THÉP CỔNG TÂY ĐẠI SỨ QUÁN #13"},
            {"id": "apc42_14", "role": "apc", "x": 4860, "y": 2080, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 4860, "y": 2080}, {"x": 5660, "y": 2080}], "lookAngle": 1.57, "name": "XE BỌC THÉP CỔNG ĐÔNG ĐẠI SỨ QUÁN #14"},
            {"id": "apc42_15", "role": "apc", "x": 3480, "y": 1280, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 3480, "y": 1280}, {"x": 4280, "y": 1280}], "lookAngle": 1.57, "name": "XE BỌC THÉP BẮC ĐẠI SỨ QUÁN #15"},
            {"id": "apc42_16", "role": "apc", "x": 4880, "y": 1280, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 4880, "y": 1280}, {"x": 5680, "y": 1280}], "lookAngle": 1.57, "name": "XE BỌC THÉP BẮC QUẢNG TRƯỜNG #16"},
            {"id": "apc42_17", "role": "apc", "x": 2280, "y": 1660, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 2280, "y": 1660}, {"x": 3140, "y": 1660}], "lookAngle": 1.57, "name": "XE BỌC THÉP SƯỜN ĐỒI HINDU KUSH #17"},
            {"id": "apc42_18", "role": "apc", "x": 6360, "y": 1660, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 6360, "y": 1660}, {"x": 7280, "y": 1660}], "lookAngle": 1.57, "name": "XE BỌC THÉP CỔNG SÂN BAY HKIA #18"},
            {"id": "apc42_19", "role": "apc", "x": 6680, "y": 1120, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 6680, "y": 1120}, {"x": 7760, "y": 1120}], "lookAngle": 1.57, "name": "XE BỌC THÉP ĐƯỜNG BĂNG KABUL #19"},
            {"id": "apc42_20", "role": "apc", "x": 8080, "y": 2180, "hp": 660, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 8080, "y": 2180}, {"x": 8080, "y": 2960}], "lookAngle": 1.57, "name": "XE BỌC THÉP VÀNH ĐAI ĐÔNG BẮC #20"},
            {"id": "tur42_1", "role": "turret", "x": 1440, "y": 4480, "hp": 370, "visionRange": 340, "fov": 1.35, "patrol": [{"x": 1440, "y": 4480}], "lookAngle": 2.3, "name": "Ụ SÚNG CHỐT TÂY #1"},
            {"id": "tur42_2", "role": "turret", "x": 2020, "y": 4480, "hp": 370, "visionRange": 340, "fov": 1.35, "patrol": [{"x": 2020, "y": 4480}], "lookAngle": 0.8, "name": "Ụ SÚNG CHỐT TÂY #2"},
            {"id": "tur42_3", "role": "turret", "x": 7420, "y": 4460, "hp": 370, "visionRange": 340, "fov": 1.35, "patrol": [{"x": 7420, "y": 4460}], "lookAngle": 2.3, "name": "Ụ SÚNG CHỐT ĐÔNG #3"},
            {"id": "tur42_4", "role": "turret", "x": 8020, "y": 4460, "hp": 370, "visionRange": 340, "fov": 1.35, "patrol": [{"x": 8020, "y": 4460}], "lookAngle": 0.8, "name": "Ụ SÚNG CHỐT ĐÔNG #4"},
            {"id": "tur42_5", "role": "turret", "x": 2240, "y": 2700, "hp": 370, "visionRange": 340, "fov": 1.35, "patrol": [{"x": 2240, "y": 2700}], "lookAngle": 2.1, "name": "Ụ SÚNG KHU QALA #5"},
            {"id": "tur42_6", "role": "turret", "x": 2940, "y": 2700, "hp": 370, "visionRange": 340, "fov": 1.35, "patrol": [{"x": 2940, "y": 2700}], "lookAngle": 1.0, "name": "Ụ SÚNG KHU QALA #6"},
            {"id": "tur42_7", "role": "turret", "x": 6580, "y": 2680, "hp": 370, "visionRange": 340, "fov": 1.35, "patrol": [{"x": 6580, "y": 2680}], "lookAngle": 2.1, "name": "Ụ SÚNG TRẠM LIÊN LẠC #7"},
            {"id": "tur42_8", "role": "turret", "x": 7280, "y": 2680, "hp": 370, "visionRange": 340, "fov": 1.35, "patrol": [{"x": 7280, "y": 2680}], "lookAngle": 1.0, "name": "Ụ SÚNG TRẠM LIÊN LẠC #8"},
            {"id": "tur42_9", "role": "turret", "x": 3860, "y": 2060, "hp": 370, "visionRange": 340, "fov": 1.35, "patrol": [{"x": 3860, "y": 2060}], "lookAngle": 1.8, "name": "Ụ SÚNG VÂY ĐẠI SỨ QUÁN TÂY #9"},
            {"id": "tur42_10", "role": "turret", "x": 5120, "y": 2060, "hp": 370, "visionRange": 340, "fov": 1.35, "patrol": [{"x": 5120, "y": 2060}], "lookAngle": 1.3, "name": "Ụ SÚNG VÂY ĐẠI SỨ QUÁN ĐÔNG #10"},
            {"id": "tur42_11", "role": "turret", "x": 3860, "y": 1280, "hp": 370, "visionRange": 340, "fov": 1.35, "patrol": [{"x": 3860, "y": 1280}], "lookAngle": -1.8, "name": "Ụ SÚNG BẮC ĐẠI SỨ QUÁN #11"},
            {"id": "tur42_12", "role": "turret", "x": 5120, "y": 1280, "hp": 370, "visionRange": 340, "fov": 1.35, "patrol": [{"x": 5120, "y": 1280}], "lookAngle": -1.3, "name": "Ụ SÚNG BẮC ĐẠI SỨ QUÁN #12"},
            {"id": "tur42_13", "role": "turret", "x": 6120, "y": 1040, "hp": 370, "visionRange": 340, "fov": 1.35, "patrol": [{"x": 6120, "y": 1040}], "lookAngle": 2.2, "name": "Ụ SÚNG ĐẦU ĐƯỜNG BĂNG HKIA #13"},
            {"id": "tur42_14", "role": "turret", "x": 8640, "y": 1040, "hp": 370, "visionRange": 340, "fov": 1.35, "patrol": [{"x": 8640, "y": 1040}], "lookAngle": 1.0, "name": "Ụ SÚNG CUỐI ĐƯỜNG BĂNG HKIA #14"},
            {"id": "dog42_1", "role": "robodog", "x": 1620, "y": 4620, "hp": 280, "visionRange": 285, "fov": 1.4, "patrol": [{"x": 1620, "y": 4620}, {"x": 1980, "y": 4620}], "lookAngle": 1.57, "name": "ROBOT TRINH SÁT CHIẾN LỢI PHẨM #1"},
            {"id": "dog42_2", "role": "robodog", "x": 7540, "y": 4620, "hp": 280, "visionRange": 285, "fov": 1.4, "patrol": [{"x": 7540, "y": 4620}, {"x": 7920, "y": 4620}], "lookAngle": 1.57, "name": "ROBOT TRINH SÁT CHIẾN LỢI PHẨM #2"},
            {"id": "dog42_3", "role": "robodog", "x": 2420, "y": 2840, "hp": 280, "visionRange": 285, "fov": 1.4, "patrol": [{"x": 2420, "y": 2840}, {"x": 2880, "y": 2840}], "lookAngle": 1.57, "name": "ROBOT TRINH SÁT CHIẾN LỢI PHẨM #3"},
            {"id": "dog42_4", "role": "robodog", "x": 6720, "y": 2820, "hp": 280, "visionRange": 285, "fov": 1.4, "patrol": [{"x": 6720, "y": 2820}, {"x": 7180, "y": 2820}], "lookAngle": 1.57, "name": "ROBOT TRINH SÁT CHIẾN LỢI PHẨM #4"},
            {"id": "dog42_5", "role": "robodog", "x": 4520, "y": 3320, "hp": 280, "visionRange": 285, "fov": 1.4, "patrol": [{"x": 4520, "y": 3320}, {"x": 5080, "y": 3320}], "lookAngle": 1.57, "name": "ROBOT TRINH SÁT CHIẾN LỢI PHẨM #5"},
            {"id": "dog42_6", "role": "robodog", "x": 3980, "y": 2240, "hp": 280, "visionRange": 285, "fov": 1.4, "patrol": [{"x": 3980, "y": 2240}, {"x": 4460, "y": 2240}], "lookAngle": 1.57, "name": "ROBOT TRINH SÁT CHIẾN LỢI PHẨM #6"},
            {"id": "dog42_7", "role": "robodog", "x": 4620, "y": 2240, "hp": 280, "visionRange": 285, "fov": 1.4, "patrol": [{"x": 4620, "y": 2240}, {"x": 5120, "y": 2240}], "lookAngle": 1.57, "name": "ROBOT TRINH SÁT CHIẾN LỢI PHẨM #7"},
            {"id": "dog42_8", "role": "robodog", "x": 4180, "y": 1820, "hp": 280, "visionRange": 285, "fov": 1.4, "patrol": [{"x": 4180, "y": 1820}, {"x": 4820, "y": 1820}], "lookAngle": 1.57, "name": "ROBOT TRINH SÁT CHIẾN LỢI PHẨM #8"},
            {"id": "dog42_9", "role": "robodog", "x": 4180, "y": 1480, "hp": 280, "visionRange": 285, "fov": 1.4, "patrol": [{"x": 4180, "y": 1480}, {"x": 4820, "y": 1480}], "lookAngle": 1.57, "name": "ROBOT TRINH SÁT CHIẾN LỢI PHẨM #9"},
            {"id": "dog42_10", "role": "robodog", "x": 4220, "y": 1060, "hp": 280, "visionRange": 285, "fov": 1.4, "patrol": [{"x": 4220, "y": 1060}, {"x": 4780, "y": 1060}], "lookAngle": 1.57, "name": "ROBOT TRINH SÁT CHIẾN LỢI PHẨM #10"},
            {"id": "dog42_11", "role": "robodog", "x": 6680, "y": 1280, "hp": 280, "visionRange": 285, "fov": 1.4, "patrol": [{"x": 6680, "y": 1280}, {"x": 7320, "y": 1280}], "lookAngle": 1.57, "name": "ROBOT TRINH SÁT CHIẾN LỢI PHẨM #11"},
            {"id": "dog42_12", "role": "robodog", "x": 2680, "y": 1280, "hp": 280, "visionRange": 285, "fov": 1.4, "patrol": [{"x": 2680, "y": 1280}, {"x": 3260, "y": 1280}], "lookAngle": 1.57, "name": "ROBOT TRINH SÁT CHIẾN LỢI PHẨM #12"},
            {"id": "boss42_cmd", "role": "boss", "isBoss": true, "name": "CHỈ HUY VÂY HÃM ĐẠI SỨ QUÁN KABUL", "x": 4480, "y": 1980, "hp": 720, "visionRange": 325, "fov": 1.3, "patrol": [{"x": 4280, "y": 1980}, {"x": 4680, "y": 1980}], "lookAngle": 1.57},
            {"id": "afg42_1", "role": "rifle", "x": 1761, "y": 4493, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 1761, "y": 4493}, {"x": 1826, "y": 4538}], "lookAngle": 1.57},
            {"id": "afg42_2", "role": "rifle", "x": 1727, "y": 4506, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 1727, "y": 4506}, {"x": 1662, "y": 4461}], "lookAngle": 1.57},
            {"id": "afg42_3", "role": "heavy", "x": 1782, "y": 4430, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 1782, "y": 4430}, {"x": 1847, "y": 4385}], "lookAngle": 1.57},
            {"id": "afg42_4", "role": "rifle", "x": 1597, "y": 4326, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 1597, "y": 4326}, {"x": 1532, "y": 4371}], "lookAngle": 1.57},
            {"id": "afg42_5", "role": "officer", "x": 1875, "y": 4481, "hp": 155, "visionRange": 265, "fov": 1.15, "patrol": [{"x": 1875, "y": 4481}, {"x": 1940, "y": 4436}], "lookAngle": 1.57},
            {"id": "afg42_6", "role": "sniper", "x": 1439, "y": 4551, "hp": 125, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 1439, "y": 4551}, {"x": 1374, "y": 4506}], "lookAngle": 1.57},
            {"id": "afg42_7", "role": "at", "x": 1742, "y": 4383, "hp": 145, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 1742, "y": 4383}, {"x": 1807, "y": 4428}], "lookAngle": 1.57},
            {"id": "afg42_8", "role": "rifle", "x": 1665, "y": 4448, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 1665, "y": 4448}, {"x": 1600, "y": 4403}], "lookAngle": 1.57},
            {"id": "afg42_9", "role": "heavy", "x": 1849, "y": 4511, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 1849, "y": 4511}, {"x": 1914, "y": 4466}], "lookAngle": 1.57},
            {"id": "afg42_10", "role": "rifle", "x": 1639, "y": 4532, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 1639, "y": 4532}, {"x": 1574, "y": 4577}], "lookAngle": 1.57},
            {"id": "afg42_11", "role": "rifle", "x": 1990, "y": 4321, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 1990, "y": 4321}, {"x": 2055, "y": 4276}], "lookAngle": 1.57},
            {"id": "afg42_12", "role": "rifle", "x": 1726, "y": 4474, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 1726, "y": 4474}, {"x": 1661, "y": 4429}], "lookAngle": 1.57},
            {"id": "afg42_13", "role": "heavy", "x": 1788, "y": 4557, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 1788, "y": 4557}, {"x": 1853, "y": 4602}], "lookAngle": 1.57},
            {"id": "afg42_14", "role": "rifle", "x": 1658, "y": 4579, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 1658, "y": 4579}, {"x": 1593, "y": 4534}], "lookAngle": 1.57},
            {"id": "afg42_15", "role": "officer", "x": 1948, "y": 4456, "hp": 155, "visionRange": 265, "fov": 1.15, "patrol": [{"x": 1948, "y": 4456}, {"x": 2013, "y": 4411}], "lookAngle": 1.57},
            {"id": "afg42_16", "role": "sniper", "x": 1535, "y": 4443, "hp": 125, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 1535, "y": 4443}, {"x": 1470, "y": 4488}], "lookAngle": 1.57},
            {"id": "afg42_17", "role": "at", "x": 7741, "y": 4473, "hp": 145, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7741, "y": 4473}, {"x": 7806, "y": 4518}], "lookAngle": 1.57},
            {"id": "afg42_18", "role": "rifle", "x": 7707, "y": 4486, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7707, "y": 4486}, {"x": 7642, "y": 4441}], "lookAngle": 1.57},
            {"id": "afg42_19", "role": "heavy", "x": 7762, "y": 4410, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7762, "y": 4410}, {"x": 7827, "y": 4365}], "lookAngle": 1.57},
            {"id": "afg42_20", "role": "rifle", "x": 7577, "y": 4306, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7577, "y": 4306}, {"x": 7512, "y": 4351}], "lookAngle": 1.57},
            {"id": "afg42_21", "role": "rifle", "x": 7855, "y": 4461, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7855, "y": 4461}, {"x": 7920, "y": 4416}], "lookAngle": 1.57},
            {"id": "afg42_22", "role": "rifle", "x": 7419, "y": 4531, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7419, "y": 4531}, {"x": 7354, "y": 4486}], "lookAngle": 1.57},
            {"id": "afg42_23", "role": "heavy", "x": 7722, "y": 4363, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7722, "y": 4363}, {"x": 7787, "y": 4408}], "lookAngle": 1.57},
            {"id": "afg42_24", "role": "rifle", "x": 7645, "y": 4428, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7645, "y": 4428}, {"x": 7580, "y": 4383}], "lookAngle": 1.57},
            {"id": "afg42_25", "role": "officer", "x": 7829, "y": 4491, "hp": 155, "visionRange": 265, "fov": 1.15, "patrol": [{"x": 7829, "y": 4491}, {"x": 7894, "y": 4446}], "lookAngle": 1.57},
            {"id": "afg42_26", "role": "sniper", "x": 7619, "y": 4512, "hp": 125, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 7619, "y": 4512}, {"x": 7554, "y": 4557}], "lookAngle": 1.57},
            {"id": "afg42_27", "role": "at", "x": 7970, "y": 4301, "hp": 145, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7970, "y": 4301}, {"x": 8035, "y": 4256}], "lookAngle": 1.57},
            {"id": "afg42_28", "role": "rifle", "x": 7706, "y": 4454, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7706, "y": 4454}, {"x": 7641, "y": 4409}], "lookAngle": 1.57},
            {"id": "afg42_29", "role": "heavy", "x": 7768, "y": 4537, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7768, "y": 4537}, {"x": 7833, "y": 4582}], "lookAngle": 1.57},
            {"id": "afg42_30", "role": "rifle", "x": 7638, "y": 4559, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7638, "y": 4559}, {"x": 7573, "y": 4514}], "lookAngle": 1.57},
            {"id": "afg42_31", "role": "rifle", "x": 7928, "y": 4436, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7928, "y": 4436}, {"x": 7993, "y": 4391}], "lookAngle": 1.57},
            {"id": "afg42_32", "role": "rifle", "x": 7515, "y": 4423, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7515, "y": 4423}, {"x": 7450, "y": 4468}], "lookAngle": 1.57},
            {"id": "afg42_33", "role": "heavy", "x": 2056, "y": 3540, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2056, "y": 3540}, {"x": 2121, "y": 3585}], "lookAngle": 1.57},
            {"id": "afg42_34", "role": "rifle", "x": 2031, "y": 4020, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2031, "y": 4020}, {"x": 1966, "y": 3975}], "lookAngle": 1.57},
            {"id": "afg42_35", "role": "officer", "x": 2071, "y": 3540, "hp": 155, "visionRange": 265, "fov": 1.15, "patrol": [{"x": 2071, "y": 3540}, {"x": 2136, "y": 3495}], "lookAngle": 1.57},
            {"id": "afg42_36", "role": "sniper", "x": 1935, "y": 3580, "hp": 125, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 1935, "y": 3580}, {"x": 1870, "y": 3625}], "lookAngle": 1.57},
            {"id": "afg42_37", "role": "at", "x": 2139, "y": 3540, "hp": 145, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2139, "y": 3540}, {"x": 2204, "y": 3495}], "lookAngle": 1.57},
            {"id": "afg42_38", "role": "rifle", "x": 1818, "y": 4020, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 1818, "y": 4020}, {"x": 1753, "y": 3975}], "lookAngle": 1.57},
            {"id": "afg42_39", "role": "heavy", "x": 2041, "y": 3540, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2041, "y": 3540}, {"x": 2106, "y": 3585}], "lookAngle": 1.57},
            {"id": "afg42_40", "role": "rifle", "x": 1985, "y": 4020, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 1985, "y": 4020}, {"x": 1920, "y": 3975}], "lookAngle": 1.57},
            {"id": "afg42_41", "role": "rifle", "x": 2120, "y": 3540, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2120, "y": 3540}, {"x": 2185, "y": 3495}], "lookAngle": 1.57},
            {"id": "afg42_42", "role": "rifle", "x": 1965, "y": 4020, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 1965, "y": 4020}, {"x": 1900, "y": 4065}], "lookAngle": 1.57},
            {"id": "afg42_43", "role": "heavy", "x": 4839, "y": 3540, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4839, "y": 3540}, {"x": 4904, "y": 3585}], "lookAngle": 1.57},
            {"id": "afg42_44", "role": "rifle", "x": 4809, "y": 4020, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4809, "y": 4020}, {"x": 4744, "y": 3975}], "lookAngle": 1.57},
            {"id": "afg42_45", "role": "officer", "x": 4857, "y": 3540, "hp": 155, "visionRange": 265, "fov": 1.15, "patrol": [{"x": 4857, "y": 3540}, {"x": 4922, "y": 3495}], "lookAngle": 1.57},
            {"id": "afg42_46", "role": "sniper", "x": 4692, "y": 3580, "hp": 125, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 4692, "y": 3580}, {"x": 4627, "y": 3625}], "lookAngle": 1.57},
            {"id": "afg42_47", "role": "at", "x": 4940, "y": 3540, "hp": 145, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4940, "y": 3540}, {"x": 5005, "y": 3495}], "lookAngle": 1.57},
            {"id": "afg42_48", "role": "rifle", "x": 4550, "y": 4020, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4550, "y": 4020}, {"x": 4485, "y": 3975}], "lookAngle": 1.57},
            {"id": "afg42_49", "role": "heavy", "x": 4822, "y": 3540, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4822, "y": 3540}, {"x": 4887, "y": 3585}], "lookAngle": 1.57},
            {"id": "afg42_50", "role": "rifle", "x": 4753, "y": 4020, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4753, "y": 4020}, {"x": 4688, "y": 3975}], "lookAngle": 1.57},
            {"id": "afg42_51", "role": "rifle", "x": 4918, "y": 3540, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4918, "y": 3540}, {"x": 4983, "y": 3495}], "lookAngle": 1.57},
            {"id": "afg42_52", "role": "rifle", "x": 4729, "y": 4020, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4729, "y": 4020}, {"x": 4664, "y": 4065}], "lookAngle": 1.57},
            {"id": "afg42_53", "role": "heavy", "x": 5044, "y": 3575, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 5044, "y": 3575}, {"x": 5109, "y": 3530}], "lookAngle": 1.57},
            {"id": "afg42_54", "role": "rifle", "x": 7596, "y": 3540, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7596, "y": 3540}, {"x": 7661, "y": 3585}], "lookAngle": 1.57},
            {"id": "afg42_55", "role": "officer", "x": 7571, "y": 4020, "hp": 155, "visionRange": 265, "fov": 1.15, "patrol": [{"x": 7571, "y": 4020}, {"x": 7506, "y": 3975}], "lookAngle": 1.57},
            {"id": "afg42_56", "role": "sniper", "x": 7611, "y": 3540, "hp": 125, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 7611, "y": 3540}, {"x": 7676, "y": 3495}], "lookAngle": 1.57},
            {"id": "afg42_57", "role": "at", "x": 7475, "y": 3580, "hp": 145, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7475, "y": 3580}, {"x": 7410, "y": 3625}], "lookAngle": 1.57},
            {"id": "afg42_58", "role": "rifle", "x": 7679, "y": 3540, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7679, "y": 3540}, {"x": 7744, "y": 3495}], "lookAngle": 1.57},
            {"id": "afg42_59", "role": "heavy", "x": 7358, "y": 4020, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7358, "y": 4020}, {"x": 7293, "y": 3975}], "lookAngle": 1.57},
            {"id": "afg42_60", "role": "rifle", "x": 7581, "y": 3540, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7581, "y": 3540}, {"x": 7646, "y": 3585}], "lookAngle": 1.57},
            {"id": "afg42_61", "role": "rifle", "x": 7525, "y": 4020, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7525, "y": 4020}, {"x": 7460, "y": 3975}], "lookAngle": 1.57},
            {"id": "afg42_62", "role": "rifle", "x": 7660, "y": 3540, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7660, "y": 3540}, {"x": 7725, "y": 3495}], "lookAngle": 1.57},
            {"id": "afg42_63", "role": "heavy", "x": 7505, "y": 4020, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7505, "y": 4020}, {"x": 7440, "y": 4065}], "lookAngle": 1.57},
            {"id": "afg42_64", "role": "rifle", "x": 2608, "y": 2578, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2608, "y": 2578}, {"x": 2673, "y": 2623}], "lookAngle": 1.57},
            {"id": "afg42_65", "role": "officer", "x": 2564, "y": 2595, "hp": 155, "visionRange": 265, "fov": 1.15, "patrol": [{"x": 2564, "y": 2595}, {"x": 2499, "y": 2550}], "lookAngle": 1.57},
            {"id": "afg42_66", "role": "sniper", "x": 2635, "y": 2493, "hp": 125, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 2635, "y": 2493}, {"x": 2700, "y": 2448}], "lookAngle": 1.57},
            {"id": "afg42_67", "role": "at", "x": 2392, "y": 2354, "hp": 145, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2392, "y": 2354}, {"x": 2327, "y": 2399}], "lookAngle": 1.57},
            {"id": "afg42_68", "role": "rifle", "x": 2757, "y": 2561, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2757, "y": 2561}, {"x": 2822, "y": 2516}], "lookAngle": 1.57},
            {"id": "afg42_69", "role": "heavy", "x": 2184, "y": 2655, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2184, "y": 2655}, {"x": 2119, "y": 2610}], "lookAngle": 1.57},
            {"id": "afg42_70", "role": "rifle", "x": 2583, "y": 2431, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2583, "y": 2431}, {"x": 2648, "y": 2476}], "lookAngle": 1.57},
            {"id": "afg42_71", "role": "rifle", "x": 2481, "y": 2518, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2481, "y": 2518}, {"x": 2416, "y": 2473}], "lookAngle": 1.57},
            {"id": "afg42_72", "role": "rifle", "x": 2724, "y": 2602, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2724, "y": 2602}, {"x": 2789, "y": 2557}], "lookAngle": 1.57},
            {"id": "afg42_73", "role": "heavy", "x": 2447, "y": 2629, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2447, "y": 2629}, {"x": 2382, "y": 2674}], "lookAngle": 1.57},
            {"id": "afg42_74", "role": "rifle", "x": 2910, "y": 2348, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2910, "y": 2348}, {"x": 2975, "y": 2303}], "lookAngle": 1.57},
            {"id": "afg42_75", "role": "officer", "x": 2562, "y": 2552, "hp": 155, "visionRange": 265, "fov": 1.15, "patrol": [{"x": 2562, "y": 2552}, {"x": 2497, "y": 2507}], "lookAngle": 1.57},
            {"id": "afg42_76", "role": "sniper", "x": 2643, "y": 2663, "hp": 125, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 2643, "y": 2663}, {"x": 2708, "y": 2708}], "lookAngle": 1.57},
            {"id": "afg42_77", "role": "at", "x": 2472, "y": 2693, "hp": 145, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2472, "y": 2693}, {"x": 2407, "y": 2648}], "lookAngle": 1.57},
            {"id": "afg42_78", "role": "rifle", "x": 2854, "y": 2528, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2854, "y": 2528}, {"x": 2919, "y": 2483}], "lookAngle": 1.57},
            {"id": "afg42_79", "role": "heavy", "x": 2310, "y": 2510, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2310, "y": 2510}, {"x": 2245, "y": 2555}], "lookAngle": 1.57},
            {"id": "afg42_80", "role": "rifle", "x": 2605, "y": 2632, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2605, "y": 2632}, {"x": 2670, "y": 2587}], "lookAngle": 1.57},
            {"id": "afg42_81", "role": "rifle", "x": 2545, "y": 2776, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2545, "y": 2776}, {"x": 2480, "y": 2731}], "lookAngle": 1.57},
            {"id": "afg42_82", "role": "rifle", "x": 2655, "y": 2547, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2655, "y": 2547}, {"x": 2720, "y": 2592}], "lookAngle": 1.57},
            {"id": "afg42_83", "role": "heavy", "x": 2357, "y": 2448, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2357, "y": 2448}, {"x": 2292, "y": 2403}], "lookAngle": 1.57},
            {"id": "afg42_84", "role": "rifle", "x": 2794, "y": 2697, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2794, "y": 2697}, {"x": 2859, "y": 2652}], "lookAngle": 1.57},
            {"id": "afg42_85", "role": "officer", "x": 2131, "y": 2580, "hp": 155, "visionRange": 265, "fov": 1.15, "patrol": [{"x": 2131, "y": 2580}, {"x": 2066, "y": 2625}], "lookAngle": 1.57},
            {"id": "afg42_86", "role": "sniper", "x": 2591, "y": 2504, "hp": 125, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 2591, "y": 2504}, {"x": 2656, "y": 2459}], "lookAngle": 1.57},
            {"id": "afg42_87", "role": "at", "x": 2530, "y": 2484, "hp": 145, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2530, "y": 2484}, {"x": 2465, "y": 2439}], "lookAngle": 1.57},
            {"id": "afg42_88", "role": "rifle", "x": 2755, "y": 2782, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 2755, "y": 2782}, {"x": 2820, "y": 2827}], "lookAngle": 1.57},
            {"id": "afg42_89", "role": "heavy", "x": 6948, "y": 2558, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 6948, "y": 2558}, {"x": 7013, "y": 2603}], "lookAngle": 1.57},
            {"id": "afg42_90", "role": "rifle", "x": 6904, "y": 2575, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 6904, "y": 2575}, {"x": 6839, "y": 2530}], "lookAngle": 1.57},
            {"id": "afg42_91", "role": "rifle", "x": 6975, "y": 2473, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 6975, "y": 2473}, {"x": 7040, "y": 2428}], "lookAngle": 1.57},
            {"id": "afg42_92", "role": "rifle", "x": 6732, "y": 2334, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 6732, "y": 2334}, {"x": 6667, "y": 2379}], "lookAngle": 1.57},
            {"id": "afg42_93", "role": "heavy", "x": 7097, "y": 2541, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7097, "y": 2541}, {"x": 7162, "y": 2496}], "lookAngle": 1.57},
            {"id": "afg42_94", "role": "rifle", "x": 6524, "y": 2635, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 6524, "y": 2635}, {"x": 6459, "y": 2590}], "lookAngle": 1.57},
            {"id": "afg42_95", "role": "officer", "x": 6923, "y": 2411, "hp": 155, "visionRange": 265, "fov": 1.15, "patrol": [{"x": 6923, "y": 2411}, {"x": 6988, "y": 2456}], "lookAngle": 1.57},
            {"id": "afg42_96", "role": "sniper", "x": 6821, "y": 2498, "hp": 125, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 6821, "y": 2498}, {"x": 6756, "y": 2453}], "lookAngle": 1.57},
            {"id": "afg42_97", "role": "at", "x": 7064, "y": 2582, "hp": 145, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7064, "y": 2582}, {"x": 7129, "y": 2537}], "lookAngle": 1.57},
            {"id": "afg42_98", "role": "rifle", "x": 6787, "y": 2609, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 6787, "y": 2609}, {"x": 6722, "y": 2654}], "lookAngle": 1.57},
            {"id": "afg42_99", "role": "heavy", "x": 7250, "y": 2328, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7250, "y": 2328}, {"x": 7315, "y": 2283}], "lookAngle": 1.57},
            {"id": "afg42_100", "role": "rifle", "x": 6902, "y": 2532, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 6902, "y": 2532}, {"x": 6837, "y": 2487}], "lookAngle": 1.57},
            {"id": "afg42_101", "role": "rifle", "x": 6983, "y": 2643, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 6983, "y": 2643}, {"x": 7048, "y": 2688}], "lookAngle": 1.57},
            {"id": "afg42_102", "role": "rifle", "x": 6812, "y": 2673, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 6812, "y": 2673}, {"x": 6747, "y": 2628}], "lookAngle": 1.57},
            {"id": "afg42_103", "role": "heavy", "x": 7194, "y": 2508, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7194, "y": 2508}, {"x": 7259, "y": 2463}], "lookAngle": 1.57},
            {"id": "afg42_104", "role": "rifle", "x": 6650, "y": 2490, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 6650, "y": 2490}, {"x": 6585, "y": 2535}], "lookAngle": 1.57},
            {"id": "afg42_105", "role": "officer", "x": 6945, "y": 2612, "hp": 155, "visionRange": 265, "fov": 1.15, "patrol": [{"x": 6945, "y": 2612}, {"x": 7010, "y": 2567}], "lookAngle": 1.57},
            {"id": "afg42_106", "role": "sniper", "x": 6885, "y": 2756, "hp": 125, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 6885, "y": 2756}, {"x": 6820, "y": 2711}], "lookAngle": 1.57},
            {"id": "afg42_107", "role": "at", "x": 6995, "y": 2527, "hp": 145, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 6995, "y": 2527}, {"x": 7060, "y": 2572}], "lookAngle": 1.57},
            {"id": "afg42_108", "role": "rifle", "x": 6697, "y": 2428, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 6697, "y": 2428}, {"x": 6632, "y": 2383}], "lookAngle": 1.57},
            {"id": "afg42_109", "role": "heavy", "x": 7134, "y": 2677, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7134, "y": 2677}, {"x": 7199, "y": 2632}], "lookAngle": 1.57},
            {"id": "afg42_110", "role": "rifle", "x": 6471, "y": 2560, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 6471, "y": 2560}, {"x": 6406, "y": 2605}], "lookAngle": 1.57},
            {"id": "afg42_111", "role": "rifle", "x": 6931, "y": 2484, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 6931, "y": 2484}, {"x": 6996, "y": 2439}], "lookAngle": 1.57},
            {"id": "afg42_112", "role": "rifle", "x": 6870, "y": 2464, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 6870, "y": 2464}, {"x": 6805, "y": 2419}], "lookAngle": 1.57},
            {"id": "afg42_113", "role": "heavy", "x": 4853, "y": 2757, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4853, "y": 2757}, {"x": 4918, "y": 2802}], "lookAngle": 1.57},
            {"id": "afg42_114", "role": "rifle", "x": 4801, "y": 2773, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4801, "y": 2773}, {"x": 4736, "y": 2728}], "lookAngle": 1.57},
            {"id": "afg42_115", "role": "officer", "x": 4884, "y": 2677, "hp": 155, "visionRange": 265, "fov": 1.15, "patrol": [{"x": 4884, "y": 2677}, {"x": 4949, "y": 2632}], "lookAngle": 1.57},
            {"id": "afg42_116", "role": "sniper", "x": 4602, "y": 2547, "hp": 125, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 4602, "y": 2547}, {"x": 4537, "y": 2592}], "lookAngle": 1.57},
            {"id": "afg42_117", "role": "at", "x": 5026, "y": 2741, "hp": 145, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 5026, "y": 2741}, {"x": 5091, "y": 2696}], "lookAngle": 1.57},
            {"id": "afg42_118", "role": "rifle", "x": 4360, "y": 2829, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4360, "y": 2829}, {"x": 4295, "y": 2784}], "lookAngle": 1.57},
            {"id": "afg42_119", "role": "heavy", "x": 4823, "y": 2619, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4823, "y": 2619}, {"x": 4888, "y": 2664}], "lookAngle": 1.57},
            {"id": "afg42_120", "role": "rifle", "x": 4706, "y": 2700, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4706, "y": 2700}, {"x": 4641, "y": 2655}], "lookAngle": 1.57},
            {"id": "afg42_121", "role": "rifle", "x": 4987, "y": 2779, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4987, "y": 2779}, {"x": 5052, "y": 2734}], "lookAngle": 1.57},
            {"id": "afg42_122", "role": "rifle", "x": 4666, "y": 2805, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4666, "y": 2805}, {"x": 4601, "y": 2850}], "lookAngle": 1.57},
            {"id": "afg42_123", "role": "heavy", "x": 5202, "y": 2542, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 5202, "y": 2542}, {"x": 5267, "y": 2497}], "lookAngle": 1.57},
            {"id": "afg42_124", "role": "rifle", "x": 4800, "y": 2733, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4800, "y": 2733}, {"x": 4735, "y": 2688}], "lookAngle": 1.57},
            {"id": "afg42_125", "role": "officer", "x": 4893, "y": 2836, "hp": 155, "visionRange": 265, "fov": 1.15, "patrol": [{"x": 4893, "y": 2836}, {"x": 4958, "y": 2881}], "lookAngle": 1.57},
            {"id": "afg42_126", "role": "sniper", "x": 4695, "y": 2864, "hp": 125, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 4695, "y": 2864}, {"x": 4630, "y": 2819}], "lookAngle": 1.57},
            {"id": "afg42_127", "role": "at", "x": 5138, "y": 2710, "hp": 145, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 5138, "y": 2710}, {"x": 5203, "y": 2665}], "lookAngle": 1.57},
            {"id": "afg42_128", "role": "rifle", "x": 4507, "y": 2693, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4507, "y": 2693}, {"x": 4442, "y": 2738}], "lookAngle": 1.57},
            {"id": "afg42_129", "role": "heavy", "x": 4849, "y": 2807, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4849, "y": 2807}, {"x": 4914, "y": 2762}], "lookAngle": 1.57},
            {"id": "afg42_130", "role": "rifle", "x": 4779, "y": 2943, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4779, "y": 2943}, {"x": 4714, "y": 2898}], "lookAngle": 1.57},
            {"id": "afg42_131", "role": "rifle", "x": 4907, "y": 2728, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4907, "y": 2728}, {"x": 4972, "y": 2773}], "lookAngle": 1.57},
            {"id": "afg42_132", "role": "rifle", "x": 4561, "y": 2635, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4561, "y": 2635}, {"x": 4496, "y": 2590}], "lookAngle": 1.57},
            {"id": "afg42_133", "role": "heavy", "x": 5068, "y": 2868, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 5068, "y": 2868}, {"x": 5133, "y": 2823}], "lookAngle": 1.57},
            {"id": "afg42_134", "role": "rifle", "x": 4300, "y": 2759, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4300, "y": 2759}, {"x": 4235, "y": 2804}], "lookAngle": 1.57},
            {"id": "afg42_135", "role": "officer", "x": 4515, "y": 1700, "hp": 155, "visionRange": 265, "fov": 1.15, "patrol": [{"x": 4515, "y": 1700}, {"x": 4580, "y": 1745}], "lookAngle": 1.57},
            {"id": "afg42_136", "role": "sniper", "x": 4460, "y": 1719, "hp": 125, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 4460, "y": 1719}, {"x": 4395, "y": 1674}], "lookAngle": 1.57},
            {"id": "afg42_137", "role": "at", "x": 4549, "y": 1605, "hp": 145, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4549, "y": 1605}, {"x": 4614, "y": 1560}], "lookAngle": 1.57},
            {"id": "afg42_138", "role": "rifle", "x": 4247, "y": 1449, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4247, "y": 1449}, {"x": 4182, "y": 1494}], "lookAngle": 1.57},
            {"id": "afg42_139", "role": "heavy", "x": 4700, "y": 1682, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4700, "y": 1682}, {"x": 4765, "y": 1637}], "lookAngle": 1.57},
            {"id": "afg42_140", "role": "rifle", "x": 3988, "y": 1786, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 3988, "y": 1786}, {"x": 3923, "y": 1741}], "lookAngle": 1.57},
            {"id": "afg42_141", "role": "rifle", "x": 4484, "y": 1535, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4484, "y": 1535}, {"x": 4549, "y": 1580}], "lookAngle": 1.57},
            {"id": "afg42_142", "role": "rifle", "x": 4358, "y": 1632, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4358, "y": 1632}, {"x": 4293, "y": 1587}], "lookAngle": 1.57},
            {"id": "afg42_143", "role": "heavy", "x": 4659, "y": 1727, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4659, "y": 1727}, {"x": 4724, "y": 1682}], "lookAngle": 1.57},
            {"id": "afg42_144", "role": "rifle", "x": 4315, "y": 1758, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4315, "y": 1758}, {"x": 4250, "y": 1803}], "lookAngle": 1.57},
            {"id": "afg42_145", "role": "officer", "x": 4889, "y": 1442, "hp": 155, "visionRange": 265, "fov": 1.15, "patrol": [{"x": 4889, "y": 1442}, {"x": 4954, "y": 1397}], "lookAngle": 1.57},
            {"id": "afg42_146", "role": "sniper", "x": 4458, "y": 1671, "hp": 125, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 4458, "y": 1671}, {"x": 4393, "y": 1626}], "lookAngle": 1.57},
            {"id": "afg42_147", "role": "at", "x": 4558, "y": 1796, "hp": 145, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4558, "y": 1796}, {"x": 4623, "y": 1841}], "lookAngle": 1.57},
            {"id": "afg42_148", "role": "rifle", "x": 4346, "y": 1829, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4346, "y": 1829}, {"x": 4281, "y": 1784}], "lookAngle": 1.57},
            {"id": "afg42_149", "role": "heavy", "x": 4820, "y": 1645, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4820, "y": 1645}, {"x": 4885, "y": 1600}], "lookAngle": 1.57},
            {"id": "afg42_150", "role": "rifle", "x": 4145, "y": 1624, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4145, "y": 1624}, {"x": 4080, "y": 1669}], "lookAngle": 1.57},
            {"id": "afg42_151", "role": "rifle", "x": 4511, "y": 1761, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4511, "y": 1761}, {"x": 4576, "y": 1716}], "lookAngle": 1.57},
            {"id": "afg42_152", "role": "rifle", "x": 4436, "y": 1924, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4436, "y": 1924}, {"x": 4371, "y": 1879}], "lookAngle": 1.57},
            {"id": "afg42_153", "role": "heavy", "x": 4573, "y": 1665, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4573, "y": 1665}, {"x": 4638, "y": 1710}], "lookAngle": 1.57},
            {"id": "afg42_154", "role": "rifle", "x": 4203, "y": 1554, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4203, "y": 1554}, {"x": 4138, "y": 1509}], "lookAngle": 1.57},
            {"id": "afg42_155", "role": "officer", "x": 4745, "y": 1834, "hp": 155, "visionRange": 265, "fov": 1.15, "patrol": [{"x": 4745, "y": 1834}, {"x": 4810, "y": 1789}], "lookAngle": 1.57},
            {"id": "afg42_156", "role": "sniper", "x": 3924, "y": 1703, "hp": 125, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 3924, "y": 1703}, {"x": 3859, "y": 1748}], "lookAngle": 1.57},
            {"id": "afg42_157", "role": "at", "x": 4494, "y": 1617, "hp": 145, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4494, "y": 1617}, {"x": 4559, "y": 1572}], "lookAngle": 1.57},
            {"id": "afg42_158", "role": "rifle", "x": 4418, "y": 1595, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4418, "y": 1595}, {"x": 4353, "y": 1550}], "lookAngle": 1.57},
            {"id": "afg42_159", "role": "heavy", "x": 4698, "y": 1930, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4698, "y": 1930}, {"x": 4763, "y": 1975}], "lookAngle": 1.57},
            {"id": "afg42_160", "role": "rifle", "x": 4275, "y": 1699, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 4275, "y": 1699}, {"x": 4210, "y": 1654}], "lookAngle": 1.57},
            {"id": "afg42_161", "role": "rifle", "x": 7463, "y": 1091, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7463, "y": 1091}, {"x": 7528, "y": 1136}], "lookAngle": 1.57},
            {"id": "afg42_162", "role": "rifle", "x": 7395, "y": 1102, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7395, "y": 1102}, {"x": 7330, "y": 1057}], "lookAngle": 1.57},
            {"id": "afg42_163", "role": "heavy", "x": 7504, "y": 1038, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7504, "y": 1038}, {"x": 7569, "y": 993}], "lookAngle": 1.57},
            {"id": "afg42_164", "role": "rifle", "x": 7135, "y": 951, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7135, "y": 951}, {"x": 7070, "y": 996}], "lookAngle": 1.57},
            {"id": "afg42_165", "role": "officer", "x": 7690, "y": 1081, "hp": 155, "visionRange": 265, "fov": 1.15, "patrol": [{"x": 7690, "y": 1081}, {"x": 7755, "y": 1036}], "lookAngle": 1.57},
            {"id": "afg42_166", "role": "sniper", "x": 6818, "y": 1139, "hp": 125, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 6818, "y": 1139}, {"x": 6753, "y": 1094}], "lookAngle": 1.57},
            {"id": "afg42_167", "role": "at", "x": 7425, "y": 999, "hp": 145, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7425, "y": 999}, {"x": 7490, "y": 1044}], "lookAngle": 1.57},
            {"id": "afg42_168", "role": "rifle", "x": 7271, "y": 1053, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7271, "y": 1053}, {"x": 7206, "y": 1008}], "lookAngle": 1.57},
            {"id": "afg42_169", "role": "heavy", "x": 7639, "y": 1106, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7639, "y": 1106}, {"x": 7704, "y": 1061}], "lookAngle": 1.57},
            {"id": "afg42_170", "role": "rifle", "x": 7218, "y": 1123, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7218, "y": 1123}, {"x": 7153, "y": 1168}], "lookAngle": 1.57},
            {"id": "afg42_171", "role": "rifle", "x": 7921, "y": 948, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7921, "y": 948}, {"x": 7986, "y": 903}], "lookAngle": 1.57},
            {"id": "afg42_172", "role": "rifle", "x": 7393, "y": 1075, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7393, "y": 1075}, {"x": 7328, "y": 1030}], "lookAngle": 1.57},
            {"id": "afg42_173", "role": "heavy", "x": 7516, "y": 1144, "hp": 225, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7516, "y": 1144}, {"x": 7581, "y": 1189}], "lookAngle": 1.57},
            {"id": "afg42_174", "role": "rifle", "x": 7256, "y": 1163, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7256, "y": 1163}, {"x": 7191, "y": 1118}], "lookAngle": 1.57},
            {"id": "afg42_175", "role": "officer", "x": 7837, "y": 1060, "hp": 155, "visionRange": 265, "fov": 1.15, "patrol": [{"x": 7837, "y": 1060}, {"x": 7902, "y": 1015}], "lookAngle": 1.57},
            {"id": "afg42_176", "role": "sniper", "x": 7010, "y": 1049, "hp": 125, "visionRange": 330, "fov": 1.15, "patrol": [{"x": 7010, "y": 1049}, {"x": 6945, "y": 1094}], "lookAngle": 1.57},
            {"id": "afg42_177", "role": "at", "x": 7458, "y": 1125, "hp": 145, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7458, "y": 1125}, {"x": 7523, "y": 1080}], "lookAngle": 1.57},
            {"id": "afg42_178", "role": "rifle", "x": 7367, "y": 1215, "hp": 132, "visionRange": 235, "fov": 1.15, "patrol": [{"x": 7367, "y": 1215}, {"x": 7302, "y": 1170}], "lookAngle": 1.57}
        ]
    }
];

// --- CREATIVE NON-LINEAR MAP ENRICHER (OP-01..OP-19, skipping OP-00 Bootcamp) ---
// Adds rich flanking bushes, extra elevated vantage points, sandbag emplacements & explosive barrels
// so every campaign supports multiple creative tactical approaches rather than a single scripted route.
(function enrichTacticalMaps() {
    const ptSegDist = (px, py, x1, y1, x2, y2) => {
        const dx = x2 - x1, dy = y2 - y1, l2 = dx * dx + dy * dy;
        if (l2 < 1e-6) return Math.hypot(px - x1, py - y1);
        const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / l2));
        return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
    };
    for (const m of MISSIONS) {
        if (m.isTutorial || m.id === 0) continue;
        let seed = 9187 + m.id * 1741;
        const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

        // Expand maps (OP-02..OP-24) to HUGE sprawling 2850x1750 - 3000x1850 tactical theaters!
        if (m.id !== 1) {
            const targetW = (m.id >= 21 || m.isDefense) ? 3000 : 2850;
            const targetH = (m.id >= 21 || m.isDefense) ? 1850 : 1750;
            if ((m.worldW || 2000) < targetW) m.worldW = targetW;
            if ((m.worldH || 1300) < targetH) m.worldH = targetH;
            if (m.terrainLabel) {
                m.terrainLabel = m.terrainLabel.replace(/\(\d+×\d+\)/, `(${m.worldW}×${m.worldH})`);
            }
            if (m.riverPoints && m.riverPoints.length >= 2) {
                const last = m.riverPoints[m.riverPoints.length - 1];
                if (last.x > 1600 && last.x < m.worldW + 20) {
                    m.riverPoints.push({ x: m.worldW + 50, y: Math.min(m.worldH - 140, last.y + 50), w: last.w || 78 });
                }
            }
        }

        const W = m.worldW || 2400, H = m.worldH || 1500;
        m.coverZones = m.coverZones || [];
        m.vantagePoints = m.vantagePoints || [];
        m.walls = m.walls || [];
        m.barrels = m.barrels || [];
        m.trees = m.trees || [];
        m.mountains = m.mountains || [];

        const isOnRunwayOrApron = (x, y, pad = 34) => {
            if (m.terrain === 'airfield') {
                // Main runway (120..W-120, 1040..1280) + 3 taxiways + tarmac apron
                if (x >= 110 - pad && x <= W - 110 + pad && y >= 1040 - pad && y <= 1280 + pad) return true;
                if (y >= 840 - pad && y <= 1060 + pad && (
                    (x >= 740 - pad && x <= 860 + pad) ||
                    (x >= 1360 - pad && x <= 1500 + pad) ||
                    (x >= 1980 - pad && x <= 2100 + pad)
                )) return true;
            } else if (m.terrain === 'utapao') {
                // Giant B-52 Runway 18/36 (140..W-140, 1120..1350) + 4 taxiways
                if (x >= 130 - pad && x <= W - 130 + pad && y >= 1120 - pad && y <= 1350 + pad) return true;
                if (y >= 750 - pad && y <= 1130 + pad) {
                    for (const tx of [720, 1240, 1760, 2280]) {
                        if (x >= tx - 48 - pad && x <= tx + 48 + pad) return true;
                    }
                }
            } else if (m.terrain === 'hoangsa') {
                // Military Runway 05/23 (680..3360, 430..645) + Football Pitch (1140..1620, 1220..1510)
                if (x >= 680 - pad && x <= 3360 + pad && y >= 430 - pad && y <= 645 + pad) return true;
                if (x >= 1140 - pad && x <= 1620 + pad && y >= 1220 - pad && y <= 1510 + pad) return true;
            } else if (m.terrain === 'atoll_a3') {
                // Diagonal Military Runway from (620, 1700) to (1560, 300), half-width 88px
                if (ptSegDist(x, y, 620, 1700, 1560, 300) < 92 + pad) return true;
            } else if (m.terrain === 'atoll_a4') {
                // Giant Southern E-W Runway (680..4220, 2040..2260) + Central Concrete T-Apron (2180..2720, 1620..2040)
                if (x >= 680 - pad && x <= 4220 + pad && y >= 2040 - pad && y <= 2260 + pad) return true;
                if (x >= 2180 - pad && x <= 2720 + pad && y >= 1620 - pad && y <= 2040 + pad) return true;
            } else if (m.terrain === 'atoll_a5') {
                // Diagonal SE-NE Military Runway from (1560, 2660) to (3660, 640), half-width 95px + Red-Track Stadium (1540..1860, 1380..1580)
                if (ptSegDist(x, y, 1560, 2660, 3660, 640) < 98 + pad) return true;
                if (x >= 1520 - pad && x <= 1880 + pad && y >= 1360 - pad && y <= 1590 + pad) return true;
            } else if (m.terrain === 'slatina') {
                // Giant Slatina Runway 17/35 (560..4480, 1580..1820) + 3 North Taxiways + Mountain Hangar Blast Aprons
                if (x >= 560 - pad && x <= 4480 + pad && y >= 1580 - pad && y <= 1820 + pad) return true;
                if (y >= 700 - pad && y <= 1600 + pad && (
                    (x >= 1460 - pad && x <= 1700 + pad) ||
                    (x >= 2440 - pad && x <= 2680 + pad) ||
                    (x >= 3300 - pad && x <= 3540 + pad)
                )) return true;
            } else if (m.terrain === 'plb_naval_port') { if (x >= 5140 - pad && x <= 7980 + pad && y >= 280 - pad && y <= 840 + pad) return true; } else if (m.terrain === 'moscow_coup_fortress') { if (x >= 5880 - pad && x <= 8680 + pad && y >= 340 - pad && y <= 840 + pad) return true; } else if (m.terrain === 'kabul_devi_shakti') { if (x >= 6140 - pad && x <= 9120 + pad && y >= 340 - pad && y <= 880 + pad) return true; }
    if (m.terrain === 'atoll_a6') {
                // Giant West Diagonal Runway from (920, 3060) to (2500, 1040), half-width 96px
                if (ptSegDist(x, y, 920, 3060, 2500, 1040) < 98 + pad) return true;
            } else if (m.terrain === 'atoll_a7') {
                // Helipad [H] (2420..2860, 1020..1360) + Solar Farm (2900..3380, 2400..3160)
                if (x >= 2420 - pad && x <= 2860 + pad && y >= 1020 - pad && y <= 1360 + pad) return true;
                if (x >= 2900 - pad && x <= 3380 + pad && y >= 2400 - pad && y <= 3160 + pad) return true;
            }
            return false;
        };

        // Strip any hand-placed trees, bushes/coverZones, or mountains sitting on top of runway asphalt
        if (m.terrain === 'airfield' || m.terrain === 'utapao' || m.terrain === 'hoangsa' || m.terrain === 'atoll_a3' || m.terrain === 'atoll_a4' || m.terrain === 'atoll_a5' || m.terrain === 'slatina' || m.terrain === 'atoll_a6' || m.terrain === 'atoll_a7') {
            m.trees = m.trees.filter(tr => !isOnRunwayOrApron(tr.x, tr.y, (tr.r || 32) * 0.65));
            m.coverZones = m.coverZones.filter(c => !isOnRunwayOrApron(c.x, c.y, (c.r || 34) * 0.55));
            m.mountains = m.mountains.filter(mt => !isOnRunwayOrApron(mt.x, mt.y, (mt.r || 65) * 0.7));
        }

        const isSafeSpot = (x, y, clearance = 62) => {
            if (x < 95 || x > W - 95 || y < 95 || y > H - 95) return false;
            if (isOnRunwayOrApron(x, y, Math.max(24, clearance * 0.55))) return false;
            if (m.extraction && Math.hypot(x - m.extraction.x, y - m.extraction.y) < (m.extraction.r || 80) + 52) return false;
            if (m.defenseVip && Math.hypot(x - m.defenseVip.x, y - m.defenseVip.y) < 120) return false;
            for (const sp of (m.squadSpawns || [])) if (Math.hypot(x - sp.x, y - sp.y) < 76) return false;
            for (const fl of (m.floors || [])) {
                if (x > fl.x - 28 && x < fl.x + fl.w + 28 && y > fl.y - 28 && y < fl.y + fl.h + 28) return false;
            }
            if (m.hqBuilding) {
                const b = m.hqBuilding;
                if (x > b.x - 32 && x < b.x + b.w + 32 && y > b.y - 32 && y < b.y + b.h + 32) return false;
            }
            for (const mt of m.mountains) {
                const mr = mt.r || ((mt.rx + mt.ry) * 0.5) || 70;
                if (Math.hypot(x - mt.x, y - mt.y) < mr + 42) return false;
            }
            if (m.riverPoints && m.riverPoints.length > 1) {
                for (let i = 0; i < m.riverPoints.length - 1; i++) {
                    const p1 = m.riverPoints[i], p2 = m.riverPoints[i + 1];
                    if (ptSegDist(x, y, p1.x, p1.y, p2.x, p2.y) < ((p1.w + p2.w) * 0.5) * 0.68 + 34) return false;
                }
            }
            if (m.harborWater && x > m.harborWater.x - 22 && x < m.harborWater.x + m.harborWater.w + 22 && y > m.harborWater.y - 22 && y < m.harborWater.y + m.harborWater.h + 22) return false;
            if (m.lakeRect && x > m.lakeRect.x - 26 && x < m.lakeRect.x + m.lakeRect.w + 26 && y > m.lakeRect.y - 26 && y < m.lakeRect.y + m.lakeRect.h + 26) return false;
            if (m.islandPoly) {
                const inPoly = (px, py) => {
                    let ins = false;
                    const poly = m.islandPoly;
                    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
                        const xi = poly[i].x, yi = poly[i].y, xj = poly[j].x, yj = poly[j].y;
                        if (((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / (yj - yi + 1e-9) + xi)) ins = !ins;
                    }
                    return ins;
                };
                if (!inPoly(x, y) || !inPoly(x + 55, y) || !inPoly(x - 55, y) || !inPoly(x, y + 55) || !inPoly(x, y - 55)) return false;
                if (m.lagoonPoly) {
                    const inLagoon = (px, py) => {
                        let ins = false;
                        const poly = m.lagoonPoly;
                        for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
                            const xi = poly[i].x, yi = poly[i].y, xj = poly[j].x, yj = poly[j].y;
                            if (((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / (yj - yi + 1e-9) + xi)) ins = !ins;
                        }
                        return ins;
                    };
                    if (inLagoon(x, y) || inLagoon(x + 48, y) || inLagoon(x - 48, y) || inLagoon(x, y + 48) || inLagoon(x, y - 48)) return false;
                }
            } else if (m.islandZone) {
                const iz = m.islandZone;
                const norm = ((x - iz.cx) / (iz.rx - 80)) ** 2 + ((y - iz.cy) / (iz.ry - 80)) ** 2;
                if (norm > 0.90) return false;
            }
            for (const w of m.walls) if (ptSegDist(x, y, w.x1, w.y1, w.x2, w.y2) < 44) return false;
            for (const c of m.coverZones) if (Math.hypot(x - c.x, y - c.y) < c.r + clearance * 0.62) return false;
            for (const tr of m.trees) if (Math.hypot(x - tr.x, y - tr.y) < tr.r + clearance * 0.55) return false;
            for (const v of m.vantagePoints) if (Math.hypot(x - v.x, y - v.y) < v.r + 60) return false;
            return true;
        };

        const coverStyle = m.terrain === 'snow' ? 'snowrock'
            : (m.terrain === 'night' ? 'darkbush'
                : (m.terrain === 'desert' ? 'crates'
                    : (m.terrain === 'whitehouse' ? 'hedge' : 'bush')));

        // 0. Add 3-4 craggy rocky mountain outcrops on outer flanks (for natural verticality & non-linear cover!)
        if (m.id !== 1 && m.id !== 20 && m.mountains.length < 5) {
            const wantMt = m.terrain === 'whitehouse' ? 1 : 3;
            let addedMt = 0;
            const mtLabels = ['VÁCH ĐÁ SƯỜN TÂY', 'ĐỒI ĐÁ ĐÔNG', 'MỎM NÚI BẮC', 'VÁCH NÚI NAM'];
            for (let tries = 0; tries < 200 && addedMt < wantMt; tries++) {
                const mx = Math.round(170 + rand() * (W - 340));
                const my = Math.round(160 + rand() * (H - 320));
                const rx = Math.round(72 + rand() * 38), ry = Math.round(58 + rand() * 30);
                if (isSafeSpot(mx, my, rx + 40) && (m.enemies || []).every(e => Math.hypot(mx - e.x, my - e.y) > rx + 35)) {
                    m.mountains.push({ x: mx, y: my, rx, ry, r: Math.round((rx + ry) * 0.5), label: mtLabels[addedMt % mtLabels.length] });
                    addedMt++;
                }
            }
        }

        // 1. Add lush natural Tree Groves (+22..28 dense multi-layered trees clustered organically!)
        const targetTrees = m.id === 20 ? 10 : (m.terrain === 'desert' ? 12 : 24);
        let addedTr = 0;
        for (let tries = 0; tries < 360 && addedTr < targetTrees; tries++) {
            const cx = Math.round(115 + rand() * (W - 230));
            const cy = Math.round(115 + rand() * (H - 230));
            const cr = Math.round(30 + rand() * 20);
            if (isSafeSpot(cx, cy, cr + 14)) {
                m.trees.push({ x: cx, y: cy, r: cr });
                addedTr++;
                // Add a companion tree right nearby to form an organic forest grove!
                if (addedTr < targetTrees && rand() > 0.35) {
                    const ang = rand() * Math.PI * 2;
                    const gx = Math.round(cx + Math.cos(ang) * (cr + 34));
                    const gy = Math.round(cy + Math.sin(ang) * (cr + 34));
                    const gr = Math.round(24 + rand() * 16);
                    if (isSafeSpot(gx, gy, gr + 10)) {
                        m.trees.push({ x: gx, y: gy, r: gr });
                        addedTr++;
                    }
                }
            }
        }

        // 2. Add +20..24 rich flanking Cover Zones (bushes, palm clusters, rocks, crates, hedges)
        const targetCovers = m.id === 20 ? 10 : 22;
        let addedC = 0;
        for (let tries = 0; tries < 380 && addedC < targetCovers; tries++) {
            const cx = Math.round(115 + rand() * (W - 230));
            const cy = Math.round(115 + rand() * (H - 230));
            const cr = Math.round(32 + rand() * 26);
            if (isSafeSpot(cx, cy, cr + 14)) {
                m.coverZones.push({ x: cx, y: cy, r: cr, style: coverStyle });
                addedC++;
            }
        }

        // 3. Add +3..4 extra elevated jagged Vantage Points on varied flanking angles
        const targetVps = m.vantagePoints.length < 5 ? 4 : 2;
        let addedV = 0;
        const vpLabels = ['⛰️ MỎM ĐÁ ĐIỂM CAO', '🗼 ĐIỂM QUAN SÁT SƯỜN', '⛰️ ĐỒI CAO CHIẾN THUẬT', '⛰️ ĐỈNH DỐC PHỤC KÍCH'];
        for (let tries = 0; tries < 220 && addedV < targetVps; tries++) {
            const vx = Math.round(180 + rand() * (W - 360));
            const vy = Math.round(160 + rand() * (H - 320));
            if (isSafeSpot(vx, vy, 90)) {
                m.vantagePoints.push({ x: vx, y: vy, r: 44, label: vpLabels[addedV % vpLabels.length] });
                addedV++;
            }
        }

        // 4. Add +4..5 tactical Sandbag Bunkers for creative firefights & diversions
        const targetSb = m.id === 20 ? 2 : 5;
        let addedSb = 0;
        for (let tries = 0; tries < 200 && addedSb < targetSb; tries++) {
            const sx = Math.round(190 + rand() * (W - 380));
            const sy = Math.round(170 + rand() * (H - 340));
            if (isSafeSpot(sx, sy, 76)) {
                const horiz = rand() > 0.5;
                m.walls.push({
                    id: `en_sb_${m.id}_${addedSb}`,
                    x1: horiz ? sx - 44 : sx, y1: horiz ? sy : sy - 44,
                    x2: horiz ? sx + 44 : sx, y2: horiz ? sy : sy + 44,
                    type: 'sandbag'
                });
                addedSb++;
            }
        }

        // 5. Add +3 extra Explosive Barrels for ambush / distraction chains
        if (m.id !== 20) {
            let addedB = 0;
            for (let tries = 0; tries < 150 && addedB < 3; tries++) {
                const bx = Math.round(210 + rand() * (W - 420));
                const by = Math.round(190 + rand() * (H - 380));
                if (isSafeSpot(bx, by, 68)) {
                    m.barrels.push({ id: `en_brl_${m.id}_${addedB}`, x: bx, y: by });
                    addedB++;
                }
            }
        }

        // 6. Reinforce enemy garrison (+5..7 extra patrolling enemies per map, strictly >= 480px away from squadSpawns & >= 560px for snipers!)
        const farFromSquad = (x, y, minD = 490) => {
            if (!(m.squadSpawns || []).every(sp => Math.hypot(x - sp.x, y - sp.y) >= minD)) return false;
            if (!m.isDefense && m.extraction && Math.hypot(x - m.extraction.x, y - m.extraction.y) < minD - 60) return false;
            return true;
        };
        const extraEnemies = m.isDefense ? 4 : (m.id >= 10 ? 7 : 6);
        let addedE = 0;
        for (let tries = 0; tries < 360 && addedE < extraEnemies; tries++) {
            const ex = Math.round(180 + rand() * (W - 360));
            const ey = Math.round(150 + rand() * (H - 300));
            const r = rand();
            const role = (m.id >= 6 && r < 0.18) ? 'heavy' : (r < 0.34 ? 'sniper' : (r < 0.46 ? 'officer' : 'rifle'));
            const safeD = role === 'sniper' ? 580 : 490;
            if (isSafeSpot(ex, ey, 58) && farFromSquad(ex, ey, safeD)) {
                const px2 = Math.max(120, Math.min(W - 120, ex + Math.round((rand() - 0.5) * 220)));
                const py2 = Math.max(120, Math.min(H - 120, ey + Math.round((rand() - 0.5) * 180)));
                if (!farFromSquad(px2, py2, safeD - 40)) continue;
                const hp = role === 'heavy' ? 190 : (role === 'sniper' ? 95 : (role === 'officer' ? 110 : 95));
                m.enemies.push({
                    id: `en_reinf_${m.id}_${addedE}`,
                    role, x: ex, y: ey, hp,
                    visionRange: role === 'sniper' ? 360 : 230, fov: 1.15,
                    patrol: [{ x: ex, y: ey }, { x: px2, y: py2 }],
                    lookAngle: rand() * Math.PI * 2
                });
                addedE++;
            }
        }

        // 7. Add 1-2 Patrolling Robot Dogs (role: 'robodog') strictly >= 500px away from squadSpawns
        if (m.id >= 1 && !m.isDefense && !m.historical1979) {
            const wantDogs = m.id >= 10 ? 2 : 1;
            let addedD = 0;
            for (let tries = 0; tries < 240 && addedD < wantDogs; tries++) {
                const dx = Math.round(240 + rand() * (W - 480));
                const dy = Math.round(180 + rand() * (H - 360));
                if (isSafeSpot(dx, dy, 65) && farFromSquad(dx, dy, 510)) {
                    const px2 = Math.max(140, Math.min(W - 140, dx + Math.round((rand() - 0.5) * 240)));
                    const py2 = Math.max(140, Math.min(H - 140, dy + Math.round((rand() - 0.5) * 200)));
                    if (!farFromSquad(px2, py2, 470)) continue;
                    m.enemies.push({
                        id: `robodog_${m.id}_${addedD}`,
                        role: 'robodog', name: 'CHÓ ROBOT TUẦN TRA',
                        x: dx, y: dy, hp: 130,
                        visionRange: 255, fov: 1.25,
                        patrol: [{ x: dx, y: dy }, { x: px2, y: py2 }],
                        lookAngle: rand() * Math.PI * 2
                    });
                    addedD++;
                }
            }
        }
    }
})();

