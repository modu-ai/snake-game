# SPEC-GAME-001: 모던 스네이크 게임

## 메타데이터

| 항목 | 값 |
|------|------|
| SPEC ID | SPEC-GAME-001 |
| 제목 | 모던 스네이크 게임 (Modern Snake Game) |
| 생성일 | 2026-02-11 |
| 상태 | Completed |
| 우선순위 | High |
| 복잡도 | Medium-High |
| 라이프사이클 | spec-anchored |

---

## 환경 (Environment)

### 프로젝트 유형

- 웹 애플리케이션 (브라우저 기반 게임)
- 신규 프로젝트 (Greenfield) - 기존 코드 없음

### 기술 스택

| 기술 | 버전 | 용도 |
|------|------|------|
| TypeScript | 5.x | 주요 개발 언어 |
| HTML5 Canvas API | - | 게임 그래픽 렌더링 |
| Vite | 6.x | 빌드 도구 및 개발 서버 |
| Vitest | 3.x | 단위/통합 테스트 프레임워크 |
| ESLint | 9.x | 코드 린팅 |
| Prettier | 3.x | 코드 포맷팅 |
| npm | 10.x | 패키지 관리 |

### 대상 환경

- 데스크톱 웹 브라우저 (Chrome, Firefox, Safari, Edge)
- 모바일 웹 브라우저 (터치 제어 지원)
- ES2020+ 지원 브라우저
- Node.js 20.x LTS 이상 (개발 환경)

### 프로젝트 범위

전체 `src/` 디렉토리 (~25개 파일):

- `src/main.ts` - 진입점
- `src/types/index.ts` - 타입 정의
- `src/core/` - 게임 핵심 엔진 (5개 파일)
- `src/systems/` - 게임 시스템 (4개 파일)
- `src/rendering/` - 렌더링 계층 (4개 파일)
- `src/ui/` - UI 컴포넌트 (5개 파일)
- `src/data/` - 게임 데이터 (3개 파일)
- `src/utils/` - 유틸리티 (3개 파일)

테스트 디렉토리:

- `tests/core/` - 핵심 엔진 테스트
- `tests/systems/` - 시스템 테스트
- `tests/utils/` - 유틸리티 테스트

설정 파일:

- `package.json`, `tsconfig.json`, `vite.config.ts`, `vitest.config.ts`
- `eslint.config.js`, `.prettierrc`
- `public/index.html`

---

## 가정 (Assumptions)

### 기술적 가정

1. HTML5 Canvas 2D API가 모든 타겟 브라우저에서 안정적으로 지원된다
2. requestAnimationFrame이 60fps를 목표로 일관된 타이밍을 제공한다
3. LocalStorage가 최소 5MB 이상의 저장 공간을 제공한다
4. 키보드 이벤트(keydown)와 터치 이벤트(touchstart/touchmove)가 신뢰성 있게 전달된다
5. Canvas 2D 컨텍스트만으로 파티클 시스템과 애니메이션을 60fps로 구현할 수 있다

### 비즈니스 가정

1. 게임 데이터는 로컬에서만 관리하며, 서버 통신은 없다
2. 사용자 인증이 불필요하며, 닉네임은 로컬 입력만 지원한다
3. 단일 플레이어 모드만 지원한다 (멀티플레이어는 향후 확장)
4. 사운드/배경음악은 v1.0에 포함하지 않는다 (향후 확장)

### 설계 가정

1. 게임 로직과 렌더링을 분리하여 로직 부분의 테스트가 가능하다
2. 데이터 주도 설계로 레벨/파워업 데이터를 코드 변경 없이 조정할 수 있다
3. 이벤트 기반 통신으로 시스템 간 느슨한 결합을 유지한다

---

## 요구사항 (Requirements)

### REQ-001: Ubiquitous (항상 활성) 요구사항

**REQ-001-01**: 시스템은 **항상** requestAnimationFrame 기반의 게임 루프를 60fps 목표로 실행해야 한다.

**REQ-001-02**: 시스템은 **항상** 사용자 입력(키보드/터치)에 1프레임(~16.7ms) 이내에 응답해야 한다.

**REQ-001-03**: 시스템은 **항상** Canvas 2D API를 사용하여 게임 화면을 렌더링해야 한다.

**REQ-001-04**: 시스템은 **항상** TypeScript 엄격 모드(strict: true)에서 타입 오류 없이 컴파일되어야 한다.

**REQ-001-05**: 시스템은 **항상** 게임 상태(메뉴, 플레이, 일시정지, 게임오버)를 명확히 구분하여 관리해야 한다.

### REQ-002: Event-Driven (이벤트 기반) 요구사항

**REQ-002-01**: **WHEN** 플레이어가 방향키(Arrow Keys) 또는 WASD를 누르면 **THEN** 뱀의 이동 방향이 해당 방향으로 변경된다.

**REQ-002-02**: **WHEN** 뱀의 머리가 먹이 위치와 일치하면 **THEN** 뱀의 길이가 1 증가하고, 점수가 증가하며, 새로운 먹이가 유효한 위치에 생성된다.

**REQ-002-03**: **WHEN** 뱀의 머리가 벽 또는 자신의 몸체와 충돌하면 **THEN** 게임이 종료되고 게임오버 화면이 표시된다.

**REQ-002-04**: **WHEN** 누적 점수가 현재 레벨의 목표 점수에 도달하면 **THEN** 다음 레벨로 진행하고, 뱀의 이동 속도가 증가하며, 레벨업 시각적 피드백이 표시된다.

**REQ-002-05**: **WHEN** 뱀의 머리가 파워업 아이템 위치와 일치하면 **THEN** 해당 파워업 효과가 즉시 활성화되고, 효과 지속 타이머가 시작되며, 활성 효과 UI가 표시된다.

**REQ-002-06**: **WHEN** 파워업 효과의 지속 시간이 만료되면 **THEN** 해당 효과가 비활성화되고 원래 상태로 복구된다.

**REQ-002-07**: **WHEN** 게임이 종료되고 최종 점수가 Top 10 리더보드에 해당하면 **THEN** 닉네임 입력 화면이 표시되고, 입력 완료 후 점수가 LocalStorage에 저장된다.

**REQ-002-08**: **WHEN** 플레이어가 ESC 키를 누르면 **THEN** 게임이 일시정지되고 일시정지 메뉴가 표시된다.

**REQ-002-09**: **WHEN** 플레이어가 메인 메뉴에서 "게임 시작"을 선택하면 **THEN** 레벨 1에서 게임이 시작된다.

**REQ-002-10**: **WHEN** 뱀이 먹이를 먹으면 **THEN** 먹이 위치에서 파티클 이펙트가 발생한다.

**REQ-002-11**: **WHEN** 레벨업이 발생하면 **THEN** 화면 전환 효과와 레벨업 파티클 이펙트가 표시된다.

### REQ-003: State-Driven (상태 기반) 요구사항

**REQ-003-01**: **IF** 게임이 일시정지 상태이면 **THEN** 게임 루프의 업데이트를 중단하고 일시정지 메뉴를 표시한다.

**REQ-003-02**: **IF** 무적 파워업이 활성 상태이면 **THEN** 벽 및 자기 몸체 충돌 판정을 무시하고, 뱀에 무적 시각 효과를 표시한다.

**REQ-003-03**: **IF** 점수 2배 파워업이 활성 상태이면 **THEN** 먹이 획득 시 기본 점수의 2배를 적용한다.

**REQ-003-04**: **IF** 속도 부스트 파워업이 활성 상태이면 **THEN** 뱀의 이동 속도가 증가하고, 속도 증가 동안 획득 점수도 상승한다.

**REQ-003-05**: **IF** 현재 레벨에 장애물이 정의되어 있으면 **THEN** 해당 장애물을 그리드에 배치하고 충돌 판정 대상에 포함한다.

### REQ-004: Unwanted Behavior (금지) 요구사항

**REQ-004-01**: 뱀은 현재 진행 방향의 **반대 방향으로 즉시 전환하지 않아야 한다** (예: 오른쪽 이동 중 왼쪽으로 전환 불가).

**REQ-004-02**: 먹이는 뱀의 몸체 위치에 **생성되지 않아야 한다**.

**REQ-004-03**: 파워업 아이템은 뱀의 몸체, 먹이, 벽, 장애물 위치에 **생성되지 않아야 한다**.

**REQ-004-04**: 게임 오버 상태에서 키보드 입력이 게임 내 뱀 조작에 **영향을 주지 않아야 한다**.

**REQ-004-05**: LocalStorage 접근 실패 시 게임 플레이가 **중단되지 않아야 한다** (리더보드 기능만 비활성화).

### REQ-005: Optional (선택) 요구사항

**REQ-005-01**: **가능하면** 터치 스크린 스와이프 입력을 통한 뱀 방향 조작을 지원한다.

**REQ-005-02**: **가능하면** 브라우저 창 크기 변경 시 Canvas를 반응형으로 리사이즈한다.

**REQ-005-03**: **가능하면** 리더보드 기록 초기화 기능을 제공한다.

---

## 명세 (Specifications)

### 게임 상수

```
GRID_COLS = 20            // 그리드 열 수
GRID_ROWS = 20            // 그리드 행 수
CELL_SIZE = 20            // 셀 크기 (픽셀)
CANVAS_WIDTH = 400        // 캔버스 너비 (GRID_COLS * CELL_SIZE)
CANVAS_HEIGHT = 400       // 캔버스 높이 (GRID_ROWS * CELL_SIZE)
BASE_SPEED = 150          // 기본 이동 간격 (밀리초)
INITIAL_SNAKE_LENGTH = 3  // 초기 뱀 길이
MAX_LEADERBOARD_SIZE = 10 // 리더보드 최대 항목 수
```

### 게임 상태 머신

```
MENU -----(게임 시작)-----> PLAYING
PLAYING ---(ESC 키)-------> PAUSED
PLAYING ---(충돌 발생)-----> GAME_OVER
PAUSED ----(계속하기)------> PLAYING
PAUSED ----(메인 메뉴)-----> MENU
GAME_OVER -(재시작)--------> PLAYING
GAME_OVER -(메인 메뉴)-----> MENU
```

### 레벨 시스템 설계

| 레벨 | 목표 점수 | 속도 배율 | 장애물 수 |
|------|----------|----------|----------|
| 1 | 50 | 1.0x | 0 |
| 2 | 120 | 1.2x | 2 |
| 3 | 200 | 1.4x | 4 |
| 4 | 300 | 1.6x | 6 |
| 5 | 420 | 1.8x | 8 |
| 6+ | +140/레벨 | +0.2x/레벨 | +2/레벨 |

속도 계산: `이동 간격 = BASE_SPEED / 속도 배율`

### 파워업 아이템 설계

| 아이템 | 효과 시간 | 출현 확률 | 설명 |
|--------|----------|----------|------|
| 속도 부스트 | 5초 | 30% | 이동 속도 1.5배, 점수 1.5배 |
| 무적 | 7초 | 20% | 충돌 무시 |
| 점수 2배 | 8초 | 50% | 점수 2배 적용 |

파워업 스폰 규칙:
- 먹이를 3개 먹을 때마다 파워업 아이템 스폰 시도
- 맵에 동시에 최대 1개의 파워업 아이템만 존재
- 파워업 아이템은 스폰 후 10초간 유지, 미획득 시 소멸
- 다른 파워업이 활성 상태일 때 새 파워업 획득 시 기존 효과는 즉시 종료

### 점수 시스템 설계

```
기본 점수 = 10
레벨 보너스 = 현재 레벨 * 2
최종 점수 = (기본 점수 + 레벨 보너스) * 파워업 배율
```

파워업 배율:
- 기본: 1.0x
- 점수 2배: 2.0x
- 속도 부스트: 1.5x
- 중복 적용 불가 (새 파워업이 기존 파워업 대체)

### 충돌 판정 우선순위

1. 먹이 충돌 (뱀 성장 + 점수 증가)
2. 파워업 아이템 충돌 (효과 활성화)
3. 장애물 충돌 (무적 상태가 아니면 게임 오버)
4. 벽 충돌 (무적 상태가 아니면 게임 오버)
5. 자기 몸체 충돌 (무적 상태가 아니면 게임 오버)

### 파티클 시스템 설계

| 이벤트 | 파티클 수 | 지속 시간 | 색상 |
|--------|----------|----------|------|
| 먹이 획득 | 8~12 | 0.5초 | 먹이 색상 |
| 레벨업 | 20~30 | 1.0초 | 골드/화이트 |
| 파워업 획득 | 12~16 | 0.7초 | 아이템별 색상 |
| 게임 오버 | 30~40 | 1.5초 | 레드/오렌지 |

파티클 속성: 위치(x,y), 속도(vx,vy), 크기, 수명, 알파(투명도), 색상

### 모듈 의존 관계

```
main.ts
  -> Game.ts (메인 루프, 상태 관리)
       -> Grid.ts (그리드 시스템)
       -> Snake.ts (뱀 엔티티)
       -> Food.ts (먹이 관리)
       -> Collision.ts (충돌 감지)
       -> InputSystem.ts (입력 처리)
       -> LevelSystem.ts (레벨 관리)
       -> PowerUpSystem.ts (파워업 관리)
       -> ScoreSystem.ts (점수 관리)
       -> Renderer.ts (화면 렌더링)
            -> ParticleSystem.ts (파티클 효과)
            -> AnimationManager.ts (애니메이션)
            -> UIRenderer.ts (UI 렌더링)
       -> Menu.ts (메인 메뉴)
       -> GameOverScreen.ts (게임오버)
       -> Leaderboard.ts (리더보드)
       -> PauseMenu.ts (일시정지)
       -> HUD.ts (인게임 HUD)
```

### 데이터 의존 관계

```
constants.ts  <- Grid.ts, Renderer.ts, Snake.ts (게임 상수)
levels.ts     <- LevelSystem.ts (레벨 데이터)
powerups.ts   <- PowerUpSystem.ts (파워업 데이터)
storage.ts    <- Leaderboard.ts, ScoreSystem.ts (데이터 영속화)
math.ts       <- AnimationManager.ts, ParticleSystem.ts (수학 유틸)
random.ts     <- Food.ts, PowerUpSystem.ts (랜덤 생성)
```

---

## 추적성 (Traceability)

### 관련 문서

- `.moai/project/product.md` - 제품 요구사항 원본
- `.moai/project/structure.md` - 프로젝트 구조 정의
- `.moai/project/tech.md` - 기술 스택 및 설정

### TAG 매핑

| TAG | 요구사항 | 구현 모듈 |
|-----|---------|----------|
| SPEC-GAME-001-CORE | REQ-001, REQ-002-01~03 | core/ |
| SPEC-GAME-001-LEVEL | REQ-002-04, REQ-003-05 | systems/LevelSystem.ts |
| SPEC-GAME-001-POWERUP | REQ-002-05~06, REQ-003-02~04 | systems/PowerUpSystem.ts |
| SPEC-GAME-001-SCORE | REQ-002-02 | systems/ScoreSystem.ts |
| SPEC-GAME-001-INPUT | REQ-002-01, REQ-002-08, REQ-005-01 | systems/InputSystem.ts |
| SPEC-GAME-001-RENDER | REQ-001-03, REQ-002-10~11 | rendering/ |
| SPEC-GAME-001-UI | REQ-002-07~09, REQ-001-05 | ui/ |
| SPEC-GAME-001-STORAGE | REQ-002-07, REQ-004-05, REQ-005-03 | utils/storage.ts |

---

## 구현 노트 (Implementation Notes)

### 구현 완료 사항

모든 마일스톤(M1~M4)이 성공적으로 구현되었다.

- **소스 코드**: 26개 TypeScript 파일 (`src/` 디렉토리)
- **테스트**: 14개 테스트 파일, 242개 테스트 케이스 전체 통과
- **타입 안전성**: TypeScript strict 모드, 타입 오류 0개
- **품질**: ESLint + Prettier 설정 완료

### SPEC 대비 차이점

1. **추가 테스트 파일**: 계획 대비 6개 추가 (Grid, InputSystem, math, random, ParticleSystem, AnimationManager)
2. **구조 차이**: `index.html`이 `public/` 대신 프로젝트 루트에 위치 (Vite 기본 구조 준수)
3. **테스트 커버리지**: 계획 대비 더 넓은 범위의 테스트 작성

### 초기 커밋 정보

- 커밋: `b045c93` - feat: 모던 스네이크 게임 초기 구현
- 파일 수: 509개 (MoAI-ADK 설정 포함)

---

*SPEC 버전: 1.0.0*
*최종 수정일: 2026-02-11*
