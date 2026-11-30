# Bản sửa 05 — làm trực tiếp trên app thật (giữ nguyên giao diện)

Mọi thay đổi nằm trong `index.html`. Không đụng nền, màu, font.

## Tình trạng 6 việc
| # | Việc | Trạng thái |
|---|------|-----------|
| 1 | Nhạc chạy từ page 2 khi bấm "Nín thở và buông tay" | App có sẵn (hàm activateFromPage1). Chỉ cần bỏ file nhạc vào public/music/ |
| 2 | Ảnh, văn bản, tag từng nhân vật | App có sẵn (mảng CHARACTERS). Điền img, lore, tags |
| 3 | Firebase (tim, lượt chat, hồi âm) | App có sẵn (Firestore REST). Cần điền .env.local + dán firestore.rules |
| 4 | Mục lục thêm angst, slowburn, agegap, toxic, cảnh sát | XONG: mục lục 25 -> 30 thẻ, thêm nhóm "Cảm xúc & Mô-típ" |
| 5 | Xóa bộ lọc | App có nút ✕ sẵn; đã thêm chữ "Xóa bộ lọc" cho dễ thấy |
| 6 | Chọn 2 link khi bấm "Trò chuyện" | XONG: thêm chatUrl2 + hộp chọn |
| + | Thêm nhân vật Dekisugi Hidetoshi | XONG (tag Doraemon, TXVT, BG, NYC) |

## Thêm nhạc
1. Bỏ file vào `public/music/`, ví dụ `bai-8.m4a`.
2. Trong index.html, mảng `GLOBAL_PLAYLIST`, thêm 1 dòng:
   { id: "ten-khong-dau", title: "Tên bài", src: "music/bai-8.m4a", synthMode: "deep-minor" },
   (synthMode chọn 1 trong: deep-minor, abyss-bell, red-rain, coral-chime — là giai điệu dự phòng khi thiếu file)

## Thêm nhân vật
Trong mảng `CHARACTERS`, copy 1 khối nhân vật cũ (vd Dekisugi ở cuối), đổi: id (không trùng, không dấu), name, img ("images/ten.webp" rồi bỏ ảnh vào public/images/), tags (phải trùng đúng chữ trong TAG_GROUPS), lore (ngăn đoạn bằng dòng trống, viết \n\n), chatUrl, chatUrl2.
Nhớ dấu phẩy giữa các khối. Đừng đổi id sau khi đã có tim/hồi âm trên Firebase.

## Hai link trò chuyện
- Có cả chatUrl và chatUrl2: bấm "Trò chuyện" hiện hộp chọn 2 bên.
- Chỉ chatUrl: mở thẳng. Để chatUrl2 là "" .
- Đổi tên web thứ 2: mảng `CHAT_PLATFORMS` (dòng "Nền tảng chat thứ 2").

## Firebase
1. Tạo .env.local từ .env.example, điền VITE_FIREBASE_PROJECT_ID và VITE_FIREBASE_API_KEY.
2. Firebase console > Firestore Database > Rules: dán nội dung file firestore.rules > Publish.
3. Chưa cấu hình thì app tự lưu tạm bằng localStorage, không lỗi.

## package.json
Đã bỏ dòng "esbuild" (gây lỗi ERESOLVE khi npm install).
Đã bỏ thư mục .aistudio (ảnh chụp nháp của AI Studio) cho zip nhẹ; app không dùng.
