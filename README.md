# Cuộc Sống Diệu Kỳ

Blog chia sẻ về cuộc sống, làm bằng [Astro](https://astro.build). Website là các trang tĩnh: không cần máy chủ riêng hay cơ sở dữ liệu.

## Chạy trên máy

Cần Node.js 22.23.4 trở lên.

```bash
npm install
```

```bash
npm run dev
```

Mở http://localhost:4321. Các lệnh khác:

| Lệnh | Việc |
|---|---|
| `npm run build` | Kiểm tra kiểu dữ liệu và tạo bản chính thức trong `dist/` |
| `npm run preview` | Xem thử bản trong `dist/` |
| `npm test` | Kiểm tra phần tìm kiếm không dấu và thời gian đọc |

## Việc cần làm trước khi đưa lên mạng

1. Đặt các biến bên dưới.
2. Thay 6 bài mẫu trong `src/content/bai-viet/`. Xem `docs/DANG-BAI.md`.
3. Viết phần "Người viết" trong `src/pages/gioi-thieu.astro`.

| Biến | Bắt buộc | Ý nghĩa |
|---|---|---|
| `SITE_URL` | Có | Địa chỉ thật, ví dụ `https://ten-mien.vn`. Dùng cho sitemap, RSS, link chia sẻ |
| `PUBLIC_CONTACT_ENDPOINT` | Có, nếu muốn nhận tin | Địa chỉ nhận biểu mẫu, ví dụ `https://formspree.io/f/xxxx` |
| `PUBLIC_CONTACT_EMAIL` | Không | Email hiện ở trang Liên hệ |

Trên máy: chép `.env.example` thành `.env` rồi điền. Trên dịch vụ lưu trữ: điền ở mục Environment Variables. Các biến này nằm trong trang web công khai, **không đặt mật khẩu hay khóa bí mật vào đây**. Đổi biến xong phải build lại.

## Triển khai

Đưa mã nguồn lên GitHub, rồi kết nối kho đó với một dịch vụ:

| | Lệnh build | Thư mục xuất |
|---|---|---|
| Vercel | `npm run build` | `dist` |
| Netlify | `npm run build` | `dist` |
| Cloudflare Pages | `npm run build` | `dist` |

Mỗi lần kho có thay đổi, website tự cập nhật. Tiêu đề bảo mật và bộ nhớ đệm đã cấu hình trong `vercel.json` (Vercel) và `public/_headers` (Netlify, Cloudflare).

## Cấu trúc

```
src/config.ts              tên, mô tả, 5 chủ đề và màu
src/content/bai-viet/      bài viết Markdown
src/content.config.ts      quy định các trường của bài viết
src/components/            các component
src/layouts/Layout.astro   khung chung và thẻ SEO
src/lib/                   xử lý chữ, lấy bài, hình minh họa
src/pages/                 các trang
src/styles/global.css      màu, chữ, kiểu dùng chung
```

Tài liệu: [Component](docs/COMPONENTS.md), [Tính năng](docs/TINH-NANG.md), [Đăng bài](docs/DANG-BAI.md).
