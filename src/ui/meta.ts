import type { PostType } from '../shared/types';

export const TYPE_META: Record<PostType, { label: string; emoji: string; color: string }> = {
  info: { label: '정보', emoji: '📢', color: '#3182f6' },
  question: { label: '질문', emoji: '❓', color: '#f59f00' },
  review: { label: '후기', emoji: '⭐', color: '#e64980' },
  now: { label: '지금 여기', emoji: '⚡', color: '#12b886' },
  chat: { label: '잡담', emoji: '💬', color: '#7950f2' },
};

export const TOPICS = ['맛집', '카페', '축제', '교통', '스포츠', '생활', '전시·공연', '러닝', '개발'];

export const CHARACTER_COLORS = ['#ffd6a5', '#ffb4a2', '#ffc8dd', '#cdb4db', '#bde0fe', '#a0e7e5', '#b9fbc0', '#fdffb6'];
