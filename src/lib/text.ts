/** Bỏ dấu tiếng Việt và viết thường, để "song cham" khớp "Sống chậm". */
export const normalize = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/\s+/g, ' ').trim();

/** Đúng khi mọi từ trong câu tìm đều có trong nội dung (đã normalize). */
export const matches = (haystack: string, query: string) =>
  normalize(query).split(' ').every((word) => haystack.includes(word));

/** Số phút đọc, tính 200 từ mỗi phút. */
export const readingTime = (body = '') => Math.max(1, Math.round(body.trim().split(/\s+/).length / 200));

export const formatDate = (d: Date) =>
  new Intl.DateTimeFormat('vi-VN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
