/** Thông tin chung của website: sửa ở đây, mọi trang tự cập nhật. */
export const SITE = {
  name: 'Cuộc Sống Diệu Kỳ',
  description: 'Blog chia sẻ những câu chuyện về sống chậm, gia đình, phát triển bản thân, những chuyến đi và góc bếp.',
  contactEndpoint: import.meta.env.PUBLIC_CONTACT_ENDPOINT || '',
  contactEmail: import.meta.env.PUBLIC_CONTACT_EMAIL || '',
};

/** 5 chủ đề. `icon` là tên vật thể trong src/lib/art.ts. */
export const TOPICS = {
  'song-cham': { name: 'Sống chậm', color: '#8fdcc8', icon: 'cup', text: 'Bớt vội một chút để kịp nhìn thấy ngày hôm nay.' },
  'gia-dinh': { name: 'Gia đình', color: '#ff8f7d', icon: 'house', text: 'Chuyện trong nhà, bên mâm cơm và những người thân.' },
  'phat-trien-ban-than': { name: 'Phát triển bản thân', color: '#c9b3ff', icon: 'notebook', text: 'Những thói quen nhỏ giúp mình tốt hơn hôm qua.' },
  'di-va-trai-nghiem': { name: 'Đi & trải nghiệm', color: '#8cc8ff', icon: 'bus', text: 'Đi xa, đi gần và điều mang về sau mỗi chuyến.' },
  'goc-bep': { name: 'Góc bếp', color: '#ffd24d', icon: 'pot', text: 'Món ăn quen thuộc và câu chuyện phía sau.' },
} as const;

export type TopicId = keyof typeof TOPICS;
export const TOPIC_IDS = Object.keys(TOPICS) as [TopicId, ...TopicId[]];
