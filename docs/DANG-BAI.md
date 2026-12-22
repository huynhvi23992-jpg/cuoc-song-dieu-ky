# Đăng bài

Mỗi bài là một file `.md` trong `src/content/bai-viet/`. Tên file là địa chỉ bài, viết không dấu, nối bằng gạch ngang: `di-cho-som.md` thành `/bai-viet/di-cho-som/`. Đổi tên file là đổi link, nên hạn chế đổi sau khi đã chia sẻ.

```markdown
---
title: Đi chợ sớm
summary: Một hai câu tóm tắt, hiện ở thẻ bài và khi chia sẻ link.
date: 2026-12-25
topic: goc-bep
tags: [đi chợ, buổi sáng]
art: pot
---

Nội dung bài viết ở đây.

## Tiêu đề phần

Đoạn văn, **chữ đậm**, [link](https://example.com).

> Câu muốn nhấn mạnh
```

| Trường | Bắt buộc | Ghi chú |
|---|---|---|
| `title` | Có | Tối đa 90 ký tự. Có dấu hai chấm thì đặt trong ngoặc kép |
| `summary` | Có | Tối đa 200 ký tự |
| `date` | Có | Năm-tháng-ngày. Ngày tương lai vẫn hiện ngay, không tự hẹn giờ |
| `topic` | Có | `song-cham`, `gia-dinh`, `phat-trien-ban-than`, `di-va-trai-nghiem`, `goc-bep` |
| `tags` | Không | Dùng cho tìm kiếm và bài liên quan |
| `art` | Không | Hình minh họa: `tea`, `rain`, `dinner`, `notebook`, `bus`, `pot`, `balcony` |
| `image`, `imageAlt` | Không | Ảnh thật, thay cho `art`. Có ảnh thì phải có `imageAlt` mô tả ảnh |
| `featured` | Không | `true` để làm bài nổi bật. Nhiều bài cùng bật thì lấy bài mới nhất |
| `draft` | Không | `true` để giữ làm bản nháp, chỉ thấy khi chạy `npm run dev` |
| `sample` | Không | `true` hiện dòng "bài mẫu". Bài thật thì bỏ trường này |

## Dùng ảnh thật

Đặt ảnh vào `src/content/bai-viet/hinh/`, nên rộng từ 1200px, tỉ lệ khoảng 1200x630:

```yaml
image: ./hinh/di-cho.jpg
imageAlt: Sạp rau ở chợ lúc sáu giờ sáng
```

Website tự thu nhỏ và nén ảnh. Chèn ảnh giữa bài: `![Mô tả ảnh](./hinh/ten-anh.jpg)`.

Nếu thiếu trường bắt buộc hoặc gõ sai chủ đề, lệnh build dừng lại và chỉ rõ file nào sai.
