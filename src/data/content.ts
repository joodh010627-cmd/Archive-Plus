/**
 * Every string on the site lives here. GROWTH FIELD is a proposal mock-up, so
 * there is no CMS behind it — swapping this file swaps the whole publication.
 */

export type CategoryId =
  | 'news'
  | 'training'
  | 'health'
  | 'parents'
  | 'league'
  | 'library';

export type ArtScene =
  | 'turf'
  | 'floodlight'
  | 'circle'
  | 'trajectory'
  | 'net'
  | 'grid';

export type ArtTone = 'ink' | 'teal' | 'cloud' | 'plum' | 'slate';

export interface Category {
  id: CategoryId;
  label: string;
  /** Latin label for the Bebas display tier, which has no 한글 glyphs. */
  latin: string;
  blurb: string;
}

export interface Article {
  id: string;
  category: CategoryId;
  title: string;
  excerpt: string;
  date: string;
  readMinutes: number;
  views: number;
  scene: ArtScene;
  tone: ArtTone;
  badge?: string;
}

export const SITE = {
  network: 'Archive+ 네트워크',
  name: 'GROWTH FIELD',
  nameLead: 'Growth',
  nameTail: 'Field',
  tagline: '유소년 축구 정보 아카이브',
  description:
    '훈련과 성장, 그리고 그 곁을 지키는 사람들. 유소년 축구를 둘러싼 정보를 한곳에 모읍니다.',
  /** The referring club site — Archive+ always links back to where it came from. */
  backlink: {
    label: 'FC GROWTH 홈으로',
    href: 'https://joodh010627-cmd.github.io/FC-Growth/',
  },
  searchPlaceholder: '훈련법, 성장판, 클럽 선택…',
  utility: [
    { label: '제휴·광고 문의', href: '#partners' },
    { label: '뉴스레터', href: '#newsletter' },
    { label: '로그인', href: '#signin' },
  ],
};

export const CATEGORIES: Category[] = [
  {
    id: 'news',
    label: '뉴스',
    latin: 'NEWS',
    blurb: '유소년 축구계에서 지금 벌어지는 일',
  },
  {
    id: 'training',
    label: '훈련·기술',
    latin: 'TRAINING',
    blurb: '연령별 드릴과 기술 지도의 원리',
  },
  {
    id: 'health',
    label: '성장·건강',
    latin: 'HEALTH',
    blurb: '성장판, 영양, 부상 예방의 기준',
  },
  {
    id: 'parents',
    label: '학부모 가이드',
    latin: 'PARENTS',
    blurb: '클럽 선택부터 진로까지의 판단 기준',
  },
  {
    id: 'league',
    label: '대회·리그',
    latin: 'LEAGUE',
    blurb: '전국 유소년 대회 일정과 결과',
  },
  {
    id: 'library',
    label: '자료실',
    latin: 'LIBRARY',
    blurb: '바로 쓰는 서식과 체크리스트',
  },
];

export const CATEGORY_LABEL: Record<CategoryId, string> = CATEGORIES.reduce(
  (acc, c) => ({ ...acc, [c.id]: c.label }),
  {} as Record<CategoryId, string>,
);

/** Editorial lead — the one full-bleed campaign tile on the page. */
export const LEAD_STORY = {
  eyebrow: 'GROWTH FIELD 기획',
  latin: ['이기는 법보다', '오래 하는 법'],
  latinDisplay: ['LONGER', 'GAME'],
  title: '10년 뒤에도 공을 차게 하려면',
  excerpt:
    '조기 전문화가 유소년 선수의 중도 이탈을 어떻게 앞당기는지, 국내외 15개 연구와 현장 지도자 8인의 이야기를 통해 정리했습니다.',
  date: '2026.08.08',
  readMinutes: 12,
  cta: '기획 기사 읽기',
};

export const ARTICLES: Article[] = [
  {
    id: 'a01',
    category: 'training',
    title: '연령별 드릴 설계의 기본: U8과 U12는 무엇이 달라야 하나',
    excerpt:
      '같은 패스 훈련도 연령에 따라 목적이 달라집니다. 인지 발달 단계에 맞춘 드릴 구성 원칙을 정리했습니다.',
    date: '2026.08.07',
    readMinutes: 8,
    views: 4120,
    scene: 'grid',
    tone: 'ink',
    badge: '에디터 픽',
  },
  {
    id: 'a02',
    category: 'health',
    title: '성장판을 지키는 훈련 강도, 주 몇 회가 적절할까',
    excerpt:
      '정형외과 전문의 3인이 말하는 유소년 과사용 손상의 신호와, 회복일 배치의 실제 기준.',
    date: '2026.08.06',
    readMinutes: 6,
    views: 6890,
    scene: 'circle',
    tone: 'teal',
  },
  {
    id: 'a03',
    category: 'parents',
    title: '축구교실 고를 때 반드시 물어봐야 할 7가지',
    excerpt:
      '지도자 자격, 반 편성 기준, 기록 공유 방식까지. 상담 자리에서 놓치기 쉬운 질문 목록.',
    date: '2026.08.05',
    readMinutes: 7,
    views: 9240,
    scene: 'turf',
    tone: 'cloud',
    badge: '인기',
  },
  {
    id: 'a04',
    category: 'news',
    title: '2026 대한축구협회 유소년 등록 제도 개정안 요약',
    excerpt:
      '이중 등록 허용 범위와 전학 제한 기간이 함께 바뀝니다. 학부모가 알아야 할 변경점만 추렸습니다.',
    date: '2026.08.05',
    readMinutes: 5,
    views: 3310,
    scene: 'floodlight',
    tone: 'slate',
  },
  {
    id: 'a05',
    category: 'league',
    title: '여름 전국 유소년 클럽 챔피언십, 8월 3주차 대진 확정',
    excerpt:
      '32개 클럽이 참가하는 U10·U12 부문 대진표와 경기장 안내, 관람 시 유의사항까지.',
    date: '2026.08.04',
    readMinutes: 4,
    views: 2870,
    scene: 'net',
    tone: 'ink',
  },
  {
    id: 'a06',
    category: 'health',
    title: '경기 전 2시간, 아이에게 무엇을 먹여야 하나',
    excerpt:
      '스포츠영양사가 정리한 유소년 경기일 식단. 편의점에서 살 수 있는 조합까지 함께 담았습니다.',
    date: '2026.08.03',
    readMinutes: 6,
    views: 7450,
    scene: 'trajectory',
    tone: 'plum',
  },
  {
    id: 'a07',
    category: 'training',
    title: '왼발을 억지로 쓰게 해야 할까 — 양발 훈련의 적기',
    excerpt:
      '비주발 개발은 빠를수록 좋다는 통념을 데이터로 확인했습니다. 결론은 "시기보다 방법".',
    date: '2026.08.02',
    readMinutes: 9,
    views: 5120,
    scene: 'trajectory',
    tone: 'teal',
  },
  {
    id: 'a08',
    category: 'parents',
    title: '아이가 "축구 그만하고 싶다"고 말할 때',
    excerpt:
      '이탈 직전 신호를 읽는 법과, 그 순간 부모가 해야 할 말과 하지 말아야 할 말.',
    date: '2026.08.01',
    readMinutes: 8,
    views: 11200,
    scene: 'turf',
    tone: 'ink',
    badge: '많이 읽은 글',
  },
  {
    id: 'a09',
    category: 'library',
    title: '주간 컨디션 체크리스트 서식 (PDF·무료)',
    excerpt:
      '수면·통증·기분 3개 항목으로 관리하는 한 장짜리 서식. 인쇄해서 바로 쓸 수 있습니다.',
    date: '2026.07.31',
    readMinutes: 2,
    views: 8630,
    scene: 'grid',
    tone: 'cloud',
  },
  {
    id: 'a10',
    category: 'news',
    title: '전국 축구교실 수강료 실태 조사 — 평균과 편차',
    excerpt:
      '수도권 148개 클럽의 공개 수강료를 모아 지역별·연령별 분포를 정리했습니다.',
    date: '2026.07.30',
    readMinutes: 10,
    views: 4980,
    scene: 'floodlight',
    tone: 'slate',
  },
  {
    id: 'a11',
    category: 'league',
    title: '지역 리그 승강제, 유소년에게도 필요한가',
    excerpt: '승강제 도입 3년 차 지역의 참가 클럽 수와 이탈률 변화를 살펴봤습니다.',
    date: '2026.07.29',
    readMinutes: 7,
    views: 2140,
    scene: 'net',
    tone: 'plum',
  },
  {
    id: 'a12',
    category: 'library',
    title: '지도자 상담 기록지 · 학기 리포트 템플릿 모음',
    excerpt: '클럽 운영자를 위한 문서 5종. 편집 가능한 형식으로 제공합니다.',
    date: '2026.07.28',
    readMinutes: 3,
    views: 3760,
    scene: 'grid',
    tone: 'teal',
  },
];

/**
 * Sponsor inventory. These slots are the reason the channel exists — the club
 * site trades banner space for the build, so nothing here is decorative.
 */
export const ADS = {
  hero: {
    sponsor: 'FC GROWTH',
    kicker: '유소년 축구교실',
    latin: ['MORE THAN', 'WINNING'],
    headline: '더 멀리 뛰는 아이를 만드는\n훈련과 사람의 힘',
    lines: ['즐거움 · 페어플레이 · 협동심', '아이의 오늘을 기록하고, 내일을 설계합니다.'],
    cta: '축구교실 둘러보기',
    href: 'https://joodh010627-cmd.github.io/FC-Growth/',
  },
  inline: {
    sponsor: 'FOOTBALL CENTER',
    eyebrow: '성장 기록을 스마트하게',
    headlineLatin: 'ALL IN ONE',
    headline: '유소년 성장 관리 솔루션',
    sub: '출석 · 훈련일지 · 리포트를 하나로.',
    cta: '무료 체험 신청',
    href: '#ad-football-center',
  },
  sidebar: {
    sponsor: 'GROWTH PARTNERS STORE',
    headline: '신학기 축구화 최대 30% 할인',
    sub: '유소년 사이즈 전 라인업 · 8월 한정',
    cta: '혜택 보기',
    href: '#ad-store',
  },
  rail: [
    {
      sponsor: '분당스포츠정형외과',
      headline: '유소년 스포츠 손상 클리닉',
      sub: '성장기 전용 재활 프로그램 운영',
      href: '#ad-clinic',
    },
    {
      sponsor: '풋살파크',
      headline: '주말 풋살장 실시간 예약',
      sub: '수도권 62개 구장 · 취소석 알림',
      href: '#ad-futsal',
    },
  ],
};

export const TRENDING_KEYWORDS = [
  '성장판',
  '축구화 사이즈',
  'U12 대진표',
  '조기 전문화',
  '골키퍼 훈련',
  '수강료 비교',
  '엘리트반 기준',
  '경기일 식단',
];

/** Ranked rail — the "많이 본 콘텐츠" column. Ids resolve against ARTICLES. */
export const MOST_READ_IDS = ['a08', 'a03', 'a06', 'a02', 'a09'];

export interface Thread {
  id: string;
  category: CategoryId;
  title: string;
  author: string;
  replies: number;
  agoLabel: string;
  solved?: boolean;
}

export const THREADS: Thread[] = [
  {
    id: 't1',
    category: 'parents',
    title: '초등 3학년, 주 2회에서 3회로 늘리는 게 맞을까요?',
    author: '분당맘',
    replies: 24,
    agoLabel: '2시간 전',
    solved: true,
  },
  {
    id: 't2',
    category: 'health',
    title: '경기 다음 날 무릎 아프다고 하는데 병원 가야 하나요',
    author: '축구아빠K',
    replies: 17,
    agoLabel: '5시간 전',
  },
  {
    id: 't3',
    category: 'training',
    title: '집에서 할 수 있는 볼 컨트롤 훈련 추천 부탁드립니다',
    author: '용인유소년',
    replies: 31,
    agoLabel: '어제',
  },
  {
    id: 't4',
    category: 'league',
    title: '8월 챔피언십 주차 안내 받으신 분 계신가요?',
    author: 'GK학부모',
    replies: 9,
    agoLabel: '어제',
  },
];

export interface Fixture {
  round: string;
  match: string;
  date: string;
  venue: string;
}

export const FIXTURES: Fixture[] = [
  { round: 'U12 16강', match: 'FC GROWTH vs 성남 유나이티드', date: '08.15 10:00', venue: '탄천종합' },
  { round: 'U10 조별', match: '분당FC vs 수원 블루윙즈 U10', date: '08.15 13:30', venue: '탄천 2구장' },
  { round: 'U12 16강', match: '용인시민축구단 vs 안양 그린', date: '08.16 10:00', venue: '용인미르' },
  { round: 'U10 조별', match: '광주 FC 유스 vs 하남 스타즈', date: '08.16 15:00', venue: '미사 다목적' },
];

export interface Download {
  title: string;
  meta: string;
  format: string;
}

export const DOWNLOADS: Download[] = [
  { title: '주간 컨디션 체크리스트', meta: 'A4 1장 · 인쇄용', format: 'PDF' },
  { title: '축구교실 상담 질문지', meta: '7문항 · 학부모용', format: 'PDF' },
  { title: '연령별 훈련 강도 가이드', meta: 'U8–U15 · 표 포함', format: 'PDF' },
  { title: '학기 성장 리포트 템플릿', meta: '편집 가능 · 지도자용', format: 'DOCX' },
];

export const NEWSLETTER = {
  latin: 'FIELD NOTES',
  title: '매주 목요일, 다섯 개의 글',
  sub: '한 주간 유소년 축구에서 읽을 가치가 있었던 것만 골라 보냅니다. 광고 메일은 보내지 않습니다.',
  placeholder: '이메일 주소',
  cta: '구독하기',
  note: '언제든 한 번의 클릭으로 해지할 수 있습니다.',
};

export const FOOTER_COLUMNS = [
  {
    title: '콘텐츠',
    links: ['최신 기사', '기획 시리즈', '데이터로 보는 유소년', '자료실', '뉴스레터'],
  },
  {
    title: '커뮤니티',
    links: ['학부모 Q&A', '지도자 라운지', '클럽 후기', '중고 장터', '이용 규칙'],
  },
  {
    title: 'Archive+',
    links: ['Archive+ 소개', '다른 채널 보기', '채널 개설 문의', '콘텐츠 제휴', '광고 상품 안내'],
  },
  {
    title: '고객지원',
    links: ['공지사항', '자주 묻는 질문', '기사 제보', '오류 신고', '문의하기'],
  },
];

export const FOOTER_LEGAL = [
  '© 2026 Archive+. All rights reserved.',
  '이용약관',
  '개인정보처리방침',
  '청소년보호정책',
];

/** Sibling verticals — makes the Archive+ network legible at a glance. */
export const SIBLING_CHANNELS = [
  { name: 'BuildInsight', field: '건축·시공' },
  { name: 'CareLetter', field: '의료·돌봄' },
  { name: 'TableNote', field: '외식·프랜차이즈' },
  { name: 'GrowthField', field: '유소년 스포츠', current: true },
];
