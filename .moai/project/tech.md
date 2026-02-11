# Snake Game 2026 - 기술 문서

## 기술 스택 상세

### 핵심 기술

| 기술 | 버전 | 용도 |
|------|------|------|
| TypeScript | 5.x | 주요 개발 언어 |
| HTML5 Canvas API | - | 게임 그래픽 렌더링 |
| Vite | 6.x | 빌드 도구 및 개발 서버 |
| Vitest | 3.x | 단위/통합 테스트 프레임워크 |
| ESLint | 9.x | 코드 린팅 |
| Prettier | 3.x | 코드 포맷팅 |
| npm | 10.x | 패키지 관리 |

---

## 기술 선택 근거

### TypeScript

**선택 이유**:

- **타입 안전성**: 게임 개발에서 흔히 발생하는 좌표, 방향, 상태 관련 버그를 컴파일 타임에 방지한다. Position, Direction, GameState 등의 타입을 명확히 정의하여 런타임 오류를 크게 줄인다.
- **IDE 지원**: 자동 완성, 리팩토링, 타입 체크 등 강력한 개발 도구 지원으로 생산성이 향상된다.
- **코드 문서화**: 인터페이스와 타입 정의가 곧 문서 역할을 하여 코드의 의도를 명확하게 전달한다.
- **확장성**: 프로젝트가 커질수록 타입 시스템의 이점이 커지며, 새로운 기능 추가 시 안전한 리팩토링이 가능하다.

### HTML5 Canvas API

**선택 이유**:

- **별도 의존성 불필요**: 브라우저 내장 API이므로 추가 라이브러리 없이 2D 그래픽을 구현할 수 있다.
- **고성능 렌더링**: requestAnimationFrame과 결합하여 60fps의 부드러운 애니메이션을 구현한다.
- **학습 투자 가치**: Canvas API는 웹 게임 개발의 기초로, 이 프로젝트에서 익힌 지식이 다른 프로젝트에도 활용 가능하다.
- **픽셀 단위 제어**: 파티클 효과, 커스텀 애니메이션 등 세밀한 그래픽 제어가 가능하다.

**WebGL 미선택 이유**: 스네이크 게임의 그래픽 복잡도는 2D Canvas로 충분하며, WebGL은 3D 렌더링이나 대규모 파티클 시스템이 필요한 경우에 적합하다.

### Vite

**선택 이유**:

- **빠른 개발 서버**: ESM 기반 HMR(Hot Module Replacement)로 코드 변경 사항이 밀리초 단위로 반영된다.
- **TypeScript 네이티브 지원**: 별도 설정 없이 TypeScript 파일을 즉시 처리한다.
- **최적화된 빌드**: Rollup 기반 프로덕션 빌드로 코드 스플리팅, 트리 쉐이킹, 압축을 자동 수행한다.
- **간결한 설정**: 최소한의 설정으로 프로젝트를 시작할 수 있으며, 필요 시 유연하게 확장 가능하다.

**Webpack 미선택 이유**: 스네이크 게임 규모의 프로젝트에서 Webpack의 복잡한 설정은 과도하며, Vite가 더 빠른 개발 경험을 제공한다.

### Vitest

**선택 이유**:

- **Vite 네이티브 통합**: Vite의 설정과 플러그인을 그대로 활용하여 별도의 테스트 환경 설정이 불필요하다.
- **Jest 호환 API**: Jest와 동일한 API(describe, it, expect)를 제공하여 학습 비용이 낮다.
- **빠른 실행 속도**: ESM 네이티브 지원으로 테스트 실행이 빠르다.
- **TypeScript 지원**: 별도 설정 없이 TypeScript 테스트 파일을 실행한다.

### ESLint + Prettier

**선택 이유**:

- **ESLint**: TypeScript 전용 규칙(typescript-eslint)으로 타입 관련 코딩 표준을 강제한다.
- **Prettier**: 코드 포맷팅을 자동화하여 팀 내 스타일 논쟁을 없앤다.
- **통합 사용**: ESLint는 코드 품질(잠재적 버그, 안티패턴) 검사, Prettier는 코드 스타일(들여쓰기, 따옴표 등) 통일을 각각 담당한다.

---

## 개발 환경 요구사항

### 필수 소프트웨어

| 소프트웨어 | 최소 버전 | 권장 버전 | 용도 |
|-----------|----------|----------|------|
| Node.js | 20.x LTS | 22.x LTS | JavaScript 런타임 |
| npm | 10.x | 10.x | 패키지 관리 |
| Git | 2.x | 최신 | 버전 관리 |

### 권장 IDE 및 확장

**VS Code 권장 확장**:

- **TypeScript**: 기본 내장 (별도 설치 불필요)
- **ESLint**: dbaeumer.vscode-eslint
- **Prettier**: esbenp.prettier-vscode
- **Vitest**: vitest.explorer

### 환경 설정

프로젝트 초기 설정 절차는 다음과 같다.

```bash
# 저장소 복제
git clone <repository-url>
cd snake-game-2026

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 테스트 실행
npm run test

# 프로덕션 빌드
npm run build
```

---

## 빌드 및 배포 설정

### package.json 스크립트 구성

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "test": "vitest",
    "test:run": "vitest run",
    "test:coverage": "vitest run --coverage",
    "lint": "eslint src/",
    "lint:fix": "eslint src/ --fix",
    "format": "prettier --write src/",
    "format:check": "prettier --check src/",
    "type-check": "tsc --noEmit"
  }
}
```

**스크립트 설명**:

- `dev`: Vite 개발 서버를 실행한다 (HMR 지원, 기본 포트 5173)
- `build`: TypeScript 타입 체크 후 프로덕션 빌드를 생성한다
- `preview`: 빌드 결과물을 로컬에서 미리보기 서버로 제공한다
- `test`: Vitest를 감시(watch) 모드로 실행한다
- `test:run`: 테스트를 한 번 실행하고 종료한다 (CI 용)
- `test:coverage`: 코드 커버리지 리포트와 함께 테스트를 실행한다
- `lint`: ESLint로 코드 품질을 검사한다
- `lint:fix`: ESLint 규칙 위반을 자동 수정한다
- `format`: Prettier로 코드를 자동 포맷팅한다
- `format:check`: 코드 포맷팅 상태를 확인한다 (CI 용)
- `type-check`: TypeScript 타입 체크만 수행한다 (출력 파일 생성 없음)

### Vite 설정

```typescript
// vite.config.ts
import { defineConfig } from 'vite';

export default defineConfig({
  // 기본 경로 설정 (GitHub Pages 배포 시 변경)
  base: '/',

  // 빌드 옵션
  build: {
    // 빌드 결과물 디렉토리
    outDir: 'dist',
    // 소스맵 생성 (디버깅용)
    sourcemap: true,
    // 타겟 브라우저
    target: 'es2020',
  },

  // 개발 서버 옵션
  server: {
    // 포트 번호
    port: 5173,
    // 브라우저 자동 열기
    open: true,
  },
});
```

### TypeScript 설정

```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "declaration": true,
    "sourceMap": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"]
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist", "tests"]
}
```

**주요 설정 설명**:

- `strict: true`: 엄격한 타입 체크를 활성화한다
- `target: ES2020`: 모던 브라우저를 타겟으로 하여 최신 JavaScript 기능을 활용한다
- `moduleResolution: bundler`: Vite와 호환되는 모듈 해석 방식을 사용한다
- `lib: ["ES2020", "DOM"]`: DOM API(Canvas 포함)와 ES2020 표준 라이브러리를 사용한다

### 배포 설정

#### GitHub Pages 배포

GitHub Actions를 활용한 자동 배포를 구성할 수 있다.

```yaml
# .github/workflows/deploy.yml
name: 배포

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: 'npm'
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

GitHub Pages로 배포할 경우 `vite.config.ts`의 `base`를 `/<repository-name>/`으로 변경해야 한다.

#### Vercel 배포

Vercel은 별도 설정 없이 자동으로 Vite 프로젝트를 감지하고 배포한다.

```bash
# Vercel CLI를 통한 배포
npx vercel
```

#### Netlify 배포

Netlify 설정 파일을 프로젝트 루트에 추가한다.

```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = "dist"
```

---

## 테스트 전략

### 테스트 계층

본 프로젝트는 세 단계의 테스트 계층을 적용한다.

#### 1. 단위 테스트 (Unit Tests)

개별 모듈의 독립적 동작을 검증한다.

**대상**:

- `Snake.ts`: 이동, 성장, 방향 전환 로직
- `Collision.ts`: 각 충돌 유형별 감지 정확성
- `ScoreSystem.ts`: 점수 계산, 배수 적용 정확성
- `LevelSystem.ts`: 레벨업 조건, 속도 계수 계산
- `PowerUpSystem.ts`: 아이템 효과 적용 및 만료
- `storage.ts`: 데이터 저장/로드 정확성

**테스트 예시**:

```typescript
// tests/core/Snake.test.ts
import { describe, it, expect } from 'vitest';
import { Snake } from '../../src/core/Snake';

describe('Snake', () => {
  it('초기 위치에서 올바르게 생성된다', () => {
    const snake = new Snake({ x: 5, y: 5 });
    expect(snake.head).toEqual({ x: 5, y: 5 });
    expect(snake.length).toBe(1);
  });

  it('이동 시 머리가 올바른 방향으로 이동한다', () => {
    const snake = new Snake({ x: 5, y: 5 });
    snake.move('RIGHT');
    expect(snake.head).toEqual({ x: 6, y: 5 });
  });

  it('먹이를 먹으면 길이가 늘어난다', () => {
    const snake = new Snake({ x: 5, y: 5 });
    snake.grow();
    snake.move('RIGHT');
    expect(snake.length).toBe(2);
  });

  it('반대 방향으로는 전환할 수 없다', () => {
    const snake = new Snake({ x: 5, y: 5 });
    snake.setDirection('RIGHT');
    snake.setDirection('LEFT'); // 무시되어야 함
    expect(snake.direction).toBe('RIGHT');
  });
});
```

#### 2. 통합 테스트 (Integration Tests)

모듈 간 상호작용을 검증한다.

**대상**:

- Game + Snake + Food: 뱀이 먹이를 먹었을 때 점수 증가 및 새 먹이 생성
- Game + LevelSystem: 레벨업 조건 달성 시 난이도 변경
- Game + PowerUpSystem + ScoreSystem: 파워업 아이템이 점수에 미치는 영향
- Leaderboard + storage: 점수 저장 및 순위 정렬

#### 3. 시각 테스트 (수동)

Canvas 렌더링 결과를 직접 확인한다.

**대상**:

- 파티클 효과의 시각적 자연스러움
- 애니메이션의 부드러움 (60fps 유지 여부)
- UI 요소의 올바른 배치와 가독성
- 다양한 화면 크기에서의 렌더링

### 테스트 커버리지 목표

| 영역 | 목표 커버리지 | 우선순위 |
|------|------------|---------|
| `src/core/` | 90% 이상 | 최우선 |
| `src/systems/` | 85% 이상 | 높음 |
| `src/utils/` | 85% 이상 | 높음 |
| `src/data/` | 70% 이상 | 보통 |
| `src/ui/` | 50% 이상 | 낮음 |
| `src/rendering/` | 30% 이상 | 최저 |

**커버리지 방침**:

- 게임 로직(`core/`, `systems/`)은 높은 커버리지를 유지한다
- 렌더링 관련 코드는 Canvas API 의존성이 강하므로 단위 테스트보다 수동 시각 테스트에 의존한다
- UI 컴포넌트는 DOM 의존성을 모킹하여 로직 부분을 테스트한다

### Vitest 설정

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // 테스트 환경
    environment: 'jsdom',
    // 글로벌 설정 (describe, it, expect를 import 없이 사용)
    globals: true,
    // 테스트 파일 패턴
    include: ['tests/**/*.test.ts'],
    // 커버리지 설정
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['src/**/*.ts'],
      exclude: ['src/main.ts', 'src/**/*.d.ts'],
      // 최소 커버리지 임계값
      thresholds: {
        statements: 80,
        branches: 75,
        functions: 80,
        lines: 80,
      },
    },
  },
});
```

### CI/CD 테스트 파이프라인

```yaml
# .github/workflows/test.yml
name: 테스트

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
          cache: 'npm'
      - run: npm ci
      - run: npm run type-check
      - run: npm run lint
      - run: npm run format:check
      - run: npm run test:coverage
```

---

## 성능 고려사항

### 렌더링 최적화

- **requestAnimationFrame**: 브라우저의 화면 갱신 주기에 맞춰 렌더링하여 불필요한 연산을 방지한다
- **더블 버퍼링**: 오프스크린 Canvas에 먼저 그린 후 메인 Canvas에 복사하여 깜빡임을 방지한다 (필요 시 적용)
- **더티 렉트**: 변경된 영역만 다시 그려 전체 화면 다시 그리기를 피한다 (최적화 필요 시)

### 메모리 관리

- **오브젝트 풀링**: 파티클 등 자주 생성/파괴되는 객체는 풀링으로 GC 부하를 줄인다
- **이벤트 리스너 정리**: 화면 전환 시 불필요한 이벤트 리스너를 제거하여 메모리 누수를 방지한다

### 입력 처리

- **입력 큐잉**: 빠른 연속 입력을 큐에 저장하여 프레임 간 입력 손실을 방지한다
- **디바운싱**: 불필요한 중복 입력을 걸러낸다

---

*문서 버전: 1.0.0*
*최종 수정일: 2026-02-11*
