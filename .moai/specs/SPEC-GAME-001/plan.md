# SPEC-GAME-001: 구현 계획

## 메타데이터

| 항목 | 값 |
|------|------|
| SPEC ID | SPEC-GAME-001 |
| 제목 | 모던 스네이크 게임 구현 계획 |
| 개발 방법론 | Hybrid (TDD for new + DDD for legacy) |

---

## 마일스톤

### Milestone 1: 프로젝트 설정 및 코어 엔진 (Primary Goal)

**목표**: 프로젝트 인프라를 구축하고 기본 스네이크 게임이 동작하는 상태를 달성한다.

**범위**:

1. **프로젝트 초기화**
   - Vite + TypeScript 프로젝트 설정 (`package.json`, `tsconfig.json`, `vite.config.ts`)
   - Vitest 테스트 환경 설정 (`vitest.config.ts`)
   - ESLint 9.x + Prettier 3.x 설정 (`eslint.config.js`, `.prettierrc`)
   - `public/index.html` - Canvas 요소가 포함된 HTML
   - `.gitignore` 설정

2. **타입 정의** (`src/types/index.ts`)
   - Direction, Position, GameState, PowerUpType, LevelConfig 등 핵심 타입
   - 모든 인터페이스와 열거형 정의

3. **게임 상수** (`src/data/constants.ts`)
   - 그리드 크기, 셀 크기, 기본 속도, 색상 팔레트

4. **유틸리티** (`src/utils/`)
   - `math.ts`: 벡터 연산, 선형 보간(lerp), 클램프
   - `random.ts`: 범위 내 랜덤 정수, 가중 랜덤

5. **코어 엔진** (`src/core/`)
   - `Grid.ts`: 그리드 시스템 (좌표 변환, 셀 크기 관리)
   - `Snake.ts`: 뱀 엔티티 (이동, 성장, 방향 전환, 반대 방향 제한)
   - `Food.ts`: 먹이 생성 (뱀/장애물과 겹치지 않는 위치 선택)
   - `Collision.ts`: 충돌 감지 (벽, 자기 몸, 먹이)
   - `Game.ts`: 게임 루프 (requestAnimationFrame, 상태 관리, 시스템 조율)

6. **입력 시스템** (`src/systems/InputSystem.ts`)
   - 키보드 이벤트 처리 (방향키, WASD, ESC)
   - 입력 큐잉 및 방향 전환 제한

7. **기본 렌더링** (`src/rendering/Renderer.ts`)
   - Canvas 2D 컨텍스트 관리
   - 그리드 배경, 뱀, 먹이 렌더링

8. **진입점** (`src/main.ts`)
   - DOM 로드 후 Game 인스턴스 생성 및 초기화

**테스트**:
- `tests/core/Snake.test.ts` - 이동, 성장, 방향 전환 테스트
- `tests/core/Food.test.ts` - 먹이 생성 유효성 테스트
- `tests/core/Collision.test.ts` - 각 충돌 유형 테스트
- `tests/utils/` - math, random 유틸리티 테스트

**완료 조건**: 브라우저에서 뱀이 이동하고, 먹이를 먹으면 성장하며, 벽/자기 몸 충돌 시 게임이 종료되는 기본 게임 플레이가 동작한다.

---

### Milestone 2: 게임 시스템 확장 (Secondary Goal)

**목표**: 레벨 시스템, 파워업 아이템, 점수 시스템을 통해 게임에 깊이를 더한다.

**의존성**: Milestone 1 완료

**범위**:

1. **점수 시스템** (`src/systems/ScoreSystem.ts`)
   - 기본 점수 계산 (10점 + 레벨 보너스)
   - 파워업 배율 적용
   - 최고 점수 갱신 판별

2. **레벨 시스템** (`src/systems/LevelSystem.ts`)
   - 레벨별 속도 배율 적용
   - 장애물 배치 관리
   - 레벨업 조건 판별 (점수 기반)
   - 레벨 전환 처리

3. **레벨 데이터** (`src/data/levels.ts`)
   - 레벨 1~5+ 설정 데이터 (속도 배율, 장애물 좌표, 목표 점수)

4. **파워업 시스템** (`src/systems/PowerUpSystem.ts`)
   - 파워업 스폰 (먹이 3개마다 시도, 가중 확률)
   - 효과 관리 (속도 부스트, 무적, 점수 2배)
   - 타이머 기반 효과 만료
   - 중복 파워업 처리 (기존 효과 대체)

5. **파워업 데이터** (`src/data/powerups.ts`)
   - 아이템별 효과 시간, 출현 확률, 색상 정의

6. **충돌 시스템 확장** (`src/core/Collision.ts`)
   - 장애물 충돌 판정 추가
   - 파워업 아이템 충돌 판정 추가
   - 무적 상태 고려

**테스트**:
- `tests/systems/ScoreSystem.test.ts` - 점수 계산, 배율 적용 테스트
- `tests/systems/LevelSystem.test.ts` - 레벨업 조건, 속도 계수 테스트
- `tests/systems/PowerUpSystem.test.ts` - 스폰, 효과, 타이머 테스트

**완료 조건**: 레벨이 진행되며 속도가 증가하고, 장애물이 추가되며, 파워업 아이템을 획득하여 효과를 사용할 수 있다.

---

### Milestone 3: UI 및 리더보드 (Tertiary Goal)

**목표**: 완성도 높은 UI 화면과 리더보드 기능을 구현한다.

**의존성**: Milestone 2 완료

**범위**:

1. **LocalStorage 헬퍼** (`src/utils/storage.ts`)
   - 데이터 직렬화/역직렬화
   - 에러 핸들링 (Storage 접근 실패 시 graceful degradation)

2. **UI 렌더링** (`src/rendering/UIRenderer.ts`)
   - Canvas 위 UI 요소 렌더링 (점수, 레벨, 파워업 타이머 바)

3. **HUD** (`src/ui/HUD.ts`)
   - 인게임 HUD (현재 점수, 레벨, 활성 파워업 아이콘 및 타이머)

4. **메인 메뉴** (`src/ui/Menu.ts`)
   - 게임 시작, 리더보드, 설정 버튼

5. **게임오버 화면** (`src/ui/GameOverScreen.ts`)
   - 최종 점수 표시, 재시작, 메인 메뉴 버튼
   - 최고 기록 갱신 시 닉네임 입력

6. **일시정지 메뉴** (`src/ui/PauseMenu.ts`)
   - 계속하기, 메인 메뉴 버튼

7. **리더보드** (`src/ui/Leaderboard.ts`)
   - Top 10 순위 표시 (순위, 닉네임, 점수)
   - 기록 초기화 기능 (선택)

**테스트**:
- `tests/utils/storage.test.ts` - 저장/로드, 에러 핸들링 테스트

**완료 조건**: 메인 메뉴에서 게임을 시작하고, 일시정지할 수 있으며, 게임 종료 후 리더보드에 점수가 기록된다.

---

### Milestone 4: 비주얼 이펙트 및 폴리싱 (Final Goal)

**목표**: 파티클 효과, 부드러운 애니메이션, 화면 전환으로 시각적 완성도를 높인다.

**의존성**: Milestone 3 완료

**범위**:

1. **파티클 시스템** (`src/rendering/ParticleSystem.ts`)
   - 파티클 생성/업데이트/렌더링 루프
   - 오브젝트 풀링으로 GC 부하 최소화
   - 이벤트별 파티클 프리셋 (먹이 획득, 레벨업, 파워업, 게임오버)

2. **애니메이션 매니저** (`src/rendering/AnimationManager.ts`)
   - 선형 보간(lerp) 기반 부드러운 뱀 이동
   - 이징(easing) 함수 (ease-in, ease-out, ease-in-out)
   - 화면 전환 효과 (페이드 인/아웃, 슬라이드)

3. **렌더링 개선** (`src/rendering/Renderer.ts`)
   - 무적 상태 시각 효과 (깜빡임 또는 후광)
   - 파워업 활성 상태 시각 표시
   - 게임오버 애니메이션

4. **반응형 캔버스** (선택)
   - 브라우저 창 크기 변경 시 Canvas 리사이즈
   - 비율 유지 스케일링

5. **터치 입력** (`src/systems/InputSystem.ts` 확장, 선택)
   - 터치 스와이프 방향 감지
   - 모바일 최적화

**완료 조건**: 먹이 획득, 레벨업 등 이벤트에서 파티클 효과가 표시되고, 뱀 이동이 부드러우며, 화면 전환에 애니메이션이 적용된다.

---

## 기술적 접근 방식

### 아키텍처 패턴

**게임 루프 패턴 (Fixed Timestep)**:
```
let lastTime = 0;
let accumulator = 0;

function gameLoop(currentTime) {
  const deltaTime = currentTime - lastTime;
  lastTime = currentTime;
  accumulator += deltaTime;

  while (accumulator >= moveInterval) {
    update();           // 고정 간격 업데이트
    accumulator -= moveInterval;
  }

  render(accumulator / moveInterval);  // 보간 렌더링
  requestAnimationFrame(gameLoop);
}
```

**관심사 분리**:
- 게임 로직 (core/, systems/) - 렌더링에 의존하지 않음
- 렌더링 (rendering/) - 게임 상태를 읽기만 함
- UI (ui/) - 게임 상태에 따른 화면 전환
- 데이터 (data/) - 정적 설정 데이터

**데이터 주도 설계**:
- 레벨 설정, 파워업 정의를 data/ 디렉토리에 분리
- 코드 변경 없이 데이터만으로 게임 밸런스 조정 가능

### 테스트 전략

**Hybrid 모드 적용** (신규 프로젝트):
- 모든 새 코드에 TDD (RED-GREEN-REFACTOR) 적용
- 테스트 작성 -> 최소 구현 -> 리팩토링 순서 준수

**테스트 우선순위**:
1. `src/core/` - 게임 로직 핵심 (90%+ 커버리지 목표)
2. `src/systems/` - 게임 시스템 (85%+ 커버리지 목표)
3. `src/utils/` - 유틸리티 (85%+ 커버리지 목표)
4. `src/rendering/` - Canvas 모킹이 필요하여 로직 부분만 테스트

### 성능 최적화 전략

1. **requestAnimationFrame 기반 루프**: 브라우저 리프레시 레이트에 동기화
2. **오브젝트 풀링**: 파티클 시스템에서 빈번한 생성/파괴 최소화
3. **입력 큐잉**: 프레임 간 입력 손실 방지
4. **조건부 렌더링**: 상태 변경 시에만 재렌더링 (정적 요소 캐싱)

---

## 리스크 및 대응 방안

### 리스크 1: Canvas 렌더링 성능

**설명**: 파티클 수가 많을 때 60fps 유지가 어려울 수 있다.

**대응**:
- 파티클 수에 상한선 설정 (최대 100개)
- 오브젝트 풀링으로 GC 부하 감소
- 필요 시 더티 렉트(dirty rect) 렌더링 적용

### 리스크 2: 게임 밸런스

**설명**: 레벨 속도/장애물/파워업 밸런스가 적절하지 않을 수 있다.

**대응**:
- 데이터 주도 설계로 밸런스 값을 코드 변경 없이 조정
- `src/data/` 파일의 상수만 수정하여 빠른 튜닝

### 리스크 3: 모바일 호환성

**설명**: 터치 입력과 Canvas 렌더링이 모바일 브라우저에서 일관되지 않을 수 있다.

**대응**:
- 터치 입력은 Optional 요구사항으로 분류
- 데스크톱 우선 개발 후 모바일 최적화 진행

### 리스크 4: LocalStorage 제한

**설명**: 사파리 프라이빗 모드 등에서 LocalStorage가 제한될 수 있다.

**대응**:
- try-catch로 Storage 접근 실패 처리
- 게임 플레이에 영향 없이 리더보드만 비활성화

---

## 전문가 상담 권장

### expert-frontend 상담 권장

이 SPEC에는 다음과 같은 프론트엔드 전문 영역이 포함되어 있습니다:

- **Canvas API 렌더링 아키텍처**: 게임 루프 최적화, 더블 버퍼링, 렌더링 파이프라인 설계
- **파티클 시스템 구현**: 오브젝트 풀링, 파티클 물리, Canvas 성능 최적화
- **애니메이션 시스템**: requestAnimationFrame 활용, 보간 기법, 이징 함수
- **입력 시스템**: 키보드/터치 이벤트 통합, 입력 큐잉 패턴
- **반응형 Canvas**: 화면 크기 대응, DPI 처리

`/moai:2-run SPEC-GAME-001` 실행 시 expert-frontend 에이전트와의 상담을 권장합니다.

---

## 추적성

| TAG | 마일스톤 | 구현 파일 |
|-----|---------|----------|
| SPEC-GAME-001-CORE | M1 | core/, systems/InputSystem.ts, rendering/Renderer.ts |
| SPEC-GAME-001-LEVEL | M2 | systems/LevelSystem.ts, data/levels.ts |
| SPEC-GAME-001-POWERUP | M2 | systems/PowerUpSystem.ts, data/powerups.ts |
| SPEC-GAME-001-SCORE | M2 | systems/ScoreSystem.ts |
| SPEC-GAME-001-UI | M3 | ui/, rendering/UIRenderer.ts |
| SPEC-GAME-001-STORAGE | M3 | utils/storage.ts |
| SPEC-GAME-001-RENDER | M4 | rendering/ParticleSystem.ts, rendering/AnimationManager.ts |
| SPEC-GAME-001-INPUT | M1, M4 | systems/InputSystem.ts |

---

## 구현 완료 보고 (Implementation Completion)

모든 마일스톤이 계획대로 구현 완료되었다.

| 마일스톤 | 상태 | 비고 |
|---------|------|------|
| M1: 프로젝트 설정 및 코어 엔진 | ✅ 완료 | 계획대로 구현 |
| M2: 게임 시스템 확장 | ✅ 완료 | 계획대로 구현 |
| M3: UI 및 리더보드 | ✅ 완료 | 계획대로 구현 |
| M4: 비주얼 이펙트 및 폴리싱 | ✅ 완료 | 계획대로 구현 |

### 계획 대비 추가 구현

- `tests/core/Grid.test.ts` - 그리드 시스템 테스트 추가
- `tests/systems/InputSystem.test.ts` - 입력 시스템 테스트 추가
- `tests/utils/math.test.ts` - 수학 유틸리티 테스트 추가
- `tests/utils/random.test.ts` - 랜덤 유틸리티 테스트 추가
- `tests/rendering/ParticleSystem.test.ts` - 파티클 시스템 테스트 추가
- `tests/rendering/AnimationManager.test.ts` - 애니메이션 매니저 테스트 추가

---

*계획 버전: 1.0.0*
*최종 수정일: 2026-02-11*
