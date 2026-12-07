import { shareLink, type DeepLink } from '../lib/share';

/** 장소·흔적 공유 버튼 */
export function ShareButton({ link, title, text, className = 'text-btn muted' }: { link: DeepLink; title: string; text: string; className?: string }) {
  return (
    <button
      className={className}
      onClick={(e) => {
        e.stopPropagation();
        void shareLink(link, title, text);
      }}
      aria-label="공유하기"
    >
      공유
    </button>
  );
}
