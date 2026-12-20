// =========================================================================
// 06-terrain-render.js — Dựng bản đồ địa hình 2.5D offscreen (TB1, OP-37 Sơn Tây & 42 chiến dịch)
// =========================================================================
'use strict';

// =========================================================================
// PRE-RENDER STATIC TERRAIN
// =========================================================================
function renderMissionTerrain(m) {
    let seed = 1337 + m.id * 919;
    const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    tCtx.clearRect(0, 0, WORLD_W, WORLD_H);

    if (m.terrain === 'tb1_range') {
        // Base Northern Vietnam highland meadow & red-soil terrain
        const g = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        g.addColorStop(0, '#2a3a26'); g.addColorStop(0.5, '#32422b'); g.addColorStop(1, '#273522');
        tCtx.fillStyle = g; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);
        for (let i = 0; i < 650; i++) {
            tCtx.fillStyle = rand() > 0.45 ? `rgba(74, 102, 54, ${0.11 + rand() * 0.13})` : `rgba(92, 74, 48, ${0.09 + rand() * 0.11})`;
            tCtx.beginPath(); tCtx.arc(rand() * WORLD_W, rand() * WORLD_H, 24 + rand() * 88, 0, Math.PI * 2); tCtx.fill();
        }

        // 0) HỆ THỐNG ĐƯỜNG MÒN ĐẤT ĐỎ & HÀNH QUÂN KẾT NỐI TOÀN TRƯỜNG BẮN TB1
        tCtx.save();
        tCtx.lineCap = 'round'; tCtx.lineJoin = 'round';
        const drawDirtTrail = (pts, width = 34) => {
            // Outer dusty shoulder
            tCtx.strokeStyle = 'rgba(110, 86, 56, 0.55)'; tCtx.lineWidth = width + 10;
            tCtx.beginPath(); tCtx.moveTo(pts[0][0], pts[0][1]);
            for (let i = 1; i < pts.length; i++) tCtx.lineTo(pts[i][0], pts[i][1]);
            tCtx.stroke();
            // Packed red-soil trail surface
            tCtx.strokeStyle = '#6b5338'; tCtx.lineWidth = width;
            tCtx.stroke();
            // Subtle center wheel/footpath rut
            tCtx.strokeStyle = 'rgba(72, 54, 34, 0.52)'; tCtx.lineWidth = Math.max(4, width * 0.24);
            tCtx.setLineDash([18, 12]); tCtx.stroke(); tCtx.setLineDash([]);
        };
        // Trail 1: Motor Pool -> Khu Bếp Hoàng Cầm -> Khu Công sự -> Chân Núi Đá TB1 (nối lên Đỉnh 500m)
        drawDirtTrail([[1180, 3120], [1390, 2940], [1620, 2660], [1640, 2320], [1640, 1520], [1540, 1280]], 36);
        // Trail 2: Trường bắn Bộ binh -> Khu Bếp Hoàng Cầm -> Công sự
        drawDirtTrail([[860, 2480], [1220, 2560], [1420, 2760]], 26);
        // Trail 3: Công sự -> Bến Bơi Sông -> Chân Cầu Thang Đồi Chỉ Huy -> Đường Cua Slalom
        drawDirtTrail([[2740, 2200], [3020, 2200]], 32);
        drawDirtTrail([[3340, 2220], [3440, 2580], [3600, 2630], [3740, 2720]], 30);
        // Trail 4: Đồi Chỉ Huy -> Khu Tác Xạ MLRS & Bãi Ném Bom
        drawDirtTrail([[3858, 2374], [3905, 2340], [3955, 2245], [4120, 2060]], 26);
        // Trail 5: Đường Cua Slalom -> Góc Dưới Phải (Trận địa Pháo & Kho đạn SE)
        drawDirtTrail([[4260, 3160], [4620, 3180], [5060, 3260], [5480, 3240]], 38);
        drawDirtTrail([[5060, 3260], [5160, 2940], [5460, 2860]], 28);
        // Trail 7: Chân Núi Khu E / Công sự -> Khu Cắm Trại, Câu Cá & Cà Phê ven sông Lục Nam
        drawDirtTrail([[1755, 995], [1980, 930], [2240, 780], [2420, 650], [2680, 650], [2950, 650]], 26);
        // Trail 6: Khu G (Trận địa Pháo SE) -> Khu H (Sân đỗ Mô hình Máy bay Vận tải C-295M)
        drawDirtTrail([[5620, 2720], [5620, 2240]], 32);

        // --- MẠNG LƯỚI ĐƯỜNG MÒN KẾT NỐI TOÀN BỘ CÁC KHU VỰC TB1 ---
        // Trail 8: Trạm Vũ Khí & Khu UAV (Khu A) -> Cổng Nam Trường Bắn Bộ Binh
        drawDirtTrail([[640, 2720], [740, 2580], [790, 2460]], 26);
        drawDirtTrail([[1070, 2720], [1160, 2610], [1220, 2560]], 24);
        // Trail 9: Cầu thang Núi Đá Tăng Gia & Trạm Gác Chân Núi -> Trục Bắc-Nam & Khu E
        drawDirtTrail([[1205, 1375], [1355, 1395], [1540, 1450], [1640, 1520]], 26);
        // Trail 10: Khu Bếp Hoàng Cầm -> Làng Đô Thị CQB (Khu I) -> Đường Trường B1 & Công sự Khu D
        drawDirtTrail([[1860, 2890], [2140, 2900], [2380, 2900]], 28);
        drawDirtTrail([[2660, 2680], [2660, 2430]], 26);
        drawDirtTrail([[2660, 3130], [2660, 3380]], 26);
        // Trail 11: Khu Công Sự (Khu D) -> Khu Cắm Trại, Cà Phê & Câu Cá ven sông
        drawDirtTrail([[2520, 1475], [2550, 1180], [2580, 900]], 26);
        // Trail 12: Khu H (C-295M) -> Khu F1 (MLRS) & Khu F2 (Bãi Ném Bom)
        drawDirtTrail([[5230, 1780], [4780, 1780], [4420, 1650]], 28);
        drawDirtTrail([[5620, 1380], [5520, 1080], [5280, 920]], 26);
        // Trail 13: Khu G (Bãi Thể Lực <-> Kho Đạn <-> Trạm Radar)
        drawDirtTrail([[5400, 3540], [5660, 3520], [5920, 3380]], 24);
        // Trail 14: Doanh Trại & Trạm Kỹ Thuật SW -> Khu Bếp Hoàng Cầm
        drawDirtTrail([[1210, 3520], [1320, 3260], [1480, 3120]], 24);

        // --- ĐƯỜNG MÒN NHỎ HÀNH QUÂN BẰNG CHÂN (NARROW INFANTRY FOOT-MARCH TRAILS) ---
        const drawFootpath = (pts, width = 12) => {
            if (!pts || pts.length < 2) return;
            const traceCurve = () => {
                tCtx.beginPath();
                tCtx.moveTo(pts[0][0], pts[0][1]);
                for (let i = 1; i < pts.length - 1; i++) {
                    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
                    const my = (pts[i][1] + pts[i + 1][1]) / 2;
                    tCtx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
                }
                const last = pts[pts.length - 1];
                tCtx.lineTo(last[0], last[1]);
            };
            // Soft grassy-earth shoulder
            tCtx.strokeStyle = 'rgba(102, 84, 54, 0.34)'; tCtx.lineWidth = width + 6;
            traceCurve(); tCtx.stroke();
            // Worn narrow marching dirt footpath
            tCtx.strokeStyle = '#7c6446'; tCtx.lineWidth = width;
            traceCurve(); tCtx.stroke();
            // Subtle infantry boot-step cadence along center
            tCtx.strokeStyle = 'rgba(56, 42, 26, 0.58)'; tCtx.lineWidth = 2.6;
            tCtx.setLineDash([4, 9]);
            traceCurve(); tCtx.stroke();
            tCtx.setLineDash([]);
        };

        // Lối hành quân 1 (Tuyến Tây Bắc): Trạm Vũ Khí -> Rìa Tây Trường Bắn -> Sườn Tây Núi Tăng Gia -> Chân Núi Đá 500m
        drawFootpath([[480, 2700], [300, 2610], [175, 2515], [165, 2240], [165, 1840], [185, 1460], [340, 1140], [640, 1010]], 12);
        // Lối hành quân 2 (Đồi Tăng Gia -> Chân Núi Khu E -> Khu Cắm Trại & Cà Phê)
        drawFootpath([[790, 1165], [1160, 1105], [1580, 1120], [1980, 1020], [2280, 820], [2420, 650]], 11);
        // Lối hành quân 3 (Ven Sông Lục Nam — Bờ Tây): Bến Câu Cá -> Khu Công Sự -> Bến Bơi -> Làng CQB -> Đường Trường
        drawFootpath([[2960, 895], [2990, 1260], [2940, 1680], [2960, 2120], [2990, 2560], [2980, 2980], [2860, 3360]], 12);
        // Lối hành quân 4 (Ven Sông Lục Nam — Bờ Đông): Đồi Chỉ Huy & Bia Tưởng Niệm -> Khu MLRS (F1) -> Bãi Ném Bom (F2)
        drawFootpath([[3465, 2320], [3485, 1940], [3515, 1540], [3560, 1210], [3820, 1145], [4045, 1110], [4095, 920]], 12);
        // Nhánh đường mòn nhỏ rẽ ra Bờ Đông Sông Lục Nam tới điểm câu cá
        drawFootpath([[3515, 1540], [3470, 1440], [3410, 1385]], 10);
        // Lối hành quân 5 (Đường tắt bộ binh: Doanh Trại & Trực Thăng SW -> Bếp Hoàng Cầm -> Làng CQB -> Công Sự)
        drawFootpath([[810, 3560], [1080, 3420], [1360, 3060], [1740, 2740], [2180, 2660], [2420, 2420]], 11);
        // Lối hành quân 6 (Hành quân Đặc công Đông Nam): Bãi Thể Lực Khu G -> Sau Trạm Radar -> Khu C-295M -> Khu F2
        drawFootpath([[5120, 3720], [5680, 3680], [6085, 3480], [6110, 2920], [6105, 2320], [6110, 1800], [6105, 1310], [5960, 1190], [5620, 1140]], 12);
        // Lối hành quân 7 (Đường tuần tra Nam Đường Trường -> Đường Cua Slalom -> Khu G)
        drawFootpath([[1720, 3540], [2460, 3620], [3260, 3580], [3980, 3460], [4540, 3480], [4840, 3540]], 11);
        tCtx.restore();

        // 1) KHU E: DÃY NÚI ĐÁ & ĐỈNH 500m TB1 (2.5D Sunlit/Shaded Elevation Terraces, Granite Cliffs & Military Summit Outpost!)
        const mt = m.tb1MountainZone;
        tCtx.save();
        const layers = [
            { s: 1.00, ox: 0, oy: 0, cLit: '#46583b', cMid: '#374530', cShd: '#232e1f', stroke: '#627454', lbl: '100m' },
            { s: 0.80, ox: -8, oy: -18, cLit: '#576348', cMid: '#464f3c', cShd: '#2c3327', stroke: '#7a8769', lbl: '200m' },
            { s: 0.58, ox: -16, oy: -42, cLit: '#6b6f5e', cMid: '#56594c', cShd: '#363932', stroke: '#979b86', lbl: '350m' },
            { s: 0.38, ox: -26, oy: -78, cLit: '#828375', cMid: '#68695e', cShd: '#43443d', stroke: '#b5b7a6', lbl: '450m' },
            { s: 0.22, ox: -38, oy: -125, cLit: '#9a9b8d', cMid: '#7d7e73', cShd: '#54554e', stroke: '#d6d3c4', lbl: '' }
        ];
        layers.forEach((ly, li) => {
            const lx = mt.cx + ly.ox, lyY = mt.cy + ly.oy;
            const rx = mt.rx * ly.s, ry = mt.ry * ly.s;
            // Deep SE 2.5D cliff drop shadow
            tCtx.fillStyle = `rgba(8, 12, 10, ${0.32 + li * 0.04})`;
            tCtx.beginPath(); tCtx.ellipse(lx + 14, lyY + 18, rx, ry, -0.10, 0, Math.PI * 2); tCtx.fill();
            // Sunlit NW -> Shaded SE directional gradient
            const mg = tCtx.createLinearGradient(lx - rx * 0.7, lyY - ry * 0.7, lx + rx * 0.7, lyY + ry * 0.7);
            mg.addColorStop(0, ly.cLit); mg.addColorStop(0.55, ly.cMid); mg.addColorStop(1, ly.cShd);
            tCtx.fillStyle = mg; tCtx.strokeStyle = ly.stroke; tCtx.lineWidth = 2.6;
            tCtx.beginPath(); tCtx.ellipse(lx, lyY, rx, ry, -0.10, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            // Elevation contour label along NW slope
            if (ly.lbl) {
                tCtx.fillStyle = 'rgba(254, 240, 138, 0.55)'; tCtx.font = 'bold 11px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
                tCtx.fillText(ly.lbl, lx - rx * 0.62, lyY - ry * 0.52);
            }
        });

        // Rugged 2.5D Granite Cliff Boulders & Crags along sheer slopes (avoiding switchback road!)
        [
            [490, 560, 48, 26, -0.3], [580, 380, 56, 28, -0.2], [790, 230, 62, 26, -0.1],
            [1120, 165, 68, 28, 0.05], [1480, 210, 60, 28, 0.2], [1760, 340, 56, 26, 0.35],
            [1940, 520, 52, 28, 0.45], [1340, 485, 44, 22, 0.15], [1510, 560, 42, 20, 0.25],
            [620, 770, 46, 24, -0.35], [1140, 910, 54, 24, 0.05], [1420, 880, 48, 22, -0.1]
        ].forEach(([rx, ry, rw, rh, rot]) => {
            tCtx.save(); tCtx.translate(rx, ry); tCtx.rotate(rot);
            tCtx.fillStyle = 'rgba(0,0,0,0.36)'; tCtx.beginPath(); tCtx.ellipse(6, 8, rw, rh, 0, 0, Math.PI * 2); tCtx.fill();
            const rg = tCtx.createLinearGradient(-rw, -rh, rw, rh);
            rg.addColorStop(0, '#9a9b8e'); rg.addColorStop(0.55, '#6d6e64'); rg.addColorStop(1, '#3f403a');
            tCtx.fillStyle = rg; tCtx.strokeStyle = '#33342e'; tCtx.lineWidth = 1.6;
            tCtx.beginPath(); tCtx.ellipse(0, 0, rw, rh, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.fillStyle = 'rgba(255,255,255,0.16)';
            tCtx.beginPath(); tCtx.ellipse(-rw * 0.25, -rh * 0.25, rw * 0.42, rh * 0.32, 0, 0, Math.PI * 2); tCtx.fill();
            tCtx.restore();
        });

        // 4 Zig-zag Hillside Defense Trenches carved into Khu E mountain slopes (Chiến hào zích zắc sườn đồi 200m–350m!)
        const drawHillZigTrench = (pts) => {
            tCtx.save(); tCtx.lineCap = 'round'; tCtx.lineJoin = 'round';
            tCtx.strokeStyle = '#6b5338'; tCtx.lineWidth = 20;
            tCtx.beginPath(); tCtx.moveTo(pts[0][0], pts[0][1]);
            for (let i = 1; i < pts.length; i++) tCtx.lineTo(pts[i][0], pts[i][1]);
            tCtx.stroke();
            tCtx.strokeStyle = '#241b13'; tCtx.lineWidth = 11; tCtx.stroke();
            tCtx.strokeStyle = 'rgba(138, 106, 68, 0.58)'; tCtx.lineWidth = 6; tCtx.setLineDash([4, 6]);
            tCtx.stroke(); tCtx.setLineDash([]);
            pts.forEach(([px, py], pi) => {
                if (pi % 2 === 1) {
                    tCtx.fillStyle = '#8b7355'; tCtx.strokeStyle = '#2e2418'; tCtx.lineWidth = 1;
                    tCtx.beginPath(); tCtx.ellipse(px, py - 9, 8.5, 4.2, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
                }
            });
            tCtx.restore();
        };
        [
            [[1360, 265], [1440, 295], [1410, 345], [1500, 380], [1470, 435], [1560, 470]],
            [[640, 365],  [715, 325],  [755, 365],  [835, 315],  [880, 355],  [960, 305]],
            [[1375, 555], [1455, 525], [1505, 575], [1590, 545], [1635, 600]],
            [[515, 650],  [585, 690],  [555, 745],  [635, 785],  [610, 845],  [700, 875]]
        ].forEach(drawHillZigTrench);

        // Winding switchback mountain climb road (Đường leo núi có kè đá taluy & cọc tiêu phản quang!)
        tCtx.lineCap = 'round'; tCtx.lineJoin = 'round';
        const traceMtRoad = () => {
            tCtx.beginPath();
            tCtx.moveTo(1540, 1280); tCtx.quadraticCurveTo(1920, 960, 1660, 760);
            tCtx.quadraticCurveTo(1320, 680, 920, 820); tCtx.quadraticCurveTo(660, 640, 860, 480);
            tCtx.quadraticCurveTo(1020, 390, 1180, 420);
        };
        // Outer stone retaining taluy edge
        tCtx.strokeStyle = '#524638'; tCtx.lineWidth = 64; traceMtRoad(); tCtx.stroke();
        // Compacted mountain gravel road surface
        tCtx.strokeStyle = '#8b7355'; tCtx.lineWidth = 54; traceMtRoad(); tCtx.stroke();
        tCtx.strokeStyle = 'rgba(253, 224, 71, 0.52)'; tCtx.lineWidth = 3; tCtx.setLineDash([16, 14]);
        traceMtRoad(); tCtx.stroke(); tCtx.setLineDash([]);
        // Red-white mountain hairpin reflector posts (cọc tiêu taluy)
        [[1765, 975], [1695, 730], [1160, 745], [895, 848], [735, 625], [840, 455], [1035, 388]].forEach(([cx, cy]) => {
            tCtx.fillStyle = '#e2e8f0'; tCtx.beginPath(); tCtx.arc(cx, cy, 4.5, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#dc2626'; tCtx.beginPath(); tCtx.arc(cx, cy, 2.4, 0, Math.PI * 2); tCtx.fill();
        });

        // ⛰️ ĐIỂM CAO 500m — MỐC TỌA ĐỘ QUÂN SỰ, CỘT CỜ & TRẠM QUAN SÁT ĐIỂM CAO (cx:1180, cy:420)
        const sx = 1180, sy = 420;
        // Octagonal reinforced concrete summit pad
        tCtx.fillStyle = 'rgba(0,0,0,0.4)'; tCtx.beginPath(); tCtx.arc(sx + 6, sy + 8, 86, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#57534e'; tCtx.strokeStyle = '#d6d3d1'; tCtx.lineWidth = 2.5;
        tCtx.beginPath(); tCtx.arc(sx, sy, 82, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        tCtx.strokeStyle = 'rgba(250, 204, 21, 0.55)'; tCtx.lineWidth = 1.5; tCtx.setLineDash([8, 6]);
        tCtx.beginPath(); tCtx.arc(sx, sy, 68, 0, Math.PI * 2); tCtx.stroke(); tCtx.setLineDash([]);
        // 2.5D Summit Camouflaged Observation Bunker (East side of summit: x:1192..1250, y:386..452)
        tCtx.fillStyle = 'rgba(0,0,0,0.42)'; tCtx.fillRect(1198, 394, 58, 62);
        tCtx.fillStyle = '#4f5d38'; tCtx.fillRect(1192, 386, 58, 30); // Sunlit camo roof
        tCtx.fillStyle = '#333e24'; tCtx.fillRect(1192, 416, 58, 28); // Shaded camo roof
        tCtx.strokeStyle = '#84cc16'; tCtx.lineWidth = 1.6; tCtx.strokeRect(1192, 386, 58, 58);
        m._camoNets = m._camoNets || [];
        m._camoNets.push({ x: 1188, y: 382, w: 66, h: 66 });
        // Protective sandbag arc wrapping North & South edges of Summit Outpost
        for (let i = 0; i < 14; i++) {
            const a = -Math.PI * 0.78 + (i / 13) * Math.PI * 1.56;
            tCtx.save(); tCtx.translate(sx + Math.cos(a) * 86, sy + Math.sin(a) * 86); tCtx.rotate(a + Math.PI / 2);
            tCtx.fillStyle = '#8b7355'; tCtx.strokeStyle = '#2e2418'; tCtx.lineWidth = 1;
            tCtx.beginPath(); tCtx.ellipse(0, 0, 9.5, 5, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.restore();
        }
        // Raised 2.5D Geodetic Monument & Vietnam Red Flag at Summit Peak (1162, 414)
        tCtx.fillStyle = '#cbd5e1'; tCtx.fillRect(1144, 398, 32, 32);
        tCtx.strokeStyle = '#475569'; tCtx.lineWidth = 1.6; tCtx.strokeRect(1144, 398, 32, 32);
        tCtx.fillStyle = '#dc2626'; tCtx.fillRect(1160, 400, 26, 17); // Fluttering Flag
        tCtx.fillStyle = '#facc15'; tCtx.beginPath(); tCtx.arc(1173, 408.5, 3.6, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#f8fafc'; tCtx.beginPath(); tCtx.arc(1160, 414, 4, 0, Math.PI * 2); tCtx.fill();
        // Tall Mountain Radio Relay Tower (North-West rim: 1138, 376)
        tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 2;
        tCtx.strokeRect(1128, 366, 18, 18);
        tCtx.beginPath(); tCtx.moveTo(1128, 366); tCtx.lineTo(1146, 384); tCtx.moveTo(1146, 366); tCtx.lineTo(1128, 384); tCtx.stroke();
        tCtx.fillStyle = '#ef4444'; tCtx.beginPath(); tCtx.arc(1137, 375, 3.8, 0, Math.PI * 2); tCtx.fill();

        tCtx.restore();

        // 2) KHU A: DOANH TRẠI CHÍNH QUY, SÂN CHÀO CỜ & BÃI XE THIẾT GIÁP TB1 (Phong cách QĐND Việt Nam!)
        tCtx.save();
        // Base weathered military concrete apron + authentic concrete slab expansion-joint grid
        tCtx.fillStyle = '#3a4243'; tCtx.fillRect(140, 2700, 1200, 1120);
        tCtx.strokeStyle = 'rgba(255, 255, 255, 0.045)'; tCtx.lineWidth = 1;
        for (let gx = 180; gx < 1340; gx += 60) { tCtx.beginPath(); tCtx.moveTo(gx, 2700); tCtx.lineTo(gx, 3820); tCtx.stroke(); }
        for (let gy = 2740; gy < 3820; gy += 60) { tCtx.beginPath(); tCtx.moveTo(140, gy); tCtx.lineTo(1340, gy); tCtx.stroke(); }

        // Iconic Vietnamese Military Red-and-White Painted Perimeter Curbs (Bó vỉa sơn đỏ-trắng doanh trại!)
        const drawRedWhiteCurb = (x1, y1, x2, y2, w = 5) => {
            tCtx.save(); tCtx.lineWidth = w;
            tCtx.strokeStyle = '#e2e8f0'; tCtx.beginPath(); tCtx.moveTo(x1, y1); tCtx.lineTo(x2, y2); tCtx.stroke();
            tCtx.strokeStyle = '#b91c1c'; tCtx.setLineDash([18, 18]);
            tCtx.beginPath(); tCtx.moveTo(x1, y1); tCtx.lineTo(x2, y2); tCtx.stroke();
            tCtx.setLineDash([]); tCtx.restore();
        };
        drawRedWhiteCurb(142, 2702, 1338, 2702, 5);
        drawRedWhiteCurb(142, 2702, 142, 3818, 5);
        drawRedWhiteCurb(142, 3818, 1338, 3818, 5);
        drawRedWhiteCurb(1338, 2702, 1338, 3365, 5);
        drawRedWhiteCurb(1338, 3475, 1338, 3818, 5);

        // Internal yellow tactical convoy lane leading from Motor Pool straight out to Đường Trường Khu B1
        tCtx.fillStyle = 'rgba(30, 36, 42, 0.62)'; tCtx.fillRect(645, 3368, 695, 76);
        tCtx.strokeStyle = 'rgba(250, 204, 21, 0.72)'; tCtx.lineWidth = 3; tCtx.setLineDash([18, 14]);
        tCtx.beginPath(); tCtx.moveTo(670, 3406); tCtx.lineTo(1332, 3406); tCtx.stroke(); tCtx.setLineDash([]);


        // 🏛️ NHÀ TRỰC BAN & SỞ CHỈ HUY KHU A (Top-left building: x:185..445, y:2772..2940)
        tCtx.fillStyle = '#5c2822'; tCtx.fillRect(192, 2778, 246, 156);
        tCtx.strokeStyle = '#fde68a'; tCtx.lineWidth = 1.6; tCtx.strokeRect(198, 2784, 234, 144);
        // Hipped military terracotta roof ridge lines
        tCtx.strokeStyle = 'rgba(254, 240, 138, 0.42)'; tCtx.lineWidth = 2;
        tCtx.beginPath();
        tCtx.moveTo(198, 2784); tCtx.lineTo(255, 2856); tCtx.moveTo(198, 2928); tCtx.lineTo(255, 2856);
        tCtx.moveTo(432, 2784); tCtx.lineTo(375, 2856); tCtx.moveTo(432, 2928); tCtx.lineTo(375, 2856);
        tCtx.moveTo(255, 2856); tCtx.lineTo(375, 2856); tCtx.stroke();


        // 🇻🇳 SÂN CHÀO CỜ & ĐIỂM TẬP KẾT QUÂN SỐ TB1 (x:185..635, y:3040..3375 — right where Squad 1–6 assembles!)
        tCtx.fillStyle = '#473632'; tCtx.fillRect(185, 3045, 445, 325);
        tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 2; tCtx.strokeRect(185, 3045, 445, 325);
        // Ceremonial red-brick courtyard tile grid
        tCtx.strokeStyle = 'rgba(254, 226, 226, 0.08)'; tCtx.lineWidth = 1;
        for (let cx = 215; cx < 630; cx += 30) { tCtx.beginPath(); tCtx.moveTo(cx, 3045); tCtx.lineTo(cx, 3370); tCtx.stroke(); }
        for (let cy = 3075; cy < 3370; cy += 30) { tCtx.beginPath(); tCtx.moveTo(185, cy); tCtx.lineTo(630, cy); tCtx.stroke(); }

        // Ceremonial Flagpole Pedestal (Cột Cờ Tổ Quốc) on West side of Muster Square
        tCtx.fillStyle = '#cbd5e1'; tCtx.fillRect(202, 3172, 48, 66);
        tCtx.fillStyle = '#94a3b8'; tCtx.fillRect(208, 3178, 36, 54);
        tCtx.fillStyle = '#dc2626'; tCtx.fillRect(226, 3190, 34, 22); // Vietnam Flag
        tCtx.fillStyle = '#facc15'; tCtx.beginPath(); tCtx.arc(243, 3201, 4.5, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#e2e8f0'; tCtx.beginPath(); tCtx.arc(226, 3205, 4.5, 0, Math.PI * 2); tCtx.fill(); // Pole
        // Crisp White Formation Muster Lines (Vạch tập hợp đội hình) under Squad 1–6
        tCtx.strokeStyle = 'rgba(255, 255, 255, 0.35)'; tCtx.lineWidth = 1.5; tCtx.setLineDash([8, 6]);
        tCtx.beginPath(); tCtx.moveTo(285, 3190); tCtx.lineTo(595, 3190); tCtx.moveTo(285, 3275); tCtx.lineTo(595, 3275); tCtx.stroke(); tCtx.setLineDash([]);
        // Manicured Vietnamese Barracks Flowerbeds (Bồn hoa xanh viền đá đỏ-trắng)
        [[200, 3334, 185, 26], [425, 3334, 190, 26]].forEach(([fx, fy, fw, fh]) => {
            tCtx.fillStyle = '#2f5233'; tCtx.fillRect(fx, fy, fw, fh);
            tCtx.strokeStyle = '#e2e8f0'; tCtx.lineWidth = 2; tCtx.strokeRect(fx, fy, fw, fh);
            for (let dx = fx + 14; dx < fx + fw - 10; dx += 22) {
                tCtx.fillStyle = (dx % 44 === 0) ? '#ef4444' : '#facc15';
                tCtx.beginPath(); tCtx.arc(dx, fy + fh / 2, 3, 0, Math.PI * 2); tCtx.fill();
            }
        });
        tCtx.fillStyle = 'rgba(254, 240, 138, 0.85)'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('SÂN CHÀO CỜ & TẬP KẾT QUÂN SỐ', 407, 3325);

        // 🚜 KHU KỸ THUẬT XE TĂNG THIẾT GIÁP (Motor Pool: x:680..1165, y:3042..3346)
        tCtx.fillStyle = 'rgba(20, 26, 32, 0.58)'; tCtx.fillRect(680, 3042, 485, 304);
        drawRedWhiteCurb(680, 3042, 1165, 3042, 4);

        // Painted numbered parking bays with red-white wheel stops for BMP-1, XCB-01, Stryker, ZBD-05, T-90S
        const bays = [
            { x: 700, y: 3065, lbl: 'BMP-1', num: 'XE 01' }, { x: 860, y: 3065, lbl: 'XCB-01', num: 'XE 02' }, { x: 1020, y: 3065, lbl: 'STRYKER', num: 'XE 03' },
            { x: 780, y: 3215, lbl: 'ZBD-05', num: 'XE 04' }, { x: 960, y: 3215, lbl: 'T-90S', num: 'XE 05' }
        ];
        bays.forEach(b => {
            tCtx.fillStyle = 'rgba(15, 23, 42, 0.42)'; tCtx.fillRect(b.x, b.y, 120, 110);
            // Authentic matte white lime/chalk parking bay lines (Vạch vôi trắng doanh trại!)
            tCtx.strokeStyle = 'rgba(241, 245, 249, 0.82)'; tCtx.lineWidth = 2.4; tCtx.strokeRect(b.x, b.y, 120, 110);
            tCtx.strokeStyle = 'rgba(226, 232, 240, 0.25)'; tCtx.lineWidth = 1; tCtx.strokeRect(b.x - 1.5, b.y - 1.5, 123, 113);
            // Red-and-white wheel-stop curb at top of bay
            drawRedWhiteCurb(b.x + 12, b.y + 8, b.x + 108, b.y + 8, 4);
            tCtx.fillStyle = 'rgba(226, 232, 240, 0.72)'; tCtx.font = 'bold 9px "JetBrains Mono", monospace';
            tCtx.textAlign = 'left'; tCtx.fillText(b.num, b.x + 6, b.y + 22);
            tCtx.fillStyle = 'rgba(241, 245, 249, 0.86)'; tCtx.font = 'bold 12.5px "JetBrains Mono", monospace';
            tCtx.textAlign = 'center'; tCtx.fillText(b.lbl, b.x + 60, b.y + 102);
        });
        // Infantry & SPL-40 / LAW / Tandem Shooting Lanes (West)
        tCtx.fillStyle = 'rgba(116, 94, 62, 0.42)'; tCtx.fillRect(240, 1680, 1240, 820);
        tCtx.strokeStyle = 'rgba(255,255,255,0.22)'; tCtx.lineWidth = 2; tCtx.setLineDash([12, 10]);
        [1860, 2060, 2260].forEach(ly => { tCtx.beginPath(); tCtx.moveTo(260, ly); tCtx.lineTo(1460, ly); tCtx.stroke(); });
        tCtx.setLineDash([]);
        tCtx.restore();

        // 3) KHU B: ĐƯỜNG TRƯỜNG TỐC ĐỘ CAO & ĐƯỜNG CUA SLALOM (South & South-East)
        tCtx.save();
        // Highway straightaway
        tCtx.strokeStyle = '#2d333b'; tCtx.lineWidth = 104; tCtx.lineCap = 'round'; tCtx.lineJoin = 'round';
        tCtx.beginPath(); tCtx.moveTo(1320, 3420); tCtx.lineTo(3680, 3420);
        // S-Curve / Hairpin Slalom Track
        tCtx.quadraticCurveTo(4260, 3420, 4260, 3160);
        tCtx.quadraticCurveTo(4260, 2860, 3860, 2940);
        tCtx.quadraticCurveTo(3520, 3020, 3680, 2760);
        tCtx.quadraticCurveTo(3940, 2540, 4340, 2680);
        tCtx.stroke();
        // Dashed yellow highway centerline
        tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 4; tCtx.setLineDash([24, 18]);
        tCtx.stroke(); tCtx.setLineDash([]);
        // Red-white slalom cones along curve track
        // Streetlamp poles (Cột đèn đường dọc đường nhựa Khu B1, Cầu Sông Lục Nam & Đường Cua Slalom Khu B2)
        const tb1StreetLamps = [
            [1460, 3358, 0, 16],
            [1700, 3482, 0, -16],
            [1940, 3358, 0, 16],
            [2180, 3482, 0, -16],
            [2420, 3358, 0, 16],
            [2660, 3482, 0, -16],
            [2900, 3358, 0, 16],
            [3065, 3482, 0, -16],
            [3265, 3358, 0, 16],
            [3460, 3482, 0, -16],
            [3680, 3358, 0, 16],
            [4030, 3450, -4, -16],
            [4286, 3296, -14, -9],
            [4278, 2980, -13, 9],
            [4047, 2989, 1, -16],
            [3669, 3017, 4, -16],
            [3572, 2841, 15, 4],
            [3861, 2589, 5, 15],
            [4181, 2573, -3, 16]
        ];
        tb1StreetLamps.forEach(([lx, ly, ax, ay]) => {
            tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 2.6;
            tCtx.beginPath(); tCtx.moveTo(lx, ly); tCtx.lineTo(lx + ax, ly + ay); tCtx.stroke();
            tCtx.fillStyle = '#475569'; tCtx.beginPath(); tCtx.arc(lx, ly, 4.2, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#fef08a'; tCtx.beginPath(); tCtx.arc(lx + ax, ly + ay, 3.2, 0, Math.PI * 2); tCtx.fill();
        });
        const cones = [[3900,3352],[4198,3373],[4301,3048],[4114,2995],[3750,2902],[3587,2950],[3815,2736],[4057,2570]];
        cones.forEach(([cx, cy]) => {
            tCtx.fillStyle = '#ef4444'; tCtx.beginPath(); tCtx.arc(cx, cy, 10, 0, Math.PI * 2); tCtx.fill();
            tCtx.strokeStyle = '#ffffff'; tCtx.lineWidth = 3; tCtx.stroke();
        });
        tCtx.restore();

        // 4) KHU C: SÔNG LỤC NAM & BẾN BƠI VƯỢT SÔNG THIẾT GIÁP
        if (m.riverPoints) {
            const drawR = () => {
                tCtx.beginPath(); tCtx.moveTo(m.riverPoints[0].x, m.riverPoints[0].y);
                for (let i = 1; i < m.riverPoints.length; i++) {
                    const p = m.riverPoints[i - 1], c = m.riverPoints[i];
                    tCtx.quadraticCurveTo(p.x, p.y, (p.x + c.x) / 2, (p.y + c.y) / 2);
                }
                tCtx.lineTo(m.riverPoints[m.riverPoints.length - 1].x, m.riverPoints[m.riverPoints.length - 1].y);
            };
            tCtx.save(); tCtx.lineCap = 'round'; tCtx.lineJoin = 'round';
            tCtx.strokeStyle = '#786549'; tCtx.lineWidth = 264; drawR(); tCtx.stroke();
            tCtx.strokeStyle = '#144459'; tCtx.lineWidth = 216; drawR(); tCtx.stroke();
            tCtx.strokeStyle = '#1e5f7a'; tCtx.lineWidth = 148; drawR(); tCtx.stroke();
            // Amphibious river crossing ramps & buoys (y ~ 2200)
            tCtx.fillStyle = '#927955'; tCtx.fillRect(2980, 2060, 90, 280); tCtx.fillRect(3270, 2060, 90, 280);
            tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 4; tCtx.setLineDash([14, 10]);
            tCtx.strokeRect(3000, 2040, 340, 320); tCtx.setLineDash([]);
            // Southern concrete bridge at y = 3420
            tCtx.fillStyle = '#475569'; tCtx.fillRect(2990, 3360, 330, 120);
            tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 4; tCtx.strokeRect(2990, 3360, 330, 120);
            tCtx.restore();
        }

        // 5) KHU D: CÔNG SỰ, HẦM HÀO CHỐNG TĂNG KHỔNG LỒ (Center)
        tCtx.save();
        // 2.5D Khu D Battlefield Fortification Ground (churned earth, tank track ruts, zigzag comms trenches & 2.5D sloped ditches!)
        tCtx.fillStyle = 'rgba(68, 56, 40, 0.54)'; tCtx.fillRect(1640, 1460, 1180, 1080);
        // Tank track ruts running North-South straight through Checkpoint 4 (Vượt Hầm Hào Chống Tăng)
        tCtx.strokeStyle = 'rgba(42, 32, 22, 0.55)'; tCtx.lineWidth = 10; tCtx.setLineDash([6, 6]);
        [2198, 2262].forEach(tx => {
            tCtx.beginPath(); tCtx.moveTo(tx, 1740); tCtx.lineTo(tx, 2340); tCtx.stroke();
        });
        tCtx.setLineDash([]);
        // Zig-zag Infantry Communication Trenches (Giao thông hào hình chữ chi nối các công sự & hầm trú ẩn)
        const drawZigTrench = (pts) => {
            tCtx.save(); tCtx.lineCap = 'round'; tCtx.lineJoin = 'round';
            tCtx.strokeStyle = '#6b5338'; tCtx.lineWidth = 22; // Dug-out earth parapet
            tCtx.beginPath(); tCtx.moveTo(pts[0][0], pts[0][1]);
            for (let i = 1; i < pts.length; i++) tCtx.lineTo(pts[i][0], pts[i][1]);
            tCtx.stroke();
            tCtx.strokeStyle = '#241b13'; tCtx.lineWidth = 12; // Deep recessed trench floor
            tCtx.stroke();
            tCtx.strokeStyle = 'rgba(138, 106, 68, 0.55)'; tCtx.lineWidth = 7; tCtx.setLineDash([4, 6]); // Wooden duckboards
            tCtx.stroke(); tCtx.setLineDash([]); tCtx.restore();
        };
        drawZigTrench([[1790, 1620], [1850, 1620], [1850, 1720], [1920, 1720]]);
        drawZigTrench([[2590, 1620], [2655, 1620], [2655, 1720], [2710, 1720]]);
        drawZigTrench([[1790, 2285], [1740, 2285], [1740, 2120]]);
        drawZigTrench([[2630, 2285], [2705, 2285], [2705, 2120]]);
        // Subtle weathered shell craters & earthen mound texture
        [[1765, 1755, 16], [2695, 1765, 18], [1775, 2165, 15], [2695, 2175, 17]].forEach(([cx, cy, cr]) => {
            tCtx.fillStyle = '#3d3022'; tCtx.beginPath(); tCtx.arc(cx, cy, cr, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#241b13'; tCtx.beginPath(); tCtx.arc(cx + 2, cy + 2, cr * 0.62, 0, Math.PI * 2); tCtx.fill();
        });

        // 2.5D Deep Sloped Anti-Tank Ditches (Hào chống tăng 2.5D có bờ đất taluy, vách dốc sáng-tối & đáy hào ẩm!)
        (m.tb1AntiTankDitches || []).forEach(dtch => {
            // Raised earthen spoil berm framing North & South lips
            tCtx.fillStyle = '#634d34'; tCtx.fillRect(dtch.x - 10, dtch.y - 10, dtch.w + 20, dtch.h + 20);
            tCtx.strokeStyle = '#3d2e1e'; tCtx.lineWidth = 2; tCtx.strokeRect(dtch.x - 10, dtch.y - 10, dtch.w + 20, dtch.h + 20);
            // Deep shadowed North slope (recessed cliff wall)
            tCtx.fillStyle = '#140f0a'; tCtx.fillRect(dtch.x, dtch.y, dtch.w, 16);
            // Muddy dark-earth ditch floor + subtle rainwater sheen
            tCtx.fillStyle = '#291f16'; tCtx.fillRect(dtch.x, dtch.y + 16, dtch.w, dtch.h - 30);
            tCtx.fillStyle = 'rgba(56, 189, 248, 0.08)';
            tCtx.beginPath(); tCtx.ellipse(dtch.x + dtch.w * 0.25, dtch.y + dtch.h / 2, 58, 9, 0, 0, Math.PI * 2); tCtx.fill();
            tCtx.beginPath(); tCtx.ellipse(dtch.x + dtch.w * 0.76, dtch.y + dtch.h / 2, 48, 8, 0, 0, Math.PI * 2); tCtx.fill();
            // Sunlit sloped clay South wall
            tCtx.fillStyle = '#523d28'; tCtx.fillRect(dtch.x, dtch.y + dtch.h - 14, dtch.w, 14);
            // Timber log shoring ribs along trench walls
            tCtx.strokeStyle = 'rgba(120, 82, 44, 0.45)'; tCtx.lineWidth = 1.5;
            for (let rx = dtch.x + 18; rx < dtch.x + dtch.w - 10; rx += 28) {
                tCtx.beginPath(); tCtx.moveTo(rx, dtch.y); tCtx.lineTo(rx, dtch.y + 15);
                tCtx.moveTo(rx, dtch.y + dtch.h - 14); tCtx.lineTo(rx, dtch.y + dtch.h); tCtx.stroke();
            }
            tCtx.strokeStyle = '#78502e'; tCtx.lineWidth = 2.5; tCtx.strokeRect(dtch.x, dtch.y, dtch.w, dtch.h);
            tCtx.fillStyle = 'rgba(253, 224, 71, 0.65)'; tCtx.font = 'bold 11px "JetBrains Mono", monospace';
            tCtx.textAlign = 'center'; tCtx.fillText('⛓️ HÀO CHỐNG TĂNG 2.5D — XE XÍCH VƯỢT THẲNG', dtch.x + dtch.w / 2, dtch.y + dtch.h / 2 + 4);
        });
        // BÃI HUẤN LUYỆN LÁI TĂNG THIẾT GIÁP KHU D (Đường xích lún bùn, Hố bùn lầy, Cầu vệt bánh xích, Sân quay đầu & Cọc tiêu đỏ–trắng!)
        tCtx.save();
        // 1) Compacted mud & clay armored driving track loop (x:2075..2385, y:1790..2325)
        tCtx.strokeStyle = 'rgba(78, 58, 38, 0.72)'; tCtx.lineWidth = 68; tCtx.lineJoin = 'round'; tCtx.lineCap = 'round';
        tCtx.strokeRect(2075, 1790, 310, 535);
        // Twin deeply carved tank-track ruts along both vertical lanes & turnaround stretches
        [-16, 16].forEach(off => {
            tCtx.strokeStyle = 'rgba(42, 31, 20, 0.68)'; tCtx.lineWidth = 13;
            tCtx.strokeRect(2075 + off, 1790 + off * 0.5, 310 - off * 2, 535 - off);
            tCtx.strokeStyle = 'rgba(120, 94, 66, 0.35)'; tCtx.lineWidth = 2; tCtx.setLineDash([5, 7]);
            tCtx.strokeRect(2075 + off, 1790 + off * 0.5, 310 - off * 2, 535 - off);
            tCtx.setLineDash([]);
        });
        // 2) North & South Concrete Tank Turnaround Pads with matte white-lime limit lines
        [[2030, 1756, 400, 68], [2030, 2292, 400, 68]].forEach(([px, py, pw, ph]) => {
            tCtx.fillStyle = 'rgba(58, 65, 72, 0.78)'; tCtx.fillRect(px, py, pw, ph);
            tCtx.strokeStyle = 'rgba(226, 232, 240, 0.42)'; tCtx.lineWidth = 1.8; tCtx.setLineDash([12, 8]);
            tCtx.strokeRect(px + 6, py + 6, pw - 12, ph - 12); tCtx.setLineDash([]);
        });
        // 3) Muddy Water-Filled Tank Dip Pit (Hố bùn lầy vượt chướng ngại) on West lane (2075, 2138)
        tCtx.fillStyle = '#3b2b1d'; tCtx.beginPath(); tCtx.ellipse(2075, 2138, 42, 26, 0, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = 'rgba(30, 58, 74, 0.62)'; tCtx.beginPath(); tCtx.ellipse(2075, 2138, 30, 17, 0.1, 0, Math.PI * 2); tCtx.fill();
        tCtx.strokeStyle = 'rgba(161, 128, 92, 0.55)'; tCtx.lineWidth = 2; tCtx.stroke();
        // 4) Steel Twin-Tread Tracked Military Bridge (Cầu Vệt Bánh Xích) across East middle trench (2385, 2050)
        tCtx.fillStyle = '#475569'; tCtx.strokeStyle = '#0f172a'; tCtx.lineWidth = 1.6;
        tCtx.fillRect(2361, 2012, 16, 76); tCtx.strokeRect(2361, 2012, 16, 76);
        tCtx.fillRect(2393, 2012, 16, 76); tCtx.strokeRect(2393, 2012, 16, 76);
        tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 1.4;
        for (let ry = 2020; ry <= 2080; ry += 12) {
            tCtx.beginPath(); tCtx.moveTo(2363, ry); tCtx.lineTo(2375, ry); tCtx.moveTo(2395, ry); tCtx.lineTo(2407, ry); tCtx.stroke();
        }
        // 5) Red-White Striped Tank-Driving Guide Poles (Cọc tiêu dẫn lái xe tăng) flanking the 3 trenches
        [1830, 1920, 2005, 2095, 2180, 2270].forEach(gy => {
            [2032, 2118, 2342, 2428].forEach(gx => {
                tCtx.fillStyle = '#ef4444'; tCtx.beginPath(); tCtx.arc(gx, gy, 3.6, 0, Math.PI * 2); tCtx.fill();
                tCtx.fillStyle = '#f8fafc'; tCtx.beginPath(); tCtx.arc(gx, gy, 1.7, 0, Math.PI * 2); tCtx.fill();
            });
        });
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.84)'; tCtx.fillRect(2045, 2362, 370, 18);
        tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 10px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🚜 BÃI HUẤN LUYỆN LÁI TĂNG THIẾT GIÁP (T-90S • T-54B • BMP-1)', 2230, 2375);
        tCtx.restore();
        tCtx.restore();
        drawCrenellatedTrenches(tCtx, m.trenches);

        // 6) KHU F1 (BÃI TÁC XẠ PHÁO PHẢN LỰC MLRS) & KHU F2 (BÃI NÉM BOM RẢI THẢM B-52 / TU-160) — 2.5D Chiến trường thực tế!
        tCtx.save();
        const drawCrater25D = (cx, cy, r) => {
            tCtx.fillStyle = 'rgba(20, 14, 10, 0.42)'; tCtx.beginPath(); tCtx.arc(cx, cy, r * 1.35, 0, Math.PI * 2); tCtx.fill(); // Scorch halo
            tCtx.fillStyle = '#5c4936'; tCtx.beginPath(); tCtx.arc(cx, cy, r, 0, Math.PI * 2); tCtx.fill(); // Raised earthen lip
            tCtx.fillStyle = '#241b13'; tCtx.beginPath(); tCtx.arc(cx + 2, cy + 2, r * 0.72, 0, Math.PI * 2); tCtx.fill(); // Deep pit
            tCtx.fillStyle = '#140f0a'; tCtx.beginPath(); tCtx.arc(cx + 3, cy + 3, r * 0.42, 0, Math.PI * 2); tCtx.fill(); // Charred core
        };

        // --- KHU F1: MLRS IMPACT ZONE (center 4420, 1840) ---
        tCtx.fillStyle = 'rgba(92, 74, 52, 0.46)'; tCtx.fillRect(3740, 1280, 1340, 1140);
        // Scorched impact dust core & 2.5D artillery craters
        const f1g = tCtx.createRadialGradient(4420, 1840, 40, 4420, 1840, 390);
        f1g.addColorStop(0, 'rgba(38, 28, 18, 0.45)'); f1g.addColorStop(1, 'rgba(38, 28, 18, 0)');
        tCtx.fillStyle = f1g; tCtx.beginPath(); tCtx.arc(4420, 1840, 390, 0, Math.PI * 2); tCtx.fill();
        [[4240,1710,22],[4590,1740,26],[4340,1980,24],[4540,1960,19],[4120,1890,18],[4690,1860,21],[4410,1620,20],[4460,2080,23],[4280,1820,15],[4510,1810,16]].forEach(([x,y,r]) => drawCrater25D(x,y,r));
        // White lime artillery calibration crosshairs & rings (105m HIMARS / 260m TOS-1A / 340m BM-21)
        tCtx.strokeStyle = 'rgba(241, 245, 249, 0.22)'; tCtx.lineWidth = 1.6; tCtx.setLineDash([10, 10]);
        tCtx.beginPath(); tCtx.moveTo(4040, 1840); tCtx.lineTo(4800, 1840); tCtx.moveTo(4420, 1460); tCtx.lineTo(4420, 2220); tCtx.stroke();
        [105, 260, 340].forEach((rr, idx) => {
            tCtx.strokeStyle = idx === 0 ? 'rgba(56,189,248,0.65)' : (idx === 1 ? 'rgba(249,115,22,0.58)' : 'rgba(239,68,68,0.52)');
            tCtx.lineWidth = 2.8; tCtx.setLineDash([12, 8]);
            tCtx.beginPath(); tCtx.arc(4420, 1840, rr, 0, Math.PI * 2); tCtx.stroke();
            tCtx.fillStyle = 'rgba(254, 240, 138, 0.72)'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(['R=105m (HIMARS)', 'R=260m (TOS-1A)', 'R=340m (BM-21)'][idx], 4420, 1840 - rr - 5);
        });
        tCtx.setLineDash([]);

        // --- KHU F2: CARPET BOMBING & AIR-TO-GROUND CORRIDOR (1200m strip at y=640) ---
        tCtx.fillStyle = 'rgba(84, 68, 48, 0.48)'; tCtx.fillRect(4100, 220, 1980, 880);
        // Simulated painted enemy concrete runway / bombing corridor strip (x:4220..5460, y:560..720)
        tCtx.fillStyle = 'rgba(42, 46, 52, 0.55)'; tCtx.fillRect(4220, 560, 1240, 160);
        tCtx.strokeStyle = 'rgba(241, 245, 249, 0.45)'; tCtx.lineWidth = 2.5; tCtx.setLineDash([24, 18]);
        tCtx.beginPath(); tCtx.moveTo(4240, 640); tCtx.lineTo(5440, 640); tCtx.stroke(); tCtx.setLineDash([]);
        // Outer red danger corridor box
        tCtx.strokeStyle = 'rgba(248, 113, 113, 0.65)'; tCtx.lineWidth = 3.5; tCtx.setLineDash([20, 14]);
        tCtx.strokeRect(4220, 460, 1240, 360); tCtx.setLineDash([]);
        // Bombing craters across the carpet-bombing corridor
        [[4350,550,24],[4640,715,28],[4980,535,26],[5340,705,24],[4720,580,18],[5090,700,20],[4520,740,22],[5280,545,19]].forEach(([x,y,r]) => drawCrater25D(x,y,r));
        // 3 High-Visibility White-Red Bombing Bullseyes with painted lead-in arrows
        [4480, 4840, 5200].forEach((bx, bi) => {
            [90, 55, 22].forEach((br, ri) => {
                tCtx.strokeStyle = ri % 2 === 0 ? 'rgba(248,250,252,0.75)' : 'rgba(239,68,68,0.82)';
                tCtx.lineWidth = 4; tCtx.beginPath(); tCtx.arc(bx, 640, br, 0, Math.PI * 2); tCtx.stroke();
            });
            tCtx.fillStyle = 'rgba(15, 23, 42, 0.78)'; tCtx.fillRect(bx - 30, 738, 60, 15);
            tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(`BIA #${bi + 1}`, bx, 749);
        });
        // Upgrade the 2 Dummy Hardened Shelters on East side of Khu F2 (x:5560..5820, y:340..470 & y:770..900) with 2.5D concrete vault roofs & blast marks!
        [355, 785].forEach((hy, hi) => {
            tCtx.fillStyle = 'rgba(0,0,0,0.42)'; tCtx.fillRect(5568, hy + 8, 250, 118);
            const sg = tCtx.createLinearGradient(0, hy, 0, hy + 118);
            sg.addColorStop(0, '#64748b'); sg.addColorStop(0.35, '#94a3b8'); sg.addColorStop(0.75, '#475569'); sg.addColorStop(1, '#1e293b');
            tCtx.fillStyle = sg; tCtx.fillRect(5560, hy, 250, 118);
            tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 2; tCtx.strokeRect(5560, hy, 250, 118);
            // Blast-target red crosshair painted on shelter roof
            tCtx.strokeStyle = 'rgba(239, 68, 68, 0.75)'; tCtx.lineWidth = 2.5;
            tCtx.beginPath(); tCtx.arc(5685, hy + 59, 26, 0, Math.PI * 2); tCtx.stroke();
            tCtx.fillStyle = 'rgba(15, 23, 42, 0.8)'; tCtx.fillRect(5600, hy + 50, 170, 18);
            tCtx.fillStyle = '#fde68a'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(hi === 0 ? '🎯 HẦM MÔ HÌNH #1 (BOM KAB)' : '🎯 HẦM MÔ HÌNH #2 (BOM KAB)', 5685, hy + 62);
        });
        tCtx.restore();

        // 7) BÃI ĐÁP TRỰC THĂNG TB1 (SW Helipad Complex: Pad H3 Ka-28 ASW + Pad H1 LZ + Pad H2 Mi-171 Parked)
        tCtx.save();
        // Expanded concrete helipad apron (x:150..810, y:3455..3780)
        tCtx.fillStyle = '#334155'; tCtx.fillRect(150, 3455, 660, 325);
        tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 3; tCtx.strokeRect(150, 3455, 660, 325);
        // Warning chevron strip along north edge of helipad
        tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 5; tCtx.setLineDash([16, 12]);
        tCtx.beginPath(); tCtx.moveTo(158, 3464); tCtx.lineTo(804, 3464); tCtx.stroke(); tCtx.setLineDash([]);
        // Draw 3 Helipads: H3 (244, 3622 - Ka-28 Săn ngầm), H1 (435, 3620 - active LZ), H2 (660, 3620 - Mi-171)
        [
            { cx: 244, cy: 3622, r: 72, tag: 'H3 • KA-28 SĂN NGẦM', tagY: 3716 },
            { cx: 420, cy: 3620, r: 80, tag: '', tagY: 3726 },
            { cx: 660, cy: 3620, r: 88, tag: 'H2 • MI-171 (ĐA NĂNG)', tagY: 3726 }
        ].forEach((pad) => {
            tCtx.fillStyle = '#1e293b'; tCtx.beginPath(); tCtx.arc(pad.cx, pad.cy, pad.r, 0, Math.PI * 2); tCtx.fill();
            tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 4.5; tCtx.beginPath(); tCtx.arc(pad.cx, pad.cy, pad.r - 4, 0, Math.PI * 2); tCtx.stroke();
            tCtx.strokeStyle = 'rgba(255,255,255,0.65)'; tCtx.lineWidth = 1.8; tCtx.setLineDash([10, 8]);
            tCtx.beginPath(); tCtx.arc(pad.cx, pad.cy, pad.r - 18, 0, Math.PI * 2); tCtx.stroke(); tCtx.setLineDash([]);
            // Giant H letter
            tCtx.fillStyle = 'rgba(250, 204, 21, 0.82)'; tCtx.font = `900 ${Math.round(pad.r * 0.78)}px "JetBrains Mono", monospace`;
            tCtx.textAlign = 'center'; tCtx.textBaseline = 'middle'; tCtx.fillText('H', pad.cx, pad.cy + 2);
            // 4 Corner amber perimeter beacons
            const bo = pad.r * 0.82;
            [[-bo,-bo],[bo,-bo],[-bo,bo],[bo,bo]].forEach(([bx, by]) => {
                tCtx.fillStyle = '#f59e0b'; tCtx.beginPath(); tCtx.arc(pad.cx + bx, pad.cy + by, 4.5, 0, Math.PI * 2); tCtx.fill();
            });
            if (pad.tag) {
                tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 11px "JetBrains Mono", monospace';
                tCtx.fillText(pad.tag, pad.cx, pad.tagY);
            }
        });
        // Windsock mast beside helipad (top-left)
        tCtx.fillStyle = '#e2e8f0'; tCtx.beginPath(); tCtx.arc(178, 3494, 5.5, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#f97316'; tCtx.beginPath(); tCtx.moveTo(182, 3490); tCtx.lineTo(212, 3485); tCtx.lineTo(212, 3498); tCtx.lineTo(182, 3498); tCtx.closePath(); tCtx.fill();
        // Parked Kamov Ka-28 Naval Anti-Submarine Helicopter (Coaxial dual rotors + H-tail, NO tail rotor!) on Pad H3 (244, 3622)
        tCtx.save(); tCtx.translate(244, 3622); tCtx.rotate(-0.32);
        // Drop shadow
        tCtx.fillStyle = 'rgba(0, 0, 0, 0.35)'; tCtx.beginPath(); tCtx.ellipse(4, 6, 28, 13, 0, 0, Math.PI * 2); tCtx.fill();
        // Compact naval tail boom + twin vertical H-tail stabilizers (characteristic of Kamov Ka-28!)
        tCtx.fillStyle = '#475569'; tCtx.strokeStyle = '#0f172a'; tCtx.lineWidth = 1.4;
        tCtx.fillRect(-44, -4, 24, 8); tCtx.strokeRect(-44, -4, 24, 8);
        tCtx.fillStyle = '#334155';
        tCtx.fillRect(-48, -16, 6, 32); tCtx.strokeRect(-48, -16, 6, 32); // Horizontal stabilizer
        tCtx.fillStyle = '#64748b';
        tCtx.fillRect(-52, -18, 12, 4.5); tCtx.fillRect(-52, 13.5, 12, 4.5); // Twin endplate vertical fins
        // Compact stubby naval blue-grey fuselage + under-nose search radome
        tCtx.fillStyle = '#475569'; tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 1.5;
        tCtx.beginPath(); tCtx.ellipse(2, 0, 26, 12.5, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        // Nose cockpit canopy
        tCtx.fillStyle = '#38bdf8';
        tCtx.beginPath(); tCtx.ellipse(19, 0, 8, 7.5, 0, -Math.PI / 2, Math.PI / 2); tCtx.fill();
        // Side ASW torpedo/sonobuoy pods
        tCtx.fillStyle = '#1e293b'; tCtx.fillRect(-6, -15, 14, 3.5); tCtx.fillRect(-6, 11.5, 14, 3.5);
        // VPA Naval Red-Star roundel
        tCtx.fillStyle = '#dc2626'; tCtx.beginPath(); tCtx.arc(-11, 0, 4.2, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#facc15'; tCtx.beginPath(); tCtx.arc(-11, 0, 2, 0, Math.PI * 2); tCtx.fill();
        // Characteristic Kamov Coaxial Counter-Rotating Dual 3-Blade Rotors (6 blades staggered 60 deg!)
        tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 3.2; tCtx.lineCap = 'round';
        for (let b = 0; b < 6; b++) {
            const ra = (b * Math.PI) / 3 + 0.18;
            tCtx.strokeStyle = (b % 2 === 0) ? '#e2e8f0' : '#94a3b8';
            tCtx.beginPath(); tCtx.moveTo(2, 0); tCtx.lineTo(2 + Math.cos(ra) * 52, Math.sin(ra) * 52); tCtx.stroke();
        }
        tCtx.fillStyle = '#0f172a'; tCtx.beginPath(); tCtx.arc(2, 0, 5.5, 0, Math.PI * 2); tCtx.fill();
        tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 1.2; tCtx.stroke();
        tCtx.restore();
        // Parked Mi-171 Military Transport Helicopter on Pad H2 (660, 3620)
        tCtx.save(); tCtx.translate(660, 3620); tCtx.rotate(-0.35);
        // Shadow
        tCtx.fillStyle = 'rgba(0,0,0,0.42)'; tCtx.beginPath(); tCtx.ellipse(6, 10, 46, 18, 0, 0, Math.PI * 2); tCtx.fill();
        // Tail boom & stabilizer
        tCtx.fillStyle = '#3f523a'; tCtx.fillRect(-62, -4, 42, 8);
        tCtx.fillStyle = '#4d6b45'; tCtx.fillRect(-64, -14, 7, 28);
        // Main fuselage
        tCtx.fillStyle = '#3f5a38'; tCtx.strokeStyle = '#a3e635'; tCtx.lineWidth = 1.6;
        tCtx.beginPath(); tCtx.ellipse(4, 0, 36, 15, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        // Cockpit glass
        tCtx.fillStyle = '#38bdf8'; tCtx.beginPath(); tCtx.ellipse(26, 0, 11, 9, 0, -Math.PI * 0.5, Math.PI * 0.5); tCtx.fill();
        // Vietnamese Red Star emblem
        tCtx.fillStyle = '#ef4444'; tCtx.beginPath(); tCtx.arc(-8, 0, 5.5, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#facc15'; tCtx.beginPath(); tCtx.arc(-8, 0, 2.3, 0, Math.PI * 2); tCtx.fill();
        // 5-blade main rotor
        tCtx.strokeStyle = 'rgba(203, 213, 225, 0.85)'; tCtx.lineWidth = 3.2;
        for (let b = 0; b < 5; b++) {
            const ra = (b * Math.PI * 2) / 5 + 0.25;
            tCtx.beginPath(); tCtx.moveTo(4, 0); tCtx.lineTo(4 + Math.cos(ra) * 58, Math.sin(ra) * 58); tCtx.stroke();
        }
        tCtx.fillStyle = '#0f172a'; tCtx.beginPath(); tCtx.arc(4, 0, 6, 0, Math.PI * 2); tCtx.fill();
        tCtx.restore();
        tCtx.restore();

        // 8) ĐỒI CHỈ HUY 180m — ĐÀI QUAN SÁT TÁC CHIẾN & KHU TƯỞNG NIỆM QUÂN SỰ TB1 (2.5D Thực tế thao trường — không thảm đỏ!)
        tCtx.save();
        const hillCx = 3600, hillCy = 2445;
        // Deep directional SE hill shadow
        tCtx.fillStyle = 'rgba(6, 12, 8, 0.50)';
        tCtx.beginPath(); tCtx.ellipse(hillCx + 22, hillCy + 22, 302, 184, -0.04, 0, Math.PI * 2); tCtx.fill();
        // 4 Layered 2.5D Sunlit/Shaded Topographic Hill Terraces
        [
            { rx: 298, ry: 178, cLit: '#365230', cShd: '#1d2f1a', stroke: '#4d7042' },
            { rx: 260, ry: 154, cLit: '#44633b', cShd: '#263c22', stroke: '#628a53' },
            { rx: 224, ry: 130, cLit: '#527446', cShd: '#30492b', stroke: '#7ba368' },
            { rx: 194, ry: 108, cLit: '#618252', cShd: '#3b5634', stroke: '#9ab887' }
        ].forEach((ht) => {
            const hg = tCtx.createLinearGradient(hillCx - ht.rx * 0.7, hillCy - ht.ry * 0.7, hillCx + ht.rx * 0.7, hillCy + ht.ry * 0.7);
            hg.addColorStop(0, ht.cLit); hg.addColorStop(1, ht.cShd);
            tCtx.fillStyle = hg; tCtx.strokeStyle = ht.stroke; tCtx.lineWidth = 2.2;
            tCtx.beginPath(); tCtx.ellipse(hillCx, hillCy, ht.rx, ht.ry, -0.03, 0, Math.PI * 2);
            tCtx.fill(); tCtx.stroke();
        });

        // 2.5D Weathered Military Concrete Stairway (Bê tông xám rêu, tay vịn sắt sơn ô-liu, bao cát chân thang — không thảm đỏ!)
        tCtx.fillStyle = 'rgba(10, 14, 10, 0.48)'; tCtx.fillRect(3566, 2530, 84, 98);
        tCtx.fillStyle = '#383e3a'; tCtx.fillRect(3558, 2524, 84, 96);
        tCtx.strokeStyle = '#1f2421'; tCtx.lineWidth = 2; tCtx.strokeRect(3558, 2524, 84, 96);
        for (let si = 0; si < 9; si++) {
            const sy = 2528 + si * 10;
            tCtx.fillStyle = si === 4 ? '#4d544f' : (si % 2 === 0 ? '#5b635d' : '#4a514c');
            tCtx.fillRect(3568, sy, 64, 9);
            tCtx.fillStyle = 'rgba(15, 20, 15, 0.50)'; tCtx.fillRect(3568, sy + 7, 64, 2);
        }
        // Steel military pipe handrails along both edges of steps
        tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 2;
        tCtx.beginPath(); tCtx.moveTo(3567, 2525); tCtx.lineTo(3567, 2619); tCtx.moveTo(3633, 2525); tCtx.lineTo(3633, 2619); tCtx.stroke();
        // Stacked sandbags flanking the foot of the tactical stairway
        [3548, 3652].forEach(bx => {
            tCtx.fillStyle = '#7c684c'; tCtx.strokeStyle = '#2e2418'; tCtx.lineWidth = 1.2;
            tCtx.beginPath(); tCtx.ellipse(bx, 2610, 10, 5.5, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.beginPath(); tCtx.ellipse(bx, 2620, 10, 5.5, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        });

        // Reinforced Concrete Summit Deck (x:3410..3794, y:2368..2528) with weathered expansion joints
        tCtx.fillStyle = 'rgba(8, 12, 16, 0.50)'; tCtx.fillRect(3418, 2376, 384, 160);
        tCtx.fillStyle = '#383f44'; tCtx.fillRect(3410, 2368, 384, 160);
        tCtx.strokeStyle = 'rgba(203, 213, 225, 0.08)'; tCtx.lineWidth = 1;
        for (let gx = 3428; gx < 3794; gx += 18) { tCtx.beginPath(); tCtx.moveTo(gx, 2368); tCtx.lineTo(gx, 2528); tCtx.stroke(); }
        for (let gy = 2386; gy < 2528; gy += 18) { tCtx.beginPath(); tCtx.moveTo(3410, gy); tCtx.lineTo(3794, gy); tCtx.stroke(); }
        tCtx.strokeStyle = '#64748b'; tCtx.lineWidth = 3; tCtx.strokeRect(3410, 2368, 384, 160);

        // 🕯️ 2.5D AUSTERE MILITARY GRANITE MEMORIAL (West Wing: x:3420..3524, y:2376..2520 — đá xám nghiêm trang, không thảm đỏ!)
        tCtx.fillStyle = 'rgba(0,0,0,0.40)'; tCtx.fillRect(3426, 2382, 102, 140);
        tCtx.fillStyle = '#474c52'; tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 1.8;
        tCtx.fillRect(3422, 2378, 100, 138); tCtx.strokeRect(3422, 2378, 100, 138);
        // Stepped dark basalt inner stone slab
        tCtx.fillStyle = '#33383d'; tCtx.fillRect(3430, 2386, 84, 122);
        tCtx.strokeStyle = '#64748b'; tCtx.lineWidth = 1.2; tCtx.strokeRect(3430, 2386, 84, 122);
        // Paved stone walkway up to the Memorial Stele
        tCtx.fillStyle = '#525860'; tCtx.fillRect(3458, 2462, 28, 46);
        // 2.5D Black Granite Military Memorial Stele (Bia Đá Hoa Cương Đen Khắc Sao Vàng)
        tCtx.fillStyle = 'rgba(0,0,0,0.52)'; tCtx.fillRect(3455, 2425, 38, 42);
        tCtx.fillStyle = '#18181b'; tCtx.strokeStyle = '#d4af37'; tCtx.lineWidth = 1.8;
        tCtx.fillRect(3452, 2421, 38, 40); tCtx.strokeRect(3452, 2421, 38, 40);
        tCtx.fillStyle = '#eab308'; tCtx.font = 'bold 19px Inter'; tCtx.textAlign = 'center'; tCtx.textBaseline = 'middle';
        tCtx.fillText('★', 3471, 2441);
        // Bronze Military Incense Urn (Lư hương đồng)
        tCtx.fillStyle = 'rgba(251, 191, 36, 0.25)'; tCtx.beginPath(); tCtx.arc(3471, 2478, 11, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#78350f'; tCtx.strokeStyle = '#d4af37'; tCtx.lineWidth = 1.4;
        tCtx.beginPath(); tCtx.arc(3471, 2478, 7.5, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = '#f97316'; tCtx.beginPath(); tCtx.arc(3471, 2478, 3, 0, Math.PI * 2); tCtx.fill();
        // 2 Solemn Military Wreath Stands (Vòng hoa viếng trang nghiêm)
        [2403, 2498].forEach(wy => {
            tCtx.fillStyle = '#3f5236'; tCtx.beginPath(); tCtx.arc(3471, wy, 8.5, 0, Math.PI * 2); tCtx.fill();
            tCtx.strokeStyle = '#eab308'; tCtx.lineWidth = 2; tCtx.stroke();
            tCtx.fillStyle = '#dc2626'; tCtx.beginPath(); tCtx.arc(3471, wy, 2.8, 0, Math.PI * 2); tCtx.fill();
        });
        // 4 Stone perimeter bollards at corners of Memorial
        [[3430, 2386], [3514, 2386], [3430, 2508], [3514, 2508]].forEach(([lx, ly]) => {
            tCtx.fillStyle = '#64748b'; tCtx.beginPath(); tCtx.arc(lx, ly, 4.5, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#fde68a'; tCtx.beginPath(); tCtx.arc(lx, ly, 2, 0, Math.PI * 2); tCtx.fill();
        });

        // Concrete walkway connecting Memorial <-> Command Observation Post
        tCtx.fillStyle = '#4b5258'; tCtx.fillRect(3522, 2436, 34, 28);
        tCtx.strokeStyle = '#64748b'; tCtx.lineWidth = 1.2; tCtx.strokeRect(3522, 2436, 34, 28);

        // ★ 2.5D FIELD MILITARY COMMAND & OBSERVATION POST (East Wing: x:3554..3784, y:2378..2518 — Bê tông cốt thép & Mái xanh ô-liu quân sự!)
        // Deep ground shadow & reinforced concrete parapet front wall
        tCtx.fillStyle = 'rgba(5, 10, 8, 0.52)'; tCtx.fillRect(3562, 2388, 226, 94);
        tCtx.fillStyle = '#6b7268'; tCtx.fillRect(3556, 2462, 222, 12); // Weathered concrete front fascia
        tCtx.fillStyle = '#3f453d';
        for (let cx = 3566; cx <= 3768; cx += 40) { tCtx.fillRect(cx, 2462, 7, 12); } // Concrete structural pillars
        // 2.5D 4-Facet Shaded Military Olive-Green Corrugated Steel Roof (Sunlit NW vs Shaded SE!)
        const rx1 = 3554, ry1 = 2380, rw = 226, rh = 84;
        const ridgeX1 = rx1 + 34, ridgeX2 = rx1 + rw - 34, ridgeY = ry1 + rh / 2;
        tCtx.fillStyle = '#4a5d41'; // North facet (sunlit military olive)
        tCtx.beginPath(); tCtx.moveTo(rx1, ry1); tCtx.lineTo(rx1 + rw, ry1); tCtx.lineTo(ridgeX2, ridgeY); tCtx.lineTo(ridgeX1, ridgeY); tCtx.closePath(); tCtx.fill();
        tCtx.fillStyle = '#293624'; // South facet (shaded military olive)
        tCtx.beginPath(); tCtx.moveTo(rx1, ry1 + rh); tCtx.lineTo(rx1 + rw, ry1 + rh); tCtx.lineTo(ridgeX2, ridgeY); tCtx.lineTo(ridgeX1, ridgeY); tCtx.closePath(); tCtx.fill();
        tCtx.fillStyle = '#3b4c34'; // West hipped facet
        tCtx.beginPath(); tCtx.moveTo(rx1, ry1); tCtx.lineTo(ridgeX1, ridgeY); tCtx.lineTo(rx1, ry1 + rh); tCtx.closePath(); tCtx.fill();
        tCtx.fillStyle = '#202b1c'; // East hipped facet
        tCtx.beginPath(); tCtx.moveTo(rx1 + rw, ry1); tCtx.lineTo(ridgeX2, ridgeY); tCtx.lineTo(rx1 + rw, ry1 + rh); tCtx.closePath(); tCtx.fill();
        // Corrugated metal roof ribs + steel ridge beam + dark steel eave trim
        tCtx.strokeStyle = 'rgba(0, 0, 0, 0.22)'; tCtx.lineWidth = 1;
        for (let ribX = rx1 + 14; ribX < rx1 + rw - 8; ribX += 11) {
            tCtx.beginPath(); tCtx.moveTo(ribX, ry1 + 2); tCtx.lineTo(ribX, ry1 + rh - 2); tCtx.stroke();
        }
        tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 2; tCtx.strokeRect(rx1, ry1, rw, rh);
        tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 2.4;
        tCtx.beginPath(); tCtx.moveTo(ridgeX1, ridgeY); tCtx.lineTo(ridgeX2, ridgeY); tCtx.stroke();

        // Rugged Concrete Observation Deck (South-facing Tactical Deck: x:3562..3774, y:2472..2520 — no red carpet!)
        tCtx.fillStyle = '#3d4447'; tCtx.fillRect(3562, 2472, 212, 46);
        tCtx.strokeStyle = '#64748b'; tCtx.lineWidth = 1.6; tCtx.strokeRect(3562, 2472, 212, 46);
        // Tactical Operations Table / Map Board (Center of deck)
        tCtx.fillStyle = '#2a3d2a'; tCtx.fillRect(3634, 2478, 68, 34);
        tCtx.strokeStyle = '#84cc16'; tCtx.lineWidth = 1.4; tCtx.strokeRect(3634, 2478, 68, 34);
        tCtx.strokeStyle = '#38bdf8'; tCtx.lineWidth = 2; tCtx.beginPath(); tCtx.moveTo(3668, 2479); tCtx.lineTo(3666, 2511); tCtx.stroke(); // Mini river
        tCtx.fillStyle = '#ef4444'; tCtx.beginPath(); tCtx.arc(3682, 2490, 2.2, 0, Math.PI * 2); tCtx.arc(3650, 2498, 2.2, 0, Math.PI * 2); tCtx.fill();
        // Field Radio Console & Artillery Rangefinder Tripods
        tCtx.fillStyle = '#1e293b'; tCtx.fillRect(3576, 2480, 42, 26);
        tCtx.strokeStyle = '#64748b'; tCtx.lineWidth = 1.2; tCtx.strokeRect(3576, 2480, 42, 26);
        [3648, 3688].forEach(bx => {
            tCtx.fillStyle = '#94a3b8'; tCtx.beginPath(); tCtx.arc(bx, 2476, 3.5, 0, Math.PI * 2); tCtx.fill();
            tCtx.strokeStyle = '#0f172a'; tCtx.lineWidth = 1; tCtx.stroke();
        });
        // Military Flagpole & Radio Whip Antenna
        tCtx.fillStyle = '#cbd5e1'; tCtx.beginPath(); tCtx.arc(3722, 2494, 3.8, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#dc2626'; tCtx.fillRect(3725, 2484, 32, 19);
        tCtx.fillStyle = '#facc15'; tCtx.font = 'bold 11px Inter'; tCtx.textAlign = 'center'; tCtx.textBaseline = 'middle';
        tCtx.fillText('★', 3741, 2493);
        // Defensive sandbags along the East & South-East rim of the Observation Post
        for (let sy = 2474; sy <= 2514; sy += 18) {
            tCtx.fillStyle = '#7c684c'; tCtx.strokeStyle = '#2e2418'; tCtx.lineWidth = 1;
            tCtx.beginPath(); tCtx.ellipse(3784, sy, 5.2, 9.5, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        }

        // North-East Military Concrete Exit Stairway descending toward Khu F1 trail
        tCtx.save();
        tCtx.translate(3794, 2402);
        tCtx.rotate(-0.42);
        tCtx.fillStyle = 'rgba(10, 14, 10, 0.48)'; tCtx.fillRect(2, -16, 78, 38);
        tCtx.fillStyle = '#383e3a'; tCtx.fillRect(0, -18, 76, 36);
        tCtx.strokeStyle = '#64748b'; tCtx.lineWidth = 1.6; tCtx.strokeRect(0, -18, 76, 36);
        for (let ni = 0; ni < 7; ni++) {
            const sx = 4 + ni * 10;
            tCtx.fillStyle = ni % 2 === 0 ? '#5b635d' : '#4a514c';
            tCtx.fillRect(sx, -13, 9, 26);
            tCtx.fillStyle = 'rgba(15, 20, 15, 0.45)'; tCtx.fillRect(sx + 7, -13, 2, 26);
        }
        tCtx.restore();

        // Clean Military Dark-Olive Command Post Signboard below the balcony
        tCtx.fillStyle = 'rgba(20, 30, 22, 0.92)'; tCtx.fillRect(3654, 2530, 198, 19);
        tCtx.strokeStyle = '#84cc16'; tCtx.lineWidth = 1.2; tCtx.strokeRect(3654, 2530, 198, 19);
        tCtx.fillStyle = '#fef08a'; tCtx.font = '900 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('★ ĐÀI CHỈ HUY & QUAN SÁT TB1 ★', 3753, 2543);
        tCtx.restore();

        // 9) KHU TẬP HẬU CẦN & BẾP HOÀNG CẦM TB1 — Thiết kế 2.5D sống động chuẩn hậu cần quân đội (x: 1380..1860, y: 2660..3120)
        tCtx.save();
        // Compacted red-earth & stone-trimmed field logistics compound
        tCtx.fillStyle = 'rgba(92, 74, 50, 0.62)'; tCtx.fillRect(1380, 2660, 480, 460);
        tCtx.strokeStyle = 'rgba(214, 211, 209, 0.35)'; tCtx.lineWidth = 2; tCtx.strokeRect(1380, 2660, 480, 460);
        // Paved stone walkway dividing Supply/Medical Tents (North) from Bếp Hoàng Cầm & Field Mess (South)
        tCtx.fillStyle = '#5c5448'; tCtx.fillRect(1396, 2806, 448, 28);
        tCtx.fillStyle = '#5c5448'; tCtx.fillRect(1596, 2678, 24, 385);
        tCtx.strokeStyle = 'rgba(255,255,255,0.08)'; tCtx.lineWidth = 1;
        for (let wx = 1412; wx < 1840; wx += 24) { tCtx.beginPath(); tCtx.moveTo(wx, 2806); tCtx.lineTo(wx, 2834); tCtx.stroke(); }

        // 2.5D Pitched Canvas Military Tents (Lều Quân Nhu & Trạm Quân Y Dã Chiến)
        [{ x: 1410, y: 2694, w: 158, h: 98, lbl: 'LỀU QUÂN NHU', cLit: '#526b42', cShd: '#2f4025', cSide: '#3d5231' },
         { x: 1622, y: 2694, w: 158, h: 98, lbl: 'TRẠM QUÂN Y', cLit: '#426149', cShd: '#253b2a', cSide: '#334d39', cross: true }].forEach(tnt => {
            const rx = tnt.x, ry = tnt.y, rw = tnt.w, rh = tnt.h - 10, midY = ry + rh / 2, rPad = 18;
            // Deep SE tent shadow
            tCtx.fillStyle = 'rgba(0, 0, 0, 0.44)'; tCtx.fillRect(rx + 8, ry + 10, rw, tnt.h);
            // Corner guy-ropes & ground pegs
            tCtx.strokeStyle = 'rgba(226, 232, 240, 0.5)'; tCtx.lineWidth = 1.2;
            [[-10, -8], [rw + 10, -8], [-10, rh + 12], [rw + 10, rh + 12]].forEach(([dx, dy]) => {
                const sx = rx + (dx < 0 ? 0 : rw), sy = ry + (dy < 0 ? 0 : rh);
                tCtx.beginPath(); tCtx.moveTo(sx, sy); tCtx.lineTo(rx + dx, ry + dy); tCtx.stroke();
                tCtx.fillStyle = '#fde68a'; tCtx.beginPath(); tCtx.arc(rx + dx, ry + dy, 2, 0, Math.PI * 2); tCtx.fill();
            });
            // Extruded canvas skirt wall & dark open front doorway flap
            tCtx.fillStyle = '#2a3624'; tCtx.fillRect(rx + 3, ry + rh, rw - 6, 10);
            tCtx.fillStyle = '#0f172a'; tCtx.fillRect(rx + rw / 2 - 14, ry + rh + 1, 28, 9);
            // 2.5D 4-facet pitched canvas roof
            tCtx.fillStyle = tnt.cLit;
            tCtx.beginPath(); tCtx.moveTo(rx, ry); tCtx.lineTo(rx + rw, ry); tCtx.lineTo(rx + rw - rPad, midY); tCtx.lineTo(rx + rPad, midY); tCtx.closePath(); tCtx.fill();
            tCtx.fillStyle = tnt.cShd;
            tCtx.beginPath(); tCtx.moveTo(rx, ry + rh); tCtx.lineTo(rx + rw, ry + rh); tCtx.lineTo(rx + rw - rPad, midY); tCtx.lineTo(rx + rPad, midY); tCtx.closePath(); tCtx.fill();
            tCtx.fillStyle = tnt.cSide;
            tCtx.beginPath(); tCtx.moveTo(rx, ry); tCtx.lineTo(rx + rPad, midY); tCtx.lineTo(rx, ry + rh); tCtx.closePath(); tCtx.fill();
            tCtx.fillStyle = '#1f2b19';
            tCtx.beginPath(); tCtx.moveTo(rx + rw, ry); tCtx.lineTo(rx + rw - rPad, midY); tCtx.lineTo(rx + rw, ry + rh); tCtx.closePath(); tCtx.fill();
            // Canvas panel seams & ridge pole
            tCtx.strokeStyle = 'rgba(0,0,0,0.22)'; tCtx.lineWidth = 1;
            for (let sx = rx + 26; sx < rx + rw - 16; sx += 26) { tCtx.beginPath(); tCtx.moveTo(sx, ry + 2); tCtx.lineTo(sx, ry + rh - 2); tCtx.stroke(); }
            tCtx.strokeStyle = '#a3b18a'; tCtx.lineWidth = 1.6; tCtx.strokeRect(rx, ry, rw, rh);
            tCtx.strokeStyle = '#d9e4c7'; tCtx.lineWidth = 2.2;
            tCtx.beginPath(); tCtx.moveTo(rx + rPad, midY); tCtx.lineTo(rx + rw - rPad, midY); tCtx.stroke();
            if (tnt.cross) {
                tCtx.fillStyle = 'rgba(0,0,0,0.3)'; tCtx.beginPath(); tCtx.arc(rx + rw - 23, ry + 25, 13.5, 0, Math.PI * 2); tCtx.fill();
                tCtx.fillStyle = '#ffffff'; tCtx.beginPath(); tCtx.arc(rx + rw - 24, ry + 23, 13, 0, Math.PI * 2); tCtx.fill();
                tCtx.fillStyle = '#dc2626'; tCtx.fillRect(rx + rw - 27, ry + 14, 6, 18); tCtx.fillRect(rx + rw - 33, ry + 20, 18, 6);
            }
            tCtx.fillStyle = 'rgba(15, 23, 42, 0.78)'; tCtx.fillRect(rx + rw / 2 - 52, ry + rh - 18, 104, 15);
            tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(tnt.lbl, rx + rw / 2, ry + rh - 7);
        });

        // 2.5D BẾP HOÀNG CẦM (Dug-in smokeless field kitchen pit + glowing cast-iron cauldrons + 3 turf-covered smoke tunnels!)
        tCtx.fillStyle = '#332317'; tCtx.fillRect(1420, 2850, 175, 115);
        tCtx.strokeStyle = '#78502e'; tCtx.lineWidth = 3; tCtx.strokeRect(1420, 2850, 175, 115);
        // Recessed inner pit depth shadow
        tCtx.fillStyle = 'rgba(0,0,0,0.35)'; tCtx.fillRect(1423, 2853, 169, 14);
        // 3 Realistic Turf-Covered Underground Smoke Dissipation Tunnels + Stone Vent Hoods
        [[1455, 2965, 1435, 3045], [1508, 2965, 1508, 3058], [1560, 2965, 1585, 3045]].forEach(([x1, y1, x2, y2]) => {
            tCtx.strokeStyle = '#3d2c1e'; tCtx.lineWidth = 14; tCtx.lineCap = 'round';
            tCtx.beginPath(); tCtx.moveTo(x1, y1); tCtx.lineTo(x2, y2); tCtx.stroke();
            tCtx.strokeStyle = '#5c4b36'; tCtx.lineWidth = 9;
            tCtx.beginPath(); tCtx.moveTo(x1, y1); tCtx.lineTo(x2, y2); tCtx.stroke();
            // Stone vent cap + wispy diffused white steam
            tCtx.fillStyle = '#78716c'; tCtx.beginPath(); tCtx.arc(x2, y2, 7.5, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = 'rgba(226, 232, 240, 0.30)'; tCtx.beginPath(); tCtx.arc(x2, y2 + 7, 15, 0, Math.PI * 2); tCtx.fill();
        });
        // 2 Big 2.5D Military Cauldrons over glowing embers (Nồi quân dụng)
        [1465, 1545].forEach(kx => {
            tCtx.fillStyle = 'rgba(234, 88, 12, 0.45)'; tCtx.beginPath(); tCtx.arc(kx, 2905, 24, 0, Math.PI * 2); tCtx.fill();
            const cg = tCtx.createRadialGradient(kx - 5, 2900, 3, kx, 2905, 18);
            cg.addColorStop(0, '#94a3b8'); cg.addColorStop(0.55, '#334155'); cg.addColorStop(1, '#0f172a');
            tCtx.fillStyle = cg; tCtx.beginPath(); tCtx.arc(kx, 2905, 18, 0, Math.PI * 2); tCtx.fill();
            tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 2; tCtx.stroke();
            // Boiling soup/rice highlight inside pot
            tCtx.fillStyle = 'rgba(254, 240, 138, 0.28)'; tCtx.beginPath(); tCtx.arc(kx, 2905, 11, 0, Math.PI * 2); tCtx.fill();
        });

        // 2.5D Stacked Firewood Rack + Metallic-Rim Water Purification Drums (x:1622..1670)
        tCtx.fillStyle = 'rgba(0,0,0,0.36)'; tCtx.fillRect(1628, 2858, 44, 26);
        tCtx.fillStyle = '#6b3e1e'; tCtx.strokeStyle = '#2d190a'; tCtx.lineWidth = 1.4;
        tCtx.fillRect(1624, 2854, 44, 24); tCtx.strokeRect(1624, 2854, 44, 24);
        tCtx.strokeStyle = '#a16207'; tCtx.lineWidth = 2;
        for (let ly = 2859; ly <= 2874; ly += 5) { tCtx.beginPath(); tCtx.moveTo(1627, ly); tCtx.lineTo(1665, ly); tCtx.stroke(); }
        // 2.5D Blue Water Drums with specular sheen
        [2906, 2934].forEach(by => {
            tCtx.fillStyle = 'rgba(0,0,0,0.38)'; tCtx.beginPath(); tCtx.arc(1646, by + 3, 11, 0, Math.PI * 2); tCtx.fill();
            const dg = tCtx.createRadialGradient(1640, by - 3, 2, 1643, by, 11);
            dg.addColorStop(0, '#38bdf8'); dg.addColorStop(0.6, '#0284c7'); dg.addColorStop(1, '#0c4a6e');
            tCtx.fillStyle = dg; tCtx.beginPath(); tCtx.arc(1643, by, 11, 0, Math.PI * 2); tCtx.fill();
            tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 1.4; tCtx.stroke();
        });

        // 2.5D Field Mess Dining Tables with Benches & Gleaming Aluminum Military Mess Trays (Khay cơm inox!)
        [2858, 2918].forEach(ty => {
            // Wooden side benches (North & South of table)
            tCtx.fillStyle = '#5c3415';
            tCtx.fillRect(1692, ty - 9, 134, 6); tCtx.fillRect(1692, ty + 27, 134, 6);
            // Table shadow + 2.5D timber tabletop
            tCtx.fillStyle = 'rgba(0,0,0,0.36)'; tCtx.fillRect(1694, ty + 4, 136, 24);
            tCtx.fillStyle = '#92541d'; tCtx.strokeStyle = '#452408'; tCtx.lineWidth = 1.6;
            tCtx.fillRect(1690, ty, 136, 24); tCtx.strokeRect(1690, ty, 136, 24);
            // Aluminum military mess trays neatly arranged on table
            for (let mx = 1702; mx <= 1806; mx += 26) {
                tCtx.fillStyle = '#cbd5e1'; tCtx.fillRect(mx, ty + 3, 14, 7); tCtx.fillRect(mx, ty + 14, 14, 7);
                tCtx.fillStyle = '#94a3b8'; tCtx.fillRect(mx + 2, ty + 4, 5, 5); tCtx.fillRect(mx + 2, ty + 15, 5, 5);
            }
        });

        // 2.5D Stenciled Military Ration & Rice Crates (Thùng gạo & lương khô)
        [[1690, 2972, 'GẠO'], [1754, 2972, 'L.KHÔ']].forEach(([cx, cy, clbl]) => {
            tCtx.fillStyle = 'rgba(0,0,0,0.4)'; tCtx.fillRect(cx + 4, cy + 5, 52, 36);
            tCtx.fillStyle = '#4d6b22'; tCtx.strokeStyle = '#1f2e0c'; tCtx.lineWidth = 1.6;
            tCtx.fillRect(cx, cy, 52, 36); tCtx.strokeRect(cx, cy, 52, 36);
            tCtx.strokeStyle = '#84cc16'; tCtx.lineWidth = 1; tCtx.strokeRect(cx + 4, cy + 4, 44, 28);
            tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 8.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(clbl, cx + 26, cy + 21);
        });


        tCtx.restore();

        // 9b) BÃI HUẤN LUYỆN QUÂN Y DÃ CHIẾN, LÁN QUÂN Y & XE CỨU THƯƠNG UAZ (Phía Nam Bếp Hoàng Cầm: x:1380..1860, y:3132..3332)
        tCtx.save();
        // Compacted earth compound seamlessly aligned with Bếp Hoàng Cầm & Trạm Quân Y (zero overlap East or Highway!)
        tCtx.fillStyle = 'rgba(78, 70, 54, 0.74)'; tCtx.fillRect(1380, 3132, 480, 200);
        tCtx.strokeStyle = 'rgba(248, 113, 113, 0.45)'; tCtx.lineWidth = 1.8; tCtx.setLineDash([10, 8]);
        tCtx.strokeRect(1380, 3132, 480, 200); tCtx.setLineDash([]);
        // Paved stone walkway linking North compound (y=3120) directly into South Medical Training Yard
        tCtx.fillStyle = '#5c5448'; tCtx.fillRect(1596, 3114, 24, 34);

        // 1) 2.5D Lán Quân Y Dã Chiến (West side: x:1398..1554, y:3152..3246 — olive pitched roof, Red Cross, sandbags & camo net!)
        tCtx.fillStyle = 'rgba(0,0,0,0.44)'; tCtx.fillRect(1406, 3160, 156, 94);
        tCtx.fillStyle = '#2d3b2d'; tCtx.fillRect(1398, 3234, 156, 12); // Extruded skirt wall
        tCtx.fillStyle = '#426149'; tCtx.fillRect(1398, 3152, 156, 42); // Sunlit NW roof
        tCtx.fillStyle = '#253b2a'; tCtx.fillRect(1398, 3194, 156, 40); // Shaded SE roof
        tCtx.strokeStyle = '#a3b18a'; tCtx.lineWidth = 1.6; tCtx.strokeRect(1398, 3152, 156, 82);
        // White circle + Red Cross emblem on Lán Quân Y roof
        tCtx.fillStyle = '#f8fafc'; tCtx.beginPath(); tCtx.arc(1526, 3176, 13, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#dc2626'; tCtx.fillRect(1522, 3167, 8, 18); tCtx.fillRect(1517, 3172, 18, 8);
        // Sandbags hugging West & North edges of Lán Quân Y
        for (let sx = 1404; sx <= 1548; sx += 19) {
            tCtx.fillStyle = '#8b7355'; tCtx.strokeStyle = '#2e2418'; tCtx.lineWidth = 1;
            tCtx.beginPath(); tCtx.ellipse(sx, 3145, 9.2, 4.6, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        }
        for (let sy = 3154; sy <= 3242; sy += 19) {
            tCtx.fillStyle = '#8b7355'; tCtx.strokeStyle = '#2e2418'; tCtx.lineWidth = 1;
            tCtx.beginPath(); tCtx.ellipse(1391, sy, 4.6, 9.2, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        }
        // Overhead anti-UAV camo net over Lán Quân Y (playable 🌿 ẨN NẤP!)
        tCtx.fillStyle = 'rgba(56, 82, 38, 0.36)'; tCtx.strokeStyle = 'rgba(132, 204, 22, 0.65)'; tCtx.lineWidth = 1.5;
        tCtx.fillRect(1394, 3148, 164, 100); tCtx.strokeRect(1394, 3148, 164, 100);
        m._camoNets = m._camoNets || []; m._camoNets.push({ x: 1394, y: 3148, w: 164, h: 100 });
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.86)'; tCtx.fillRect(1408, 3210, 134, 16);
        tCtx.fillStyle = '#fecaca'; tCtx.font = 'bold 9px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('➕ LÁN QUÂN Y DÃ CHIẾN', 1475, 3221);

        // 2) First-Aid & CPR Training Mat + 2 Field Stretchers (Center: x:1572..1716, y:3150..3266)
        tCtx.fillStyle = '#364538'; tCtx.strokeStyle = 'rgba(134, 239, 172, 0.48)'; tCtx.lineWidth = 1.5;
        tCtx.fillRect(1572, 3150, 144, 110); tCtx.strokeRect(1572, 3150, 144, 110);
        [[1608, 3202], [1676, 3202]].forEach(([sx, sy]) => {
            tCtx.strokeStyle = '#78502e'; tCtx.lineWidth = 2.6;
            tCtx.beginPath(); tCtx.moveTo(sx - 11, sy - 26); tCtx.lineTo(sx - 11, sy + 26); tCtx.moveTo(sx + 11, sy - 26); tCtx.lineTo(sx + 11, sy + 26); tCtx.stroke();
            tCtx.fillStyle = '#4d613e'; tCtx.strokeStyle = '#1f2912'; tCtx.lineWidth = 1;
            tCtx.fillRect(sx - 10, sy - 20, 20, 40); tCtx.strokeRect(sx - 10, sy - 20, 20, 40);
            tCtx.fillStyle = '#3f5a36'; tCtx.fillRect(sx - 6, sy - 8, 12, 22);
            tCtx.fillStyle = '#f8fafc'; tCtx.fillRect(sx - 6, sy - 3, 12, 5);
            tCtx.fillStyle = '#d6b48a'; tCtx.beginPath(); tCtx.arc(sx, sy - 13, 4.5, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#f8fafc'; tCtx.fillRect(sx - 4, sy - 16, 8, 3);
        });
        // Wooden Medical Supply Table (Hộp thuốc cấp cứu & Bình Oxy)
        tCtx.fillStyle = '#6b4c30'; tCtx.strokeStyle = '#2e1f12'; tCtx.lineWidth = 1.4;
        tCtx.fillRect(1576, 3266, 68, 22); tCtx.strokeRect(1576, 3266, 68, 22);
        tCtx.fillStyle = '#f8fafc'; tCtx.fillRect(1583, 3270, 16, 14);
        tCtx.fillStyle = '#dc2626'; tCtx.fillRect(1589, 3272, 4, 10); tCtx.fillRect(1586, 3275, 10, 4);
        tCtx.fillStyle = '#0ea5e9'; tCtx.beginPath(); tCtx.roundRect(1608, 3271, 26, 11, 5); tCtx.fill();

        // 3) 2.5D Military Ambulance UAZ-452 Parking Bay (East side: x:1730..1846, y:3150..3260)
        tCtx.fillStyle = '#323941'; tCtx.fillRect(1730, 3150, 118, 110);
        tCtx.strokeStyle = 'rgba(226, 232, 240, 0.52)'; tCtx.lineWidth = 1.8; tCtx.strokeRect(1735, 3155, 108, 100);
        tCtx.fillStyle = 'rgba(0,0,0,0.44)'; tCtx.beginPath(); tCtx.roundRect(1748, 3180, 92, 48, 8); tCtx.fill();
        tCtx.fillStyle = '#435937'; tCtx.strokeStyle = '#142014'; tCtx.lineWidth = 1.8;
        tCtx.beginPath(); tCtx.roundRect(1742, 3174, 92, 46, 8); tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = '#1e293b'; tCtx.fillRect(1816, 3179, 12, 36); // Front cab windshield
        tCtx.fillStyle = '#f8fafc'; tCtx.beginPath(); tCtx.arc(1782, 3197, 13.5, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#dc2626'; tCtx.fillRect(1778, 3188, 8, 18); tCtx.fillRect(1773, 3193, 18, 8);
        tCtx.fillStyle = '#ef4444'; tCtx.fillRect(1809, 3185, 4, 10);
        tCtx.fillStyle = '#38bdf8'; tCtx.fillRect(1809, 3199, 4, 10);
        tCtx.fillStyle = 'rgba(226, 232, 240, 0.72)'; tCtx.font = 'bold 8.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('XE CỨU THƯƠNG UAZ', 1788, 3246);

        // Sandbagged Casualty Pickup Station (South-West corner: 1440, 3294) & Compound Banner
        for (let bx = 1404; bx <= 1480; bx += 19) {
            tCtx.fillStyle = '#8b7355'; tCtx.strokeStyle = '#2e2418'; tCtx.lineWidth = 1;
            tCtx.beginPath(); tCtx.ellipse(bx, 3316, 9.2, 4.6, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        }
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.86)'; tCtx.fillRect(1505, 3314, 240, 16);
        tCtx.fillStyle = '#fecaca'; tCtx.font = 'bold 9px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('➕ KHU HUẤN LUYỆN QUÂN Y & TẢI THƯƠNG', 1625, 3325);
        tCtx.restore();

        // 10) LƯỚI NGỤY TRANG TRÊN HẦM HÀO & KHU ĐÀO HẦM HÀO (Camouflage Netting Canopies over Bunkers & Dugouts!)
        tCtx.save();
        m._camoNets = m._camoNets || [];
        m._camoNets.length = 0;
        const drawCamoNet = (nx, ny, nw, nh, label) => {
            m._camoNets.push({ x: nx, y: ny, w: nw, h: nh });
            // Freshly dug red-earth parapet around dugout
            tCtx.fillStyle = 'rgba(124, 68, 38, 0.62)'; tCtx.fillRect(nx - 14, ny - 14, nw + 28, nh + 28);
            // Corner guy-ropes & stakes
            tCtx.strokeStyle = '#d6d3d1'; tCtx.lineWidth = 1.6;
            [[nx, ny, nx - 18, ny - 18], [nx + nw, ny, nx + nw + 18, ny - 18], [nx, ny + nh, nx - 18, ny + nh + 18], [nx + nw, ny + nh, nx + nw + 18, ny + nh + 18]].forEach(([x1, y1, x2, y2]) => {
                tCtx.beginPath(); tCtx.moveTo(x1, y1); tCtx.lineTo(x2, y2); tCtx.stroke();
                tCtx.fillStyle = '#facc15'; tCtx.beginPath(); tCtx.arc(x2, y2, 3, 0, Math.PI * 2); tCtx.fill();
            });
            // Semi-transparent olive-tan camouflage net body
            tCtx.fillStyle = 'rgba(63, 86, 48, 0.72)'; tCtx.fillRect(nx, ny, nw, nh);
            // Camo leaf blotches on net
            const cols = ['rgba(42, 62, 30, 0.65)', 'rgba(118, 98, 62, 0.55)', 'rgba(84, 114, 56, 0.58)'];
            for (let k = 0; k < 22; k++) {
                tCtx.fillStyle = cols[k % cols.length];
                const bx = nx + ((k * 37) % Math.max(20, nw - 16)) + 8;
                const by = ny + ((k * 23) % Math.max(20, nh - 16)) + 8;
                tCtx.beginPath(); tCtx.ellipse(bx, by, 16, 10, k * 0.5, 0, Math.PI * 2); tCtx.fill();
            }
            // Cross-hatched netting mesh
            tCtx.strokeStyle = 'rgba(20, 32, 16, 0.45)'; tCtx.lineWidth = 1.1;
            for (let gx = nx; gx <= nx + nw; gx += 14) { tCtx.beginPath(); tCtx.moveTo(gx, ny); tCtx.lineTo(gx, ny + nh); tCtx.stroke(); }
            for (let gy = ny; gy <= ny + nh; gy += 14) { tCtx.beginPath(); tCtx.moveTo(nx, gy); tCtx.lineTo(nx + nw, gy); tCtx.stroke(); }
            tCtx.strokeStyle = '#a3e635'; tCtx.lineWidth = 2; tCtx.strokeRect(nx, ny, nw, nh);
            if (label) {
                tCtx.fillStyle = '#ecfccb'; tCtx.font = 'bold 11px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
                tCtx.fillText(label, nx + nw / 2, ny + nh + 24);
            }
        };
        // Stretch camo nets over fortified bunkers, trench wings, logistics kitchen, ammo bunkers & roadside hides!
        drawCamoNet(1920, 1545, 250, 140, '🌿 HẦM CHỈ HUY (LƯỚI NGỤY TRANG)');
        drawCamoNet(2340, 1545, 250, 140, '🌿 CÔNG SỰ BÊ TÔNG (LƯỚI NGỤY TRANG)');
        drawCamoNet(1790, 2320, 260, 125, '⛏️ KHU ĐÀO HẦM HÀO & CỐI 82mm');
        drawCamoNet(2360, 2320, 260, 125, '🌿 HẦM TRÚ ẨN ĐÀO DÃ CHIẾN');
        // Extra camo nets on Fortification West/East wings
        drawCamoNet(1685, 1940, 130, 180, '🌿 Ụ SÚNG NGỤY TRANG');
        drawCamoNet(2645, 1940, 130, 180, '🌿 CHỐT GÁC NGỤY TRANG');
        // Semi-transparent camo net canopy shielding Bếp Hoàng Cầm from aerial recon
        drawCamoNet(1412, 2842, 192, 128, '');
        // Roadside camouflage hides & ambush checkpoints along Đường Trường, Slalom & Mountain Trail
        drawCamoNet(2120, 3235, 170, 92, '🌿 LÁN NGỤY TRANG VEN ĐƯỜNG');
        drawCamoNet(2760, 3525, 165, 88, '🌿 CHỐT KIỂM SOÁT VEN ĐƯỜNG');
        drawCamoNet(4375, 3060, 140, 115, '🌿 Ụ NGỤY TRANG ĐƯỜNG CUA');
        drawCamoNet(1355, 1365, 145, 95, '🌿 TRẠM GÁC CHÂN NÚI');
        // Camo nets shielding Khu G Ammo Bunkers
        drawCamoNet(5550, 3186, 220, 102, '');
        drawCamoNet(5550, 3336, 220, 102, '');
        // Lưới ngụy trang & thành đất chắn mảnh bao quanh KHU F1 (Tác xạ Pháo phản lực)
        drawCamoNet(3760, 1290, 520, 44, '');
        drawCamoNet(4520, 1290, 530, 44, '');
        drawCamoNet(3920, 2368, 360, 44, '');
        drawCamoNet(4520, 2368, 530, 44, '');
        drawCamoNet(3748, 1360, 44, 390, '');
        drawCamoNet(3748, 1960, 44, 290, '');
        drawCamoNet(5028, 1360, 44, 390, '');
        drawCamoNet(5028, 1960, 44, 385, '');
        // Lưới ngụy trang & thành đất chắn mảnh bao quanh KHU F2 (Bãi ném bom rải thảm)
        drawCamoNet(4120, 228, 820, 44, '');
        drawCamoNet(5190, 228, 860, 44, '');
        drawCamoNet(4120, 1048, 820, 44, '');
        drawCamoNet(5190, 1048, 860, 44, '');
        drawCamoNet(4108, 290, 44, 270, '');
        drawCamoNet(4108, 740, 44, 285, '');
        drawCamoNet(6028, 290, 44, 270, '');
        drawCamoNet(6028, 740, 44, 285, '');
        tCtx.restore();

        // 11) KHU TƯỞNG NIỆM 06 LIỆT SĨ TRANG NGHIÊM (Left Sanctuary on Command Hilltop: x:3465, y:2450)
        if (m.tb1Memorial) {
            const mm = m.tb1Memorial;
            tCtx.save();
            // Solemn recessed stone sanctuary courtyard
            tCtx.fillStyle = '#332f2c'; tCtx.fillRect(mm.x - 46, mm.y - 68, 92, 134);
            tCtx.strokeStyle = '#a8a29e'; tCtx.lineWidth = 2; tCtx.strokeRect(mm.x - 46, mm.y - 68, 92, 134);
            // 3-Stepped Granite Plinth (Tam cấp)
            tCtx.fillStyle = '#44403c'; tCtx.fillRect(mm.x - 36, mm.y - 54, 72, 106);
            tCtx.strokeStyle = '#78716c'; tCtx.lineWidth = 1.2; tCtx.strokeRect(mm.x - 36, mm.y - 54, 72, 106);
            tCtx.fillStyle = '#57534e'; tCtx.fillRect(mm.x - 28, mm.y - 42, 56, 82);
            // Sculpted Dark-Obsidian Memorial Stele Monolith + Gold Relief Frame
            tCtx.fillStyle = 'rgba(0,0,0,0.45)'; tCtx.fillRect(mm.x - 17, mm.y - 20, 38, 36);
            tCtx.fillStyle = '#141210'; tCtx.fillRect(mm.x - 19, mm.y - 22, 38, 34);
            tCtx.strokeStyle = '#eab308'; tCtx.lineWidth = 2; tCtx.strokeRect(mm.x - 19, mm.y - 22, 38, 34);
            // Glowing Golden Five-Pointed Star Emblem
            tCtx.fillStyle = '#fde047'; tCtx.font = 'bold 18px Inter'; tCtx.textAlign = 'center'; tCtx.textBaseline = 'middle';
            tCtx.fillText('★', mm.x, mm.y - 5);
            // Bronze Incense Urn (Lư hương đồng) with warm ember glow in front of stele
            tCtx.fillStyle = 'rgba(251, 146, 60, 0.28)'; tCtx.beginPath(); tCtx.arc(mm.x, mm.y + 24, 14, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#92400e'; tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 1.5;
            tCtx.beginPath(); tCtx.arc(mm.x, mm.y + 24, 7.5, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.fillStyle = '#fb923c'; tCtx.beginPath(); tCtx.arc(mm.x, mm.y + 24, 3, 0, Math.PI * 2); tCtx.fill();
            // Twin sculpted red-gold ceremonial floral wreaths flanking the sanctuary
            [mm.y - 40, mm.y + 42].forEach(wy => {
                tCtx.fillStyle = '#b91c1c'; tCtx.beginPath(); tCtx.arc(mm.x, wy, 9, 0, Math.PI * 2); tCtx.fill();
                tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 2; tCtx.stroke();
                tCtx.fillStyle = '#fde047'; tCtx.beginPath(); tCtx.arc(mm.x, wy, 3.2, 0, Math.PI * 2); tCtx.fill();
            });
            // 4 Warm Bronze Corner Lantern Bollards
            [[-39,-61],[39,-61],[-39,59],[39,59]].forEach(([lx, ly]) => {
                tCtx.fillStyle = 'rgba(253, 224, 71, 0.25)'; tCtx.beginPath(); tCtx.arc(mm.x + lx, mm.y + ly, 8, 0, Math.PI * 2); tCtx.fill();
                tCtx.fillStyle = '#facc15'; tCtx.beginPath(); tCtx.arc(mm.x + lx, mm.y + ly, 2.8, 0, Math.PI * 2); tCtx.fill();
            });
            tCtx.restore();
        }

        // 12) LẤP ĐẦY GÓC DƯỚI TRÁI (SW: Doanh trại Tiểu đoàn, Sân Chào Cờ & Trạm Xăng Dầu Kỹ Thuật: x:845..1330, y:3465..3805)
        tCtx.save();
        // Parade ground / Sân chào cờ
        tCtx.fillStyle = '#475049'; tCtx.fillRect(845, 3465, 230, 150);
        tCtx.strokeStyle = 'rgba(255,255,255,0.28)'; tCtx.lineWidth = 2; tCtx.strokeRect(845, 3465, 230, 150);
        tCtx.strokeStyle = 'rgba(250,204,21,0.4)'; tCtx.strokeRect(860, 3480, 200, 120);
        // Flag platform in parade square
        tCtx.fillStyle = '#991b1b'; tCtx.fillRect(942, 3482, 36, 22);
        tCtx.fillStyle = '#facc15'; tCtx.beginPath(); tCtx.arc(960, 3493, 4.5, 0, Math.PI * 2); tCtx.fill();
        // 2.5D Barracks buildings (Doanh trại mái ngói đỏ sẫm có chiều sâu, tường vàng kem, cửa sổ & bóng đổ khối!)
        [{ x: 845, y: 3640, w: 230, h: 68, lbl: 'DOANH TRẠI TIỂU ĐOÀN' },
         { x: 845, y: 3725, w: 230, h: 68, lbl: 'NHÀ ĂN & HỘI TRƯỜNG' }].forEach(bk => {
            const rx = bk.x, ry = bk.y, rw = bk.w, rh = bk.h - 11;
            // Deep directional SE ground shadow
            tCtx.fillStyle = 'rgba(0, 0, 0, 0.44)';
            tCtx.fillRect(rx + 9, ry + 11, rw, bk.h);
            // Extruded Vietnamese military cream-yellow front wall facade + dark recessed windows & entry door
            tCtx.fillStyle = '#d4c9b0'; tCtx.fillRect(rx + 3, ry + rh, rw - 6, 11);
            tCtx.fillStyle = '#a89c82'; tCtx.fillRect(rx + 3, ry + rh, rw - 6, 3); // Eave shadow on wall
            tCtx.fillStyle = '#1e293b';
            for (let wx = rx + 18; wx <= rx + rw - 28; wx += 32) {
                tCtx.fillRect(wx, ry + rh + 4, 12, 5);
            }
            tCtx.fillStyle = '#5c2b1e'; tCtx.fillRect(rx + rw / 2 - 9, ry + rh + 2, 18, 9); // Center entrance
            // 2.5D 4-Facet Pitched Tile Roof (Sunlit NW vs Shaded SE!)
            const rPad = 24, midY = ry + rh / 2;
            // North slope (sunlit warm terracotta)
            tCtx.fillStyle = '#994232';
            tCtx.beginPath(); tCtx.moveTo(rx, ry); tCtx.lineTo(rx + rw, ry); tCtx.lineTo(rx + rw - rPad, midY); tCtx.lineTo(rx + rPad, midY); tCtx.closePath(); tCtx.fill();
            // South slope (deep shaded terracotta)
            tCtx.fillStyle = '#5e231a';
            tCtx.beginPath(); tCtx.moveTo(rx, ry + rh); tCtx.lineTo(rx + rw, ry + rh); tCtx.lineTo(rx + rw - rPad, midY); tCtx.lineTo(rx + rPad, midY); tCtx.closePath(); tCtx.fill();
            // West gable (lit) & East gable (shaded)
            tCtx.fillStyle = '#7f3427';
            tCtx.beginPath(); tCtx.moveTo(rx, ry); tCtx.lineTo(rx + rPad, midY); tCtx.lineTo(rx, ry + rh); tCtx.closePath(); tCtx.fill();
            tCtx.fillStyle = '#471913';
            tCtx.beginPath(); tCtx.moveTo(rx + rw, ry); tCtx.lineTo(rx + rw - rPad, midY); tCtx.lineTo(rx + rw, ry + rh); tCtx.closePath(); tCtx.fill();
            // Subtle corrugated roof-tile ribs
            tCtx.strokeStyle = 'rgba(0, 0, 0, 0.16)'; tCtx.lineWidth = 1;
            for (let tx = rx + 12; tx < rx + rw - 8; tx += 10) {
                tCtx.beginPath(); tCtx.moveTo(tx, ry + 2); tCtx.lineTo(tx, ry + rh - 2); tCtx.stroke();
            }
            // Crisp ridge beam & eave trim
            tCtx.strokeStyle = '#3b1510'; tCtx.lineWidth = 1.8; tCtx.strokeRect(rx, ry, rw, rh);
            tCtx.strokeStyle = '#e8b4a0'; tCtx.lineWidth = 2.4;
            tCtx.beginPath(); tCtx.moveTo(rx + rPad, midY); tCtx.lineTo(rx + rw - rPad, midY); tCtx.stroke();
            // Label pill
            tCtx.fillStyle = 'rgba(24, 12, 10, 0.72)'; tCtx.fillRect(rx + rw / 2 - 76, midY - 9, 152, 16);
            tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 10px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(bk.lbl, rx + rw / 2, midY + 3);
        });
        // Fuel & Technical Maintenance Yard (Trạm Xăng Dầu & Sửa Chữa Thiết Giáp: x:1100..1325, y:3465..3795)
        tCtx.fillStyle = '#2d3530'; tCtx.fillRect(1100, 3465, 220, 328);
        tCtx.strokeStyle = '#64748b'; tCtx.lineWidth = 2; tCtx.strokeRect(1100, 3465, 220, 328);
        // 2 Realistic 2.5D Cylindrical Horizontal Fuel Tanks in safety berm
        tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 2; tCtx.strokeRect(1118, 3485, 184, 130);
        [3520, 3580].forEach(ty => {
            // Cast shadow below tank
            tCtx.fillStyle = 'rgba(0, 0, 0, 0.45)';
            tCtx.beginPath(); tCtx.roundRect(1139, ty - 13, 150, 36, 14); tCtx.fill();
            // 3D cylindrical vertical shading gradient (specular highlight along upper-center!)
            const tg = tCtx.createLinearGradient(0, ty - 18, 0, ty + 18);
            tg.addColorStop(0, '#2a3726');
            tg.addColorStop(0.28, '#6e8761');
            tg.addColorStop(0.42, '#92ad82');
            tg.addColorStop(0.75, '#3b4c35');
            tg.addColorStop(1, '#1d261a');
            tCtx.fillStyle = tg;
            tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 1.6;
            tCtx.beginPath(); tCtx.roundRect(1134, ty - 18, 152, 36, 15); tCtx.fill(); tCtx.stroke();
            // Steel reinforcing strap bands & top inspection valve hatches
            tCtx.strokeStyle = 'rgba(15, 23, 42, 0.55)'; tCtx.lineWidth = 2.4;
            [1168, 1210, 1252].forEach(sx => {
                tCtx.beginPath(); tCtx.moveTo(sx, ty - 17); tCtx.lineTo(sx, ty + 17); tCtx.stroke();
            });
            tCtx.fillStyle = '#cbd5e1'; tCtx.strokeStyle = '#0f172a'; tCtx.lineWidth = 1.2;
            tCtx.beginPath(); tCtx.arc(1188, ty - 4, 4.5, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.beginPath(); tCtx.arc(1232, ty - 4, 4.5, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        });
        // 2.5D Pitched Corrugated Steel Maintenance Hangar (Trạm Kỹ Thuật: x:1118..1302, y:3638..3772)
        tCtx.fillStyle = 'rgba(0, 0, 0, 0.45)'; tCtx.fillRect(1128, 3650, 184, 134);
        // Extruded concrete front hangar facade with 2 dark vehicle bay doors
        tCtx.fillStyle = '#94a3b8'; tCtx.fillRect(1122, 3758, 176, 14);
        tCtx.fillStyle = '#0f172a'; tCtx.fillRect(1142, 3761, 52, 11); tCtx.fillRect(1224, 3761, 52, 11);
        // 2.5D Pitched roof (Sunlit North slope vs Shaded South slope)
        tCtx.fillStyle = '#566575'; tCtx.fillRect(1118, 3638, 184, 60);
        tCtx.fillStyle = '#333e4a'; tCtx.fillRect(1118, 3698, 184, 60);
        // Corrugated steel roof ribs
        tCtx.strokeStyle = 'rgba(15, 23, 42, 0.25)'; tCtx.lineWidth = 1.2;
        for (let rx = 1130; rx < 1296; rx += 12) {
            tCtx.beginPath(); tCtx.moveTo(rx, 3639); tCtx.lineTo(rx, 3757); tCtx.stroke();
        }
        // Rooftop exhaust vents & bright metal ridge beam
        tCtx.fillStyle = '#cbd5e1'; tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 1.2;
        [1156, 1264].forEach(vx => { tCtx.fillRect(vx - 8, 3654, 16, 12); tCtx.strokeRect(vx - 8, 3654, 16, 12); });
        tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 2.6;
        tCtx.beginPath(); tCtx.moveTo(1118, 3698); tCtx.lineTo(1302, 3698); tCtx.stroke();
        tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 2; tCtx.strokeRect(1118, 3638, 184, 120);
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.78)'; tCtx.fillRect(1148, 3544, 124, 17); tCtx.fillRect(1144, 3691, 132, 17);
        tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 10px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('⛽ KHO XĂNG DẦU', 1210, 3556);
        tCtx.fillText('🔧 TRẠM KỸ THUẬT', 1210, 3703);
        tCtx.restore();

        // 13) LẤP ĐẦY GÓC DƯỚI PHẢI (SE: Trận Địa Pháo Chi Viện, Kho Đạn, Radar & Bãi Vượt Vật Cản: x:4760..6160, y:2720..3840)
        tCtx.save();
        // Compound ground pad
        tCtx.fillStyle = 'rgba(72, 64, 48, 0.42)'; tCtx.fillRect(4760, 2720, 1360, 1080);
        tCtx.strokeStyle = 'rgba(250, 204, 21, 0.32)'; tCtx.lineWidth = 2.5; tCtx.setLineDash([14, 10]);
        tCtx.strokeRect(4760, 2720, 1360, 1080); tCtx.setLineDash([]);

        // 4 Dug-in Artillery / MLRS Support Firing Pits — realistic sandbag revetments, ammo crates & camo net base!
        const pits = [
            { x: 4920, y: 2920, lbl: 'PHÁO LỰU 155mm #1' },
            { x: 5160, y: 2880, lbl: 'BM-21 GRAD' },
            { x: 5400, y: 2880, lbl: 'TOS-1A NHIỆT ÁP' },
            { x: 5640, y: 2920, lbl: 'M142 HIMARS' }
        ];
        // Protective perimeter trench behind & flanking the artillery battery
        tCtx.strokeStyle = '#2d241b'; tCtx.lineWidth = 14; tCtx.lineCap = 'round';
        tCtx.beginPath(); tCtx.moveTo(4820, 2810); tCtx.lineTo(5740, 2810); tCtx.stroke();
        tCtx.strokeStyle = '#4a3a28'; tCtx.lineWidth = 8;
        tCtx.beginPath(); tCtx.moveTo(4820, 2810); tCtx.lineTo(5740, 2810); tCtx.stroke();
        pits.forEach(pt => {
            // Compacted earthen outer berm & inner concrete gun pad
            tCtx.fillStyle = '#5c4b36'; tCtx.beginPath(); tCtx.arc(pt.x, pt.y, 70, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#363026'; tCtx.beginPath(); tCtx.arc(pt.x, pt.y, 50, 0, Math.PI * 2); tCtx.fill();
            tCtx.strokeStyle = '#786349'; tCtx.lineWidth = 2.5; tCtx.stroke();
            // Realistic circular sandbag wall (bao cát xếp dày quanh công sự pháo, chừa lối tiếp đạn phía Nam)
            for (let i = 0; i < 20; i++) {
                const a = (i / 20) * Math.PI * 2;
                if (a > 1.18 && a < 1.96) continue; // Rear ammo entry opening
                const sx = pt.x + Math.cos(a) * 57;
                const sy = pt.y + Math.sin(a) * 57;
                tCtx.save(); tCtx.translate(sx, sy); tCtx.rotate(a + Math.PI / 2);
                tCtx.fillStyle = (i % 2 === 0) ? '#8b7355' : '#7a6348';
                tCtx.strokeStyle = '#3e3020'; tCtx.lineWidth = 1.1;
                tCtx.beginPath(); tCtx.ellipse(0, 0, 10.5, 5.5, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
                tCtx.restore();
            }
            // Outer stacked sandbag reinforcement on North/NW firing arc
            for (let i = 0; i < 10; i++) {
                const a = Math.PI + (i / 9) * Math.PI;
                const sx = pt.x + Math.cos(a) * 67;
                const sy = pt.y + Math.sin(a) * 67;
                tCtx.save(); tCtx.translate(sx, sy); tCtx.rotate(a + Math.PI / 2);
                tCtx.fillStyle = '#6f5a40'; tCtx.strokeStyle = '#3a2c1d'; tCtx.lineWidth = 1;
                tCtx.beginPath(); tCtx.ellipse(0, 0, 9.5, 4.8, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
                tCtx.restore();
            }
            // Wooden artillery ammo crates & brass shell rack beside the entrance
            tCtx.fillStyle = '#4f5d32'; tCtx.strokeStyle = '#242e16'; tCtx.lineWidth = 1.2;
            tCtx.fillRect(pt.x - 42, pt.y + 52, 22, 13); tCtx.strokeRect(pt.x - 42, pt.y + 52, 22, 13);
            tCtx.fillStyle = '#6b5134';
            tCtx.fillRect(pt.x + 20, pt.y + 52, 22, 13); tCtx.strokeRect(pt.x + 20, pt.y + 52, 22, 13);
            // Camo-net corner guy-ropes & ground stakes
            tCtx.strokeStyle = 'rgba(203, 213, 225, 0.55)'; tCtx.lineWidth = 1.4;
            [[-76, -68], [76, -68], [-76, 68], [76, 68]].forEach(([dx, dy]) => {
                tCtx.beginPath(); tCtx.moveTo(pt.x + dx * 0.72, pt.y + dy * 0.72); tCtx.lineTo(pt.x + dx, pt.y + dy); tCtx.stroke();
                tCtx.fillStyle = '#e2e8f0'; tCtx.beginPath(); tCtx.arc(pt.x + dx, pt.y + dy, 2.2, 0, Math.PI * 2); tCtx.fill();
            });
            // Crisp dark badge for pit label
            tCtx.fillStyle = 'rgba(15, 23, 42, 0.78)';
            tCtx.fillRect(pt.x - 66, pt.y + 72, 132, 17);
            tCtx.fillStyle = '#fde68a'; tCtx.font = 'bold 10px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(pt.lbl, pt.x, pt.y + 84);
        });

        // 2.5D Blast-Hardened Earth-Covered Igloo Ammo Bunkers (Hầm Kho Đạn Vòm Bê Tông Chống Nổ: x:5540..5780, y:3180..3445)
        [3180, 3330].forEach((ay, idx) => {
            // Deep SE shadow + sloped earthen blast-containment mound
            tCtx.fillStyle = 'rgba(0,0,0,0.44)'; tCtx.fillRect(5548, ay + 8, 240, 115);
            const bg = tCtx.createLinearGradient(5540, ay, 5540, ay + 115);
            bg.addColorStop(0, '#5a6b48'); bg.addColorStop(0.45, '#414f35'); bg.addColorStop(1, '#26301f');
            tCtx.fillStyle = bg; tCtx.strokeStyle = '#786349'; tCtx.lineWidth = 2.5;
            tCtx.fillRect(5540, ay, 240, 115); tCtx.strokeRect(5540, ay, 240, 115);
            // 2.5D Curved Reinforced Concrete Igloo Vault Roof
            const vg = tCtx.createLinearGradient(0, ay + 16, 0, ay + 98);
            vg.addColorStop(0, '#5c665d'); vg.addColorStop(0.35, '#7c877d'); vg.addColorStop(0.75, '#3b423c'); vg.addColorStop(1, '#232924');
            tCtx.fillStyle = vg; tCtx.strokeStyle = '#1f2920'; tCtx.lineWidth = 2;
            tCtx.beginPath(); tCtx.roundRect(5564, ay + 16, 196, 82, 14); tCtx.fill(); tCtx.stroke();
            // Heavy steel blast door & concrete loading apron on West face
            tCtx.fillStyle = '#475569'; tCtx.fillRect(5544, ay + 34, 22, 46);
            tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 1.6; tCtx.strokeRect(5546, ay + 36, 18, 42);
            // Ammo pallet crates stacked outside loading door
            tCtx.fillStyle = '#4d6b22'; tCtx.fillRect(5526, ay + 24, 14, 22); tCtx.fillRect(5526, ay + 68, 14, 22);
            // Crisp dark badge
            tCtx.fillStyle = 'rgba(15, 23, 42, 0.84)'; tCtx.fillRect(5580, ay + 48, 164, 18);
            tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 10px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(idx === 0 ? '💣 KHO ĐẠN PHÁO & ROCKET' : '🚀 KHO TÊN LỬA & BOM TẬP', 5662, ay + 61);
        });

        // 2.5D Trạm Radar Cảnh Giới & Vòm Geodesic 3D (x:5920, y:3300)
        tCtx.fillStyle = 'rgba(0,0,0,0.45)'; tCtx.beginPath(); tCtx.arc(5926, 3307, 64, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#3b4552'; tCtx.beginPath(); tCtx.arc(5920, 3300, 62, 0, Math.PI * 2); tCtx.fill();
        tCtx.strokeStyle = '#38bdf8'; tCtx.lineWidth = 2.4; tCtx.stroke();
        // 3D Lit Geodesic Radome Sphere
        const rdg = tCtx.createRadialGradient(5910, 3290, 4, 5920, 3300, 32);
        rdg.addColorStop(0, '#ffffff'); rdg.addColorStop(0.55, '#cbd5e1'); rdg.addColorStop(1, '#475569');
        tCtx.fillStyle = rdg; tCtx.beginPath(); tCtx.arc(5920, 3300, 31, 0, Math.PI * 2); tCtx.fill();
        tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 1.8; tCtx.stroke();
        // Geodesic panel lines on radome
        tCtx.strokeStyle = 'rgba(15, 23, 42, 0.25)'; tCtx.lineWidth = 1;
        tCtx.beginPath(); tCtx.arc(5920, 3300, 18, 0, Math.PI * 2);
        tCtx.moveTo(5890, 3300); tCtx.lineTo(5950, 3300); tCtx.moveTo(5920, 3270); tCtx.lineTo(5920, 3330); tCtx.stroke();
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.82)'; tCtx.fillRect(5854, 3370, 132, 17);
        tCtx.fillStyle = '#bae6fd'; tCtx.font = 'bold 10px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('📡 TRẠM RADAR TB1', 5920, 3382);

        // 2.5D Bãi Tập Thể Lực & Vượt Vật Cản K91 Đặc Công (Obstacle Course: x:4840..5420, y:3420..3720)
        tCtx.fillStyle = 'rgba(112, 86, 54, 0.62)'; tCtx.fillRect(4840, 3420, 560, 290);
        tCtx.strokeStyle = '#e2e8f0'; tCtx.lineWidth = 2; tCtx.strokeRect(4840, 3420, 560, 290);
        // White lime Start & Finish lines
        tCtx.strokeStyle = 'rgba(241, 245, 249, 0.75)'; tCtx.lineWidth = 3; tCtx.setLineDash([10, 8]);
        tCtx.beginPath(); tCtx.moveTo(4868, 3432); tCtx.lineTo(4868, 3682); tCtx.moveTo(5372, 3432); tCtx.lineTo(5372, 3682); tCtx.stroke(); tCtx.setLineDash([]);
        // Station 1: Cầu thăng bằng gỗ (Balance Beams)
        [3468, 3538, 3608].forEach(by => {
            tCtx.fillStyle = 'rgba(0,0,0,0.35)'; tCtx.fillRect(4892, by + 5, 78, 10);
            tCtx.fillStyle = '#a16207'; tCtx.fillRect(4890, by, 78, 9);
            tCtx.strokeStyle = '#422006'; tCtx.lineWidth = 1.2; tCtx.strokeRect(4890, by, 78, 9);
        });
        // Station 2: Tường cao 2m vượt tường (2.5D Brick/Wood Climb Wall)
        tCtx.fillStyle = 'rgba(0,0,0,0.45)'; tCtx.fillRect(5008, 3452, 18, 210);
        tCtx.fillStyle = '#9a3412'; tCtx.fillRect(4998, 3448, 16, 208);
        tCtx.strokeStyle = '#fde68a'; tCtx.lineWidth = 1.4; tCtx.strokeRect(4998, 3448, 16, 208);
        // Station 3: Hố lốp cao su chạy bước nhanh (Tire Sprint Pit)
        tCtx.fillStyle = '#4a3824'; tCtx.fillRect(5045, 3448, 92, 208);
        for (let row = 0; row < 6; row++) {
            for (let col = 0; col < 2; col++) {
                const tx = 5070 + col * 38 + (row % 2) * 10;
                const ty = 3468 + row * 33;
                tCtx.fillStyle = '#1c1917'; tCtx.beginPath(); tCtx.arc(tx, ty, 12, 0, Math.PI * 2); tCtx.fill();
                tCtx.fillStyle = '#5c4732'; tCtx.beginPath(); tCtx.arc(tx, ty, 5.5, 0, Math.PI * 2); tCtx.fill();
            }
        }
        // Station 4: Hầm chui dây thép gai thấp (Low-Crawl Barbed Wire Tunnel)
        tCtx.fillStyle = 'rgba(30, 41, 59, 0.35)'; tCtx.fillRect(5162, 3448, 74, 208);
        tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 1.4;
        for (let wy = 3458; wy <= 3646; wy += 18) {
            tCtx.beginPath(); tCtx.moveTo(5162, wy); tCtx.lineTo(5236, wy + 10); tCtx.moveTo(5236, wy); tCtx.lineTo(5162, wy + 10); tCtx.stroke();
        }
        // Station 5: Hố cát nhảy xa & Giàn xà đơn/xà kép thể lực
        tCtx.fillStyle = '#c2a679'; tCtx.strokeStyle = '#786349'; tCtx.lineWidth = 1.6;
        tCtx.fillRect(5262, 3452, 86, 102); tCtx.strokeRect(5262, 3452, 86, 102);
        tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 3;
        [3584, 3622, 3652].forEach(xy => { tCtx.beginPath(); tCtx.moveTo(5270, xy); tCtx.lineTo(5342, xy); tCtx.stroke(); });

        tCtx.fillStyle = 'rgba(15, 23, 42, 0.84)'; tCtx.fillRect(4960, 3684, 320, 18);
        tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 10.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🏃 BÃI VƯỢT VẬT CẢN K91 & THỂ LỰC ĐẶC CÔNG', 5120, 3697);
        tCtx.fillStyle = 'rgba(20, 30, 22, 0.90)'; tCtx.fillRect(4780, 2736, 560, 24);
        tCtx.strokeStyle = '#84cc16'; tCtx.lineWidth = 1.3; tCtx.strokeRect(4780, 2736, 560, 24);
        tCtx.fillStyle = '#fef08a'; tCtx.font = '900 12px "JetBrains Mono", monospace'; tCtx.textAlign = 'left';
        tCtx.fillText('★ KHU G // TRẬN ĐỊA PHÁO CHI VIỆN, KHO ĐẠN & BÃI THỂ LỰC ĐẶC CÔNG ★', 4794, 2752);
        // 13b) TRẠM GÁC TIÊU CHUẨN GÓC ĐÔNG NAM KHU G (x:5620..6060, y:3535..3785 — Hầm hào, Bao cát 2 lớp, Lưới ngụy trang & Tổ gác 3 người!)
        tCtx.save();
        // Compacted red-earth & weathered concrete guard compound pad
        tCtx.fillStyle = 'rgba(66, 62, 48, 0.72)'; tCtx.fillRect(5620, 3535, 440, 250);
        tCtx.strokeStyle = 'rgba(148, 163, 184, 0.35)'; tCtx.lineWidth = 1.6; tCtx.strokeRect(5620, 3535, 440, 250);
        // Helper: 2-layer staggered military sandbags
        const drawSeBag = (bx, by, rot) => {
            tCtx.save(); tCtx.translate(bx, by); tCtx.rotate(rot);
            tCtx.fillStyle = '#927858'; tCtx.strokeStyle = '#2e2418'; tCtx.lineWidth = 1.1;
            tCtx.beginPath(); tCtx.ellipse(0, 0, 9.5, 4.8, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.fillStyle = 'rgba(232, 214, 184, 0.32)';
            tCtx.beginPath(); tCtx.ellipse(-1.4, -1.1, 5.2, 1.8, 0, 0, Math.PI * 2); tCtx.fill();
            tCtx.restore();
        };
        const drawSeBagWall = (x1, y1, x2, y2, layers = 2) => {
            const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
            if (len < 10) return;
            const ang = Math.atan2(dy, dx), nx = -dy / len, ny = dx / len;
            const count = Math.max(2, Math.floor(len / 19));
            for (let l = 0; l < layers; l++) {
                const off = (l - (layers - 1) / 2) * 8.0;
                const stagger = (l % 2) * 0.45;
                for (let i = 0; i <= count; i++) {
                    const t = Math.min(1, (i + stagger) / Math.max(1, count));
                    drawSeBag(x1 + dx * t + nx * off, y1 + dy * t + ny * off, ang);
                }
            }
        };
        // 1) Zigzag Defensive Communication Trench & Firing Bays along South flank (Hầm hào chiến đấu!)
        const trPts = [[5650, 3726], [5748, 3696], [5840, 3738], [5938, 3704], [6024, 3732]];
        tCtx.lineCap = 'round'; tCtx.lineJoin = 'miter';
        tCtx.strokeStyle = 'rgba(116, 74, 42, 0.72)'; tCtx.lineWidth = 34; // Freshly dug red-earth berm
        tCtx.beginPath(); trPts.forEach(([x, y], i) => i === 0 ? tCtx.moveTo(x, y) : tCtx.lineTo(x, y)); tCtx.stroke();
        tCtx.strokeStyle = '#261e16'; tCtx.lineWidth = 18; // Sunken trench interior
        tCtx.stroke();
        // Timber duckboards / revetment rungs inside trench
        tCtx.strokeStyle = '#6b4f35'; tCtx.lineWidth = 2; tCtx.setLineDash([4, 9]);
        tCtx.stroke(); tCtx.setLineDash([]);
        // 2) Main 2.5D Guard Bunker Shelter (x:5768..5916, y:3572..3656) + East Dugout (x:5952..6032, y:3578..3656)
        tCtx.fillStyle = 'rgba(0,0,0,0.44)'; tCtx.fillRect(5776, 3580, 148, 84);
        tCtx.fillStyle = '#475569'; tCtx.fillRect(5768, 3644, 148, 12); // Extruded concrete wall
        tCtx.fillStyle = '#4a5d41'; tCtx.fillRect(5768, 3572, 148, 38); // Sunlit NW olive roof
        tCtx.fillStyle = '#2b3824'; tCtx.fillRect(5768, 3610, 148, 34); // Shaded SE olive roof
        tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 1.6; tCtx.strokeRect(5768, 3572, 148, 72);
        // East sunken firing dugout
        tCtx.fillStyle = '#2d251d'; tCtx.strokeStyle = '#6b4f35'; tCtx.lineWidth = 2;
        tCtx.fillRect(5954, 3580, 76, 74); tCtx.strokeRect(5954, 3580, 76, 74);
        // 3) 2-Layer Sandbag Parapets wrapping Shelter, Dugout & Trench Firing Bays
        drawSeBagWall(5760, 3564, 5924, 3564, 2);
        drawSeBagWall(5760, 3566, 5760, 3662, 2);
        drawSeBagWall(5924, 3566, 5924, 3662, 2);
        drawSeBagWall(5946, 3572, 6038, 3572, 2);
        drawSeBagWall(6038, 3574, 6038, 3662, 2);
        drawSeBagWall(5640, 3758, 5785, 3758, 2);
        drawSeBagWall(5895, 3758, 6038, 3758, 2);
        // 4) Overhead Anti-UAV Camo Netting Canopies (registered in m._camoNets for 🌿 ẨN NẤP!)
        const drawSeCamo = (nx, ny, nw, nh) => {
            tCtx.strokeStyle = '#d6d3d1'; tCtx.lineWidth = 1.4;
            [[nx, ny, nx - 13, ny - 13], [nx + nw, ny, nx + nw + 13, ny - 13], [nx, ny + nh, nx - 13, ny + nh + 13], [nx + nw, ny + nh, nx + nw + 13, ny + nh + 13]].forEach(([sx, sy, ex, ey]) => {
                tCtx.beginPath(); tCtx.moveTo(sx, sy); tCtx.lineTo(ex, ey); tCtx.stroke();
                tCtx.fillStyle = '#facc15'; tCtx.beginPath(); tCtx.arc(ex, ey, 2.2, 0, Math.PI * 2); tCtx.fill();
            });
            tCtx.fillStyle = 'rgba(56, 82, 38, 0.48)'; tCtx.strokeStyle = 'rgba(132, 204, 22, 0.72)'; tCtx.lineWidth = 1.7;
            tCtx.fillRect(nx, ny, nw, nh); tCtx.strokeRect(nx, ny, nw, nh);
            tCtx.strokeStyle = 'rgba(20, 40, 18, 0.42)'; tCtx.lineWidth = 1;
            for (let gx = nx + 16; gx < nx + nw; gx += 16) { tCtx.beginPath(); tCtx.moveTo(gx, ny); tCtx.lineTo(gx, ny + nh); tCtx.stroke(); }
            for (let gy = ny + 16; gy < ny + nh; gy += 16) { tCtx.beginPath(); tCtx.moveTo(nx, gy); tCtx.lineTo(nx + nw, gy); tCtx.stroke(); }
            m._camoNets = m._camoNets || [];
            m._camoNets.push({ x: nx, y: ny, w: nw, h: nh });
        };
        drawSeCamo(5762, 3566, 160, 96); // Lưới ngụy trang trùm Chòi Gác Chính
        drawSeCamo(5948, 3574, 88, 86);  // Lưới ngụy trang trùm Công Sự Gác Đông
        // 5) Physical Floodlight Mast + Crisp Outpost Label
        tCtx.fillStyle = '#475569'; tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 1.3;
        tCtx.fillRect(5734, 3550, 11, 11); tCtx.strokeRect(5734, 3550, 11, 11);
        tCtx.fillStyle = '#fef9c3'; tCtx.beginPath(); tCtx.arc(5739.5, 3555.5, 2.4, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.86)'; tCtx.fillRect(5705, 3762, 270, 17);
        tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🛡️ TRẠM GÁC TIÊU CHUẨN ĐÔNG NAM KHU G', 5840, 3774);
        tCtx.restore();
        // 13d) VƯỜN TĂNG GIA & GIÀN CÂY LEO (BẦU, MƯỚP, RAU XANH) DO CHIẾN SĨ KHU G TỰ TRỒNG!
        tCtx.save();
        const drawBambooTrellis = (tx, ty, tw, th, labelTxt) => {
            // Ground shadow + 6 bamboo corner/mid posts
            tCtx.fillStyle = 'rgba(0,0,0,0.36)'; tCtx.fillRect(tx + 7, ty + 8, tw, th);
            tCtx.fillStyle = 'rgba(48, 62, 34, 0.52)'; tCtx.fillRect(tx, ty, tw, th);
            // Woven bamboo lattice poles
            tCtx.strokeStyle = '#9c7a4c'; tCtx.lineWidth = 2.2;
            tCtx.strokeRect(tx, ty, tw, th);
            tCtx.lineWidth = 1.3;
            for (let gx = tx + 22; gx < tx + tw; gx += 22) { tCtx.beginPath(); tCtx.moveTo(gx, ty); tCtx.lineTo(gx, ty + th); tCtx.stroke(); }
            for (let gy = ty + 18; gy < ty + th; gy += 18) { tCtx.beginPath(); tCtx.moveTo(tx, gy); tCtx.lineTo(tx + tw, gy); tCtx.stroke(); }
            // Lush tangled climbing vine canopy (lá bầu, lá mướp xanh đậm-nhạt)
            for (let vx = tx + 14; vx < tx + tw - 8; vx += 24) {
                for (let vy = ty + 12; vy < ty + th - 6; vy += 20) {
                    tCtx.fillStyle = ((vx + vy) % 4 === 0) ? '#2d6a2d' : (((vx + vy) % 3 === 0) ? '#4d8c34' : '#3f7d2c');
                    tCtx.beginPath(); tCtx.ellipse(vx + ((vy * 3) % 7) - 3, vy, 11, 7, 0.35, 0, Math.PI * 2); tCtx.fill();
                }
            }
            // Hanging pale-green gourds (quả bầu), luffa (quả mướp) & bright yellow luffa blossoms (hoa mướp vàng)!
            for (let fx = tx + 20; fx < tx + tw - 14; fx += 34) {
                tCtx.fillStyle = '#bef264'; // quả bầu xanh non
                tCtx.beginPath(); tCtx.ellipse(fx, ty + th * 0.35, 4.5, 2.6, 0.4, 0, Math.PI * 2); tCtx.fill();
                tCtx.fillStyle = '#84cc16'; // quả mướp dài
                tCtx.beginPath(); tCtx.ellipse(fx + 14, ty + th * 0.68, 5.2, 2.2, -0.3, 0, Math.PI * 2); tCtx.fill();
                tCtx.fillStyle = '#facc15'; // hoa mướp vàng
                tCtx.beginPath(); tCtx.arc(fx + 7, ty + th * 0.52, 2.3, 0, Math.PI * 2); tCtx.fill();
            }
            // Register trellis in m._camoNets so soldiers can walk UNDER the shady vine pergola!
            m._camoNets = m._camoNets || [];
            m._camoNets.push({ x: tx, y: ty, w: tw, h: th });
            if (labelTxt) {
                tCtx.fillStyle = 'rgba(15, 23, 42, 0.82)'; tCtx.fillRect(tx + tw / 2 - 74, ty + th + 3, 148, 15);
                tCtx.fillStyle = '#bef264'; tCtx.font = 'bold 8.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
                tCtx.fillText(labelTxt, tx + tw / 2, ty + th + 13);
            }
        };

        // 1) Vườn Tăng Gia Pháo Binh nằm gọn giữa Bãi K91 (x=5402) & Trạm Gác Đông Nam (x=5620) — x:5422..5602, y:3552..3776!
        tCtx.fillStyle = 'rgba(66, 52, 34, 0.72)'; tCtx.fillRect(5422, 3552, 180, 224);
        tCtx.strokeStyle = 'rgba(132, 204, 22, 0.45)'; tCtx.lineWidth = 1.6; tCtx.setLineDash([8, 6]);
        tCtx.strokeRect(5422, 3552, 180, 224); tCtx.setLineDash([]);
        // Bamboo gourd & luffa vine trellis at North end of garden
        drawBambooTrellis(5432, 3562, 160, 66, '🥒 GIÀN BẦU – MƯỚP LEO');
        // 4 Raised Vegetable Beds (Rau cải, rau muống, bắp cải & rau dền đỏ)
        for (let ri = 0; ri < 4; ri++) {
            const ry = 3654 + ri * 24;
            tCtx.fillStyle = '#3b2c1d'; tCtx.fillRect(5432, ry, 122, 17);
            tCtx.fillStyle = ri === 2 ? '#4d7c0f' : '#2f6f2f';
            tCtx.fillRect(5436, ry + 3, 114, 11);
            for (let cx = 5444; cx <= 5542; cx += 15) {
                tCtx.fillStyle = ri === 1 ? '#86efac' : (ri === 3 ? '#a3e635' : '#4ade80');
                tCtx.beginPath(); tCtx.arc(cx, ry + 8.5, 4.2, 0, Math.PI * 2); tCtx.fill();
                if (ri === 2) {
                    tCtx.fillStyle = '#be123c'; // rau dền đỏ
                    tCtx.beginPath(); tCtx.arc(cx + 3, ry + 8, 1.8, 0, Math.PI * 2); tCtx.fill();
                }
            }
        }
        // 2 Blue Watering Barrels & Bamboo Fence edge
        [3674, 3716].forEach(by => {
            tCtx.fillStyle = '#0284c7'; tCtx.strokeStyle = '#e0f2fe'; tCtx.lineWidth = 1.4;
            tCtx.beginPath(); tCtx.arc(5578, by, 10, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.fillStyle = '#38bdf8'; tCtx.beginPath(); tCtx.arc(5576, by - 2, 4, 0, Math.PI * 2); tCtx.fill();
        });
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.86)'; tCtx.fillRect(5432, 3756, 160, 16);
        tCtx.fillStyle = '#86efac'; tCtx.font = 'bold 9px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🥬 VƯỜN TĂNG GIA KHU G', 5512, 3767);

        // 2) Second Bamboo Climbing Vine Pergola in NE Khu G (x:5848..6024, y:2806..2876)
        drawBambooTrellis(5848, 2806, 176, 70, '🌿 GIÀN MƯỚP – CHANH LEO');
        tCtx.restore();
        // 13c) TRẠM GÁC TIÊU CHUẨN GÓC TÂY BẮC CHÂN NÚI (x:95..505, y:905..1145 — Hầm hào, Bao cát 2 lớp, Lưới ngụy trang & Tổ gác 3 người!)
        tCtx.save();
        // Compacted red-earth & weathered concrete guard compound pad
        tCtx.fillStyle = 'rgba(66, 62, 48, 0.72)'; tCtx.fillRect(95, 905, 410, 240);
        tCtx.strokeStyle = 'rgba(148, 163, 184, 0.35)'; tCtx.lineWidth = 1.6; tCtx.strokeRect(95, 905, 410, 240);
        const drawNwBag = (bx, by, rot) => {
            tCtx.save(); tCtx.translate(bx, by); tCtx.rotate(rot);
            tCtx.fillStyle = '#927858'; tCtx.strokeStyle = '#2e2418'; tCtx.lineWidth = 1.1;
            tCtx.beginPath(); tCtx.ellipse(0, 0, 9.5, 4.8, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.fillStyle = 'rgba(232, 214, 184, 0.32)';
            tCtx.beginPath(); tCtx.ellipse(-1.4, -1.1, 5.2, 1.8, 0, 0, Math.PI * 2); tCtx.fill();
            tCtx.restore();
        };
        const drawNwBagWall = (x1, y1, x2, y2, layers = 2) => {
            const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
            if (len < 10) return;
            const ang = Math.atan2(dy, dx), nx = -dy / len, ny = dx / len;
            const count = Math.max(2, Math.floor(len / 19));
            for (let l = 0; l < layers; l++) {
                const off = (l - (layers - 1) / 2) * 8.0;
                const stagger = (l % 2) * 0.45;
                for (let i = 0; i <= count; i++) {
                    const t = Math.min(1, (i + stagger) / Math.max(1, count));
                    drawNwBag(x1 + dx * t + nx * off, y1 + dy * t + ny * off, ang);
                }
            }
        };
        // 1) Zigzag Defensive Communication Trench wrapping West & North flanks facing the NW border!
        const nwTrPts = [[134, 1112], [154, 1028], [130, 944], [228, 932], [322, 954], [452, 936]];
        tCtx.lineCap = 'round'; tCtx.lineJoin = 'miter';
        tCtx.strokeStyle = 'rgba(116, 74, 42, 0.72)'; tCtx.lineWidth = 34;
        tCtx.beginPath(); nwTrPts.forEach(([x, y], i) => i === 0 ? tCtx.moveTo(x, y) : tCtx.lineTo(x, y)); tCtx.stroke();
        tCtx.strokeStyle = '#261e16'; tCtx.lineWidth = 18; tCtx.stroke();
        tCtx.strokeStyle = '#6b4f35'; tCtx.lineWidth = 2; tCtx.setLineDash([4, 9]);
        tCtx.stroke(); tCtx.setLineDash([]);
        // 2) Main 2.5D Guard Bunker Shelter (x:210..350, y:984..1064) + East Sunken Dugout (x:374..450, y:988..1062)
        tCtx.fillStyle = 'rgba(0,0,0,0.44)'; tCtx.fillRect(218, 992, 140, 80);
        tCtx.fillStyle = '#475569'; tCtx.fillRect(210, 1052, 140, 12);
        tCtx.fillStyle = '#4a5d41'; tCtx.fillRect(210, 984, 140, 36); // Sunlit NW olive roof
        tCtx.fillStyle = '#2b3824'; tCtx.fillRect(210, 1020, 140, 32); // Shaded SE olive roof
        tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 1.6; tCtx.strokeRect(210, 984, 140, 68);
        tCtx.fillStyle = '#2d251d'; tCtx.strokeStyle = '#6b4f35'; tCtx.lineWidth = 2;
        tCtx.fillRect(374, 988, 76, 74); tCtx.strokeRect(374, 988, 76, 74);
        // 3) 2-Layer Sandbag Parapets wrapping Shelter, Dugout & NW Trench Firing Bays
        drawNwBagWall(202, 976, 358, 976, 2);
        drawNwBagWall(202, 978, 202, 1070, 2);
        drawNwBagWall(358, 978, 358, 1070, 2);
        drawNwBagWall(368, 980, 458, 980, 2);
        drawNwBagWall(458, 982, 458, 1068, 2);
        drawNwBagWall(112, 918, 285, 918, 2);
        drawNwBagWall(112, 922, 112, 1122, 2);
        // 4) Overhead Anti-UAV Camo Netting Canopies (registered in m._camoNets for 🌿 ẨN NẤP!)
        const drawNwCamo = (nx, ny, nw, nh) => {
            tCtx.strokeStyle = '#d6d3d1'; tCtx.lineWidth = 1.4;
            [[nx, ny, nx - 13, ny - 13], [nx + nw, ny, nx + nw + 13, ny - 13], [nx, ny + nh, nx - 13, ny + nh + 13], [nx + nw, ny + nh, nx + nw + 13, ny + nh + 13]].forEach(([sx, sy, ex, ey]) => {
                tCtx.beginPath(); tCtx.moveTo(sx, sy); tCtx.lineTo(ex, ey); tCtx.stroke();
                tCtx.fillStyle = '#facc15'; tCtx.beginPath(); tCtx.arc(ex, ey, 2.2, 0, Math.PI * 2); tCtx.fill();
            });
            tCtx.fillStyle = 'rgba(56, 82, 38, 0.48)'; tCtx.strokeStyle = 'rgba(132, 204, 22, 0.72)'; tCtx.lineWidth = 1.7;
            tCtx.fillRect(nx, ny, nw, nh); tCtx.strokeRect(nx, ny, nw, nh);
            tCtx.strokeStyle = 'rgba(20, 40, 18, 0.42)'; tCtx.lineWidth = 1;
            for (let gx = nx + 16; gx < nx + nw; gx += 16) { tCtx.beginPath(); tCtx.moveTo(gx, ny); tCtx.lineTo(gx, ny + nh); tCtx.stroke(); }
            for (let gy = ny + 16; gy < ny + nh; gy += 16) { tCtx.beginPath(); tCtx.moveTo(nx, gy); tCtx.lineTo(nx + nw, gy); tCtx.stroke(); }
            m._camoNets = m._camoNets || [];
            m._camoNets.push({ x: nx, y: ny, w: nw, h: nh });
        };
        drawNwCamo(204, 978, 152, 92); // Lưới ngụy trang trùm Chòi Gác Chính
        drawNwCamo(368, 982, 88, 86);  // Lưới ngụy trang trùm Công Sự Gác Đông
        // 5) Physical Floodlight Mast + Crisp Outpost Label
        tCtx.fillStyle = '#475569'; tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 1.3;
        tCtx.fillRect(184, 964, 11, 11); tCtx.strokeRect(184, 964, 11, 11);
        tCtx.fillStyle = '#fef9c3'; tCtx.beginPath(); tCtx.arc(189.5, 969.5, 2.4, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.86)'; tCtx.fillRect(160, 1118, 285, 17);
        tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🛡️ TRẠM GÁC TIÊU CHUẨN TÂY BẮC CHÂN NÚI', 302, 1130);
        tCtx.restore();
        tCtx.restore();

        // 14) KHU H: SÂN ĐỖ & MÔ HÌNH MÁY BAY VẬN TẢI QUÂN SỰ CASA C-295M — 2.5D Sắc nét (x:5230..6010, y:1380..2240)
        tCtx.save();
        // Concrete tactical aircraft training apron with deep shadow & weathered slab grid
        tCtx.fillStyle = '#313940'; tCtx.fillRect(5230, 1380, 780, 860);
        tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 3; tCtx.strokeRect(5230, 1380, 780, 860);
        tCtx.strokeStyle = 'rgba(148, 163, 184, 0.12)'; tCtx.lineWidth = 1.2;
        for (let ax = 5290; ax < 6010; ax += 65) { tCtx.beginPath(); tCtx.moveTo(ax, 1380); tCtx.lineTo(ax, 2240); tCtx.stroke(); }
        for (let ay = 1440; ay < 2240; ay += 65) { tCtx.beginPath(); tCtx.moveTo(5230, ay); tCtx.lineTo(6010, ay); tCtx.stroke(); }
        // Yellow taxiway lead-in centerline, nose-wheel STOP bar & red-white aircraft safety perimeter
        tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 3.5; tCtx.setLineDash([16, 12]);
        tCtx.strokeRect(5270, 1450, 700, 720); tCtx.setLineDash([]);
        tCtx.beginPath(); tCtx.moveTo(5620, 2240); tCtx.lineTo(5620, 1580); tCtx.stroke();
        tCtx.strokeStyle = '#ef4444'; tCtx.lineWidth = 4;
        tCtx.beginPath(); tCtx.moveTo(5585, 1612); tCtx.lineTo(5655, 1612); tCtx.stroke();
        tCtx.fillStyle = 'rgba(254, 240, 138, 0.65)'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('STOP • C-295M', 5620, 1598);

        // Full-scale 2.5D Top-Down CASA C-295M Military Transport Aircraft (centered at 5620, 1810, pointing North)
        const px = 5620, py = 1810;
        tCtx.save(); tCtx.translate(px, py);
        // Deep directional SE aircraft shadow on tarmac
        tCtx.fillStyle = 'rgba(8, 12, 16, 0.48)';
        tCtx.beginPath(); tCtx.moveTo(-244, -4); tCtx.lineTo(-32, -32); tCtx.lineTo(48, -32); tCtx.lineTo(260, -4); tCtx.lineTo(260, 32); tCtx.lineTo(48, 42); tCtx.lineTo(-32, 42); tCtx.lineTo(-244, 32); tCtx.closePath(); tCtx.fill();
        tCtx.beginPath(); tCtx.ellipse(14, 14, 39, 190, 0, 0, Math.PI * 2); tCtx.fill();

        // 2.5D Shaded High Straight Transport Wings (wingspan ~504px)
        const wg = tCtx.createLinearGradient(0, -44, 0, 32);
        wg.addColorStop(0, '#788894'); wg.addColorStop(0.45, '#596770'); wg.addColorStop(1, '#39434a');
        tCtx.fillStyle = wg; tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 2.4;
        tCtx.beginPath();
        tCtx.moveTo(-252, -14); tCtx.lineTo(-40, -44); tCtx.lineTo(40, -44); tCtx.lineTo(252, -14);
        tCtx.lineTo(252, 22); tCtx.lineTo(40, 32); tCtx.lineTo(-40, 32); tCtx.lineTo(-252, 22);
        tCtx.closePath(); tCtx.fill(); tCtx.stroke();
        // Wing flap seams, red walk-boundary lines & Vietnamese Air Force Red-Star roundels
        tCtx.strokeStyle = 'rgba(15, 23, 42, 0.45)'; tCtx.lineWidth = 1.6;
        tCtx.beginPath(); tCtx.moveTo(-235, 10); tCtx.lineTo(-45, 16); tCtx.moveTo(45, 16); tCtx.lineTo(235, 10); tCtx.stroke();
        [-178, 178].forEach(rx => {
            tCtx.fillStyle = '#dc2626'; tCtx.beginPath(); tCtx.arc(rx, 0, 16, 0, Math.PI * 2); tCtx.fill();
            tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 2; tCtx.stroke();
            tCtx.fillStyle = '#facc15'; tCtx.font = 'bold 14px Inter'; tCtx.textAlign = 'center'; tCtx.textBaseline = 'middle';
            tCtx.fillText('★', rx, 1);
        });

        // Twin 2.5D Turboprop Engine Nacelles + 6-Blade Propellers
        [-96, 96].forEach(ex => {
            const eg = tCtx.createLinearGradient(ex - 14, 0, ex + 14, 0);
            eg.addColorStop(0, '#64748b'); eg.addColorStop(0.5, '#475569'); eg.addColorStop(1, '#1e293b');
            tCtx.fillStyle = eg; tCtx.strokeStyle = '#0f172a'; tCtx.lineWidth = 2;
            tCtx.beginPath(); tCtx.roundRect(ex - 14, -64, 28, 76, 6); tCtx.fill(); tCtx.stroke();
            tCtx.fillStyle = '#1e293b'; tCtx.beginPath(); tCtx.arc(ex, -68, 7.5, 0, Math.PI * 2); tCtx.fill();
            tCtx.strokeStyle = '#e2e8f0'; tCtx.lineWidth = 3;
            tCtx.beginPath(); tCtx.moveTo(ex - 28, -68); tCtx.lineTo(ex + 28, -68); tCtx.stroke();
        });

        // Horizontal T-Tail Stabilizer (2.5D shaded)
        tCtx.fillStyle = '#52606b'; tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 2.2;
        tCtx.beginPath();
        tCtx.moveTo(-98, 148); tCtx.lineTo(-16, 128); tCtx.lineTo(16, 128); tCtx.lineTo(98, 148);
        tCtx.lineTo(98, 174); tCtx.lineTo(16, 168); tCtx.lineTo(-16, 168); tCtx.lineTo(-98, 174);
        tCtx.closePath(); tCtx.fill(); tCtx.stroke();

        // 2.5D Cylindrical Shaded Main Fuselage (metallic specular crown along spine!)
        const fg = tCtx.createLinearGradient(-36, 0, 36, 0);
        fg.addColorStop(0, '#475560'); fg.addColorStop(0.35, '#8a9ba8'); fg.addColorStop(0.55, '#6b7b87'); fg.addColorStop(1, '#2f3940');
        tCtx.fillStyle = fg; tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 2.6;
        tCtx.beginPath();
        tCtx.moveTo(0, -196);
        tCtx.quadraticCurveTo(36, -182, 36, -125);
        tCtx.lineTo(36, 118);
        tCtx.quadraticCurveTo(32, 165, 0, 176);
        tCtx.quadraticCurveTo(-32, 165, -36, 118);
        tCtx.lineTo(-36, -125);
        tCtx.quadraticCurveTo(-36, -182, 0, -196);
        tCtx.closePath(); tCtx.fill(); tCtx.stroke();
        // Cockpit panoramic windshield glass with reflection
        tCtx.fillStyle = '#0284c7'; tCtx.strokeStyle = '#0f172a'; tCtx.lineWidth = 1.6;
        tCtx.beginPath(); tCtx.arc(0, -158, 22, Math.PI * 1.12, Math.PI * 1.88); tCtx.lineTo(14, -148); tCtx.lineTo(-14, -148); tCtx.closePath();
        tCtx.fill(); tCtx.stroke();
        tCtx.strokeStyle = 'rgba(224, 242, 254, 0.75)'; tCtx.lineWidth = 1.6;
        tCtx.beginPath(); tCtx.arc(0, -158, 17, Math.PI * 1.2, Math.PI * 1.55); tCtx.stroke();
        // Open Rear Cargo Ramp (Cầu đổ bộ đuôi) with anti-slip ribs
        tCtx.fillStyle = '#3f484f'; tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 2;
        tCtx.fillRect(-24, 168, 48, 56); tCtx.strokeRect(-24, 168, 48, 56);
        tCtx.strokeStyle = 'rgba(254, 240, 138, 0.5)'; tCtx.lineWidth = 1.6;
        for (let ry = 178; ry <= 216; ry += 9) { tCtx.beginPath(); tCtx.moveTo(-22, ry); tCtx.lineTo(22, ry); tCtx.stroke(); }
        // Vertical tail fin spine & registration mark
        tCtx.fillStyle = '#334155'; tCtx.fillRect(-5, 110, 10, 62);
        tCtx.fillStyle = '#f8fafc'; tCtx.font = 'bold 11px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('VN-8901', 0, -82);
        tCtx.fillText('C-295M', 0, 68);
        tCtx.restore();

        // 2.5D Mobile Assault Stair Truck + Yellow GPU Ground Power Cart + Fire Cart beside C-295M
        tCtx.fillStyle = 'rgba(0,0,0,0.4)'; tCtx.fillRect(5496, 1666, 90, 26);
        tCtx.fillStyle = '#3f523a'; tCtx.strokeStyle = '#181e18'; tCtx.lineWidth = 1.8;
        tCtx.fillRect(5492, 1662, 54, 24); tCtx.strokeRect(5492, 1662, 54, 24);
        tCtx.fillStyle = '#eab308'; tCtx.fillRect(5546, 1667, 36, 14);
        // GPU Generator Cart & Red Fire Extinguisher Cart (East side of nose)
        tCtx.fillStyle = '#ca8a04'; tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 1.4;
        tCtx.fillRect(5695, 1656, 30, 18); tCtx.strokeRect(5695, 1656, 30, 18);
        tCtx.fillStyle = '#dc2626'; tCtx.fillRect(5740, 1660, 16, 14); tCtx.strokeRect(5740, 1660, 16, 14);

        // Clean Military Dark-Olive Plaque at top of Apron (zero overlap with patrolling Tech NPC!)
        tCtx.fillStyle = 'rgba(20, 30, 22, 0.92)'; tCtx.fillRect(5330, 1388, 580, 22);
        tCtx.strokeStyle = '#84cc16'; tCtx.lineWidth = 1.3; tCtx.strokeRect(5330, 1388, 580, 22);
        tCtx.fillStyle = '#fef08a'; tCtx.font = '900 11px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('★ KHU H // MÔ HÌNH MÁY BAY VẬN TẢI CASA C-295M (ĐỔ BỘ & CHỐNG KHỦNG BỐ) ★', 5620, 1403);
        tCtx.restore();

        // 15) KHU I: LÀNG TÁC CHIẾN ĐÔ THỊ (CQB / MOUT URBAN WARFARE VILLAGE: x:1980..2860, y:2655..3255)
        tCtx.save();
        // Concrete urban compound pad
        tCtx.fillStyle = '#383d42'; tCtx.fillRect(1985, 2660, 870, 590);
        tCtx.strokeStyle = '#64748b'; tCtx.lineWidth = 3; tCtx.strokeRect(1985, 2660, 870, 590);
        // Paved asphalt crossroads (North-South street connecting down to Đường Trường + East-West cross street)
        tCtx.fillStyle = '#262b30';
        tCtx.fillRect(2345, 2660, 145, 710); // N-S avenue connecting to Highway y=3370
        tCtx.fillRect(1985, 2915, 870, 92);  // E-W street
        // Dashed yellow road centerlines
        tCtx.strokeStyle = 'rgba(250, 204, 21, 0.55)'; tCtx.lineWidth = 3; tCtx.setLineDash([14, 10]);
        tCtx.beginPath();
        tCtx.moveTo(2417, 2668); tCtx.lineTo(2417, 3365);
        tCtx.moveTo(1995, 2961); tCtx.lineTo(2845, 2961);
        tCtx.stroke(); tCtx.setLineDash([]);
        // Zebra crosswalks at central intersection
        tCtx.fillStyle = 'rgba(226, 232, 240, 0.55)';
        for (let cx = 2358; cx <= 2468; cx += 16) {
            tCtx.fillRect(cx, 2902, 8, 12); tCtx.fillRect(cx, 3008, 8, 12);
        }
        // Interior concrete/tile floors for the 4 CQB mockup houses
        // Raised sidewalks along the 4 CQB urban street blocks + intersection manhole
        tCtx.strokeStyle = 'rgba(203, 213, 225, 0.35)'; tCtx.lineWidth = 3;
        [[2005, 2685, 325, 220], [2510, 2685, 325, 220], [2005, 3015, 325, 205], [2510, 3015, 325, 205]].forEach(([sx, sy, sw, sh]) => {
            tCtx.strokeRect(sx, sy, sw, sh);
        });
        tCtx.fillStyle = '#334155'; tCtx.strokeStyle = '#64748b'; tCtx.lineWidth = 1.4;
        tCtx.beginPath(); tCtx.arc(2417, 2961, 9, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();

        // Tactical street cover props: 2 Urban Training Prop Cars & Concrete Jersey Barriers at the CQB intersection!
        const drawPropCar = (cx, cy, ang, col) => {
            tCtx.save(); tCtx.translate(cx, cy); tCtx.rotate(ang);
            tCtx.fillStyle = 'rgba(0,0,0,0.42)'; tCtx.fillRect(-20, -9, 44, 22);
            tCtx.fillStyle = col; tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 1.4;
            tCtx.beginPath(); tCtx.roundRect(-22, -11, 44, 22, 4); tCtx.fill(); tCtx.stroke();
            tCtx.fillStyle = '#0f172a'; tCtx.fillRect(-10, -8, 20, 16); // Roof/windshield frame
            tCtx.fillStyle = col; tCtx.fillRect(-6, -7, 12, 14);
            tCtx.restore();
        };
        drawPropCar(2245, 2942, 0.08, '#475569');  // Wrecked sedan West street
        drawPropCar(2620, 2980, -0.12, '#7c2d12'); // Rusty pickup East street
        // Concrete Jersey Barriers & Tire Stacks for street-clearing cover
        [[2362, 2835, 26, 8], [2446, 3075, 26, 8], [2315, 2935, 8, 24], [2508, 2972, 8, 24]].forEach(([jx, jy, jw, jh]) => {
            tCtx.fillStyle = '#94a3b8'; tCtx.strokeStyle = '#334155'; tCtx.lineWidth = 1.2;
            tCtx.fillRect(jx, jy, jw, jh); tCtx.strokeRect(jx, jy, jw, jh);
        });

        // Interior concrete/tile/wood floors & rich tactical room furniture for the 4 CQB mockup houses
        const cqbHouses = [
            { id: 1, x: 2030, y: 2705, w: 250, h: 185, fl: '#434a52', lbl: 'NHÀ 1 • KILLING HOUSE', lblY: 2722 },
            { id: 2, x: 2545, y: 2705, w: 265, h: 190, fl: '#4f4c45', lbl: 'NHÀ 2 • TÒA HÀNH CHÍNH', lblY: 2722 },
            { id: 3, x: 2030, y: 3025, w: 250, h: 175, fl: '#544638', lbl: 'NHÀ 3 • NHÀ PHỐ', lblY: 3188 },
            { id: 4, x: 2550, y: 3025, w: 255, h: 175, fl: '#3d454c', lbl: 'NHÀ 4 • GARA ĐÔ THỊ', lblY: 3188 }
        ];
        cqbHouses.forEach(h => {
            tCtx.fillStyle = h.fl; tCtx.fillRect(h.x, h.y, h.w, h.h);
            // Floor texture (hardwood planks for Nhà 3, concrete/tiles for others)
            tCtx.strokeStyle = h.id === 3 ? 'rgba(30, 18, 10, 0.25)' : 'rgba(255,255,255,0.06)'; tCtx.lineWidth = 1;
            if (h.id === 3) {
                for (let ty = h.y + 12; ty < h.y + h.h; ty += 12) { tCtx.beginPath(); tCtx.moveTo(h.x, ty); tCtx.lineTo(h.x + h.w, ty); tCtx.stroke(); }
            } else {
                for (let tx = h.x + 25; tx < h.x + h.w; tx += 25) { tCtx.beginPath(); tCtx.moveTo(tx, h.y); tCtx.lineTo(tx, h.y + h.h); tCtx.stroke(); }
                for (let ty = h.y + 25; ty < h.y + h.h; ty += 25) { tCtx.beginPath(); tCtx.moveTo(h.x, ty); tCtx.lineTo(h.x + h.w, ty); tCtx.stroke(); }
            }

            // Detailed CQB Interior Tactical Furniture & Props
            if (h.id === 1) {
                // Killing House: rubber tire bullet-trap lining + wooden tactical cover crates + room numbers
                tCtx.fillStyle = '#1c1917';
                for (let ty = h.y + 26; ty <= h.y + h.h - 22; ty += 20) {
                    tCtx.beginPath(); tCtx.arc(h.x + 12, ty, 6.5, 0, Math.PI * 2); tCtx.fill();
                }
                tCtx.fillStyle = '#78502e'; tCtx.strokeStyle = '#2d1c0e'; tCtx.lineWidth = 1.2;
                tCtx.fillRect(h.x + 42, h.y + 126, 26, 20); tCtx.strokeRect(h.x + 42, h.y + 126, 26, 20);
                tCtx.fillRect(h.x + 178, h.y + 42, 24, 24); tCtx.strokeRect(h.x + 178, h.y + 42, 24, 24);
                tCtx.fillStyle = 'rgba(254, 240, 138, 0.35)'; tCtx.font = 'bold 11px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
                tCtx.fillText('1A', h.x + 65, h.y + 168); tCtx.fillText('1B', h.x + 195, h.y + 168);
            } else if (h.id === 2) {
                // Tòa Hành Chính: Conference table with tactical map, office desks & filing cabinets
                tCtx.fillStyle = '#6b4226'; tCtx.strokeStyle = '#2d190c'; tCtx.lineWidth = 1.4;
                tCtx.fillRect(h.x + 34, h.y + 112, 68, 34); tCtx.strokeRect(h.x + 34, h.y + 112, 68, 34); // Conference table
                tCtx.fillStyle = '#e2e8f0'; tCtx.fillRect(h.x + 52, h.y + 120, 32, 18); // Map on table
                tCtx.fillStyle = '#5c4028'; tCtx.fillRect(h.x + 176, h.y + 118, 48, 22); tCtx.strokeRect(h.x + 176, h.y + 118, 48, 22); // Desk
                tCtx.fillStyle = '#64748b'; tCtx.fillRect(h.x + 236, h.y + 32, 16, 44); // Filing cabinets
            } else if (h.id === 3) {
                // Nhà Phố: Sofa, coffee table, kitchen counter & dining table
                tCtx.fillStyle = '#334155'; tCtx.fillRect(h.x + 24, h.y + 24, 54, 16); // Sofa
                tCtx.fillStyle = '#78502e'; tCtx.fillRect(h.x + 36, h.y + 48, 30, 16); // Coffee table
                tCtx.fillStyle = '#94a3b8'; tCtx.fillRect(h.x + 176, h.y + 22, 56, 18); // Kitchen counter
                tCtx.fillStyle = '#1e293b'; tCtx.beginPath(); tCtx.arc(h.x + 192, h.y + 31, 4, 0, Math.PI * 2); tCtx.arc(h.x + 206, h.y + 31, 4, 0, Math.PI * 2); tCtx.fill();
                tCtx.fillStyle = '#6b4226'; tCtx.fillRect(h.x + 162, h.y + 116, 46, 26); // Dining table
            } else if (h.id === 4) {
                // Gara Đô Thị: Oil stain, yellow repair bay lines, tool workbench & stacked tires
                tCtx.strokeStyle = 'rgba(250, 204, 21, 0.35)'; tCtx.lineWidth = 2; tCtx.setLineDash([8, 6]);
                tCtx.strokeRect(h.x + 42, h.y + 44, 130, 86); tCtx.setLineDash([]);
                tCtx.fillStyle = 'rgba(15, 23, 42, 0.45)'; tCtx.beginPath(); tCtx.ellipse(h.x + 106, h.y + 88, 32, 16, 0.2, 0, Math.PI * 2); tCtx.fill();
                tCtx.fillStyle = '#991b1b'; tCtx.fillRect(h.x + 218, h.y + 34, 24, 64); // Red tool workbench
                tCtx.fillStyle = '#1c1917';
                [122, 140].forEach(ty => { tCtx.beginPath(); tCtx.arc(h.x + 228, h.y + ty, 8, 0, Math.PI * 2); tCtx.fill(); });
            }

            // Clean non-overlapping house badge
            tCtx.fillStyle = 'rgba(15, 23, 42, 0.78)'; tCtx.fillRect(h.x + h.w / 2 - 76, h.lblY - 11, 152, 15);
            tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(h.lbl, h.x + h.w / 2, h.lblY);
        });

        tCtx.restore();

        // 16) TRẠM CẤP PHÁT VŨ KHÍ & QUÂN KHÍ DÃ CHIẾN TB1 (x:505..775, y:2760..2955)
        if (m.tb1FieldArmory) {
            const fa = m.tb1FieldArmory;
            tCtx.save();
            // Compacted concrete & earth depot floor
            tCtx.fillStyle = '#333b35'; tCtx.fillRect(512, 2766, 256, 182);
            tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 2; tCtx.strokeRect(512, 2766, 256, 182);
            // Sandbag protective wall arcs wrapping North, West, East & South flanking gate
            tCtx.fillStyle = '#6b5f4a'; tCtx.strokeStyle = '#29251c'; tCtx.lineWidth = 1.5;
            for (let sx = 524; sx <= 756; sx += 22) {
                tCtx.beginPath(); tCtx.ellipse(sx, 2770, 11, 6, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            }
            for (let sy = 2786; sy <= 2934; sy += 22) {
                tCtx.beginPath(); tCtx.ellipse(516, sy, 6, 11, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
                tCtx.beginPath(); tCtx.ellipse(764, sy, 6, 11, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            }
            [536, 558, 580, 700, 722, 744].forEach(sx => {
                tCtx.beginPath(); tCtx.ellipse(sx, 2944, 11, 6, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            });
            // Wooden rifle crates, ammo boxes, weapon rack & spare AT tubes inside compound
            [[542, 2796, 56, 30, '#4d6b2b'], [542, 2838, 56, 30, '#6b4f2b'], [542, 2880, 56, 26, '#3f5235'],
             [682, 2796, 56, 30, '#4d6b2b'], [682, 2838, 56, 30, '#6b4f2b'], [682, 2880, 56, 26, '#3f5235']].forEach(([cx, cy, cw, ch, col]) => {
                tCtx.fillStyle = col; tCtx.fillRect(cx, cy, cw, ch);
                tCtx.strokeStyle = '#1c1917'; tCtx.lineWidth = 1.6; tCtx.strokeRect(cx, cy, cw, ch);
                tCtx.strokeStyle = 'rgba(254, 240, 138, 0.35)'; tCtx.lineWidth = 1;
                tCtx.beginPath(); tCtx.moveTo(cx + 4, cy + ch / 2); tCtx.lineTo(cx + cw - 4, cy + ch / 2); tCtx.stroke();
            });
            // Central weapon issue counter / rack table
            tCtx.fillStyle = '#1e293b'; tCtx.fillRect(610, 2852, 60, 42);
            tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 1.8; tCtx.strokeRect(610, 2852, 60, 42);
            // Overhead Anti-UAV Camouflage Net Canopy (Lưới ngụy trang chống UAV) stretched over the armory!
            tCtx.fillStyle = 'rgba(54, 78, 42, 0.44)'; tCtx.fillRect(520, 2776, 240, 154);
            tCtx.strokeStyle = 'rgba(20, 32, 16, 0.35)'; tCtx.lineWidth = 1;
            for (let gx = 520; gx <= 760; gx += 16) { tCtx.beginPath(); tCtx.moveTo(gx, 2776); tCtx.lineTo(gx, 2930); tCtx.stroke(); }
            for (let gy = 2776; gy <= 2930; gy += 16) { tCtx.beginPath(); tCtx.moveTo(520, gy); tCtx.lineTo(760, gy); tCtx.stroke(); }
            tCtx.strokeStyle = '#a3e635'; tCtx.lineWidth = 2; tCtx.strokeRect(520, 2776, 240, 154);
            // Corner guy-ropes anchoring anti-UAV camo net
            tCtx.strokeStyle = '#d6d3d1'; tCtx.lineWidth = 1.4;
            [[520,2776,502,2758],[760,2776,778,2758],[520,2930,502,2948],[760,2930,778,2948]].forEach(([x1,y1,x2,y2]) => {
                tCtx.beginPath(); tCtx.moveTo(x1,y1); tCtx.lineTo(x2,y2); tCtx.stroke();
            });
            tCtx.fillStyle = 'rgba(15, 23, 42, 0.82)';
            tCtx.fillRect(450, 2710, 380, 20);
            tCtx.strokeStyle = 'rgba(250, 204, 21, 0.5)'; tCtx.lineWidth = 1;
            tCtx.strokeRect(450, 2710, 380, 20);
            tCtx.fillStyle = '#fef08a'; tCtx.font = '900 11px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            m._camoNets = m._camoNets || []; m._camoNets.push({ x: 520, y: 2774, w: 240, h: 166 });
            tCtx.fillText('🔫 TRẠM CẤP PHÁT VŨ KHÍ & ĐẠN DƯỢC (LƯỚI CHỐNG UAV)', 640, 2724);
            tCtx.restore();
        }

        // 17) KHU TRƯNG BÀY & KỸ THUẬT UAV TB1 (Góc Đông Bắc Khu A: x:825..1318, y:2720..3022 — Heron, MQ-9 & UAV Viettel)
        tCtx.save();
        // Dark tarmac exhibition apron & yellow perimeter markings
        tCtx.fillStyle = '#2b323a'; tCtx.fillRect(825, 2720, 493, 302);
        tCtx.strokeStyle = 'rgba(250, 204, 21, 0.52)'; tCtx.lineWidth = 2; tCtx.setLineDash([10, 6]);
        tCtx.strokeRect(825, 2720, 493, 302); tCtx.setLineDash([]);
        // Header banner pill
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.85)'; tCtx.fillRect(866, 2726, 412, 19);
        tCtx.strokeStyle = 'rgba(56, 189, 248, 0.55)'; tCtx.lineWidth = 1; tCtx.strokeRect(866, 2726, 412, 19);
        tCtx.fillStyle = '#7dd3fc'; tCtx.font = '900 10.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('✈️🚀 TRƯNG BÀY UAV & TÊN LỬA BỜ VCM-B (RÊ CHUỘT XEM THÔNG SỐ)', 1072, 2739);

        // Helper for subtle Vietnam Air Force red-star roundel on Viettel UAVs
        const drawVpaStar = (sx, sy, r) => {
            tCtx.fillStyle = '#dc2626'; tCtx.beginPath(); tCtx.arc(sx, sy, r, 0, Math.PI * 2); tCtx.fill();
            tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 0.8; tCtx.stroke();
            tCtx.fillStyle = '#facc15'; tCtx.beginPath(); tCtx.arc(sx, sy, r * 0.42, 0, Math.PI * 2); tCtx.fill();
        };
        // Helper for painted UAV bay box
        const drawUavBay = (bx, by, bw, bh, title, sub) => {
            tCtx.fillStyle = 'rgba(15, 23, 42, 0.36)'; tCtx.fillRect(bx, by, bw, bh);
            tCtx.strokeStyle = 'rgba(148, 163, 184, 0.35)'; tCtx.lineWidth = 1.2; tCtx.strokeRect(bx, by, bw, bh);
            tCtx.fillStyle = '#fde68a'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(title, bx + bw / 2, by + bh - 14);
            tCtx.fillStyle = '#94a3b8'; tCtx.font = '8.5px "JetBrains Mono", monospace';
            tCtx.fillText(sub, bx + bw / 2, by + bh - 4);
        };

        // --- ROW 1: LARGE MALE UAVs ---
        // 1) IAI HERON 1 (cx:907, cy:2812) — Twin-boom, high-aspect straight wing
        drawUavBay(836, 2752, 148, 122, 'IAI HERON 1', 'Trinh sát MALE');
        tCtx.save(); tCtx.translate(910, 2806);
        // Main straight wing
        tCtx.fillStyle = '#cbd5e1'; tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 1.2;
        tCtx.fillRect(-58, -5, 116, 10); tCtx.strokeRect(-58, -5, 116, 10);
        // Twin tail booms + rear stabilizer
        tCtx.fillStyle = '#94a3b8';
        tCtx.fillRect(-16, 2, 3.5, 32); tCtx.fillRect(12.5, 2, 3.5, 32);
        tCtx.fillRect(-19, 30, 38, 5); tCtx.strokeRect(-19, 30, 38, 5);
        // Central fuselage pod + EO/IR turret
        tCtx.fillStyle = '#e2e8f0';
        tCtx.beginPath(); tCtx.ellipse(0, -4, 6.5, 24, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = '#0f172a'; tCtx.beginPath(); tCtx.arc(0, -16, 3.2, 0, Math.PI * 2); tCtx.fill();
        tCtx.restore();

        // 2) MQ-9 REAPER (cx:1072, cy:2812) — Swept tapered wing, 4 pylons, V-tail
        drawUavBay(994, 2752, 156, 122, 'MQ-9 REAPER', 'Trinh sát & Tấn công');
        tCtx.save(); tCtx.translate(1072, 2806);
        // Long tapered swept wings
        tCtx.fillStyle = '#94a3b8'; tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 1.2;
        tCtx.beginPath();
        tCtx.moveTo(-64, 4); tCtx.lineTo(-6, -6); tCtx.lineTo(6, -6); tCtx.lineTo(64, 4);
        tCtx.lineTo(62, 10); tCtx.lineTo(6, 5); tCtx.lineTo(-6, 5); tCtx.lineTo(-62, 10);
        tCtx.closePath(); tCtx.fill(); tCtx.stroke();
        // 4 underwing Hellfire/GBU pylons
        tCtx.fillStyle = '#475569';
        [-32, -18, 18, 32].forEach(px => { tCtx.fillRect(px - 1.5, -2, 3, 12); });
        // Slender fuselage + SATCOM nose + distinctive V-tail
        tCtx.fillStyle = '#cbd5e1';
        tCtx.beginPath(); tCtx.ellipse(0, 2, 5.5, 32, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        tCtx.beginPath(); tCtx.moveTo(-2, 26); tCtx.lineTo(-19, 36); tCtx.lineTo(-15, 39); tCtx.lineTo(0, 31); tCtx.lineTo(15, 39); tCtx.lineTo(19, 36); tCtx.lineTo(2, 26); tCtx.closePath();
        tCtx.fillStyle = '#94a3b8'; tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = '#0f172a'; tCtx.beginPath(); tCtx.arc(0, -21, 3, 0, Math.PI * 2); tCtx.fill();
        tCtx.restore();

        // 3) VIETTEL VU-MALE (cx:1234, cy:2812) — Vietnam's flagship twin-boom MALE UAV
        drawUavBay(1160, 2752, 148, 122, 'VIETTEL VU-MALE', 'UAV Chiến lược VN');
        tCtx.save(); tCtx.translate(1234, 2806);
        tCtx.fillStyle = '#a8b5a2'; tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 1.2;
        // High-aspect straight wing with angled tips
        tCtx.beginPath();
        tCtx.moveTo(-60, 1); tCtx.lineTo(-52, -5); tCtx.lineTo(52, -5); tCtx.lineTo(60, 1);
        tCtx.lineTo(58, 6); tCtx.lineTo(-58, 6); tCtx.closePath(); tCtx.fill(); tCtx.stroke();
        // Twin booms + inverted-V tail bar
        tCtx.fillStyle = '#64748b';
        tCtx.fillRect(-15, 3, 3.5, 30); tCtx.fillRect(11.5, 3, 3.5, 30);
        tCtx.fillStyle = '#94a3b8'; tCtx.fillRect(-18, 29, 36, 5); tCtx.strokeRect(-18, 29, 36, 5);
        // Tactical fuselage pod + EO/IR sensor + VPA roundels
        tCtx.fillStyle = '#cbd5e1';
        tCtx.beginPath(); tCtx.ellipse(0, -3, 6.5, 25, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = '#0f172a'; tCtx.beginPath(); tCtx.arc(0, -17, 3.2, 0, Math.PI * 2); tCtx.fill();
        drawVpaStar(-34, 0, 3.6); drawVpaStar(34, 0, 3.6);
        tCtx.restore();

        // --- ROW 2: VIETTEL TACTICAL UAVs & GROUND CONTROL STATION ---
        // 4) VIETTEL VU-R70 (cx:904, cy:2948)
        drawUavBay(836, 2886, 136, 124, 'VIETTEL VU-R70', 'Trinh sát Tầm trung');
        tCtx.save(); tCtx.translate(904, 2940);
        tCtx.fillStyle = '#94a3b8'; tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 1.1;
        tCtx.fillRect(-42, -4, 84, 8); tCtx.strokeRect(-42, -4, 84, 8);
        tCtx.fillStyle = '#475569';
        tCtx.fillRect(-11, 2, 2.8, 24); tCtx.fillRect(8.2, 2, 2.8, 24);
        tCtx.fillRect(-13, 23, 26, 4);
        tCtx.fillStyle = '#cbd5e1';
        tCtx.beginPath(); tCtx.ellipse(0, -2, 5, 19, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        drawVpaStar(-24, 0, 3.2); drawVpaStar(24, 0, 3.2);
        tCtx.restore();

        // 5) VIETTEL VU-C2 Loitering Munition on Launch Rail (cx:1048, cy:2948)
        drawUavBay(982, 2886, 132, 124, 'VIETTEL VU-C2', 'UAV Cảm tử / Bệ phóng');
        tCtx.save(); tCtx.translate(1048, 2940);
        // Olive launch rail catapult frame
        tCtx.fillStyle = '#3f523a'; tCtx.strokeStyle = '#142014'; tCtx.lineWidth = 1.2;
        tCtx.fillRect(-14, -26, 28, 52); tCtx.strokeRect(-14, -26, 28, 52);
        tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 2;
        tCtx.beginPath(); tCtx.moveTo(-6, -24); tCtx.lineTo(-6, 24); tCtx.moveTo(6, -24); tCtx.lineTo(6, 24); tCtx.stroke();
        // Compact swept-wing VU-C2 airframe on rail
        tCtx.fillStyle = '#64748b'; tCtx.strokeStyle = '#0f172a'; tCtx.lineWidth = 1.1;
        tCtx.beginPath(); tCtx.moveTo(0, -20); tCtx.lineTo(-26, 8); tCtx.lineTo(-20, 12); tCtx.lineTo(0, -2); tCtx.lineTo(20, 12); tCtx.lineTo(26, 8); tCtx.closePath();
        tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = '#4d5d3f'; tCtx.fillRect(-3.5, -22, 7, 36);
        tCtx.fillStyle = '#dc2626'; tCtx.beginPath(); tCtx.arc(0, -22, 3.2, 0, Math.PI * 2); tCtx.fill();
        tCtx.restore();

        // 6) TỔ HỢP TÊN LỬA ĐẤT ĐỐI BIỂN VCM-B (VIETTEL • TẦM BẮN 1000km • 4 ỐNG PHÓNG 8×8)
        drawUavBay(1124, 2886, 184, 124, '🚀 TỔ HỢP VCM-B (VIETTEL)', 'Đất đối biển • Tầm bắn 1000km');
        tCtx.save(); tCtx.translate(1212, 2938);
        // 8x8 heavy tactical TEL chassis (Kamaz/Viettel olive green)
        tCtx.fillStyle = '#364930'; tCtx.strokeStyle = '#142014'; tCtx.lineWidth = 1.6;
        tCtx.fillRect(-68, -20, 108, 40); tCtx.strokeRect(-68, -20, 108, 40);
        // Armored forward cab
        tCtx.fillStyle = '#445a3d'; tCtx.fillRect(40, -17, 22, 34); tCtx.strokeRect(40, -17, 22, 34);
        tCtx.fillStyle = '#0f172a'; tCtx.fillRect(54, -13, 5, 26); // Windshield
        // 4 Heavy Cylindrical VCM-B Missile Launch Canisters (2×2 twin banks)
        [-14, -5, 5, 14].forEach((cy) => {
            tCtx.fillStyle = '#556b45'; tCtx.strokeStyle = '#1f2916'; tCtx.lineWidth = 1.1;
            tCtx.fillRect(-64, cy - 3.6, 86, 7.2); tCtx.strokeRect(-64, cy - 3.6, 86, 7.2);
            // Nose cap & yellow tactical band
            tCtx.fillStyle = '#facc15'; tCtx.fillRect(10, cy - 3.6, 4, 7.2);
            tCtx.fillStyle = '#dc2626'; tCtx.fillRect(20, cy - 2.8, 3.5, 5.6);
        });
        // VPA Red-Star emblem on launcher deck
        drawVpaStar(-22, 0, 4.2);
        // Compact coastal radar / datalink dish beside launcher
        tCtx.fillStyle = '#e2e8f0'; tCtx.strokeStyle = '#0284c7'; tCtx.lineWidth = 1.6;
        tCtx.beginPath(); tCtx.arc(76, -12, 11, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = '#38bdf8'; tCtx.beginPath(); tCtx.arc(76, -12, 3.2, 0, Math.PI * 2); tCtx.fill();
        tCtx.restore();
        tCtx.restore();

        // 18) KHU CẮM TRẠI, CÂU CÁ & QUÁN CÀ PHÊ DÃ CHIẾN NGỤY TRANG (Phía Đông Khu E, sát Sông Lục Nam: x:2420..3135, y:400..900)
        tCtx.save();
        // Compacted grassy-earth campground clearing
        tCtx.fillStyle = 'rgba(72, 92, 54, 0.48)'; tCtx.fillRect(2432, 412, 542, 476);
        // Sandbag defensive perimeter wall inside the barbed wire (North, South, West flanking gate)
        const drawCampBag = (bx, by, rot) => {
            tCtx.save(); tCtx.translate(bx, by); tCtx.rotate(rot);
            tCtx.fillStyle = '#7c684c'; tCtx.strokeStyle = '#2e2418'; tCtx.lineWidth = 1.1;
            tCtx.beginPath(); tCtx.ellipse(0, 0, 10, 5.2, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.restore();
        };
        for (let sx = 2445; sx <= 2955; sx += 22) { drawCampBag(sx, 416, 0); drawCampBag(sx, 884, 0); }
        for (let sy = 434; sy <= 594; sy += 22) { drawCampBag(2438, sy, Math.PI / 2); }
        for (let sy = 706; sy <= 868; sy += 22) { drawCampBag(2438, sy, Math.PI / 2); }

        // Wooden Fishing Pier jutting into Sông Lục Nam (x:2935..3135, y:608..692)
        tCtx.fillStyle = '#6b4c2e'; tCtx.strokeStyle = '#2b1d10'; tCtx.lineWidth = 2;
        tCtx.fillRect(2935, 616, 196, 68); tCtx.strokeRect(2935, 616, 196, 68);
        tCtx.strokeStyle = 'rgba(43, 29, 16, 0.55)'; tCtx.lineWidth = 1.3;
        for (let px = 2948; px <= 3122; px += 12) {
            tCtx.beginPath(); tCtx.moveTo(px, 617); tCtx.lineTo(px, 683); tCtx.stroke();
        }
        // Pier posts, fishing rods & subtle water ripples
        [2955, 3015, 3075, 3124].forEach(px => {
            tCtx.fillStyle = '#3f2a17';
            tCtx.beginPath(); tCtx.arc(px, 618, 4, 0, Math.PI * 2); tCtx.arc(px, 682, 4, 0, Math.PI * 2); tCtx.fill();
        });
        tCtx.strokeStyle = '#e2e8f0'; tCtx.lineWidth = 1.4;
        tCtx.beginPath(); tCtx.moveTo(3115, 634); tCtx.lineTo(3155, 615); tCtx.moveTo(3118, 666); tCtx.lineTo(3158, 684); tCtx.stroke();
        tCtx.strokeStyle = 'rgba(186, 230, 253, 0.55)'; tCtx.lineWidth = 1.2;
        tCtx.beginPath(); tCtx.arc(3160, 614, 7, 0, Math.PI * 2); tCtx.arc(3163, 686, 8, 0, Math.PI * 2); tCtx.stroke();
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.78)'; tCtx.fillRect(2946, 594, 152, 16);
        tCtx.fillStyle = '#bae6fd'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🎣 BẾN CÂU CÁ SÔNG LỤC NAM', 3022, 605);

        // Quán Cà Phê Dã Chiến Ngụy Trang (x:2480..2710, y:445..585)
        tCtx.fillStyle = '#5c432c'; tCtx.strokeStyle = '#2d1e12'; tCtx.lineWidth = 2;
        tCtx.fillRect(2485, 452, 220, 126); tCtx.strokeRect(2485, 452, 220, 126);
        // Coffee counter bar + espresso/phin station
        tCtx.fillStyle = '#3e2716'; tCtx.fillRect(2498, 464, 130, 26);
        tCtx.strokeStyle = '#d97706'; tCtx.lineWidth = 1.2; tCtx.strokeRect(2498, 464, 130, 26);
        // 3 Rustic café tables with warm lantern center
        [[2525, 535], [2595, 535], [2665, 535]].forEach(([tx, ty]) => {
            tCtx.fillStyle = '#78502e'; tCtx.strokeStyle = '#2b1a0e'; tCtx.lineWidth = 1.2;
            tCtx.beginPath(); tCtx.arc(tx, ty, 14, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.fillStyle = '#fbbf24'; tCtx.beginPath(); tCtx.arc(tx, ty, 3, 0, Math.PI * 2); tCtx.fill();
        });
        // Overhead Anti-UAV Camouflage Netting over Coffee Shop
        tCtx.fillStyle = 'rgba(63, 88, 42, 0.44)'; tCtx.strokeStyle = 'rgba(132, 204, 22, 0.65)'; tCtx.lineWidth = 1.8;
        tCtx.fillRect(2474, 442, 242, 146); tCtx.strokeRect(2474, 442, 242, 146);
        tCtx.strokeStyle = 'rgba(20, 40, 18, 0.42)'; tCtx.lineWidth = 1;
        for (let gx = 2492; gx < 2714; gx += 20) { tCtx.beginPath(); tCtx.moveTo(gx, 442); tCtx.lineTo(gx, 588); tCtx.stroke(); }
        for (let gy = 460; gy < 588; gy += 20) { tCtx.beginPath(); tCtx.moveTo(2474, gy); tCtx.lineTo(2716, gy); tCtx.stroke(); }
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.84)'; tCtx.fillRect(2486, 424, 218, 17);
        tCtx.fillStyle = '#fde68a'; tCtx.font = 'bold 10px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        m._camoNets = m._camoNets || []; m._camoNets.push({ x: 2474, y: 442, w: 242, h: 146 });
        tCtx.fillText('☕ CÀ PHÊ DÃ CHIẾN (LƯỚI NGỤY TRANG)', 2595, 436);

        // Khu Cắm Trại (3 Olive Tents + Campfire Ring + Camo Net Shelter: x:2485..2885, y:695..860)
        [[2525, 755], [2645, 795], [2775, 755]].forEach(([tx, ty]) => {
            // Tent footprint + ridge line
            tCtx.fillStyle = '#4c5f36'; tCtx.strokeStyle = '#1e2b14'; tCtx.lineWidth = 1.8;
            tCtx.fillRect(tx - 34, ty - 22, 68, 44); tCtx.strokeRect(tx - 34, ty - 22, 68, 44);
            tCtx.strokeStyle = '#a3e635'; tCtx.lineWidth = 1.2;
            tCtx.beginPath(); tCtx.moveTo(tx - 34, ty); tCtx.lineTo(tx + 34, ty); tCtx.stroke();
            // Camo netting patch draped over tent roof
            tCtx.fillStyle = 'rgba(54, 78, 36, 0.36)';
            tCtx.fillRect(tx - 40, ty - 26, 80, 52);
        });
        // Central stone campfire ring with warm ember glow + log benches
        tCtx.fillStyle = 'rgba(251, 146, 60, 0.25)'; tCtx.beginPath(); tCtx.arc(2645, 725, 26, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#44403c'; tCtx.beginPath(); tCtx.arc(2645, 725, 13, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#f97316'; tCtx.beginPath(); tCtx.arc(2645, 725, 7, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#fde047'; tCtx.beginPath(); tCtx.arc(2645, 725, 3.2, 0, Math.PI * 2); tCtx.fill();
        // Banner for Camping Zone
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.82)'; tCtx.fillRect(2530, 856, 260, 17);
        tCtx.fillStyle = '#86efac'; tCtx.font = 'bold 10px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🏕️ KHU CẮM TRẠI & NGHỈ NGƠI VEN SÔNG', 2660, 868);
        tCtx.restore();

        // 19) GIA CỐ AN TOÀN TRƯỜNG BẮN BỘ BINH (Phía Nam Khu E: x:220..1450, y:1685..2460)
        tCtx.save();
        // Northern heavy earthen & sandbag bullet-trap backstop berm (Ụ chắn đạn Bắc)
        tCtx.fillStyle = '#5c4732'; tCtx.strokeStyle = '#332517'; tCtx.lineWidth = 2.5;
        tCtx.fillRect(245, 1702, 1180, 44); tCtx.strokeRect(245, 1702, 1180, 44);
        tCtx.fillStyle = '#735a40'; tCtx.fillRect(260, 1712, 1150, 22);
        // Sandbags reinforcing the backstop berm & side safety berms
        for (let sx = 262; sx <= 1412; sx += 26) {
            tCtx.fillStyle = (sx % 52 === 0) ? '#8b7355' : '#766146'; tCtx.strokeStyle = '#332618'; tCtx.lineWidth = 1;
            tCtx.beginPath(); tCtx.ellipse(sx, 1748, 11, 5, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        }
        for (let sy = 1765; sy <= 2430; sy += 28) {
            tCtx.fillStyle = '#786247'; tCtx.strokeStyle = '#332618'; tCtx.lineWidth = 1;
            tCtx.beginPath(); tCtx.ellipse(238, sy, 5.5, 11, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.beginPath(); tCtx.ellipse(1432, sy, 5.5, 11, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        }
        // Distance range marker lines (100m, 200m, 300m) & lane dividers
        tCtx.strokeStyle = 'rgba(255, 255, 255, 0.16)'; tCtx.lineWidth = 1.5; tCtx.setLineDash([12, 10]);
        [1920, 2120, 2320].forEach((ly, i) => {
            tCtx.beginPath(); tCtx.moveTo(255, ly); tCtx.lineTo(1415, ly); tCtx.stroke();
            tCtx.fillStyle = 'rgba(254, 240, 138, 0.55)'; tCtx.font = 'bold 10px "JetBrains Mono", monospace'; tCtx.textAlign = 'left';
            tCtx.fillText(['300m', '200m', '100m'][i], 262, ly - 5);
        });
        tCtx.setLineDash([]);
        // 5 Sandbag Firing Bays along South firing line (y:2375) — with camo-draped firing rests on active training bays!
        [420, 600, 820, 1080, 1320].forEach((fx, idx) => {
            tCtx.fillStyle = 'rgba(30, 41, 59, 0.45)'; tCtx.fillRect(fx - 46, 2362, 92, 54);
            tCtx.strokeStyle = 'rgba(250, 204, 21, 0.42)'; tCtx.lineWidth = 1.4; tCtx.strokeRect(fx - 46, 2362, 92, 54);
            for (let bx = fx - 38; bx <= fx + 38; bx += 19) {
                tCtx.fillStyle = '#8b7355'; tCtx.strokeStyle = '#332618'; tCtx.lineWidth = 1;
                tCtx.beginPath(); tCtx.ellipse(bx, 2362, 9.5, 5, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            }
            // Camo tarp cloth draped over the sandbag firing rest (Bệ #1, #2, #4, #5 — leaving Bệ #3 open for player!)
            if (idx !== 2) {
                tCtx.fillStyle = '#2d5a36'; tCtx.strokeStyle = '#14331b'; tCtx.lineWidth = 1.1;
                tCtx.beginPath(); tCtx.roundRect(fx - 34, 2356, 48, 13, 4); tCtx.fill(); tCtx.stroke();
                tCtx.fillStyle = '#1b3b22';
                tCtx.fillRect(fx - 26, 2358, 10, 5); tCtx.fillRect(fx - 6, 2361, 12, 6);
                tCtx.fillStyle = '#4d7c4a';
                tCtx.fillRect(fx - 14, 2357, 8, 4);
            }
            tCtx.fillStyle = '#fde68a'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(`BỆ BẮN #${idx + 1}`, fx, 2406);
        });
        // 3 Steel Target Rails for Moving Bia Số 4 Targets (150m y:2165, 250m y:1995, 300m y:1790)
        [2165, 1995, 1790].forEach(ry => {
            // Wooden crossties along steel track
            tCtx.fillStyle = '#4a3728';
            for (let tx = 344; tx <= 1236; tx += 22) {
                tCtx.fillRect(tx, ry + 7, 6, 10);
            }
            // Twin parallel steel rail tracks
            tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 2.2;
            tCtx.beginPath();
            tCtx.moveTo(340, ry + 9); tCtx.lineTo(1240, ry + 9);
            tCtx.moveTo(340, ry + 15); tCtx.lineTo(1240, ry + 15);
            tCtx.stroke();
            // Yellow-black electric motor pulley boxes at both rail ends
            [332, 1238].forEach(mx => {
                tCtx.fillStyle = '#334155'; tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 1.4;
                tCtx.fillRect(mx, ry + 4, 14, 16); tCtx.strokeRect(mx, ry + 4, 14, 16);
            });
        });
        // Upright Bia Số 4 Target Boards along 100m (y:2210) & 300m (y:1845) lanes!
        [420, 600, 820, 1080, 1320].forEach(bx => {
            drawBiaSo4Target(tCtx, bx, 2210, 0.92, false, 0.7);
            drawBiaSo4Target(tCtx, bx, 1845, 0.92, false, 0.7);
        });
        // Red safety flags at corners of the Infantry Range
        [[245, 1705], [1425, 1705], [245, 2445], [1425, 2445]].forEach(([fx, fy]) => {
            tCtx.fillStyle = '#dc2626';
            tCtx.beginPath(); tCtx.moveTo(fx, fy - 18); tCtx.lineTo(fx + 16, fy - 12); tCtx.lineTo(fx, fy - 6); tCtx.closePath(); tCtx.fill();
            tCtx.strokeStyle = '#e2e8f0'; tCtx.lineWidth = 1.8;
            tCtx.beginPath(); tCtx.moveTo(fx, fy - 18); tCtx.lineTo(fx, fy + 2); tCtx.stroke();
        });
        // Range Safety Officer Booth with Camo Net (SW corner of firing line)
        tCtx.fillStyle = 'rgba(63, 88, 42, 0.45)'; tCtx.strokeStyle = 'rgba(132, 204, 22, 0.65)'; tCtx.lineWidth = 1.6;
        tCtx.fillRect(256, 2350, 96, 76); tCtx.strokeRect(256, 2350, 96, 76);
        tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 9px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        m._camoNets = m._camoNets || []; m._camoNets.push({ x: 256, y: 2350, w: 96, h: 76 });
        tCtx.fillText('🚩 AN TOÀN BẮN', 304, 2392);
        tCtx.restore();

        // 20) NÚI ĐÁ CHẮN ĐẠN AN TOÀN & KHU TĂNG GIA SẢN XUẤT (VƯỜN RAU + AO CÁ) — Bắc Trường Bắn Bộ Binh (cx:790, cy:1375)
        tCtx.save();
        const hx = 790, hy = 1375, hrx = 525, hry = 208;
        // Layered natural rocky mountain contours acting as bullet-proof safety backstop
        [
            { s: 1.0, fill: '#3b4834', stroke: '#566549', lw: 3 },
            { s: 0.84, fill: '#4b5241', stroke: '#717a61', lw: 2.5 },
            { s: 0.68, fill: '#5b5e52', stroke: '#8c907e', lw: 2.2 },
            { s: 0.54, fill: '#47553b', stroke: '#788868', lw: 2 }
        ].forEach(ly => {
            tCtx.fillStyle = ly.fill; tCtx.strokeStyle = ly.stroke; tCtx.lineWidth = ly.lw;
            tCtx.beginPath(); tCtx.ellipse(hx, hy, hrx * ly.s, hry * ly.s, 0, 0, Math.PI * 2);
            tCtx.fill(); tCtx.stroke();
        });
        // Rugged weathered granite boulders & rocky cliff outcrops along the South & West slopes (blocking stray rounds)
        [
            [365, 1465, 34, 18, 0.25], [475, 1525, 42, 20, 0.12], [625, 1552, 48, 22, -0.05],
            [790, 1558, 52, 22, 0], [955, 1550, 46, 20, 0.08], [1105, 1518, 40, 19, -0.18],
            [1215, 1458, 32, 17, -0.32], [315, 1365, 28, 22, 0.4], [385, 1265, 34, 18, -0.22],
            [1175, 1268, 34, 18, 0.22]
        ].forEach(([rx, ry, rw, rh, rot]) => {
            tCtx.save(); tCtx.translate(rx, ry); tCtx.rotate(rot);
            tCtx.fillStyle = '#6b6d63'; tCtx.strokeStyle = '#3f413b'; tCtx.lineWidth = 1.6;
            tCtx.beginPath(); tCtx.ellipse(0, 0, rw, rh, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.fillStyle = 'rgba(203, 213, 225, 0.18)';
            tCtx.beginPath(); tCtx.ellipse(-rw * 0.22, -rh * 0.22, rw * 0.45, rh * 0.35, 0, 0, Math.PI * 2); tCtx.fill();
            tCtx.restore();
        });
        // Concrete hillside stairs ascending from the Eastern foot up to the plateau
        tCtx.save(); tCtx.translate(1155, 1375);
        tCtx.fillStyle = '#57534e'; tCtx.strokeStyle = '#292524'; tCtx.lineWidth = 1.5;
        tCtx.fillRect(-52, -18, 104, 36); tCtx.strokeRect(-52, -18, 104, 36);
        tCtx.strokeStyle = '#a8a29e'; tCtx.lineWidth = 1.4;
        for (let sx = -42; sx <= 42; sx += 12) {
            tCtx.beginPath(); tCtx.moveTo(sx, -16); tCtx.lineTo(sx, 16); tCtx.stroke();
        }
        tCtx.restore();

        // 2.5D KHU TĂNG GIA SẢN XUẤT QUÂN ĐỘI (Vườn rau sạch luống nổi + Giàn bầu bí tre trúc + Chòi nông cụ + Ao cá sen & Chòi câu 2.5D!)
        // Red-brick central walkway dividing Garden & Fish Pond
        tCtx.fillStyle = '#6e493a'; tCtx.fillRect(780, 1296, 20, 156);
        tCtx.strokeStyle = '#d6d3d1'; tCtx.lineWidth = 1.2; tCtx.strokeRect(780, 1296, 20, 156);

        // 1) VƯỜN RAU TĂNG GIA 2.5D (x:525..776, y:1300..1448)
        tCtx.fillStyle = 'rgba(0, 0, 0, 0.28)'; tCtx.fillRect(530, 1306, 248, 146);
        tCtx.fillStyle = '#473624'; tCtx.strokeStyle = '#a18862'; tCtx.lineWidth = 2;
        tCtx.fillRect(525, 1300, 248, 146); tCtx.strokeRect(525, 1300, 248, 146);
        // Bamboo fence posts framing the vegetable garden
        tCtx.fillStyle = '#d9b98b';
        for (let fx = 525; fx <= 773; fx += 31) {
            tCtx.beginPath(); tCtx.arc(fx, 1300, 2.6, 0, Math.PI * 2); tCtx.arc(fx, 1446, 2.6, 0, Math.PI * 2); tCtx.fill();
        }
        // 6 Raised 2.5D Vegetable Beds (4 leafy greens beds + 2 bamboo gourd/squash trellis beds!)
        for (let row = 0; row < 2; row++) {
            for (let col = 0; col < 3; col++) {
                const bx = 537 + col * 78;
                const by = 1312 + row * 64;
                // 2.5D raised soil mound shadow & shaded south soil rim
                tCtx.fillStyle = 'rgba(0, 0, 0, 0.34)'; tCtx.fillRect(bx + 3, by + 5, 66, 48);
                tCtx.fillStyle = '#291d12'; tCtx.fillRect(bx, by + 40, 66, 8);
                tCtx.fillStyle = '#3f2e1e'; tCtx.fillRect(bx, by, 66, 42);
                tCtx.strokeStyle = '#5c452d'; tCtx.lineWidth = 1; tCtx.strokeRect(bx, by, 66, 42);
                if (col === 2) {
                    // 2.5D Bamboo Gourd / Squash Trellis (Giàn bầu bí tre trúc!)
                    tCtx.fillStyle = 'rgba(22, 101, 52, 0.45)'; tCtx.fillRect(bx + 2, by + 2, 62, 38);
                    tCtx.strokeStyle = '#ca9e67'; tCtx.lineWidth = 1.6;
                    for (let tx = bx + 8; tx <= bx + 58; tx += 12) { tCtx.beginPath(); tCtx.moveTo(tx, by - 2); tCtx.lineTo(tx, by + 42); tCtx.stroke(); }
                    for (let ty = by + 6; ty <= by + 36; ty += 10) { tCtx.beginPath(); tCtx.moveTo(bx - 2, ty); tCtx.lineTo(bx + 68, ty); tCtx.stroke(); }
                    // Lush climbing vines & tiny yellow squash blossoms
                    [[bx+14,by+12],[bx+34,by+22],[bx+50,by+14],[bx+24,by+32],[bx+48,by+30]].forEach(([vx, vy], vi) => {
                        tCtx.fillStyle = '#4d7c0f'; tCtx.beginPath(); tCtx.arc(vx, vy, 5.2, 0, Math.PI * 2); tCtx.fill();
                        tCtx.fillStyle = (vi % 2 === 0) ? '#facc15' : '#84cc16';
                        tCtx.beginPath(); tCtx.arc(vx + 2, vy - 1, 2, 0, Math.PI * 2); tCtx.fill();
                    });
                } else {
                    // Lush rows of Cải xanh & Rau muống with 2.5D leaf highlight + shadow
                    for (let px = bx + 9; px <= bx + 57; px += 12) {
                        for (let py = by + 9; py <= by + 33; py += 12) {
                            tCtx.fillStyle = 'rgba(0,0,0,0.28)'; tCtx.beginPath(); tCtx.arc(px + 1.5, py + 2, 4.4, 0, Math.PI * 2); tCtx.fill();
                            tCtx.fillStyle = ((px + py) % 2 === 0) ? '#3f6212' : '#4d7c0f';
                            tCtx.beginPath(); tCtx.arc(px, py, 4.4, 0, Math.PI * 2); tCtx.fill();
                            tCtx.fillStyle = '#a3e635';
                            tCtx.beginPath(); tCtx.arc(px - 1.2, py - 1.2, 1.8, 0, Math.PI * 2); tCtx.fill();
                        }
                    }
                }
            }
        }
        // 2.5D Garden Tool Shed & Concrete Watering Tank (West edge of garden: x:476..518, y:1320..1422)
        tCtx.fillStyle = 'rgba(0,0,0,0.4)'; tCtx.fillRect(482, 1326, 38, 46);
        tCtx.fillStyle = '#9a3412'; tCtx.fillRect(476, 1320, 38, 22); // Sunlit roof half
        tCtx.fillStyle = '#5c1f0b'; tCtx.fillRect(476, 1342, 38, 20); // Shaded roof half
        tCtx.strokeStyle = '#fde68a'; tCtx.lineWidth = 1.4; tCtx.beginPath(); tCtx.moveTo(476, 1342); tCtx.lineTo(514, 1342); tCtx.stroke();
        // Concrete irrigation water basin with sparkling blue water
        tCtx.fillStyle = '#94a3b8'; tCtx.strokeStyle = '#334155'; tCtx.lineWidth = 1.6;
        tCtx.fillRect(480, 1380, 32, 36); tCtx.strokeRect(480, 1380, 32, 36);
        tCtx.fillStyle = '#0284c7'; tCtx.fillRect(484, 1384, 24, 28);
        tCtx.fillStyle = 'rgba(186,230,253,0.45)'; tCtx.fillRect(486, 1386, 10, 6);

        // 2) AO CÁ TĂNG GIA 2.5D (Right side of plateau: cx:932, cy:1375)
        // 2.5D Stepped stone & turf embankment with inner depth shadow
        tCtx.fillStyle = 'rgba(0,0,0,0.34)'; tCtx.beginPath(); tCtx.ellipse(936, 1380, 126, 73, 0, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#78664e'; tCtx.strokeStyle = '#3b3022'; tCtx.lineWidth = 2.2;
        tCtx.beginPath(); tCtx.ellipse(932, 1375, 124, 72, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        // Stone rim blocks around pond perimeter
        for (let i = 0; i < 28; i++) {
            const a = (i / 28) * Math.PI * 2;
            tCtx.fillStyle = (i % 2 === 0) ? '#9ca3af' : '#78716c';
            tCtx.beginPath(); tCtx.arc(932 + Math.cos(a) * 116, 1375 + Math.sin(a) * 65, 5, 0, Math.PI * 2); tCtx.fill();
        }
        // Deep radial pond water gradient (shallow sunlit turquoise rim -> deep emerald-navy center!)
        const pg = tCtx.createRadialGradient(918, 1364, 14, 932, 1375, 112);
        pg.addColorStop(0, '#0c4a6e');
        pg.addColorStop(0.55, '#155e75');
        pg.addColorStop(0.88, '#0e7490');
        pg.addColorStop(1, '#38bdf8');
        tCtx.fillStyle = pg;
        tCtx.beginPath(); tCtx.ellipse(932, 1375, 110, 60, 0, 0, Math.PI * 2); tCtx.fill();
        // Shaded inner bank lip (gives true recessed 2.5D pond depth!)
        tCtx.strokeStyle = 'rgba(15, 23, 42, 0.55)'; tCtx.lineWidth = 5;
        tCtx.beginPath(); tCtx.ellipse(932, 1375, 108, 58, 0, Math.PI * 1.05, Math.PI * 1.95); tCtx.stroke();
        // Swimming orange/silver carp silhouettes beneath surface + concentric ripples
        [[895, 1388, 0.4, '#f97316'], [948, 1354, -0.5, '#fb923c'], [918, 1368, 0.15, '#e2e8f0'], [962, 1392, -0.25, '#f59e0b']].forEach(([fx, fy, fa, fc]) => {
            tCtx.save(); tCtx.translate(fx, fy); tCtx.rotate(fa);
            tCtx.fillStyle = fc; tCtx.globalAlpha = 0.72;
            tCtx.beginPath(); tCtx.ellipse(0, 0, 6.5, 2.4, 0, 0, Math.PI * 2); tCtx.fill();
            tCtx.beginPath(); tCtx.moveTo(-6, 0); tCtx.lineTo(-10, -3); tCtx.lineTo(-10, 3); tCtx.closePath(); tCtx.fill();
            tCtx.restore();
        });
        // Lotus & lily pads with tiny pink lotus blossoms!
        [[864, 1350, true], [879, 1341, false], [854, 1364, false], [976, 1404, true], [992, 1396, false], [964, 1412, false]].forEach(([lx, ly, hasBloom]) => {
            tCtx.fillStyle = '#3f6212'; tCtx.beginPath(); tCtx.arc(lx, ly, 7.2, 0.25, Math.PI * 2 - 0.25); tCtx.lineTo(lx, ly); tCtx.closePath(); tCtx.fill();
            tCtx.fillStyle = '#65a30d'; tCtx.beginPath(); tCtx.arc(lx - 1, ly - 1, 4.2, 0.3, Math.PI * 2 - 0.3); tCtx.lineTo(lx - 1, ly - 1); tCtx.closePath(); tCtx.fill();
            if (hasBloom) {
                tCtx.fillStyle = '#f472b6'; tCtx.beginPath(); tCtx.arc(lx + 1, ly - 1, 3.2, 0, Math.PI * 2); tCtx.fill();
                tCtx.fillStyle = '#fef08a'; tCtx.beginPath(); tCtx.arc(lx + 1, ly - 1, 1.3, 0, Math.PI * 2); tCtx.fill();
            }
        });
        tCtx.strokeStyle = 'rgba(186, 230, 253, 0.5)'; tCtx.lineWidth = 1.1;
        tCtx.beginPath(); tCtx.arc(935, 1365, 9, 0, Math.PI * 2); tCtx.arc(902, 1394, 7, 0, Math.PI * 2); tCtx.stroke();
        // 2.5D Over-Water Wooden Gazebo & Feeding Pier (Chòi canh ao cá mái dốc 2.5D ở bờ Đông ao!)
        tCtx.fillStyle = 'rgba(0, 0, 0, 0.4)'; tCtx.fillRect(1018, 1356, 44, 42);
        tCtx.fillStyle = '#78502e'; tCtx.strokeStyle = '#2d1c0e'; tCtx.lineWidth = 1.4;
        tCtx.fillRect(1002, 1360, 44, 30); tCtx.strokeRect(1002, 1360, 44, 30); // Wooden deck over water
        // Gazebo 4-facet pitched roof (sunlit NW vs shaded SE)
        tCtx.fillStyle = '#a16207'; tCtx.beginPath(); tCtx.moveTo(1014, 1350); tCtx.lineTo(1056, 1350); tCtx.lineTo(1035, 1375); tCtx.closePath(); tCtx.fill();
        tCtx.fillStyle = '#713f12'; tCtx.beginPath(); tCtx.moveTo(1014, 1400); tCtx.lineTo(1056, 1400); tCtx.lineTo(1035, 1375); tCtx.closePath(); tCtx.fill();
        tCtx.fillStyle = '#854d0e'; tCtx.beginPath(); tCtx.moveTo(1014, 1350); tCtx.lineTo(1035, 1375); tCtx.lineTo(1014, 1400); tCtx.closePath(); tCtx.fill();
        tCtx.fillStyle = '#422006'; tCtx.beginPath(); tCtx.moveTo(1056, 1350); tCtx.lineTo(1035, 1375); tCtx.lineTo(1056, 1400); tCtx.closePath(); tCtx.fill();
        tCtx.strokeStyle = '#fde68a'; tCtx.lineWidth = 1.2; tCtx.strokeRect(1014, 1350, 42, 50);


        tCtx.fillStyle = 'rgba(15, 23, 42, 0.82)'; tCtx.fillRect(570, 1450, 164, 16);
        tCtx.fillStyle = '#86efac'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace';
        tCtx.fillText('🥬 VƯỜN RAU & GIÀN BẦU BÍ', 652, 1461);
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.82)'; tCtx.fillRect(855, 1450, 156, 16);
        tCtx.fillStyle = '#bae6fd';
        tCtx.fillText('🐟 AO CÁ SEN & CHÒI CÂU', 933, 1461);
        tCtx.restore();

        // 21) KHU BIỆT THỰ NGHỈ NGƠI CHỈ HUY TB1 (Phía Nam Khu B1: x:1855..2825, y:3575..3905 — 3 Biệt thự, Tường rào đá, Đài phun nước & Lính gác 24/7)
        tCtx.save();
        // Paved stone entry driveway connecting Đường Trường Khu B1 to Main Villa Gate
        tCtx.fillStyle = '#64748b'; tCtx.fillRect(2292, 3455, 96, 125);
        tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 2;
        tCtx.beginPath(); tCtx.moveTo(2292, 3455); tCtx.lineTo(2292, 3580); tCtx.moveTo(2388, 3455); tCtx.lineTo(2388, 3580); tCtx.stroke();
        // Manicured estate courtyard lawn & stone walkways
        tCtx.fillStyle = '#365432'; tCtx.fillRect(1855, 3575, 970, 330);
        // Cream stone courtyard driveway loop connecting all 3 villas
        tCtx.fillStyle = '#9ca3af'; tCtx.fillRect(1900, 3600, 880, 44);
        tCtx.fillRect(2296, 3575, 88, 70);
        // Ornate perimeter stone & wrought-iron fence wall (leaving North Main Gate open x:2292..2388)
        tCtx.strokeStyle = '#d6d3d1'; tCtx.lineWidth = 6;
        tCtx.beginPath();
        tCtx.moveTo(2292, 3575); tCtx.lineTo(1855, 3575); tCtx.lineTo(1855, 3905); tCtx.lineTo(2825, 3905); tCtx.lineTo(2825, 3575); tCtx.lineTo(2388, 3575);
        tCtx.stroke();
        tCtx.strokeStyle = '#334155'; tCtx.lineWidth = 2; tCtx.stroke();
        // Decorative stone wall pillars every ~80px
        tCtx.fillStyle = '#e7e5e4'; tCtx.strokeStyle = '#44403c'; tCtx.lineWidth = 1.4;
        for (let px = 1855; px <= 2825; px += 80) {
            if (px < 2285 || px > 2395) { tCtx.fillRect(px - 5, 3570, 10, 10); tCtx.strokeRect(px - 5, 3570, 10, 10); }
            tCtx.fillRect(px - 5, 3900, 10, 10); tCtx.strokeRect(px - 5, 3900, 10, 10);
        }
        for (let py = 3640; py <= 3850; py += 70) {
            tCtx.fillRect(1850, py - 5, 10, 10); tCtx.strokeRect(1850, py - 5, 10, 10);
            tCtx.fillRect(2820, py - 5, 10, 10); tCtx.strokeRect(2820, py - 5, 10, 10);
        }
        // Twin Brick Guardhouses flanking the Main Gate (24/7 Watch)
        [2256, 2398].forEach(gx => {
            tCtx.fillStyle = '#475569'; tCtx.strokeStyle = '#e2e8f0'; tCtx.lineWidth = 1.6;
            tCtx.fillRect(gx, 3558, 28, 28); tCtx.strokeRect(gx, 3558, 28, 28);
            tCtx.fillStyle = '#991b1b'; tCtx.fillRect(gx + 3, 3561, 22, 22);
        });
        // Stacked Sandbag Fortifications (Bao cát quanh 2 bốt gác Cổng Chính, 4 góc & dọc tường rào)
        const drawVillaBag = (bx, by, rot) => {
            tCtx.save(); tCtx.translate(bx, by); tCtx.rotate(rot);
            tCtx.fillStyle = '#8b7355'; tCtx.strokeStyle = '#2e2418'; tCtx.lineWidth = 1.1;
            tCtx.beginPath(); tCtx.ellipse(0, 0, 10, 5.2, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.restore();
        };
        // Sandbags along North wall & flanking gate guardhouses
        for (let sx = 1868; sx <= 2246; sx += 22) drawVillaBag(sx, 3566, 0);
        for (let sx = 2436; sx <= 2814; sx += 22) drawVillaBag(sx, 3566, 0);
        // Sandbags along South wall
        for (let sx = 1868; sx <= 2814; sx += 24) drawVillaBag(sx, 3913, 0);
        // Sandbags along West & East walls
        for (let sy = 3586; sy <= 3896; sy += 24) {
            drawVillaBag(1846, sy, Math.PI / 2);
            drawVillaBag(2834, sy, Math.PI / 2);
        }
        // Reinforced sandbag bunker arcs in front of both Gate Guardhouses
        for (let gx of [2254, 2426]) {
            drawVillaBag(gx - 10, 3548, 0.25); drawVillaBag(gx, 3545, 0); drawVillaBag(gx + 10, 3548, -0.25);
        }
        // Central Ornamental Fountain in Courtyard (2340, 3622)
        tCtx.fillStyle = '#cbd5e1'; tCtx.beginPath(); tCtx.arc(2340, 3622, 19, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#0284c7'; tCtx.beginPath(); tCtx.arc(2340, 3622, 14, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#e0f2fe'; tCtx.beginPath(); tCtx.arc(2340, 3622, 5, 0, Math.PI * 2); tCtx.fill();

        // Helper to draw a 2.5D French-Indochine Commander Villa (sunlit/shaded 4-facet terracotta roof + extruded cream facade & windows!)
        const drawVilla = (vx, vy, vw, vh, title, isMain = false) => {
            // Deep SE architectural drop shadow
            tCtx.fillStyle = 'rgba(0, 0, 0, 0.44)'; tCtx.fillRect(vx + 11, vy + 13, vw, vh);
            // Extruded cream plaster base + South veranda facade with dark arched windows
            tCtx.fillStyle = '#e7e0d0'; tCtx.strokeStyle = '#57534e'; tCtx.lineWidth = 2;
            tCtx.fillRect(vx, vy, vw, vh); tCtx.strokeRect(vx, vy, vw, vh);
            tCtx.fillStyle = '#b8ae99'; tCtx.fillRect(vx + 4, vy + vh - 14, vw - 8, 12);
            tCtx.fillStyle = '#1e293b';
            for (let wx = vx + 22; wx <= vx + vw - 34; wx += 36) tCtx.fillRect(wx, vy + vh - 10, 14, 6);
            // 2.5D 4-Facet Shaded Terracotta Roof (NW lit vs SE shaded!)
            const p = 10, rx = vx + p, ry = vy + p, rw = vw - p * 2, rh = vh - p * 2 - 10;
            const mx = rx + rw / 2, my = ry + rh / 2, rHalf = rw * 0.22;
            // North facet (sunlit)
            tCtx.fillStyle = isMain ? '#b91c1c' : '#c2410c';
            tCtx.beginPath(); tCtx.moveTo(rx, ry); tCtx.lineTo(rx + rw, ry); tCtx.lineTo(mx + rHalf, my); tCtx.lineTo(mx - rHalf, my); tCtx.closePath(); tCtx.fill();
            // South facet (shaded)
            tCtx.fillStyle = isMain ? '#6b1212' : '#6c240c';
            tCtx.beginPath(); tCtx.moveTo(rx, ry + rh); tCtx.lineTo(rx + rw, ry + rh); tCtx.lineTo(mx + rHalf, my); tCtx.lineTo(mx - rHalf, my); tCtx.closePath(); tCtx.fill();
            // West facet (warm lit)
            tCtx.fillStyle = isMain ? '#991b1b' : '#9a3412';
            tCtx.beginPath(); tCtx.moveTo(rx, ry); tCtx.lineTo(mx - rHalf, my); tCtx.lineTo(rx, ry + rh); tCtx.closePath(); tCtx.fill();
            // East facet (deep shadow)
            tCtx.fillStyle = isMain ? '#540e0e' : '#521a09';
            tCtx.beginPath(); tCtx.moveTo(rx + rw, ry); tCtx.lineTo(mx + rHalf, my); tCtx.lineTo(rx + rw, ry + rh); tCtx.closePath(); tCtx.fill();
            // Subtle tile texture lines
            tCtx.strokeStyle = 'rgba(0, 0, 0, 0.14)'; tCtx.lineWidth = 1;
            for (let tx = rx + 12; tx < rx + rw - 8; tx += 12) { tCtx.beginPath(); tCtx.moveTo(tx, ry + 2); tCtx.lineTo(tx, ry + rh - 2); tCtx.stroke(); }
            // Crisp ridge beam & eaves
            tCtx.strokeStyle = '#fde68a'; tCtx.lineWidth = 1.6; tCtx.strokeRect(rx, ry, rw, rh);
            tCtx.strokeStyle = '#fef3c7'; tCtx.lineWidth = 2.4;
            tCtx.beginPath(); tCtx.moveTo(mx - rHalf, my); tCtx.lineTo(mx + rHalf, my); tCtx.stroke();
            // Entrance steps on North portico
            tCtx.fillStyle = '#d6d3d1'; tCtx.fillRect(mx - 26, vy - 7, 52, 9);
            // Title label
            tCtx.fillStyle = 'rgba(15, 23, 42, 0.82)'; tCtx.fillRect(mx - 78, my - 9, 156, 18);
            tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 10px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(title, mx, my + 4);
        };
        drawVilla(1905, 3668, 240, 186, '🏛️ BIỆT THỰ CHỈ HUY #1', false);
        drawVilla(2205, 3658, 270, 206, '⭐ BIỆT THỰ TƯ LỆNH TB1', true);
        drawVilla(2535, 3668, 240, 186, '🏛️ BIỆT THỰ CHỈ HUY #2', false);

        // Estate sign banner at bottom of compound
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.86)'; tCtx.fillRect(2125, 3876, 430, 19);
        tCtx.fillStyle = '#fde68a'; tCtx.font = '900 10.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🏛️ KHU NHÀ NGHỈ NGƠI CHỈ HUY (BIỆT THỰ CÔNG VỤ • GÁC 24/7)', 2340, 3889);

        // Wood-fire warming braziers (Đống củi sưởi ấm) placed across training zones for night atmosphere
        [[2910, 690], [1635, 2965], [790, 2435], [2220, 2350], [2660, 2915], [5120, 3560], [5340, 2120]].forEach(([bx, by]) => {
            tCtx.fillStyle = '#44403c'; tCtx.beginPath(); tCtx.arc(bx, by, 10, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#ea580c'; tCtx.beginPath(); tCtx.arc(bx, by, 5.5, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#fde047'; tCtx.beginPath(); tCtx.arc(bx, by, 2.5, 0, Math.PI * 2); tCtx.fill();
        });
        tCtx.restore();

        // 22) ĐIỂM CÂU CÁ BỜ ĐÔNG SÔNG LỤC NAM (Nhánh đường mòn từ tuyến ven sông lên Khu F2: x:3295..3418, y:1358..1412)
        tCtx.save();
        // Compact earthen bank clearing + wooden dock jutting west into Sông Lục Nam
        tCtx.fillStyle = '#5c4b36'; tCtx.beginPath(); tCtx.ellipse(3416, 1385, 24, 34, 0, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#6b4c2e'; tCtx.strokeStyle = '#2b1d10'; tCtx.lineWidth = 1.8;
        tCtx.fillRect(3298, 1362, 118, 46); tCtx.strokeRect(3298, 1362, 118, 46);
        tCtx.strokeStyle = 'rgba(43, 29, 16, 0.55)'; tCtx.lineWidth = 1.2;
        for (let px = 3308; px <= 3408; px += 11) {
            tCtx.beginPath(); tCtx.moveTo(px, 1363); tCtx.lineTo(px, 1407); tCtx.stroke();
        }
        // Dock posts, bait bucket, fishing rod over water & ripples
        [3304, 3356, 3408].forEach(px => {
            tCtx.fillStyle = '#3f2a17';
            tCtx.beginPath(); tCtx.arc(px, 1364, 3.5, 0, Math.PI * 2); tCtx.arc(px, 1406, 3.5, 0, Math.PI * 2); tCtx.fill();
        });
        tCtx.fillStyle = '#0284c7'; tCtx.beginPath(); tCtx.arc(3336, 1394, 5, 0, Math.PI * 2); tCtx.fill(); // Bait bucket
        tCtx.strokeStyle = '#e2e8f0'; tCtx.lineWidth = 1.4;
        tCtx.beginPath(); tCtx.moveTo(3312, 1378); tCtx.lineTo(3272, 1364); tCtx.stroke(); // Fishing rod
        tCtx.strokeStyle = 'rgba(186, 230, 253, 0.6)'; tCtx.lineWidth = 1.2;
        tCtx.beginPath(); tCtx.arc(3268, 1363, 7, 0, Math.PI * 2); tCtx.stroke();
        // Crisp dark badge
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.8)'; tCtx.fillRect(3286, 1413, 146, 16);
        tCtx.fillStyle = '#bae6fd'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🎣 ĐIỂM CÂU CÁ BỜ ĐÔNG', 3359, 1424);
        tCtx.restore();

        // 23) CẦU GỖ BỘ BINH QUA SÔNG LỤC NAM (Nối liền 2 đầu đường mòn hành quân phía Nam cầu bê tông: x:2985..3325, y:3558..3598)
        tCtx.save();
        // Drop shadow on water
        tCtx.fillStyle = 'rgba(0, 0, 0, 0.34)'; tCtx.fillRect(2990, 3566, 336, 38);
        // Timber abutments on both banks
        tCtx.fillStyle = '#5c4b36'; tCtx.fillRect(2978, 3554, 24, 48); tCtx.fillRect(3310, 3554, 24, 48);
        // Main rustic wooden bridge deck
        tCtx.fillStyle = '#78502e'; tCtx.strokeStyle = '#2d1c0e'; tCtx.lineWidth = 2;
        tCtx.fillRect(2990, 3560, 332, 36); tCtx.strokeRect(2990, 3560, 332, 36);
        // Wooden plank lines
        tCtx.strokeStyle = 'rgba(43, 26, 12, 0.62)'; tCtx.lineWidth = 1.4;
        for (let px = 3000; px <= 3314; px += 10) {
            tCtx.beginPath(); tCtx.moveTo(px, 3561); tCtx.lineTo(px, 3595); tCtx.stroke();
        }
        // Wooden side railings & support posts
        tCtx.strokeStyle = '#a16207'; tCtx.lineWidth = 3;
        tCtx.beginPath(); tCtx.moveTo(2990, 3562); tCtx.lineTo(3322, 3562); tCtx.moveTo(2990, 3594); tCtx.lineTo(3322, 3594); tCtx.stroke();
        for (let px = 3005; px <= 3310; px += 44) {
            tCtx.fillStyle = '#3f2a17';
            tCtx.beginPath(); tCtx.arc(px, 3562, 3.6, 0, Math.PI * 2); tCtx.arc(px, 3594, 3.6, 0, Math.PI * 2); tCtx.fill();
        }
        tCtx.restore();

        // 24) NGỤY TRANG & CÔNG SỰ BAO CÁT CHO CÁC TRẠM RADAR & TRẠM THÔNG TIN LIÊN LẠC TB1
        tCtx.save();
        const drawFortifiedRelay = (cx, cy, rBag, netW, netH) => {
            // Compacted earthen base pad
            tCtx.fillStyle = '#4a3d2d'; tCtx.beginPath(); tCtx.arc(cx, cy, rBag + 12, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#333b35'; tCtx.beginPath(); tCtx.arc(cx, cy, rBag - 4, 0, Math.PI * 2); tCtx.fill();
            // Circular stacked sandbag parapet (chừa lối vào phía Tây)
            for (let i = 0; i < 18; i++) {
                const a = (i / 18) * Math.PI * 2;
                if (Math.abs(a - Math.PI) < 0.34) continue;
                const sx = cx + Math.cos(a) * rBag;
                const sy = cy + Math.sin(a) * rBag;
                tCtx.save(); tCtx.translate(sx, sy); tCtx.rotate(a + Math.PI / 2);
                tCtx.fillStyle = (i % 2 === 0) ? '#8b7355' : '#756045';
                tCtx.strokeStyle = '#2e2418'; tCtx.lineWidth = 1.1;
                tCtx.beginPath(); tCtx.ellipse(0, 0, 10, 5.2, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
                tCtx.restore();
            }
            // Corner guy-ropes & ground stakes for overhead Anti-UAV Camouflage Net
            const nx = cx - netW / 2, ny = cy - netH / 2;
            tCtx.strokeStyle = 'rgba(203, 213, 225, 0.55)'; tCtx.lineWidth = 1.4;
            [[-16, -16], [netW + 16, -16], [-16, netH + 16], [netW + 16, netH + 16]].forEach(([dx, dy]) => {
                const sx = nx + (dx < 0 ? 0 : netW), sy = ny + (dy < 0 ? 0 : netH);
                tCtx.beginPath(); tCtx.moveTo(sx, sy); tCtx.lineTo(nx + dx, ny + dy); tCtx.stroke();
                tCtx.fillStyle = '#facc15'; tCtx.beginPath(); tCtx.arc(nx + dx, ny + dy, 2.5, 0, Math.PI * 2); tCtx.fill();
            });
            // Translucent ground/overhead camo net canopy + register in m._camoNets so it drapes OVER radar/guards!
            tCtx.fillStyle = 'rgba(63, 88, 42, 0.42)'; tCtx.strokeStyle = 'rgba(132, 204, 22, 0.68)'; tCtx.lineWidth = 1.8;
            tCtx.fillRect(nx, ny, netW, netH); tCtx.strokeRect(nx, ny, netW, netH);
            tCtx.strokeStyle = 'rgba(20, 40, 18, 0.42)'; tCtx.lineWidth = 1;
            for (let gx = nx + 18; gx < nx + netW; gx += 18) { tCtx.beginPath(); tCtx.moveTo(gx, ny); tCtx.lineTo(gx, ny + netH); tCtx.stroke(); }
            for (let gy = ny + 18; gy < ny + netH; gy += 18) { tCtx.beginPath(); tCtx.moveTo(nx, gy); tCtx.lineTo(nx + netW, gy); tCtx.stroke(); }
            m._camoNets = m._camoNets || [];
            m._camoNets.push({ x: nx, y: ny, w: netW, h: netH });
        };
        drawFortifiedRelay(3560, 1690, 50, 118, 118); // Trạm Radar Căn Cứ (Bờ Đông khô ráo)
        drawFortifiedRelay(3565, 1930, 46, 110, 110); // Trạm Thông Tin Liên Lạc (Bờ Đông)
        drawFortifiedRelay(5920, 3300, 68, 152, 152); // Trạm Radar TB1 (Khu G)
        // Đắp thêm tường bao cát 2 lớp dày đặc bao quanh toàn bộ cụm Radar & Thông tin (nổi rõ bên ngoài lưới ngụy trang!)
        const drawRelayBag = (bx, by, rot) => {
            tCtx.save(); tCtx.translate(bx, by); tCtx.rotate(rot);
            tCtx.fillStyle = '#927858'; tCtx.strokeStyle = '#2e2418'; tCtx.lineWidth = 1.2;
            tCtx.beginPath(); tCtx.ellipse(0, 0, 10.5, 5.5, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.restore();
        };
        // Outer sandbag wall wrapping North, East & South inside the barbed-wire fence of the East-Bank Radar/Comms compound
        for (let sx = 3502; sx <= 3628; sx += 21) {
            drawRelayBag(sx, 1624, 0);
            drawRelayBag(sx, 1996, 0);
        }
        for (let sy = 1638; sy <= 1984; sy += 21) {
            drawRelayBag(3626, sy, Math.PI / 2);
        }
        // Reinforced sandbag bunker walls flanking West guard posts of both Radar & Comms stations
        for (let sy of [1642, 1663, 1718, 1739, 1882, 1903, 1958, 1979]) {
            drawRelayBag(3494, sy, Math.PI / 2);
        }
        // Extra visible outer sandbag ring around Trạm Radar Khu G (5920, 3300)
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            if (Math.abs(a - Math.PI) < 0.28) continue;
            drawRelayBag(5920 + Math.cos(a) * 84, 3300 + Math.sin(a) * 84, a + Math.PI / 2);
        }
        tCtx.restore();

        // 25) GIA CỐ BAO CÁT TOÀN DIỆN CHO TẤT CẢ CÁC CÔNG TRÌNH QUÂN SỰ, KHO ĐẠN, HẦM HÀO & CHỐT GÁC TB1
        tCtx.save();
        const drawMilBag = (bx, by, rot) => {
            tCtx.save(); tCtx.translate(bx, by); tCtx.rotate(rot);
            tCtx.fillStyle = '#927858'; tCtx.strokeStyle = '#2e2418'; tCtx.lineWidth = 1.15;
            tCtx.beginPath(); tCtx.ellipse(0, 0, 10, 5.2, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.restore();
        };
        const drawSandbagBox = (x, y, w, h, openSide = 'south') => {
            if (openSide !== 'north') for (let sx = x + 10; sx <= x + w - 10; sx += 21) drawMilBag(sx, y, 0);
            if (openSide !== 'south') for (let sx = x + 10; sx <= x + w - 10; sx += 21) drawMilBag(sx, y + h, 0);
            if (openSide !== 'west')  for (let sy = y + 12; sy <= y + h - 12; sy += 21) drawMilBag(x, sy, Math.PI / 2);
            if (openSide !== 'east')  for (let sy = y + 12; sy <= y + h - 12; sy += 21) drawMilBag(x + w, sy, Math.PI / 2);
        };
        const drawSandbagCorner = (cx, cy, sxDir, syDir) => {
            for (let i = 0; i < 4; i++) {
                drawMilBag(cx + sxDir * (i * 20), cy, 0);
                drawMilBag(cx, cy + syDir * (i * 20), Math.PI / 2);
            }
        };

        // 1) Khu A: Kho Xăng Dầu, Trạm Kỹ Thuật, Doanh Trại & Góc Sân Trực Thăng / Khu UAV
        drawSandbagBox(1108, 3492, 202, 290, 'west');  // Kho Xăng Dầu & Trạm Kỹ Thuật
        drawSandbagBox(834, 3632, 250, 170, 'north');  // Doanh Trại Tiểu Đoàn & Nhà Ăn
        drawSandbagCorner(156, 3462, 1, 1); drawSandbagCorner(804, 3462, -1, 1); // Sân trực thăng H1/H2/H3
        drawSandbagCorner(156, 3774, 1, -1); drawSandbagCorner(804, 3774, -1, -1);
        drawSandbagCorner(830, 2726, 1, 1); drawSandbagCorner(1312, 2726, -1, 1); // Khu UAV & VCM-B

        // 2) Khu Hậu Cần: Lều Quân Nhu, Trạm Quân Y & Bếp Hoàng Cầm
        drawSandbagBox(1400, 2692, 175, 110, 'south'); // Lều Quân Nhu
        drawSandbagBox(1605, 2692, 175, 110, 'south'); // Trạm Quân Y
        drawSandbagBox(1408, 2840, 198, 134, 'east');  // Bếp Hoàng Cầm

        // 3) Toàn bộ các Hầm Ngụy Trang Khu D & Chốt Gác Ven Đường
        drawSandbagBox(1914, 1540, 262, 150, 'south'); // Hầm Chỉ Huy Khu D
        drawSandbagBox(2334, 1540, 262, 150, 'south'); // Công Sự Bê Tông Khu D
        drawSandbagBox(1784, 2314, 272, 136, 'north'); // Khu Đào Hầm Hào & Cối 82mm
        drawSandbagBox(2354, 2314, 272, 136, 'north'); // Hầm Trú Ẩn Dã Chiến
        drawSandbagBox(1680, 1934, 140, 192, 'east');  // Ụ Súng Ngụy Trang Tây
        drawSandbagBox(2640, 1934, 140, 192, 'west');  // Chốt Gác Ngụy Trang Đông
        drawSandbagBox(2114, 3230, 182, 102, 'south'); // Lán Ngụy Trang Ven Đường B1
        drawSandbagBox(2754, 3520, 176, 98, 'north');  // Chốt Kiểm Soát Cầu B1
        drawSandbagBox(4370, 3054, 150, 126, 'west');  // Ụ Ngụy Trang Đường Cua Slalom
        drawSandbagBox(1350, 1360, 156, 106, 'east');  // Trạm Gác Chân Núi Khu E

        // 4) Khu G: 2 Kho Đạn Pháo / Rocket / Bom Tập (Ụ bao cát chống nổ dày đặc)
        drawSandbagBox(5532, 3172, 256, 130, 'west');
        drawSandbagBox(5532, 3322, 256, 130, 'west');

        // 5) Khu H: 4 góc sân đỗ Mô hình CASA C-295M & Chốt gác đầu cầu Sông Lục Nam
        drawSandbagCorner(5238, 1388, 1, 1); drawSandbagCorner(6002, 1388, -1, 1);
        drawSandbagCorner(5238, 2232, 1, -1); drawSandbagCorner(6002, 2232, -1, -1);
        // 4 Ụ bao cát bảo vệ hai đầu Cầu Bê Tông Sông Lục Nam
        drawSandbagCorner(2958, 3348, 1, -1); drawSandbagCorner(2958, 3492, 1, 1);
        drawSandbagCorner(3354, 3348, -1, -1); drawSandbagCorner(3354, 3492, -1, 1);
        tCtx.restore();

        // 26) NÂNG CẤP QUÂN SỰ ĐƯỜNG CUA SLALOM KHU B2 & XÂY DỰNG KHU HUẤN LUYỆN PHÒNG HÓA (CBRN) PHÍA NAM
        tCtx.save();
        // --- A) MILITARY DETAILS ON KHU B2 SLALOM TRACK ---
        // Northern concrete turnaround pad at end of Slalom (4355, 2685)
        tCtx.fillStyle = '#383f47'; tCtx.beginPath(); tCtx.arc(4355, 2685, 74, 0, Math.PI * 2); tCtx.fill();
        tCtx.strokeStyle = 'rgba(250, 204, 21, 0.55)'; tCtx.lineWidth = 2.5; tCtx.setLineDash([10, 8]);
        tCtx.beginPath(); tCtx.arc(4355, 2685, 56, 0, Math.PI * 2); tCtx.stroke(); tCtx.setLineDash([]);
        // Checkered White-Black Start/Finish line at Slalom entrance (x=3680, y=3420)
        for (let ri = 0; ri < 2; ri++) {
            for (let ci = 0; ci < 8; ci++) {
                tCtx.fillStyle = ((ri + ci) % 2 === 0) ? '#f8fafc' : '#0f172a';
                tCtx.fillRect(3672 + ri * 8, 3372 + ci * 12, 8, 12);
            }
        }
        // Tire-stack crash barriers protecting the outer hairpin bends of Slalom
        [[4330, 3180], [4332, 3158], [4328, 3136], [3568, 2865], [3572, 2844], [3580, 2824], [3995, 2558], [4018, 2556], [4041, 2558]].forEach(([tx, ty]) => {
            tCtx.fillStyle = '#1c1917'; tCtx.beginPath(); tCtx.arc(tx, ty, 9.5, 0, Math.PI * 2); tCtx.fill();
            tCtx.strokeStyle = '#ef4444'; tCtx.lineWidth = 1.6; tCtx.stroke();
            tCtx.fillStyle = '#3f3f46'; tCtx.beginPath(); tCtx.arc(tx, ty, 4, 0, Math.PI * 2); tCtx.fill();
        });
        // 2.5D Military Driving Referee & Timing Tower tucked inside inner Slalom loop (x:3790..3870, y:3130..3198)
        tCtx.fillStyle = 'rgba(0,0,0,0.44)'; tCtx.fillRect(3798, 3138, 76, 66);
        tCtx.fillStyle = '#475569'; tCtx.fillRect(3792, 3182, 74, 14); // Extruded concrete base
        tCtx.fillStyle = '#4a5d41'; tCtx.fillRect(3790, 3132, 78, 26); // Sunlit olive roof
        tCtx.fillStyle = '#293624'; tCtx.fillRect(3790, 3158, 78, 24); // Shaded olive roof
        tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 1.8; tCtx.strokeRect(3790, 3132, 78, 50);
        // Sandbags hugging the Referee Tower
        for (let sx = 3798; sx <= 3860; sx += 20) {
            tCtx.fillStyle = '#8b7355'; tCtx.strokeStyle = '#2e2418'; tCtx.lineWidth = 1;
            tCtx.beginPath(); tCtx.ellipse(sx, 3126, 9.5, 4.5, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        }
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.84)'; tCtx.fillRect(3770, 3202, 118, 15);
        tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 9px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🚩 THÁP CHẤM ĐIỂM LÁI', 3829, 3213);

        // --- B) 2.5D KHU HUẤN LUYỆN PHÒNG HÓA (BINH CHỦNG HÓA HỌC • CBRN: x:3560..4480, y:3545..3920) ---
        // Concrete & compacted earth hazard compound
        tCtx.fillStyle = 'rgba(58, 64, 52, 0.72)'; tCtx.fillRect(3560, 3545, 920, 375);
        // Iconic Yellow-Black CBRN Hazard Border
        tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 4; tCtx.strokeRect(3560, 3545, 920, 375);
        tCtx.strokeStyle = '#0f172a'; tCtx.lineWidth = 4; tCtx.setLineDash([16, 16]);
        tCtx.strokeRect(3560, 3545, 920, 375); tCtx.setLineDash([]);
        // Entry concrete pad connecting from Đường Trường / South Trail
        tCtx.fillStyle = '#475569'; tCtx.fillRect(3980, 3510, 76, 40);

        // 1) 2.5D Gas Chamber / Smoke-Mask Drill Bunker (Buồng Tập Khí Độc & Mặt Nạ Phòng Độc: x:3595..3785, y:3585..3705)
        tCtx.fillStyle = 'rgba(0,0,0,0.46)'; tCtx.fillRect(3605, 3595, 190, 120);
        tCtx.fillStyle = '#64748b'; tCtx.fillRect(3598, 3692, 184, 14); // Extruded concrete front wall
        tCtx.fillStyle = '#1e293b'; tCtx.fillRect(3672, 3695, 34, 11); // Airtight steel airlock door
        // 2.5D Shaded Reinforced Concrete Bunker Roof
        const gcg = tCtx.createLinearGradient(3595, 3585, 3595, 3692);
        gcg.addColorStop(0, '#6b7268'); gcg.addColorStop(0.45, '#4b5248'); gcg.addColorStop(1, '#2c322a');
        tCtx.fillStyle = gcg; tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 2;
        tCtx.fillRect(3595, 3585, 190, 107); tCtx.strokeRect(3595, 3585, 190, 107);
        // Exhaust chimney + drifting yellow-green CS training smoke wisps!
        tCtx.fillStyle = '#334155'; tCtx.beginPath(); tCtx.arc(3632, 3616, 10, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = 'rgba(163, 230, 53, 0.22)';
        tCtx.beginPath(); tCtx.arc(3632, 3612, 24, 0, Math.PI * 2); tCtx.arc(3656, 3600, 18, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.84)'; tCtx.fillRect(3614, 3632, 152, 17);
        tCtx.fillStyle = '#bef264'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('☣️ BUỒNG TẬP KHÍ ĐỘC CS', 3690, 3644);

        // 2) 2.5D Vehicle & Troop Decontamination Station (Trạm Tẩy Xạ & Tiêu Độc: x:3845..4190, y:3585..3745)
        tCtx.fillStyle = '#334155'; tCtx.fillRect(3845, 3585, 345, 155);
        tCtx.strokeStyle = '#38bdf8'; tCtx.lineWidth = 2; tCtx.strokeRect(3845, 3585, 345, 155);
        // Concrete drainage grate floor + Twin overhead steel Decontamination Spray Arches
        tCtx.strokeStyle = 'rgba(15, 23, 42, 0.45)'; tCtx.lineWidth = 2;
        for (let gx = 3865; gx <= 4170; gx += 16) { tCtx.beginPath(); tCtx.moveTo(gx, 3615); tCtx.lineTo(gx, 3715); tCtx.stroke(); }
        [3910, 4035].forEach(ax => {
            tCtx.fillStyle = '#eab308'; tCtx.fillRect(ax - 5, 3588, 10, 149);
            tCtx.fillStyle = 'rgba(56, 189, 248, 0.25)'; tCtx.fillRect(ax - 16, 3605, 32, 115); // Mist spray curtain
        });
        // Parked 2.5D Chemical Decontamination Truck (Xe Tiêu Độc ARS-14) on East bay
        tCtx.fillStyle = 'rgba(0,0,0,0.4)'; tCtx.fillRect(4086, 3636, 86, 42);
        tCtx.fillStyle = '#3f523a'; tCtx.strokeStyle = '#142014'; tCtx.lineWidth = 1.6;
        tCtx.fillRect(4082, 3632, 62, 38); tCtx.strokeRect(4082, 3632, 62, 38); // Tanker body
        const ctg = tCtx.createLinearGradient(0, 3634, 0, 3668);
        ctg.addColorStop(0, '#4d6346'); ctg.addColorStop(0.45, '#7c9672'); ctg.addColorStop(1, '#263322');
        tCtx.fillStyle = ctg; tCtx.beginPath(); tCtx.roundRect(4086, 3636, 54, 30, 10); tCtx.fill();
        tCtx.fillStyle = '#475569'; tCtx.fillRect(4144, 3636, 22, 30); tCtx.strokeRect(4144, 3636, 22, 30); // Cab
        // 4 Yellow Hazmat Chemical Drums beside Decon Pad
        [[3868, 3606], [3868, 3628], [3868, 3704], [3868, 3724]].forEach(([dx, dy]) => {
            tCtx.fillStyle = '#eab308'; tCtx.strokeStyle = '#0f172a'; tCtx.lineWidth = 1.4;
            tCtx.beginPath(); tCtx.arc(dx, dy, 8, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.fillStyle = '#0f172a'; tCtx.beginPath(); tCtx.arc(dx, dy, 2.5, 0, Math.PI * 2); tCtx.fill();
        });
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.84)'; tCtx.fillRect(3900, 3746, 235, 16);
        tCtx.fillStyle = '#7dd3fc'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🚿 TRẠM TẨY XẠ & XE TIÊU ĐỘC ARS-14', 4017, 3758);

        // 3) 2.5D Hazmat Suit & Gas-Mask Storage Tent (Lều Khí Tài Phòng Hóa: x:4235..4440, y:3588..3705)
        tCtx.fillStyle = 'rgba(0,0,0,0.42)'; tCtx.fillRect(4242, 3596, 204, 114);
        tCtx.fillStyle = '#526b42'; tCtx.fillRect(4235, 3588, 204, 54);
        tCtx.fillStyle = '#2f4025'; tCtx.fillRect(4235, 3642, 204, 54);
        tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 1.6; tCtx.strokeRect(4235, 3588, 204, 108);
        tCtx.strokeStyle = '#d9e4c7'; tCtx.lineWidth = 2; tCtx.beginPath(); tCtx.moveTo(4245, 3642); tCtx.lineTo(4429, 3642); tCtx.stroke();
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.82)'; tCtx.fillRect(4252, 3632, 170, 17);
        tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🦺 KHO KHÍ TÀI PHÒNG HÓA', 4337, 3644);

        // 4) Contaminated Ground Recon & Radiation Detection Lane (Bãi Trinh Sát Phóng Xạ & Chất Độc: x:3600..4440, y:3785..3888)
        tCtx.fillStyle = 'rgba(72, 68, 42, 0.58)'; tCtx.fillRect(3600, 3785, 840, 96);
        tCtx.strokeStyle = 'rgba(163, 230, 53, 0.55)'; tCtx.lineWidth = 1.6; tCtx.setLineDash([10, 8]);
        tCtx.strokeRect(3600, 3785, 840, 96); tCtx.setLineDash([]);
        // Simulated green-yellow contaminated ground patches + triangular yellow hazard marker flags
        [[3720, 3832, 36], [3980, 3826, 42], [4260, 3838, 38]].forEach(([px, py, pr]) => {
            tCtx.fillStyle = 'rgba(163, 230, 53, 0.20)'; tCtx.beginPath(); tCtx.ellipse(px, py, pr, pr * 0.55, 0.15, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#facc15';
            tCtx.beginPath(); tCtx.moveTo(px - 8, py + 6); tCtx.lineTo(px, py - 8); tCtx.lineTo(px + 8, py + 6); tCtx.closePath(); tCtx.fill();
            tCtx.strokeStyle = '#0f172a'; tCtx.lineWidth = 1.2; tCtx.stroke();
        });
        // 5) TƯỜNG BAO CÁT 2 LỚP & LƯỚI NGỤY TRANG CHỐNG UAV CHO KHU PHÒNG HÓA (CBRN)
        const drawCbrnBag = (bx, by, rot) => {
            tCtx.save(); tCtx.translate(bx, by); tCtx.rotate(rot);
            tCtx.fillStyle = '#927858'; tCtx.strokeStyle = '#2e2418'; tCtx.lineWidth = 1.15;
            tCtx.beginPath(); tCtx.ellipse(0, 0, 9.8, 5, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.fillStyle = 'rgba(226, 206, 175, 0.35)';
            tCtx.beginPath(); tCtx.ellipse(-1.5, -1.2, 5.5, 2, 0, 0, Math.PI * 2); tCtx.fill();
            tCtx.restore();
        };
        const drawCbrnBagWall = (x1, y1, x2, y2, layers = 2) => {
            const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
            if (len < 8) return;
            const ang = Math.atan2(dy, dx), nx = -dy / len, ny = dx / len;
            const count = Math.max(2, Math.floor(len / 19));
            for (let l = 0; l < layers; l++) {
                const off = (l - (layers - 1) / 2) * 8.2;
                const stagger = (l % 2) * 0.45;
                for (let i = 0; i <= count; i++) {
                    const t = Math.min(1, (i + stagger) / Math.max(1, count));
                    drawCbrnBag(x1 + dx * t + nx * off, y1 + dy * t + ny * off, ang);
                }
            }
        };
        const drawCbrnCamoNet = (nx, ny, nw, nh) => {
            // Guy-ropes & anchor stakes
            tCtx.strokeStyle = '#d6d3d1'; tCtx.lineWidth = 1.5;
            [[nx, ny, nx - 14, ny - 14], [nx + nw, ny, nx + nw + 14, ny - 14], [nx, ny + nh, nx - 14, ny + nh + 14], [nx + nw, ny + nh, nx + nw + 14, ny + nh + 14]].forEach(([sx, sy, ex, ey]) => {
                tCtx.beginPath(); tCtx.moveTo(sx, sy); tCtx.lineTo(ex, ey); tCtx.stroke();
                tCtx.fillStyle = '#facc15'; tCtx.beginPath(); tCtx.arc(ex, ey, 2.3, 0, Math.PI * 2); tCtx.fill();
            });
            // Translucent olive camo net canopy + grid + leaf mottling
            tCtx.fillStyle = 'rgba(58, 84, 38, 0.46)'; tCtx.strokeStyle = 'rgba(132, 204, 22, 0.72)'; tCtx.lineWidth = 1.8;
            tCtx.fillRect(nx, ny, nw, nh); tCtx.strokeRect(nx, ny, nw, nh);
            tCtx.strokeStyle = 'rgba(20, 40, 18, 0.42)'; tCtx.lineWidth = 1;
            for (let gx = nx + 18; gx < nx + nw; gx += 18) { tCtx.beginPath(); tCtx.moveTo(gx, ny); tCtx.lineTo(gx, ny + nh); tCtx.stroke(); }
            for (let gy = ny + 18; gy < ny + nh; gy += 18) { tCtx.beginPath(); tCtx.moveTo(nx, gy); tCtx.lineTo(nx + nw, gy); tCtx.stroke(); }
            tCtx.fillStyle = 'rgba(38, 60, 24, 0.42)';
            for (let px = nx + 16; px < nx + nw - 12; px += 34) {
                for (let py = ny + 16; py < ny + nh - 12; py += 30) {
                    tCtx.beginPath(); tCtx.ellipse(px + ((py * 7) % 9) - 4, py, 9, 5, 0.4, 0, Math.PI * 2); tCtx.fill();
                }
            }
            m._camoNets = m._camoNets || [];
            m._camoNets.push({ x: nx, y: ny, w: nw, h: nh });
        };

        // Bao cát 2 lớp kẹp cổng Bắc & chốt gác kiểm soát Phòng Hóa
        drawCbrnBagWall(3902, 3553, 3972, 3553, 2);
        drawCbrnBagWall(3908, 3555, 3908, 3592, 2);
        drawCbrnBagWall(4068, 3553, 4138, 3553, 2);
        // Bao cát 2 lớp bọc quanh Buồng Tập Khí Độc CS (chừa cửa sắt kín khí phía Nam)
        drawCbrnBagWall(3586, 3576, 3794, 3576, 2);
        drawCbrnBagWall(3586, 3578, 3586, 3712, 2);
        drawCbrnBagWall(3794, 3578, 3794, 3712, 2);
        drawCbrnBagWall(3586, 3712, 3660, 3712, 2);
        drawCbrnBagWall(3718, 3712, 3794, 3712, 2);
        // Bao cát 2 lớp chắn bảo vệ Trạm Tẩy Xạ & khoang xe ARS-14
        drawCbrnBagWall(3842, 3576, 3966, 3576, 2);
        drawCbrnBagWall(4072, 3576, 4198, 3576, 2);
        drawCbrnBagWall(4198, 3578, 4198, 3742, 2);
        drawCbrnBagWall(3836, 3578, 3836, 3742, 2);
        // Bao cát 2 lớp bọc quanh Kho Khí Tài Phòng Hóa
        drawCbrnBagWall(4226, 3579, 4448, 3579, 2);
        drawCbrnBagWall(4226, 3581, 4226, 3704, 2);
        drawCbrnBagWall(4448, 3581, 4448, 3704, 2);
        drawCbrnBagWall(4226, 3704, 4296, 3704, 2);
        drawCbrnBagWall(4378, 3704, 4448, 3704, 2);
        // Bao cát 4 góc khu Phòng Hóa & 2 ụ chắn an toàn dọc Bãi Trinh Sát Phóng Xạ
        drawCbrnBagWall(3572, 3557, 3630, 3557, 1); drawCbrnBagWall(3572, 3557, 3572, 3615, 1);
        drawCbrnBagWall(4410, 3557, 4468, 3557, 1); drawCbrnBagWall(4468, 3557, 4468, 3615, 1);
        drawCbrnBagWall(3572, 3908, 3636, 3908, 2); drawCbrnBagWall(3572, 3850, 3572, 3908, 2);
        drawCbrnBagWall(4404, 3908, 4468, 3908, 2); drawCbrnBagWall(4468, 3850, 4468, 3908, 2);
        drawCbrnBagWall(3825, 3774, 3915, 3774, 2);
        drawCbrnBagWall(4125, 3774, 4215, 3774, 2);

        // Lưới ngụy trang chống UAV trùm Buồng CS, Khoang xe ARS-14, Kho Khí Tài & Chốt Gác Cổng Bắc
        drawCbrnCamoNet(3592, 3582, 196, 118); // Trùm Buồng Tập Khí Độc CS
        drawCbrnCamoNet(4070, 3606, 116, 98);  // Trùm Xe Tiêu Độc ARS-14
        drawCbrnCamoNet(4232, 3584, 210, 116); // Trùm Kho Khí Tài Phòng Hóa
        drawCbrnCamoNet(3914, 3548, 60, 46);   // Trùm Chốt Gác Cổng Bắc Phòng Hóa

        // Vẽ lại nhãn tên sắc nét bên trên lưới ngụy trang
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.86)'; tCtx.fillRect(3614, 3632, 152, 17);
        tCtx.fillStyle = '#bef264'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('☣️ BUỒNG TẬP KHÍ ĐỘC CS', 3690, 3644);
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.86)'; tCtx.fillRect(4252, 3632, 170, 17);
        tCtx.fillStyle = '#fef08a'; tCtx.fillText('🦺 KHO KHÍ TÀI PHÒNG HÓA', 4337, 3644);

        tCtx.fillStyle = 'rgba(15, 23, 42, 0.84)'; tCtx.fillRect(3825, 3888, 390, 18);
        tCtx.fillStyle = '#bef264'; tCtx.font = 'bold 10px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('☣️ KHU HUẤN LUYỆN PHÒNG HÓA — TRINH SÁT PHÓNG XẠ & TIÊU ĐỘC CBRN', 4020, 3900);
        tCtx.restore();

        // 27) HỆ THỐNG CỘT ĐÈN PHA CAO ÁP QUÂN SỰ KHU ĐÔNG BẮC (KHU F2, KHU F1, KHU H & HÀNH LANG ĐÔNG BẮC)
        tCtx.save();
        const neFloodMasts = [
            // Khu F2 — Bãi Ném Bom Rải Thảm B-52 / Tu-160 (10 cột đèn pha cao áp dọc bờ đê & cổng)
            [4220, 232], [4760, 232], [5400, 232], [5960, 232],
            [4220, 1088], [4760, 1088], [5400, 1088], [5960, 1088],
            [4115, 650], [6065, 650],
            // Khu F1 — Tác Xạ Pháo Phản Lực BM-21 • TOS-1A • HIMARS (8 cột đèn pha cao áp)
            [3765, 1305], [4400, 1295], [5055, 1305],
            [3765, 2395], [4400, 2405], [5055, 2395],
            [3760, 1860], [5060, 1860],
            // Khu H — 4 cột đèn pha cao áp 4 góc sân đỗ C-295M
            [5275, 1435], [5945, 1435], [5275, 2165], [5945, 2165],
            // Hành lang đường mòn Đông Bắc & trục nối Khu G - Khu H (6 cột đèn tuần tra)
            [3480, 520], [3780, 420], [3620, 920], [3920, 1120], [5620, 2380], [5620, 2600]
        ];
        neFloodMasts.forEach(([px, py]) => {
            // Ground shadow + concrete mast pedestal
            tCtx.fillStyle = 'rgba(0, 0, 0, 0.36)';
            tCtx.beginPath(); tCtx.ellipse(px + 6, py + 6, 8, 5, 0.3, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#475569'; tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 1.4;
            tCtx.fillRect(px - 6, py - 6, 12, 12); tCtx.strokeRect(px - 6, py - 6, 12, 12);
            // Metallic floodlight mast head + dual halogen reflector bar
            tCtx.fillStyle = '#94a3b8';
            tCtx.beginPath(); tCtx.arc(px, py, 4.2, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#fef9c3';
            tCtx.beginPath(); tCtx.arc(px, py, 2.2, 0, Math.PI * 2); tCtx.fill();
        });
        tCtx.restore();

        // Huge Zone Signboards on Map
        tCtx.save();
        tCtx.fillStyle = 'rgba(255, 255, 255, 0.72)'; tCtx.font = '900 26px "JetBrains Mono", monospace';
        tCtx.fillText('KHU A // SỞ CHỈ HUY, BÃI ĐÁP TRỰC THĂNG & BÃI XE THIẾT GIÁP TB1', 175, 2672);
        tCtx.fillText('KHU B1 // ĐƯỜNG TRƯỜNG TỐC ĐỘ CAO', 1780, 3330);
        tCtx.fillText('KHU B2 // ĐƯỜNG CUA SLALOM', 3920, 2665);
        tCtx.fillText('KHU C // SÔNG LỤC NAM & BẾN BƠI THIẾT GIÁP', 2840, 1990);
        tCtx.fillText('KHU D // CÔNG SỰ & HẦM HÀO CHỐNG TĂNG KHỔNG LỒ', 1680, 1430);
        tCtx.fillText('KHU E // DÃY NÚI ĐÁ TB1 — ĐƯỜNG LEO ĐỈNH 500m', 420, 145);
        // 28) NÂNG CẤP KHU F1: ĐƯỜNG RAY BIA XE TĂNG DI ĐỘNG (BẮC) & TUYẾN BẮN SÚNG CHỐNG TĂNG B41/LAW (NAM)!
        tCtx.save();
        // 1) Heavy Steel Tank-Target Railway across North Khu F1 (y:1455, x:3910..4930)
        tCtx.fillStyle = 'rgba(42, 34, 24, 0.72)'; tCtx.fillRect(3910, 1438, 1020, 38);
        tCtx.fillStyle = '#4a3728';
        for (let tx = 3918; tx <= 4920; tx += 22) { tCtx.fillRect(tx, 1442, 7, 30); }
        tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 3;
        tCtx.beginPath(); tCtx.moveTo(3910, 1446); tCtx.lineTo(4930, 1446); tCtx.moveTo(3910, 1468); tCtx.lineTo(4930, 1468); tCtx.stroke();
        // Armored Winch Motor Bunkers at West (3865,1455) & East (4955,1455) rail ends (shelter for Target Replacement Techs!)
        [[3840, 1425], [4932, 1425]].forEach(([wx, wy]) => {
            tCtx.fillStyle = 'rgba(0,0,0,0.42)'; tCtx.fillRect(wx + 5, wy + 6, 62, 60);
            tCtx.fillStyle = '#475569'; tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 1.6;
            tCtx.fillRect(wx, wy, 60, 56); tCtx.strokeRect(wx, wy, 60, 56);
            tCtx.fillStyle = 'rgba(56, 82, 38, 0.45)'; tCtx.fillRect(wx - 4, wy - 4, 68, 64);
            m._camoNets = m._camoNets || []; m._camoNets.push({ x: wx - 4, y: wy - 4, w: 68, h: 64 });
        });
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.84)'; tCtx.fillRect(4245, 1398, 330, 17);
        tCtx.fillStyle = '#fbbf24'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🎯 TUYẾN RAY BIA XE TĂNG DI ĐỘNG (CHỐNG TĂNG B41 / LAW)', 4410, 1410);

        // 2) South Anti-Tank Firing Line (x:3940..4860, y:2285..2385): 3 Sandbagged B41/RPG Firing Bays + Backblast Caution Zones!
        tCtx.fillStyle = 'rgba(54, 58, 48, 0.72)'; tCtx.fillRect(3940, 2285, 920, 102);
        tCtx.strokeStyle = 'rgba(250, 204, 21, 0.38)'; tCtx.lineWidth = 1.6; tCtx.setLineDash([10, 8]);
        tCtx.strokeRect(3940, 2285, 920, 102); tCtx.setLineDash([]);
        // 3 Firing Bays at x=4120, 4410 (open for player!), 4700
        [4120, 4410, 4700].forEach((bx, bi) => {
            tCtx.fillStyle = '#334155'; tCtx.fillRect(bx - 56, 2298, 112, 74);
            // Backblast danger stripes behind shooter (South half of bay)
            tCtx.fillStyle = 'rgba(234, 179, 8, 0.16)'; tCtx.fillRect(bx - 48, 2348, 96, 18);
            tCtx.strokeStyle = 'rgba(250, 204, 21, 0.52)'; tCtx.lineWidth = 1.2; tCtx.strokeRect(bx - 48, 2348, 96, 18);
            // 2-Layer protective sandbag parapet on North edge facing the range
            for (let sx = bx - 48; sx <= bx + 48; sx += 19) {
                tCtx.fillStyle = '#927858'; tCtx.strokeStyle = '#2e2418'; tCtx.lineWidth = 1;
                tCtx.beginPath(); tCtx.ellipse(sx, 2296, 9.2, 4.6, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
                tCtx.beginPath(); tCtx.ellipse(sx + 4, 2303, 9.2, 4.6, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            }
            // Green RPG-7 / B41 spare rocket wooden crate beside each bay
            tCtx.fillStyle = '#3f5232'; tCtx.strokeStyle = '#142014'; tCtx.lineWidth = 1.2;
            tCtx.fillRect(bx - 46, 2314, 20, 14); tCtx.strokeRect(bx - 46, 2314, 20, 14);
            tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 8.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(bi === 1 ? '🚀 BỆ B41 #2 (TRỐNG)' : `🚀 BỆ CHỐNG TĂNG #${bi + 1}`, bx, 2360);
        });
        tCtx.restore();

        tCtx.fillText('KHU F1 // TÁC XẠ PHÁO PHẢN LỰC (BM-21 • TOS-1A • HIMARS) & HUẤN LUYỆN CHỐNG TĂNG', 3745, 1255);
        tCtx.fillText('KHU F2 // BÃI NÉM BOM RẢI THẢM B-52 / TU-160 & TÊN LỬA KHÔNG ĐỐI ĐẤT', 4120, 195);
        tCtx.fillText('TRƯỜNG BẮN BỘ BINH • STV • SPL-40 • LAW • TANDEM AT', 260, 1655);
        tCtx.restore();
    } else if (m.terrain === 'bootcamp') {
        const g = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        g.addColorStop(0, '#2a382c'); g.addColorStop(0.5, '#2f3d33'); g.addColorStop(1, '#26322b');
        tCtx.fillStyle = g; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);
        tCtx.strokeStyle = 'rgba(167, 243, 208, 0.05)'; tCtx.lineWidth = 1;
        for (let gx = 0; gx < WORLD_W; gx += 40) { tCtx.beginPath(); tCtx.moveTo(gx, 0); tCtx.lineTo(gx, WORLD_H); tCtx.stroke(); }
        for (let gy = 0; gy < WORLD_H; gy += 40) { tCtx.beginPath(); tCtx.moveTo(0, gy); tCtx.lineTo(WORLD_W, gy); tCtx.stroke(); }
        tCtx.fillStyle = '#384145';
        tCtx.fillRect(80, 690, 175, 165); tCtx.fillRect(840, 110, 450, 400);
        tCtx.fillStyle = '#485257'; tCtx.fillRect(950, 150, 300, 280);
        tCtx.fillStyle = 'rgba(250, 204, 21, 0.12)'; tCtx.fillRect(954, 154, 292, 168);
        tCtx.save();
        tCtx.strokeStyle = 'rgba(255, 255, 255, 0.14)'; tCtx.lineWidth = 2; tCtx.setLineDash([12, 10]);
        tCtx.strokeRect(85, 245, 415, 420); tCtx.strokeRect(515, 95, 310, 360); tCtx.strokeRect(840, 110, 450, 400);
        tCtx.setLineDash([]);
        tCtx.fillStyle = 'rgba(255, 255, 255, 0.24)'; tCtx.font = '900 16px "JetBrains Mono", monospace';
        tCtx.fillText('KHU 1 // ẨN NẤP & HẠ GỤC LÉN', 102, 274);
        tCtx.fillText('KHU 2 // BẮN TỈA & THÙNG NỔ', 530, 122);
        tCtx.fillText('KHU 3 // CẮT ĐIỆN & PHÁ TƯỜNG C4', 856, 136);
        tCtx.fillText('KHU 4 // GIẢI CỨU & RÚT QUÂN', 990, 650);
        tCtx.restore();
        const tw = m.trenchWater;
        tCtx.fillStyle = '#143342'; tCtx.fillRect(tw.x, tw.y, tw.w, tw.h);
        tCtx.strokeStyle = '#f59e0b'; tCtx.lineWidth = 3; tCtx.setLineDash([10, 6]); tCtx.strokeRect(tw.x, tw.y, tw.w, tw.h); tCtx.setLineDash([]);
        tCtx.save(); tCtx.strokeStyle = 'rgba(52, 211, 153, 0.5)'; tCtx.lineWidth = 4;
        tCtx.beginPath(); tCtx.arc(1150, 760, 54, 0, Math.PI * 2); tCtx.stroke();
        tCtx.fillStyle = 'rgba(52, 211, 153, 0.45)'; tCtx.font = '900 40px Inter'; tCtx.textAlign = 'center'; tCtx.textBaseline = 'middle';
        tCtx.fillText('LZ', 1150, 762); tCtx.restore();
    } else if (m.terrain === 'jungle') {
        const g = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        g.addColorStop(0, '#273a22'); g.addColorStop(0.5, '#314629'); g.addColorStop(1, '#233520');
        tCtx.fillStyle = g; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);
        for (let i = 0; i < 480; i++) {
            tCtx.fillStyle = rand() > 0.45 ? `rgba(68, 96, 52, ${0.12 + rand() * 0.14})` : `rgba(30, 46, 26, ${0.12 + rand() * 0.14})`;
            tCtx.beginPath(); tCtx.arc(rand() * WORLD_W, rand() * WORLD_H, 18 + rand() * 68, 0, Math.PI * 2); tCtx.fill();
        }
        tCtx.save(); tCtx.strokeStyle = 'rgba(116, 98, 72, 0.45)'; tCtx.lineWidth = 42; tCtx.lineCap = 'round';
        tCtx.beginPath(); tCtx.moveTo(860, 1080); tCtx.quadraticCurveTo(850, 860, 955, 688); tCtx.quadraticCurveTo(1180, 560, 1620, 540); tCtx.stroke(); tCtx.restore();
        if (m.riverPoints) {
            const drawR = () => {
                tCtx.beginPath(); tCtx.moveTo(m.riverPoints[0].x, m.riverPoints[0].y);
                for (let i = 1; i < m.riverPoints.length; i++) {
                    const p = m.riverPoints[i - 1], c = m.riverPoints[i];
                    tCtx.quadraticCurveTo(p.x, p.y, (p.x + c.x) / 2, (p.y + c.y) / 2);
                }
                tCtx.lineTo(m.riverPoints[m.riverPoints.length - 1].x, m.riverPoints[m.riverPoints.length - 1].y);
            };
            tCtx.save(); tCtx.lineCap = 'round';
            drawR(); tCtx.strokeStyle = '#6b5c43'; tCtx.lineWidth = 98; tCtx.stroke();
            drawR(); tCtx.strokeStyle = '#1f4f59'; tCtx.lineWidth = 78; tCtx.stroke();
            drawR(); tCtx.strokeStyle = '#296873'; tCtx.lineWidth = 50; tCtx.stroke();
            tCtx.restore();
        }
        if (m.shallowFord) {
            const sf = m.shallowFord;
            tCtx.save(); tCtx.fillStyle = 'rgba(125, 211, 200, 0.28)'; tCtx.beginPath(); tCtx.arc(sf.x, sf.y, sf.r, 0, Math.PI * 2); tCtx.fill();
            for (let i = 0; i < 20; i++) {
                const ang = rand() * Math.PI * 2, rr = rand() * (sf.r - 12);
                tCtx.fillStyle = rand() > 0.5 ? '#8c8a7e' : '#6e6d64';
                tCtx.beginPath(); tCtx.ellipse(sf.x + Math.cos(ang) * rr, sf.y + Math.sin(ang) * rr, 7 + rand() * 8, 5 + rand() * 6, rand() * Math.PI, 0, Math.PI * 2); tCtx.fill();
            }
            tCtx.restore();
        }
        const bridgeList = m.bridges ? m.bridges : (m.bridge ? [m.bridge] : []);
        for (const b of bridgeList) {
            tCtx.save(); tCtx.translate(b.cx, b.cy); tCtx.rotate(b.angle);
            tCtx.fillStyle = 'rgba(0,0,0,0.4)'; tCtx.fillRect(-b.length / 2 + 6, -b.width / 2 + 7, b.length, b.width);
            tCtx.fillStyle = '#785130'; tCtx.fillRect(-b.length / 2, -b.width / 2, b.length, b.width);
            tCtx.strokeStyle = '#3f2814'; tCtx.lineWidth = 2;
            for (let px = -b.length / 2 + 10; px < b.length / 2; px += 14) { tCtx.beginPath(); tCtx.moveTo(px, -b.width / 2); tCtx.lineTo(px, b.width / 2); tCtx.stroke(); }
            tCtx.fillStyle = '#4e331b'; tCtx.fillRect(-b.length / 2, -b.width / 2 - 4, b.length, 7); tCtx.fillRect(-b.length / 2, b.width / 2 - 3, b.length, 7);
            tCtx.restore();
        }
        if (m.hqBuilding) {
            tCtx.save(); tCtx.lineCap = 'round';
            tCtx.beginPath(); tCtx.moveTo(-40, 1080); tCtx.quadraticCurveTo(820, 945, 2040, 1110);
            tCtx.strokeStyle = '#2c3133'; tCtx.lineWidth = 82; tCtx.stroke();
            tCtx.strokeStyle = '#eab308'; tCtx.lineWidth = 4; tCtx.setLineDash([24, 18]); tCtx.stroke(); tCtx.setLineDash([]); tCtx.restore();
            const hq = m.hqBuilding;
            tCtx.fillStyle = '#535852'; tCtx.fillRect(hq.x - 20, hq.y - 18, 415, 165);
            tCtx.fillStyle = '#6c7068'; tCtx.fillRect(hq.x, hq.y, hq.w, hq.h);
            tCtx.fillStyle = '#4b504a'; tCtx.fillRect(1175, 165, 130, 125);
            tCtx.fillStyle = '#5c5342'; tCtx.fillRect(1365, 55, 530, 475);
            tCtx.fillStyle = '#464a44'; tCtx.fillRect(1475, 95, 350, 350);
            tCtx.fillStyle = 'rgba(234,179,8,0.14)'; tCtx.fillRect(1656, 96, 168, 138);
        }
    } else if (m.terrain === 'desert') {
        // Kandahar arid desert valley
        const g = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        g.addColorStop(0, '#7c6244'); g.addColorStop(0.5, '#8c704e'); g.addColorStop(1, '#6e563b');
        tCtx.fillStyle = g; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);
        for (let i = 0; i < 550; i++) {
            tCtx.fillStyle = rand() > 0.5 ? `rgba(180,145,98,${0.1 + rand() * 0.14})` : `rgba(82,62,40,${0.1 + rand() * 0.14})`;
            tCtx.beginPath(); tCtx.ellipse(rand() * WORLD_W, rand() * WORLD_H, 30 + rand() * 90, 18 + rand() * 45, rand() * Math.PI, 0, Math.PI * 2); tCtx.fill();
        }
        // Desert dirt highway
        tCtx.save(); tCtx.strokeStyle = 'rgba(92,72,48,0.55)'; tCtx.lineWidth = 68; tCtx.lineCap = 'round';
        tCtx.beginPath(); tCtx.moveTo(180, 1280); tCtx.quadraticCurveTo(960, 920, 1740, 740); tCtx.lineTo(2400, 780); tCtx.stroke(); tCtx.restore();
        if (m.id === 6) {
            tCtx.fillStyle = '#5c5448'; tCtx.fillRect(840, 100, 1410, 840);
            tCtx.fillStyle = '#4a463f'; tCtx.fillRect(920, 220, 390, 300);
            tCtx.fillStyle = '#4a463f'; tCtx.fillRect(1510, 160, 600, 470);
        }
        if (m.riverPoints) {
            const drawR = () => {
                tCtx.beginPath(); tCtx.moveTo(m.riverPoints[0].x, m.riverPoints[0].y);
                for (let i = 1; i < m.riverPoints.length; i++) { const p = m.riverPoints[i - 1], c = m.riverPoints[i]; tCtx.quadraticCurveTo(p.x, p.y, (p.x + c.x) / 2, (p.y + c.y) / 2); }
                tCtx.lineTo(m.riverPoints[m.riverPoints.length - 1].x, m.riverPoints[m.riverPoints.length - 1].y);
            };
            tCtx.save(); tCtx.lineCap = 'round';
            drawR(); tCtx.strokeStyle = '#5b6e42'; tCtx.lineWidth = 104; tCtx.stroke();
            drawR(); tCtx.strokeStyle = '#1b6575'; tCtx.lineWidth = 72; tCtx.stroke();
            drawR(); tCtx.strokeStyle = '#29889c'; tCtx.lineWidth = 44; tCtx.stroke();
            tCtx.restore();
        }
        if (m.shallowFord) {
            const sf = m.shallowFord;
            tCtx.save(); tCtx.fillStyle = 'rgba(165, 243, 252, 0.32)'; tCtx.beginPath(); tCtx.arc(sf.x, sf.y, sf.r, 0, Math.PI * 2); tCtx.fill(); tCtx.restore();
        }
        for (const b of (m.bridges || [])) {
            tCtx.save(); tCtx.translate(b.cx, b.cy); tCtx.rotate(b.angle);
            tCtx.fillStyle = 'rgba(0,0,0,0.4)'; tCtx.fillRect(-b.length / 2 + 6, -b.width / 2 + 7, b.length, b.width);
            tCtx.fillStyle = '#8b6844'; tCtx.fillRect(-b.length / 2, -b.width / 2, b.length, b.width);
            tCtx.strokeStyle = '#4a3520'; tCtx.lineWidth = 2;
            for (let px = -b.length / 2 + 10; px < b.length / 2; px += 14) { tCtx.beginPath(); tCtx.moveTo(px, -b.width / 2); tCtx.lineTo(px, b.width / 2); tCtx.stroke(); }
            tCtx.restore();
        }
        // Helipad LZ
        const ex = m.extraction;
        tCtx.save(); tCtx.strokeStyle = 'rgba(250,204,21,0.55)'; tCtx.lineWidth = 4;
        tCtx.beginPath(); tCtx.arc(ex.x, ex.y, 64, 0, Math.PI * 2); tCtx.stroke();
        tCtx.fillStyle = 'rgba(250,204,21,0.55)'; tCtx.font = '900 48px Inter'; tCtx.textAlign = 'center'; tCtx.textBaseline = 'middle';
        tCtx.fillText('H', ex.x, ex.y + 2); tCtx.restore();
    } else if (m.terrain === 'night') {
        tCtx.fillStyle = '#131b23'; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);
        for (let i = 0; i < 480; i++) {
            tCtx.fillStyle = `rgba(38,54,68,${0.08 + rand() * 0.08})`;
            tCtx.beginPath(); tCtx.arc(rand() * WORLD_W, rand() * WORLD_H, 24 + rand() * 75, 0, Math.PI * 2); tCtx.fill();
        }
        if (m.id === 2) {
            tCtx.fillStyle = '#1e2833'; tCtx.fillRect(0, 1085, WORLD_W, 110);
            tCtx.fillStyle = '#222e3a'; tCtx.fillRect(560, 180, 1120, 830);
            tCtx.fillStyle = '#2d3b48'; tCtx.fillRect(775, 265, 770, 480);
            tCtx.save(); tCtx.strokeStyle = 'rgba(250,204,21,0.45)'; tCtx.lineWidth = 4;
            tCtx.beginPath(); tCtx.arc(185, 1110, 60, 0, Math.PI * 2); tCtx.stroke();
            tCtx.fillStyle = 'rgba(250,204,21,0.45)'; tCtx.font = '900 48px Inter'; tCtx.textAlign = 'center'; tCtx.textBaseline = 'middle';
            tCtx.fillText('H', 185, 1112); tCtx.restore();
        } else {
            // OP-07 Black Fortress
            tCtx.fillStyle = '#1c2630'; tCtx.fillRect(180, 120, 2040, 1020);
            tCtx.fillStyle = '#293542'; tCtx.fillRect(260, 210, 440, 350);
            tCtx.fillStyle = '#293542'; tCtx.fillRect(1700, 210, 440, 350);
            tCtx.fillStyle = '#313d4a'; tCtx.fillRect(880, 170, 640, 320);
            tCtx.save(); tCtx.strokeStyle = 'rgba(52,211,153,0.45)'; tCtx.lineWidth = 4;
            tCtx.beginPath(); tCtx.arc(1200, 1370, 64, 0, Math.PI * 2); tCtx.stroke();
            tCtx.fillStyle = 'rgba(52,211,153,0.45)'; tCtx.font = '900 46px Inter'; tCtx.textAlign = 'center'; tCtx.textBaseline = 'middle';
            tCtx.fillText('H', 1200, 1372); tCtx.restore();
        }
        // Guard Watchtowers with warm security floodlights + Road Checkpoint Gate
        const nTowers = m.id === 2 ? [[575, 195], [1665, 195], [575, 995], [1665, 995]] : [[200, 140], [2200, 140], [200, 1120], [2200, 1120]];
        nTowers.forEach(([tx, ty]) => {
            tCtx.save(); tCtx.translate(tx, ty);
            const g = tCtx.createRadialGradient(0, 0, 8, 0, 0, 125);
            g.addColorStop(0, 'rgba(253,224,71,0.22)'); g.addColorStop(1, 'rgba(253,224,71,0)');
            tCtx.fillStyle = g; tCtx.beginPath(); tCtx.arc(0, 0, 125, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#334155'; tCtx.strokeStyle = '#fbbf24'; tCtx.lineWidth = 2;
            tCtx.fillRect(-16, -16, 32, 32); tCtx.strokeRect(-16, -16, 32, 32);
            tCtx.restore();
        });
        const gPos = m.id === 2 ? [1120, 1085] : [1200, 1140];
        tCtx.save(); tCtx.translate(gPos[0], gPos[1]);
        tCtx.fillStyle = '#1e293b'; tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 1.8;
        tCtx.fillRect(-52, -16, 22, 32); tCtx.strokeRect(-52, -16, 22, 32);
        for (let bx = -26; bx < 34; bx += 12) { tCtx.fillStyle = ((bx + 26) / 12) % 2 === 0 ? '#ef4444' : '#f8fafc'; tCtx.fillRect(bx, -3, 12, 6); }
        tCtx.fillStyle = '#fde68a'; tCtx.font = 'bold 9px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🚧 BỐT GÁC CỔNG CHÍNH', 0, -22);
        tCtx.restore();
    } else if (m.terrain === 'snow') {
        const g = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        g.addColorStop(0, '#c8d6e0'); g.addColorStop(0.5, '#b6c7d4'); g.addColorStop(1, '#a5b8c7');
        tCtx.fillStyle = g; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);
        for (let i = 0; i < 380; i++) {
            tCtx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.22)' : 'rgba(110,136,158,0.14)';
            tCtx.beginPath(); tCtx.arc(rand() * WORLD_W, rand() * WORLD_H, 28 + rand() * 82, 0, Math.PI * 2); tCtx.fill();
        }
        if (m.id === 3) {
            tCtx.fillStyle = '#5c6670'; tCtx.fillRect(690, 520, 235, 260);
            tCtx.fillStyle = '#4e5861'; tCtx.fillRect(1335, 195, 415, 290); tCtx.fillRect(1335, 815, 415, 290);
        }
        if (m.riverPoints) {
            const drawR = () => {
                tCtx.beginPath(); tCtx.moveTo(m.riverPoints[0].x, m.riverPoints[0].y);
                for (let i = 1; i < m.riverPoints.length; i++) { const p = m.riverPoints[i - 1], c = m.riverPoints[i]; tCtx.quadraticCurveTo(p.x, p.y, (p.x + c.x) / 2, (p.y + c.y) / 2); }
                tCtx.lineTo(m.riverPoints[m.riverPoints.length - 1].x, m.riverPoints[m.riverPoints.length - 1].y);
            };
            tCtx.save(); tCtx.lineCap = 'round';
            drawR(); tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 100; tCtx.stroke();
            drawR(); tCtx.strokeStyle = '#1e4e68'; tCtx.lineWidth = 78; tCtx.stroke();
            drawR(); tCtx.strokeStyle = '#2b6b8c'; tCtx.lineWidth = 48; tCtx.stroke();
            tCtx.restore();
        }
        if (m.shallowFord) {
            const sf = m.shallowFord;
            tCtx.save(); tCtx.fillStyle = 'rgba(224, 242, 254, 0.35)'; tCtx.beginPath(); tCtx.arc(sf.x, sf.y, sf.r, 0, Math.PI * 2); tCtx.fill(); tCtx.restore();
        }
        for (const b of (m.bridges || [])) {
            tCtx.save(); tCtx.translate(b.cx, b.cy); tCtx.rotate(b.angle);
            tCtx.fillStyle = 'rgba(0,0,0,0.4)'; tCtx.fillRect(-b.length / 2 + 6, -b.width / 2 + 7, b.length, b.width);
            tCtx.fillStyle = '#6b5340'; tCtx.fillRect(-b.length / 2, -b.width / 2, b.length, b.width);
            tCtx.strokeStyle = '#3b2d22'; tCtx.lineWidth = 2;
            for (let px = -b.length / 2 + 10; px < b.length / 2; px += 14) { tCtx.beginPath(); tCtx.moveTo(px, -b.width / 2); tCtx.lineTo(px, b.width / 2); tCtx.stroke(); }
            tCtx.restore();
        }
    } else if (m.terrain === 'port') {
        tCtx.fillStyle = '#1f262c'; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);
        // Industrial concrete tarmac slabs & oil stains
        tCtx.strokeStyle = 'rgba(148,163,184,0.08)'; tCtx.lineWidth = 1.5;
        for (let gx = 0; gx < WORLD_W; gx += 120) { tCtx.beginPath(); tCtx.moveTo(gx, 240); tCtx.lineTo(gx, WORLD_H); tCtx.stroke(); }
        const wg = tCtx.createLinearGradient(0, 0, 0, 235);
        wg.addColorStop(0, '#081824'); wg.addColorStop(0.65, '#0f2c3f'); wg.addColorStop(1, '#163b50');
        tCtx.fillStyle = wg; tCtx.fillRect(0, 0, WORLD_W, 235);
        // Quay wall + yellow safety edge + dockside crane rails & bollards
        tCtx.fillStyle = '#4b5563'; tCtx.fillRect(0, 228, WORLD_W, 18);
        tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 3; tCtx.setLineDash([18, 12]);
        tCtx.beginPath(); tCtx.moveTo(0, 252); tCtx.lineTo(WORLD_W, 252); tCtx.stroke(); tCtx.setLineDash([]);
        tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 3;
        tCtx.beginPath(); tCtx.moveTo(0, 272); tCtx.lineTo(WORLD_W, 272); tCtx.moveTo(0, 318); tCtx.lineTo(WORLD_W, 318); tCtx.stroke();
        for (let bx = 90; bx < WORLD_W; bx += 180) { tCtx.fillStyle = '#eab308'; tCtx.beginPath(); tCtx.arc(bx, 237, 4.5, 0, Math.PI * 2); tCtx.fill(); }
        const hw = m.harborWater;
        tCtx.fillStyle = '#3b4248'; tCtx.fillRect(hw.pierX, hw.pierY, hw.pierW, hw.pierH);
        tCtx.fillStyle = '#333b42'; tCtx.fillRect(1580, 945, 310, 250);
        // 2 Giant Yellow Ship-to-Shore Gantry Cranes (Cần cẩu giàn cảng biển)
        [520, 1340].forEach((cx, ci) => {
            tCtx.save(); tCtx.translate(cx, 295);
            tCtx.fillStyle = 'rgba(0,0,0,0.38)'; tCtx.fillRect(-34, -145, 76, 215);
            tCtx.fillStyle = '#ca8a04'; tCtx.strokeStyle = '#fef08a'; tCtx.lineWidth = 2;
            tCtx.fillRect(-36, -34, 72, 68); tCtx.strokeRect(-36, -34, 72, 68);
            tCtx.fillStyle = '#eab308'; tCtx.fillRect(-10, -165, 20, 225); tCtx.strokeRect(-10, -165, 20, 225);
            tCtx.fillStyle = '#1e293b'; tCtx.fillRect(-14, -75, 28, 22); // trolley cabin
            tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 9px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(`🏗️ CẨU GIÀN #${ci + 1}`, 0, 52);
            tCtx.restore();
        });
        // Corrugated Shipping Containers
        for (const c of m.containers) {
            tCtx.fillStyle = 'rgba(0,0,0,0.45)'; tCtx.fillRect(c.x + 7, c.y + 9, c.w, c.h);
            tCtx.fillStyle = c.color; tCtx.fillRect(c.x, c.y, c.w, c.h);
            tCtx.strokeStyle = 'rgba(0,0,0,0.28)'; tCtx.lineWidth = 1.5;
            for (let rx = c.x + 10; rx < c.x + c.w - 4; rx += 10) { tCtx.beginPath(); tCtx.moveTo(rx, c.y + 2); tCtx.lineTo(rx, c.y + c.h - 2); tCtx.stroke(); }
        }
        // Customs Port Checkpoint Gate
        tCtx.save(); tCtx.translate(1520, 1180);
        tCtx.fillStyle = '#1e293b'; tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 2;
        tCtx.fillRect(-48, -16, 24, 32); tCtx.strokeRect(-48, -16, 24, 32);
        for (let bx = -20; bx < 40; bx += 12) { tCtx.fillStyle = ((bx + 20) / 12) % 2 === 0 ? '#ef4444' : '#f8fafc'; tCtx.fillRect(bx, -3, 12, 6); }
        tCtx.fillStyle = '#fde68a'; tCtx.font = 'bold 9px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🚧 TRẠM KIỂM SOÁT HẢI QUAN CẢNG', 6, -22);
        tCtx.restore();
    } else if (m.terrain === 'urban') {
        tCtx.fillStyle = '#293e2b'; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);
        // Main Boulevard + Zebra Crosswalks + Curbs
        tCtx.fillStyle = '#262b30'; tCtx.fillRect(0, 1070, WORLD_W, 230);
        tCtx.fillStyle = '#64748b'; tCtx.fillRect(0, 1064, WORLD_W, 8); tCtx.fillRect(0, 1296, WORLD_W, 8);
        tCtx.strokeStyle = '#eab308'; tCtx.lineWidth = 4.5; tCtx.setLineDash([28, 20]);
        tCtx.beginPath(); tCtx.moveTo(0, 1185); tCtx.lineTo(WORLD_W, 1185); tCtx.stroke(); tCtx.setLineDash([]);
        // Zebra pedestrian crosswalks
        [760, 1240].forEach(zx => {
            tCtx.fillStyle = 'rgba(248,250,252,0.55)';
            for (let zy = 1086; zy < 1280; zy += 26) tCtx.fillRect(zx, zy, 54, 14);
        });
        // Embassy Compound Stone Courtyard & Manicured Lawns
        tCtx.fillStyle = '#525854'; tCtx.fillRect(115, 85, 1770, 940);
        tCtx.fillStyle = '#335236'; tCtx.fillRect(185, 600, 600, 355); tCtx.fillRect(1215, 600, 600, 355);
        tCtx.fillStyle = '#6d736f'; tCtx.fillRect(920, 395, 160, 635); tCtx.fillRect(555, 640, 890, 95);
        tCtx.fillStyle = '#474c4a'; tCtx.fillRect(205, 175, 390, 370); tCtx.fillRect(1405, 175, 390, 370);
        tCtx.fillStyle = '#50524e'; tCtx.fillRect(755, 150, 490, 245);
        // Fountain with marble rim & concentric ripples
        const f = m.fountain;
        tCtx.fillStyle = '#94a3b8'; tCtx.beginPath(); tCtx.arc(f.x, f.y, f.r + 4, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#1e5f7a'; tCtx.beginPath(); tCtx.arc(f.x, f.y, f.r - 8, 0, Math.PI * 2); tCtx.fill();
        tCtx.strokeStyle = 'rgba(186,230,253,0.45)'; tCtx.lineWidth = 2;
        tCtx.beginPath(); tCtx.arc(f.x, f.y, f.r * 0.48, 0, Math.PI * 2); tCtx.stroke();
        // 2 Street Security Checkpoints (Bốt kiểm soát đại lộ)
        [[460, 1185, '🚧 BỐT KIỂM SOÁT TÂY'], [1580, 1185, '🚧 BỐT KIỂM SOÁT ĐÔNG']].forEach(([cx, cy, lbl]) => {
            tCtx.save(); tCtx.translate(cx, cy);
            tCtx.fillStyle = '#1e293b'; tCtx.strokeStyle = '#e2e8f0'; tCtx.lineWidth = 2;
            tCtx.fillRect(-16, -68, 32, 24); tCtx.strokeRect(-16, -68, 32, 24);
            for (let by = -40; by < 56; by += 12) { tCtx.fillStyle = ((by + 40) / 12) % 2 === 0 ? '#ef4444' : '#f8fafc'; tCtx.fillRect(-3, by, 6, 12); }
            tCtx.fillStyle = '#fde68a'; tCtx.font = 'bold 9px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(lbl, 0, -76);
            tCtx.restore();
        });
    }

    else if (m.terrain === 'highland') {
        const g = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        g.addColorStop(0, '#2e452a'); g.addColorStop(0.5, '#3b5633'); g.addColorStop(1, '#283c25');
        tCtx.fillStyle = g; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);
        for (let i = 0; i < 520; i++) {
            tCtx.fillStyle = rand() > 0.48 ? `rgba(88,120,66,${0.12 + rand() * 0.14})` : `rgba(34,52,28,${0.12 + rand() * 0.14})`;
            tCtx.beginPath(); tCtx.arc(rand() * WORLD_W, rand() * WORLD_H, 20 + rand() * 75, 0, Math.PI * 2); tCtx.fill();
        }
        if (m.riverPoints) {
            const drawR = () => {
                tCtx.beginPath(); tCtx.moveTo(m.riverPoints[0].x, m.riverPoints[0].y);
                for (let i = 1; i < m.riverPoints.length; i++) {
                    const p = m.riverPoints[i - 1], c = m.riverPoints[i];
                    tCtx.quadraticCurveTo(p.x, p.y, (p.x + c.x) / 2, (p.y + c.y) / 2);
                }
                tCtx.lineTo(m.riverPoints[m.riverPoints.length - 1].x, m.riverPoints[m.riverPoints.length - 1].y);
            };
            tCtx.save(); tCtx.lineCap = 'round';
            drawR(); tCtx.strokeStyle = '#7a6c52'; tCtx.lineWidth = 98; tCtx.stroke();
            drawR(); tCtx.strokeStyle = '#1e5b6e'; tCtx.lineWidth = 76; tCtx.stroke();
            drawR(); tCtx.strokeStyle = '#2d7a91'; tCtx.lineWidth = 48; tCtx.stroke();
            tCtx.restore();
        }
        if (m.shallowFord) {
            const sf = m.shallowFord;
            tCtx.save(); tCtx.fillStyle = 'rgba(147, 224, 232, 0.3)'; tCtx.beginPath(); tCtx.arc(sf.x, sf.y, sf.r, 0, Math.PI * 2); tCtx.fill();
            for (let i = 0; i < 20; i++) {
                const ang = rand() * Math.PI * 2, rr = rand() * (sf.r - 12);
                tCtx.fillStyle = rand() > 0.5 ? '#94938a' : '#737269';
                tCtx.beginPath(); tCtx.ellipse(sf.x + Math.cos(ang) * rr, sf.y + Math.sin(ang) * rr, 7 + rand() * 8, 5 + rand() * 6, rand() * Math.PI, 0, Math.PI * 2); tCtx.fill();
            }
            tCtx.restore();
        }
        const bridgeList = m.bridges ? m.bridges : (m.bridge ? [m.bridge] : []);
        for (const b of bridgeList) {
            tCtx.save(); tCtx.translate(b.cx, b.cy); tCtx.rotate(b.angle);
            tCtx.fillStyle = 'rgba(0,0,0,0.4)'; tCtx.fillRect(-b.length / 2 + 6, -b.width / 2 + 7, b.length, b.width);
            tCtx.fillStyle = '#7c5534'; tCtx.fillRect(-b.length / 2, -b.width / 2, b.length, b.width);
            tCtx.strokeStyle = '#3f2814'; tCtx.lineWidth = 2;
            for (let px = -b.length / 2 + 10; px < b.length / 2; px += 14) { tCtx.beginPath(); tCtx.moveTo(px, -b.width / 2); tCtx.lineTo(px, b.width / 2); tCtx.stroke(); }
            tCtx.fillStyle = '#4e331b'; tCtx.fillRect(-b.length / 2, -b.width / 2 - 4, b.length, 7); tCtx.fillRect(-b.length / 2, b.width / 2 - 3, b.length, 7);
            tCtx.restore();
        }
    }

    else if (m.terrain === 'island' && m.islandZone) {
        const iz = m.islandZone;
        // Deep tropical ocean backdrop
        const og = tCtx.createRadialGradient(iz.cx, iz.cy, iz.ry * 0.4, iz.cx, iz.cy, WORLD_W * 0.65);
        og.addColorStop(0, '#135068'); og.addColorStop(0.55, '#0d3b50'); og.addColorStop(1, '#082332');
        tCtx.fillStyle = og; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);
        // Shallow turquoise reef halo around island & landing shoal
        tCtx.fillStyle = 'rgba(45, 212, 191, 0.22)';
        tCtx.beginPath(); tCtx.ellipse(iz.cx, iz.cy, iz.rx + 56, iz.ry + 52, 0, 0, Math.PI * 2); tCtx.fill();
        tCtx.beginPath(); tCtx.arc(iz.shoalX, iz.shoalY, iz.shoalR + 34, 0, Math.PI * 2); tCtx.fill();
        // Golden sandy beach ring + landing shoal
        tCtx.fillStyle = '#c4a975';
        tCtx.beginPath(); tCtx.ellipse(iz.cx, iz.cy, iz.rx, iz.ry, 0, 0, Math.PI * 2); tCtx.fill();
        tCtx.beginPath(); tCtx.arc(iz.shoalX, iz.shoalY, iz.shoalR, 0, Math.PI * 2); tCtx.fill();
        // Lush tropical jungle island interior
        tCtx.fillStyle = '#2d4b29';
        tCtx.beginPath(); tCtx.ellipse(iz.cx, iz.cy, iz.rx - 78, iz.ry - 72, 0, 0, Math.PI * 2); tCtx.fill();
        for (let i = 0; i < 280; i++) {
            const ang = rand() * Math.PI * 2, rad = Math.sqrt(rand()) * 0.85;
            const px = iz.cx + Math.cos(ang) * (iz.rx - 90) * rad;
            const py = iz.cy + Math.sin(ang) * (iz.ry - 85) * rad;
            tCtx.fillStyle = rand() > 0.5 ? 'rgba(72,112,56,0.18)' : 'rgba(26,48,24,0.18)';
            tCtx.beginPath(); tCtx.arc(px, py, 24 + rand() * 58, 0, Math.PI * 2); tCtx.fill();
        }
        // Coastal dirt road connecting bunkers
        tCtx.save(); tCtx.strokeStyle = 'rgba(130, 112, 82, 0.5)'; tCtx.lineWidth = 44; tCtx.lineCap = 'round';
        tCtx.beginPath(); tCtx.moveTo(810, 960); tCtx.quadraticCurveTo(1320, 920, 1780, 880); tCtx.stroke(); tCtx.restore();
    }

    else if (m.terrain === 'whitehouse') {
        // Nighttime manicured White House grounds & Pennsylvania Ave
        tCtx.fillStyle = '#1b2e21'; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);
        // South Avenue asphalt road
        tCtx.fillStyle = '#252a30'; tCtx.fillRect(0, 1190, WORLD_W, 310);
        tCtx.strokeStyle = '#eab308'; tCtx.lineWidth = 4.5; tCtx.setLineDash([28, 20]);
        tCtx.beginPath(); tCtx.moveTo(0, 1345); tCtx.lineTo(WORLD_W, 1345); tCtx.stroke(); tCtx.setLineDash([]);
        // South Lawn lush green grounds inside perimeter
        tCtx.fillStyle = '#24402a'; tCtx.fillRect(180, 100, 2040, 1040);
        // Circular ceremonial gravel/asphalt driveway around South Lawn
        tCtx.save();
        tCtx.strokeStyle = '#474f54'; tCtx.lineWidth = 76;
        tCtx.beginPath(); tCtx.ellipse(1200, 860, 620, 240, 0, 0, Math.PI * 2); tCtx.stroke();
        tCtx.fillStyle = '#535b61'; tCtx.fillRect(1120, 480, 160, 665);
        tCtx.restore();
        // Colonnades connecting West Wing, Residence & East Wing
        tCtx.fillStyle = '#cbd5e1';
        tCtx.fillRect(780, 340, 140, 90);
        tCtx.fillRect(1480, 340, 140, 90);
        // Gleaming White Marble / Limestone Floors for White House Wings & Oval Office
        tCtx.fillStyle = '#d6d3d1'; tCtx.fillRect(340, 240, 440, 280); // West Wing
        tCtx.fillStyle = '#d6d3d1'; tCtx.fillRect(1620, 240, 440, 280); // East Wing
        tCtx.fillStyle = '#e7e5e4'; tCtx.fillRect(920, 170, 560, 310); // Executive Residence
        // Oval Office iconic blue-gold carpet inside Residence
        tCtx.fillStyle = '#1e3a5f';
        tCtx.beginPath(); tCtx.ellipse(1030, 260, 74, 54, 0, 0, Math.PI * 2); tCtx.fill();
        tCtx.strokeStyle = '#fbbf24'; tCtx.lineWidth = 3; tCtx.stroke();
        // South Lawn Fountain
        const f = m.fountain;
        tCtx.fillStyle = '#94a3b8'; tCtx.beginPath(); tCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#1e5b75'; tCtx.beginPath(); tCtx.arc(f.x, f.y, f.r - 10, 0, Math.PI * 2); tCtx.fill();
        // Marine One Helipad H
        const ex = m.extraction;
        tCtx.save(); tCtx.strokeStyle = 'rgba(52,211,153,0.55)'; tCtx.lineWidth = 4;
        tCtx.beginPath(); tCtx.arc(ex.x, ex.y, 68, 0, Math.PI * 2); tCtx.stroke();
        tCtx.fillStyle = 'rgba(52,211,153,0.55)'; tCtx.font = '900 46px Inter'; tCtx.textAlign = 'center'; tCtx.textBaseline = 'middle';
        tCtx.fillText('H', ex.x, ex.y + 2); tCtx.restore();
    } else if (m.terrain === 'airfield') {
        // Late-winter Eastern European airfield grassland + concrete tarmac (Antonov / Hostomel 2022)
        const g = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        g.addColorStop(0, '#384031'); g.addColorStop(0.5, '#414737'); g.addColorStop(1, '#31382b');
        tCtx.fillStyle = g; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Main Concrete Apron & Hangar Tarmac (North-Central)
        tCtx.fillStyle = '#474c4f';
        tCtx.fillRect(580, 220, 1680, 620);
        tCtx.strokeStyle = 'rgba(255,255,255,0.06)'; tCtx.lineWidth = 1.2;
        for (let gx = 580; gx <= 2260; gx += 60) { tCtx.beginPath(); tCtx.moveTo(gx, 220); tCtx.lineTo(gx, 840); tCtx.stroke(); }
        for (let gy = 220; gy <= 840; gy += 60) { tCtx.beginPath(); tCtx.moveTo(580, gy); tCtx.lineTo(2260, gy); tCtx.stroke(); }

        // Connecting Taxiways from Apron to Main Runway
        tCtx.fillStyle = '#3f4448';
        tCtx.fillRect(740, 840, 120, 220);
        tCtx.fillRect(1360, 840, 140, 220);
        tCtx.fillRect(1980, 840, 120, 220);
        tCtx.strokeStyle = '#eab308'; tCtx.lineWidth = 3; tCtx.setLineDash([14, 10]);
        [800, 1430, 2040].forEach(tx => { tCtx.beginPath(); tCtx.moveTo(tx, 840); tCtx.lineTo(tx, 1070); tCtx.stroke(); });
        tCtx.setLineDash([]);

        // Massive Main Concrete Runway (East-West across lower half)
        const ry = 1040, rh = 240;
        tCtx.fillStyle = '#2d3236';
        tCtx.fillRect(120, ry, WORLD_W - 240, rh);
        tCtx.strokeStyle = 'rgba(255,255,255,0.45)'; tCtx.lineWidth = 4;
        tCtx.strokeRect(126, ry + 6, WORLD_W - 252, rh - 12);
        // White runway threshold piano keys (both ends)
        tCtx.fillStyle = 'rgba(241,245,249,0.65)';
        for (let k = 0; k < 7; k++) {
            tCtx.fillRect(150, ry + 22 + k * 30, 62, 14);
            tCtx.fillRect(WORLD_W - 212, ry + 22 + k * 30, 62, 14);
        }
        // Runway centerline dashes & designation numbers
        tCtx.strokeStyle = 'rgba(248,250,252,0.72)'; tCtx.lineWidth = 5; tCtx.setLineDash([42, 34]);
        tCtx.beginPath(); tCtx.moveTo(260, ry + rh / 2); tCtx.lineTo(WORLD_W - 260, ry + rh / 2); tCtx.stroke();
        tCtx.setLineDash([]);
        tCtx.save();
        tCtx.fillStyle = 'rgba(248,250,252,0.34)'; tCtx.font = '900 42px "JetBrains Mono", monospace';
        tCtx.textAlign = 'center'; tCtx.textBaseline = 'middle';
        tCtx.fillText('15', 310, ry + rh / 2);
        tCtx.fillText('33', WORLD_W - 310, ry + rh / 2);
        tCtx.font = '800 16px "JetBrains Mono", monospace';
        tCtx.fillText('ANTONOV INTERNATIONAL AIRPORT (GML) // ĐƯỜNG BĂNG 3500M', WORLD_W / 2, ry + rh - 24);
        tCtx.restore();
    } else if (m.terrain === 'cambodia') {
        // Distinct Cambodian reddish-ochre laterite jungle soil, muddy forest trails & sandstone temple plazas!
        const g = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        g.addColorStop(0, '#3e3222'); g.addColorStop(0.5, '#4c3825'); g.addColorStop(1, '#2f3521');
        tCtx.fillStyle = g; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);
        // Reddish laterite earth clearings & winding muddy trails (no paved roads!)
        for (let i = 0; i < 45; i++) {
            tCtx.fillStyle = i % 2 === 0 ? 'rgba(138, 76, 42, 0.22)' : 'rgba(34, 62, 30, 0.26)';
            tCtx.beginPath();
            tCtx.ellipse(rand() * WORLD_W, rand() * WORLD_H, 80 + rand() * 140, 45 + rand() * 85, rand() * Math.PI, 0, Math.PI * 2);
            tCtx.fill();
        }
        // Winding muddy forest footpath connecting South-West jungle to the Ancient Pagodas
        tCtx.save();
        tCtx.strokeStyle = 'rgba(122, 74, 44, 0.55)'; tCtx.lineWidth = 28; tCtx.lineCap = 'round'; tCtx.lineJoin = 'round';
        tCtx.beginPath(); tCtx.moveTo(250, 1470); tCtx.quadraticCurveTo(640, 1220, 820, 940); tCtx.quadraticCurveTo(1100, 740, 1310, 520); tCtx.stroke();
        tCtx.strokeStyle = 'rgba(72, 44, 24, 0.42)'; tCtx.lineWidth = 10; tCtx.setLineDash([14, 12]); tCtx.stroke(); tCtx.setLineDash([]);
        tCtx.restore();
        // River & Bamboo Bridge & Shallow Ford
        if (m.riverPoints) {
            tCtx.save(); tCtx.lineCap = 'round'; tCtx.lineJoin = 'round';
            tCtx.strokeStyle = '#5c462e'; tCtx.lineWidth = 96;
            tCtx.beginPath(); m.riverPoints.forEach((p, idx) => idx === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y)); tCtx.stroke();
            tCtx.strokeStyle = '#25423d'; tCtx.lineWidth = 74; tCtx.stroke();
            tCtx.strokeStyle = '#315950'; tCtx.lineWidth = 42; tCtx.stroke();
            tCtx.restore();
        }
        if (m.shallowFord) {
            tCtx.save(); tCtx.fillStyle = 'rgba(138, 120, 82, 0.42)';
            tCtx.beginPath(); tCtx.arc(m.shallowFord.x, m.shallowFord.y, m.shallowFord.r, 0, Math.PI * 2); tCtx.fill();
            tCtx.restore();
        }
        if (m.bridge) {
            const br = m.bridge;
            tCtx.save(); tCtx.translate(br.cx, br.cy); tCtx.rotate(br.angle);
            tCtx.fillStyle = 'rgba(0,0,0,0.45)'; tCtx.fillRect(-br.length / 2 + 5, -br.width / 2 + 6, br.length, br.width);
            tCtx.fillStyle = '#6b4c28'; tCtx.strokeStyle = '#2e1e0d'; tCtx.lineWidth = 2.5;
            tCtx.fillRect(-br.length / 2, -br.width / 2, br.length, br.width); tCtx.strokeRect(-br.length / 2, -br.width / 2, br.length, br.width);
            tCtx.strokeStyle = '#3d2811'; tCtx.lineWidth = 1.6;
            for (let x = -br.length / 2 + 8; x < br.length / 2; x += 9) { tCtx.beginPath(); tCtx.moveTo(x, -br.width / 2); tCtx.lineTo(x, br.width / 2); tCtx.stroke(); }
            tCtx.restore();
        }
    } else if (m.terrain === 'karst1979') {
        // Distinct Ha Giang 1979 cold misty limestone karst highland, terraced rock contours & red-clay trails!
        const g = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        g.addColorStop(0, '#27302d'); g.addColorStop(0.5, '#333d38'); g.addColorStop(1, '#222b28');
        tCtx.fillStyle = g; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);
        // Topographic karst elevation contour bands across the mountain slope
        tCtx.save();
        tCtx.strokeStyle = 'rgba(180, 195, 185, 0.12)'; tCtx.lineWidth = 2;
        for (let gy = 180; gy < WORLD_H; gy += 150) {
            tCtx.beginPath(); tCtx.moveTo(0, gy);
            for (let gx = 0; gx <= WORLD_W; gx += 160) tCtx.lineTo(gx, gy + Math.sin(gx * 0.004 + gy * 0.01) * 34);
            tCtx.stroke();
        }
        tCtx.restore();
        // Rocky limestone scree patches
        for (let i = 0; i < 40; i++) {
            tCtx.fillStyle = i % 2 === 0 ? 'rgba(100, 114, 108, 0.22)' : 'rgba(42, 54, 48, 0.28)';
            tCtx.beginPath(); tCtx.ellipse(rand() * WORLD_W, rand() * WORLD_H, 60 + rand() * 110, 35 + rand() * 70, rand() * Math.PI, 0, Math.PI * 2); tCtx.fill();
        }
        if (m.riverPoints) {
            tCtx.save(); tCtx.lineCap = 'round'; tCtx.lineJoin = 'round';
            tCtx.strokeStyle = '#474f4c'; tCtx.lineWidth = 92;
            tCtx.beginPath(); m.riverPoints.forEach((p, idx) => idx === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y)); tCtx.stroke();
            tCtx.strokeStyle = '#1b3842'; tCtx.lineWidth = 70; tCtx.stroke();
            tCtx.restore();
        }
        if (m.shallowFord) {
            tCtx.save(); tCtx.fillStyle = 'rgba(148, 163, 184, 0.35)';
            tCtx.beginPath(); tCtx.arc(m.shallowFord.x, m.shallowFord.y, m.shallowFord.r, 0, Math.PI * 2); tCtx.fill();
            tCtx.restore();
        }
        if (m.bridge) {
            const br = m.bridge;
            tCtx.save(); tCtx.translate(br.cx, br.cy); tCtx.rotate(br.angle);
            tCtx.fillStyle = '#5c4328'; tCtx.strokeStyle = '#1f160d'; tCtx.lineWidth = 2.5;
            tCtx.fillRect(-br.length / 2, -br.width / 2, br.length, br.width); tCtx.strokeRect(-br.length / 2, -br.width / 2, br.length, br.width);
            tCtx.restore();
        }
    } else if (m.terrain === 'utapao') {
        // U-Tapao Royal Thai Airfield (1972): Tropical coastal grass, giant B-52 concrete tarmac & Runway 18/36!
        const g = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        g.addColorStop(0, '#273524'); g.addColorStop(0.5, '#2f3d29'); g.addColorStop(1, '#202d20');
        tCtx.fillStyle = g; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);
        // Connecting Taxiways
        tCtx.fillStyle = '#3b4044';
        [720, 1240, 1760, 2280].forEach(tx => { tCtx.fillRect(tx - 48, 750, 96, 380); });
        // Giant Concrete Runway 18/36 across lower mid-map
        const ry = 1120, rh = 230;
        tCtx.fillStyle = '#262b2f';
        tCtx.fillRect(140, ry, WORLD_W - 280, rh);
        tCtx.strokeStyle = 'rgba(255,255,255,0.42)'; tCtx.lineWidth = 4;
        tCtx.strokeRect(146, ry + 6, WORLD_W - 292, rh - 12);
        tCtx.fillStyle = 'rgba(241,245,249,0.62)';
        for (let k = 0; k < 6; k++) {
            tCtx.fillRect(170, ry + 26 + k * 32, 58, 14);
            tCtx.fillRect(WORLD_W - 228, ry + 26 + k * 32, 58, 14);
        }
        tCtx.strokeStyle = 'rgba(253,224,71,0.55)'; tCtx.lineWidth = 4; tCtx.setLineDash([42, 34]);
        tCtx.beginPath(); tCtx.moveTo(280, ry + rh / 2); tCtx.lineTo(WORLD_W - 280, ry + rh / 2); tCtx.stroke();
        tCtx.setLineDash([]);
        tCtx.save();
        tCtx.fillStyle = 'rgba(248,250,252,0.32)'; tCtx.font = '900 38px "JetBrains Mono", monospace';
        tCtx.textAlign = 'center'; tCtx.textBaseline = 'middle';
        tCtx.fillText('18', 330, ry + rh / 2);
        tCtx.fillText('36', WORLD_W - 330, ry + rh / 2);
        tCtx.font = '800 15px "JetBrains Mono", monospace';
        tCtx.fillText('U-TAPAO ROYAL THAI AIRFIELD (1972) // STRATEGIC B-52 RUNWAY', WORLD_W / 2, ry + rh - 24);
        tCtx.restore();
    } else if (m.terrain === 'hust') {
        // HUST (Đại học Bách Khoa Hà Nội) Mega Campus (3400x2400): Warm paved avenues, lush green lawns, Fountain Plaza & Hồ Tiền!
        tCtx.fillStyle = '#d6caa8'; // Warm campus paved walkway / stone plaza base
        tCtx.fillRect(0, 0, WORLD_W, WORLD_H);
        // Soften walkway tone into rich tactical daylight/olive-sand diorama palette
        tCtx.fillStyle = 'rgba(42, 48, 38, 0.62)';
        tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Lush Green Campus Park Lawns (Quảng trường Trần Đại Nghĩa, Đài Phun Nước, Bãi xe C9, Khu D & Thư viện)
        const lawns = [
            { x: 260, y: 150, w: 680, h: 140 },   // Bãi xe C2
            { x: 1020, y: 140, w: 660, h: 100 },  // Bãi xe C1
            { x: 280, y: 520, w: 740, h: 630 },   // Quảng trường Trần Đại Nghĩa & C2/C9
            { x: 1120, y: 510, w: 470, h: 580 },  // Đài Phun Nước Bách Khoa
            { x: 260, y: 1180, w: 720, h: 310 },  // Bãi xe C9
            { x: 1020, y: 1260, w: 460, h: 210 }, // Vườn hoa Quảng trường Ngã 5
            { x: 1620, y: 1220, w: 820, h: 270 }, // Vườn cây C10 & Nhà xe C5
            { x: 2560, y: 920, w: 580, h: 590 },  // Khuôn viên C7
            { x: 760, y: 1610, w: 1020, h: 710 }, // Khu D2-D6-D8-Việt Đức-Hồ Tiền
            { x: 1860, y: 1610, w: 660, h: 710 }, // Khuôn viên Thư viện Tạ Quang Bửu & D9
            { x: 2600, y: 1610, w: 560, h: 660 }  // Khuôn viên D3-D5-D7
        ];
        lawns.forEach(ln => {
            tCtx.fillStyle = '#294a2f';
            drawRoundRect(tCtx, ln.x, ln.y, ln.w, ln.h, 16); tCtx.fill();
            tCtx.strokeStyle = 'rgba(134, 239, 172, 0.22)'; tCtx.lineWidth = 2; tCtx.stroke();
        });

        // 3 Iconic Perimeter Streets: Đại Cồ Việt (North), Giải Phóng (West), Trần Đại Nghĩa (East-SE)
        tCtx.save();
        tCtx.fillStyle = '#2a2e30';
        tCtx.fillRect(0, 20, WORLD_W, 88);          // Đường Đại Cồ Việt
        tCtx.fillRect(20, 20, 96, WORLD_H - 40);    // Đường Giải Phóng
        // Đường Trần Đại Nghĩa curving down the East & SE edge
        tCtx.strokeStyle = '#2a2e30'; tCtx.lineWidth = 86; tCtx.lineCap = 'round';
        tCtx.beginPath(); tCtx.moveTo(2120, 80); tCtx.lineTo(3280, 820); tCtx.lineTo(3260, 1850); tCtx.lineTo(2680, 2360); tCtx.stroke();
        // Yellow street lane dashes
        tCtx.strokeStyle = '#eab308'; tCtx.lineWidth = 3; tCtx.setLineDash([24, 20]);
        tCtx.beginPath(); tCtx.moveTo(100, 64); tCtx.lineTo(2120, 64); tCtx.stroke();
        tCtx.beginPath(); tCtx.moveTo(68, 100); tCtx.lineTo(68, WORLD_H - 40); tCtx.stroke();
        tCtx.beginPath(); tCtx.moveTo(2140, 92); tCtx.lineTo(3280, 820); tCtx.lineTo(3260, 1850); tCtx.lineTo(2680, 2360); tCtx.stroke();
        tCtx.setLineDash([]);
        // Street names
        tCtx.fillStyle = 'rgba(254, 240, 138, 0.65)'; tCtx.font = '800 18px "JetBrains Mono", monospace';
        tCtx.fillText('ĐẠI LỘ BẮC CÔNG VIÊN X', 1120, 56);
        tCtx.save(); tCtx.translate(58, 1180); tCtx.rotate(-Math.PI / 2); tCtx.fillText('ĐẠI LỘ TÂY CÔNG VIÊN X', 0, 0); tCtx.restore();
        tCtx.save(); tCtx.translate(3252, 1380); tCtx.rotate(-Math.PI / 2); tCtx.fillText('ĐẠI LỘ ĐÔNG CÔNG VIÊN X', 0, 0); tCtx.restore();
        tCtx.restore();

        // Iconic Đài Phun Nước Bách Khoa (Central Fountain Plaza)
        tCtx.save();
        tCtx.fillStyle = '#38bdf8'; tCtx.strokeStyle = '#bae6fd'; tCtx.lineWidth = 3;
        tCtx.beginPath(); tCtx.arc(1355, 800, 58, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = '#e0f2fe'; tCtx.beginPath(); tCtx.arc(1355, 800, 22, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = 'rgba(255,255,255,0.72)'; tCtx.font = '800 14px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('ĐÀI PHUN NƯỚC CÔNG VIÊN X', 1355, 885);
        tCtx.fillText('QUẢNG TRƯỜNG NGÃ 5', 1320, 1215);
        tCtx.fillText('QUẢNG TRƯỜNG TÂY CÔNG VIÊN X', 540, 820);
        tCtx.restore();

        // Iconic Hồ Tiền (Large Scenic Lake South-Center!)
        if (m.lakeRect) {
            const lk = m.lakeRect;
            tCtx.save();
            tCtx.fillStyle = '#5c594c';
            drawRoundRect(tCtx, lk.x - 10, lk.y - 10, lk.w + 20, lk.h + 20, 34); tCtx.fill();
            const lg = tCtx.createLinearGradient(lk.x, lk.y, lk.x + lk.w, lk.y + lk.h);
            lg.addColorStop(0, '#1d5d7a'); lg.addColorStop(0.5, '#174963'); lg.addColorStop(1, '#12394f');
            tCtx.fillStyle = lg;
            drawRoundRect(tCtx, lk.x, lk.y, lk.w, lk.h, 28); tCtx.fill();
            tCtx.strokeStyle = 'rgba(125, 211, 252, 0.4)'; tCtx.lineWidth = 2.5; tCtx.stroke();
            tCtx.fillStyle = 'rgba(224, 242, 254, 0.72)'; tCtx.font = '900 22px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText('HỒ TRUNG TÂM X', lk.x + lk.w / 2, lk.y + lk.h / 2 + 6);
            tCtx.restore();
        }
    } else if (m.terrain === 'hoangsa') {
        // Reclaimed Polygonal Island Military Base (Hoàng Sa — 4000x2500): Authentic angular seawall, protruding Runway Peninsula & recessed Harbor Basin!
        const og = tCtx.createRadialGradient(WORLD_W * 0.5, WORLD_H * 0.5, 800, WORLD_W * 0.5, WORLD_H * 0.5, WORLD_W * 0.65);
        og.addColorStop(0, '#0f627a'); og.addColorStop(0.55, '#0a3f59'); og.addColorStop(1, '#062236');
        tCtx.fillStyle = og; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        const poly = m.islandPoly;
        const tracePoly = (scale = 1.0) => {
            tCtx.beginPath();
            poly.forEach((p, idx) => {
                const px = WORLD_W * 0.5 + (p.x - WORLD_W * 0.5) * scale;
                const py = WORLD_H * 0.5 + (p.y - WORLD_H * 0.5) * scale;
                if (idx === 0) tCtx.moveTo(px, py); else tCtx.lineTo(px, py);
            });
            tCtx.closePath();
        };

        tCtx.save();
        // Outer turquoise coral reef shelf & foaming surf contour (non-elliptical, follows angular island!)
        tracePoly(1.06);
        tCtx.fillStyle = 'rgba(45, 212, 191, 0.22)'; tCtx.fill();
        tracePoly(1.028);
        tCtx.strokeStyle = 'rgba(224, 242, 254, 0.42)'; tCtx.lineWidth = 5; tCtx.setLineDash([24, 18]); tCtx.stroke();
        tCtx.setLineDash([]);

        // Concrete seawall breakwater & coral sand apron
        tracePoly(1.008);
        tCtx.fillStyle = '#b9a984'; tCtx.fill();
        tCtx.strokeStyle = '#52525b'; tCtx.lineWidth = 10; tCtx.stroke();

        // Main reclaimed island landmass
        tracePoly(0.992);
        const ig = tCtx.createLinearGradient(400, 300, 3600, 2200);
        ig.addColorStop(0, '#3b4b35'); ig.addColorStop(0.5, '#484f3b'); ig.addColorStop(1, '#324030');
        tCtx.fillStyle = ig; tCtx.fill();

        // Concrete Road Network connecting Harbor -> Mess/Barracks -> HQ -> Runway -> East Breakwater
        tCtx.strokeStyle = '#474c50'; tCtx.lineWidth = 42; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        tCtx.moveTo(640, 1740); tCtx.lineTo(1240, 1740); tCtx.lineTo(1240, 1080);
        tCtx.lineTo(2780, 1080); tCtx.lineTo(3420, 680);
        tCtx.moveTo(1980, 1080); tCtx.lineTo(1980, 1860);
        tCtx.stroke();
        tCtx.strokeStyle = 'rgba(253, 224, 71, 0.42)'; tCtx.lineWidth = 2.5; tCtx.setLineDash([18, 16]); tCtx.stroke();
        tCtx.setLineDash([]);

        // Massive Military Runway 05/23 stretching across the Northern reclaimed peninsula!
        const ry = 430, rh = 215;
        tCtx.fillStyle = '#292e33';
        tCtx.fillRect(680, ry, 2680, rh);
        tCtx.strokeStyle = 'rgba(255,255,255,0.48)'; tCtx.lineWidth = 4;
        tCtx.strokeRect(686, ry + 6, 2668, rh - 12);
        tCtx.fillStyle = 'rgba(241,245,249,0.62)';
        for (let k = 0; k < 6; k++) {
            tCtx.fillRect(715, ry + 22 + k * 30, 56, 13);
            tCtx.fillRect(3290, ry + 22 + k * 30, 56, 13);
        }
        tCtx.strokeStyle = 'rgba(248,250,252,0.72)'; tCtx.lineWidth = 4.5; tCtx.setLineDash([42, 32]);
        tCtx.beginPath(); tCtx.moveTo(810, ry + rh / 2); tCtx.lineTo(3240, ry + rh / 2); tCtx.stroke();
        tCtx.setLineDash([]);
        tCtx.fillStyle = 'rgba(248,250,252,0.34)'; tCtx.font = '900 34px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('05', 860, ry + rh / 2 + 11); tCtx.fillText('23', 3180, ry + rh / 2 + 11);
        tCtx.font = '800 15px "JetBrains Mono", monospace';
        tCtx.fillText('ĐƯỜNG BĂNG QUÂN SỰ ĐẢO A2 (3000M)', 2020, ry + rh - 22);

        // Garrison Football Pitch (Sân Bóng Đá Quân Nhân)
        const fx = 1140, fy = 1220, fw = 480, fh = 290;
        tCtx.fillStyle = '#1f6e3c'; tCtx.fillRect(fx, fy, fw, fh);
        for (let s = 0; s < 8; s += 2) { tCtx.fillStyle = 'rgba(255,255,255,0.05)'; tCtx.fillRect(fx + s * (fw / 8), fy, fw / 8, fh); }
        tCtx.strokeStyle = 'rgba(255,255,255,0.72)'; tCtx.lineWidth = 2.5;
        tCtx.strokeRect(fx + 8, fy + 8, fw - 16, fh - 16);
        tCtx.beginPath(); tCtx.moveTo(fx + fw / 2, fy + 8); tCtx.lineTo(fx + fw / 2, fy + fh - 8); tCtx.stroke();
        tCtx.beginPath(); tCtx.arc(fx + fw / 2, fy + fh / 2, 42, 0, Math.PI * 2); tCtx.stroke();
        tCtx.strokeRect(fx + 8, fy + fh / 2 - 64, 58, 128);
        tCtx.strokeRect(fx + fw - 66, fy + fh / 2 - 64, 58, 128);
        tCtx.fillStyle = 'rgba(255,255,255,0.58)'; tCtx.font = 'bold 13px "JetBrains Mono", monospace';
        tCtx.fillText('⚽ SÂN BÓNG ĐÁ DOANH TRẠI', fx + fw / 2, fy + fh - 18);

        // Coastal Trench Network (Hầm hào phòng thủ dọc bờ Nam & Đông Nam)
        tCtx.strokeStyle = '#3b2f21'; tCtx.lineWidth = 15; tCtx.lineCap = 'round';
        tCtx.beginPath(); tCtx.moveTo(1080, 1980); tCtx.lineTo(1920, 2060); tCtx.lineTo(2860, 1940); tCtx.stroke();
        tCtx.strokeStyle = '#241c13'; tCtx.lineWidth = 6.5; tCtx.stroke();

        // Flank A & B Insertion Labels
        tCtx.fillStyle = 'rgba(134, 239, 172, 0.88)'; tCtx.font = '900 22px "JetBrains Mono", monospace';
        tCtx.fillText('⚓ MŨI A (CẦU CẢNG TÂY NAM)', 660, 1890);
        tCtx.fillText('🚤 MŨI B (ĐÊ ĐÔNG BẮC SÂN BAY)', 3460, 485);
        tCtx.restore();
    } else if (m.terrain === 'spaceport') {
        // Cape Canaveral SpaceX Launch Complex (3600x2300): Coastal Florida scrub, Atlantic Ocean East, Crawlerway, LC-39A Pad & LZ-1!
        const g = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        g.addColorStop(0, '#2d3b2d'); g.addColorStop(0.65, '#344132'); g.addColorStop(1, '#2a372a');
        tCtx.fillStyle = g; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Atlantic Ocean coastline along the far East edge
        tCtx.save();
        tCtx.fillStyle = '#b9a67e';
        tCtx.beginPath(); tCtx.moveTo(3180, 0); tCtx.quadraticCurveTo(3110, 1150, 3220, WORLD_H); tCtx.lineTo(WORLD_W, WORLD_H); tCtx.lineTo(WORLD_W, 0); tCtx.closePath(); tCtx.fill();
        tCtx.fillStyle = '#0c4a6e';
        tCtx.beginPath(); tCtx.moveTo(3270, 0); tCtx.quadraticCurveTo(3200, 1150, 3310, WORLD_H); tCtx.lineTo(WORLD_W, WORLD_H); tCtx.lineTo(WORLD_W, 0); tCtx.closePath(); tCtx.fill();
        tCtx.strokeStyle = 'rgba(224,242,254,0.38)'; tCtx.lineWidth = 4; tCtx.setLineDash([18, 14]); tCtx.stroke(); tCtx.setLineDash([]);

        // Giant Crawlerway dual-track gravel road connecting VAB -> Launch Pad LC-39A
        tCtx.fillStyle = '#52525b';
        tCtx.fillRect(1020, 460, 1780, 150);
        tCtx.fillStyle = '#3f3f46';
        tCtx.fillRect(1020, 482, 1780, 38);
        tCtx.fillRect(1020, 550, 1780, 38);

        // Concrete Campus Access Roads
        tCtx.strokeStyle = '#3b4046'; tCtx.lineWidth = 52; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        tCtx.moveTo(320, 1940); tCtx.lineTo(1760, 1940); tCtx.lineTo(1760, 1180); tCtx.lineTo(2760, 1180);
        tCtx.moveTo(1060, 1940); tCtx.lineTo(1060, 540);
        tCtx.stroke();
        tCtx.strokeStyle = 'rgba(250, 204, 21, 0.45)'; tCtx.lineWidth = 2.5; tCtx.setLineDash([18, 16]); tCtx.stroke(); tCtx.setLineDash([]);

        // Launch Pad LC-39A Octagonal Concrete Apron & Flame Trench (North-East)
        const px = 2780, py = 535;
        tCtx.fillStyle = '#474d54'; tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 3;
        drawRoundRect(tCtx, px - 220, py - 210, 440, 420, 36); tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = '#18181b'; tCtx.fillRect(px - 110, py - 34, 220, 68); // Flame trench
        // Top-down Starship / Falcon Heavy Launch Vehicle on Pad!
        tCtx.fillStyle = '#e2e8f0'; tCtx.strokeStyle = '#0f172a'; tCtx.lineWidth = 2.5;
        tCtx.beginPath(); tCtx.arc(px, py, 32, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = '#38bdf8'; tCtx.beginPath(); tCtx.arc(px, py, 14, 0, Math.PI * 2); tCtx.fill();
        // Cryogenic LOX / Methane White Storage Spheres
        [[2480, 320], [2480, 740], [2980, 320]].forEach(([tx, ty]) => {
            tCtx.fillStyle = 'rgba(0,0,0,0.4)'; tCtx.beginPath(); tCtx.arc(tx + 6, ty + 8, 32, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#cbd5e1'; tCtx.strokeStyle = '#475569'; tCtx.lineWidth = 2;
            tCtx.beginPath(); tCtx.arc(tx, ty, 30, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        });
        tCtx.fillStyle = 'rgba(226, 232, 240, 0.55)'; tCtx.font = '900 15px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🚀 BỆ PHÓNG LC-39A // STARSHIP & FALCON', px, py + 195);

        // SpaceX Landing Zone LZ-1 Concrete Pad with Giant X (South-West Insertion/Extraction)
        const lx = 340, ly = 1940;
        tCtx.fillStyle = '#374151'; tCtx.strokeStyle = 'rgba(255,255,255,0.55)'; tCtx.lineWidth = 4;
        tCtx.beginPath(); tCtx.arc(lx, ly, 120, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        tCtx.strokeStyle = 'rgba(255,255,255,0.38)'; tCtx.lineWidth = 10;
        tCtx.beginPath(); tCtx.moveTo(lx - 52, ly - 52); tCtx.lineTo(lx + 52, ly + 52); tCtx.moveTo(lx + 52, ly - 52); tCtx.lineTo(lx - 52, ly + 52); tCtx.stroke();
        tCtx.fillStyle = 'rgba(186, 230, 253, 0.72)'; tCtx.font = '800 13px "JetBrains Mono", monospace';
        tCtx.fillText('SPACEX LANDING ZONE LZ-1', lx, ly + 140);
        tCtx.restore();
    } else if (m.terrain === 'atoll_a3') {
        // MEGA MAP OP-29 CHIẾN DỊCH A3 (4600x3200): C-shaped coral atoll, central lagoon, diagonal runway, piers, zigzag trenches, Chinese-style structures & NE Aircraft Carrier!
        const og = tCtx.createRadialGradient(2300, 1550, 600, 2300, 1550, 2900);
        og.addColorStop(0, '#0d5e7a'); og.addColorStop(0.55, '#093e59'); og.addColorStop(1, '#051f33');
        tCtx.fillStyle = og; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        const tracePoly = (pts, scale = 1.0, cx = 2050, cy = 1580) => {
            tCtx.beginPath();
            pts.forEach((p, idx) => {
                const px = cx + (p.x - cx) * scale;
                const py = cy + (p.y - cy) * scale;
                if (idx === 0) tCtx.moveTo(px, py); else tCtx.lineTo(px, py);
            });
            tCtx.closePath();
        };

        tCtx.save();
        // Outer coral reef shelf & surf foam
        tracePoly(m.islandPoly, 1.045);
        tCtx.fillStyle = 'rgba(45, 212, 191, 0.22)'; tCtx.fill();
        tracePoly(m.islandPoly, 1.022);
        tCtx.strokeStyle = 'rgba(224, 242, 254, 0.42)'; tCtx.lineWidth = 5; tCtx.setLineDash([24, 16]); tCtx.stroke(); tCtx.setLineDash([]);

        // Seawall yellow-tan sandy beach rim & concrete breakwater
        tracePoly(m.islandPoly, 1.004);
        tCtx.fillStyle = '#c9b483'; tCtx.fill();
        tCtx.strokeStyle = '#64748b'; tCtx.lineWidth = 9; tCtx.stroke();

        // Reclaimed island landmass
        tracePoly(m.islandPoly, 0.99);
        const ig = tCtx.createLinearGradient(500, 200, 3600, 2700);
        ig.addColorStop(0, '#3a4c34'); ig.addColorStop(0.5, '#45513a'); ig.addColorStop(1, '#31422e');
        tCtx.fillStyle = ig; tCtx.fill();

        // Central Turquoise Coral Lagoon (carved out of the C-shaped atoll!)
        if (m.lagoonPoly) {
            tracePoly(m.lagoonPoly, 1.02, 2180, 1480);
            tCtx.fillStyle = '#a89a72'; tCtx.fill();
            tracePoly(m.lagoonPoly, 1.0, 2180, 1480);
            const lg = tCtx.createRadialGradient(2180, 1480, 140, 2180, 1480, 820);
            lg.addColorStop(0, '#1484a3'); lg.addColorStop(0.7, '#0f6682'); lg.addColorStop(1, '#0b4d66');
            tCtx.fillStyle = lg; tCtx.fill();
            tCtx.strokeStyle = 'rgba(186, 230, 253, 0.42)'; tCtx.lineWidth = 3.5; tCtx.stroke();
        }

        // Concrete Piers jutting into Central Lagoon (BẾN TÀU BẮC & BẾN TÀU NAM)
        for (const pp of (m.pierPolys || [])) {
            tCtx.beginPath();
            pp.forEach((p, idx) => idx === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y));
            tCtx.closePath();
            tCtx.fillStyle = '#6b4f4b'; tCtx.fill();
            tCtx.strokeStyle = '#d6d3d1'; tCtx.lineWidth = 3; tCtx.stroke();
        }
        tCtx.fillStyle = 'rgba(254, 226, 226, 0.85)'; tCtx.font = '900 16px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('⚓ BẾN TÀU BẮC', 1590, 1020);
        tCtx.fillText('⚓ BẾN TÀU NAM', 2240, 1810);

        // Diagonal Military Runway (NW Arm: from (620, 1700) to (1560, 300))
        tCtx.save();
        const rx1 = 620, ry1 = 1700, rx2 = 1560, ry2 = 300;
        const rAng = Math.atan2(ry2 - ry1, rx2 - rx1);
        const rLen = Math.hypot(rx2 - rx1, ry2 - ry1);
        tCtx.translate((rx1 + rx2) / 2, (ry1 + ry2) / 2);
        tCtx.rotate(rAng);
        tCtx.fillStyle = '#23282d';
        tCtx.fillRect(-rLen / 2, -88, rLen, 176);
        tCtx.strokeStyle = 'rgba(255,255,255,0.5)'; tCtx.lineWidth = 4;
        tCtx.strokeRect(-rLen / 2 + 6, -82, rLen - 12, 164);
        tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 5; tCtx.setLineDash([42, 32]);
        tCtx.beginPath(); tCtx.moveTo(-rLen / 2 + 80, 0); tCtx.lineTo(rLen / 2 - 80, 0); tCtx.stroke();
        tCtx.setLineDash([]);
        tCtx.fillStyle = 'rgba(250, 204, 21, 0.8)'; tCtx.font = '900 28px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('« «', -rLen / 2 + 48, 10);
        tCtx.fillStyle = 'rgba(248, 250, 252, 0.45)'; tCtx.font = '800 15px "JetBrains Mono", monospace';
        tCtx.fillText('ĐƯỜNG BĂNG QUÂN SỰ PLB // 3000M', 0, 62);
        tCtx.restore();

        // Coastal Military Road Loop (connecting Runway -> Hangars -> A1 -> A2 -> A3 -> HQ -> East Radar Tower)
        tCtx.strokeStyle = '#474c50'; tCtx.lineWidth = 44; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        tCtx.moveTo(860, 1720); tCtx.lineTo(1320, 2160); tCtx.lineTo(2050, 2460);
        tCtx.lineTo(3180, 2480); tCtx.lineTo(3460, 1950); tCtx.lineTo(3340, 1340);
        tCtx.stroke();
        tCtx.strokeStyle = 'rgba(250, 204, 21, 0.42)'; tCtx.lineWidth = 2.5; tCtx.setLineDash([18, 16]); tCtx.stroke(); tCtx.setLineDash([]);

        // Freshwater Pool (BỂ BƠI NƯỚC NGỌT) right above NHÀ CHỈ HUY!
        tCtx.fillStyle = '#d6d3d1'; drawRoundRect(tCtx, 3100, 2050, 220, 125, 14); tCtx.fill();
        tCtx.fillStyle = '#0ea5e9'; drawRoundRect(tCtx, 3112, 2062, 196, 101, 10); tCtx.fill();
        tCtx.strokeStyle = 'rgba(224,242,254,0.65)'; tCtx.lineWidth = 2; tCtx.stroke();
        tCtx.fillStyle = '#e0f2fe'; tCtx.font = '800 12px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🏊 BỂ BƠI NƯỚC NGỌT', 3210, 2116);

        drawCrenellatedTrenches(tCtx, m.trenches);

        // East Radar & Lighthouse Tower Base (THÁP RADAR ĐÔNG)
        tCtx.fillStyle = '#475569'; tCtx.strokeStyle = '#e2e8f0'; tCtx.lineWidth = 3;
        tCtx.beginPath(); tCtx.arc(3280, 1340, 56, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = '#dc2626'; tCtx.beginPath(); tCtx.arc(3280, 1340, 22, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#fef08a'; tCtx.font = '800 12px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('📡 THÁP RADAR ĐÔNG', 3280, 1272);

        // Live controllable XUỒNG A [7] & XUỒNG B [8] spawned in state.squad!
        tCtx.restore();
    } else if (m.terrain === 'atoll_a4') {
        // MEGA MAP OP-30 CHIẾN DỊCH A4 (4800x3000): Satellite-accurate coral fortress island with NW recessed harbor, dense jungle, East barracks town & giant Southern E-W runway!
        const seaG = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        seaG.addColorStop(0, '#06263d'); seaG.addColorStop(0.5, '#0b3c58'); seaG.addColorStop(1, '#072b42');
        tCtx.fillStyle = seaG; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Shallow turquoise coral reef shelf & surf foam surrounding the island
        tCtx.save();
        tCtx.fillStyle = 'rgba(20, 148, 138, 0.30)';
        tCtx.beginPath();
        tCtx.ellipse(2500, 1620, 2120, 1180, 0.04, 0, Math.PI * 2);
        tCtx.fill();
        tCtx.fillStyle = 'rgba(45, 212, 191, 0.22)';
        tCtx.beginPath();
        m.islandPoly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y));
        tCtx.closePath();
        tCtx.lineWidth = 110; tCtx.strokeStyle = 'rgba(45, 212, 191, 0.22)'; tCtx.lineJoin = 'round'; tCtx.stroke();
        tCtx.restore();

        // Main reclaimed island land body (clipped)
        tCtx.save();
        tCtx.beginPath();
        m.islandPoly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y));
        tCtx.closePath();
        tCtx.clip();
        const landG = tCtx.createLinearGradient(1000, 620, 4100, 2400);
        landG.addColorStop(0, '#364d2c'); landG.addColorStop(0.45, '#2d4726'); landG.addColorStop(1, '#3b4a2e');
        tCtx.fillStyle = landG; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // NW Reclaimed White-Sand Logistics Quay (east of harbor basin)
        tCtx.fillStyle = '#a8a293';
        tCtx.fillRect(1860, 620, 520, 680);
        tCtx.fillStyle = 'rgba(60, 64, 58, 0.22)';
        tCtx.fillRect(1860, 620, 520, 680);

        // Dense Eastern Garrison Town paved block + decorative blue/white barracks roofs
        tCtx.fillStyle = '#434842';
        tCtx.fillRect(3220, 1180, 820, 820);
        const decoRoofs = [
            [3660, 1240, 64, 34, '#38bdf8'], [3750, 1280, 58, 32, '#cbd5e1'], [3840, 1340, 52, 34, '#38bdf8'],
            [3680, 1360, 60, 32, '#e2e8f0'], [3770, 1420, 56, 36, '#0284c7'], [3860, 1480, 54, 32, '#cbd5e1'],
            [3670, 1500, 62, 34, '#38bdf8'], [3760, 1550, 58, 30, '#e2e8f0'], [3850, 1600, 52, 34, '#0284c7'],
            [3270, 1180, 56, 30, '#cbd5e1'], [3360, 1220, 58, 32, '#38bdf8'], [3480, 1240, 60, 32, '#e2e8f0'],
            [3860, 1740, 56, 34, '#38bdf8'], [3880, 1830, 54, 32, '#cbd5e1']
        ];
        decoRoofs.forEach(([rx, ry, rw, rh, rc]) => {
            tCtx.fillStyle = 'rgba(0,0,0,0.35)'; tCtx.fillRect(rx + 4, ry + 5, rw, rh);
            tCtx.fillStyle = rc; tCtx.fillRect(rx, ry, rw, rh);
            tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 1.5; tCtx.strokeRect(rx, ry, rw, rh);
        });

        // Island Perimeter Concrete Road Loop
        tCtx.strokeStyle = '#575c5e'; tCtx.lineWidth = 42; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        tCtx.moveTo(1920, 1260); tCtx.lineTo(2340, 740); tCtx.lineTo(3180, 860);
        tCtx.lineTo(3840, 1320); tCtx.lineTo(3920, 1940); tCtx.lineTo(1740, 1940); tCtx.lineTo(1920, 1260);
        tCtx.stroke();

        // Central Concrete T-Apron connecting Hangar to Main Runway
        tCtx.fillStyle = '#474c50';
        tCtx.fillRect(2180, 1620, 540, 440);
        tCtx.strokeStyle = 'rgba(255,255,255,0.08)'; tCtx.lineWidth = 1.4;
        for (let gx = 2180; gx <= 2720; gx += 60) { tCtx.beginPath(); tCtx.moveTo(gx, 1620); tCtx.lineTo(gx, 2060); tCtx.stroke(); }

        // Giant Southern East-West Military Runway (3500M)
        const ry = 2040, rh = 220;
        tCtx.fillStyle = '#252a2f';
        tCtx.fillRect(700, ry, 3500, rh);
        tCtx.strokeStyle = 'rgba(255,255,255,0.52)'; tCtx.lineWidth = 4;
        tCtx.strokeRect(708, ry + 8, 3484, rh - 16);
        tCtx.fillStyle = 'rgba(241,245,249,0.68)';
        for (let k = 0; k < 6; k++) {
            tCtx.fillRect(738, ry + 24 + k * 30, 58, 14);
            tCtx.fillRect(4104, ry + 24 + k * 30, 58, 14);
        }
        tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 5; tCtx.setLineDash([44, 34]);
        tCtx.beginPath(); tCtx.moveTo(840, ry + rh / 2); tCtx.lineTo(4060, ry + rh / 2); tCtx.stroke();
        tCtx.setLineDash([]);
        tCtx.fillStyle = 'rgba(248,250,252,0.38)'; tCtx.font = '900 34px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('09', 880, ry + rh / 2 + 11); tCtx.fillText('27', 4020, ry + rh / 2 + 11);
        tCtx.font = '800 15px "JetBrains Mono", monospace';
        tCtx.fillText('ĐƯỜNG BĂNG PHÁO ĐÀI ĐẢO A4 // 3500M — PHI ĐỘI J-20', 2450, ry + rh - 22);
        tCtx.restore();

        // Carve out Recessed NW Harbor Basin water
        tCtx.save();
        tCtx.beginPath();
        m.lagoonPoly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y));
        tCtx.closePath();
        const harbG = tCtx.createLinearGradient(1120, 695, 1860, 1205);
        harbG.addColorStop(0, '#0a4869'); harbG.addColorStop(1, '#116382');
        tCtx.fillStyle = harbG; tCtx.fill();
        tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 6; tCtx.stroke();
        tCtx.fillStyle = 'rgba(186, 230, 253, 0.55)'; tCtx.font = '800 15px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('⚓ ÂU TÀU QUÂN CẢNG TÂY BẮC', 1500, 960);
        tCtx.restore();

        // Draw Walkable Concrete Breakwater Piers
        (m.pierPolys || []).forEach(poly => {
            tCtx.fillStyle = '#646c72'; tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 2.5;
            tCtx.beginPath(); poly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y)); tCtx.closePath();
            tCtx.fill(); tCtx.stroke();
        });

        drawCrenellatedTrenches(tCtx, m.trenches);

        // White sandy beach / concrete seawall border
        tCtx.strokeStyle = '#e5d5a7'; tCtx.lineWidth = 9; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        m.islandPoly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y));
        tCtx.closePath(); tCtx.stroke();
        // Live controllable XUỒNG A [7] & XUỒNG B [8] spawned in state.squad!
    } else if (m.terrain === 'atoll_a7') {
        // MEGA MAP OP-34 CHIẾN DỊCH A7 (5600x3800): Satellite-accurate D-shaped Lighthouse Fortress Island (image_462fa4.jpg)!
        const seaG = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        seaG.addColorStop(0, '#072a47'); seaG.addColorStop(0.48, '#0c5273'); seaG.addColorStop(1, '#083654');
        tCtx.fillStyle = seaG; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Dazzling bright turquoise coral reef shallows surrounding the D-shaped citadel!
        tCtx.save();
        const reefG = tCtx.createRadialGradient(2920, 2120, 950, 2920, 2120, 2380);
        reefG.addColorStop(0, 'rgba(45, 212, 191, 0.42)');
        reefG.addColorStop(0.65, 'rgba(34, 211, 238, 0.24)');
        reefG.addColorStop(1, 'rgba(7, 42, 71, 0)');
        tCtx.fillStyle = reefG;
        tCtx.beginPath(); tCtx.ellipse(2950, 2100, 2240, 1740, 0.15, 0, Math.PI * 2); tCtx.fill();
        // Detached small concrete reef platform off NW pier (just like satellite photo!)
        tCtx.fillStyle = '#a8a29e'; tCtx.strokeStyle = '#57534e'; tCtx.lineWidth = 3;
        tCtx.fillRect(1840, 210, 74, 145); tCtx.strokeRect(1840, 210, 74, 145);
        tCtx.restore();

        // Main D-shaped Concrete Seawall Island Land Body (clipped)
        tCtx.save();
        tCtx.beginPath();
        m.islandPoly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y));
        tCtx.closePath();
        tCtx.clip();
        const landG = tCtx.createLinearGradient(1400, 600, 4300, 3500);
        landG.addColorStop(0, '#a39985'); landG.addColorStop(0.5, '#7f7d6e'); landG.addColorStop(1, '#8c8675');
        tCtx.fillStyle = landG; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Concentric landscaped green hedge / defense terrace bands across the island (signature look of image_462fa4.jpg!)
        tCtx.strokeStyle = '#3d5e39'; tCtx.lineWidth = 48; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        tCtx.moveTo(1820, 1380); tCtx.lineTo(2980, 1380); tCtx.lineTo(3920, 1840);
        tCtx.lineTo(4180, 2380); tCtx.lineTo(3960, 2940); tCtx.lineTo(3440, 3360);
        tCtx.lineTo(1760, 3260); tCtx.lineTo(1820, 1380);
        tCtx.stroke();
        tCtx.strokeStyle = '#c4baa3'; tCtx.lineWidth = 10; tCtx.stroke();

        // Prominent [H] Helipad in North-Central Terrace
        tCtx.save();
        tCtx.translate(2640, 1190); tCtx.rotate(0.42);
        tCtx.fillStyle = '#9ca3af'; tCtx.strokeStyle = '#e5e7eb'; tCtx.lineWidth = 4;
        tCtx.fillRect(-165, -125, 330, 250); tCtx.strokeRect(-165, -125, 330, 250);
        tCtx.fillStyle = '#f8fafc'; tCtx.font = '900 104px "JetBrains Mono", monospace'; tCtx.textAlign = 'center'; tCtx.textBaseline = 'middle';
        tCtx.fillText('H', 0, 4);
        tCtx.restore();

        // Landscaped Garrison Garden Courtyards (Sân vườn khuôn viên cây cối quanh các dãy nhà!)
        [[2120, 1620, 760, 420], [2380, 2120, 520, 380], [3360, 1580, 320, 420], [3380, 2460, 280, 560], [1820, 960, 440, 240]].forEach(([gx, gy, gw, gh]) => {
            tCtx.fillStyle = '#2b4a28'; drawRoundRect(tCtx, gx, gy, gw, gh, 22); tCtx.fill();
            tCtx.strokeStyle = '#a3a895'; tCtx.lineWidth = 6; tCtx.stroke();
            tCtx.strokeStyle = 'rgba(214, 211, 209, 0.35)'; tCtx.lineWidth = 2; tCtx.strokeRect(gx + 18, gy + 18, gw - 36, gh - 36);
        });

        // Giant Dark-Blue Solar Farm Panel Grid (South-Central)
        tCtx.fillStyle = '#0f172a'; tCtx.fillRect(2920, 2420, 440, 720);
        tCtx.fillStyle = '#1d4ed8';
        for (let sy = 2438; sy < 3120; sy += 28) {
            tCtx.fillRect(2936, sy, 408, 18);
        }
        tCtx.strokeStyle = '#38bdf8'; tCtx.lineWidth = 2.5; tCtx.strokeRect(2920, 2420, 440, 720);

        // Tall Red-and-White Striped Lighthouse Tower (West-Central)
        tCtx.fillStyle = '#dc2626'; tCtx.beginPath(); tCtx.arc(2020, 1860, 44, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#f8fafc'; tCtx.beginPath(); tCtx.arc(2020, 1860, 28, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#dc2626'; tCtx.beginPath(); tCtx.arc(2020, 1860, 14, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#fef08a'; tCtx.font = '900 13px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🗼 HẢI ĐĂNG A7', 2020, 1804);

        // 2 White Radome Satellite Domes (North & East) + 2 Blue Geodesic Radar Domes (SE)
        [[2320, 920, '#f1f5f9', '#64748b', '📡 RADOME BẮC'], [3840, 2240, '#f1f5f9', '#64748b', '📡 RADOME ĐÔNG'], [3560, 3060, '#2563eb', '#93c5fd', ''], [3720, 2940, '#2563eb', '#93c5fd', '📡 RADAR XANH']].forEach(([dx, dy, fc, sc, lbl]) => {
            tCtx.fillStyle = 'rgba(0,0,0,0.35)'; tCtx.beginPath(); tCtx.arc(dx + 6, dy + 6, 40, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = fc; tCtx.strokeStyle = sc; tCtx.lineWidth = 3;
            tCtx.beginPath(); tCtx.arc(dx, dy, 38, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            if (lbl) { tCtx.fillStyle = '#e2e8f0'; tCtx.font = '800 11px "JetBrains Mono", monospace'; tCtx.textAlign = 'center'; tCtx.fillText(lbl, dx, dy - 46); }
        });
        tCtx.restore();

        drawCrenellatedTrenches(tCtx, m.trenches);

        // Reinforced Concrete Seawall Outline
        tCtx.strokeStyle = '#d6d3d1'; tCtx.lineWidth = 10; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        m.islandPoly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y));
        tCtx.closePath(); tCtx.stroke();
    } else if (m.terrain === 'atoll_a8') {
        // MEGA FORTRESS DEFENSE MAP OP-35 CHIẾN DỊCH A8 (7200x4400): Giant Elongated Coral Island Fortress!
        const seaG = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        seaG.addColorStop(0, '#0a4a5e'); seaG.addColorStop(0.5, '#116b80'); seaG.addColorStop(1, '#083c52');
        tCtx.fillStyle = seaG; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Turquoise reef shelf & deep South concrete pier channel
        tCtx.save();
        const reefG = tCtx.createRadialGradient(3600, 2000, 1100, 3600, 2000, 3600);
        reefG.addColorStop(0, 'rgba(45, 212, 191, 0.40)');
        reefG.addColorStop(0.68, 'rgba(34, 211, 238, 0.22)');
        reefG.addColorStop(1, 'rgba(8, 60, 82, 0)');
        tCtx.fillStyle = reefG;
        tCtx.beginPath(); tCtx.ellipse(3600, 2020, 3450, 1520, 0.04, 0, Math.PI * 2); tCtx.fill();
        // Bright deep turquoise boat channel leading into the South Pier
        tCtx.fillStyle = 'rgba(56, 189, 248, 0.28)';
        tCtx.beginPath(); tCtx.moveTo(3560, 2660); tCtx.lineTo(4040, 2700); tCtx.lineTo(3920, 4360); tCtx.lineTo(3240, 4360); tCtx.closePath(); tCtx.fill();
        // North & South Invasion Approach Warnings
        tCtx.fillStyle = 'rgba(248, 113, 113, 0.78)'; tCtx.font = '900 20px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('⚠️ HẠM ĐỘI ĐỔ BỘ HƯỚNG BẮC ↓↓↓', 3600, 125);
        tCtx.fillText('⚠️ HẠM ĐỘI ĐỔ BỘ HƯỚNG NAM ↑↑↑', 3600, 4310);
        tCtx.restore();

        // Main Giant Coral Sandbar Island Body (clipped)
        tCtx.save();
        tCtx.beginPath();
        m.islandPoly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y));
        tCtx.closePath();
        tCtx.clip();

        // Bright coral sand beaches + rich layered tropical interior
        tCtx.fillStyle = '#e8dfc4'; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);
        tCtx.fillStyle = '#2f4e2a';
        tCtx.beginPath(); tCtx.ellipse(3820, 1980, 2720, 920, 0.07, 0, Math.PI * 2); tCtx.fill();
        // Subtle tactical grassy clearings & camo earth patches
        tCtx.fillStyle = 'rgba(71, 102, 54, 0.55)';
        tCtx.beginPath(); tCtx.ellipse(2600, 1780, 950, 480, -0.05, 0, Math.PI * 2); tCtx.fill();
        tCtx.beginPath(); tCtx.ellipse(4980, 2060, 1020, 540, 0.08, 0, Math.PI * 2); tCtx.fill();

        // Main Concrete Road Spine + Military Cross-Roads + Parade Courtyard
        tCtx.strokeStyle = '#9ca3af'; tCtx.lineWidth = 40; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        tCtx.moveTo(880, 2240); tCtx.lineTo(1480, 1840); tCtx.lineTo(2560, 1720);
        tCtx.lineTo(3500, 1840); tCtx.lineTo(4820, 1960); tCtx.lineTo(6360, 2220);
        tCtx.stroke();
        tCtx.lineWidth = 26;
        tCtx.beginPath();
        tCtx.moveTo(3500, 1040); tCtx.lineTo(3500, 2640);
        tCtx.moveTo(3800, 2420); tCtx.lineTo(3800, 2740);
        tCtx.moveTo(2320, 1140); tCtx.lineTo(2320, 2360);
        tCtx.moveTo(4760, 1240); tCtx.lineTo(4760, 2820);
        tCtx.stroke();
        // Central HQ Paved Courtyard & Flagpole Plaza
        tCtx.fillStyle = '#a8a29e'; tCtx.fillRect(3150, 1620, 700, 440);
        tCtx.strokeStyle = '#e7e5e4'; tCtx.lineWidth = 3; tCtx.strokeRect(3150, 1620, 700, 440);

        // 🏫 SCHOOLYARD, SPORTS COURT & FLAGPOLE PLAZA (Khu Trường Học Đảo A8 — West-Center!)
        tCtx.fillStyle = '#d6d3d1'; tCtx.fillRect(2445, 1665, 535, 455);
        tCtx.strokeStyle = '#f59e0b'; tCtx.lineWidth = 3; tCtx.strokeRect(2445, 1665, 535, 455);
        // Green-blue school mini soccer/basketball court beside Nhà Hiệu Bộ
        tCtx.fillStyle = '#0f766e'; tCtx.fillRect(2725, 1915, 225, 175);
        tCtx.strokeStyle = '#f8fafc'; tCtx.lineWidth = 2.5; tCtx.strokeRect(2725, 1915, 225, 175);
        tCtx.beginPath(); tCtx.moveTo(2837, 1915); tCtx.lineTo(2837, 2090); tCtx.stroke();
        tCtx.beginPath(); tCtx.arc(2837, 2002, 26, 0, Math.PI * 2); tCtx.stroke();
        tCtx.strokeRect(2725, 1965, 28, 74); tCtx.strokeRect(2922, 1965, 28, 74);
        // School red flag star marker & flowerbeds
        tCtx.fillStyle = '#15803d'; tCtx.fillRect(2455, 1882, 250, 26);
        tCtx.fillStyle = '#ef4444'; tCtx.beginPath(); tCtx.arc(2715, 1895, 9, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#fde047'; tCtx.beginPath(); tCtx.arc(2715, 1895, 4, 0, Math.PI * 2); tCtx.fill();

        // 🏢 ADMINISTRATIVE & OFFICE CIVIC PLAZA (Khối Văn Phòng & UBND Đảo A8 — East-Center!)
        tCtx.fillStyle = '#cbd5e1'; tCtx.fillRect(4120, 1705, 550, 525);
        tCtx.strokeStyle = '#3b82f6'; tCtx.lineWidth = 3; tCtx.strokeRect(4120, 1705, 550, 525);
        // Decorative green civic park lawn & circular blue water fountain
        tCtx.fillStyle = '#166534'; tCtx.fillRect(4525, 2020, 125, 185);
        tCtx.fillStyle = '#38bdf8'; tCtx.strokeStyle = '#e2e8f0'; tCtx.lineWidth = 3;
        tCtx.beginPath(); tCtx.arc(4587, 2112, 34, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = '#bae6fd'; tCtx.beginPath(); tCtx.arc(4587, 2112, 14, 0, Math.PI * 2); tCtx.fill();
        // Painted staff parking bays north of Office Complex
        tCtx.fillStyle = '#475569'; tCtx.fillRect(4160, 1650, 260, 48);
        tCtx.strokeStyle = '#f8fafc'; tCtx.lineWidth = 1.6;
        for (let px = 4185; px < 4410; px += 28) {
            tCtx.beginPath(); tCtx.moveTo(px, 1654); tCtx.lineTo(px, 1694); tCtx.stroke();
        }

        // 🥬 VEGETABLE GARDENS (VƯỜN RAU TĂNG GIA ĐẢO A8 — 2 KHU TÂY & ĐÔNG!)
        const drawVegGarden = (gx, gy, gw, gh, title) => {
            tCtx.save();
            // Windbreak bamboo/wood fence & sandy garden border
            tCtx.fillStyle = '#3f2e1d'; tCtx.fillRect(gx, gy, gw, gh);
            tCtx.strokeStyle = '#a16207'; tCtx.lineWidth = 4; tCtx.strokeRect(gx, gy, gw, gh);
            // Neat raised green vegetable beds (luống rau cải / rau muống xanh mướt)
            const cols = 3, rows = 4;
            const bw = (gw - 32) / cols - 10, bh = (gh - 36) / rows - 8;
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const bx = gx + 16 + c * (bw + 10);
                    const by = gy + 22 + r * (bh + 8);
                    tCtx.fillStyle = '#573b22'; tCtx.fillRect(bx, by, bw, bh);
                    tCtx.fillStyle = (r + c) % 2 === 0 ? '#22c55e' : '#16a34a';
                    for (let lx = bx + 5; lx < bx + bw - 5; lx += 11) {
                        for (let ly = by + 5; ly < by + bh - 4; ly += 10) {
                            tCtx.beginPath(); tCtx.arc(lx, ly, 4, 0, Math.PI * 2); tCtx.fill();
                        }
                    }
                }
            }
            // Bamboo trellis canopy (giàn bầu bí) & blue inox freshwater irrigation tank
            tCtx.strokeStyle = 'rgba(217, 119, 6, 0.72)'; tCtx.lineWidth = 2;
            for (let tx = gx + 18; tx < gx + gw * 0.42; tx += 14) {
                tCtx.beginPath(); tCtx.moveTo(tx, gy + 20); tCtx.lineTo(tx, gy + gh * 0.48); tCtx.stroke();
            }
            tCtx.fillStyle = '#0284c7'; tCtx.strokeStyle = '#bae6fd'; tCtx.lineWidth = 2;
            tCtx.beginPath(); tCtx.arc(gx + gw - 20, gy + 20, 13, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            // Label
            tCtx.fillStyle = '#bbf7d0'; tCtx.font = 'bold 11px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(title, gx + gw / 2, gy + 14);
            tCtx.restore();
        };
        drawVegGarden(2060, 1560, 340, 260, '🥬 VƯỜN RAU TĂNG GIA TÂY');
        drawVegGarden(4540, 2240, 290, 230, '🥬 VƯỜN RAU TĂNG GIA ĐÔNG');

        // 🐷🐓 LIVESTOCK & POULTRY FARM (KHU CHĂN NUÔI TĂNG GIA — CHUỒNG LỢN, CHUỒNG GÀ & AO VỊT!)
        tCtx.save();
        const fx = 1520, fy = 1860, fw = 420, fh = 290;
        // Fenced dirt & grass grazing yard
        tCtx.fillStyle = '#657a44'; tCtx.fillRect(fx, fy, fw, fh);
        tCtx.strokeStyle = '#92400e'; tCtx.lineWidth = 4.5; tCtx.setLineDash([12, 5]);
        tCtx.strokeRect(fx, fy, fw, fh); tCtx.setLineDash([]);
        // Corrugated tin-roofed Pig Sty (Chuồng lợn)
        tCtx.fillStyle = '#64748b'; tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 2;
        tCtx.fillRect(fx + 18, fy + 24, 155, 84); tCtx.strokeRect(fx + 18, fy + 24, 155, 84);
        tCtx.strokeStyle = '#475569'; tCtx.lineWidth = 1.5;
        for (let ry = fy + 34; ry < fy + 104; ry += 12) { tCtx.beginPath(); tCtx.moveTo(fx + 18, ry); tCtx.lineTo(fx + 173, ry); tCtx.stroke(); }
        // Chicken Coop (Chuồng gà mái tôn đỏ-nâu)
        tCtx.fillStyle = '#9a3412'; tCtx.strokeStyle = '#fed7aa'; tCtx.lineWidth = 2;
        tCtx.fillRect(fx + 18, fy + 160, 130, 88); tCtx.strokeRect(fx + 18, fy + 160, 130, 88);
        // Small Freshwater Duck Pond (Ao vịt)
        tCtx.fillStyle = '#0ea5e9'; tCtx.strokeStyle = '#78716c'; tCtx.lineWidth = 3;
        tCtx.beginPath(); tCtx.ellipse(fx + 315, fy + 210, 68, 44, 0.15, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        // Muddy Pig Paddock + cute top-down Pigs (pink ovals) & Chickens/Ducks (white/amber dots)
        tCtx.fillStyle = '#785a3c'; tCtx.fillRect(fx + 195, fy + 30, 195, 110);
        [[fx+225,fy+65],[fx+265,fy+88],[fx+310,fy+60],[fx+348,fy+105],[fx+245,fy+115]].forEach(([px,py]) => {
            tCtx.fillStyle = '#fda4af'; tCtx.beginPath(); tCtx.ellipse(px, py, 9, 5.5, 0.3, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#f43f5e'; tCtx.beginPath(); tCtx.arc(px + 8, py + 2, 2.5, 0, Math.PI * 2); tCtx.fill();
        });
        [[fx+175,fy+185],[fx+195,fy+215],[fx+215,fy+195],[fx+232,fy+235],[fx+295,fy+205],[fx+325,fy+218],[fx+345,fy+198]].forEach(([cx,cy], idx) => {
            tCtx.fillStyle = idx % 2 === 0 ? '#fef9c3' : '#fed7aa';
            tCtx.beginPath(); tCtx.arc(cx, cy, 4.2, 0, Math.PI * 2); tCtx.fill();
        });
        tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 11px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🐷🐓 KHU CHĂN NUÔI TĂNG GIA', fx + fw / 2, fy + 15);
        tCtx.restore();

        // 🌴 COASTAL COCONUT PALMS, SCHOOL FLAMBOYANT TREES & CAMO NETTING ON BUNKERS
        const drawPalm = (px, py, sc = 1) => {
            tCtx.save(); tCtx.translate(px, py);
            tCtx.fillStyle = 'rgba(0,0,0,0.22)'; tCtx.beginPath(); tCtx.arc(5, 6, 18 * sc, 0, Math.PI * 2); tCtx.fill();
            for (let f = 0; f < 7; f++) {
                const fa = (f * Math.PI * 2) / 7 + (px % 7) * 0.2;
                tCtx.strokeStyle = f % 2 === 0 ? '#15803d' : '#16a34a'; tCtx.lineWidth = 4.5 * sc; tCtx.lineCap = 'round';
                tCtx.beginPath(); tCtx.moveTo(0, 0); tCtx.lineTo(Math.cos(fa) * 22 * sc, Math.sin(fa) * 22 * sc); tCtx.stroke();
            }
            tCtx.fillStyle = '#78350f'; tCtx.beginPath(); tCtx.arc(0, 0, 4.5 * sc, 0, Math.PI * 2); tCtx.fill();
            tCtx.restore();
        };
        // Coconut palm rows along North & South sandy beaches + West Spit + East Helipad flank
        [
            [1020, 2120], [1140, 1680], [1560, 1340], [2020, 1180], [2540, 1020], [3180, 955], [3720, 960],
            [4280, 1005], [4860, 1130], [5480, 1285], [5980, 1495], [6420, 1780],
            [1260, 2420], [1760, 2360], [2280, 2400], [2820, 2460], [3340, 2540], [4120, 2680],
            [4680, 2820], [5260, 2960], [5840, 2960], [6340, 2720], [6620, 2460],
            [2465, 1680], [2965, 1680], [4135, 1720], [4645, 1720]
        ].forEach(([px, py]) => drawPalm(px, py, 1.05));

        // Red Flamboyant / Hoa Phượng trees framing the Schoolyard!
        [[2465, 1895], [2715, 2095], [2965, 1895], [2965, 2095]].forEach(([fx2, fy2]) => {
            tCtx.save(); tCtx.translate(fx2, fy2);
            tCtx.fillStyle = '#166534'; tCtx.beginPath(); tCtx.arc(0, 0, 19, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#ef4444';
            for (let k = 0; k < 6; k++) {
                const a = k * 1.05;
                tCtx.beginPath(); tCtx.arc(Math.cos(a) * 9, Math.sin(a) * 9, 5, 0, Math.PI * 2); tCtx.fill();
            }
            tCtx.restore();
        });

        // 🏰 EASTERN REINFORCED CONCRETE BUNKER BELT ARTWORK (7 Boong-ke bê tông cốt thép + vòm quan sát thép + lỗ châu mai!)
        [
            [5560, 1440, 210, 130], [5900, 1580, 220, 140], [5920, 1930, 195, 135],
            [5940, 2480, 210, 140], [6220, 2580, 200, 125], [6360, 1780, 190, 120],
            [6595, 2145, 175, 145]
        ].forEach(([bx, by, bw, bh]) => {
            tCtx.save();
            // Concrete blast apron & sandbag collar around each bunker
            tCtx.fillStyle = '#78716c'; tCtx.fillRect(bx - 16, by - 16, bw + 32, bh + 32);
            tCtx.strokeStyle = '#a8a29e'; tCtx.lineWidth = 3; tCtx.strokeRect(bx - 16, by - 16, bw + 32, bh + 32);
            // Heavy steel-reinforced concrete bunker parapet & blast ribs
            tCtx.fillStyle = '#334155'; tCtx.fillRect(bx + 8, by + 8, bw - 16, bh - 16);
            tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 2;
            tCtx.beginPath();
            tCtx.moveTo(bx + 12, by + bh * 0.5); tCtx.lineTo(bx + bw - 12, by + bh * 0.5);
            tCtx.moveTo(bx + bw * 0.5, by + 12); tCtx.lineTo(bx + bw * 0.5, by + bh - 12);
            tCtx.stroke();
            // Armored steel cupola turret ring on center of bunker
            tCtx.fillStyle = '#1e293b'; tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 2.5;
            tCtx.beginPath(); tCtx.arc(bx + bw * 0.5, by + bh * 0.5, 22, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.fillStyle = '#64748b'; tCtx.beginPath(); tCtx.arc(bx + bw * 0.5, by + bh * 0.5, 11, 0, Math.PI * 2); tCtx.fill();
            // Dark recessed firing embrasures (lỗ châu mai) on outer faces
            tCtx.fillStyle = '#09090b';
            tCtx.fillRect(bx + bw * 0.35, by - 4, bw * 0.3, 8);
            tCtx.fillRect(bx + bw * 0.35, by + bh - 4, bw * 0.3, 8);
            tCtx.fillRect(bx + bw - 4, by + bh * 0.35, 8, bh * 0.3);
            tCtx.restore();
        });

                        // Camouflage Netting (Lưới ngụy trang rằn ri) draped over Coastal Pillboxes!
        [[2745, 1092], [3925, 1092], [5045, 1272], [2565, 2292], [4545, 2612], [5625, 2792]].forEach(([bx, by]) => {
            tCtx.save(); tCtx.translate(bx, by);
            tCtx.fillStyle = 'rgba(54, 83, 20, 0.35)'; tCtx.fillRect(-92, -58, 184, 116);
            tCtx.strokeStyle = 'rgba(132, 204, 22, 0.32)'; tCtx.lineWidth = 1.4;
            for (let d = -90; d <= 90; d += 18) {
                tCtx.beginPath(); tCtx.moveTo(d, -58); tCtx.lineTo(d + 24, 58); tCtx.stroke();
            }
            tCtx.restore();
        });

        // Solar Panel Array next to East Power Station
        tCtx.fillStyle = '#0f172a'; tCtx.fillRect(5490, 2080, 320, 165);
        tCtx.strokeStyle = '#38bdf8'; tCtx.lineWidth = 1.5;
        for (let sx = 5505; sx < 5800; sx += 26) {
            for (let sy = 2094; sy < 2235; sy += 26) {
                tCtx.fillStyle = '#1e3a8a'; tCtx.fillRect(sx, sy, 21, 20);
                tCtx.strokeRect(sx, sy, 21, 20);
            }
        }

        // Artillery / Mortar Concrete Emplacement Rings (West-Center & East)
        [[2820, 1340], [4560, 1520], [5160, 2460]].forEach(([ax, ay]) => {
            tCtx.fillStyle = '#64748b'; tCtx.beginPath(); tCtx.arc(ax, ay, 42, 0, Math.PI * 2); tCtx.fill();
            tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 4; tCtx.stroke();
            tCtx.fillStyle = '#334155'; tCtx.beginPath(); tCtx.arc(ax, ay, 22, 0, Math.PI * 2); tCtx.fill();
        });

        // West Sand Spit Red-Roof Beacon / Watchtower Base
        tCtx.fillStyle = '#7f1d1d'; tCtx.strokeStyle = '#f8fafc'; tCtx.lineWidth = 3;
        tCtx.beginPath(); tCtx.arc(840, 2280, 38, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();

        // Signature White Coastal Air-Defense Radome Dome (West)
        tCtx.fillStyle = 'rgba(0,0,0,0.38)'; tCtx.beginPath(); tCtx.arc(1350, 1790, 68, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#f8fafc'; tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 3.5;
        tCtx.beginPath(); tCtx.arc(1340, 1780, 66, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = '#dc2626'; tCtx.beginPath(); tCtx.arc(1340, 1780, 12, 0, Math.PI * 2); tCtx.fill();

        // Signature Giant Octagonal Concrete Helipad [H] at Far Eastern Tip!
        tCtx.save();
        tCtx.translate(6360, 2220);
        tCtx.fillStyle = '#cbd5e1'; tCtx.strokeStyle = '#475569'; tCtx.lineWidth = 5;
        tCtx.beginPath();
        for (let k = 0; k < 8; k++) {
            const a = (k * Math.PI) / 4 + Math.PI / 8;
            const px = Math.cos(a) * 185, py = Math.sin(a) * 185;
            k === 0 ? tCtx.moveTo(px, py) : tCtx.lineTo(px, py);
        }
        tCtx.closePath(); tCtx.fill(); tCtx.stroke();
        tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 4;
        tCtx.beginPath(); tCtx.arc(0, 0, 126, 0, Math.PI * 2); tCtx.stroke();
        tCtx.fillStyle = '#1e293b'; tCtx.font = '900 112px "JetBrains Mono", monospace'; tCtx.textAlign = 'center'; tCtx.textBaseline = 'middle';
        tCtx.fillText('H', 0, 5);
        tCtx.restore();
        tCtx.restore();

        // South Concrete Boat Pier + T-Dock
        (m.pierPolys || []).forEach(poly => {
            tCtx.fillStyle = '#94a3b8'; tCtx.strokeStyle = '#e2e8f0'; tCtx.lineWidth = 3;
            tCtx.beginPath(); poly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y)); tCtx.closePath();
            tCtx.fill(); tCtx.stroke();
        });

        // 10 AUTHENTIC CRENELLATED / SHARP-ZIGZAG MILITARY TRENCHES (Chiến hào gấp khúc chữ chi / răng cưa chống sóng xung kích & chống bắn dọc hào!)
        const buildZigzagTrench = (pts, bayLen = 68, amp = 22) => {
            const out = [];
            for (let i = 0; i < pts.length - 1; i++) {
                const a = pts[i], b = pts[i + 1];
                const dx = b.x - a.x, dy = b.y - a.y;
                const segLen = Math.hypot(dx, dy);
                if (segLen < 1) continue;
                const ux = dx / segLen, uy = dy / segLen;
                const nx = -uy, ny = ux; // perpendicular normal
                const steps = Math.max(2, Math.round(segLen / bayLen));
                const stepL = segLen / steps;
                if (i === 0) out.push({ x: a.x, y: a.y });
                for (let s = 0; s < steps; s++) {
                    const side = (s % 2 === 0) ? 1 : -1;
                    const d0 = s * stepL;
                    const d1 = d0 + stepL * 0.22;
                    const d2 = d0 + stepL * 0.78;
                    const d3 = (s + 1) * stepL;
                    // Square-crenellated traverse bay (hố bắn chữ U gấp khúc 90° triệt tiêu sóng xung kích!)
                    out.push({ x: a.x + ux * d1 + nx * side * amp, y: a.y + uy * d1 + ny * side * amp });
                    out.push({ x: a.x + ux * d2 + nx * side * amp, y: a.y + uy * d2 + ny * side * amp });
                    out.push({ x: a.x + ux * d3, y: a.y + uy * d3 });
                }
            }
            return out;
        };
        (m.trenches || []).forEach(tr => {
            const zpts = buildZigzagTrench(tr, 70, 23);
            if (zpts.length < 2) return;
            tCtx.save();
            // Outer excavated earth berm & sandbag parapet
            tCtx.strokeStyle = '#8b7355'; tCtx.lineWidth = 28; tCtx.lineCap = 'square'; tCtx.lineJoin = 'miter'; tCtx.miterLimit = 3;
            tCtx.beginPath(); zpts.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y)); tCtx.stroke();
            // Timber revetment walls
            tCtx.strokeStyle = '#5c4028'; tCtx.lineWidth = 17;
            tCtx.stroke();
            // Deep shadowed trench floor
            tCtx.strokeStyle = '#241a10'; tCtx.lineWidth = 10;
            tCtx.stroke();
            // Wooden duckboard slats along the bottom of the trench
            tCtx.strokeStyle = 'rgba(214, 184, 134, 0.42)'; tCtx.lineWidth = 5; tCtx.setLineDash([3, 7]);
            tCtx.stroke();
            tCtx.setLineDash([]);
            tCtx.restore();
        });

        // Reinforced Concrete Seawall & Coral Beach Outline
        tCtx.strokeStyle = '#e5d8b8'; tCtx.lineWidth = 10; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        m.islandPoly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y));
        tCtx.closePath(); tCtx.stroke();

        // 20 COASTAL ANTI-LANDING STAKE FIELDS (Bãi cọc chống đổ bộ: cọc gỗ/sắt cắm nước + chông sắt X + răng rồng bê tông!)
        (m.antiLandingStakes || []).forEach(st => {
            tCtx.save();
            tCtx.translate(st.x, st.y);
            tCtx.rotate(st.angle || 0);
            // Subtle warning surf zone tint
            tCtx.fillStyle = 'rgba(251, 191, 36, 0.10)';
            tCtx.beginPath(); tCtx.ellipse(0, 0, st.r * 0.95, 52, 0, 0, Math.PI * 2); tCtx.fill();
            // Row 1 (outer surf): Angled iron/wood anti-landing stakes with white surf foam rings
            for (let dx = -st.r * 0.82; dx <= st.r * 0.82; dx += 26) {
                const oy = st.side === 'N' ? -24 : 24;
                tCtx.strokeStyle = 'rgba(224, 242, 254, 0.65)'; tCtx.lineWidth = 2;
                tCtx.beginPath(); tCtx.arc(dx, oy, 7, 0, Math.PI * 2); tCtx.stroke();
                tCtx.strokeStyle = '#78350f'; tCtx.lineWidth = 4.5;
                tCtx.beginPath(); tCtx.moveTo(dx - 5, oy + (st.side === 'N' ? 7 : -7)); tCtx.lineTo(dx + 5, oy + (st.side === 'N' ? -9 : 9)); tCtx.stroke();
                tCtx.fillStyle = '#e2e8f0'; tCtx.beginPath(); tCtx.arc(dx + 5, oy + (st.side === 'N' ? -9 : 9), 2.2, 0, Math.PI * 2); tCtx.fill();
            }
            // Row 2 (mid-beach): Steel Czech Hedgehogs (Chông sắt 3 chạc X)
            for (let dx = -st.r * 0.75; dx <= st.r * 0.75; dx += 36) {
                tCtx.strokeStyle = '#334155'; tCtx.lineWidth = 4;
                tCtx.beginPath(); tCtx.moveTo(dx - 9, -9); tCtx.lineTo(dx + 9, 9); tCtx.moveTo(dx + 9, -9); tCtx.lineTo(dx - 9, 9); tCtx.stroke();
                tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 1.6;
                tCtx.beginPath(); tCtx.moveTo(dx - 8, -8); tCtx.lineTo(dx + 8, 8); tCtx.moveTo(dx + 8, -8); tCtx.lineTo(dx - 8, 8); tCtx.stroke();
            }
            // Row 3 (inner beach): Concrete Dragon's Teeth (Răng rồng bê tông) + Barbed Wire
            const wy = st.side === 'N' ? 24 : -24;
            tCtx.strokeStyle = 'rgba(148, 163, 184, 0.85)'; tCtx.lineWidth = 2; tCtx.setLineDash([4, 4]);
            tCtx.beginPath(); tCtx.moveTo(-st.r * 0.8, wy); tCtx.lineTo(st.r * 0.8, wy); tCtx.stroke();
            tCtx.setLineDash([]);
            for (let dx = -st.r * 0.72; dx <= st.r * 0.72; dx += 32) {
                tCtx.fillStyle = '#94a3b8'; tCtx.strokeStyle = '#475569'; tCtx.lineWidth = 1.5;
                tCtx.beginPath(); tCtx.moveTo(dx, wy - 7); tCtx.lineTo(dx + 7, wy + 6); tCtx.lineTo(dx - 7, wy + 6); tCtx.closePath();
                tCtx.fill(); tCtx.stroke();
            }
            tCtx.restore();
        });
    } else if (m.terrain === 'iran_desert') {
        // MEGA MAP OP-36: IRAN ZAGROS DESERT PLATEAU & CITADEL VALLEY (7600x4600)!
        const desG = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        desG.addColorStop(0, '#c8a878'); desG.addColorStop(0.5, '#b89260'); desG.addColorStop(1, '#9e7849');
        tCtx.fillStyle = desG; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Subtle sandstone plateau contour terraces & wind-blown sand dunes
        tCtx.fillStyle = 'rgba(133, 94, 52, 0.24)';
        tCtx.beginPath(); tCtx.ellipse(1750, 2200, 1400, 950, -0.25, 0, Math.PI * 2); tCtx.fill();
        tCtx.beginPath(); tCtx.ellipse(5800, 1400, 1550, 1050, 0.18, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = 'rgba(226, 200, 156, 0.22)';
        tCtx.beginPath(); tCtx.ellipse(3800, 2700, 1650, 820, 0.08, 0, Math.PI * 2); tCtx.fill();

        // Dry Canyon Wadi Riverbed winding SW -> NE across the valley
        tCtx.save();
        tCtx.strokeStyle = '#8c6d46'; tCtx.lineWidth = 115; tCtx.lineCap = 'round'; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        tCtx.moveTo(200, 3420); tCtx.quadraticCurveTo(1650, 2540, 2950, 2220);
        tCtx.quadraticCurveTo(4450, 1820, 5650, 2320); tCtx.lineTo(7500, 2780);
        tCtx.stroke();
        tCtx.strokeStyle = '#735737'; tCtx.lineWidth = 62; tCtx.stroke();
        tCtx.restore();

        // Desert Highways & Dusty Convoy Tracks connecting SW Pass -> Town -> Central Base -> NE Citadel
        tCtx.save();
        tCtx.strokeStyle = '#78716c'; tCtx.lineWidth = 54; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        tCtx.moveTo(460, 4160); tCtx.lineTo(1680, 3240); tCtx.lineTo(2740, 2980);
        tCtx.lineTo(3560, 2180); tCtx.lineTo(4940, 1380); tCtx.lineTo(6080, 1040);
        tCtx.stroke();
        tCtx.strokeStyle = '#d6d3d1'; tCtx.lineWidth = 2.5; tCtx.setLineDash([18, 16]); tCtx.stroke();
        tCtx.setLineDash([]);
        // Secondary convoy road to Crash Site & SE Garrison
        tCtx.strokeStyle = '#a18867'; tCtx.lineWidth = 34;
        tCtx.beginPath();
        tCtx.moveTo(2740, 2980); tCtx.lineTo(2480, 1560); tCtx.lineTo(3880, 1040); tCtx.lineTo(4940, 1380);
        tCtx.moveTo(3560, 2180); tCtx.lineTo(5480, 2840); tCtx.lineTo(6420, 2660); tCtx.lineTo(6380, 1640);
        tCtx.stroke();
        tCtx.restore();

        // Oasis Date Palm Grove & Water Cistern in the Desert Town
        tCtx.fillStyle = '#365314'; tCtx.beginPath(); tCtx.ellipse(2480, 2780, 145, 95, 0.2, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#0284c7'; tCtx.strokeStyle = '#d6d3d1'; tCtx.lineWidth = 4;
        tCtx.beginPath(); tCtx.arc(2480, 2780, 38, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();

        // ✈️ DOWNED FIGHTER JET CRASH SITE (x=2480, y=1560): Scorched skid trench + broken fuselage & wings!
        tCtx.save();
        tCtx.translate(2480, 1560);
        // Scorched crash furrow
        tCtx.strokeStyle = 'rgba(28, 25, 23, 0.72)'; tCtx.lineWidth = 44; tCtx.lineCap = 'round';
        tCtx.beginPath(); tCtx.moveTo(-210, -75); tCtx.lineTo(15, 5); tCtx.stroke();
        tCtx.fillStyle = 'rgba(234, 88, 12, 0.22)'; tCtx.beginPath(); tCtx.arc(0, 0, 88, 0, Math.PI * 2); tCtx.fill();
        // Broken fighter jet fuselage & delta wings
        tCtx.rotate(0.32);
        tCtx.fillStyle = '#475569'; tCtx.strokeStyle = '#0f172a'; tCtx.lineWidth = 2.5;
        tCtx.beginPath(); tCtx.moveTo(64, 0); tCtx.lineTo(-42, -14); tCtx.lineTo(-54, 0); tCtx.lineTo(-42, 14); tCtx.closePath(); tCtx.fill(); tCtx.stroke();
        tCtx.beginPath(); tCtx.moveTo(10, -10); tCtx.lineTo(-34, -62); tCtx.lineTo(-48, -50); tCtx.lineTo(-22, -10); tCtx.closePath(); tCtx.fill(); tCtx.stroke();
        tCtx.beginPath(); tCtx.moveTo(10, 10); tCtx.lineTo(-28, 56); tCtx.lineTo(-42, 46); tCtx.lineTo(-20, 10); tCtx.closePath(); tCtx.fill(); tCtx.stroke();
        // Glowing fire embers
        tCtx.fillStyle = '#f97316'; tCtx.beginPath(); tCtx.arc(-18, 4, 11, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#fde047'; tCtx.beginPath(); tCtx.arc(-18, 4, 5, 0, Math.PI * 2); tCtx.fill();
        tCtx.restore();
        tCtx.fillStyle = '#fed7aa'; tCtx.font = 'bold 12px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('✈️ XÁC TIÊM KÍCH RƠI (THU HỒI HỘP ĐEN)', 2480, 1475);

        // Authentic Crenellated Zigzag Desert Trenches!
        drawCrenellatedTrenches(tCtx, m.trenches);
    } else if (m.terrain === 'sontay_1970') {
        // HISTORICAL MEGA MAP OP-37: SON TAY RAID (21/11/1970 — 7800x4800 Red River Delta • Redesigned in TB1 2.5D Military Language!)
        m._camoNets = [];
        const bgG = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        bgG.addColorStop(0, '#1e3322'); bgG.addColorStop(0.5, '#253d27'); bgG.addColorStop(1, '#192b1d');
        tCtx.fillStyle = bgG; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Flooded Northern Vietnamese Rice Paddies — keeping ALL 3 Military Barracks Complexes dry!
        tCtx.save();
        for (let rx = 180; rx < WORLD_W - 200; rx += 320) {
            for (let ry = 160; ry < WORLD_H - 180; ry += 240) {
                if (rx > 3950 && rx < 5300 && ry > 1600 && ry < 2700) continue; // Trại Sơn Tây
                if (rx > 3980 && rx < 5360 && ry > 3000 && ry < 3620) continue; // Doanh Trại Nam (Trường Kỹ Thuật & Cơ Động)
                if (rx > 5560 && rx < 6680 && ry > 1000 && ry < 3500) continue; // Cụm Phòng Thủ & Sở Chỉ Huy Đông Sơn Tây
                tCtx.fillStyle = ((rx + ry) / 80) % 2 === 0 ? 'rgba(34, 68, 52, 0.55)' : 'rgba(42, 78, 48, 0.45)';
                tCtx.fillRect(rx, ry, 285, 205);
                tCtx.strokeStyle = 'rgba(110, 92, 64, 0.52)'; tCtx.lineWidth = 6;
                tCtx.strokeRect(rx, ry, 285, 205);
            }
        }
        tCtx.restore();

        // Winding Song Con River (Sông Con) flowing North -> South on the West side!
        tCtx.save();
        tCtx.strokeStyle = '#0f3847'; tCtx.lineWidth = 175; tCtx.lineCap = 'round'; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        tCtx.moveTo(1520, -40); tCtx.quadraticCurveTo(1380, 1280, 1540, 2320);
        tCtx.quadraticCurveTo(1680, 3360, 1460, 4860);
        tCtx.stroke();
        tCtx.strokeStyle = '#164e63'; tCtx.lineWidth = 115; tCtx.stroke();
        tCtx.strokeStyle = '#6b573c'; tCtx.lineWidth = 12; tCtx.setLineDash([]);
        tCtx.stroke();
        tCtx.restore();

        // Main Dirt Highways, Eastern Garrison Supply Road & 2 Timber/Stone Bridges across Song Con!
        tCtx.save();
        tCtx.strokeStyle = '#6e5b44'; tCtx.lineWidth = 48; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        tCtx.moveTo(320, 2320); tCtx.lineTo(4120, 2150);
        tCtx.moveTo(5120, 2150); tCtx.lineTo(6220, 2220);
        tCtx.moveTo(1180, 3260); tCtx.lineTo(4680, 3320); tCtx.lineTo(6120, 3220);
        tCtx.moveTo(4620, 2560); tCtx.lineTo(4620, 3220);
        tCtx.moveTo(4620, 1740); tCtx.lineTo(4620, 1140); tCtx.lineTo(6020, 1300);
        tCtx.moveTo(6120, 1420); tCtx.lineTo(6180, 2080); // Trục nối Kho SAM-2 <-> Sở Chỉ Huy Đông
        tCtx.moveTo(6180, 2370); tCtx.lineTo(6120, 3080); // Trục nối Sở Chỉ Huy Đông <-> Kho Hậu Cần Đông Nam
        tCtx.stroke();
        // Subtle wheel ruts along military dirt roads
        tCtx.strokeStyle = 'rgba(48, 36, 24, 0.35)'; tCtx.lineWidth = 2.5; tCtx.setLineDash([16, 14]);
        tCtx.stroke(); tCtx.setLineDash([]);
        // 2 Wooden-Plank Bridges across Song Con
        [[1450, 2245, 210, 62], [1480, 3230, 220, 62]].forEach(([bx, by, bw, bh]) => {
            tCtx.fillStyle = '#78350f'; tCtx.strokeStyle = '#d6d3d1'; tCtx.lineWidth = 3;
            tCtx.fillRect(bx, by, bw, bh); tCtx.strokeRect(bx, by, bw, bh);
            tCtx.strokeStyle = '#451a03'; tCtx.lineWidth = 2;
            for (let px = bx + 14; px < bx + bw - 8; px += 14) {
                tCtx.beginPath(); tCtx.moveTo(px, by); tCtx.lineTo(px, by + bh); tCtx.stroke();
            }
        });
        tCtx.restore();

        // --- TB1 DESIGN LANGUAGE HELPERS FOR SƠN TÂY BARRACKS ---
        const drawStBag = (bx, by, rot) => {
            tCtx.save(); tCtx.translate(bx, by); tCtx.rotate(rot);
            tCtx.fillStyle = '#927858'; tCtx.strokeStyle = '#2e2418'; tCtx.lineWidth = 1.1;
            tCtx.beginPath(); tCtx.ellipse(0, 0, 9.5, 4.8, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.fillStyle = 'rgba(226, 206, 175, 0.34)';
            tCtx.beginPath(); tCtx.ellipse(-1.4, -1.1, 5.2, 1.9, 0, 0, Math.PI * 2); tCtx.fill();
            tCtx.restore();
        };
        const drawStBagWall = (x1, y1, x2, y2, layers = 2) => {
            const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
            if (len < 8) return;
            const ang = Math.atan2(dy, dx), nx = -dy / len, ny = dx / len;
            const count = Math.max(2, Math.floor(len / 19));
            for (let l = 0; l < layers; l++) {
                const off = (l - (layers - 1) / 2) * 8.0;
                const stagger = (l % 2) * 0.45;
                for (let i = 0; i <= count; i++) {
                    const t = Math.min(1, (i + stagger) / Math.max(1, count));
                    drawStBag(x1 + dx * t + nx * off, y1 + dy * t + ny * off, ang);
                }
            }
        };
        const drawStCamoNet = (nx, ny, nw, nh) => {
            tCtx.strokeStyle = '#d6d3d1'; tCtx.lineWidth = 1.4;
            [[nx, ny, nx - 13, ny - 13], [nx + nw, ny, nx + nw + 13, ny - 13], [nx, ny + nh, nx - 13, ny + nh + 13], [nx + nw, ny + nh, nx + nw + 13, ny + nh + 13]].forEach(([sx, sy, ex, ey]) => {
                tCtx.beginPath(); tCtx.moveTo(sx, sy); tCtx.lineTo(ex, ey); tCtx.stroke();
                tCtx.fillStyle = '#facc15'; tCtx.beginPath(); tCtx.arc(ex, ey, 2.2, 0, Math.PI * 2); tCtx.fill();
            });
            tCtx.fillStyle = 'rgba(56, 82, 38, 0.48)'; tCtx.strokeStyle = 'rgba(132, 204, 22, 0.68)'; tCtx.lineWidth = 1.7;
            tCtx.fillRect(nx, ny, nw, nh); tCtx.strokeRect(nx, ny, nw, nh);
            tCtx.strokeStyle = 'rgba(20, 40, 18, 0.42)'; tCtx.lineWidth = 1;
            for (let gx = nx + 18; gx < nx + nw; gx += 18) { tCtx.beginPath(); tCtx.moveTo(gx, ny); tCtx.lineTo(gx, ny + nh); tCtx.stroke(); }
            for (let gy = ny + 18; gy < ny + nh; gy += 18) { tCtx.beginPath(); tCtx.moveTo(nx, gy); tCtx.lineTo(nx + nw, gy); tCtx.stroke(); }
            tCtx.fillStyle = 'rgba(38, 60, 24, 0.42)';
            for (let px = nx + 15; px < nx + nw - 12; px += 34) {
                for (let py = ny + 15; py < ny + nh - 12; py += 28) {
                    tCtx.beginPath(); tCtx.ellipse(px + ((py * 7) % 8) - 4, py, 8.5, 4.5, 0.35, 0, Math.PI * 2); tCtx.fill();
                }
            }
            m._camoNets.push({ x: nx, y: ny, w: nw, h: nh });
        };
        const drawStFloodMast = (px, py) => {
            tCtx.fillStyle = 'rgba(0, 0, 0, 0.38)';
            tCtx.beginPath(); tCtx.ellipse(px + 6, py + 6, 8, 5, 0.3, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#475569'; tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 1.4;
            tCtx.fillRect(px - 6, py - 6, 12, 12); tCtx.strokeRect(px - 6, py - 6, 12, 12);
            tCtx.fillStyle = '#94a3b8'; tCtx.beginPath(); tCtx.arc(px, py, 4, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#fef9c3'; tCtx.beginPath(); tCtx.arc(px, py, 2.2, 0, Math.PI * 2); tCtx.fill();
        };
        const drawStWatchtower = (wx, wy) => {
            tCtx.fillStyle = 'rgba(0,0,0,0.44)'; tCtx.fillRect(wx - 22, wy - 20, 52, 52);
            tCtx.fillStyle = '#52525b'; tCtx.fillRect(wx - 24, wy + 12, 48, 12);
            tCtx.fillStyle = '#4a5d41'; tCtx.fillRect(wx - 26, wy - 26, 52, 20); // Sunlit NW olive roof
            tCtx.fillStyle = '#293624'; tCtx.fillRect(wx - 26, wy - 6, 52, 20);  // Shaded SE olive roof
            tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 1.6; tCtx.strokeRect(wx - 26, wy - 26, 52, 40);
            drawStBagWall(wx - 32, wy - 32, wx + 32, wy - 32, 1);
            drawStBagWall(wx - 32, wy + 28, wx + 32, wy + 28, 1);
        };

        // =========================================================================
        // A) TRẠI SƠN TÂY (x:4120..5120, y:1740..2560) — Nâng cấp chuẩn 2.5D TB1!
        // =========================================================================
        tCtx.save();
        // Compacted earth + weathered concrete drainage yard
        tCtx.fillStyle = '#5a4e3e'; tCtx.fillRect(4120, 1740, 1000, 820);
        tCtx.fillStyle = 'rgba(71, 85, 105, 0.24)'; tCtx.fillRect(4160, 1780, 920, 740);
        // Concrete walkways linking Khu Giam A, B, C & Nhà Gác
        tCtx.fillStyle = '#4b5563';
        tCtx.fillRect(4120, 2115, 1000, 70);
        tCtx.fillRect(4585, 1780, 70, 780);
        // Subtle courtyard grid lines
        tCtx.strokeStyle = 'rgba(15, 23, 42, 0.22)'; tCtx.lineWidth = 1.2;
        for (let gx = 4200; gx < 5100; gx += 80) { tCtx.beginPath(); tCtx.moveTo(gx, 1780); tCtx.lineTo(gx, 2520); tCtx.stroke(); }
        for (let gy = 1820; gy < 2520; gy += 80) { tCtx.beginPath(); tCtx.moveTo(4160, gy); tCtx.lineTo(5080, gy); tCtx.stroke(); }
        // 4 Corner 2.5D Watchtowers (aligned to OP-37 vantagePoints!)
        [[4180, 1780], [5060, 1780], [4180, 2520], [5060, 2520]].forEach(([wx, wy]) => drawStWatchtower(wx, wy));
        // 2-Layer Sandbag Barricades flanking West, East & South Gates + Courtyard Bunkers
        drawStBagWall(4106, 2030, 4106, 2075, 2); drawStBagWall(4106, 2225, 4106, 2270, 2);
        drawStBagWall(5134, 2030, 5134, 2075, 2); drawStBagWall(5134, 2225, 5134, 2270, 2);
        drawStBagWall(4495, 2574, 4545, 2574, 2); drawStBagWall(4695, 2574, 4745, 2574, 2);
        drawStBagWall(4240, 2035, 4345, 2035, 2); drawStBagWall(4885, 2035, 4990, 2035, 2);
        // Overhead Camo Netting Shelters inside Son Tay Courtyard (playable stealth cover!)
        drawStCamoNet(4230, 2042, 118, 64);
        drawStCamoNet(4880, 2042, 118, 64);
        // Crashed HH-3E "Banana One" Assault Helicopter + Scorch Crater & Wreckage!
        tCtx.fillStyle = 'rgba(20, 18, 16, 0.52)';
        tCtx.beginPath(); tCtx.ellipse(4610, 2145, 76, 42, -0.35, 0, Math.PI * 2); tCtx.fill();
        tCtx.save();
        tCtx.translate(4610, 2145); tCtx.rotate(-0.42);
        tCtx.fillStyle = 'rgba(0,0,0,0.48)'; tCtx.beginPath(); tCtx.ellipse(5, 7, 50, 21, 0, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#3f4f32'; tCtx.strokeStyle = '#1a2e05'; tCtx.lineWidth = 2.5;
        tCtx.beginPath(); tCtx.roundRect(-44, -15, 76, 30, 10); tCtx.fill(); tCtx.stroke();
        tCtx.fillRect(-78, -5, 36, 10);
        tCtx.fillStyle = '#f97316'; tCtx.beginPath(); tCtx.arc(16, -2, 8, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#fef08a'; tCtx.beginPath(); tCtx.arc(16, -2, 3.8, 0, Math.PI * 2); tCtx.fill();
        tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 3.5;
        tCtx.beginPath(); tCtx.moveTo(-48, -32); tCtx.lineTo(44, 28); tCtx.moveTo(-30, 34); tCtx.lineTo(36, -30); tCtx.stroke();
        tCtx.restore();
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.84)'; tCtx.fillRect(4440, 2070, 340, 18);
        tCtx.fillStyle = '#fde047'; tCtx.font = 'bold 10.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🚁 HH-3E "BANANA ONE" (ĐỔ BỘ CẢM TỬ TRONG SÂN TRẠI)', 4610, 2083);
        tCtx.restore();

        // =========================================================================
        // B) DOANH TRẠI "TRƯỜNG KỸ THUẬT" & DOANH TRẠI CƠ ĐỘNG NAM SÔNG CON (x:4140..5260, y:3110..3540)
        // =========================================================================
        tCtx.save();
        // Compacted earth & weathered concrete barracks compound (zero flooded rice paddies!)
        tCtx.fillStyle = '#474c40'; tCtx.fillRect(4140, 3110, 1120, 430);
        tCtx.fillStyle = '#3b4249'; tCtx.fillRect(4245, 3175, 955, 330);
        tCtx.strokeStyle = 'rgba(148, 163, 184, 0.32)'; tCtx.lineWidth = 2; tCtx.strokeRect(4245, 3175, 955, 330);
        // Concrete slab grid across the barracks yard
        tCtx.strokeStyle = 'rgba(15, 23, 42, 0.28)'; tCtx.lineWidth = 1;
        for (let gx = 4285; gx < 5200; gx += 65) { tCtx.beginPath(); tCtx.moveTo(gx, 3175); tCtx.lineTo(gx, 3505); tCtx.stroke(); }
        for (let gy = 3215; gy < 3505; gy += 65) { tCtx.beginPath(); tCtx.moveTo(4245, gy); tCtx.lineTo(5200, gy); tCtx.stroke(); }
        // Sân Chào Cờ & Cột Cờ Doanh Trại (Austere concrete plinth, NO red carpet!)
        tCtx.fillStyle = '#525b66'; tCtx.fillRect(4736, 3150, 68, 72);
        tCtx.strokeStyle = 'rgba(226, 232, 240, 0.55)'; tCtx.lineWidth = 1.6; tCtx.strokeRect(4736, 3150, 68, 72);
        tCtx.fillStyle = '#94a3b8'; tCtx.beginPath(); tCtx.arc(4770, 3186, 6, 0, Math.PI * 2); tCtx.fill();
        tCtx.strokeStyle = 'rgba(0,0,0,0.45)'; tCtx.lineWidth = 3; tCtx.beginPath(); tCtx.moveTo(4770, 3186); tCtx.lineTo(4806, 3218); tCtx.stroke();
        // Bãi Đỗ Xe Cơ Động với vạch vôi trắng mờ (Matte White-Lime Bays XE 01–04)
        tCtx.fillStyle = '#323941'; tCtx.fillRect(4830, 3442, 345, 76);
        tCtx.strokeStyle = 'rgba(226, 232, 240, 0.52)'; tCtx.lineWidth = 2;
        for (let bi = 0; bi < 4; bi++) {
            const bx = 4838 + bi * 84;
            tCtx.strokeRect(bx, 3448, 76, 64);
            tCtx.fillStyle = 'rgba(226, 232, 240, 0.65)'; tCtx.font = 'bold 9px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(`XE 0${bi + 1}`, bx + 38, 3505);
        }
        // Parked 2.5D Military Cargo Truck (Zil-130 olive-drab) in Bay XE 01
        tCtx.fillStyle = 'rgba(0,0,0,0.4)'; tCtx.fillRect(4850, 3460, 56, 34);
        tCtx.fillStyle = '#485a3a'; tCtx.strokeStyle = '#182414'; tCtx.lineWidth = 1.5;
        tCtx.fillRect(4846, 3456, 38, 30); tCtx.strokeRect(4846, 3456, 38, 30);
        tCtx.fillStyle = '#36452c'; tCtx.fillRect(4884, 3459, 16, 24); tCtx.strokeRect(4884, 3459, 16, 24);
        // Bếp Hoàng Cầm Dã Chiến (West flank of Trường Kỹ Thuật: x:4156..4236, y:3220..3365)
        tCtx.fillStyle = 'rgba(110, 68, 38, 0.62)'; tCtx.fillRect(4156, 3220, 80, 145);
        tCtx.fillStyle = '#292524'; tCtx.fillRect(4170, 3255, 22, 65);
        [[4198, 3242], [4198, 3285], [4198, 3328]].forEach(([vx, vy]) => {
            tCtx.fillStyle = '#44403c'; tCtx.beginPath(); tCtx.arc(vx, vy, 7, 0, Math.PI * 2); tCtx.fill();
        });
        tCtx.fillStyle = '#f97316'; tCtx.beginPath(); tCtx.arc(4181, 3288, 6, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#fef08a'; tCtx.beginPath(); tCtx.arc(4181, 3288, 2.8, 0, Math.PI * 2); tCtx.fill();
        drawStCamoNet(4154, 3218, 84, 148);
        // Khu Tăng Gia Nhỏ Doanh Trại (4 luống rau xanh phía Tây Nam sân: x:4158..4236, y:3415..3515)
        tCtx.fillStyle = '#423626'; tCtx.fillRect(4158, 3415, 78, 100);
        for (let gi = 0; gi < 4; gi++) {
            tCtx.fillStyle = '#365314'; tCtx.fillRect(4164, 3422 + gi * 23, 66, 15);
            tCtx.fillStyle = '#4d7c0f';
            for (let gx = 4170; gx < 4226; gx += 12) { tCtx.beginPath(); tCtx.arc(gx, 3429 + gi * 23, 3.5, 0, Math.PI * 2); tCtx.fill(); }
        }
        // 2-Layer Sandbag Bastions & Gate Bunkers around Southern Barracks
        drawStBagWall(4152, 3122, 4240, 3122, 2); drawStBagWall(4152, 3122, 4152, 3205, 2);
        drawStBagWall(5160, 3122, 5248, 3122, 2); drawStBagWall(5248, 3122, 5248, 3205, 2);
        drawStBagWall(4152, 3528, 4240, 3528, 2); drawStBagWall(5160, 3528, 5248, 3528, 2);
        drawStBagWall(4500, 3124, 4565, 3124, 2); drawStBagWall(4685, 3124, 4750, 3124, 2);
        drawStBagWall(4510, 3526, 4580, 3526, 2); drawStBagWall(4700, 3526, 4770, 3526, 2);
        // Camo Netting Canopies over Gate Bunker & Equipment Bay
        drawStCamoNet(4492, 3122, 76, 56);
        drawStCamoNet(5186, 3236, 64, 156);
        // Physical Floodlight Masts at Southern Barracks Corners & Yard
        [[4156, 3126], [5244, 3126], [4156, 3524], [5244, 3524], [4770, 3142]].forEach(([px, py]) => drawStFloodMast(px, py));
        tCtx.fillStyle = 'rgba(15, 23, 42, 0.84)'; tCtx.fillRect(4355, 3512, 370, 18);
        tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 10px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🏕️ CỤM DOANH TRẠI NAM SÔNG CON • TRƯỜNG KỸ THUẬT & BẾP HOÀNG CẦM', 4540, 3525);
        tCtx.restore();

        // =========================================================================
        // C) CỤM DOANH TRẠI PHÒNG THỦ & SỞ CHỈ HUY ĐÔNG SƠN TÂY (Kho SAM-2, Sở Chỉ Huy, Kho Hậu Cần)
        // =========================================================================
        tCtx.save();
        // 1) Kho Đạn & Tên Lửa SAM-2 Đông Bắc (5720..6320, 1120..1480)
        tCtx.fillStyle = '#3f453c'; tCtx.fillRect(5720, 1120, 600, 360);
        tCtx.fillStyle = '#373e47'; tCtx.fillRect(5750, 1150, 540, 300);
        drawStBagWall(5732, 1132, 6308, 1132, 2);
        drawStBagWall(6308, 1132, 6308, 1468, 2);
        drawStBagWall(5732, 1468, 5920, 1468, 2); drawStBagWall(6140, 1468, 6308, 1468, 2);
        // 2 Parked SA-2 Dvina Reload Missile Cradles under Overhead Camo Nets!
        [[5810, 1432], [6190, 1432]].forEach(([mx, my]) => {
            tCtx.fillStyle = '#3f523a'; tCtx.fillRect(mx - 42, my - 10, 84, 20);
            tCtx.fillStyle = '#e2e8f0'; tCtx.fillRect(mx - 34, my - 4, 68, 8);
            tCtx.fillStyle = '#ef4444'; tCtx.beginPath(); tCtx.moveTo(mx + 34, my - 4); tCtx.lineTo(mx + 44, my); tCtx.lineTo(mx + 34, my + 4); tCtx.fill();
        });
        drawStCamoNet(5756, 1412, 112, 52);
        drawStCamoNet(6136, 1412, 112, 52);
        [[5736, 1136], [6304, 1136], [5736, 1464], [6304, 1464]].forEach(([px, py]) => drawStFloodMast(px, py));

        // 2) Sở Chỉ Huy Cụm Phòng Thủ Sơn Tây (5860..6540, 2000..2440)
        tCtx.fillStyle = '#42483e'; tCtx.fillRect(5860, 2000, 680, 440);
        tCtx.fillStyle = '#363d45'; tCtx.fillRect(5900, 2040, 600, 360);
        // Matte white-lime Command Vehicle Bays (CH 01–03) on East side of HQ
        tCtx.strokeStyle = 'rgba(226, 232, 240, 0.48)'; tCtx.lineWidth = 1.8;
        for (let ci = 0; ci < 3; ci++) {
            const cy = 2070 + ci * 92;
            tCtx.strokeRect(6488, cy, 44, 78);
            tCtx.fillStyle = 'rgba(226, 232, 240, 0.62)'; tCtx.font = 'bold 8.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(`CH0${ci + 1}`, 6510, cy + 44);
        }
        // 2-Layer Sandbag Command Bastions & Overhead Camo Comms Bunkers
        drawStBagWall(5872, 2012, 6100, 2012, 2); drawStBagWall(6280, 2012, 6528, 2012, 2);
        drawStBagWall(6528, 2012, 6528, 2428, 2);
        drawStBagWall(5872, 2428, 6100, 2428, 2); drawStBagWall(6280, 2428, 6528, 2428, 2);
        drawStCamoNet(5872, 2016, 108, 64);
        drawStCamoNet(5872, 2362, 108, 64);
        [[5876, 2016], [6524, 2016], [5876, 2424], [6524, 2424]].forEach(([px, py]) => drawStFloodMast(px, py));

        // 3) Kho Vũ Khí & Hậu Cần Đông Nam (5780..6380, 3020..3380)
        tCtx.fillStyle = '#40463d'; tCtx.fillRect(5780, 3020, 600, 360);
        tCtx.fillStyle = '#363d44'; tCtx.fillRect(5810, 3050, 540, 300);
        drawStBagWall(5792, 3368, 6368, 3368, 2);
        drawStBagWall(6368, 3032, 6368, 3368, 2);
        drawStBagWall(5792, 3032, 5940, 3032, 2); drawStBagWall(6190, 3032, 6368, 3032, 2);
        // 2x 3D Cylindrical Metallic Fuel Tanks (TB1 Kho Xăng Dầu style!) on East bay
        [3115, 3235].forEach(fy => {
            tCtx.fillStyle = 'rgba(0,0,0,0.42)'; tCtx.beginPath(); tCtx.roundRect(6316, fy - 24, 42, 62, 12); tCtx.fill();
            const fg = tCtx.createLinearGradient(6310, 0, 6352, 0);
            fg.addColorStop(0, '#475569'); fg.addColorStop(0.45, '#94a3b8'); fg.addColorStop(1, '#1e293b');
            tCtx.fillStyle = fg; tCtx.strokeStyle = '#0f172a'; tCtx.lineWidth = 1.5;
            tCtx.beginPath(); tCtx.roundRect(6312, fy - 28, 40, 58, 12); tCtx.fill(); tCtx.stroke();
        });
        drawStCamoNet(6304, 3080, 56, 194);
        [[5796, 3036], [6364, 3036], [5796, 3364], [6364, 3364]].forEach(([px, py]) => drawStFloodMast(px, py));
        tCtx.restore();

        // Authentic Crenellated Zigzag Trenches!
        drawCrenellatedTrenches(tCtx, m.trenches);
    } else if (m.terrain === 'phuket_apec_2027') {
        // MEGA MAP OP-38: PHUKET ANDAMAN COAST & APEC 2027 RESORT PENINSULA (8000x5000)!
        // Lush tropical green Phuket peninsula base
        const landG = tCtx.createLinearGradient(1400, 0, WORLD_W, WORLD_H);
        landG.addColorStop(0, '#2e5732'); landG.addColorStop(0.5, '#376438'); landG.addColorStop(1, '#26492a');
        tCtx.fillStyle = landG; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Sparkling Turquoise Andaman Sea along the entire Western Coastline (x=0..1460)!
        const seaG = tCtx.createLinearGradient(0, 0, 1520, 0);
        seaG.addColorStop(0, '#07465e'); seaG.addColorStop(0.65, '#0e7490'); seaG.addColorStop(1, '#22d3ee');
        tCtx.fillStyle = seaG;
        tCtx.beginPath();
        tCtx.moveTo(0, 0); tCtx.lineTo(1560, 0);
        tCtx.quadraticCurveTo(1340, 1150, 1520, 2280);
        tCtx.quadraticCurveTo(1660, 3380, 1340, 4380);
        tCtx.lineTo(1480, 5000); tCtx.lineTo(0, 5000); tCtx.closePath();
        tCtx.fill();

        // Golden-white Patong/Kamala resort sandy beach strip
        tCtx.strokeStyle = '#f3e5ab'; tCtx.lineWidth = 140; tCtx.lineCap = 'round';
        tCtx.beginPath();
        tCtx.moveTo(1580, -40); tCtx.quadraticCurveTo(1360, 1150, 1540, 2280);
        tCtx.quadraticCurveTo(1680, 3380, 1380, 4420); tCtx.lineTo(1520, 5040);
        tCtx.stroke();

        // Luxury Yacht Marina Wooden Piers & Docked White Yachts (NW Beach)
        [[1460, 1540], [1460, 1740]].forEach(([px, py]) => {
            tCtx.fillStyle = '#92400e'; tCtx.fillRect(px - 340, py - 14, 360, 28);
            // White luxury yachts moored alongside pier
            [-260, -140].forEach(ox => {
                tCtx.fillStyle = '#f8fafc'; tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 2;
                tCtx.beginPath(); tCtx.ellipse(px + ox, py - 34, 42, 13, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
                tCtx.fillStyle = '#0284c7'; tCtx.fillRect(px + ox - 10, py - 40, 22, 12);
            });
        });

        // Grand Coastal Boulevard, Resort Avenues & APEC Red-Carpet Summit Promenade
        tCtx.save();
        tCtx.strokeStyle = '#64748b'; tCtx.lineWidth = 58; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        tCtx.moveTo(1920, 4400); tCtx.lineTo(2220, 3260); tCtx.lineTo(2340, 1620);
        tCtx.moveTo(2220, 3260); tCtx.lineTo(4460, 3240); tCtx.lineTo(6120, 3040);
        tCtx.moveTo(2340, 1860); tCtx.lineTo(4640, 1860); tCtx.lineTo(6160, 1860);
        tCtx.moveTo(4640, 1280); tCtx.lineTo(4640, 3420);
        tCtx.moveTo(6160, 1580); tCtx.lineTo(6160, 3180);
        tCtx.stroke();
        tCtx.strokeStyle = '#f8fafc'; tCtx.lineWidth = 2.5; tCtx.setLineDash([18, 16]); tCtx.stroke();
        tCtx.setLineDash([]);
        tCtx.restore();

        // 🏨 5-STAR ANDAMAN GRAND RESORT GIANT INFINITY POOL & SUN DECK (between North & South Wings!)
        tCtx.fillStyle = '#e7e5e4'; tCtx.fillRect(3410, 1730, 1040, 280);
        tCtx.fillStyle = '#06b6d4'; tCtx.strokeStyle = '#e0f2fe'; tCtx.lineWidth = 5;
        tCtx.beginPath(); tCtx.roundRect(3520, 1770, 820, 195, 22); tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = 'rgba(186, 230, 253, 0.35)';
        tCtx.beginPath(); tCtx.roundRect(3560, 1795, 740, 55, 12); tCtx.fill();
        tCtx.fillStyle = '#f0f9ff'; tCtx.font = 'bold 13px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🏊 HỒ BƠI VÔ CỰC ANDAMAN GRAND 5★', 3930, 1875);

        // 🏛️ APEC PHUKET 2027 GRAND MARBLE PLAZA, FLAG AVENUE & VIP HELIPAD!
        tCtx.fillStyle = '#cbd5e1'; tCtx.fillRect(5540, 840, 1240, 960);
        tCtx.strokeStyle = '#0284c7'; tCtx.lineWidth = 4; tCtx.strokeRect(5540, 840, 1240, 960);
        // Red carpet entrance & colorful 21 APEC economy summit flags!
        tCtx.fillStyle = '#b91c1c'; tCtx.fillRect(6110, 1580, 100, 190);
        const flagCols = ['#ef4444','#3b82f6','#eab308','#10b981','#f97316','#ec4899','#06b6d4'];
        for (let f = 0; f < 10; f++) {
            tCtx.fillStyle = flagCols[f % flagCols.length];
            tCtx.beginPath(); tCtx.arc(5720 + f * 96, 1710, 8, 0, Math.PI * 2); tCtx.fill();
        }
        // Decorative summit water fountain
        tCtx.fillStyle = '#38bdf8'; tCtx.strokeStyle = '#f8fafc'; tCtx.lineWidth = 3;
        tCtx.beginPath(); tCtx.arc(6160, 1680, 32, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = '#0f172a'; tCtx.font = '900 15px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🌏 APEC PHUKET 2027 • SUMMIT PLAZA', 6160, 875);

        // Authentic Crenellated Zigzag Barricade Trenches!
        drawCrenellatedTrenches(tCtx, m.trenches);
    } else if (m.terrain === 'plb_naval_port') {
        // MEGA NAVAL FORTRESS OP-39: PLB SOUTH SEA FLEET NAVAL PORT (8400x5200)!
        // Deep Naval Harbor Basin & South China Sea
        const seaG = tCtx.createLinearGradient(0, 3400, WORLD_W, WORLD_H);
        seaG.addColorStop(0, '#0c4a6e'); seaG.addColorStop(0.55, '#075985'); seaG.addColorStop(1, '#082f49');
        tCtx.fillStyle = seaG; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Main Reinforced Concrete & Coastal Green Naval Base Landmass (clipped to islandPoly)
        tCtx.save();
        tCtx.beginPath();
        m.islandPoly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y));
        tCtx.closePath();
        tCtx.clip();

        // Concrete naval port industrial tarmac & green coastal hills
        tCtx.fillStyle = '#3f4a3c'; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);
        tCtx.fillStyle = '#52525b'; tCtx.fillRect(1320, 2400, 6900, 1220); // heavy concrete port apron
        tCtx.fillStyle = '#475569'; tCtx.fillRect(3620, 1080, 1200, 820);  // Fleet HQ concrete plaza

        // Naval Base Highway Grid
        tCtx.strokeStyle = '#71717a'; tCtx.lineWidth = 54; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        tCtx.moveTo(1480, 3240); tCtx.lineTo(8060, 3240);
        tCtx.moveTo(1480, 2240); tCtx.lineTo(8060, 2240);
        tCtx.moveTo(2250, 3540); tCtx.lineTo(2250, 740);
        tCtx.moveTo(4220, 3540); tCtx.lineTo(4220, 740);
        tCtx.moveTo(6430, 3540); tCtx.lineTo(6430, 820);
        tCtx.stroke();
        tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 2.5; tCtx.setLineDash([20, 16]); tCtx.stroke();
        tCtx.setLineDash([]);

        // ✈️ CLEAN NE NAVAL AIR STATION RUNWAY (x=5200..7920, y=360..760 — ZERO OBSTACLES!)
        tCtx.fillStyle = '#1f2937'; tCtx.fillRect(5200, 360, 2720, 400);
        tCtx.strokeStyle = '#e5e7eb'; tCtx.lineWidth = 4; tCtx.strokeRect(5200, 360, 2720, 400);
        tCtx.strokeStyle = '#f8fafc'; tCtx.lineWidth = 4; tCtx.setLineDash([36, 26]);
        tCtx.beginPath(); tCtx.moveTo(5260, 560); tCtx.lineTo(7860, 560); tCtx.stroke();
        tCtx.setLineDash([]);
        tCtx.fillStyle = '#e2e8f0'; tCtx.font = '900 18px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('✈️ ĐƯỜNG BĂNG KHÔNG QUÂN HẢI QUÂN PLB (09 / 27)', 6560, 415);

        // Authentic Crenellated Zigzag Naval Defense Trenches!
        drawCrenellatedTrenches(tCtx, m.trenches);
        tCtx.restore();

        // Reinforced Concrete Seawall Outline
        tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 10; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        m.islandPoly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y));
        tCtx.closePath(); tCtx.stroke();

        // 4 MASSIVE CONCRETE NAVAL PIERS (pierPolys)
        (m.pierPolys || []).forEach((poly, idx) => {
            tCtx.fillStyle = '#64748b'; tCtx.strokeStyle = '#e2e8f0'; tCtx.lineWidth = 3.5;
            tCtx.beginPath(); poly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y)); tCtx.closePath();
            tCtx.fill(); tCtx.stroke();
            tCtx.fillStyle = '#fef08a'; tCtx.font = 'bold 12px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            const cx = (poly[0].x + poly[1].x) / 2;
            tCtx.fillText(`CẦU CẢNG #${idx + 1}`, cx, poly[2].y - 18);
        });

        // ⚓ DOCKED NUCLEAR SUBMARINES (Pier #1) & GUIDED-MISSILE DESTROYERS (Piers #2 & #3)!
        // 2 Dark Nuclear Submarines alongside Pier #1
        [[2040, 3920], [2460, 3920]].forEach(([sx, sy]) => {
            tCtx.fillStyle = '#0f172a'; tCtx.strokeStyle = '#475569'; tCtx.lineWidth = 2.5;
            tCtx.beginPath(); tCtx.ellipse(sx, sy, 32, 165, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.fillStyle = '#1e293b'; tCtx.fillRect(sx - 12, sy - 42, 24, 58); // conning tower
        });
        // 2 Naval Grey Guided-Missile Destroyers (Type-055 / 052D) alongside Piers #2 & #3!
        [[3340, 3960], [4800, 3960]].forEach(([dx, dy]) => {
            tCtx.save(); tCtx.translate(dx, dy);
            tCtx.fillStyle = '#475569'; tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 2.5;
            tCtx.beginPath(); tCtx.moveTo(0, -210); tCtx.lineTo(38, -110); tCtx.lineTo(38, 195); tCtx.lineTo(-38, 195); tCtx.lineTo(-38, -110); tCtx.closePath();
            tCtx.fill(); tCtx.stroke();
            tCtx.fillStyle = '#334155'; tCtx.fillRect(-24, -75, 48, 130); // stealth bridge
            tCtx.fillStyle = '#1e293b'; tCtx.fillRect(-18, -145, 36, 42); // VLS missile cells
            tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 2; tCtx.beginPath(); tCtx.arc(0, 145, 22, 0, Math.PI * 2); tCtx.stroke(); // aft helipad
            tCtx.restore();
        });

        // 🚢 PLB SOUTH SEA FLEET FLAGSHIP AIRCRAFT CARRIER (Pier #4 — East Harbor, x=6620, y=4160, w=1280, h=350)!
        const cr = m.carrierRect;
        if (cr) {
            tCtx.save();
            tCtx.fillStyle = 'rgba(0,0,0,0.45)'; tCtx.fillRect(cr.x + 12, cr.y + 16, cr.w, cr.h);
            tCtx.fillStyle = '#334155'; tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 4;
            tCtx.beginPath();
            tCtx.moveTo(cr.x, cr.y + 45); tCtx.lineTo(cr.x + cr.w - 90, cr.y);
            tCtx.lineTo(cr.x + cr.w, cr.y + 40); tCtx.lineTo(cr.x + cr.w, cr.y + cr.h - 40);
            tCtx.lineTo(cr.x + cr.w - 90, cr.y + cr.h); tCtx.lineTo(cr.x, cr.y + cr.h - 45);
            tCtx.closePath(); tCtx.fill(); tCtx.stroke();
            // Flight deck angled landing strip & island superstructure
            tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 4; tCtx.setLineDash([28, 20]);
            tCtx.beginPath(); tCtx.moveTo(cr.x + 60, cr.y + cr.h * 0.55); tCtx.lineTo(cr.x + cr.w - 110, cr.y + cr.h * 0.42); tCtx.stroke();
            tCtx.setLineDash([]);
            tCtx.fillStyle = '#1e293b'; tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 2.5;
            tCtx.fillRect(cr.x + cr.w * 0.52, cr.y + cr.h - 95, 195, 72); tCtx.strokeRect(cr.x + cr.w * 0.52, cr.y + cr.h - 95, 195, 72);
            tCtx.fillStyle = '#fca5a5'; tCtx.font = '900 18px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText('🚢 TÀU SÂN BAY KỲ HẠM HẠM ĐỘI NAM HẢI PLB', cr.x + cr.w * 0.48, cr.y + 44);
            tCtx.restore();
        }
    } else if (m.terrain === 'caracas_blackout') {
        // OP-40: AUTHENTIC CARACAS VALLEY CAPITAL (8800x5400) — Terracotta Hillside Barrios, Curved Autopista Francisco Fajardo, Plaza Bolívar, Colonial Miraflores Courtyard & 4 Alcabala Checkpoints!
        const bgG = tCtx.createLinearGradient(0, 0, 0, WORLD_H);
        bgG.addColorStop(0, '#12291c'); bgG.addColorStop(0.18, '#1b2430');
        bgG.addColorStop(0.84, '#1c2128'); bgG.addColorStop(1, '#14261a');
        tCtx.fillStyle = bgG; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Cerro El Ávila Tropical Mountain Ridge (North)
        tCtx.fillStyle = '#163423';
        tCtx.beginPath(); tCtx.moveTo(0, 0); tCtx.lineTo(WORLD_W, 0); tCtx.lineTo(WORLD_W, 960);
        tCtx.bezierCurveTo(6600, 740, 2400, 1080, 0, 920); tCtx.closePath(); tCtx.fill();

        // Authentic Caracas Terracotta-Roofed Hillside Barrios (Petare & 23 de Enero style colorful dense roofs!)
        const barrioColors = ['#7c2d12', '#9a3412', '#78350f', '#44403c', '#57534e', '#854d0e'];
        for (let bi = 0; bi < 68; bi++) {
            const bx = 680 + ((bi * 617) % 7450);
            const by = 1040 + ((bi * 431) % 3780);
            if (by > 3220 && by < 3780) continue;
            if (bx > 3580 && bx < 5240 && by > 1100 && by < 2860) continue; // keep Miraflores & Plaza Bolivar clear
            if ((bx > 1250 && bx < 2000 && by > 3920) || (bx > 6820 && bx < 7560 && by > 3900)) continue;
            const bw = 110 + (bi % 4) * 42, bh = 85 + (bi % 3) * 34;
            tCtx.fillStyle = 'rgba(0,0,0,0.35)'; tCtx.fillRect(bx + 6, by + 8, bw, bh);
            tCtx.fillStyle = barrioColors[bi % barrioColors.length];
            tCtx.fillRect(bx, by, bw, bh);
            tCtx.strokeStyle = 'rgba(254,215,170,0.18)'; tCtx.lineWidth = 1.5; tCtx.strokeRect(bx, by, bw, bh);
        }

        // Curving Autopista Francisco Fajardo Expressway & Caracas Avenues (NO repetitive grid!)
        tCtx.save(); tCtx.lineCap = 'round'; tCtx.lineJoin = 'round';
        const drawCaracasRoad = (pts, w) => {
            tCtx.strokeStyle = '#334155'; tCtx.lineWidth = w;
            tCtx.beginPath(); tCtx.moveTo(pts[0][0], pts[0][1]);
            for (let i = 1; i < pts.length - 1; i++) {
                tCtx.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i+1][0]) / 2, (pts[i][1] + pts[i+1][1]) / 2);
            }
            tCtx.lineTo(pts[pts.length-1][0], pts[pts.length-1][1]); tCtx.stroke();
            tCtx.strokeStyle = 'rgba(250,204,21,0.52)'; tCtx.lineWidth = 2.5; tCtx.setLineDash([22, 16]); tCtx.stroke(); tCtx.setLineDash([]);
        };
        drawCaracasRoad([[380, 4560], [1850, 4420], [3420, 4560], [5420, 4380], [7220, 4500], [8440, 4380]], 62);
        drawCaracasRoad([[540, 3140], [2180, 2940], [4400, 3040], [6620, 2920], [8340, 3120]], 68);
        drawCaracasRoad([[1850, 4860], [1850, 3480], [2380, 2460], [3360, 1780], [4400, 1620]], 58);
        drawCaracasRoad([[4400, 4880], [4400, 3480], [4400, 2580], [4400, 1620], [4400, 560]], 64);
        drawCaracasRoad([[6950, 4860], [6950, 3480], [6420, 2440], [5480, 1780], [4400, 1620]], 58);
        tCtx.restore();

        // 🏛️ PLAZA BOLÍVAR (Circular Marble Square + Golden Simón Bolívar Monument Pedestal!)
        tCtx.save(); tCtx.translate(4400, 2590);
        tCtx.fillStyle = '#475569'; tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 3;
        tCtx.beginPath(); tCtx.arc(0, 0, 145, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = '#14532d'; tCtx.beginPath(); tCtx.arc(0, 0, 96, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#eab308'; tCtx.strokeStyle = '#fef08a'; tCtx.lineWidth = 2.5;
        tCtx.beginPath(); tCtx.arc(0, 0, 26, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = '#fde68a'; tCtx.font = 'bold 11px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('⭐ PLAZA BOLÍVAR', 0, 164);
        tCtx.restore();

        // 🏛️ PALACIO DE MIRAFLORES — Colonial Golden-Ochre Courtyard, Blue Mosaic Fountain & Red Carpet
        tCtx.save();
        tCtx.fillStyle = '#44403c'; tCtx.fillRect(3660, 1140, 1480, 920);
        tCtx.fillStyle = '#78350f'; tCtx.strokeStyle = '#fbbf24'; tCtx.lineWidth = 4;
        tCtx.fillRect(3880, 1280, 1040, 640); tCtx.strokeRect(3880, 1280, 1040, 640);
        // Inner open colonial courtyard + turquoise mosaic fountain
        tCtx.fillStyle = '#57534e'; tCtx.fillRect(4100, 1400, 600, 400);
        tCtx.fillStyle = 'rgba(185, 28, 28, 0.65)'; tCtx.fillRect(4355, 1300, 90, 610);
        tCtx.fillStyle = '#0ea5e9'; tCtx.strokeStyle = '#fde047'; tCtx.lineWidth = 3;
        tCtx.beginPath(); tCtx.arc(4400, 1600, 48, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = '#fde68a'; tCtx.font = '900 18px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🏛️ PALACIO DE MIRAFLORES — DINH TỔNG THỐNG VENEZUELA', 4400, 1245);
        tCtx.restore();

        // 🚧 4 VENEZUELAN GUARDIA NACIONAL ROAD CHECKPOINTS (ALCABALA #1–#4)
        [[1850, 4020, 'ALCABALA #1 • CẦU TÂY'], [4400, 4020, 'ALCABALA #2 • CẦU TRUNG TÂM'], [6950, 4020, 'ALCABALA #3 • CẦU ĐÔNG'], [4400, 2120, 'ALCABALA #4 • CỔNG MIRAFLORES']].forEach(([cx, cy, lbl]) => {
            tCtx.save(); tCtx.translate(cx, cy);
            tCtx.fillStyle = '#1e293b'; tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 2;
            tCtx.fillRect(-56, -15, 24, 30); tCtx.strokeRect(-56, -15, 24, 30);
            for (let bx = -28; bx < 34; bx += 12) { tCtx.fillStyle = ((bx + 28) / 12) % 2 === 0 ? '#ef4444' : '#f8fafc'; tCtx.fillRect(bx, -3, 12, 6); }
            tCtx.fillStyle = '#fde68a'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(`🚧 ${lbl}`, 0, -24);
            tCtx.restore();
        });

        // LZ Avila Helipad Pad
        tCtx.fillStyle = '#1e293b'; tCtx.beginPath(); tCtx.arc(4400, 420, 110, 0, Math.PI * 2); tCtx.fill();
        tCtx.strokeStyle = '#34d399'; tCtx.lineWidth = 5; tCtx.stroke();
        tCtx.fillStyle = '#34d399'; tCtx.font = '900 54px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('H', 4400, 440);

        // Authentic Crenellated Zigzag Urban Defense Trenches
        drawCrenellatedTrenches(tCtx, m.trenches);
    } else if (m.terrain === 'moscow_coup_fortress') {
        // OP-41: BESPOKE RUSSIAN WINTER STRATEGIC FORTRESS (9200x5600) — Organic Snow Terrain, Curved Roads, Rail Spur + Armored Train, ICBM Silos, Voronezh Radomes, Star Citadel & Watchtowers!
        const bgG = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        bgG.addColorStop(0, '#dbeafe'); bgG.addColorStop(0.28, '#cbd5e1');
        bgG.addColorStop(0.68, '#94a3b8'); bgG.addColorStop(1, '#64748b');
        tCtx.fillStyle = bgG; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Organic Frozen Taiga Forest Soil & Wind-Swept Snowdrifts
        for (let i = 0; i < 42; i++) {
            const sx = (i * 733) % WORLD_W, sy = (i * 521) % WORLD_H;
            tCtx.fillStyle = i % 3 === 0 ? 'rgba(51, 65, 85, 0.22)' : 'rgba(248, 250, 252, 0.42)';
            tCtx.beginPath(); tCtx.ellipse(sx, sy, 220 + (i % 4) * 75, 95 + (i % 3) * 45, (i % 5) * 0.35 - 0.5, 0, Math.PI * 2); tCtx.fill();
        }

        // Organic Curving Snow-Plowed Military Roads (NO boxy checkerboard!)
        tCtx.save();
        tCtx.lineCap = 'round'; tCtx.lineJoin = 'round';
        const drawCurvedRoad = (pts, w) => {
            // Snow banks pushed to road edges
            tCtx.strokeStyle = 'rgba(248, 250, 252, 0.72)'; tCtx.lineWidth = w + 26;
            tCtx.beginPath(); tCtx.moveTo(pts[0][0], pts[0][1]);
            for (let i = 1; i < pts.length - 1; i++) {
                const xc = (pts[i][0] + pts[i+1][0]) / 2, yc = (pts[i][1] + pts[i+1][1]) / 2;
                tCtx.quadraticCurveTo(pts[i][0], pts[i][1], xc, yc);
            }
            tCtx.lineTo(pts[pts.length-1][0], pts[pts.length-1][1]); tCtx.stroke();
            // Dark wet asphalt + mud tire tracks
            tCtx.strokeStyle = '#334155'; tCtx.lineWidth = w; tCtx.stroke();
            tCtx.strokeStyle = 'rgba(15, 23, 42, 0.42)'; tCtx.lineWidth = w * 0.45; tCtx.setLineDash([18, 12]); tCtx.stroke();
            tCtx.setLineDash([]);
        };
        drawCurvedRoad([[420, 4920], [1280, 4660], [1950, 4220], [1950, 3450], [2280, 2860], [3260, 2560], [4600, 2340]], 64);
        drawCurvedRoad([[4600, 4960], [4580, 4120], [4600, 3380], [4600, 2340], [4600, 1220], [3120, 920], [1420, 520]], 68);
        drawCurvedRoad([[8620, 4620], [7420, 4420], [7250, 3420], [6920, 2780], [5880, 2460], [4600, 2340]], 62);
        drawCurvedRoad([[4600, 2340], [5640, 1860], [6420, 1140], [7280, 840]], 58);
        tCtx.restore();

        // 🚂 EASTERN MILITARY RAIL SPUR + PARKED ARMORED LOGISTICS TRAIN (x=7250..8720)
        tCtx.save();
        tCtx.strokeStyle = '#475569'; tCtx.lineWidth = 22;
        tCtx.beginPath(); tCtx.moveTo(7250, 5420); tCtx.lineTo(7250, 2940); tCtx.quadraticCurveTo(7250, 2420, 8180, 1980); tCtx.lineTo(8980, 1420); tCtx.stroke();
        tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 4; tCtx.setLineDash([14, 14]); tCtx.stroke(); tCtx.setLineDash([]);
        // Parked Russian Armored Locomotive + 3 Flatbed Cars along East Rail Spur
        [[7250, 4880, '#1e293b', '🚂 ĐẦU MÁY BỌC THÉP'], [7250, 4710, '#3f4f32', 'TOA ĐẠN'], [7250, 4540, '#475569', 'TOA XE TĂNG'], [7250, 4370, '#334155', 'TOA NHIÊN LIỆU']].forEach(([tx, ty, col, lbl]) => {
            tCtx.fillStyle = 'rgba(0,0,0,0.4)'; tCtx.fillRect(tx - 16, ty - 62, 38, 128);
            tCtx.fillStyle = col; tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 2;
            tCtx.fillRect(tx - 18, ty - 64, 36, 128); tCtx.strokeRect(tx - 18, ty - 64, 36, 128);
            tCtx.fillStyle = '#e2e8f0'; tCtx.font = 'bold 9px "JetBrains Mono", monospace'; tCtx.textAlign = 'left';
            tCtx.fillText(lbl, tx + 26, ty + 4);
        });
        tCtx.restore();

        // 🚀 WEST-CENTER: 3 CIRCULAR UNDERGROUND ICBM TOPOL-M / YARS MISSILE SILOS!
        [[1920, 2480, 'HẦM ICBM #1'], [2480, 2060, 'HẦM ICBM #2'], [2980, 2480, 'HẦM ICBM #3']].forEach(([sx, sy, lbl]) => {
            tCtx.save(); tCtx.translate(sx, sy);
            tCtx.fillStyle = '#334155'; tCtx.strokeStyle = '#64748b'; tCtx.lineWidth = 4;
            tCtx.beginPath(); tCtx.arc(0, 0, 96, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 5; tCtx.setLineDash([14, 10]);
            tCtx.beginPath(); tCtx.arc(0, 0, 80, 0, Math.PI * 2); tCtx.stroke(); tCtx.setLineDash([]);
            tCtx.fillStyle = '#1e293b'; tCtx.beginPath(); tCtx.arc(0, 0, 62, 0, Math.PI * 2); tCtx.fill();
            tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 3;
            tCtx.beginPath(); tCtx.moveTo(-62, 0); tCtx.lineTo(62, 0); tCtx.moveTo(0, -62); tCtx.lineTo(0, 62); tCtx.stroke();
            tCtx.fillStyle = '#fde047'; tCtx.font = 'bold 11px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(`☢️ ${lbl}`, 0, 114);
            tCtx.restore();
        });

        // 📡 EAST-CENTER: 3 WHITE GEODESIC VORONEZH RADOME SPHERES + WHITE FUEL SILOS!
        [[6260, 2320, 64], [6620, 2080, 74], [6960, 2340, 58]].forEach(([rx, ry, rr]) => {
            tCtx.save(); tCtx.translate(rx, ry);
            tCtx.fillStyle = 'rgba(0,0,0,0.35)'; tCtx.beginPath(); tCtx.arc(8, 10, rr, 0, Math.PI * 2); tCtx.fill();
            const rg = tCtx.createRadialGradient(-rr*0.28, -rr*0.28, 6, 0, 0, rr);
            rg.addColorStop(0, '#ffffff'); rg.addColorStop(0.65, '#cbd5e1'); rg.addColorStop(1, '#64748b');
            tCtx.fillStyle = rg; tCtx.beginPath(); tCtx.arc(0, 0, rr, 0, Math.PI * 2); tCtx.fill();
            tCtx.strokeStyle = 'rgba(51,65,85,0.35)'; tCtx.lineWidth = 1.5;
            tCtx.beginPath(); tCtx.arc(0, 0, rr * 0.65, 0, Math.PI * 2); tCtx.moveTo(-rr, 0); tCtx.lineTo(rr, 0); tCtx.moveTo(0, -rr); tCtx.lineTo(0, rr); tCtx.stroke();
            tCtx.restore();
        });
        // White Cylindrical Fuel Storage Tanks with red hazard stripes (South-East Depot)
        [[5780, 4120], [5920, 4120], [6060, 4120]].forEach(([fx, fy]) => {
            tCtx.fillStyle = '#e2e8f0'; tCtx.strokeStyle = '#ef4444'; tCtx.lineWidth = 3;
            tCtx.beginPath(); tCtx.arc(fx, fy, 42, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
            tCtx.fillStyle = '#475569'; tCtx.beginPath(); tCtx.arc(fx, fy, 12, 0, Math.PI * 2); tCtx.fill();
        });

        // 🏛️ CENTER-NORTH: STAR-SHAPED REINFORCED CONCRETE COMMAND CITADEL ("BOONG-KE NGÔI SAO ĐỎ") + DRAGON'S TEETH!
        tCtx.save(); tCtx.translate(4600, 1650);
        // Concrete outer bastion apron (Octagonal fortress deck)
        tCtx.fillStyle = '#334155'; tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 4;
        tCtx.beginPath();
        tCtx.moveTo(-660, -440); tCtx.lineTo(660, -440); tCtx.lineTo(760, -280); tCtx.lineTo(760, 280);
        tCtx.lineTo(660, 440); tCtx.lineTo(-660, 440); tCtx.lineTo(-760, 280); tCtx.lineTo(-760, -280);
        tCtx.closePath(); tCtx.fill(); tCtx.stroke();
        // Dragon's Teeth Anti-Tank Concrete Pyramids (Răng rồng chống tăng) lining North & South Citadel approaches
        tCtx.fillStyle = '#cbd5e1'; tCtx.strokeStyle = '#475569'; tCtx.lineWidth = 1.5;
        for (let dx = -640; dx <= 640; dx += 48) {
            if (Math.abs(dx) < 130) continue; // leave central armored vehicle lane
            [410, -410].forEach(dy => {
                tCtx.beginPath(); tCtx.moveTo(dx, dy - 10); tCtx.lineTo(dx + 11, dy + 9); tCtx.lineTo(dx - 11, dy + 9); tCtx.closePath(); tCtx.fill(); tCtx.stroke();
            });
        }
        // Iconic Soviet/Russian Red Star Emblem painted on Citadel concrete roof
        tCtx.fillStyle = 'rgba(220, 38, 38, 0.42)'; tCtx.strokeStyle = 'rgba(250, 204, 21, 0.55)'; tCtx.lineWidth = 3;
        tCtx.beginPath();
        for (let s = 0; s < 10; s++) {
            const r = s % 2 === 0 ? 115 : 46;
            const a = -Math.PI / 2 + s * (Math.PI / 5);
            if (s === 0) tCtx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            else tCtx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        tCtx.closePath(); tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = '#fde68a'; tCtx.font = '900 18px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('★ PHÁO ĐÀI BOONG-KE NGÔI SAO ĐỎ — GIAM GIỮ TỔNG THỐNG PUTIN ★', 0, -456);
        tCtx.restore();

        // ✈️ CLEAN NE SNOW-CLEARED MILITARY AIRBASE RUNWAY + 4 HARDENED ARCHED AIRCRAFT SHELTERS (HAS)
        tCtx.fillStyle = '#1e293b'; tCtx.fillRect(5940, 400, 2680, 380);
        tCtx.strokeStyle = '#e2e8f0'; tCtx.lineWidth = 4; tCtx.strokeRect(5940, 400, 2680, 380);
        tCtx.strokeStyle = '#f8fafc'; tCtx.lineWidth = 4; tCtx.setLineDash([36, 26]);
        tCtx.beginPath(); tCtx.moveTo(6000, 590); tCtx.lineTo(8560, 590); tCtx.stroke();
        tCtx.setLineDash([]);
        // 4 Hardened Arched Concrete Hangars (HAS) just south of runway
        [6180, 6780, 7380, 7980].forEach((hx, hi) => {
            tCtx.fillStyle = '#475569'; tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 2.5;
            tCtx.beginPath(); tCtx.roundRect(hx, 845, 220, 125, 28); tCtx.fill(); tCtx.stroke();
            tCtx.fillStyle = 'rgba(241,245,249,0.28)'; tCtx.fillRect(hx + 16, 860, 188, 32); // snow on arched roof
            tCtx.fillStyle = '#94a3b8'; tCtx.font = 'bold 10px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(`HANGAR BÊ TÔNG #${hi + 1}`, hx + 110, 916);
        });
        tCtx.fillStyle = '#e2e8f0'; tCtx.font = '900 18px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('✈️ ĐƯỜNG BĂNG KHÔNG QUÂN CHIẾN LƯỢC NGA (07 / 25)', 7280, 455);

        // 🚧 DRAW 6 AUTHENTIC RUSSIAN MILITARY ROAD CHECKPOINTS (BỐT KIỂM SOÁT КПП — BARIE ĐỎ-TRẮNG, BỐT GÁC & CHƯỚNG NGẠI VẬT CHỮ X)
        [
            [1560, 4480, -0.45, 'КПП #1 • CỔNG TÂY NAM'],
            [4590, 4120,  0.0,  'КПП #2 • TRẠM CẦU TRUNG TÂM'],
            [7320, 4080,  0.12, 'КПП #3 • TRẠM ĐƯỜNG SẮT ĐÔNG'],
            [2820, 2680, -0.22, 'КПП #4 • KHU TÊN LỬA ICBM'],
            [6280, 2580,  0.24, 'КПП #5 • KHU RADOME ĐÔNG'],
            [4600, 2240,  0.0,  'КПП #6 • CỔNG CHÍNH NGÔI SAO ĐỎ']
        ].forEach(([cx, cy, ang, lbl]) => {
            tCtx.save(); tCtx.translate(cx, cy); tCtx.rotate(ang);
            // Concrete checkpoint apron pad
            tCtx.fillStyle = '#475569'; tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 2;
            tCtx.fillRect(-58, -22, 116, 44); tCtx.strokeRect(-58, -22, 116, 44);
            // Guard Booth (Bốt gác КПП) on left side of road with warm interior glow
            const bg = tCtx.createRadialGradient(-44, 0, 4, -44, 0, 46);
            bg.addColorStop(0, 'rgba(251, 191, 36, 0.36)'); bg.addColorStop(1, 'rgba(251, 191, 36, 0)');
            tCtx.fillStyle = bg; tCtx.beginPath(); tCtx.arc(-44, 0, 46, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = '#1e293b'; tCtx.strokeStyle = '#e2e8f0'; tCtx.lineWidth = 2;
            tCtx.fillRect(-58, -16, 26, 32); tCtx.strokeRect(-58, -16, 26, 32);
            tCtx.fillStyle = '#fde047'; tCtx.fillRect(-35, -8, 4, 16); // warm booth window
            // Red & White Striped Boom Barrier Gate (Thanh chắn barie đỏ-trắng) across road!
            for (let bx = -28; bx < 34; bx += 12) {
                tCtx.fillStyle = ((bx + 28) / 12) % 2 === 0 ? '#ef4444' : '#f8fafc';
                tCtx.fillRect(bx, -3, 12, 6);
            }
            tCtx.strokeStyle = '#0f172a'; tCtx.lineWidth = 1; tCtx.strokeRect(-28, -3, 62, 6);
            // Counterweight post & Czech Hedgehog anti-tank X-barriers on right shoulder
            tCtx.fillStyle = '#facc15'; tCtx.beginPath(); tCtx.arc(-28, 0, 5, 0, Math.PI * 2); tCtx.fill();
            tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 2.6;
            [[42, -10], [42, 10]].forEach(([hx, hy]) => {
                tCtx.beginPath(); tCtx.moveTo(hx - 7, hy - 7); tCtx.lineTo(hx + 7, hy + 7);
                tCtx.moveTo(hx + 7, hy - 7); tCtx.lineTo(hx - 7, hy + 7); tCtx.stroke();
            });
            tCtx.rotate(-ang);
            tCtx.fillStyle = '#fde68a'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(`🚧 ${lbl}`, 0, -28);
            tCtx.restore();
        });

        // 🗼 DRAW 8 ELEVATED RUSSIAN GUARD WATCHTOWERS (CHÒI GÁC GỖ/THÉP + QUẦNG ĐÈN PHA VÀNG)
        (m.vantagePoints || []).forEach(vp => {
            if (!(vp.label || '').includes('CHÒI GÁC')) return;
            tCtx.save(); tCtx.translate(vp.x, vp.y);
            // Warm spotlight cone on snow
            const lg = tCtx.createRadialGradient(0, 0, 12, 0, 0, 135);
            lg.addColorStop(0, 'rgba(253, 224, 71, 0.28)'); lg.addColorStop(1, 'rgba(253, 224, 71, 0)');
            tCtx.fillStyle = lg; tCtx.beginPath(); tCtx.arc(0, 0, 135, 0, Math.PI * 2); tCtx.fill();
            // Wooden/Steel watchtower stilts & peaked roof
            tCtx.fillStyle = 'rgba(0,0,0,0.45)'; tCtx.fillRect(-16, -12, 42, 42);
            tCtx.fillStyle = '#78350f'; tCtx.strokeStyle = '#fde68a'; tCtx.lineWidth = 2.2;
            tCtx.fillRect(-20, -20, 40, 40); tCtx.strokeRect(-20, -20, 40, 40);
            tCtx.strokeStyle = '#fef08a'; tCtx.lineWidth = 1.6;
            tCtx.beginPath(); tCtx.moveTo(-20, -20); tCtx.lineTo(20, 20); tCtx.moveTo(20, -20); tCtx.lineTo(-20, 20); tCtx.stroke();
            tCtx.restore();
        });

        // 🚁 NW PINE CLEARING EXTRACTION HELIPAD LZ
        tCtx.fillStyle = '#1e293b'; tCtx.beginPath(); tCtx.arc(1420, 520, 118, 0, Math.PI * 2); tCtx.fill();
        tCtx.strokeStyle = '#38bdf8'; tCtx.lineWidth = 5; tCtx.stroke();
        tCtx.strokeStyle = 'rgba(52, 211, 153, 0.65)'; tCtx.lineWidth = 3; tCtx.setLineDash([12, 10]);
        tCtx.beginPath(); tCtx.arc(1420, 520, 148, 0, Math.PI * 2); tCtx.stroke(); tCtx.setLineDash([]);
        tCtx.fillStyle = '#38bdf8'; tCtx.font = '900 54px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('H', 1420, 540);

        // Authentic Crenellated Zigzag Snow Defense Trenches
        drawCrenellatedTrenches(tCtx, m.trenches);
    } else if (m.terrain === 'kabul_devi_shakti') {
        // OP-42: OPERATION DEVI SHAKTI — KABUL VALLEY, AFGHANISTAN (9600x5800)!
        const bgG = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        bgG.addColorStop(0, '#a88961'); bgG.addColorStop(0.35, '#96764f');
        bgG.addColorStop(0.75, '#7f6240'); bgG.addColorStop(1, '#6b5134');
        tCtx.fillStyle = bgG; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Dusty Ochre Hindu Kush Foothill Ridges & Dry Wadi Gullies
        for (let i = 0; i < 46; i++) {
            const rx = (i * 757) % WORLD_W, ry = (i * 541) % WORLD_H;
            tCtx.fillStyle = i % 2 === 0 ? 'rgba(180, 148, 106, 0.28)' : 'rgba(92, 68, 42, 0.24)';
            tCtx.beginPath(); tCtx.ellipse(rx, ry, 240 + (i % 4) * 80, 90 + (i % 3) * 45, (i % 5) * 0.32 - 0.5, 0, Math.PI * 2); tCtx.fill();
        }

        // Dense Afghan Mud-Brick Qala Houses & Colorful Kabul Old Bazaar Stalls
        const qalaCols = ['#8c6d46', '#785a38', '#9a7b54', '#6b4f32'];
        const awningCols = ['#ea580c', '#0284c7', '#ca8a04', '#dc2626', '#059669'];
        for (let qi = 0; qi < 62; qi++) {
            const qx = 840 + ((qi * 643) % 8100);
            const qy = 1080 + ((qi * 449) % 4040);
            if (qy > 3460 && qy < 4060) continue; // river
            if (qx > 3620 && qx < 5380 && qy > 1180 && qy < 2180) continue; // Indian Embassy
            if (qx > 6020 && qy < 1080) continue; // HKIA runway
            const qw = 105 + (qi % 4) * 38, qh = 85 + (qi % 3) * 32;
            tCtx.fillStyle = 'rgba(0,0,0,0.3)'; tCtx.fillRect(qx + 6, qy + 7, qw, qh);
            tCtx.fillStyle = qalaCols[qi % qalaCols.length];
            tCtx.fillRect(qx, qy, qw, qh);
            tCtx.strokeStyle = '#4a3722'; tCtx.lineWidth = 2; tCtx.strokeRect(qx, qy, qw, qh);
            // Colorful market awning strips in Bazaar zones
            if (qi % 3 === 0) {
                tCtx.fillStyle = awningCols[qi % awningCols.length];
                tCtx.fillRect(qx + 8, qy + qh - 14, qw - 16, 10);
            }
        }

        // Curving Dusty Kabul Highways & Airport Causeway
        tCtx.save(); tCtx.lineCap = 'round'; tCtx.lineJoin = 'round';
        const drawKabulRoad = (pts, w) => {
            tCtx.strokeStyle = '#57534e'; tCtx.lineWidth = w + 18;
            tCtx.beginPath(); tCtx.moveTo(pts[0][0], pts[0][1]);
            for (let i = 1; i < pts.length - 1; i++) tCtx.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i+1][0]) / 2, (pts[i][1] + pts[i+1][1]) / 2);
            tCtx.lineTo(pts[pts.length-1][0], pts[pts.length-1][1]); tCtx.stroke();
            tCtx.strokeStyle = '#3f3f46'; tCtx.lineWidth = w; tCtx.stroke();
            tCtx.strokeStyle = 'rgba(253, 224, 71, 0.45)'; tCtx.lineWidth = 2.5; tCtx.setLineDash([20, 16]); tCtx.stroke(); tCtx.setLineDash([]);
        };
        drawKabulRoad([[420, 5120], [1420, 4820], [2040, 4340], [2040, 3540], [2420, 2940], [3460, 2620], [4480, 2320]], 64);
        drawKabulRoad([[4820, 5180], [4820, 4240], [4820, 3480], [4480, 2320], [4480, 1660], [5880, 1480], [7620, 960]], 68);
        drawKabulRoad([[8960, 4780], [7760, 4560], [7580, 3520], [7240, 2860], [6120, 2520], [4480, 2320]], 62);
        tCtx.restore();

        // 🇮🇳 INDIAN EMBASSY DIPLOMATIC COMPOUND (Blast T-Walls, Courtyard & Tricolor Flag Banner!)
        tCtx.save();
        tCtx.fillStyle = '#44403c'; tCtx.fillRect(3740, 1200, 1480, 900);
        tCtx.fillStyle = '#92400e'; tCtx.strokeStyle = '#fb923c'; tCtx.lineWidth = 4;
        tCtx.fillRect(3940, 1340, 1080, 640); tCtx.strokeRect(3940, 1340, 1080, 640);
        // Indian Tricolor Courtyard Emblem (Saffron / White / Green + Ashoka Chakra)
        tCtx.fillStyle = '#f97316'; tCtx.fillRect(4360, 1450, 240, 24);
        tCtx.fillStyle = '#f8fafc'; tCtx.fillRect(4360, 1474, 240, 24);
        tCtx.fillStyle = '#16a34a'; tCtx.fillRect(4360, 1498, 240, 24);
        tCtx.strokeStyle = '#1d4ed8'; tCtx.lineWidth = 2; tCtx.beginPath(); tCtx.arc(4480, 1486, 9, 0, Math.PI * 2); tCtx.stroke();
        tCtx.fillStyle = '#fed7aa'; tCtx.font = '900 18px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🇮🇳 ĐẠI SỨ QUÁN ẤN ĐỘ TẠI KABUL — CHIẾN DỊCH DEVI SHAKTI', 4480, 1305);
        tCtx.restore();

        // ✈️ CLEAN NE HAMID KARZAI INTERNATIONAL AIRPORT (HKIA) RUNWAY + PARKED IAF C-17 GLOBEMASTER III & MI-17V5!
        tCtx.fillStyle = '#1e293b'; tCtx.fillRect(6200, 420, 2860, 400);
        tCtx.strokeStyle = '#e2e8f0'; tCtx.lineWidth = 4; tCtx.strokeRect(6200, 420, 2860, 400);
        tCtx.strokeStyle = '#f8fafc'; tCtx.lineWidth = 4; tCtx.setLineDash([36, 26]);
        tCtx.beginPath(); tCtx.moveTo(6260, 620); tCtx.lineTo(9000, 620); tCtx.stroke(); tCtx.setLineDash([]);
        // Parked IAF C-17 Globemaster III Transport Aircraft at Extraction Zone (7620, 620)
        tCtx.save(); tCtx.translate(7620, 620);
        tCtx.fillStyle = 'rgba(0,0,0,0.42)'; tCtx.fillRect(-110, -14, 230, 38);
        tCtx.fillStyle = '#64748b'; tCtx.strokeStyle = '#e2e8f0'; tCtx.lineWidth = 2.5;
        // Fuselage + Swept high wings + T-tail
        tCtx.beginPath(); tCtx.ellipse(0, 0, 118, 19, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        tCtx.beginPath(); tCtx.moveTo(24, -14); tCtx.lineTo(-34, -124); tCtx.lineTo(-56, -118); tCtx.lineTo(-22, -14); tCtx.closePath(); tCtx.fill(); tCtx.stroke();
        tCtx.beginPath(); tCtx.moveTo(24, 14); tCtx.lineTo(-34, 124); tCtx.lineTo(-56, 118); tCtx.lineTo(-22, 14); tCtx.closePath(); tCtx.fill(); tCtx.stroke();
        tCtx.fillRect(-118, -36, 18, 72); tCtx.strokeRect(-118, -36, 18, 72);
        tCtx.fillStyle = '#34d399'; tCtx.font = 'bold 12px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('✈️ IAF C-17 GLOBEMASTER III (SẴN SÀNG CẤT CÁNH)', 0, -138);
        tCtx.restore();
        tCtx.fillStyle = '#e2e8f0'; tCtx.font = '900 18px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('✈️ SÂN BAY QUỐC TẾ KABUL (HKIA — 11 / 29)', 7620, 400);

        // 🚧 5 KABUL ROADBLOCK CHECKPOINTS (BARIE ĐỎ-TRẮNG & BỐT GÁC)
        [
            [1640, 4640, -0.42, 'CHỐT KABUL #1 • TÂY NAM'],
            [4820, 4240,  0.0,  'CHỐT KABUL #2 • CẦU BAILEY'],
            [7580, 4220,  0.1,  'CHỐT KABUL #3 • ĐẠI LỘ SÂN BAY'],
            [3120, 2740, -0.22, 'CHỐT KABUL #4 • KHU QALA'],
            [4480, 2240,  0.0,  'CHỐT KABUL #5 • CỔNG ĐẠI SỨ QUÁN']
        ].forEach(([cx, cy, ang, lbl]) => {
            tCtx.save(); tCtx.translate(cx, cy); tCtx.rotate(ang);
            tCtx.fillStyle = '#44403c'; tCtx.strokeStyle = '#a8a29e'; tCtx.lineWidth = 2;
            tCtx.fillRect(-56, -18, 112, 36); tCtx.strokeRect(-56, -18, 112, 36);
            tCtx.fillStyle = '#1e293b'; tCtx.fillRect(-54, -14, 24, 28);
            for (let bx = -26; bx < 34; bx += 12) { tCtx.fillStyle = ((bx + 26) / 12) % 2 === 0 ? '#ef4444' : '#f8fafc'; tCtx.fillRect(bx, -3, 12, 6); }
            tCtx.rotate(-ang);
            tCtx.fillStyle = '#fde68a'; tCtx.font = 'bold 9.5px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(`🚧 ${lbl}`, 0, -26);
            tCtx.restore();
        });

        // 🗼 8 MUD-BRICK & STEEL GUARD WATCHTOWERS
        (m.vantagePoints || []).forEach(vp => {
            if (!(vp.label || '').includes('CHÒI GÁC') && !(vp.label || '').includes('THÁP CANH')) return;
            tCtx.save(); tCtx.translate(vp.x, vp.y);
            tCtx.fillStyle = 'rgba(0,0,0,0.4)'; tCtx.fillRect(-16, -12, 42, 42);
            tCtx.fillStyle = '#78350f'; tCtx.strokeStyle = '#fed7aa'; tCtx.lineWidth = 2;
            tCtx.fillRect(-20, -20, 40, 40); tCtx.strokeRect(-20, -20, 40, 40);
            tCtx.restore();
        });

        // Authentic Crenellated Zigzag Trenches
        drawCrenellatedTrenches(tCtx, m.trenches);
    } else if (m.terrain === 'atoll_a5') {
        // MEGA DEFENSE MAP OP-31 CHIẾN DỊCH A5 (4600x3000): Satellite-matched coral reef island with SE-NE diagonal runway, West harbors & Red-Track Stadium!
        const seaG = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        seaG.addColorStop(0, '#041f36'); seaG.addColorStop(0.5, '#073452'); seaG.addColorStop(1, '#052740');
        tCtx.fillStyle = seaG; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Massive Shallow Turquoise Coral Reef Shelf & White Breaking Surf Arc
        tCtx.save();
        const reefG = tCtx.createRadialGradient(2280, 1480, 720, 2280, 1480, 1820);
        reefG.addColorStop(0, 'rgba(45, 212, 191, 0.36)');
        reefG.addColorStop(0.68, 'rgba(20, 184, 166, 0.24)');
        reefG.addColorStop(1, 'rgba(6, 78, 107, 0)');
        tCtx.fillStyle = reefG;
        tCtx.beginPath(); tCtx.ellipse(2280, 1460, 1780, 1280, -0.18, 0, Math.PI * 2); tCtx.fill();
        // Breaking white reef surf waves along outer NW & SE arcs
        tCtx.strokeStyle = 'rgba(224, 242, 254, 0.34)'; tCtx.lineWidth = 8; tCtx.setLineDash([36, 24]);
        tCtx.beginPath(); tCtx.ellipse(2280, 1460, 1620, 1140, -0.18, 0, Math.PI * 2); tCtx.stroke();
        tCtx.setLineDash([]);
        // NW Assault Approach Direction Arrows on the ocean!
        tCtx.fillStyle = 'rgba(248, 113, 113, 0.72)'; tCtx.font = '900 18px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('⚠️ HƯỚNG ĐỊCH ĐỔ BỘ TÂY BẮC ↘↘↘', 560, 130);
        tCtx.strokeStyle = 'rgba(239, 68, 68, 0.35)'; tCtx.lineWidth = 4; tCtx.setLineDash([18, 14]);
        [[300, 260, 1480, 960], [640, 180, 1860, 920], [220, 620, 1240, 1120]].forEach(([x1, y1, x2, y2]) => {
            tCtx.beginPath(); tCtx.moveTo(x1, y1); tCtx.lineTo(x2, y2); tCtx.stroke();
        });
        tCtx.setLineDash([]);
        tCtx.restore();

        // Main Island Land Body (clipped)
        tCtx.save();
        tCtx.beginPath();
        m.islandPoly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y));
        tCtx.closePath();
        tCtx.clip();
        const landG = tCtx.createLinearGradient(1100, 600, 3600, 2600);
        landG.addColorStop(0, '#3a522e'); landG.addColorStop(0.5, '#2f4826'); landG.addColorStop(1, '#435235');
        tCtx.fillStyle = landG; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Sandy white NW beachhead strip
        tCtx.fillStyle = '#c8be9d';
        tCtx.fillRect(1180, 880, 1520, 180);
        tCtx.fillStyle = 'rgba(48, 64, 38, 0.25)';
        tCtx.fillRect(1180, 960, 1520, 100);

        // Distinctive Red Running-Track Island Stadium (SÂN VẬN ĐỘNG ĐẢO A5)
        tCtx.fillStyle = '#9a3412';
        drawRoundRect(tCtx, 1555, 1395, 290, 160, 65); tCtx.fill();
        tCtx.strokeStyle = 'rgba(255,255,255,0.6)'; tCtx.lineWidth = 2; tCtx.stroke();
        tCtx.fillStyle = '#15803d';
        drawRoundRect(tCtx, 1585, 1420, 230, 110, 40); tCtx.fill();
        tCtx.strokeStyle = 'rgba(255,255,255,0.5)'; tCtx.lineWidth = 1.6;
        tCtx.strokeRect(1605, 1432, 190, 86);
        tCtx.beginPath(); tCtx.moveTo(1700, 1432); tCtx.lineTo(1700, 1518); tCtx.stroke();
        tCtx.fillStyle = 'rgba(254, 243, 199, 0.72)'; tCtx.font = '800 11px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🏟️ SÂN VẬN ĐỘNG ĐẢO', 1700, 1479);

        // Island Internal Concrete Roads
        tCtx.strokeStyle = '#575c5e'; tCtx.lineWidth = 36; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        tCtx.moveTo(1360, 1260); tCtx.lineTo(2240, 1220); tCtx.lineTo(2780, 1120);
        tCtx.lineTo(2240, 1620); tCtx.lineTo(1640, 1780); tCtx.lineTo(1360, 1260);
        tCtx.stroke();

        // Giant Diagonal SE-NE Military Runway (3000M: from (1560, 2660) to (3660, 640))
        tCtx.save();
        const rx1 = 1560, ry1 = 2660, rx2 = 3660, ry2 = 640;
        const rAng = Math.atan2(ry2 - ry1, rx2 - rx1);
        const rLen = Math.hypot(rx2 - rx1, ry2 - ry1);
        tCtx.translate((rx1 + rx2) / 2, (ry1 + ry2) / 2);
        tCtx.rotate(rAng);
        tCtx.fillStyle = '#252a2f';
        tCtx.fillRect(-rLen / 2, -92, rLen, 184);
        tCtx.strokeStyle = 'rgba(255,255,255,0.52)'; tCtx.lineWidth = 4;
        tCtx.strokeRect(-rLen / 2 + 8, -84, rLen - 16, 168);
        tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 5; tCtx.setLineDash([44, 34]);
        tCtx.beginPath(); tCtx.moveTo(-rLen / 2 + 90, 0); tCtx.lineTo(rLen / 2 - 90, 0); tCtx.stroke();
        tCtx.setLineDash([]);
        tCtx.fillStyle = 'rgba(248,250,252,0.42)'; tCtx.font = '800 16px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('ĐƯỜNG BĂNG PHÒNG THỦ ĐẢO A5 // 3000M', 0, 64);
        tCtx.restore();
        tCtx.restore();

        // Carve NW Harbor Basin Water
        tCtx.save();
        tCtx.beginPath();
        m.lagoonPoly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y));
        tCtx.closePath();
        tCtx.fillStyle = '#0d5e7a'; tCtx.fill();
        tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 5; tCtx.stroke();
        tCtx.fillStyle = 'rgba(186, 230, 253, 0.7)'; tCtx.font = '800 13px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('⚓ ÂU TÀU TÂY', 1130, 1445);
        tCtx.restore();

        // Breakwater Piers
        (m.pierPolys || []).forEach(poly => {
            tCtx.fillStyle = '#646c72'; tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 2.5;
            tCtx.beginPath(); poly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y)); tCtx.closePath();
            tCtx.fill(); tCtx.stroke();
        });

        drawCrenellatedTrenches(tCtx, m.trenches);

        // Sandy beach / concrete seawall outline
        tCtx.strokeStyle = '#e5d5a7'; tCtx.lineWidth = 9; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        m.islandPoly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y));
        tCtx.closePath(); tCtx.stroke();
    } else if (m.terrain === 'slatina') {
        // PRISTINA 1999: SLATINA INTERNATIONAL AIRPORT & MOUNT GOLEŠ UNDERGROUND AIRCRAFT SHELTERS (5000x3200)!
        const bg = tCtx.createLinearGradient(0, 0, 0, WORLD_H);
        bg.addColorStop(0, '#2a332d'); bg.addColorStop(0.26, '#364135'); bg.addColorStop(0.65, '#3b4333'); bg.addColorStop(1, '#2b3326');
        tCtx.fillStyle = bg; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Mount Goleš Limestone Ridge along the entire North flank (hosting the 2 underground aircraft vaults!)
        tCtx.save();
        const mtG = tCtx.createLinearGradient(0, 0, 0, 760);
        mtG.addColorStop(0, '#3f4542'); mtG.addColorStop(0.65, '#525750'); mtG.addColorStop(1, '#394336');
        tCtx.fillStyle = mtG;
        tCtx.beginPath();
        tCtx.moveTo(0, 0); tCtx.lineTo(WORLD_W, 0); tCtx.lineTo(WORLD_W, 690);
        tCtx.lineTo(4420, 740); tCtx.lineTo(3860, 710); tCtx.lineTo(3020, 730);
        tCtx.lineTo(2460, 680); tCtx.lineTo(1940, 730); tCtx.lineTo(1180, 710);
        tCtx.lineTo(540, 760); tCtx.lineTo(0, 680); tCtx.closePath();
        tCtx.fill();
        // Limestone rock strata contour lines on Mount Goleš
        tCtx.strokeStyle = 'rgba(214, 211, 209, 0.16)'; tCtx.lineWidth = 4;
        for (let ly = 120; ly <= 620; ly += 110) {
            tCtx.beginPath(); tCtx.moveTo(0, ly);
            for (let lx = 0; lx <= WORLD_W; lx += 220) tCtx.lineTo(lx, ly + Math.sin(lx * 0.004 + ly) * 24);
            tCtx.stroke();
        }
        // Reinforced concrete mountain portal blast arches above Hangar #1 & #2
        [[1220, 320, 720, 400, '⛰️ NÚI GOLEŠ — HẦM NGẦM #1'], [3040, 320, 760, 400, '⛰️ NÚI GOLEŠ — HẦM NGẦM #2']].forEach(([hx, hy, hw, hh, lbl]) => {
            tCtx.fillStyle = '#474c4f'; tCtx.fillRect(hx, hy - 22, hw, 34);
            tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 3; tCtx.strokeRect(hx, hy - 22, hw, 34);
            tCtx.fillStyle = 'rgba(226, 232, 240, 0.55)'; tCtx.font = '900 13px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(lbl, hx + hw / 2, hy - 2);
        });
        tCtx.restore();

        // Concrete Airport Aprons & 3 Wide Taxiways connecting Mountain Shelters -> ATC -> Main Runway
        tCtx.fillStyle = '#43494e';
        tCtx.fillRect(1180, 720, 2720, 660); // Main North Apron
        tCtx.fillRect(1480, 1380, 200, 220); // West Taxiway
        tCtx.fillRect(2460, 1380, 200, 220); // Center Taxiway
        tCtx.fillRect(3320, 1380, 200, 220); // East Taxiway
        // Taxiway yellow centerlines
        tCtx.strokeStyle = '#eab308'; tCtx.lineWidth = 3.5; tCtx.setLineDash([16, 12]);
        [1580, 2560, 3420].forEach(tx => { tCtx.beginPath(); tCtx.moveTo(tx, 720); tCtx.lineTo(tx, 1600); tCtx.stroke(); });
        tCtx.setLineDash([]);

        // Approach Highway from Southwest "Last Bend" (Khúc Cua Cuối) to Slatina Main Gate
        tCtx.strokeStyle = '#3f4448'; tCtx.lineWidth = 64; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        tCtx.moveTo(220, 2940); tCtx.lineTo(480, 2660); tCtx.lineTo(960, 2340);
        tCtx.lineTo(1360, 2020); tCtx.lineTo(3960, 2020);
        tCtx.stroke();
        tCtx.strokeStyle = 'rgba(250, 204, 21, 0.45)'; tCtx.lineWidth = 3; tCtx.setLineDash([20, 16]); tCtx.stroke(); tCtx.setLineDash([]);

        // Giant Slatina International Runway 17/35 (560..4480, 1580..1820)
        const ry = 1580, rh = 240;
        tCtx.fillStyle = '#24292e';
        tCtx.fillRect(560, ry, 3920, rh);
        tCtx.strokeStyle = 'rgba(255,255,255,0.5)'; tCtx.lineWidth = 4;
        tCtx.strokeRect(568, ry + 8, 3904, rh - 16);
        tCtx.fillStyle = 'rgba(241,245,249,0.65)';
        for (let k = 0; k < 7; k++) {
            tCtx.fillRect(598, ry + 20 + k * 30, 62, 14);
            tCtx.fillRect(4380, ry + 20 + k * 30, 62, 14);
        }
        tCtx.strokeStyle = 'rgba(248,250,252,0.72)'; tCtx.lineWidth = 5; tCtx.setLineDash([46, 36]);
        tCtx.beginPath(); tCtx.moveTo(720, ry + rh / 2); tCtx.lineTo(4320, ry + rh / 2); tCtx.stroke();
        tCtx.setLineDash([]);
        tCtx.fillStyle = 'rgba(248,250,252,0.34)'; tCtx.font = '900 38px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('17', 780, ry + rh / 2 + 12); tCtx.fillText('35', 4260, ry + rh / 2 + 12);
        tCtx.font = '800 16px "JetBrains Mono", monospace';
        tCtx.fillText('SLATINA INTERNATIONAL AIRPORT — PRISTINA (12/06/1999) // ĐƯỜNG BĂNG 17/35', 2520, ry + rh - 24);

        // Post-airstrike scorched bomb craters on outer grass (3 months of 1999 air campaign)
        [[680, 2060, 42], [1880, 2560, 52], [3160, 2540, 48], [4380, 1980, 45], [880, 1420, 38], [4340, 1380, 44]].forEach(([cx, cy, cr]) => {
            tCtx.fillStyle = 'rgba(20, 18, 16, 0.72)'; tCtx.beginPath(); tCtx.arc(cx, cy, cr, 0, Math.PI * 2); tCtx.fill();
            tCtx.fillStyle = 'rgba(48, 42, 34, 0.7)'; tCtx.beginPath(); tCtx.arc(cx, cy, cr * 0.55, 0, Math.PI * 2); tCtx.fill();
        });

        // Early-morning Kosovo mist wisps across the valley!
        tCtx.save();
        for (let i = 0; i < 14; i++) {
            const mx = (i * 390 + 180) % WORLD_W;
            const my = 860 + ((i * 211) % 1950);
            const mg = tCtx.createRadialGradient(mx, my, 40, mx, my, 320);
            mg.addColorStop(0, 'rgba(226, 232, 240, 0.11)');
            mg.addColorStop(1, 'rgba(226, 232, 240, 0)');
            tCtx.fillStyle = mg;
            tCtx.beginPath(); tCtx.ellipse(mx, my, 340, 140, 0.1, 0, Math.PI * 2); tCtx.fill();
        }
        tCtx.restore();
    } else if (m.terrain === 'atoll_a6') {
        // MEGA MAP OP-33 CHIẾN DỊCH A6 (5400x3600): Giant crescent coral atoll with massive central lagoon, submerged SE reef rim + shipping channel, giant West diagonal runway & North Fortress City!
        const seaG = tCtx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
        seaG.addColorStop(0, '#072238'); seaG.addColorStop(0.5, '#0b3352'); seaG.addColorStop(1, '#061f33');
        tCtx.fillStyle = seaG; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // Bright turquoise outer coral reef ring (including the iconic submerged East/SE reef arc!)
        tCtx.save();
        tCtx.strokeStyle = 'rgba(45, 212, 191, 0.28)'; tCtx.lineWidth = 135; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        tCtx.ellipse(2980, 1980, 2060, 1420, -0.22, 0, Math.PI * 2);
        tCtx.stroke();
        // Carve deep dark SE shipping channel right through the submerged reef into the central lagoon!
        tCtx.strokeStyle = '#092c46'; tCtx.lineWidth = 210;
        tCtx.beginPath(); tCtx.moveTo(4120, 2720); tCtx.lineTo(4480, 3440); tCtx.stroke();
        // Central deep-blue lagoon water glow
        const lagG = tCtx.createRadialGradient(3050, 2050, 260, 3050, 2050, 1520);
        lagG.addColorStop(0, 'rgba(37, 99, 168, 0.42)'); lagG.addColorStop(0.75, 'rgba(20, 148, 165, 0.28)'); lagG.addColorStop(1, 'rgba(45, 212, 191, 0.22)');
        tCtx.fillStyle = lagG;
        tCtx.beginPath(); tCtx.ellipse(3050, 2050, 1480, 1080, -0.2, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = 'rgba(186, 230, 253, 0.36)'; tCtx.font = '900 20px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('🌊 ĐẦM PHÁ TRUNG TÂM VÒNG CUNG A6 (CANO TUẦN TRA)', 3080, 2040);
        tCtx.restore();

        // Reclaimed Crescent Island Land Body (clipped)
        tCtx.save();
        tCtx.beginPath();
        m.islandPoly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y));
        tCtx.closePath();
        tCtx.clip();
        const landG = tCtx.createLinearGradient(600, 3200, 4800, 500);
        landG.addColorStop(0, '#3b4e30'); landG.addColorStop(0.5, '#33482b'); landG.addColorStop(1, '#415035');
        tCtx.fillStyle = landG; tCtx.fillRect(0, 0, WORLD_W, WORLD_H);

        // North Fortress City Concrete Plaza + Decorative Barracks & Red-Track Stadium (matching satellite photo!)
        tCtx.fillStyle = '#474c48';
        tCtx.fillRect(3220, 430, 1120, 560);
        // Red-Track Stadium at NE corner of North Fortress City
        tCtx.save(); tCtx.translate(4140, 620); tCtx.rotate(0.52);
        tCtx.fillStyle = '#9a3412'; drawRoundRect(tCtx, -70, -36, 140, 72, 26); tCtx.fill();
        tCtx.fillStyle = '#15803d'; drawRoundRect(tCtx, -54, -22, 108, 44, 14); tCtx.fill();
        tCtx.restore();

        // Perimeter Island Highway connecting SW Bulge -> West Arm -> North City -> East Spit & South Arm
        tCtx.strokeStyle = '#575c5e'; tCtx.lineWidth = 42; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        tCtx.moveTo(3420, 3220); tCtx.lineTo(1560, 3160); tCtx.lineTo(840, 3060);
        tCtx.lineTo(2460, 940); tCtx.lineTo(3560, 780); tCtx.lineTo(4760, 1380);
        tCtx.stroke();

        // Giant West Diagonal Military Runway (3500M: (920, 3060) -> (2500, 1040))
        tCtx.save();
        const rx1 = 920, ry1 = 3060, rx2 = 2500, ry2 = 1040;
        const rAng = Math.atan2(ry2 - ry1, rx2 - rx1);
        const rLen = Math.hypot(rx2 - rx1, ry2 - ry1);
        tCtx.translate((rx1 + rx2) / 2, (ry1 + ry2) / 2);
        tCtx.rotate(rAng);
        tCtx.fillStyle = '#23282d';
        tCtx.fillRect(-rLen / 2, -92, rLen, 184);
        tCtx.strokeStyle = 'rgba(255,255,255,0.52)'; tCtx.lineWidth = 4;
        tCtx.strokeRect(-rLen / 2 + 8, -84, rLen - 16, 168);
        tCtx.strokeStyle = '#facc15'; tCtx.lineWidth = 5; tCtx.setLineDash([44, 34]);
        tCtx.beginPath(); tCtx.moveTo(-rLen / 2 + 95, 0); tCtx.lineTo(rLen / 2 - 95, 0); tCtx.stroke();
        tCtx.setLineDash([]);
        tCtx.fillStyle = 'rgba(248,250,252,0.42)'; tCtx.font = '800 16px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
        tCtx.fillText('ĐƯỜNG BĂNG VÒNG CUNG A6 // 3500M — 10 TIÊM KÍCH J-20', 0, 64);
        tCtx.restore();
        tCtx.restore();

        // Walkable Concrete Pier jutting into the lagoon
        (m.pierPolys || []).forEach(poly => {
            tCtx.fillStyle = '#646c72'; tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 2.5;
            tCtx.beginPath(); poly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y)); tCtx.closePath();
            tCtx.fill(); tCtx.stroke();
        });

        drawCrenellatedTrenches(tCtx, m.trenches);

        // Concrete Seawall Outline
        tCtx.strokeStyle = '#e5d5a7'; tCtx.lineWidth = 9; tCtx.lineJoin = 'round';
        tCtx.beginPath();
        m.islandPoly.forEach((p, i) => i === 0 ? tCtx.moveTo(p.x, p.y) : tCtx.lineTo(p.x, p.y));
        tCtx.closePath(); tCtx.stroke();

        // Live controllable XUỒNG A [7] & XUỒNG B [8] spawned in state.squad!
    }

    // Biome-specific signature landforms so every map looks unmistakably distinct!
    tCtx.save();
    if (m.terrain === 'desert') {
        // Sweeping golden desert sand dune waves
        tCtx.strokeStyle = 'rgba(217, 179, 118, 0.18)'; tCtx.lineWidth = 18;
        for (let dy = 90; dy < WORLD_H; dy += 130) {
            tCtx.beginPath(); tCtx.moveTo(0, dy);
            for (let dx = 0; dx <= WORLD_W; dx += 180) tCtx.lineTo(dx, dy + Math.sin(dx * 0.003 + dy * 0.01) * 32);
            tCtx.stroke();
        }
    } else if (m.terrain === 'highland' || m.terrain === 'village') {
        // Warm golden-olive terraced highland paddies & dirt paths
        tCtx.strokeStyle = 'rgba(182, 165, 96, 0.15)'; tCtx.lineWidth = 3;
        for (let py = 120; py < WORLD_H; py += 160) {
            tCtx.beginPath(); tCtx.moveTo(0, py);
            for (let px = 0; px <= WORLD_W; px += 140) tCtx.lineTo(px, py + Math.cos(px * 0.005 + m.id) * 26);
            tCtx.stroke();
        }
    } else if (m.terrain === 'snow') {
        // Frozen glacial blue ice patches across the tundra
        for (let i = 0; i < 18; i++) {
            tCtx.fillStyle = 'rgba(125, 211, 252, 0.14)';
            tCtx.beginPath(); tCtx.ellipse(rand() * WORLD_W, rand() * WORLD_H, 70 + rand() * 110, 35 + rand() * 65, rand() * Math.PI, 0, Math.PI * 2); tCtx.fill();
        }
    }
    tCtx.restore();

    // Organic miniature diorama ground texture pass (mottled dirt, moss, sunlit grain)
    tCtx.save();
    const isSnow = m.terrain === 'snow', isDesert = m.terrain === 'desert', isNight = m.terrain === 'night';
    const patchCount = Math.min(180, Math.floor((WORLD_W * WORLD_H) / 19000));
    for (let i = 0; i < patchCount; i++) {
        const px = rand() * WORLD_W, py = rand() * WORLD_H;
        const pr = 26 + rand() * 78;
        const warm = rand() > 0.48;
        tCtx.fillStyle = isSnow
            ? (warm ? 'rgba(203,213,225,0.12)' : 'rgba(71,85,105,0.11)')
            : isDesert
                ? (warm ? 'rgba(180,145,95,0.15)' : 'rgba(110,86,52,0.13)')
                : isNight
                    ? (warm ? 'rgba(30,58,48,0.14)' : 'rgba(12,24,20,0.16)')
                    : (warm ? 'rgba(138,118,82,0.14)' : 'rgba(42,74,34,0.16)');
        tCtx.beginPath();
        tCtx.ellipse(px, py, pr, pr * (0.55 + rand() * 0.45), rand() * Math.PI, 0, Math.PI * 2);
        tCtx.fill();
    }
    // Subtle tactile micro-grain stippling
    const dotCount = Math.min(900, Math.floor((WORLD_W * WORLD_H) / 4200));
    for (let i = 0; i < dotCount; i++) {
        const dx = rand() * WORLD_W, dy = rand() * WORLD_H;
        tCtx.fillStyle = rand() > 0.5 ? 'rgba(0,0,0,0.12)' : 'rgba(255,245,220,0.08)';
        tCtx.fillRect(dx, dy, 2.2, 2.2);
    }
    tCtx.restore();

    // Detailed 2.5D TB1-Language Architectural Cutaway Building Floors across ALL Campaign Maps!
    for (const fl of (m.floors || [])) {
        tCtx.save();
        const lbl = (fl.label || '').toUpperCase();
        // 1) Weathered concrete exterior foundation apron (+8px curb so buildings sit firmly on terrain!)
        tCtx.fillStyle = 'rgba(0,0,0,0.44)';
        tCtx.fillRect(fl.x + 11, fl.y + 13, fl.w + 4, fl.h + 4);
        tCtx.fillStyle = m.terrain === 'snow' ? '#526071' : '#3a403a';
        tCtx.fillRect(fl.x - 6, fl.y - 6, fl.w + 12, fl.h + 12);
        tCtx.strokeStyle = 'rgba(15, 23, 42, 0.55)'; tCtx.lineWidth = 1.5;
        tCtx.strokeRect(fl.x - 6, fl.y - 6, fl.w + 12, fl.h + 12);
        // 2) NW Sunlit -> SE Shaded 2.5D Concrete Floor Base
        const fg = tCtx.createLinearGradient(fl.x, fl.y, fl.x + fl.w, fl.y + fl.h);
        fg.addColorStop(0, fl.color || '#4a5044');
        fg.addColorStop(1, '#232722');
        tCtx.fillStyle = fg;
        tCtx.fillRect(fl.x, fl.y, fl.w, fl.h);
        // Subtle sunlit NW interior edge bevel
        tCtx.strokeStyle = 'rgba(255, 250, 235, 0.12)'; tCtx.lineWidth = 2;
        tCtx.beginPath(); tCtx.moveTo(fl.x + 2, fl.y + fl.h - 2); tCtx.lineTo(fl.x + 2, fl.y + 2); tCtx.lineTo(fl.x + fl.w - 2, fl.y + 2); tCtx.stroke();
        // Architectural concrete expansion-joint slab grid
        tCtx.strokeStyle = 'rgba(255,255,255,0.05)';
        tCtx.lineWidth = 1;
        for (let gx = fl.x + 32; gx < fl.x + fl.w; gx += 32) {
            tCtx.beginPath(); tCtx.moveTo(gx, fl.y); tCtx.lineTo(gx, fl.y + fl.h); tCtx.stroke();
        }
        for (let gy = fl.y + 32; gy < fl.y + fl.h; gy += 32) {
            tCtx.beginPath(); tCtx.moveTo(fl.x, gy); tCtx.lineTo(fl.x + fl.w, gy); tCtx.stroke();
        }
        // Interior ambient occlusion bevel (+ golden Khmer stepped temple trim on Cambodia map!)
        tCtx.strokeStyle = m.terrain === 'cambodia' ? 'rgba(217, 165, 65, 0.55)' : 'rgba(0,0,0,0.46)';
        tCtx.lineWidth = m.terrain === 'cambodia' ? 7 : 9;
        tCtx.strokeRect(fl.x + 5, fl.y + 5, fl.w - 10, fl.h - 10);
        if (m.terrain === 'cambodia') {
            tCtx.strokeStyle = 'rgba(180, 120, 40, 0.42)'; tCtx.lineWidth = 3;
            tCtx.strokeRect(fl.x + 15, fl.y + 15, fl.w - 30, fl.h - 30);
        }
        // 3) Smart TB1 Tactical Interior Dressing (by building function!)
        if (fl.w >= 140 && fl.h >= 115) {
            if (/KHO|ĐẠN|XĂNG|HẬU CẦN|TÊN LỬA|SAM|VŨ KHÍ|DEPOT|ARMORY|HANGAR|GARA/.test(lbl)) {
                // Olive ammo crates + steel drums + subtle hazard floor lane
                tCtx.strokeStyle = 'rgba(250, 204, 21, 0.22)'; tCtx.lineWidth = 2; tCtx.setLineDash([8, 6]);
                tCtx.strokeRect(fl.x + 14, fl.y + 14, fl.w - 28, fl.h - 28); tCtx.setLineDash([]);
                tCtx.fillStyle = '#3f5232'; tCtx.strokeStyle = '#182414'; tCtx.lineWidth = 1.4;
                tCtx.fillRect(fl.x + 20, fl.y + 28, 36, 20); tCtx.strokeRect(fl.x + 20, fl.y + 28, 36, 20);
                tCtx.fillRect(fl.x + 20, fl.y + 52, 36, 18); tCtx.strokeRect(fl.x + 20, fl.y + 52, 36, 18);
                // Steel oil/fuel drums
                [[fl.x + fl.w - 28, fl.y + fl.h - 28], [fl.x + fl.w - 46, fl.y + fl.h - 28]].forEach(([dx, dy]) => {
                    tCtx.fillStyle = '#52606d'; tCtx.beginPath(); tCtx.arc(dx, dy, 7.5, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
                });
            } else if (/CHỈ HUY|HQ|RADAR|THÔNG TIN|CONTROL|ĐIỀU KHIỂN|LAB|SERVER|MÁY CHỦ/.test(lbl)) {
                // Tactical operations map table & radio rack
                tCtx.fillStyle = '#2d3b2d'; tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 1.3;
                tCtx.fillRect(fl.x + 22, fl.y + 30, 44, 24); tCtx.strokeRect(fl.x + 22, fl.y + 30, 44, 24);
                tCtx.fillStyle = 'rgba(56, 189, 248, 0.28)'; tCtx.fillRect(fl.x + 27, fl.y + 34, 34, 16);
                tCtx.fillStyle = '#334155'; tCtx.fillRect(fl.x + fl.w - 58, fl.y + fl.h - 36, 38, 18); tCtx.strokeRect(fl.x + fl.w - 58, fl.y + fl.h - 36, 38, 18);
            } else {
                // Austere military barracks bunks / footlockers / field tables
                tCtx.fillStyle = 'rgba(72, 92, 58, 0.58)'; tCtx.strokeStyle = 'rgba(20, 24, 18, 0.72)'; tCtx.lineWidth = 1.4;
                tCtx.fillRect(fl.x + 18, fl.y + 28, 36, 18); tCtx.strokeRect(fl.x + 18, fl.y + 28, 36, 18);
                tCtx.fillStyle = 'rgba(96, 82, 60, 0.55)';
                tCtx.fillRect(fl.x + fl.w - 54, fl.y + fl.h - 36, 36, 18); tCtx.strokeRect(fl.x + fl.w - 54, fl.y + fl.h - 36, 36, 18);
            }
        }
        // 4) Crisp TB1-Style Dark Slate Label Plate (subtle, high contrast, zero loud red-gold banners!)
        if (fl.label) {
            tCtx.font = '800 10.5px "JetBrains Mono", monospace';
            const tw = Math.min(fl.w - 18, tCtx.measureText(fl.label).width + 16);
            tCtx.fillStyle = 'rgba(15, 23, 42, 0.68)';
            tCtx.fillRect(fl.x + (fl.w - tw) / 2, fl.y + 8, tw, 17);
            tCtx.fillStyle = 'rgba(241, 245, 224, 0.86)';
            tCtx.textAlign = 'center';
            tCtx.fillText(fl.label, fl.x + fl.w / 2, fl.y + 20);
        }
        tCtx.restore();
    }

    // Jagged polygonal rocky mountain cliffs with faceted strata & dramatic shadows (no plain circles!)
    for (const mt of (m.mountains || [])) {
        const mr = mt.r || ((mt.rx + mt.ry) * 0.5) || 70;
        const rx = mt.rx || mr, ry = mt.ry || mr;
        const mSeed = Math.floor(mt.x * 13 + mt.y * 7);
        tCtx.save();
        // Deep jagged cliff shadow
        drawJaggedPoly(tCtx, mt.x + 12, mt.y + 15, rx * 1.03, ry * 1.01, mSeed, 13);
        tCtx.fillStyle = 'rgba(0,0,0,0.48)'; tCtx.fill();
        // Base craggy granite mass
        const mg = tCtx.createLinearGradient(mt.x - rx, mt.y - ry, mt.x + rx, mt.y + ry);
        mg.addColorStop(0, '#858d80'); mg.addColorStop(0.5, '#525950'); mg.addColorStop(1, '#282d28');
        drawJaggedPoly(tCtx, mt.x, mt.y, rx, ry, mSeed, 13);
        tCtx.fillStyle = mg; tCtx.fill();
        tCtx.strokeStyle = '#141814'; tCtx.lineWidth = 3; tCtx.stroke();
        // Mid stepped rocky terrace
        drawJaggedPoly(tCtx, mt.x - rx * 0.08, mt.y - ry * 0.08, rx * 0.7, ry * 0.68, mSeed + 19, 11);
        tCtx.fillStyle = 'rgba(116, 124, 111, 0.78)'; tCtx.fill();
        tCtx.strokeStyle = 'rgba(20, 24, 20, 0.65)'; tCtx.lineWidth = 1.8; tCtx.stroke();
        // Sunlit rocky ridge peak
        drawJaggedPoly(tCtx, mt.x - rx * 0.16, mt.y - ry * 0.16, rx * 0.38, ry * 0.36, mSeed + 41, 9);
        tCtx.fillStyle = 'rgba(182, 190, 174, 0.62)'; tCtx.fill();
        tCtx.strokeStyle = 'rgba(255,250,235,0.22)'; tCtx.lineWidth = 1.2; tCtx.stroke();
        if (mt.label) {
            tCtx.fillStyle = 'rgba(241, 245, 249, 0.42)';
            tCtx.font = 'bold 10px "JetBrains Mono", monospace'; tCtx.textAlign = 'center';
            tCtx.fillText(mt.label, mt.x, mt.y + ry * 0.72);
        }
        tCtx.restore();
    }

    if (m.isDualFlankAB) {
        tCtx.save();
        // Topographic contour lines for Hill B (NW) and Mountain A 500m / 600m / 1000m (SW)
        tCtx.strokeStyle = 'rgba(217, 155, 78, 0.45)'; tCtx.lineWidth = 2.4;
        for (let i = 0; i < 4; i++) {
            tCtx.beginPath();
            tCtx.arc(140, 120, 145 + i * 78, 0, Math.PI * 0.56);
            tCtx.stroke();
        }
        for (let i = 0; i < 4; i++) {
            tCtx.beginPath();
            tCtx.arc(150, 1560, 210 + i * 115, -Math.PI * 0.55, 0.05);
            tCtx.stroke();
        }
        tCtx.fillStyle = 'rgba(134, 239, 172, 0.82)'; tCtx.font = '900 32px "JetBrains Mono", monospace';
        tCtx.fillText('HƯỚNG B', 190, 200);
        tCtx.fillText('HƯỚNG A', 355, 1385);
        tCtx.fillStyle = 'rgba(253, 224, 71, 0.72)'; tCtx.font = 'bold 13px "JetBrains Mono", monospace';
        tCtx.fillText('NÚI CAO • 500m', 245, 1170);
        tCtx.fillText('600m', 495, 1290);
        tCtx.fillText('1000m', 340, 1490);
        tCtx.restore();
    }

    // Apply TB1-grade Military Map Design DNA across all 42 campaign missions (trails, camo nets, helipads, perimeter vignettes)
    if (!m.isTrainingRange) {
        applyTb1DesignDNA(tCtx, m, rand);
    }

    // Diverse grounded tree species per biome (pine, bare gnarled winter peach, snowtree, darkbush, broadleaf)
    (m.trees || []).forEach((tr, ti) => {
        let st = tr.style;
        if (!st) {
            if (m.terrain === 'snow' || m.terrain === 'moscow_coup_fortress') {
                st = (ti % 4 === 0) ? 'pine' : ((ti % 7 === 0) ? 'peach' : 'snowtree');
            } else if (m.terrain === 'night' || m.terrain === 'caracas_blackout') {
                st = (ti % 3 === 0) ? 'pine' : 'darkbush';
            } else if (['highland', 'karst1979', 'sontay_1970', 'slatina'].includes(m.terrain)) {
                st = (ti % 5 === 1) ? 'peach' : ((ti % 2 === 0) ? 'pine' : 'bush');
            } else if (['jungle', 'cambodia', 'utapao'].includes(m.terrain)) {
                st = (ti % 4 === 0) ? 'pine' : 'bush';
            } else if (['desert', 'iran_desert', 'kabul_devi_shakti'].includes(m.terrain)) {
                st = (ti % 3 === 0) ? 'peach' : 'bush';
            } else {
                st = (ti % 3 === 0) ? 'pine' : 'bush';
            }
        }
        tr._resolvedStyle = st;
        drawCanopy(tCtx, tr.x, tr.y, tr.r, 1.0, st);
    });
}

function applyTb1DesignDNA(tCtx, m, rand) {
    const isSeaMap = /^(atoll_|hoangsa|island)/.test(m.terrain || '');
    const isDesert = ['desert', 'iran_desert', 'kabul_devi_shakti'].includes(m.terrain);
    const isSnow = ['snow', 'moscow_coup_fortress'].includes(m.terrain);
    const isUrban = ['urban', 'whitehouse', 'hust', 'phuket_apec_2027', 'caracas_blackout', 'port', 'plb_naval_port'].includes(m.terrain);
    const isSonTay = m.terrain === 'sontay_1970';

    if (!isSonTay) m._camoNets = [];
    else m._camoNets = m._camoNets || [];
    m._dnaLights = [];

    // --- TB1 2.5D MILITARY HELPERS (Biome-Aware!) ---
    const drawDnaBag = (bx, by, rot) => {
        tCtx.save(); tCtx.translate(bx, by); tCtx.rotate(rot);
        tCtx.fillStyle = isSnow ? '#7d8a96' : (isDesert ? '#a9916d' : '#927858');
        tCtx.strokeStyle = '#2b2319'; tCtx.lineWidth = 1.05;
        tCtx.beginPath(); tCtx.ellipse(0, 0, 9.2, 4.7, 0, 0, Math.PI * 2); tCtx.fill(); tCtx.stroke();
        tCtx.fillStyle = 'rgba(240, 228, 205, 0.28)';
        tCtx.beginPath(); tCtx.ellipse(-1.4, -1.1, 4.8, 1.8, 0, 0, Math.PI * 2); tCtx.fill();
        tCtx.restore();
    };
    const drawDnaBagWall = (x1, y1, x2, y2, layers = 2) => {
        const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
        if (len < 10) return;
        const ang = Math.atan2(dy, dx), nx = -dy / len, ny = dx / len;
        const count = Math.max(2, Math.floor(len / 19));
        for (let l = 0; l < layers; l++) {
            const off = (l - (layers - 1) / 2) * 7.8;
            const stagger = (l % 2) * 0.45;
            for (let i = 0; i <= count; i++) {
                const t = Math.min(1, (i + stagger) / Math.max(1, count));
                drawDnaBag(x1 + dx * t + nx * off, y1 + dy * t + ny * off, ang);
            }
        }
    };
    const drawDnaBagRing = (cx, cy, radius, count = 16) => {
        for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2;
            drawDnaBag(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius, a + Math.PI / 2);
        }
    };
    const drawDnaFloodMast = (px, py, lightR = 235) => {
        tCtx.save();
        tCtx.fillStyle = 'rgba(0, 0, 0, 0.36)';
        tCtx.beginPath(); tCtx.ellipse(px + 5, py + 5, 7.5, 4.8, 0.3, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#475569'; tCtx.strokeStyle = '#1e293b'; tCtx.lineWidth = 1.3;
        tCtx.fillRect(px - 5.5, py - 5.5, 11, 11); tCtx.strokeRect(px - 5.5, py - 5.5, 11, 11);
        tCtx.fillStyle = '#94a3b8'; tCtx.beginPath(); tCtx.arc(px, py, 3.8, 0, Math.PI * 2); tCtx.fill();
        tCtx.fillStyle = '#fef9c3'; tCtx.beginPath(); tCtx.arc(px, py, 2.0, 0, Math.PI * 2); tCtx.fill();
        tCtx.restore();
        m._dnaLights.push({ x: px, y: py, r: lightR, kind: 'flood' });
    };
    // Helper: Biome-matched camouflage net canopy with earthen blast berm, corner stakes & playable _camoNets stealth!
    const drawBiomeCamoNet = (nx, ny, nw, nh) => {
        const bermCol = isSnow ? 'rgba(148, 163, 184, 0.42)' : (isDesert ? 'rgba(161, 130, 88, 0.48)' : 'rgba(110, 74, 42, 0.48)');
        const netCol = isSnow ? 'rgba(203, 213, 225, 0.52)' : (isDesert ? 'rgba(166, 142, 98, 0.56)' : 'rgba(56, 82, 38, 0.52)');
        const borderCol = isSnow ? 'rgba(226, 232, 240, 0.72)' : (isDesert ? 'rgba(214, 188, 138, 0.72)' : 'rgba(132, 204, 22, 0.68)');
        tCtx.save();
        tCtx.fillStyle = bermCol; tCtx.fillRect(nx - 9, ny - 9, nw + 18, nh + 18);
        tCtx.strokeStyle = 'rgba(214, 211, 209, 0.62)'; tCtx.lineWidth = 1.35;
        [[nx, ny, nx - 13, ny - 13], [nx + nw, ny, nx + nw + 13, ny - 13], [nx, ny + nh, nx - 13, ny + nh + 13], [nx + nw, ny + nh, nx + nw + 13, ny + nh + 13]].forEach(([x1, y1, x2, y2]) => {
            tCtx.beginPath(); tCtx.moveTo(x1, y1); tCtx.lineTo(x2, y2); tCtx.stroke();
            tCtx.fillStyle = '#facc15'; tCtx.beginPath(); tCtx.arc(x2, y2, 2.1, 0, Math.PI * 2); tCtx.fill();
        });
        tCtx.fillStyle = netCol; tCtx.fillRect(nx, ny, nw, nh);
        tCtx.strokeStyle = 'rgba(15, 23, 15, 0.34)'; tCtx.lineWidth = 1;
        for (let gx = nx + 16; gx < nx + nw; gx += 16) { tCtx.beginPath(); tCtx.moveTo(gx, ny); tCtx.lineTo(gx, ny + nh); tCtx.stroke(); }
        for (let gy = ny + 16; gy < ny + nh; gy += 16) { tCtx.beginPath(); tCtx.moveTo(nx, gy); tCtx.lineTo(nx + nw, gy); tCtx.stroke(); }
        tCtx.fillStyle = isSnow ? 'rgba(148, 163, 184, 0.34)' : (isDesert ? 'rgba(120, 96, 62, 0.35)' : 'rgba(38, 60, 24, 0.38)');
        for (let px = nx + 14; px < nx + nw - 10; px += 32) {
            for (let py = ny + 14; py < ny + nh - 10; py += 28) {
                tCtx.beginPath(); tCtx.ellipse(px + ((py * 7) % 8) - 4, py, 8, 4.5, 0.35, 0, Math.PI * 2); tCtx.fill();
            }
        }
        tCtx.strokeStyle = borderCol; tCtx.lineWidth = 1.6; tCtx.strokeRect(nx, ny, nw, nh);
        tCtx.restore();
        // Register in m._camoNets so ANY soldier/vehicle hiding under it gets overhead camo mesh & 🌿 ẨN NẤP!
        m._camoNets.push({ x: nx, y: ny, w: nw, h: nh });
    };

    // 1) Interconnected weathered dirt/gravel trails on DRY LAND ONLY (strictly NEVER crossing rivers, water, walls, or buildings!)
    if (!isSeaMap && !isUrban && !isSonTay && WORLD_W >= 1600) {
        const trailNodes = [];
        (m.vantagePoints || []).slice(0, 3).forEach(v => trailNodes.push({ x: v.x, y: v.y }));
        (m.c4Targets || []).slice(0, 2).forEach(c => trailNodes.push({ x: c.x, y: c.y }));
        (m.breakers || []).slice(0, 1).forEach(b => trailNodes.push({ x: b.x, y: b.y }));
        if (m.extraction) trailNodes.push({ x: m.extraction.x, y: m.extraction.y });

        const ptSegDist = (px, py, x1, y1, x2, y2) => {
            const dx = x2 - x1, dy = y2 - y1, l2 = dx * dx + dy * dy;
            const t = l2 > 0 ? Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / l2)) : 0;
            return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
        };
        const isBlockedTrailPt = (px, py) => {
            if (px < 24 || py < 24 || px > WORLD_W - 24 || py > WORLD_H - 24) return true;
            // 1) Never cross riverPoints (+28px riverbank setback)
            const rpts = m.riverPoints || [];
            for (let k = 0; k < rpts.length - 1; k++) {
                const rw = ((rpts[k].w || 76) + (rpts[k + 1].w || 76)) * 0.5;
                if (ptSegDist(px, py, rpts[k].x, rpts[k].y, rpts[k + 1].x, rpts[k + 1].y) < rw * 0.5 + 30) return true;
            }
            // 2) Never cross trenchWater
            if (m.trenchWater) {
                const tw = m.trenchWater;
                if (px >= tw.x - 24 && px <= tw.x + tw.w + 24 && py >= tw.y - 24 && py <= tw.y + tw.h + 24) return true;
            }
            // 3) Never cross building floors or walls/sandbags
            for (const fl of (m.floors || [])) {
                if (px >= fl.x - 18 && px <= fl.x + fl.w + 18 && py >= fl.y - 18 && py <= fl.y + fl.h + 18) return true;
            }
            for (const w of (m.walls || [])) {
                if (ptSegDist(px, py, w.x1, w.y1, w.x2, w.y2) < 22) return true;
            }
            // 4) Pixel-level check on terrainCanvas for any custom-painted blue/teal river or lake
            const p = tCtx.getImageData(Math.round(px), Math.round(py), 1, 1).data;
            if (p[2] > p[0] + 14 && p[2] >= p[1] - 6 && p[2] > 52) return true;
            return false;
        };

        if (trailNodes.length >= 2) {
            tCtx.save();
            tCtx.lineCap = 'round'; tCtx.lineJoin = 'round';
            const trailCol = isSnow ? 'rgba(100, 116, 139, 0.34)' : (isDesert ? 'rgba(138, 112, 76, 0.38)' : 'rgba(107, 83, 56, 0.42)');
            const rutCol = isSnow ? 'rgba(71, 85, 105, 0.36)' : (isDesert ? 'rgba(98, 76, 48, 0.38)' : 'rgba(68, 50, 30, 0.40)');
            for (let i = 0; i < trailNodes.length - 1; i++) {
                const a = trailNodes[i], b = trailNodes[i + 1];
                const segLen = Math.hypot(b.x - a.x, b.y - a.y);
                if (segLen > 2600 || segLen < 90) continue;
                const mx = (a.x + b.x) / 2 + (rand() - 0.5) * 140;
                const my = (a.y + b.y) / 2 + (rand() - 0.5) * 140;
                const steps = Math.max(24, Math.min(90, Math.round(segLen / 22)));
                // Split trail into pure dry-land runs, dropping every point over water/river/walls/floors!
                let run = [];
                const flushRun = () => {
                    if (run.length >= 4) {
                        const runDist = Math.hypot(run[run.length - 1].x - run[0].x, run[run.length - 1].y - run[0].y);
                        if (runDist >= 65) {
                            tCtx.beginPath();
                            tCtx.moveTo(run[0].x, run[0].y);
                            for (let r = 1; r < run.length; r++) tCtx.lineTo(run[r].x, run[r].y);
                            tCtx.strokeStyle = trailCol; tCtx.lineWidth = 24; tCtx.stroke();
                            tCtx.strokeStyle = rutCol; tCtx.lineWidth = 4.5; tCtx.setLineDash([14, 10]);
                            tCtx.stroke(); tCtx.setLineDash([]);
                        }
                    }
                    run = [];
                };
                for (let s = 0; s <= steps; s++) {
                    const t = s / steps, it = 1 - t;
                    const px = it * it * a.x + 2 * it * t * mx + t * t * b.x;
                    const py = it * it * a.y + 2 * it * t * my + t * t * b.y;
                    if (isBlockedTrailPt(px, py)) flushRun();
                    else run.push({ x: px, y: py });
                }
                flushRun();
            }
            tCtx.restore();
        }
    }

    // 2) 2.5D Watchtowers (CHÒI/THÁP/ĐÀI) & Military Concrete Stairs + Sandbags on Rocky Vantage Points
    if (!isSonTay) {
        for (const vp of (m.vantagePoints || [])) {
            const isTower = /CHÒI|THÁP|ĐÀI/i.test(vp.label || '') && !/MÁI/i.test(vp.label || '');
            if (isTower) {
                tCtx.save();
                // 2.5D Sunlit NW -> Shaded SE Military Watchtower + Protective Sandbags
                tCtx.fillStyle = 'rgba(0,0,0,0.44)'; tCtx.fillRect(vp.x - 20, vp.y - 18, 48, 48);
                tCtx.fillStyle = '#475569'; tCtx.fillRect(vp.x - 22, vp.y + 10, 44, 11);
                tCtx.fillStyle = isSnow ? '#64748b' : (isDesert ? '#7c6a50' : '#4a5d41');
                tCtx.fillRect(vp.x - 24, vp.y - 24, 48, 19);
                tCtx.fillStyle = isSnow ? '#334155' : (isDesert ? '#4f4230' : '#293624');
                tCtx.fillRect(vp.x - 24, vp.y - 5, 48, 18);
                tCtx.strokeStyle = '#cbd5e1'; tCtx.lineWidth = 1.5; tCtx.strokeRect(vp.x - 24, vp.y - 24, 48, 37);
                drawDnaBagWall(vp.x - 28, vp.y - 30, vp.x + 28, vp.y - 30, 1);
                drawDnaBagWall(vp.x - 28, vp.y + 26, vp.x + 28, vp.y + 26, 1);
                tCtx.restore();
                m._dnaLights.push({ x: vp.x, y: vp.y, r: 215, kind: 'flood' });
                continue;
            }
            if (vp.hideRock || /MÁI/i.test(vp.label || '')) continue;
            tCtx.save();
            tCtx.strokeStyle = isSnow ? 'rgba(203,213,225,0.28)' : (isDesert ? 'rgba(194,164,116,0.32)' : 'rgba(115,155,96,0.32)');
            tCtx.lineWidth = 2;
            tCtx.beginPath(); tCtx.arc(vp.x, vp.y, vp.r + 22, 0, Math.PI * 2); tCtx.stroke();
            // Protective sandbag arc along northern rim of hill vantage
            for (let si = 0; si < 7; si++) {
                const a = -Math.PI * 0.85 + (si / 6) * Math.PI * 0.7;
                drawDnaBag(vp.x + Math.cos(a) * (vp.r + 6), vp.y + Math.sin(a) * (vp.r + 6), a + Math.PI / 2);
            }
            // Compact military concrete stairway with steel handrails ascending south side
            const sx = vp.x - 16, sy = vp.y + vp.r * 0.72;
            tCtx.fillStyle = '#2d342c'; tCtx.fillRect(sx, sy, 32, 34);
            tCtx.strokeStyle = '#94a3b8'; tCtx.lineWidth = 1.8;
            tCtx.beginPath(); tCtx.moveTo(sx, sy); tCtx.lineTo(sx, sy + 34); tCtx.moveTo(sx + 32, sy); tCtx.lineTo(sx + 32, sy + 34); tCtx.stroke();
            for (let k = 0; k < 4; k++) {
                tCtx.fillStyle = k % 2 === 0 ? '#4d554b' : '#3a4239';
                tCtx.fillRect(sx + 4, sy + 3 + k * 7.5, 24, 6);
            }
            tCtx.restore();
        }
    }

    // 3) 2-Layer Sandbag Revetments & Playable Overhead Camouflage Netting around ALL SAM Sites!
    for (const s of (m.samSites || [])) {
        tCtx.save();
        tCtx.fillStyle = 'rgba(42, 48, 42, 0.58)';
        tCtx.beginPath(); tCtx.arc(s.x, s.y, 50, 0, Math.PI * 2); tCtx.fill();
        drawDnaBagRing(s.x, s.y, 49, 16);
        drawBiomeCamoNet(s.x - 36, s.y - 36, 72, 72);
        tCtx.restore();
    }

    // 4) TB1-Grade Weathered Concrete Helipad on Helicopter Extraction LZs
    if (m.extraction && m.extraction.type === 'heli' && !isSeaMap) {
        const ex = m.extraction.x, ey = m.extraction.y, er = Math.min(76, m.extraction.r || 68);
        tCtx.save();
        tCtx.fillStyle = 'rgba(38, 46, 56, 0.62)';
        tCtx.fillRect(ex - er, ey - er, er * 2, er * 2);
        tCtx.strokeStyle = 'rgba(226, 232, 240, 0.42)'; tCtx.lineWidth = 2;
        tCtx.strokeRect(ex - er + 4, ey - er + 4, er * 2 - 8, er * 2 - 8);
        tCtx.strokeStyle = 'rgba(250, 204, 21, 0.56)'; tCtx.lineWidth = 3; tCtx.setLineDash([10, 8]);
        tCtx.beginPath(); tCtx.arc(ex, ey, er - 10, 0, Math.PI * 2); tCtx.stroke(); tCtx.setLineDash([]);
        tCtx.fillStyle = 'rgba(250, 204, 21, 0.44)'; tCtx.font = `900 ${Math.round(er * 0.78)}px "JetBrains Mono", monospace`;
        tCtx.textAlign = 'center'; tCtx.textBaseline = 'middle'; tCtx.fillText('H', ex, ey + 2);
        tCtx.restore();
        if (!isSonTay) drawDnaFloodMast(ex - er + 8, ey - er + 8, 210);
    }

    // 5) Strategic Physical 2.5D Floodlight Masts outside Major Building Compounds (Non-Blocking & Spaced!)
    if (!isSonTay && (m.floors || []).length > 0) {
        const placedLights = [];
        for (const fl of m.floors) {
            if (placedLights.length >= 9) break;
            if (fl.w < 130 || fl.h < 100) continue;
            const lx = fl.x - 14, ly = fl.y - 14;
            if (lx < 40 || ly < 40 || lx > WORLD_W - 40 || ly > WORLD_H - 40) continue;
            if (m.floors.some(f2 => f2 !== fl && lx >= f2.x - 10 && lx <= f2.x + f2.w + 10 && ly >= f2.y - 10 && ly <= f2.y + f2.h + 10)) continue;
            if (placedLights.some(p => Math.hypot(p.x - lx, p.y - ly) < 420)) continue;
            placedLights.push({ x: lx, y: ly });
            drawDnaFloodMast(lx, ly, 235);
            m._dnaLights.push({ x: fl.x + fl.w / 2, y: fl.y + fl.h / 2, r: Math.min(200, Math.max(130, fl.w * 0.48)), kind: 'warm' });
        }
    }

    // 6) TB1 "Living Base" Field Vignettes in genuinely empty corners (zero overlap with spawns, floors, walls, enemies, or objectives!)
    if (!isSeaMap && !isUrban && WORLD_W >= 2000 && WORLD_H >= 1300) {
        const pad = 170;
        const candidateCorners = [
            { x: pad, y: pad, kind: isDesert || isSnow ? 'fuel_depot' : 'bep_hoang_cam' },
            { x: WORLD_W - pad, y: pad, kind: 'sandbag_bunker' },
            { x: pad, y: WORLD_H - pad, kind: 'camo_motor_pool' },
            { x: WORLD_W - pad, y: WORLD_H - pad, kind: 'fuel_depot' }
        ];
        const isClearCorner = (cx, cy) => {
            for (const sp of (m.squadSpawns || [])) if (Math.hypot(cx - sp.x, cy - sp.y) < 280) return false;
            if (m.extraction && Math.hypot(cx - m.extraction.x, cy - m.extraction.y) < 280) return false;
            for (const e of (m.enemies || [])) if (Math.hypot(cx - e.x, cy - e.y) < 210) return false;
            for (const vp of (m.vantagePoints || [])) if (Math.hypot(cx - vp.x, cy - vp.y) < 220) return false;
            for (const c4 of (m.c4Targets || [])) if (Math.hypot(cx - c4.x, cy - c4.y) < 220) return false;
            for (const fl of (m.floors || [])) {
                if (cx >= fl.x - 130 && cx <= fl.x + fl.w + 130 && cy >= fl.y - 130 && cy <= fl.y + fl.h + 130) return false;
            }
            for (const w of (m.walls || [])) {
                const mx = (w.x1 + w.x2) / 2, my = (w.y1 + w.y2) / 2;
                if (Math.hypot(cx - mx, cy - my) < 220) return false;
            }
            return true;
        };
        for (const c of candidateCorners) {
            if (!isClearCorner(c.x, c.y)) continue;
            tCtx.save();
            if (c.kind === 'bep_hoang_cam') {
                // TB1 Signature: Smokeless Bếp Hoàng Cầm + 3 earth vents + glowing embers + overhead camo net!
                tCtx.fillStyle = 'rgba(110, 68, 38, 0.58)'; tCtx.fillRect(c.x - 56, c.y - 42, 112, 84);
                tCtx.fillStyle = '#292524'; tCtx.fillRect(c.x - 36, c.y - 16, 42, 22);
                [[c.x - 28, c.y + 24], [c.x, c.y + 24], [c.x + 28, c.y + 24]].forEach(([vx, vy]) => {
                    tCtx.fillStyle = '#44403c'; tCtx.beginPath(); tCtx.arc(vx, vy, 7, 0, Math.PI * 2); tCtx.fill();
                });
                tCtx.fillStyle = '#f97316'; tCtx.beginPath(); tCtx.arc(c.x - 15, c.y - 5, 6, 0, Math.PI * 2); tCtx.fill();
                tCtx.fillStyle = '#fef08a'; tCtx.beginPath(); tCtx.arc(c.x - 15, c.y - 5, 2.8, 0, Math.PI * 2); tCtx.fill();
                drawDnaBagWall(c.x - 62, c.y - 48, c.x + 62, c.y - 48, 2);
                drawBiomeCamoNet(c.x - 58, c.y - 44, 116, 86);
                m._dnaLights.push({ x: c.x - 15, y: c.y - 5, r: 135, kind: 'fire' });
            } else if (c.kind === 'fuel_depot') {
                // TB1 Signature: 2x 3D Cylindrical Metallic Fuel Tanks + Sandbag Blast Wall + Camo Net!
                tCtx.fillStyle = '#363d44'; tCtx.fillRect(c.x - 60, c.y - 44, 120, 88);
                [-24, 24].forEach(ox => {
                    tCtx.fillStyle = 'rgba(0,0,0,0.4)'; tCtx.beginPath(); tCtx.roundRect(c.x + ox - 14, c.y - 24, 34, 54, 10); tCtx.fill();
                    const tg = tCtx.createLinearGradient(c.x + ox - 18, 0, c.x + ox + 16, 0);
                    tg.addColorStop(0, '#475569'); tg.addColorStop(0.45, '#94a3b8'); tg.addColorStop(1, '#1e293b');
                    tCtx.fillStyle = tg; tCtx.strokeStyle = '#0f172a'; tCtx.lineWidth = 1.4;
                    tCtx.beginPath(); tCtx.roundRect(c.x + ox - 17, c.y - 27, 34, 54, 10); tCtx.fill(); tCtx.stroke();
                });
                drawDnaBagWall(c.x - 64, c.y - 48, c.x + 64, c.y - 48, 2);
                drawDnaBagWall(c.x - 64, c.y + 48, c.x + 64, c.y + 48, 2);
                drawBiomeCamoNet(c.x - 58, c.y - 42, 116, 84);
            } else if (c.kind === 'camo_motor_pool') {
                // TB1 Signature: Matte White-Lime Vehicle Parking Bays + Parked Olive Truck + Camo Net!
                tCtx.fillStyle = '#323941'; tCtx.fillRect(c.x - 66, c.y - 44, 132, 88);
                tCtx.strokeStyle = 'rgba(226, 232, 240, 0.48)'; tCtx.lineWidth = 1.8;
                tCtx.strokeRect(c.x - 58, c.y - 34, 54, 68);
                tCtx.strokeRect(c.x + 4, c.y - 34, 54, 68);
                // Parked olive-drab field truck
                tCtx.fillStyle = 'rgba(0,0,0,0.4)'; tCtx.fillRect(c.x - 44, c.y - 20, 32, 46);
                tCtx.fillStyle = '#485a3a'; tCtx.strokeStyle = '#182414'; tCtx.lineWidth = 1.4;
                tCtx.fillRect(c.x - 46, c.y - 24, 28, 32); tCtx.strokeRect(c.x - 46, c.y - 24, 28, 32);
                tCtx.fillStyle = '#36452c'; tCtx.fillRect(c.x - 43, c.y + 8, 22, 14); tCtx.strokeRect(c.x - 43, c.y + 8, 22, 14);
                drawBiomeCamoNet(c.x - 62, c.y - 40, 124, 80);
            } else {
                // TB1 Signature: 2-Layer Sandbagged Guard Dugout + Barbed Wire + Camo Net!
                tCtx.fillStyle = '#353c34'; tCtx.beginPath(); tCtx.arc(c.x, c.y, 34, 0, Math.PI * 2); tCtx.fill();
                drawDnaBagRing(c.x, c.y, 34, 14);
                drawBiomeCamoNet(c.x - 44, c.y - 38, 88, 76);
                tCtx.strokeStyle = 'rgba(148, 163, 184, 0.62)'; tCtx.lineWidth = 1.5;
                for (let bx = c.x - 52; bx <= c.x + 52; bx += 13) {
                    tCtx.beginPath(); tCtx.arc(bx, c.y + 52, 5.5, 0, Math.PI * 2); tCtx.stroke();
                }
            }
            tCtx.restore();
        }
    }
}

function drawCanopy(c, x, y, r, alpha = 1.0, style = 'bush') {
    c.save(); c.globalAlpha = alpha;
    // Directional ground drop shadow
    c.fillStyle = 'rgba(5, 10, 6, 0.44)';
    c.beginPath(); c.arc(x + 8, y + 10, r * 0.98, 0, Math.PI * 2); c.fill();

    if (style === 'pine') {
        // Cây thông (Layered serrated conifer canopy)
        const seed = (x * 11 + y * 5) % 6.28;
        const tiers = [
            { rad: r * 1.02, col: '#0b2618', pts: 11 },
            { rad: r * 0.76, col: '#14452b', pts: 10 },
            { rad: r * 0.50, col: '#1f6640', pts: 9 },
            { rad: r * 0.25, col: '#348a56', pts: 8 }
        ];
        tiers.forEach((tier, ti) => {
            c.fillStyle = tier.col;
            c.beginPath();
            for (let i = 0; i < tier.pts * 2; i++) {
                const a = (i / (tier.pts * 2)) * Math.PI * 2 + seed + ti * 0.35;
                const rr = (i % 2 === 0) ? tier.rad : tier.rad * 0.62;
                const px = x + Math.cos(a) * rr - ti * 1.5;
                const py = y + Math.sin(a) * rr - ti * 1.5;
                if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
            }
            c.closePath(); c.fill();
        });
        c.fillStyle = '#6ee7b7'; c.beginPath(); c.arc(x - 3, y - 3, Math.max(3, r * 0.1), 0, Math.PI * 2); c.fill();
        c.restore(); return;
    }
    if (style === 'peach') {
        // Cây đào rừng trơ cành (Gnarled bare winter branches + tiny muted buds fitting military palette)
        const seed = (x * 17 + y * 13) % 6.28;
        // Subtle bare root & shadow base
        c.fillStyle = 'rgba(20, 18, 14, 0.35)';
        c.beginPath(); c.arc(x + 4, y + 5, r * 0.55, 0, Math.PI * 2); c.fill();
        // Gnarled central trunk knot
        c.fillStyle = '#33241b'; c.strokeStyle = '#1c140e'; c.lineWidth = 1.6;
        c.beginPath(); c.arc(x, y, Math.max(4, r * 0.16), 0, Math.PI * 2); c.fill(); c.stroke();
        // Primary & secondary crooked bare branches
        c.lineCap = 'round';
        const branches = 6;
        for (let b = 0; b < branches; b++) {
            const ba = seed + (b / branches) * Math.PI * 2 + ((b % 2) ? 0.15 : -0.12);
            const len1 = r * (0.48 + (b % 3) * 0.08);
            const mx = x + Math.cos(ba) * len1;
            const my = y + Math.sin(ba) * len1;
            c.strokeStyle = '#3b291f'; c.lineWidth = Math.max(2.2, r * 0.075);
            c.beginPath(); c.moveTo(x, y); c.lineTo(mx, my); c.stroke();
            // Forked outer twigs
            [-0.42, 0.38].forEach((fork, fi) => {
                const ta = ba + fork;
                const len2 = r * (0.34 + (fi * 0.08));
                const tx = mx + Math.cos(ta) * len2;
                const ty = my + Math.sin(ta) * len2;
                c.strokeStyle = '#523b2d'; c.lineWidth = Math.max(1.2, r * 0.038);
                c.beginPath(); c.moveTo(mx, my); c.lineTo(tx, ty); c.stroke();
                // Tiny muted dusty-rose peach buds on twig tips (subtle, blends with tactical terrain)
                c.fillStyle = (b + fi) % 2 === 0 ? '#c9939e' : '#b87d8a';
                c.beginPath(); c.arc(tx, ty, 2.2, 0, Math.PI * 2); c.fill();
                c.beginPath(); c.arc((mx + tx) * 0.55, (my + ty) * 0.55, 1.7, 0, Math.PI * 2); c.fill();
            });
        }
        c.restore(); return;
    }
    if (style === 'crates') {
        const s = r * 1.5;
        c.fillStyle = '#6b5236'; c.fillRect(x - s / 2, y - s / 2, s, s);
        c.strokeStyle = '#1f160d'; c.lineWidth = 2.4; c.strokeRect(x - s / 2, y - s / 2, s, s);
        // Wood plank slats & diagonal brace
        c.strokeStyle = '#3d2c1b'; c.lineWidth = 1.4;
        c.beginPath();
        c.moveTo(x - s / 2, y - s / 6); c.lineTo(x + s / 2, y - s / 6);
        c.moveTo(x - s / 2, y + s / 6); c.lineTo(x + s / 2, y + s / 6);
        c.moveTo(x - s / 2 + 3, y - s / 2 + 3); c.lineTo(x + s / 2 - 3, y + s / 2 - 3);
        c.stroke();
        c.fillStyle = 'rgba(255,235,195,0.16)'; c.fillRect(x - s / 2 + 2, y - s / 2 + 2, s - 4, s * 0.28);
        c.restore(); return;
    }

    let c0 = '#0f1c0e', c1 = '#1f3a1a', c2 = '#345e27', c3 = '#558435', c4 = '#84ad4c';
    if (style === 'darkbush') { c0 = '#07120f'; c1 = '#10241d'; c2 = '#1b3a2e'; c3 = '#295443'; c4 = '#3e735c'; }
    else if (style === 'snowrock') { c0 = '#1e293b'; c1 = '#475569'; c2 = '#64748b'; c3 = '#cbd5e1'; c4 = '#f8fafc'; }
    else if (style === 'snowtree') { c0 = '#0f221f'; c1 = '#1c3b35'; c2 = '#2e594f'; c3 = '#94a3b8'; c4 = '#f1f5f9'; }
    else if (style === 'hedge') { c0 = '#0e2413'; c1 = '#193d21'; c2 = '#285c32'; c3 = '#3d7d47'; c4 = '#62a365'; }

    // Outer ink silhouette & deep foliage clusters
    const seed = (x * 13 + y * 7) % 6.28;
    c.fillStyle = c0;
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + seed;
        c.beginPath(); c.arc(x + Math.cos(a) * r * 0.36, y + Math.sin(a) * r * 0.36, r * 0.66, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = c1;
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + seed;
        c.beginPath(); c.arc(x + Math.cos(a) * r * 0.34, y + Math.sin(a) * r * 0.34, r * 0.59, 0, Math.PI * 2); c.fill();
    }
    // Mid lush leaf clusters
    c.fillStyle = c2;
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + seed + 0.45;
        c.beginPath(); c.arc(x + Math.cos(a) * r * 0.32 - 2, y + Math.sin(a) * r * 0.32 - 2, r * 0.48, 0, Math.PI * 2); c.fill();
    }
    // Sunlit top-left foliage canopy
    c.fillStyle = c3;
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + seed + 0.9;
        c.beginPath(); c.arc(x + Math.cos(a) * r * 0.24 - r * 0.12, y + Math.sin(a) * r * 0.24 - r * 0.14, r * 0.36, 0, Math.PI * 2); c.fill();
    }
    // Bright crown highlight
    c.fillStyle = c4;
    c.beginPath(); c.arc(x - r * 0.18, y - r * 0.2, r * 0.26, 0, Math.PI * 2); c.fill();

    // Radiating tropical palm fronds on larger jungle/island canopies!
    if ((style === 'bush' || !style) && r >= 34 && Math.floor(x + y) % 3 !== 0) {
        const fronds = 7;
        for (let f = 0; f < fronds; f++) {
            const ang = seed + (f / fronds) * Math.PI * 2;
            c.save(); c.translate(x - r * 0.06, y - r * 0.06); c.rotate(ang);
            c.fillStyle = f % 2 === 0 ? '#5c8c38' : '#3f6e27';
            c.strokeStyle = '#12240d'; c.lineWidth = 1.2;
            c.beginPath();
            c.moveTo(0, 0);
            c.quadraticCurveTo(r * 0.46, -r * 0.22, r * 0.92, 0);
            c.quadraticCurveTo(r * 0.46, r * 0.22, 0, 0);
            c.fill(); c.stroke();
            // Central palm rib highlight
            c.strokeStyle = 'rgba(182, 222, 114, 0.55)'; c.lineWidth = 1;
            c.beginPath(); c.moveTo(2, 0); c.lineTo(r * 0.78, 0); c.stroke();
            c.restore();
        }
    }
    c.restore();
}
