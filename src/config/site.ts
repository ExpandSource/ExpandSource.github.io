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

export interface RoadmapStep {
  id: string;
  stage: 'L1 FOUNDATION' | 'L2 CORE' | 'L3 PRACTICE' | 'L4 PRODUCTION';
  title: string;
  koreanTitle: string;
  summary: string;
  skills: string[];
  deliverable: string;
  requires: string[];
  col: number; // 0..3
  row: number; // 0..1
}

export interface RoadmapTrack {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  steps: RoadmapStep[];
}

export const ROADMAP_TRACKS: RoadmapTrack[] = [
  {
    id: 'genai',
    code: '01',
    title: 'Generative AI & LLM',
    subtitle: '생성형 AI 기반 기업 솔루션 및 에이전트 실무 로드맵',
    steps: [
      {
        id: 'ai-py-api',
        stage: 'L1 FOUNDATION',
        title: 'Python & HTTP APIs',
        koreanTitle: 'Python 기초 · 비동기 API 호출',
        summary: 'LLM SDK와 외부 공공·기업 데이터를 다루기 위한 Python 환경, JSON 스키마, REST API 통신 기초를 다집니다.',
        skills: ['Python', 'REST / JSON', 'Async I/O', 'Env & Secrets'],
        deliverable: '외부 OpenAPI 연동 CLI 데이터 수집기',
        requires: [],
        col: 0,
        row: 0,
      },
      {
        id: 'ai-prompt',
        stage: 'L1 FOUNDATION',
        title: 'Structured Prompting',
        koreanTitle: '프롬프트 엔지니어링 · 구조화 출력',
        summary: '시스템 프롬프트 설계, Few-shot, JSON Schema 기반 Structured Output과 Function Calling 원리를 실습합니다.',
        skills: ['Prompt Design', 'Structured Output', 'Tool Calling', 'Token & Cost'],
        deliverable: '정형 JSON 추출 및 분류 파이프라인',
        requires: ['ai-py-api'],
        col: 1,
        row: 0,
      },
      {
        id: 'ai-rag',
        stage: 'L2 CORE',
        title: 'Embeddings & RAG',
        koreanTitle: '임베딩 · 벡터 검색 · RAG 구축',
        summary: '사내 문서와 공공데이터를 청킹·임베딩하고, 하이브리드 검색과 컨텍스트 주입으로 환각을 줄이는 구조를 구현합니다.',
        skills: ['Chunking', 'Embeddings', 'Vector DB', 'Retrieval Eval'],
        deliverable: '문서 기반 질의응답(RAG) 백엔드 API',
        requires: ['ai-prompt'],
        col: 2,
        row: 0,
      },
      {
        id: 'ai-agent',
        stage: 'L3 PRACTICE',
        title: 'Agents & Workflows',
        koreanTitle: 'AI 에이전트 · 멀티스텝 자동화',
        summary: '도구 호출, 상태 그래프, 검증 루프를 결합해 다단계 업무를 자율적으로 수행하는 워크플로우를 설계합니다.',
        skills: ['Tool Use', 'State Graph', 'Guardrails', 'Workflow Automation'],
        deliverable: '실무 시나리오 자동화 에이전트 프로토타입',
        requires: ['ai-rag'],
        col: 2,
        row: 1,
      },
      {
        id: 'ai-eval',
        stage: 'L3 PRACTICE',
        title: 'Evaluation & Observability',
        koreanTitle: '품질 평가 · 트레이싱 · 비용 최적화',
        summary: '정답셋 기반 자동 평가, 지연시간·토큰 모니터링, 프롬프트 버전 관리를 통해 운영 품질을 계량화합니다.',
        skills: ['Eval Dataset', 'Tracing', 'Latency Tuning', 'Fallback Routing'],
        deliverable: 'LLM 응답 품질 리포트 및 벤치마크 스크립트',
        requires: ['ai-rag'],
        col: 1,
        row: 1,
      },
      {
        id: 'ai-deploy',
        stage: 'L4 PRODUCTION',
        title: 'Enterprise AI Service',
        koreanTitle: '기업 솔루션 통합 및 실무 배포',
        summary: '인증·권한, 스트리밍 UI, 컨테이너 배포를 결합해 현업에서 바로 검증 가능한 AI 웹 솔루션을 완성합니다.',
        skills: ['Streaming UI', 'Docker', 'Security / PII', 'Cloud Deploy'],
        deliverable: '배포 완료된 생성형 AI 기업 솔루션 프로젝트',
        requires: ['ai-agent', 'ai-eval'],
        col: 3,
        row: 0,
      },
    ],
  },
  {
    id: 'backend',
    code: '02',
    title: 'Cloud Backend & DevOps',
    subtitle: 'Java/Spring 기반 클라우드 백엔드 및 운영 엔지니어링 로드맵',
    steps: [
      {
        id: 'be-java',
        stage: 'L1 FOUNDATION',
        title: 'Java & OOP Design',
        koreanTitle: 'Java 핵심 문법 · 객체지향 설계',
        summary: '컬렉션, 제네릭, 예외 처리, 인터페이스 기반 다형성과 클린 코드 원칙을 실습 중심으로 체득합니다.',
        skills: ['Java', 'OOP / SOLID', 'Git Workflow', 'JUnit'],
        deliverable: '단위 테스트가 포함된 도메인 모델 모듈',
        requires: [],
        col: 0,
        row: 0,
      },
      {
        id: 'be-spring',
        stage: 'L2 CORE',
        title: 'Spring Boot & REST',
        koreanTitle: 'Spring 프레임워크 · 웹 API 아키텍처',
        summary: 'DI/IoC, 계층형 아키텍처, Validation, 예외 핸들링, 인증/인가(JWT·Session) 기반 REST API를 구축합니다.',
        skills: ['Spring Boot', 'REST API', 'Spring Security', 'Layered Arch'],
        deliverable: '인증·인가가 적용된 백엔드 API 서버',
        requires: ['be-java'],
        col: 1,
        row: 0,
      },
      {
        id: 'be-db',
        stage: 'L2 CORE',
        title: 'RDBMS & SQL / JPA',
        koreanTitle: '데이터 모델링 · SQL · ORM 영속성',
        summary: '정규화, 인덱스 원리, 트랜잭션 격리 수준과 JPA/QueryDSL을 활용해 일관성 있는 데이터 계층을 설계합니다.',
        skills: ['SQL / Modeling', 'Transaction', 'JPA / ORM', 'Index Tuning'],
        deliverable: '트랜잭션·쿼리 최적화가 반영된 ERD 및 영속 계층',
        requires: ['be-spring'],
        col: 2,
        row: 0,
      },
      {
        id: 'be-fullstack',
        stage: 'L3 PRACTICE',
        title: 'React & Fullstack Integration',
        koreanTitle: '프론트엔드 연동 · 풀스택 서비스 구현',
        summary: 'React/TypeScript 클라이언트와 백엔드 API를 연동해 CORS, 상태 관리, 에러 처리를 포함한 완결형 서비스를 만듭니다.',
        skills: ['React', 'TypeScript', 'API Contract', 'State Mgmt'],
        deliverable: 'Spring + React 풀스택 웹 애플리케이션',
        requires: ['be-spring'],
        col: 1,
        row: 1,
      },
      {
        id: 'be-devops',
        stage: 'L3 PRACTICE',
        title: 'Linux, Docker & CI/CD',
        koreanTitle: '컨테이너화 · 자동화 파이프라인',
        summary: '리눅스 서버 운영, Docker 멀티스테이지 빌드, GitHub Actions 기반 테스트·배포 자동화 파이프라인을 구성합니다.',
        skills: ['Linux', 'Docker', 'GitHub Actions', 'Nginx'],
        deliverable: '자동 빌드·배포(CI/CD) 파이프라인',
        requires: ['be-db'],
        col: 2,
        row: 1,
      },
      {
        id: 'be-cloud',
        stage: 'L4 PRODUCTION',
        title: 'Cloud Ops & Observability',
        koreanTitle: '클라우드 운영 · 로깅 · 장애 대응',
        summary: '클라우드 네트워크, 무중단 배포, 로그 수집·메트릭 모니터링을 통해 실제 서비스 운영 역량을 완성합니다.',
        skills: ['Cloud Infra', 'Monitoring', 'Load Balancing', 'Incident Ops'],
        deliverable: '클라우드 상시 운영 백엔드 서비스 및 운영 문서',
        requires: ['be-fullstack', 'be-devops'],
        col: 3,
        row: 0,
      },
    ],
  },
  {
    id: 'data',
    code: '03',
    title: 'Data & Domain DX',
    subtitle: '데이터 분석·시각화·공정기획 DX 및 피지컬 AI 로드맵',
    steps: [
      {
        id: 'da-sql-py',
        stage: 'L1 FOUNDATION',
        title: 'Python & SQL Fluency',
        koreanTitle: '데이터 추출(SQL) · Python 전처리',
        summary: '관계형 DB에서 필요한 지표를 SQL로 추출하고 Pandas로 결측치·이상치 정제 및 피처 가공을 수행합니다.',
        skills: ['SQL', 'Python', 'Pandas', 'Data Cleaning'],
        deliverable: '원천 데이터 정제 및 KPI 추출 노트북',
        requires: [],
        col: 0,
        row: 0,
      },
      {
        id: 'da-eda',
        stage: 'L2 CORE',
        title: 'EDA & Statistics',
        koreanTitle: '탐색적 데이터 분석 · 기초 통계',
        summary: '분포 해석, 상관관계, 가설 검정을 통해 데이터에서 의미 있는 패턴과 비즈니스 질문을 도출합니다.',
        skills: ['EDA', 'Statistics', 'Hypothesis Test', 'Feature Insight'],
        deliverable: '문제 정의 및 탐색적 데이터 분석 리포트',
        requires: ['da-sql-py'],
        col: 1,
        row: 0,
      },
      {
        id: 'da-viz',
        stage: 'L2 CORE',
        title: 'BI & Data Visualization',
        koreanTitle: 'Tableau · Python 인터랙티브 시각화',
        summary: 'Tableau와 시각화 라이브러리를 활용해 의사결정자가 한눈에 이해할 수 있는 대시보드와 스토리라인을 제작합니다.',
        skills: ['Tableau', 'Matplotlib / Plotly', 'Dashboard UX', 'Storytelling'],
        deliverable: '실무 지표 인터랙티브 대시보드',
        requires: ['da-eda'],
        col: 2,
        row: 0,
      },
      {
        id: 'da-ml',
        stage: 'L3 PRACTICE',
        title: 'Applied ML Modeling',
        koreanTitle: '지도/비지도 학습 · 모델 평가',
        summary: '회귀·분류·클러스터링(k-Means 등) 모델을 학습하고 교차 검증과 평가지표 기반으로 성능을 개선합니다.',
        skills: ['Scikit-Learn', 'Clustering', 'Cross Validation', 'Metrics'],
        deliverable: '예측/군집화 모델 및 성능 비교 보고서',
        requires: ['da-eda'],
        col: 1,
        row: 1,
      },
      {
        id: 'da-dx',
        stage: 'L3 PRACTICE',
        title: 'Process DX & Physical AI',
        koreanTitle: '공정기획 DX · 스마트팜/IoT 데이터',
        summary: '현장 공정과 센서·Wearable 데이터를 디지털 흐름으로 연결해 실질적인 DX 개선 시나리오를 설계합니다.',
        skills: ['Process DX', 'IoT / Sensor', 'Physical AI', 'Domain Modeling'],
        deliverable: '현장 공정 DX 기획서 또는 피지컬 AI 프로토타입',
        requires: ['da-viz'],
        col: 2,
        row: 1,
      },
      {
        id: 'da-capstone',
        stage: 'L4 PRODUCTION',
        title: 'End-to-End Data Project',
        koreanTitle: '도메인 데이터 프로젝트 완주',
        summary: '데이터 수집부터 분석·시각화·모델링·발표까지 전 과정을 하나의 실무 프로젝트로 통합해 산출물을 완성합니다.',
        skills: ['Pipeline', 'Executive Deck', 'Reproducibility', 'Mentoring'],
        deliverable: '완결형 데이터·DX 포트폴리오 프로젝트',
        requires: ['da-ml', 'da-dx'],
        col: 3,
        row: 0,
      },
    ],
  },
];

