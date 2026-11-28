# 🎯 CHIẾN DỊCH BÓNG MA (Operation Phantom)

Game chiến thuật đặc nhiệm 2D góc nhìn từ trên xuống (**Real-Time with Tactical Pause**) lấy cảm hứng từ *Door Kickers 2*, *Commandos* và *Shadow Tactics*. Chạy trực tiếp trên trình duyệt (Desktop & Mobile/iPhone), không cần backend hay build phức tạp.

![Demo Chiến Dịch Bóng Ma](./demo.png)

## ✨ Tính Năng Nổi Bật

* **21 Chiến Dịch Đa Dạng (OP-00 → OP-20)**: Từ Trại Huấn Luyện, đột kích rừng sâu, giải cứu con tin ban đêm, đột nhập Nhà Trắng, chiến tuyến cơ giới, đổ bộ đảo cho đến **Chế độ Phòng Thủ** quy mô lớn.

* **Chế Độ Phòng Thủ Tối Đa 9 Đặc Nhiệm**: Triển khai đội hình mở rộng tới 9 chiến sĩ (cùng Xe Bọc Thép chi viện ở một số map) để bảo vệ Yếu nhân hoặc cầm cự 3 / 5 / 7 phút chờ quân tiếp viện.

* **Đồ Họa Sa Bàn Quân Sự**: Địa hình đổ bóng xiên, tán rừng nhiều lớp có lá cọ, tường bê tông cắt lớp nội thất, bao cát xếp lớp, hàng rào kẽm gai xoắn, nhân vật và xe bọc thép chi tiết.

* **Chiến Thuật & Tương Tác Địa Hình Sâu**:

  * **Tìm đường A\* né tầm nhìn địch**: Nhân vật tự vòng qua vật cản và ưu tiên tránh nón tầm nhìn địch.

  * **Xếp hàng ưu tiên mục tiêu (`#1 → #2 → #3`)**: Click trực tiếp vào địch hoặc Camera an ninh để chọn thứ tự tiêu diệt, tránh bắn nhầm mục tiêu đang đứng trước mắt lính khác.

  * **AI địch định vị tiếng súng theo địa hình**: Bắn từ bụi cây địch cần nhiều phát hơn để định vị so với vùng trống trải, sau đó sẽ gọi đồng đội tới kiểm tra vị trí nghi ngờ.

  * **Bắn hỏng Camera an ninh**, phá thùng nhiên liệu nổ, cắt cầu dao điện vô hiệu hóa Laser, chui hầm bí mật, leo Điểm cao (+30% tầm bắn & +22% sát thương), bơi qua sông/biển sâu và cõng đồng đội hy sinh về điểm rút quân (`+$150` Thưởng Danh Dự).

* **Kho Vũ Khí & Chi Viện Hỏa Lực**: Nâng cấp vĩnh viễn bằng tiền thưởng chiến dịch (`credits` lưu trên `localStorage`) và gọi **UAV Trinh Sát**, **Pháo Binh**, **Không Kích A-10 CAS**.

## 👥 Đội Hình Đặc Nhiệm

| Phím | Vị trí | Vai trò chính | Kỹ năng (`F`) | 
| ----- | ----- | ----- | ----- | 
| **`1`** | **CHỈ HUY** | Đội trưởng cân bằng, hạ gục lén cả Lính Giáp Nặng từ phía sau | **Mồi nhử**: Ném vật gây tiếng động dụ địch rời vị trí | 
| **`2`** | **BẮN TỈA** | Xạ thủ tầm xa, mạnh hơn khi đứng trên Điểm cao | **Bắn tỉa xuyên giáp**: Diệt địch/Camera/Thùng nổ từ xa | 
| **`3`** | **CÔNG BINH** | Chuyên phá tường yếu, đặt mìn mục tiêu & cắt cầu dao | **Đặt C4**: Phá `Tường yếu [C4]` và mục tiêu chiến dịch | 
| **`4`** | **LIÊN LẠC** | Tác chiến điện tử, tăng tốc chi viện pháo/không kích | **Xung nhiễu EMP**: Vô hiệu hóa Camera, Laser & Sĩ quan điện đài 12s | 
| **`5`** | **QUÂN Y** | Chạy nhanh nhất đội, giải cứu con tin nhanh gấp 2.5 lần | **Hồi máu**: Hồi `+65 HP` cho đồng đội trong bán kính 140m | 
| **`6`** | **ĐỘT KÍCH** *(Phòng thủ)* | Hỏa lực cơ động tuyến đầu | **Xung kích**: Hồi `+30 HP` & bắn loạt trúng 3 địch gần nhất | 
| **`7`** | **XẠ THỦ 2** *(Phòng thủ)* | Xạ thủ hậu tuyến khóa hướng đổ bộ | **Bắn tỉa xuyên giáp**: Diệt Cảm tử, AT & Thùng nổ từ xa | 
| **`8`** | **ĐẠI LIÊN** *(Phòng thủ)* | Trung liên M249 tốc độ bắn cực cao, 185 HP | **Áp chế**: Xả bão đạn trúng tới 5 địch trong 280m | 
| **`9`** | **CÔNG BINH 2** *(Phòng thủ)* | Chặn cửa ngõ phòng tuyến | **Đặt C4**: Phá công trình hoặc đặt bẫy nổ diện rộng | 
| **`0`** / **`6`** | **XE BỌC THÉP** *(Map đặc biệt)* | Giáp nặng 650 HP, pháo tự động 30mm xuyên giáp | **Tên lửa AT**: Bắn tên lửa dẫn đường diệt xe bọc thép địch | 

## 🎮 Hướng Dẫn Điều Khiển

### Chuột & Trackpad

* **Click trái vào bản đồ**: Di chuyển ngay đặc nhiệm đang chọn tới điểm mới (tự thay lộ trình cũ).

* **`Shift + Click trái`**: Nối thêm điểm dừng vào lộ trình hiện tại.

* **Click trái vào địch hoặc Camera**: Thêm / bỏ khỏi hàng chờ ưu tiên bắn thường (`#1 → #2 → #3`).

* **Kéo chuột phải** hoặc **Vuốt 2 ngón trên Trackpad**: Di chuyển khung hình (Pan camera).

* **Lăn con lăn chuột** hoặc **Chụm/mở 2 ngón trên Trackpad**: Phóng to / thu nhỏ bản đồ (Zoom).

### Phím Tắt

* **`Space`**: Tạm dừng chiến thuật (Planning Mode) / Tiếp tục.

* **`1` – `9`, `0`**: Chọn nhanh đặc nhiệm / Xe Bọc Thép.

* **`Q` / `E`**: Chuyển trạng thái **Ẩn nấp (Stealth)** / **Khai hỏa (Fire)**.

* **`F`**: Kích hoạt kỹ năng đặc nhiệm (nhấn `Esc` hoặc nút `✕ HỦY` để hủy ngắm).

* **`G`**: Ném lựu đạn cá nhân (`2 quả` mỗi đặc nhiệm).

* **`Z` / `X` / `V`**: Gọi **UAV Trinh Sát** / **Pháo Binh** / **Không Kích A-10**.

* **`H`**: Thu gọn / mở rộng thanh điều khiển dưới (tiện trên màn hình nhỏ & điện thoại).

## 🗺️ Danh Sách 21 Chiến Dịch

### Chiến Dịch Đột Kích & Giải Cứu (OP-00 → OP-16)

* **OP-00**: Trại Huấn Luyện *(Hướng dẫn cơ bản)*

* **OP-01 → OP-05**: Chiến Dịch Rừng Sâu • Bóng Đêm Abbottabad • Chiến Dịch Băng Giá • Cảng Đen • Chiến Dịch Argo Zero

* **OP-06 → OP-10**: Bão Cát Kandahar • Pháo Đài Đen • Thung Lũng Suối Đỏ • Bản Làng Sương Mù • Đỉnh Cao Hoàng Hôn

* **OP-11 → OP-16**: Bình Minh Bán Đảo • Mùa Đông Taiga • Eagle CSAR: Giải Cứu Phi Công • Chiến Tuyến Biên Cương • Đổ Bộ Đảo Lửa • Bão Tố Nhà Trắng

### 🛡️ Chế Độ Phòng Thủ — Tối Đa 9 Đặc Nhiệm (OP-17 → OP-19)

* **OP-17 — Phòng Thủ Đảo Ngọc** (`2600×1600`): Đảo nhiệt đới lớn có núi Điểm cao, rừng rậm và Dinh thự trung tâm. Đẩy lùi 5 đợt đổ bộ từ tứ phía và ngăn địch bắt cóc **Yếu nhân**.

* **OP-18 — Đồn Biên Phòng Belarus-223** (`2400×1500`): Phòng thủ đồn biên giới giữa núi rừng trước phiến quân kéo tới không giới hạn. Chọn thời gian cầm cự **3 / 5 / 7 phút** trước khi xuất trận để nhân thưởng.

* **OP-20 — Gọng Kìm Hai Hướng (A & B) (`2400×1600`): Tác chiến 2 mũi tiến công từ Đồi B (Tây Bắc) và Núi Cao 1000m A (Tây Nam) — nghi binh kéo địch về phía Cầu Gỗ & Tháp Canh để cánh còn lại đột nhập Tòa nhà 25m×7.15m giải cứu Con tin, hủy Tài liệu mật & phá Kho vũ khí.
- **OP-19 — Căn Cứ Trung Đông Al-Asad** (`2400×1500`): Phòng thủ căn cứ quân sự sa mạc cùng Xe Bọc Thép `[0]` trước **Lính Ôm Bom Cảm Tử**, **Lính Chống Tăng RPG phá cửa/tường yếu** và **3 Cảnh sát địa phương nội gián** phản bội từ bên trong.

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

1. Giải nén gói deploy và đẩy toàn bộ thư mục lên một repository GitHub mới.

2. Vào **Settings → Pages → Build and deployment**.

3. Chọn **Source: Deploy from a branch**, nhánh **`main`**, thư mục **`/ (root)`** rồi nhấn **Save**.

4. Chờ \~1 phút để truy cập tại `https://<username>.github.io/<repo-name>/`.

### Cách 2: Netlify / Cloudflare Pages / Vercel (Kéo-thả 10 giây)

* **Netlify Drop**: Giải nén thư mục rồi kéo thả trực tiếp vào [app.netlify.com/drop](https://app.netlify.com/drop).

* **Vercel / Cloudflare Pages**: Kết nối repo GitHub, để trống Build Command, đặt Output Directory là `.` rồi bấm **Deploy**.

### Chạy thử trên máy cá nhân (Local)

Mở trực tiếp `index.html` bằng trình duyệt, hoặc chạy server tĩnh:

```
python3 -m http.server 8080
# Sau đó mở http://localhost:8080

```

---

## 📬 Liên Hệ

- **TikTok**: [@misasef23](https://www.tiktok.com/@misasef23)
- **GitHub**: [misasef23-eng](https://github.com/misasef23-eng)
