/**
 * 먹이 관리
 * 먹이의 생성 및 위치 관리
 */

import { Position } from '../types';
import { Grid } from './Grid';

export class Food {
  /** 그리드 참조 */
  private grid: Grid;
  /** 현재 먹이 위치 */
  private position: Position;

  /**
   * 먹이 관리자 생성
   * @param grid - 게임 그리드
   */
  constructor(grid: Grid) {
    this.grid = grid;
    this.position = { x: 0, y: 0 };
  }

  /**
   * 새로운 먹이 생성 (제외 목록을 피해서)
   * @param excludePositions - 제외할 위치 배열 (뱀 몸체 등)
   */
  spawn(excludePositions: Position[]): void {
    const newPosition = this.grid.getRandomPositionExcluding(excludePositions);
    // 유효한 위치가 없으면 현재 위치 유지
    if (newPosition !== null) {
      this.position = newPosition;
    }
  }

  /**
   * 현재 먹이 위치 반환
   * @returns 먹이 위치
   */
  getPosition(): Position {
    return { ...this.position };
  }
}
