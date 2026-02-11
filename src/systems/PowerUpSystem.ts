/**
 * 파워업 시스템
 * 파워업 스폰, 수집, 활성화, 만료를 관리
 */

import { Position, PowerUpType } from '../types';
import { Grid } from '../core/Grid';
import { POWERUP_CONFIGS, getRandomPowerUpType } from '../data/powerups';

/** 스폰된 파워업 아이템 정보 */
interface SpawnedPowerUp {
  position: Position;
  type: PowerUpType;
  /** 남은 표시 시간 (밀리초) */
  displayTime: number;
}

/** 활성화된 파워업 정보 */
interface ActivePowerUp {
  type: PowerUpType;
  remainingTime: number;
}

/** 파워업 스폰 간격 (먹이 수) */
const SPAWN_FOOD_INTERVAL = 3;

/** 스폰된 파워업 표시 시간 (밀리초) */
const SPAWN_DISPLAY_TIME = 10000;

export class PowerUpSystem {
  /** 활성 파워업 */
  private _activePowerUp: ActivePowerUp | null;
  /** 스폰된 아이템 */
  private _spawnedItem: SpawnedPowerUp | null;
  /** 먹이 먹은 횟수 */
  private _foodEatenCount: number;

  constructor() {
    this._activePowerUp = null;
    this._spawnedItem = null;
    this._foodEatenCount = 0;
  }

  /**
   * 먹이를 먹었을 때 호출
   * 3개마다 파워업 스폰 시도
   * @param grid - 게임 그리드
   * @param excludePositions - 스폰 제외 위치 배열
   */
  onFoodEaten(grid: Grid, excludePositions: Position[]): void {
    this._foodEatenCount += 1;

    if (this._foodEatenCount % SPAWN_FOOD_INTERVAL === 0) {
      this.trySpawn(grid, excludePositions);
    }
  }

  /**
   * 파워업 스폰 시도
   * 이미 스폰된 아이템이 있으면 교체
   * @param grid - 게임 그리드
   * @param excludePositions - 스폰 제외 위치 배열
   */
  trySpawn(grid: Grid, excludePositions: Position[]): void {
    const type = getRandomPowerUpType();

    // 제외 위치를 피해서 랜덤 위치 생성
    const allExclude = this._spawnedItem
      ? [...excludePositions, this._spawnedItem.position]
      : [...excludePositions];

    const position = grid.getRandomPositionExcluding(allExclude);
    if (position === null) {
      return; // 유효한 위치 없으면 스폰 취소
    }

    this._spawnedItem = {
      position,
      type,
      displayTime: SPAWN_DISPLAY_TIME,
    };
  }

  /**
   * 시간 경과 업데이트
   * 스폰된 아이템과 활성 파워업의 시간 감소
   * @param deltaTime - 경과 시간 (밀리초)
   */
  update(deltaTime: number): void {
    // 스폰된 아이템 표시 시간 감소
    if (this._spawnedItem) {
      this._spawnedItem.displayTime -= deltaTime;
      if (this._spawnedItem.displayTime <= 0) {
        this._spawnedItem = null;
      }
    }

    // 활성 파워업 시간 감소
    if (this._activePowerUp) {
      this._activePowerUp.remainingTime -= deltaTime;
      if (this._activePowerUp.remainingTime <= 0) {
        this._activePowerUp = null;
      }
    }
  }

  /**
   * 파워업 수집 (뱀이 파워업 위치에 도달했을 때)
   * @returns 수집된 파워업 타입 또는 null
   */
  collect(): PowerUpType | null {
    if (!this._spawnedItem) {
      return null;
    }

    const type = this._spawnedItem.type;
    const config = POWERUP_CONFIGS.get(type);

    // 새 파워업이 기존 활성 파워업을 교체
    this._activePowerUp = {
      type,
      remainingTime: config ? config.duration : 5000,
    };

    // 스폰된 아이템 제거
    this._spawnedItem = null;

    return type;
  }

  /**
   * 스폰된 파워업 아이템 정보 반환
   * @returns 스폰된 아이템 또는 null
   */
  getSpawnedItem(): { position: Position; type: PowerUpType } | null {
    if (!this._spawnedItem) {
      return null;
    }
    return {
      position: { ...this._spawnedItem.position },
      type: this._spawnedItem.type,
    };
  }

  /**
   * 활성 파워업 정보 반환
   * @returns 활성 파워업 또는 null
   */
  getActivePowerUp(): { type: PowerUpType; remainingTime: number } | null {
    if (!this._activePowerUp) {
      return null;
    }
    return {
      type: this._activePowerUp.type,
      remainingTime: this._activePowerUp.remainingTime,
    };
  }

  /**
   * 무적 상태인지 확인
   * @returns 무적 파워업 활성 시 true
   */
  isInvincible(): boolean {
    return this._activePowerUp?.type === PowerUpType.INVINCIBLE;
  }

  /**
   * 현재 점수 배율 반환
   * DOUBLE_SCORE 활성 시 2.0, 그 외 1.0
   * @returns 점수 배율
   */
  getScoreMultiplier(): number {
    if (this._activePowerUp?.type === PowerUpType.DOUBLE_SCORE) {
      return 2.0;
    }
    return 1.0;
  }

  /**
   * 모든 상태 초기화
   */
  reset(): void {
    this._activePowerUp = null;
    this._spawnedItem = null;
    this._foodEatenCount = 0;
  }
}
