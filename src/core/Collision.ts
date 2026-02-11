/**
 * 충돌 감지
 * 벽, 자기 자신, 먹이, 장애물과의 충돌을 검사
 */

import { Position } from '../types';
import { vectorEquals } from '../utils/math';
import { Grid } from './Grid';

/**
 * 벽 충돌 감지
 * @param head - 뱀 머리 위치
 * @param grid - 게임 그리드
 * @returns 벽과 충돌하면 true
 */
export function checkWallCollision(head: Position, grid: Grid): boolean {
  return !grid.isValidPosition(head);
}

/**
 * 자기 자신 충돌 감지
 * 머리(인덱스 0)를 제외한 세그먼트와 머리 위치를 비교
 * @param head - 뱀 머리 위치
 * @param segments - 뱀 전체 세그먼트 (머리 포함)
 * @returns 자기 자신과 충돌하면 true
 */
export function checkSelfCollision(
  head: Position,
  segments: Position[],
): boolean {
  // 인덱스 0은 머리 자신이므로 1부터 비교
  return segments.slice(1).some((s) => vectorEquals(s, head));
}

/**
 * 먹이 충돌 감지
 * @param head - 뱀 머리 위치
 * @param foodPosition - 먹이 위치
 * @returns 먹이와 충돌하면 true
 */
export function checkFoodCollision(
  head: Position,
  foodPosition: Position,
): boolean {
  return vectorEquals(head, foodPosition);
}

/**
 * 장애물 충돌 감지
 * @param head - 뱀 머리 위치
 * @param obstacles - 장애물 위치 배열
 * @returns 장애물과 충돌하면 true
 */
export function checkObstacleCollision(
  head: Position,
  obstacles: Position[],
): boolean {
  return obstacles.some((o) => vectorEquals(o, head));
}

/**
 * 파워업 충돌 감지
 * @param head - 뱀 머리 위치
 * @param powerUpPosition - 파워업 위치 (없으면 null)
 * @returns 파워업과 충돌하면 true
 */
export function checkPowerUpCollision(
  head: Position,
  powerUpPosition: Position | null,
): boolean {
  if (!powerUpPosition) {
    return false;
  }
  return vectorEquals(head, powerUpPosition);
}
