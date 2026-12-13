# QLTCCG – Quản lý đội xe máy thi công

Ứng dụng web một trang (React + htm, không cần build), dữ liệu lưu ở Firebase (Firestore + Authentication).
Chạy trên GitHub Pages: `https://<tài-khoản>.github.io/qltccg/`.

## Tệp
- `index.html` – toàn bộ ứng dụng.
- `firebase-config.js` – cấu hình dự án Firebase (không bí mật) và mã quản lý đầu tiên (`QLTCCG_BOOT`).
- `firestore.rules` – luật bảo mật, dán vào Firebase console > Firestore Database > Rules.
- `manifest.webmanifest`, `icon.svg` – để thêm ứng dụng ra màn hình chính điện thoại.

## Cài lần đầu
1. Tạo dự án Firebase, bật Firestore (asia-southeast1) và Authentication > Email/Password.
2. Dán nội dung `firestore.rules` vào tab Rules, bấm Publish.
3. Điền `firebase-config.js` bằng đoạn `firebaseConfig` của web app.
4. Bật GitHub Pages: Settings > Pages > Deploy from a branch > `main` / root.
5. Mở trang, đăng nhập bằng họ tên + mã quản lý đầu tiên, tạo mã PIN, chọn file sao lưu (.json) của bản cũ để nạp dữ liệu.

## Phân quyền
- Chưa đăng nhập: chỉ tra được tài khoản theo mã để đăng nhập, và gửi yêu cầu quên PIN.
- Nhân sự đang làm: đọc toàn bộ, ghi dữ liệu nhập hằng ngày.
- Quản lý: thêm quyền ghi nhân sự, lệnh điều động, đơn giá, duyệt, chốt sổ, đặt mã PIN.
- Mỗi lần quản lý đặt lại PIN là một tài khoản đăng nhập mới; phiên cũ của người đó tự đăng xuất.

## Kiểm thử
Thư mục `tests/`: `t_fb1.js` chạy trên Firebase Emulator (Firestore + Auth), các tệp `t_*.js` còn lại chạy với kho giả lập.
