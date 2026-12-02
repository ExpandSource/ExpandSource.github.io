export interface GraphNodeData {
  id: string;
  label: string;
  group: 'core' | 'domain' | 'topic' | 'audience';
  radius: number;
  summary: string;
  details: string[];
}

export interface GraphLinkData {
  source: string;
  target: string;
  weight?: number;
}

export const SITE = {
  name: 'ExpandSource Lab',
  koreanName: '엑소랩',
  domain: 'expandsource.com',
  url: 'https://expandsource.com',
  description:
    'ExpandSource Lab (엑소랩) — IT · AI · Data 실무 교육, 훈련 및 엔지니어링 콘텐츠 연구.',
  github: {
    handle: 'ExpandSource',
    url: 'https://github.com/ExpandSource',
  },
  year: 2026,
} as const;

export const CURRICULUM_NODES: GraphNodeData[] = [
  {
    id: 'exolab',
    label: 'ExpandSource Lab',
    group: 'core',
    radius: 26,
    summary: 'IT · AI · Data 분야의 실무 교육과 훈련, 실습 콘텐츠 제작을 중심으로 운영하는 엑소랩입니다.',
    details: [
      '생성형 AI, 클라우드 백엔드, DevOps, 데이터·DX 등 폭넓은 현장 강의 및 훈련 운영',
      '주어진 과정 목표에 맞춰 강의 계획 수립, 실습 예제·교안 제작, 실무 프로젝트 멘토링 수행',
    ],
  },
  // 4 Major Domains
  {
    id: 'gen-ai',
    label: 'Generative AI',
    group: 'domain',
    radius: 19,
    summary: '생성형 AI 기반 기업 솔루션 개발과 LLM 응용 서비스 실습 강의를 운영합니다.',
    details: [
      '생성형 AI 기반 기업 솔루션 개발 실무 프로젝트 과정 강의',
      'LLM과 공공데이터를 활용한 스마트시티·서비스 개발 과정 운영',
      '실무 적용 중심의 AI 워크플로우 및 프로젝트 멘토링',
    ],
  },
  {
    id: 'cloud-be',
    label: 'Cloud & Backend',
    group: 'domain',
    radius: 19,
    summary: 'Java/Spring 백엔드 엔지니어링부터 클라우드 운영·DevOps, 풀스택 개발까지 다수의 장기 훈련을 수행합니다.',
    details: [
      '클라우드 기반 백엔드 엔지니어링(데브코스 등) 실무 강의',
      'Java / Spring 프레임워크 및 Spring + React 초연결 풀스택 개발자 양성',
      'Java 기반 클라우드 운영관리 및 DevOps 전문가 과정 강의',
    ],
  },
  {
    id: 'data-dx',
    label: 'Data & DX',
    group: 'domain',
    radius: 18,
    summary: '데이터 분석·시각화, IT 기반 공정기획 DX, 피지컬 AI 등 도메인 특화 교육·훈련을 진행합니다.',
    details: [
      'Python · R · SQL 기반 빅데이터 분석 및 시각화 구현 강의',
      '데이터 시각화 도구(Tableau) 활용 사전교육 및 프로젝트 멘토링',
      'IT 기반 공정기획 DX 아카데미 · 농업 피지컬 AI 및 스마트팜 부트캠프',
    ],
  },
  {
    id: 'training',
    label: 'Training Ops',
    group: 'domain',
    radius: 18,
    summary: '기업 재직자, 부트캠프 구직자, 청년·학생 등 다양한 학습자층에 맞춘 현장 강의를 기획하고 실행합니다.',
    details: [
      '과정 목표에 맞춘 세부 강의 계획 수립 및 실습 교안·과제 제작',
      '기업 재직자 SW 직무전환 프로젝트 및 단기 집중 워크숍 운영',
      '장기 K-디지털·지역 인재 양성 과정 코드 리뷰 및 산출물 고도화 지도',
    ],
  },
  // Sub-topics
  {
    id: 'llm-apps',
    label: 'LLM · Public Data',
    group: 'topic',
    radius: 11,
    summary: 'ChatGPT/LLM과 공공데이터 API를 결합한 실전 서비스 개발 실습.',
    details: ['실데이터 연동 서비스 프로토타이핑', '현업 문제 해결형 AI 프로젝트 지도'],
  },
  {
    id: 'physical-ai',
    label: 'Physical AI',
    group: 'topic',
    radius: 11,
    summary: '농업 피지컬 AI, 스마트팜, Wearable 데이터 등 도메인 융합 AI 교육.',
    details: ['학생·예비 개발자 대상 AI 개발 부트캠프', '센서·데이터·애플리케이션 연계 실습'],
  },
  {
    id: 'spring-java',
    label: 'Java · Spring',
    group: 'topic',
    radius: 11,
    summary: '객체지향 기초부터 Spring 프레임워크 실무 백엔드까지 단계별 강의.',
    details: ['REST API 및 데이터베이스 연동 실습', '유지보수 가능한 백엔드 구조 훈련'],
  },
  {
    id: 'devops',
    label: 'DevOps · Cloud',
    group: 'topic',
    radius: 11,
    summary: '클라우드 인프라 구성, 배포 자동화, 운영 관점의 백엔드 실무 훈련.',
    details: ['클라우드 융합 웹 개발 및 운영관리', '실제 배포 파이프라인 중심 실습'],
  },
  {
    id: 'fullstack',
    label: 'Spring · React',
    group: 'topic',
    radius: 10,
    summary: '백엔드 API와 프론트엔드 화면을 연결해 완성도 높은 웹 서비스를 구현.',
    details: ['초연결 융합 서비스 풀스택 개발 과정', '팀 프로젝트 아키텍처 및 협업 지도'],
  },
  {
    id: 'python-sql',
    label: 'Python · SQL',
    group: 'topic',
    radius: 11,
    summary: '데이터 수집, 정제, 분석과 SQL 기반 데이터베이스 질의 실무.',
    details: ['빅데이터 분석·시각화 구현 실습', 'SQLD · ADsP 수준의 탄탄한 데이터 기초'],
  },
  {
    id: 'tableau-viz',
    label: 'Visualization',
    group: 'topic',
    radius: 10,
    summary: 'Tableau와 Python을 활용한 데이터 시각화 대시보드 제작 및 멘토링.',
    details: ['청년 일경험 프로젝트 사전 실무 교육', '지표 해석과 시각적 커뮤니케이션 훈련'],
  },
  {
    id: 'process-dx',
    label: 'Process DX',
    group: 'topic',
    radius: 10,
    summary: '산업 현장과 업무 공정을 IT 관점으로 전환하는 공정기획 DX 교육.',
    details: ['IT 기반 공정기획 DX 아카데미 강의', '현장 시나리오 기반 디지털 전환 실습'],
  },
  // Audiences
  {
    id: 'aud-enterprise',
    label: 'Enterprise',
    group: 'audience',
    radius: 10,
    summary: '기업 재직자 SW 직무전환 프로젝트 및 실무 역량 강화 교육.',
    details: ['재직자 직무전환(SW 프로젝트) 집중 지도', '현업 맥락을 반영한 실습 구성'],
  },
  {
    id: 'aud-bootcamp',
    label: 'Bootcamp',
    group: 'audience',
    radius: 10,
    summary: '데브코스, K-디지털, 지역 인재 양성 등 장기 실무자 양성 과정.',
    details: ['다수의 장기 풀스택·클라우드·AI 과정 강의', '실무 프로젝트 멘토링 및 코드 리뷰'],
  },
  {
    id: 'aud-youth',
    label: 'Youth · Campus',
    group: 'audience',
    radius: 10,
    summary: '청년 일경험 프로젝트 멘토링 및 청소년 인공지능 개발 부트캠프.',
    details: ['데이터 시각화 사전교육·프로젝트 멘토링', '피지컬 AI·스마트팜 실습 캠프 운영'],
  },
];

export const CURRICULUM_LINKS: GraphLinkData[] = [
  { source: 'exolab', target: 'gen-ai', weight: 2 },
  { source: 'exolab', target: 'cloud-be', weight: 2 },
  { source: 'exolab', target: 'data-dx', weight: 2 },
  { source: 'exolab', target: 'training', weight: 2 },

  { source: 'gen-ai', target: 'llm-apps' },
  { source: 'gen-ai', target: 'physical-ai' },
  { source: 'gen-ai', target: 'process-dx' },

  { source: 'cloud-be', target: 'spring-java' },
  { source: 'cloud-be', target: 'devops' },
  { source: 'cloud-be', target: 'fullstack' },
  { source: 'cloud-be', target: 'llm-apps' },

  { source: 'data-dx', target: 'python-sql' },
  { source: 'data-dx', target: 'tableau-viz' },
  { source: 'data-dx', target: 'process-dx' },
  { source: 'data-dx', target: 'physical-ai' },

  { source: 'training', target: 'aud-enterprise' },
  { source: 'training', target: 'aud-bootcamp' },
  { source: 'training', target: 'aud-youth' },

  { source: 'aud-enterprise', target: 'gen-ai' },
  { source: 'aud-enterprise', target: 'cloud-be' },
  { source: 'aud-bootcamp', target: 'cloud-be' },
  { source: 'aud-bootcamp', target: 'gen-ai' },
  { source: 'aud-youth', target: 'data-dx' },
  { source: 'aud-youth', target: 'physical-ai' },
];

export const TEACHING_SPECTRUM = [
  {
    area: 'Generative AI & LLM',
    items: [
      '생성형 AI 기반 기업 솔루션 개발 실무 프로젝트 과정',
      'ChatGPT와 공공데이터를 활용한 스마트시티 서비스 개발 과정',
      '인공지능 개발 부트캠프 — 농업 피지컬 AI 및 스마트팜 실습',
    ],
  },
  {
    area: 'Cloud Backend & DevOps',
    items: [
      '클라우드 기반 백엔드 엔지니어링 장기 부트캠프(데브코스 등)',
      '기업 재직자 SW 직무전환 프로젝트 집중 과정',
      'Java/Spring 기반 클라우드 운영·DevOps 및 Spring·React 풀스택 개발자 양성',
    ],
  },
  {
    area: 'Data Analytics & DX',
    items: [
      'IT 기반 공정기획 DX 아카데미',
      '청년 일경험 프로젝트 사전교육(Tableau 데이터 시각화) 및 멘토링',
      'Python·R 기반 빅데이터 시각화 및 Wearable 건강 모니터링 앱 개발 과정',
    ],
  },
];

export const ABOUT_INDEX = [
  { key: 'Name', value: 'ExpandSource Lab (엑소랩)' },
  { key: 'Core Focus', value: 'IT · AI · Data 실무 교육, 훈련, 실습 교안 제작 및 프로젝트 멘토링' },
  { key: 'Teaching Scope', value: '기업 재직자 직무전환 · K-디지털/데브코스 부트캠프 · 지역 인재 양성 · 청년/청소년 캠프' },
  { key: 'Expansion', value: '교육 현장에서 파생된 소프트웨어 도구 및 인터랙티브 학습 실험' },
  { key: 'Foundation', value: 'AI융합교육학 공학석사 · 컴퓨터공학 · 대학 연구기관 교육연구개발(R&D)' },
  { key: 'Credentials', value: '직업능력개발훈련교사(정보기술개발 · 정보기술전략계획), K-디지털 훈련교사, 정보처리기사, SQLD, ADsP' },
  { key: 'GitHub', value: 'github.com/ExpandSource', href: 'https://github.com/ExpandSource' },
];
