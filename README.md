# 🐍 Snake Game 2026

현대적인 TypeScript 기반 스네이크 게임 - HTML5 Canvas API를 활용한 클래식 게임의 재해석

---

## 📸 스크린샷

_스크린샷은 추후 추가 예정_

---

## ✨ 주요 기능

### 🎮 게임플레이
- **레벨 시스템**: 점진적으로 난이도가 증가하는 다단계 레벨
- **장애물**: 각 레벨마다 고유한 장애물 배치
- **파워업 아이템**: 속도 증가, 무적 상태, 더블 점수 등 다양한 아이템
- **리더보드**: LocalStorage 기반 상위 10개 랭킹 시스템

### 🎨 비주얼 효과
- **파티클 효과**: 부드러운 애니메이션과 시각적 피드백
- **반응형 디자인**: 모바일과 데스크톱 모두 지원

### 🎯 조작 방법
- **키보드**: 방향키 또는 WASD
- **터치**: 모바일 터치 컨트롤 지원

---

## 🛠️ 기술 스택

### 핵심 기술
- **TypeScript 5.x**: 타입 안전성을 갖춘 현대적인 개발 환경
- **HTML5 Canvas API**: 고성능 2D 그래픽 렌더링
- **Vite 6.x**: 초고속 빌드 도구 및 개발 서버

### 개발 도구
- **Vitest 3.x**: 단위 테스트 프레임워크
- **ESLint 9.x**: 코드 품질 검사
- **Prettier 3.x**: 코드 포맷팅

---

## 🚀 빠른 시작

### 사전 요구사항
- Node.js 18.x 이상
- npm 또는 yarn 패키지 매니저

### 설치

```bash
# 저장소 클론
git clone https://github.com/yourusername/snake-game-2026.git
cd snake-game-2026

# 의존성 설치
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 http://localhost:5173 으로 접속하세요.

### 프로덕션 빌드

```bash
# 타입 체크 및 빌드
npm run build

# 빌드 결과 미리보기
npm run preview
```

---

## 📁 프로젝트 구조

```
src/
├── main.ts              # 진입점
├── types/index.ts       # 타입 정의
├── core/                # 게임 엔진 (Game, Snake, Food, Grid, Collision)
├── systems/             # 게임 시스템 (Input, Level, PowerUp, Score)
├── rendering/           # 렌더링 (Renderer, Particles, Animations, UI)
├── ui/                  # UI 화면 (Menu, GameOver, Pause, Leaderboard, HUD)
├── data/                # 게임 데이터 (constants, levels, powerups)
└── utils/               # 유틸리티 (storage, math, random)

tests/                   # 테스트 파일 (14개 파일, 242개 테스트)
```

### 주요 디렉토리 설명

- **core/**: 게임의 핵심 로직 및 엔티티 관리
- **systems/**: 입력, 레벨, 파워업, 점수 등 게임 시스템
- **rendering/**: Canvas 렌더링 및 시각 효과
- **ui/**: 게임 UI 컴포넌트 (메뉴, 게임오버, 일시정지 등)
- **data/**: 게임 설정, 레벨 데이터, 파워업 정의
- **utils/**: 공통 유틸리티 함수

---

## 📜 사용 가능한 스크립트

| 명령어 | 설명 |
|--------|------|
| `npm run dev` | 개발 서버 실행 (Vite) |
| `npm run build` | 타입 체크 후 프로덕션 빌드 |
| `npm run preview` | 빌드된 결과물 미리보기 |
| `npm run test` | 테스트 실행 (watch 모드) |
| `npm run test:run` | 테스트 1회 실행 |
| `npm run test:coverage` | 코드 커버리지 포함 테스트 실행 |
| `npm run lint` | ESLint로 코드 검사 |
| `npm run lint:fix` | ESLint로 자동 수정 |
| `npm run format` | Prettier로 코드 포맷팅 |
| `npm run type-check` | TypeScript 타입 체크만 실행 |

---

## 🧪 테스트

이 프로젝트는 포괄적인 테스트 커버리지를 갖추고 있습니다.

### 테스트 현황
- ✅ **14개 테스트 파일**
- ✅ **242개 테스트 케이스** 모두 통과
- ✅ **TypeScript strict 모드** 활성화
- ✅ **타입 에러 0건**

### 테스트 실행

```bash
# 전체 테스트 실행 (watch 모드)
npm run test

# 단일 실행
npm run test:run

# 커버리지 리포트 포함
npm run test:coverage
```

---

## 📊 품질 지표

### 코드 품질
- ✅ TypeScript strict 모드 준수
- ✅ ESLint + Prettier 설정 완료
- ✅ 타입 에러 0건
- ✅ Lint 에러 0건

### 테스트 커버리지
- 📦 14개 테스트 파일
- ✅ 242개 테스트 모두 통과
- 🎯 높은 코드 커버리지 달성

---

## 🎮 게임플레이 가이드

### 기본 조작
- **방향키** 또는 **WASD**: 뱀 이동
- **스페이스바**: 일시정지
- **ESC**: 메뉴로 돌아가기

### 게임 규칙
1. 🍎 음식을 먹으면 뱀이 길어지고 점수를 획득합니다
2. 💎 파워업 아이템을 획득하면 특수 능력을 얻습니다
3. ⚠️ 벽이나 자기 자신의 몸에 부딪히면 게임 오버
4. 🏆 레벨을 클리어하면 다음 난이도로 진행

### 파워업 종류
- ⚡ **속도 증가**: 일시적으로 이동 속도 향상
- 🛡️ **무적 상태**: 충돌 무시 (제한 시간)
- 💰 **더블 점수**: 음식 점수 2배 획득

---

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다.

---

## 🤝 기여하기

버그 리포트, 기능 제안, 풀 리퀘스트는 언제나 환영합니다!

1. 이 저장소를 Fork 하세요
2. Feature 브랜치를 생성하세요 (`git checkout -b feature/AmazingFeature`)
3. 변경사항을 커밋하세요 (`git commit -m 'Add some AmazingFeature'`)
4. 브랜치에 Push 하세요 (`git push origin feature/AmazingFeature`)
5. Pull Request를 생성하세요

---

## 📧 연락처

프로젝트 관련 문의사항이 있으시면 이슈를 생성해 주세요.

---

**즐거운 게임 되세요!** 🎮✨
