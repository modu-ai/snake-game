/**
 * 레벨 설정 데이터
 * 각 레벨의 목표 점수, 속도 배율, 장애물 수를 정의
 */

import { LevelConfig } from '../types';

/** 사전 정의된 레벨 설정 (1~5 레벨) */
export const LEVEL_CONFIGS: LevelConfig[] = [
  { level: 1, targetScore: 50, speedMultiplier: 1.0, obstacleCount: 0 },
  { level: 2, targetScore: 120, speedMultiplier: 1.2, obstacleCount: 2 },
  { level: 3, targetScore: 200, speedMultiplier: 1.4, obstacleCount: 4 },
  { level: 4, targetScore: 300, speedMultiplier: 1.6, obstacleCount: 6 },
  { level: 5, targetScore: 420, speedMultiplier: 1.8, obstacleCount: 8 },
];

/**
 * 레벨 설정 조회
 * 6 레벨 이상은 규칙에 따라 자동 생성:
 * targetScore = 이전 레벨 + 140
 * speedMultiplier = 이전 레벨 + 0.2
 * obstacleCount = 이전 레벨 + 2
 * @param level - 레벨 번호 (1 이상)
 * @returns 해당 레벨의 설정
 */
export function getLevelConfig(level: number): LevelConfig {
  // 사전 정의된 레벨이면 직접 반환
  if (level >= 1 && level <= LEVEL_CONFIGS.length) {
    return { ...LEVEL_CONFIGS[level - 1] };
  }

  // 6 레벨 이상: 이전 레벨 기반 자동 생성 (반복문으로 구현)
  let config = { ...LEVEL_CONFIGS[LEVEL_CONFIGS.length - 1] };
  for (let i = LEVEL_CONFIGS.length + 1; i <= level; i++) {
    config = {
      level: i,
      targetScore: config.targetScore + 140,
      speedMultiplier: Math.round((config.speedMultiplier + 0.2) * 10) / 10,
      obstacleCount: config.obstacleCount + 2,
    };
  }
  return config;
}
