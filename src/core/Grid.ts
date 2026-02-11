/**
 * 그리드 시스템
 * 게임 필드의 좌표 시스템과 위치 관리
 */

import { Position } from '../types';
import { randomInt } from '../utils/random';
import { vectorEquals } from '../utils/math';

export class Grid {
  /** 그리드 열 수 */
  readonly cols: number;
  /** 그리드 행 수 */
  readonly rows: number;
  /** 셀 크기 (픽셀) */
  readonly cellSize: number;

  /**
   * 그리드 생성
   * @param cols - 열 수
   * @param rows - 행 수
   * @param cellSize - 셀 크기 (픽셀)
   */
  constructor(cols: number, rows: number, cellSize: number) {
    this.cols = cols;
    this.rows = rows;
    this.cellSize = cellSize;
  }

  /**
   * 위치가 그리드 범위 내에 있는지 확인
   * @param pos - 확인할 위치
   * @returns 유효하면 true
   */
  isValidPosition(pos: Position): boolean {
    return pos.x >= 0 && pos.x < this.cols && pos.y >= 0 && pos.y < this.rows;
  }

  /**
   * 그리드 좌표를 픽셀 좌표로 변환
   * @param gridPos - 그리드 좌표
   * @returns 픽셀 좌표
   */
  toPixel(gridPos: Position): Position {
    return {
      x: gridPos.x * this.cellSize,
      y: gridPos.y * this.cellSize,
    };
  }

  /**
   * 그리드 내 랜덤 위치 생성
   * @returns 랜덤 그리드 좌표
   */
  getRandomPosition(): Position {
    return {
      x: randomInt(0, this.cols - 1),
      y: randomInt(0, this.rows - 1),
    };
  }

  /**
   * 제외할 위치를 피해서 랜덤 위치 생성
   * @param excludePositions - 제외할 위치 배열
   * @returns 제외 목록에 없는 랜덤 위치, 유효한 위치가 없으면 null
   */
  getRandomPositionExcluding(excludePositions: Position[]): Position | null {
    // 빠른 경로: 최대 시도 횟수 이내에 찾기
    const maxAttempts = 100;
    for (let i = 0; i < maxAttempts; i++) {
      const pos = this.getRandomPosition();
      if (!excludePositions.some((e) => vectorEquals(e, pos))) {
        return pos;
      }
    }

    // 느린 경로: 모든 유효 위치를 계산하여 선택
    const validPositions: Position[] = [];
    for (let x = 0; x < this.cols; x++) {
      for (let y = 0; y < this.rows; y++) {
        const pos = { x, y };
        if (!excludePositions.some((e) => vectorEquals(e, pos))) {
          validPositions.push(pos);
        }
      }
    }

    if (validPositions.length === 0) {
      return null; // 유효한 위치 없음
    }

    return validPositions[Math.floor(Math.random() * validPositions.length)];
  }
}
