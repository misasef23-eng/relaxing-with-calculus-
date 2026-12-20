# Chiến Dịch Bóng Ma (Silent Breach) — Cấu Trúc Mã Nguồn Chuẩn

Dự án được tách từ file HTML đơn thành cấu trúc chuẩn **HTML / CSS / 12 module JavaScript** để dễ đọc, dễ chỉnh sửa trong VS Code và quản lý bằng Git. Không cần cài đặt bundler (`npm`/`webpack`).

## Cách chạy nhanh
- **Cách 1 (trực tiếp):** Mở file `index.html` bằng Chrome, Safari hoặc Edge.
- **Cách 2 (khuyên dùng khi sửa code):** Mở thư mục trong VS Code và chạy **Live Server**, hoặc chạy lệnh:
  ```bash
  python3 -m http.server 8080
  ```
  rồi truy cập `http://localhost:8080`.

## Cấu trúc thư mục
```text
chien-dich-bong-ma/
├── index.html                  # Khung giao diện HTML (HUD, Modal chọn màn, Kho vũ khí)
├── css/
│   └── style.css               # Toàn bộ CSS, theme ngụy trang K20, TB1 Hero & Mobile Eco Mode
└── js/
    ├── 01-config.js            # Độ khó (DIFFICULTIES), Kho vũ khí (WEAPON_CATALOG), Profile
    ├── 02-audio.js             # Hệ thống Âm Thanh Tác Chiến Đa Lớp (SoundEngine)
    ├── 03-operators.js         # 9 Đặc nhiệm, vũ khí mặc định & SVG chân dung
    ├── 04-missions.js          # 44 bản đồ (TUT-00, TB1 OP-00, OP-01..OP-42)
    ├── 05-state-and-loader.js  # State, Camera, Viewport Culling, Eco Mode, Đội hình WASD & loadMission()
    ├── 06-terrain-render.js    # Dựng địa hình tĩnh 2.5D offscreen (TB1, OP-37 Sơn Tây, 42 chiến dịch)
    ├── 07-simulation.js        # Vòng lặp update(dt), AI địch, di chuyển WASD, đạn, khói bụi, lửa cháy
    ├── 08-supports-skills.js   # Chi viện (UAV, Pháo binh, CAS, S-125), LAW/Tandem/Mìn/Cứu thương
    ├── 09-tb1-systems.js       # Hệ thống thao trường TB1 (5 xe thiết giáp, 4 ụ pháo Khu G, NPC, tập bắn)
    ├── 10-renderer.js          # Vòng lặp render(), ánh sáng cháy ban đêm, khói bụi & Sương mù
    ├── 11-input.js             # Chuột, Cảm ứng, Phím tắt PC (Cơ bản WASD & Nâng cao RTS)
    └── 12-ui-and-main.js       # Giao diện chọn màn, HUD, Bảng đội hình, gameLoop() & initApp()
```

## Mẹo tìm nhanh khi muốn sửa tính năng
- **Đổi thông số súng / sát thương / giá tiền:** `js/01-config.js` & `js/03-operators.js`
- **Chỉnh tiếng súng / pháo / vụ nổ:** `js/02-audio.js`
- **Thêm cây, công sự, mục tiêu cho TB1 hoặc các màn OP:** `js/04-missions.js` & `js/06-terrain-render.js`
- **Chỉnh cách di chuyển WASD, 5 đội hình hoặc AI địch:** `js/05-state-and-loader.js` & `js/07-simulation.js`
- **Chỉnh pháo Khu G bắn lần lượt, xe tăng TB1, tập bắn B41/RPK:** `js/09-tb1-systems.js`
- **Chỉnh ánh sáng ban đêm, hiệu ứng lửa/bụi:** `js/10-renderer.js`
