# Tính năng

## Trang chủ dạng dashboard
- Các ô: giới thiệu, số bài viết, tổng số phút đọc, số bài theo chủ đề, bài nổi bật, 4 bài mới nhất, chủ đề, 12 thẻ dùng nhiều nhất.
- Mọi con số tính từ bài viết thật lúc build, không cần nhập tay. Đây không phải số lượt xem: website chưa gắn công cụ đo truy cập.
- Bố cục 12 cột trên máy tính, dồn thành một cột khi màn hình từ 900px trở xuống.

## Danh mục và tìm kiếm
- Tìm trong tiêu đề, tóm tắt, tên chủ đề và thẻ; không tìm trong thân bài.
- Không phân biệt dấu và chữ hoa. Gõ nhiều từ thì bài phải có đủ các từ, không cần đúng thứ tự.
- Từ khóa và chủ đề được giữ trên địa chỉ trang (`?q=…&chu-de=…`), nên gửi link kết quả cho người khác được.
- Tắt JavaScript thì ẩn ô tìm trên trang Bài viết, danh sách bài vẫn đọc bình thường.
- Toàn bộ thẻ bài nằm trong một trang. Khi blog vượt khoảng 100 bài nên thêm phân trang.

## Bài viết
Thời gian đọc (200 từ mỗi phút), chia sẻ, thẻ, tối đa 3 bài liên quan: cùng chủ đề 2 điểm, mỗi thẻ trùng 1 điểm.

## Biểu mẫu liên hệ
- Gửi bằng POST tới `PUBLIC_CONTACT_ENDPOINT`, các trường `ten`, `email`, `loi-nhan`. Dịch vụ cần cho phép gửi từ trình duyệt và trả mã 2xx khi thành công.
- Báo lỗi ngay dưới ô và đưa con trỏ tới ô sai đầu tiên. Gửi lỗi thì nội dung đã gõ vẫn còn.
- Có ô bẫy `_gotcha` để dịch vụ như Formspree lọc thư rác tự động.
- Chưa đặt địa chỉ nhận thì trang nói rõ là chưa gửi được.

## SEO và chia sẻ
Tiêu đề và mô tả riêng từng trang, canonical, Open Graph kèm ảnh 1200x630, dữ liệu có cấu trúc `BlogPosting`, `sitemap-index.xml`, `robots.txt`, `rss.xml`.

## Accessibility
Link bỏ qua menu, dùng được hoàn toàn bằng bàn phím, viền focus rõ, thứ bậc tiêu đề đúng, kết quả tìm và gửi biểu mẫu được đọc cho trình đọc màn hình, tắt chuyển động theo cài đặt máy.

## Hiệu năng
Font đặt cùng website và tải trước, hình minh họa là SVG, ảnh thật tự nén theo cỡ màn hình, JavaScript chỉ có ở phần tìm kiếm, chia sẻ và biểu mẫu.
