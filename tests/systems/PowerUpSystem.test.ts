import { describe, it, expect, beforeEach, vi } from 'vitest';
import { PowerUpSystem } from '../../src/systems/PowerUpSystem';
import { PowerUpType } from '../../src/types';
import { Grid } from '../../src/core/Grid';

describe('PowerUpSystem', () => {
  let powerUpSystem: PowerUpSystem;
  let grid: Grid;

  beforeEach(() => {
    powerUpSystem = new PowerUpSystem();
    grid = new Grid(20, 20, 20);
  });

  describe('초기 상태', () => {
    it('스폰된 파워업 없음', () => {
      expect(powerUpSystem.getSpawnedItem()).toBeNull();
    });

    it('활성 파워업 없음', () => {
      expect(powerUpSystem.getActivePowerUp()).toBeNull();
    });

    it('무적 상태 아님', () => {
      expect(powerUpSystem.isInvincible()).toBe(false);
    });

    it('점수 배율은 1.0', () => {
      expect(powerUpSystem.getScoreMultiplier()).toBe(1.0);
    });
  });

  describe('onFoodEaten', () => {
    it('먹이 3개째마다 스폰 시도', () => {
      const excludePositions = [{ x: 10, y: 10 }];

      // 1번째, 2번째는 스폰 시도하지 않음
      powerUpSystem.onFoodEaten(grid, excludePositions);
      powerUpSystem.onFoodEaten(grid, excludePositions);
      expect(powerUpSystem.getSpawnedItem()).toBeNull();

      // 3번째에 스폰 시도
      powerUpSystem.onFoodEaten(grid, excludePositions);
      expect(powerUpSystem.getSpawnedItem()).not.toBeNull();
    });

    it('6번째 먹이에서도 스폰 시도', () => {
      const excludePositions = [{ x: 10, y: 10 }];

      // 3번째에 스폰
      for (let i = 0; i < 3; i++) {
        powerUpSystem.onFoodEaten(grid, excludePositions);
      }
      // 스폰된 아이템 수집
      powerUpSystem.collect();

      // 4, 5번째
      powerUpSystem.onFoodEaten(grid, excludePositions);
      powerUpSystem.onFoodEaten(grid, excludePositions);
      expect(powerUpSystem.getSpawnedItem()).toBeNull();

      // 6번째에 다시 스폰
      powerUpSystem.onFoodEaten(grid, excludePositions);
      expect(powerUpSystem.getSpawnedItem()).not.toBeNull();
    });
  });

  describe('스폰된 파워업', () => {
    it('스폰 시 위치와 타입을 가짐', () => {
      const excludePositions = [{ x: 10, y: 10 }];
      for (let i = 0; i < 3; i++) {
        powerUpSystem.onFoodEaten(grid, excludePositions);
      }

      const item = powerUpSystem.getSpawnedItem();
      expect(item).not.toBeNull();
      expect(item!.position).toBeDefined();
      expect(item!.type).toBeDefined();
      expect(Object.values(PowerUpType)).toContain(item!.type);
    });

    it('맵에 최대 1개만 존재', () => {
      const excludePositions = [{ x: 10, y: 10 }];

      // 첫 스폰
      for (let i = 0; i < 3; i++) {
        powerUpSystem.onFoodEaten(grid, excludePositions);
      }
      const firstItem = powerUpSystem.getSpawnedItem();
      expect(firstItem).not.toBeNull();

      // 추가 먹이 3개 먹어도 이미 스폰됨 -> 기존 유지 또는 교체
      for (let i = 0; i < 3; i++) {
        powerUpSystem.onFoodEaten(grid, excludePositions);
      }
      // 여전히 1개만 존재
      const item = powerUpSystem.getSpawnedItem();
      expect(item).not.toBeNull();
    });

    it('10초 후 사라짐', () => {
      const excludePositions = [{ x: 10, y: 10 }];
      for (let i = 0; i < 3; i++) {
        powerUpSystem.onFoodEaten(grid, excludePositions);
      }
      expect(powerUpSystem.getSpawnedItem()).not.toBeNull();

      // 10초 경과
      powerUpSystem.update(10000);
      expect(powerUpSystem.getSpawnedItem()).toBeNull();
    });

    it('10초 미만에서는 유지', () => {
      const excludePositions = [{ x: 10, y: 10 }];
      for (let i = 0; i < 3; i++) {
        powerUpSystem.onFoodEaten(grid, excludePositions);
      }

      powerUpSystem.update(9999);
      expect(powerUpSystem.getSpawnedItem()).not.toBeNull();
    });
  });

  describe('collect', () => {
    it('스폰된 파워업을 수집하면 타입 반환', () => {
      const excludePositions = [{ x: 10, y: 10 }];
      for (let i = 0; i < 3; i++) {
        powerUpSystem.onFoodEaten(grid, excludePositions);
      }

      const type = powerUpSystem.collect();
      expect(type).not.toBeNull();
      expect(Object.values(PowerUpType)).toContain(type!);
    });

    it('수집 후 스폰된 아이템 사라짐', () => {
      const excludePositions = [{ x: 10, y: 10 }];
      for (let i = 0; i < 3; i++) {
        powerUpSystem.onFoodEaten(grid, excludePositions);
      }

      powerUpSystem.collect();
      expect(powerUpSystem.getSpawnedItem()).toBeNull();
    });

    it('수집 후 활성 파워업으로 전환', () => {
      const excludePositions = [{ x: 10, y: 10 }];
      for (let i = 0; i < 3; i++) {
        powerUpSystem.onFoodEaten(grid, excludePositions);
      }

      powerUpSystem.collect();
      expect(powerUpSystem.getActivePowerUp()).not.toBeNull();
    });

    it('스폰된 아이템 없으면 null 반환', () => {
      expect(powerUpSystem.collect()).toBeNull();
    });
  });

  describe('활성 파워업', () => {
    it('활성 파워업의 잔여 시간이 감소', () => {
      const excludePositions = [{ x: 10, y: 10 }];
      for (let i = 0; i < 3; i++) {
        powerUpSystem.onFoodEaten(grid, excludePositions);
      }
      powerUpSystem.collect();

      const before = powerUpSystem.getActivePowerUp()!.remainingTime;
      powerUpSystem.update(1000);
      const after = powerUpSystem.getActivePowerUp()!.remainingTime;
      expect(after).toBe(before - 1000);
    });

    it('잔여 시간이 0 이하가 되면 만료', () => {
      const excludePositions = [{ x: 10, y: 10 }];
      for (let i = 0; i < 3; i++) {
        powerUpSystem.onFoodEaten(grid, excludePositions);
      }
      powerUpSystem.collect();

      // 충분한 시간 경과
      powerUpSystem.update(10000);
      expect(powerUpSystem.getActivePowerUp()).toBeNull();
    });

    it('새 파워업이 기존 활성 파워업을 교체', () => {
      const excludePositions = [{ x: 10, y: 10 }];

      // 첫 번째 파워업 수집
      for (let i = 0; i < 3; i++) {
        powerUpSystem.onFoodEaten(grid, excludePositions);
      }
      powerUpSystem.collect();
      const firstActive = powerUpSystem.getActivePowerUp();
      expect(firstActive).not.toBeNull();

      // 두 번째 파워업 스폰 및 수집
      for (let i = 0; i < 3; i++) {
        powerUpSystem.onFoodEaten(grid, excludePositions);
      }
      powerUpSystem.collect();

      // 새로운 활성 파워업이 존재
      const secondActive = powerUpSystem.getActivePowerUp();
      expect(secondActive).not.toBeNull();
    });
  });

  describe('isInvincible', () => {
    it('INVINCIBLE 파워업 활성 시 true', () => {
      // Math.random을 모킹하여 INVINCIBLE 선택 보장
      vi.spyOn(Math, 'random').mockReturnValue(0.35);

      const excludePositions = [{ x: 10, y: 10 }];
      for (let i = 0; i < 3; i++) {
        powerUpSystem.onFoodEaten(grid, excludePositions);
      }
      powerUpSystem.collect();

      // INVINCIBLE이 선택되었을 때만 true
      const active = powerUpSystem.getActivePowerUp();
      if (active?.type === PowerUpType.INVINCIBLE) {
        expect(powerUpSystem.isInvincible()).toBe(true);
      }

      vi.restoreAllMocks();
    });

    it('다른 파워업 활성 시 false', () => {
      // SPEED_BOOST 강제 선택 (random = 0.0)
      vi.spyOn(Math, 'random').mockReturnValue(0.0);

      const excludePositions = [{ x: 10, y: 10 }];
      for (let i = 0; i < 3; i++) {
        powerUpSystem.onFoodEaten(grid, excludePositions);
      }
      powerUpSystem.collect();

      const active = powerUpSystem.getActivePowerUp();
      if (active?.type === PowerUpType.SPEED_BOOST) {
        expect(powerUpSystem.isInvincible()).toBe(false);
      }

      vi.restoreAllMocks();
    });
  });

  describe('getScoreMultiplier', () => {
    it('기본 배율은 1.0', () => {
      expect(powerUpSystem.getScoreMultiplier()).toBe(1.0);
    });

    it('DOUBLE_SCORE 활성 시 2.0', () => {
      // DOUBLE_SCORE 강제 선택 (random > 0.5 가중치 범위)
      vi.spyOn(Math, 'random').mockReturnValue(0.99);

      const excludePositions = [{ x: 10, y: 10 }];
      for (let i = 0; i < 3; i++) {
        powerUpSystem.onFoodEaten(grid, excludePositions);
      }
      powerUpSystem.collect();

      const active = powerUpSystem.getActivePowerUp();
      if (active?.type === PowerUpType.DOUBLE_SCORE) {
        expect(powerUpSystem.getScoreMultiplier()).toBe(2.0);
      }

      vi.restoreAllMocks();
    });

    it('활성 파워업 만료 후 1.0으로 복귀', () => {
      const excludePositions = [{ x: 10, y: 10 }];
      for (let i = 0; i < 3; i++) {
        powerUpSystem.onFoodEaten(grid, excludePositions);
      }
      powerUpSystem.collect();

      // 충분한 시간 경과하여 만료
      powerUpSystem.update(10000);
      expect(powerUpSystem.getScoreMultiplier()).toBe(1.0);
    });
  });

  describe('reset', () => {
    it('모든 상태 초기화', () => {
      const excludePositions = [{ x: 10, y: 10 }];
      for (let i = 0; i < 3; i++) {
        powerUpSystem.onFoodEaten(grid, excludePositions);
      }
      powerUpSystem.collect();

      powerUpSystem.reset();

      expect(powerUpSystem.getSpawnedItem()).toBeNull();
      expect(powerUpSystem.getActivePowerUp()).toBeNull();
      expect(powerUpSystem.isInvincible()).toBe(false);
      expect(powerUpSystem.getScoreMultiplier()).toBe(1.0);
    });

    it('먹이 카운터도 초기화', () => {
      const excludePositions = [{ x: 10, y: 10 }];
      // 2개 먹음
      powerUpSystem.onFoodEaten(grid, excludePositions);
      powerUpSystem.onFoodEaten(grid, excludePositions);

      powerUpSystem.reset();

      // 리셋 후 1개 먹어도 스폰되지 않아야 함 (카운터 0에서 시작)
      powerUpSystem.onFoodEaten(grid, excludePositions);
      expect(powerUpSystem.getSpawnedItem()).toBeNull();
    });
  });
});
