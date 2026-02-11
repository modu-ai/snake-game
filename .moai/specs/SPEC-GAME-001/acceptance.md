# SPEC-GAME-001: 수락 기준

## 메타데이터

| 항목 | 값 |
|------|------|
| SPEC ID | SPEC-GAME-001 |
| 제목 | 모던 스네이크 게임 수락 기준 |
| 형식 | Given-When-Then (Gherkin) |

---

## 코어 게임 엔진 (SPEC-GAME-001-CORE)

### AC-001: 뱀 이동

```gherkin
Scenario: 뱀이 방향키 입력에 따라 이동한다
  Given 뱀이 위치 (5, 5)에서 오른쪽으로 이동 중이다
  When 게임 루프가 1틱 실행된다
  Then 뱀의 머리가 위치 (6, 5)에 있어야 한다

Scenario: 뱀이 WASD 입력에도 응답한다
  Given 뱀이 위치 (5, 5)에 있다
  When 사용자가 'W' 키를 누른다
  Then 뱀의 방향이 위쪽으로 변경된다

Scenario: 뱀이 반대 방향으로 전환할 수 없다
  Given 뱀이 오른쪽으로 이동 중이다
  When 사용자가 왼쪽 방향키를 누른다
  Then 뱀의 방향은 여전히 오른쪽이어야 한다

Scenario: 뱀이 90도 방향 전환은 가능하다
  Given 뱀이 오른쪽으로 이동 중이다
  When 사용자가 위쪽 방향키를 누른다
  Then 뱀의 방향이 위쪽으로 변경된다
```

### AC-002: 먹이 시스템

```gherkin
Scenario: 뱀이 먹이를 먹으면 성장한다
  Given 뱀의 길이가 3이고 먹이가 뱀 머리의 다음 위치에 있다
  When 게임 루프가 1틱 실행된다
  Then 뱀의 길이가 4가 되어야 한다
  And 새로운 먹이가 유효한 위치에 생성되어야 한다

Scenario: 먹이는 뱀의 몸체 위에 생성되지 않는다
  Given 뱀이 그리드의 여러 위치를 차지하고 있다
  When 새로운 먹이가 생성된다
  Then 먹이의 위치는 뱀의 몸체와 겹치지 않아야 한다

Scenario: 먹이는 장애물 위에 생성되지 않는다
  Given 현재 레벨에 장애물이 배치되어 있다
  When 새로운 먹이가 생성된다
  Then 먹이의 위치는 장애물과 겹치지 않아야 한다
```

### AC-003: 충돌 감지

```gherkin
Scenario: 뱀이 벽에 충돌하면 게임이 종료된다
  Given 뱀의 머리가 그리드 오른쪽 가장자리(x=19)에 있고 오른쪽으로 이동 중이다
  When 게임 루프가 1틱 실행된다
  Then 게임 상태가 GAME_OVER로 전환되어야 한다

Scenario: 뱀이 자신의 몸체와 충돌하면 게임이 종료된다
  Given 뱀의 길이가 5 이상이고 자기 몸체를 향해 이동 중이다
  When 뱀의 머리가 자기 몸체 위치와 일치한다
  Then 게임 상태가 GAME_OVER로 전환되어야 한다

Scenario: 뱀이 장애물과 충돌하면 게임이 종료된다
  Given 레벨에 장애물이 위치 (10, 10)에 배치되어 있다
  And 뱀이 (10, 10)을 향해 이동 중이다
  When 뱀의 머리가 (10, 10)에 도달한다
  Then 게임 상태가 GAME_OVER로 전환되어야 한다
```

### AC-004: 게임 상태 관리

```gherkin
Scenario: 게임 시작 시 PLAYING 상태로 전환된다
  Given 게임 상태가 MENU이다
  When 사용자가 "게임 시작" 버튼을 선택한다
  Then 게임 상태가 PLAYING으로 전환되어야 한다
  And 뱀이 초기 위치에 길이 3으로 생성되어야 한다

Scenario: ESC 키로 일시정지 토글
  Given 게임 상태가 PLAYING이다
  When 사용자가 ESC 키를 누른다
  Then 게임 상태가 PAUSED로 전환되어야 한다
  And 게임 루프의 업데이트가 중단되어야 한다

Scenario: 일시정지에서 계속하기
  Given 게임 상태가 PAUSED이다
  When 사용자가 "계속하기"를 선택한다
  Then 게임 상태가 PLAYING으로 전환되어야 한다
  And 게임 루프가 재개되어야 한다
```

---

## 레벨 시스템 (SPEC-GAME-001-LEVEL)

### AC-005: 레벨 진행

```gherkin
Scenario: 점수가 목표에 도달하면 레벨업된다
  Given 현재 레벨이 1이고 목표 점수가 50이다
  When 플레이어의 누적 점수가 50에 도달한다
  Then 현재 레벨이 2로 변경되어야 한다
  And 뱀의 이동 속도가 1.2배로 증가해야 한다

Scenario: 레벨업 시 장애물이 추가된다
  Given 현재 레벨이 1이고 장애물이 없다
  When 레벨 2로 진행한다
  Then 그리드에 2개의 장애물이 배치되어야 한다
  And 장애물 위치는 뱀의 현재 몸체와 겹치지 않아야 한다

Scenario: 속도 배율이 레벨에 따라 증가한다
  Given 기본 이동 간격이 150ms이다
  When 현재 레벨이 3이다
  Then 이동 간격이 150 / 1.4 = 약 107ms이어야 한다
```

---

## 파워업 시스템 (SPEC-GAME-001-POWERUP)

### AC-006: 파워업 스폰

```gherkin
Scenario: 먹이 3개 획득 시 파워업 스폰 시도
  Given 마지막 파워업 스폰 이후 먹이를 2개 먹었다
  When 뱀이 3번째 먹이를 먹는다
  Then 파워업 아이템 스폰이 시도되어야 한다

Scenario: 맵에 동시에 1개의 파워업만 존재한다
  Given 맵에 이미 파워업 아이템이 존재한다
  When 파워업 스폰 조건이 충족된다
  Then 새로운 파워업이 스폰되지 않아야 한다

Scenario: 파워업은 유효한 위치에만 스폰된다
  Given 파워업 스폰 조건이 충족되었다
  When 파워업 아이템이 생성된다
  Then 파워업의 위치는 뱀, 먹이, 벽, 장애물과 겹치지 않아야 한다

Scenario: 미획득 파워업은 10초 후 소멸한다
  Given 파워업 아이템이 맵에 스폰되었다
  When 10초가 경과하고 뱀이 획득하지 않았다
  Then 파워업 아이템이 맵에서 제거되어야 한다
```

### AC-007: 파워업 효과

```gherkin
Scenario: 속도 부스트 파워업 활성화
  Given 속도 부스트 파워업이 맵에 존재한다
  When 뱀이 속도 부스트 아이템을 획득한다
  Then 뱀의 이동 속도가 1.5배로 증가해야 한다
  And 점수 배율이 1.5배로 증가해야 한다
  And 효과가 5초 동안 유지되어야 한다

Scenario: 무적 파워업 활성화
  Given 무적 파워업이 활성화되었다
  When 뱀의 머리가 벽과 충돌한다
  Then 게임이 종료되지 않아야 한다
  And 뱀에 무적 시각 효과가 표시되어야 한다

Scenario: 점수 2배 파워업 활성화
  Given 점수 2배 파워업이 활성화되었다
  And 기본 점수가 10이다
  When 뱀이 먹이를 먹는다
  Then 획득 점수가 기본 점수의 2배인 20 + (레벨 보너스 * 2)이어야 한다

Scenario: 파워업 효과 만료
  Given 속도 부스트 파워업이 활성 상태이다
  When 효과 지속 시간(5초)이 만료된다
  Then 뱀의 이동 속도가 원래대로 복구되어야 한다
  And 점수 배율이 1.0배로 복구되어야 한다

Scenario: 새 파워업이 기존 효과를 대체한다
  Given 무적 파워업이 활성 상태이다
  When 뱀이 점수 2배 파워업을 획득한다
  Then 무적 효과가 즉시 종료되어야 한다
  And 점수 2배 효과가 새로 시작되어야 한다
```

---

## 점수 시스템 (SPEC-GAME-001-SCORE)

### AC-008: 점수 계산

```gherkin
Scenario: 기본 점수 계산
  Given 현재 레벨이 1이고 파워업이 없다
  When 뱀이 먹이를 먹는다
  Then 점수가 12 (기본 10 + 레벨보너스 2) 증가해야 한다

Scenario: 레벨 보너스 적용
  Given 현재 레벨이 3이고 파워업이 없다
  When 뱀이 먹이를 먹는다
  Then 점수가 16 (기본 10 + 레벨보너스 6) 증가해야 한다

Scenario: 파워업 배율 적용
  Given 현재 레벨이 1이고 점수 2배 파워업이 활성화되었다
  When 뱀이 먹이를 먹는다
  Then 점수가 24 ((기본 10 + 레벨보너스 2) * 2.0) 증가해야 한다
```

---

## UI 및 리더보드 (SPEC-GAME-001-UI, SPEC-GAME-001-STORAGE)

### AC-009: 메인 메뉴

```gherkin
Scenario: 메인 메뉴가 올바르게 표시된다
  Given 게임이 처음 로드되었다
  When 메인 메뉴가 표시된다
  Then "게임 시작", "리더보드" 버튼이 표시되어야 한다

Scenario: 메인 메뉴에서 게임 시작
  Given 메인 메뉴가 표시되어 있다
  When 사용자가 "게임 시작"을 선택한다
  Then 레벨 1에서 게임이 시작되어야 한다
```

### AC-010: 리더보드

```gherkin
Scenario: 최고 점수가 리더보드에 기록된다
  Given 현재 리더보드에 5개의 기록이 있다
  And 최저 기록이 100점이다
  When 게임이 종료되고 최종 점수가 150점이다
  Then 닉네임 입력 화면이 표시되어야 한다
  And 닉네임 입력 후 리더보드에 150점이 추가되어야 한다

Scenario: Top 10에 해당하지 않으면 기록하지 않는다
  Given 리더보드에 10개의 기록이 있고 최저 기록이 200점이다
  When 게임이 종료되고 최종 점수가 100점이다
  Then 닉네임 입력 화면이 표시되지 않아야 한다

Scenario: 리더보드가 점수 내림차순으로 정렬된다
  Given 리더보드에 여러 기록이 있다
  When 리더보드 화면이 표시된다
  Then 기록이 점수 내림차순으로 정렬되어 표시되어야 한다

Scenario: LocalStorage 접근 실패 시 게임은 계속된다
  Given LocalStorage가 사용 불가능한 환경이다
  When 게임이 종료된다
  Then 게임오버 화면은 정상적으로 표시되어야 한다
  And 리더보드 기록 저장만 건너뛰어야 한다
```

### AC-011: HUD

```gherkin
Scenario: HUD에 현재 점수와 레벨이 표시된다
  Given 게임이 진행 중이다
  When 화면이 렌더링된다
  Then 현재 점수와 레벨 번호가 화면에 표시되어야 한다

Scenario: 활성 파워업이 HUD에 표시된다
  Given 무적 파워업이 활성 상태이고 남은 시간이 5초이다
  When 화면이 렌더링된다
  Then 무적 아이콘과 남은 시간 타이머가 HUD에 표시되어야 한다
```

---

## 비주얼 이펙트 (SPEC-GAME-001-RENDER)

### AC-012: 파티클 효과

```gherkin
Scenario: 먹이 획득 시 파티클이 발생한다
  Given 뱀이 먹이를 먹었다
  When 먹이 획득 이벤트가 발생한다
  Then 먹이 위치에서 8~12개의 파티클이 생성되어야 한다
  And 파티클이 0.5초 동안 퍼지며 사라져야 한다

Scenario: 레벨업 시 파티클이 발생한다
  Given 레벨업 이벤트가 발생했다
  When 레벨 전환이 시작된다
  Then 20~30개의 골드/화이트 파티클이 생성되어야 한다
  And 파티클이 1.0초 동안 표시되어야 한다

Scenario: 파티클 수 상한 준수
  Given 화면에 이미 90개의 파티클이 활성화되어 있다
  When 새로운 파티클 생성 이벤트가 발생한다
  Then 총 파티클 수가 100개를 초과하지 않아야 한다
```

### AC-013: 애니메이션

```gherkin
Scenario: 뱀 이동이 부드럽게 보간된다
  Given 뱀이 격자 (5,5)에서 (6,5)로 이동한다
  When 중간 프레임이 렌더링된다
  Then 뱀의 시각적 위치가 (5,5)와 (6,5) 사이에 보간되어야 한다

Scenario: 화면 전환에 페이드 효과가 적용된다
  Given 게임 상태가 MENU에서 PLAYING으로 전환된다
  When 전환 애니메이션이 실행된다
  Then 화면이 점진적으로 페이드 인 되어야 한다
```

---

## 입력 시스템 (SPEC-GAME-001-INPUT)

### AC-014: 키보드 입력

```gherkin
Scenario: 빠른 연속 입력이 큐잉된다
  Given 뱀이 오른쪽으로 이동 중이다
  When 같은 프레임 내에서 위쪽, 왼쪽 순서로 입력한다
  Then 첫 번째 틱에서 위쪽으로, 두 번째 틱에서 왼쪽으로 전환되어야 한다

Scenario: 게임오버 상태에서 방향 입력이 무시된다
  Given 게임 상태가 GAME_OVER이다
  When 사용자가 방향키를 누른다
  Then 게임 내 뱀 조작에 영향이 없어야 한다
```

### AC-015: 터치 입력 (선택)

```gherkin
Scenario: 스와이프로 방향 전환
  Given 뱀이 오른쪽으로 이동 중이고 터치 입력이 지원된다
  When 사용자가 위쪽으로 스와이프한다
  Then 뱀의 방향이 위쪽으로 변경되어야 한다
```

---

## 품질 게이트 (Quality Gates)

### 테스트 커버리지

| 영역 | 목표 커버리지 |
|------|------------|
| `src/core/` | 90% 이상 |
| `src/systems/` | 85% 이상 |
| `src/utils/` | 85% 이상 |
| `src/data/` | 70% 이상 |
| `src/ui/` | 50% 이상 |
| `src/rendering/` | 30% 이상 |

### TRUST 5 검증

- **Tested**: 핵심 게임 로직 85%+ 커버리지, 모든 EARS 요구사항에 대응하는 테스트 존재
- **Readable**: 명확한 네이밍, 한국어 주석, TypeScript strict 모드 준수
- **Unified**: ESLint + Prettier 포맷팅 통과, 일관된 코드 스타일
- **Secured**: 사용자 입력 검증, LocalStorage 에러 핸들링, XSS 방지 (닉네임 입력)
- **Trackable**: Conventional Commits, SPEC ID 참조, 변경 이력 추적

### 성능 기준

- 게임 루프: 60fps 유지 (파티클 100개 활성 시에도)
- 입력 응답: 1프레임(~16.7ms) 이내
- 초기 로딩: 3초 이내 (프로덕션 빌드)
- 빌드 크기: 500KB 이하 (gzip 압축 후)

### Definition of Done

1. 모든 EARS 요구사항(REQ-001 ~ REQ-005)이 구현되었다
2. 모든 수락 기준(AC-001 ~ AC-015)이 통과한다
3. 테스트 커버리지가 영역별 목표를 달성한다
4. TypeScript 컴파일 오류가 0개이다
5. ESLint 오류가 0개이다
6. 60fps에서 원활하게 동작한다
7. Chrome, Firefox, Safari, Edge에서 정상 동작한다

---

## 추적성

| 수락 기준 | 요구사항 | TAG |
|----------|---------|-----|
| AC-001 ~ AC-004 | REQ-001, REQ-002-01~03, REQ-002-08~09, REQ-004-01, REQ-004-04 | SPEC-GAME-001-CORE |
| AC-005 | REQ-002-04, REQ-003-05 | SPEC-GAME-001-LEVEL |
| AC-006 ~ AC-007 | REQ-002-05~06, REQ-003-02~04, REQ-004-03 | SPEC-GAME-001-POWERUP |
| AC-008 | REQ-002-02 | SPEC-GAME-001-SCORE |
| AC-009 ~ AC-011 | REQ-002-07~09, REQ-004-05, REQ-005-03 | SPEC-GAME-001-UI, SPEC-GAME-001-STORAGE |
| AC-012 ~ AC-013 | REQ-001-03, REQ-002-10~11 | SPEC-GAME-001-RENDER |
| AC-014 ~ AC-015 | REQ-002-01, REQ-005-01 | SPEC-GAME-001-INPUT |

---

*수락 기준 버전: 1.0.0*
*최종 수정일: 2026-02-11*
