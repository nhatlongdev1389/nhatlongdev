# Nhất Long Photographer — Nature Photography Blog

Website blog nhiếp ảnh thiên nhiên tĩnh, dùng HTML/CSS/JavaScript thuần và tương thích GitHub Pages.

## Cấu trúc

```text
.
├── index.html
├── journal.html
├── post.html
├── gallery.html
├── about.html
├── donate.html
├── css/style.css
├── js/posts.js
├── js/main.js
├── js/donate.js
├── assets/images/
└── README.md
```

## Quản lý bài viết

Mở `js/posts.js` và chỉnh sửa mảng `posts`. Mỗi bài viết có cấu trúc:

```js
{
  id: 11,
  title: "Tên tác phẩm",
  image: "assets/images/photo-06.jpg",
  caption: "Caption do bạn tự viết",
  story: "Câu chuyện về bức ảnh",
  location: "Địa điểm chụp",
  date: "2026-12-10",
  mapLink: "",
  camera: "Tên máy ảnh",
  lens: "Tên ống kính",
  iso: "100",
  aperture: "f/2.8",
  shutterSpeed: "1/250s",
  featured: true
}
```

- Thêm bài: thêm object mới vào cuối mảng với `id` duy nhất.
- Sửa bài: chỉnh trực tiếp các trường tương ứng.
- Xóa bài: xóa object khỏi mảng.
- `featured: true` đưa bài vào khu vực Featured Stories.
- Để trống `mapLink` sẽ tự ẩn nút Google Maps. Chỉ nhập URL Google Maps do bạn tự cung cấp.
- Để trống thông số máy ảnh sẽ tự ẩn trường đó.
- Khi thêm bài, Journal và Gallery tự cập nhật.

## Quản lý ảnh

1. Sao chép ảnh cá nhân vào `assets/images/`.
2. Đặt đường dẫn tương đối trong `posts.js`, ví dụ `assets/images/photo-06.jpg`.
3. Dùng ảnh JPG/WebP chất lượng tốt, khuyến nghị chiều rộng 1600–2400 px.
4. Thay ảnh đại diện tác giả bằng cách ghi đè `assets/images/author.svg` hoặc đổi đường dẫn trong `about.html`.

Các tác phẩm mới nằm trong `assets/images/r1.jpg` đến `r5.jpg` và được khai báo theo đúng thứ tự trong `js/posts.js`.

## Quản lý trang Donate

Mở `js/donate.js` và chỉnh cấu hình trong object `donateConfig`:

- `bankName`: tên ngân hàng.
- `accountName`: tên chủ tài khoản.
- `accountNumber`: số tài khoản; nút Copy tự hiện khi trường này có dữ liệu.
- `transferDescription`: nội dung chuyển khoản.
- `paymentUrl`: đường dẫn thanh toán do bạn tự cung cấp; nút Support My Work chỉ hiện khi trường này có dữ liệu.

Đặt mã QR của bạn tại `assets/images/qrcode.jpg`. Khi file chưa tồn tại, trang sẽ tự hiển thị trạng thái “QR Code Coming Soon”.

## Chạy local

Mở thư mục bằng VS Code và dùng Live Server hoặc chạy một HTTP server bất kỳ:

```powershell
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`.

## Triển khai GitHub Pages

1. Tạo repository trên GitHub và đưa toàn bộ nội dung này lên nhánh `main`.
2. Mở **Settings → Pages**.
3. Trong **Build and deployment**, chọn **Deploy from a branch**.
4. Chọn nhánh `main` và thư mục `/ (root)`.
5. Lưu và đợi GitHub Pages hoàn tất triển khai.

Tất cả liên kết và tài nguyên đều dùng đường dẫn tương đối, nên website hoạt động trong repository con trên GitHub Pages. Không cần build hoặc cấu hình thêm.

## Kiểm tra

- Mở từng trang: Home, Journal, chi tiết bài viết, Gallery, About và Donate.
- Kiểm tra Lightbox bằng click ảnh; đóng bằng nút Close hoặc phím Escape.
- Kiểm tra nút Copy sau khi bổ sung số tài khoản.
- Kiểm tra menu mobile và layout ở kích thước nhỏ.
- Kiểm tra console trình duyệt để đảm bảo không có lỗi tài nguyên.

## Bản bảo mật (secure)

- JS đã được làm rối (obfuscate), CSS/HTML đã nén; cấu trúc thư mục giữ nguyên, chỉ thêm `assets/fonts/` (font tự host).
- Đã thêm Content-Security-Policy, chặn chuột phải / bôi đen / kéo ảnh / Ctrl+U, Ctrl+S, F12 / in trang / nhúng iframe.
- Muốn sửa bài viết hoặc số tài khoản: dùng bản nguồn `nhatlongdev-ban-nguon-de-chinh-sua`, sửa xong build lại.
- Lưu ý: bảo vệ phía trình duyệt chỉ để cản trở, không thể ngăn tuyệt đối việc sao chép.
