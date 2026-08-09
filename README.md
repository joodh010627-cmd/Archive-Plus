# GROWTH FIELD — Archive+ 유소년 스포츠 채널

유소년 축구 학부모·지도자를 대상으로 한 정보 아카이브 겸 커뮤니티 채널의 홈 화면입니다.
Archive+ 네트워크의 **버티컬 채널** 중 하나라는 설정으로, 건축 버티컬인 BuildInsight와
같은 구조·같은 역할을 축구 쪽에서 맡습니다.

- 배포: `https://joodh010627-cmd.github.io/Archive-Plus/` (예정)
- 스택: React 18 · TypeScript · Vite 5 · Tailwind 3

## 이 사이트가 존재하는 이유

FC GROWTH 홈페이지(`../FC-Growth`)의 헤더·모바일 메뉴·푸터에 있는 **Archive+ 버튼이
도착하는 곳**입니다. 홈페이지는 제작비 대신 *광고 배너 노출 + Archive+ 노출*을 대가로
만들어졌고, 이 채널은 그 계약의 반대편 절반입니다.

그래서 광고 슬롯은 장식이 아닙니다. 4개 슬롯 전부 `src/components/ads/AdUnits.tsx`
한 파일에 모여 있고, 레이아웃을 바꾸더라도 노출 강도는 유지해야 합니다.

| 슬롯 | 광고주 | 위치 |
|---|---|---|
| `AdHero` | FC GROWTH (축구교실 브랜드) | 카테고리 탭 바로 아래, 전면 배너 |
| `AdInline` | Football Center (성장 관리 솔루션) | 최신 기사 피드 직후 |
| `AdSidebar` | GROWTH PARTNERS STORE (용품) | 우측 사이드바 |
| `AdRail` | 지역 제휴처 (정형외과·풋살장) | 사이드바 하단 |

`AdInline`은 운영 시스템(Football Center)을 학부모용 서비스로 포장해 노출하는 창구라
특히 중요합니다.

## 디자인

`DESIGN-nike.md`를 그대로 이식했습니다. 토큰 이름이 1:1로 대응하도록
`tailwind.config.js`를 구성했으므로, 스펙의 토큰 하나가 클래스 하나로 매핑됩니다.

- `{colors.ink}` → `ink` · `{colors.soft-cloud}` → `cloud` · `{rounded.lg}` → `rounded-pill`
- 표시 서체는 Bebas Neue(스펙이 지정한 Futura ND 대체재), UI·본문은 Pretendard
- 그림자 없음. 깊이 단서는 1px 헤어라인과 sticky 바의 inset 라인뿐
- 버튼 모양은 pill과 원형 아이콘 두 가지가 전부

사진 대신 `src/components/graphics/EditorialArt.tsx`의 SVG 6종(잔디·조명탑·센터서클·
슛궤적·골네트·전술판)이 이미지 자리를 채웁니다. 실사진이 준비되면 이 컴포넌트만
교체하면 됩니다.

## 콘텐츠

기사·광고·커뮤니티·대회 일정 등 모든 문구는 `src/data/content.ts` 한 곳에 있습니다.
CMS 없이 이 파일만 갈아끼우면 채널 전체가 바뀝니다.

## 개발

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build
npm run deploy     # gh-pages
```

## 현재 범위

홈 화면 1개입니다. 카테고리 탭·인라인 칩·카테고리 타일 세 컨트롤이 같은 필터 상태를
공유해 피드를 실제로 좁힙니다. 기사 상세, 카테고리 목록 페이지, 커뮤니티 게시판은
아직 없습니다 — 모든 기사 링크는 `#id` 앵커입니다.
