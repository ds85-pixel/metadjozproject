# 메타버스 대전

포스트 디시인사이드 시대의 커뮤니티 3.0.
메타버스와 하이퍼로컬로, 대전의 모임을 지도 위에 모으는 로컬 커뮤니티 서비스.

- 서비스: https://metaverse-daejeon.vercel.app/
- 오즈코딩스쿨 NEXT.RUNNERS 최종 프로젝트

## 서비스 개요

1. 메타버스 — 대전 5개 구 83개 동네를 카툰풍 3D 월드로 구현
2. 하이퍼로컬 — 장소에 남기는 실시간 글, 24시간 뒤 흐려지는 휘발성 피드
3. 커뮤니티 — 관심사 부족·라운지·모임, 지도 위 깃발로 모임 개설·참여
4. 성장 — 대전 도감, 시민 레벨, 업적

## 기술 스택

- React 18 · TypeScript · Vite
- Three.js · @react-three/fiber · @react-three/drei
- Zustand

## 저장소 구성

제출용 저장소다. 전체 코드 중 공용 유틸과 일부 UI 컴포넌트만 담았다.

```
src/
  main.tsx              앱 진입점
  lib/util.ts           공용 유틸 (시간 표기, 로컬 저장, 이미지 리사이즈)
  lib/quality.ts        기기 사양별 그래픽 품질 판단
  ui/meta.ts            글 유형·주제 상수
  ui/ShareButton.tsx    공유 버튼
  ui/WeatherChip.tsx    날씨 표시 칩
```

※ 일부 파일만 포함했으므로 그대로 빌드되지 않는다. 전체 동작은 배포 주소에서 확인할 수 있다.
