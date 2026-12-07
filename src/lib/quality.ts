// 그래픽 품질: 자동이면 기기 메모리·코어 수로 정한다 (저사양 폰은 가볍게).
export type Quality = 'auto' | 'low' | 'high';

export function deviceIsLow(): boolean {
  if (typeof navigator === 'undefined') return false;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const cores = navigator.hardwareConcurrency;
  return (mem !== undefined && mem <= 4) || (cores !== undefined && cores <= 4);
}

export function lowQuality(q: Quality | undefined): boolean {
  if (q === 'low') return true;
  if (q === 'high') return false;
  return deviceIsLow();
}
