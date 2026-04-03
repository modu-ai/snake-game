# Snake Game 2026 - 프로젝트 구조

## 전체 디렉토리 구조

```
snake-game-2026/
├── index.html                   # HTML 진입점 (Vite 기본 위치)
├── public/                      # 정적 파일 (향후 에셋 추가 예정)
│
├── src/                         # 소스 코드 루트
│   ├── main.ts                  # 애플리케이션 진입점
│   ├── types/                   # 타입 정의
│   │   └── index.ts             # 공통 타입 및 인터페이스
│   │
│   ├── core/                    # 게임 핵심 엔진
│   │   ├── Game.ts              # 게임 메인 루프 및 상태 관리
│   │   ├── Snake.ts             # 뱀 엔티티 (이동, 성장, 충돌)
│   │   ├── Food.ts              # 먹이 생성 및 관리
│   │   ├── Grid.ts              # 게임 그리드 시스템
│   │   └── Collision.ts         # 충돌 감지 로직
│   │
│   ├── systems/                 # 게임 시스템
│   │   ├── LevelSystem.ts       # 레벨 관리 (난이도, 속도, 장애물)
│   │   ├── PowerUpSystem.ts     # 파워업 아이템 (스폰, 효과, 타이머)
│   │   ├── ScoreSystem.ts       # 점수 계산 및 배수 적용
│   │   └── InputSystem.ts       # 키보드/터치 입력 처리
│   │
│   ├── rendering/               # 렌더링 계층
│   │   ├── Renderer.ts          # Canvas 렌더링 메인
│   │   ├── ParticleSystem.ts    # 파티클 효과 시스템
│   │   ├── AnimationManager.ts  # 애니메이션 관리
│   │   └── UIRenderer.ts        # UI 요소 렌더링 (점수, 레벨, 타이머)
│   │
│   ├── ui/                      # UI 컴포넌트
│   │   ├── Menu.ts              # 메인 메뉴
│   │   ├── GameOverScreen.ts    # 게임오버 화면
│   │   ├── Leaderboard.ts       # 리더보드 화면
│   │   ├── PauseMenu.ts         # 일시정지 메뉴
│   │   └── HUD.ts               # 게임 내 HUD (점수, 레벨, 아이템)
│   │
│   ├── data/                    # 데이터 및 설정
│   │   ├── levels.ts            # 레벨 데이터 (속도, 장애물 배치)
│   │   ├── powerups.ts          # 파워업 아이템 정의
│   │   └── constants.ts         # 게임 상수 (그리드 크기, 색상 등)
│   │
│   └── utils/                   # 유틸리티
│       ├── storage.ts           # LocalStorage 헬퍼
│       ├── math.ts              # 수학 유틸리티 (벡터, 보간)
│       └── random.ts            # 랜덤 생성 유틸리티
│
├── tests/                       # 테스트 파일
│   ├── core/                    # 핵심 엔진 테스트
│   │   ├── Game.test.ts         # 게임 루프 테스트
│   │   ├── Snake.test.ts        # 뱀 동작 테스트
│   │   ├── Food.test.ts         # 먹이 시스템 테스트
│   │   ├── Grid.test.ts         # 그리드 시스템 테스트
│   │   └── Collision.test.ts    # 충돌 감지 테스트
│   │
│   ├── systems/                 # 시스템 테스트
│   │   ├── InputSystem.test.ts  # 입력 시스템 테스트
│   │   ├── LevelSystem.test.ts  # 레벨 시스템 테스트
│   │   ├── PowerUpSystem.test.ts # 파워업 시스템 테스트
│   │   └── ScoreSystem.test.ts  # 점수 시스템 테스트
│   │
│   ├── rendering/               # 렌더링 테스트
│   │   ├── ParticleSystem.test.ts  # 파티클 시스템 테스트
│   │   └── AnimationManager.test.ts # 애니메이션 매니저 테스트
│   │
│   └── utils/                   # 유틸리티 테스트
│       ├── math.test.ts         # 수학 유틸리티 테스트
│       ├── random.test.ts       # 랜덤 유틸리티 테스트
│       └── storage.test.ts      # 스토리지 테스트
│
├── .moai/                       # MoAI 설정
│   ├── config/                  # 프로젝트 설정
│   ├── project/                 # 프로젝트 문서
│   └── specs/                   # SPEC 문서
│
├── package.json                 # npm 패키지 설정
├── tsconfig.json                # TypeScript 설정
├── vite.config.ts               # Vite 빌드 설정
├── vitest.config.ts             # Vitest 테스트 설정
├── eslint.config.js             # ESLint 설정
├── .prettierrc                  # Prettier 설정
├── .gitignore                   # Git 무시 패턴
└── README.md                    # 프로젝트 소개 문서
```

---

## 디렉토리별 상세 설명

### `index.html` - HTML 진입점

프로젝트 루트에 위치한 HTML 진입점 파일이다. Vite는 기본적으로 루트의 index.html을 진입점으로 사용한다. Canvas 요소와 기본 레이아웃을 정의하며, 게임이 마운트되는 컨테이너를 제공한다.

### `public/` - 정적 파일

빌드 과정 없이 그대로 제공되는 정적 에셋을 포함한다. public 디렉토리의 파일들은 빌드 시 dist 루트로 복사된다. 현재는 비어 있으며, 향후 파비콘, 이미지, 사운드 등의 에셋을 추가할 예정이다.

### `src/` - 소스 코드

모든 TypeScript 소스 코드가 위치하는 루트 디렉토리다.

#### `src/main.ts` - 애플리케이션 진입점

Vite의 진입점으로, DOM이 로드된 후 Game 인스턴스를 생성하고 게임을 초기화한다. Canvas 요소 참조 획득, 게임 초기화, 이벤트 리스너 등록 등 부트스트래핑 로직이 포함된다.

#### `src/types/` - 타입 정의

게임 전반에서 사용하는 TypeScript 인터페이스, 타입 별칭, 열거형(enum) 등을 정의한다.

- **Direction**: 뱀 이동 방향 (상, 하, 좌, 우)
- **GameState**: 게임 상태 (메뉴, 플레이 중, 일시정지, 게임오버)
- **Position**: 좌표 (x, y)
- **PowerUpType**: 파워업 종류 (속도 부스트, 무적, 점수 2배)
- **LevelConfig**: 레벨 설정 (속도, 장애물, 목표 점수)

#### `src/core/` - 게임 핵심 엔진

게임의 핵심 로직을 담당하는 모듈들이다.

- **Game.ts**: 게임 메인 루프(game loop)를 관리한다. requestAnimationFrame 기반의 업데이트/렌더 사이클, 게임 상태 전환(시작, 플레이, 일시정지, 종료), 하위 시스템 간 조율을 담당한다.
- **Snake.ts**: 뱀 엔티티를 표현한다. 이동 로직, 몸체 세그먼트 관리, 성장 처리, 방향 전환을 구현한다.
- **Food.ts**: 먹이 생성 및 관리를 담당한다. 뱀이나 장애물과 겹치지 않는 랜덤 위치에 먹이를 배치한다.
- **Grid.ts**: 게임 그리드 시스템을 관리한다. 그리드 크기, 셀 크기, 좌표 변환 등을 처리한다.
- **Collision.ts**: 충돌 감지 로직을 구현한다. 뱀-벽 충돌, 뱀-자기몸 충돌, 뱀-먹이 충돌, 뱀-장애물 충돌, 뱀-아이템 충돌을 판별한다.

#### `src/systems/` - 게임 시스템

독립적으로 동작하는 게임 시스템 모듈들이다.

- **LevelSystem.ts**: 레벨 관리를 담당한다. 현재 레벨에 따른 속도 계수, 장애물 배치, 레벨업 조건 판별, 레벨 전환 처리를 구현한다.
- **PowerUpSystem.ts**: 파워업 아이템 관리를 담당한다. 아이템 스폰 타이머, 활성 효과 관리, 효과 만료 처리, 아이템 간 상호작용 규칙을 구현한다.
- **ScoreSystem.ts**: 점수 계산을 담당한다. 기본 점수 부여, 배수 아이템 적용, 레벨 보너스, 최고 점수 갱신 판별을 처리한다.
- **InputSystem.ts**: 사용자 입력을 처리한다. 키보드 이벤트(방향키, WASD, ESC), 터치 이벤트(스와이프), 입력 큐잉 및 방향 전환 제한을 구현한다.

#### `src/rendering/` - 렌더링 계층

Canvas API를 활용한 그래픽 렌더링을 담당한다.

- **Renderer.ts**: 메인 렌더러로, Canvas 2D 컨텍스트를 관리하고 게임 요소(뱀, 먹이, 장애물, 배경)를 그린다.
- **ParticleSystem.ts**: 파티클 효과 시스템이다. 먹이 획득, 레벨업, 아이템 획득 등 이벤트에 맞는 파티클을 생성하고 업데이트한다.
- **AnimationManager.ts**: 애니메이션을 관리한다. 보간(interpolation) 기반 부드러운 이동, 이징 함수, 화면 전환 효과를 처리한다.
- **UIRenderer.ts**: 게임 내 UI 요소를 Canvas 위에 렌더링한다. 점수, 레벨, 파워업 타이머 바, 알림 메시지 등을 표시한다.

#### `src/ui/` - UI 컴포넌트

게임의 비플레이 화면을 관리하는 UI 컴포넌트들이다.

- **Menu.ts**: 메인 메뉴 화면 (게임 시작, 리더보드, 설정)
- **GameOverScreen.ts**: 게임 종료 화면 (최종 점수, 재시작, 메뉴 복귀)
- **Leaderboard.ts**: 리더보드 화면 (순위, 점수, 닉네임 목록)
- **PauseMenu.ts**: 일시정지 메뉴 (계속하기, 메인 메뉴)
- **HUD.ts**: 게임 중 표시되는 HUD (현재 점수, 레벨, 활성 아이템)

#### `src/data/` - 데이터 및 설정

게임의 설정 데이터를 정적으로 정의한다.

- **levels.ts**: 레벨별 설정 데이터 (속도 배율, 장애물 좌표, 레벨업 필요 점수)
- **powerups.ts**: 파워업 아이템 정의 (종류, 효과 시간, 출현 확률, 색상)
- **constants.ts**: 게임 상수 (그리드 크기, 셀 크기, 기본 속도, 색상 팔레트)

#### `src/utils/` - 유틸리티

범용 유틸리티 함수들이다.

- **storage.ts**: LocalStorage를 통한 데이터 저장/로드. 리더보드 데이터 직렬화/역직렬화를 처리한다.
- **math.ts**: 수학 유틸리티. 벡터 연산, 선형 보간(lerp), 각도 계산 등을 제공한다.
- **random.ts**: 랜덤 생성 유틸리티. 범위 내 랜덤 정수, 배열 랜덤 선택, 가중 랜덤 등을 제공한다.

### `tests/` - 테스트

Vitest 프레임워크를 사용한 단위 테스트 및 통합 테스트를 포함한다. 소스 코드 구조를 미러링하여 테스트 파일을 배치한다. 총 14개 테스트 파일, 242개 테스트 케이스.

- **core/**: Game, Snake, Food, Grid, Collision 핵심 엔진 테스트 (5개 파일)
- **systems/**: InputSystem, LevelSystem, PowerUpSystem, ScoreSystem 시스템 테스트 (4개 파일)
- **rendering/**: ParticleSystem, AnimationManager 렌더링 로직 테스트 (2개 파일)
- **utils/**: math, random, storage 유틸리티 테스트 (3개 파일)

---

## 모듈 구성 방식

### 설계 원칙

본 프로젝트는 다음 원칙을 따라 모듈을 구성한다.

1. **단일 책임 원칙**: 각 모듈은 하나의 명확한 역할만 담당한다 (예: Snake.ts는 뱀 동작만, Renderer.ts는 화면 그리기만).

2. **관심사 분리**: 게임 로직(core, systems), 렌더링(rendering), UI(ui), 데이터(data)를 명확히 분리한다. 게임 로직은 렌더링에 의존하지 않으며, 렌더링은 게임 상태를 읽기만 한다.

3. **느슨한 결합**: 시스템 간 통신은 이벤트 또는 인터페이스를 통해 이루어진다. 직접 참조를 최소화하여 시스템 교체 및 테스트를 용이하게 한다.

4. **데이터 주도 설계**: 레벨 설정, 아이템 정의 등 게임 데이터는 `src/data/` 디렉토리에 분리하여 로직 변경 없이 데이터만으로 게임 플레이를 조정할 수 있다.

### 모듈 간 의존 관계

```
main.ts
  └── Game.ts (메인 루프)
        ├── Snake.ts         (뱀 엔티티)
        ├── Food.ts          (먹이 관리)
        ├── Grid.ts          (그리드 시스템)
        ├── Collision.ts     (충돌 감지)
        ├── LevelSystem.ts   (레벨 관리)
        ├── PowerUpSystem.ts (파워업 관리)
        ├── ScoreSystem.ts   (점수 관리)
        ├── InputSystem.ts   (입력 처리)
        ├── Renderer.ts      (화면 렌더링)
        │     ├── ParticleSystem.ts
        │     ├── AnimationManager.ts
        │     └── UIRenderer.ts
        └── UI 컴포넌트들     (화면 관리)
              ├── Menu.ts
              ├── GameOverScreen.ts
              ├── Leaderboard.ts
              ├── PauseMenu.ts
              └── HUD.ts
```

### 주요 진입점

| 파일 | 역할 |
|------|------|
| `index.html` | HTML 진입점 (프로젝트 루트) |
| `src/main.ts` | 애플리케이션 부트스트래핑 및 초기화 |
| `src/core/Game.ts` | 게임 엔진 핵심 (루프, 상태 관리) |
| `src/rendering/Renderer.ts` | Canvas 렌더링 총괄 |

---

*문서 버전: 1.0.0*
*최종 수정일: 2026-02-11*
