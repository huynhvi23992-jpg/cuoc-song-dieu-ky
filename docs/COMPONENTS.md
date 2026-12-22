# Component

| Component | Việc | Thuộc tính | Dùng ở |
|---|---|---|---|
| `layouts/Layout` | Khung trang, SEO, dữ liệu có cấu trúc, tải trước font | `title`, `description`, `ogImage`, `article.date`, `noindex` | Mọi trang |
| `Header` | Thanh menu bên trái: logo, ô tìm nhanh, menu, chủ đề kèm số bài. Dưới 1080px thành thanh trên cùng | Không | Layout |
| `Footer` | Mô tả ngắn và link thông tin | Không | Layout |
| `Cover` | Ảnh bìa: dùng `image`, không có thì vẽ `art` | `post`, `sizes`, `priority` | PostCard, trang bài |
| `PostCard` | Thẻ bài viết | `post`, `large` (thẻ ngang cho bài nổi bật) | Trang chủ, danh sách, chủ đề, đọc tiếp |
| `TopicTag` | Nhãn chủ đề có màu | `topic` | PostCard, trang bài |
| `TopicGrid` | Dải 5 chủ đề, có số bài | `posts`, `heading` (`h2` hoặc `h3`) | Trang chủ, trang Chủ đề |
| `TopicChart` | Biểu đồ thanh số bài theo chủ đề | `posts` | Trang chủ |
| `PostSearch` | Tìm kiếm và lọc | `posts` | Trang Bài viết |
| `ShareButtons` | Chia sẻ Facebook, sao chép link | `url` | Trang bài |
| `ContactForm` | Biểu mẫu liên hệ | Không, đọc cấu hình từ `config.ts` | Trang Liên hệ |

## Hàm dùng chung

- `lib/text.ts`: `normalize` (bỏ dấu), `matches` (so khớp từ khóa), `readingTime`, `formatDate`.
- `lib/posts.ts`: `getPosts` (bài đã đăng, mới trước), `related` (bài liên quan).
- `lib/art.ts`: `OBJECTS` là vật thể, `SCENES` là cảnh 1200x630. Thêm một cảnh vào `SCENES` là dùng được ngay cho `art` và ảnh chia sẻ.

## Đổi giao diện

- **Màu và chữ:** các biến ở đầu `src/styles/global.css`.
- **Chủ đề:** `TOPICS` trong `src/config.ts`. Chọn màu nền sáng, vì chữ trên đó màu xanh đen và cần tương phản từ 4.5:1. Xóa hoặc đổi mã chủ đề thì sửa cả `topic` trong các bài.
