# 🎯 CHIẾN DỊCH BÓNG MA (Operation Phantom)

Game chiến thuật đặc nhiệm 2D góc nhìn từ trên xuống (**Real-Time with Tactical Pause**) lấy cảm hứng từ *Door Kickers 2*, *Commandos* và *Shadow Tactics*. Chạy trực tiếp trên trình duyệt (Desktop, iPad & Mobile), chỉ gồm một tệp HTML5 Canvas duy nhất — không cần backend hay bước build.

![Demo Chiến Dịch Bóng Ma](./demo.png)

## ✨ Tính Năng Nổi Bật

* **41 Chiến Dịch Quy Mô Mở Rộng Liên Tục (OP-00 → OP-40)**: Từ Trại Huấn Luyện cơ bản (`1400×900`) cho tới các siêu chiến trường rộng tới **`8800×5400`** với gần 200 quân địch, 9 tổ hợp phòng không S-300VM/Buk, Sương mù chiến tranh (Fog of War), tác chiến ban đêm, đổ bộ đường biển và các chiến dịch lịch sử & hư cấu kịch tính.

* **Bản Đồ Radar Điểm Nóng Toàn Cầu HD**: Menu chiến dịch tích hợp bản đồ radar vector độ nét cao, hiển thị các vùng nóng nguy hiểm (**Nga, Iran, Triều Tiên, Biển Đông, Venezuela**), hỗ trợ **Zoom 100%–400% & kéo 2 ngón Trackpad** đồng nhất với cơ chế trong game, chia **5 Tab Chiến Trường** (kèm bộ đếm hoàn thành, lọc chế độ, tìm kiếm nhanh & sắp xếp Dễ → Khó).

* **Hỏa Lực Hiện Đại & Không Quân Tàng Hình**:

  * **Dòng súng trường STV-025 / STV-215 / STV-380** tích hợp **súng phóng lựu kẹp nòng 40mm SPL-40 (`[U]`)** tầm bắn 410m, tiếp đạn trực tiếp từ Tổ Tải Đạn.

  * **Chi viện không quân tàng hình cao cấp** (gọi từ kho hoặc mua trực tiếp bằng `$` ngay giữa trận): **F-35 Lightning II** (chỉ 15% bị SAM chặn, thả 3 bom lượn JDAM), **F-22 Raptor** (10% bị SAM chặn, diệt J-20/UAV địch/SAM) và **B-2 Spirit** (5% bị SAM chặn, rải thảm 14 bom hạng nặng), bên cạnh UAV Trinh Sát, Pháo Binh và Su-30/Su-22 CAS.

  * **Công sự & khí tài tương tác**: **Ụ súng máy 12.7mm cố định** (giáp lá chắn 45%, xuyên giáp 640m), **Cọc chống đổ bộ**, **Xuồng cao tốc điều khiển (`[7]`/`[8]`)**, **Chiến hào gấp khúc chữ chi 90°** chuẩn quân sự, cùng **Trạm Radar (`📡`)** & **Trạm Thông Tin Liên Lạc (`📻`)** trên mọi căn cứ.

* **AI Địch Thông Minh & Chiến Thuật Thực Tế**:

  * **Tìm đường A\* vòng cầu & vượt sông**: Địch tự động tìm đường qua cầu hoặc vòng vật cản (và lội sông khi không có cầu), kết hợp bắn chế áp tầm xa qua sông thay vì đứng kẹt.

  * **Bị thương ngoài tầm nhìn → Tìm chỗ trốn & Gọi chi viện**: Bộ binh địch trúng đạn chưa chết mà không thấy người bắn sẽ lao vào bụi rậm, sau tường hoặc trong nhà gần nhất và đếm ngược **3.4 giây (`📡 CHI VIỆN`)** để gọi đồng đội, tiếp viện & UAV/Chó Robot — tạo cửa sổ chiến thuật để người chơi kết liễu hoặc dùng EMP phá sóng.

  * **Phản trinh sát theo hướng bắn**: Địch chỉ định vị điểm bắn và triển khai UAV trinh sát / Chó Robot sau nhiều phát đạn chế áp hướng thẳng về phía chúng (bắn sang hướng khác không làm địch phản ứng phi thực tế).

* **Giao Diện 3 Khay Gọn Gàng & Tối Ưu Mobile / iPad**:

  * Nút **1 chạm `👁 Ẩn Nấp / 🎯 Bắn` (`[E]`)** và **`🔥 Bắn tự do` (`[Q]` độc lập)** ngay trên thanh chính, kèm **3 khay pop-up (`⚔️ Hành động`, `💣 Vũ khí`, `📡 Hỗ trợ`)**.

  * Bong bóng gợi ý tình huống thông minh (Leo tường, Phá nóc, Nhặt súng, Vào ụ 12.7mm, Ném EMP/Lựu đạn), tooltip khi rê chuột / nhấn giữ trên cảm ứng, cùng bố cục xoay ngang tối ưu ngón cái cho điện thoại & iPad.

## 👥 Đội Hình Đặc Nhiệm

| Phím | Vị trí | Vai trò chính | Kỹ năng (`F`) | 
| ----- | ----- | ----- | ----- | 
| **`1`** | **CHỈ HUY** | Đội trưởng cân bằng (STV-380 + 40mm SPL-40), hạ gục lén cả Lính Giáp Nặng từ phía sau | **Mồi nhử**: Ném vật gây tiếng động dụ địch rời vị trí | 
| **`2`** | **BẮN TỈA** | Xạ thủ tầm xa, mạnh hơn khi đứng trên Điểm cao / Nóc nhà | **Bắn tỉa xuyên giáp**: Diệt địch, Camera & Thùng nổ từ xa | 
| **`3`** | **CÔNG BINH** | Chuyên phá tường yếu, đặt mìn mục tiêu & cắt trạm biến áp / cầu dao | **Đặt C4**: Phá `Tường yếu [C4]` và mục tiêu chiến dịch | 
| **`4`** | **LIÊN LẠC** | Tác chiến điện tử, hack hệ thống phòng không & liên lạc nhanh | **Xung nhiễu EMP**: Vô hiệu hóa Camera, Laser, Chó Robot & sóng gọi chi viện 12s | 
| **`5`** | **QUÂN Y** | Chạy nhanh nhất đội, giải cứu / áp giải Yếu nhân nhanh gấp 2.5 lần | **Hồi máu**: Hồi `+65 HP` diện rộng trong bán kính 140m | 
| **`6`** | **ĐỘT KÍCH** *(Phòng thủ)* | Hỏa lực cơ động tuyến đầu | **Xung kích**: Hồi `+30 HP` & bắn loạt trúng 3 địch gần nhất | 
| **`7`** | **XẠ THỦ 2** *(Phòng thủ)* | Xạ thủ hậu tuyến khóa hướng đổ bộ | **Bắn tỉa xuyên giáp**: Diệt Cảm tử, AT & Thùng nổ từ xa | 
| **`8`** | **ĐẠI LIÊN** *(Phòng thủ)* | Trung liên tốc độ bắn cực cao, 185 HP | **Áp chế**: Xả bão đạn trúng tới 5 địch trong 280m | 
| **`9`** | **CÔNG BINH 2 / TỔ TẢI ĐẠN** *(Phòng thủ)* | Chặn cửa ngõ phòng tuyến, tiếp đạn 40mm & ụ 12.7mm | **Đặt C4 / Tiếp đạn**: Phá công trình hoặc tiếp đạn cho đồng đội & ụ súng | 
| **`0`** / **`7`–`8`** | **XE BỌC THÉP / XUỒNG CAO TỐC** *(Map đặc biệt)* | Xe bọc thép 650 HP pháo 30mm hoặc Xuồng đổ bộ áp sát cầu cảng | **Tên lửa AT / Đổ quân**: Diệt thiết giáp địch hoặc chở đặc nhiệm vượt biển | 

## 🎮 Hướng Dẫn Điều Khiển

### Chuột & Trackpad

* **Click trái vào bản đồ**: Di chuyển đặc nhiệm đang chọn tới điểm mới (tự động tìm đường A\*).

* **`Shift + Click trái`**: Nối thêm điểm dừng vào lộ trình hiện tại.

* **Click trái vào địch hoặc Camera**: Thêm / bỏ khỏi hàng chờ ưu tiên bắn (`#1 → #2 → #3`).

* **Kéo chuột phải** hoặc **Vuốt 2 ngón trên Trackpad**: Di chuyển khung hình (Pan camera — dùng giống nhau cả trong game lẫn bản đồ radar menu).

* **Lăn con lăn chuột** hoặc **Chụm/mở 2 ngón trên Trackpad**: Phóng to / thu nhỏ bản đồ (Zoom).

### Phím Tắt

* **`Space`**: Tạm dừng chiến thuật (Planning Mode) / Tiếp tục.

* **`1` – `9`, `0`**: Chọn nhanh đặc nhiệm / Xe Bọc Thép / Xuồng đổ bộ.

* **`E`**: Chuyển nhanh chế độ **`👁 Ẩn Nấp`** ↔ **`🎯 Bắn`**.

* **`Q`**: **`🔥 Bắn tự do`** độc lập *(bấm lần 1 để chọn hướng bắn chế áp, bấm lần 2 để hủy)*.

* **`U`**: Bắn lựu đạn kẹp nòng **40mm SPL-40**.

* **`F`**: Kích hoạt kỹ năng riêng của đặc nhiệm (`Esc` hoặc `✕ HỦY` để hủy ngắm).

* **`B`**: Công kênh leo tường *(cần đồng đội hỗ trợ)* hoặc Phá nóc nhà tuột xuống.

* **`G` / `Y`**: Ném **Lựu đạn nổ** / **Lựu đạn EMP**.

* **`R` / `T`**: Nhặt súng địch rơi / Đổi qua lại giữa 2 khẩu súng.

* **`Z` / `X` / `V`**: Gọi **UAV Trinh Sát** / **Pháo Binh** / **Không Kích (Su-30, F-35, F-22, B-2)**.

* **`H`**: Thu gọn / mở rộng thanh điều khiển dưới.

## 🗺️ Danh Sách 41 Chiến Dịch (OP-00 → OP-40)

### 🎓 Huấn Luyện & Cơ Bản (10 màn)

* **OP-00**: Trại Huấn Luyện *(Hướng dẫn cơ bản)*

* **OP-01, OP-03, OP-04, OP-07 → OP-11, OP-20**: Chiến Dịch Rừng Sâu • Chiến Dịch Băng Giá • Cảng Đen • Pháo Đài Đen • Thung Lũng Suối Đỏ • Bản Làng Sương Mù • Đỉnh Cao Hoàng Hôn • Bình Minh Bán Đảo • Gọng Kìm Hai Hướng (A & B)

### 🌍 Châu Âu & Toàn Cầu (8 màn)

* **OP-12, OP-16, OP-18**: Mùa Đông Taiga • Bão Tố Nhà Trắng • Đồn Biên Phòng Belarus-223 *(Phòng thủ 3/5/7 phút)*

* **OP-22 & OP-23**: Antonov 2022: Đổ Bộ Từ Belarus & Phòng Thủ Sân Bay Hostomel

* **OP-28**: Cape Canaveral — Giải Cứu Trung Tâm Vũ Trụ *(3 nội gián ẩn mình)*

* **OP-32**: Pristina 1999 — Chiến Dịch Sân Bay Slatina (`5000×3200`)

* **OP-40 — ĐÊM KHÔNG ĐIỆN CARACAS: BẮT GIỮ TỔNG THỐNG VENEZUELA** (`8800×5400`, **Rộng & Khó nhất game**): Tác chiến đêm 3 giai đoạn liên hoàn với **191 quân địch & 9 tổ hợp S-300VM / Buk-M2E** — (1) Công binh cắt điện 2 Trạm Biến Áp đánh sập lưới điện cả thủ đô Caracas, (2) Gây nhiễu hệ thống phòng không S-300VM & Trung tâm Liên lạc, (3) Đột kích Dinh Miraflores bắt giữ Tổng Thống và áp giải ra điểm tập kết trực thăng **LZ Đỉnh Ávila**.

### 🏜️ Trung Đông & Sa Mạc (6 màn)

* **OP-02, OP-05, OP-06, OP-13**: Bóng Đêm Abbottabad • Chiến Dịch Argo Zero • Bão Cát Kandahar • Eagle CSAR: Giải Cứu Phi Công

* **OP-19**: Căn Cứ Trung Đông Al-Asad *(Phòng thủ trước Cảm tử, RPG & Cảnh sát nội gián)*

* **OP-36 — Bão Sa Mạc Zagros (Iran)** (`7600×4600`): Giải cứu 2 phi công & thu hồi Hộp đen giữa cao nguyên sa mạc Iran với hơn 110 tay súng dân quân, 14 bọc thép & 6 SAM.

### 🇻🇳 Lịch Sử & Đông Nam Á (7 màn)

* **OP-14, OP-21, OP-24, OP-26**: Chiến Tuyến Biên Cương • Phá Radar Phản Pháo PLB • Đội X Làm Nhiệm Vụ Quốc Tế • Công Viên X

* **OP-25**: U-Tapao 1972 — Đánh Bom Pháo Đài Bay B-52 (`3000×1850`)

* **OP-37 — Ivory Coast (21/11/1970): Tập Kích Trại Sơn Tây** (`7800×4800`): Tái hiện chiến dịch đêm giải cứu phi công bên sông Con với 6 SAM-2 & 130 quân địch.

* **OP-38 — APEC Phuket 2027** (`8000×5000`, *Hư cấu*): Chống khủng bố giải cứu 4 yếu nhân APEC tại bến du thuyền, resort 5 sao & Quảng trường Hội nghị Phuket.

### 🌊 Biển Đông & Hải Đảo (10 màn)

* **OP-15, OP-17**: Đổ Bộ Đảo Lửa • Phòng Thủ Đảo Ngọc

* **OP-27, OP-29 → OP-31, OP-33, OP-34**: Chuỗi Chiến Dịch Đảo San Hô **A2 → A7** (`4000×2500` → `6000×4000`) — đánh chìm tàu sân bay, cano tuần tra & pháo đài hải đăng.

* **OP-35 — Chiến Dịch A8: Phòng Thủ Đảo 2 Mặt Trận Bắc–Nam** (`7200×4400`): 15 ụ súng máy 12.7mm cố định, 20 bãi cọc chống đổ bộ, sơ tán & bảo vệ 6 Yếu nhân (cán bộ, giáo viên, học sinh) ra bãi trực thăng Đông.

* **OP-39 — Sóng Thần Nam Hải: Đánh Chiếm Quân Cảng Hạm Đội Nam Hải PLB** (`8400×5200`, *Hư cấu*): Điều khiển 2 xuồng cao tốc `[7]`/`[8]` đột kích 4 cầu cảng nước sâu, phá hầm tàu ngầm hạt nhân, 6 tiêm kích J-20, hack YJ-21 đánh chìm tàu sân bay kỳ hạm & treo cờ VNA trên Bộ Tư Lệnh PLB.

## 🚀 Hướng Dẫn Deploy Nhanh

Gói triển khai là ứng dụng web tĩnh thuần HTML5/Canvas + Tailwind CDN — không cần cài Node.js hay bước build.

### Cấu trúc thư mục

```
chien-dich-bong-ma/
├── index.html      # Toàn bộ mã nguồn game (single-file)
├── README.md       # Tài liệu hướng dẫn chơi & deploy
├── demo.png        # Ảnh minh họa hiển thị trong README
└── .nojekyll       # Tắt Jekyll khi deploy lên GitHub Pages

```

### Cách 1: GitHub Pages (Miễn phí)

1. Đẩy toàn bộ thư mục lên repository GitHub.

2. Vào **Settings → Pages → Build and deployment**.

3. Chọn **Source: Deploy from a branch**, nhánh **`main`**, thư mục **`/ (root)`** rồi nhấn **Save**.

4. Chờ \~1 phút để truy cập tại `https://<username>.github.io/<repo-name>/`.

### Cách 2: Netlify / Cloudflare Pages / Vercel (Kéo-thả 10 giây)

* **Netlify Drop**: Kéo thả trực tiếp thư mục vào [app.netlify.com/drop](https://app.netlify.com/drop).

* **Vercel / Cloudflare Pages**: Kết nối repo GitHub, để trống Build Command, đặt Output Directory là `.` rồi bấm **Deploy**.

### Chạy thử trên máy cá nhân (Local)

Mở trực tiếp `index.html` bằng trình duyệt, hoặc chạy server tĩnh:

```
python3 -m http.server 8080
# Sau đó mở http://localhost:8080

```

## 📬 Liên Hệ

* **TikTok**: [@misasef23](https://www.tiktok.com/@misasef23)

* **GitHub**: [misasef23-eng](https://github.com/misasef23-eng)