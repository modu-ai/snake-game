/**
 * 레벨 시스템
 * 레벨 진행, 속도 조절, 장애물 배치를 담당
 */

import { LevelConfig, Position } from '../types';
import { getLevelConfig } from '../data/levels';
import { Grid } from '../core/Grid';

export class LevelSystem {
  /** 현재 레벨 */
  private _currentLevel: number;
  /** 현재 레벨 설정 */
  private _currentLevelConfig: LevelConfig;

  constructor() {
    this._currentLevel = 1;
    this._currentLevelConfig = getLevelConfig(1);
  }

  /**
   * 점수가 현재 레벨의 목표에 도달했는지 확인
   * @param score - 현재 점수
   * @returns 레벨업 가능하면 true
   */
  checkLevelUp(score: number): boolean {
    return score >= this._currentLevelConfig.targetScore;
  }

  /**
   * 다음 레벨로 진행
   */
  levelUp(): void {
    this._currentLevel += 1;
    this._currentLevelConfig = getLevelConfig(this._currentLevel);
  }

  /**
   * 현재 레벨의 속도 배율 반환
   * @returns 속도 배율
   */
  getSpeedMultiplier(): number {
    return this._currentLevelConfig.speedMultiplier;
  }

  /**
   * 현재 레벨의 장애물 위치 생성
   * 뱀과 먹이 위치를 피해서 배치
   * @param grid - 게임 그리드
   * @param snakePositions - 뱀 세그먼트 위치 배열
   * @param foodPosition - 먹이 위치
   * @returns 장애물 위치 배열
   */
  getObstacles(
    grid: Grid,
    snakePositions: Position[] = [],
    foodPosition?: Position,
  ): Position[] {
    const count = this._currentLevelConfig.obstacleCount;
    if (count === 0) {
      return [];
    }

    const obstacles: Position[] = [];
    const excludePositions = [...snakePositions];
    if (foodPosition) {
      excludePositions.push(foodPosition);
    }

    // 뱀 머리 주변 안전 영역 추가 (3x3)
    if (snakePositions.length > 0) {
      const head = snakePositions[0];
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          excludePositions.push({ x: head.x + dx, y: head.y + dy });
        }
      }
    }

    for (let i = 0; i < count; i++) {
      const pos = grid.getRandomPositionExcluding([...excludePositions, ...obstacles]);
      if (pos === null) {
        break; // 더 이상 유효한 위치 없으면 중단
      }
      obstacles.push(pos);
    }

    return obstacles;
  }

  /**
   * 현재 레벨 반환
   * @returns 현재 레벨 번호
   */
  getCurrentLevel(): number {
    return this._currentLevel;
  }

  /**
   * 현재 레벨의 목표 점수 반환
   * @returns 목표 점수
   */
  getTargetScore(): number {
    return this._currentLevelConfig.targetScore;
  }

  /**
   * 레벨 시스템 초기화
   */
  reset(): void {
    this._currentLevel = 1;
    this._currentLevelConfig = getLevelConfig(1);
  }
}
