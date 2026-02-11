/**
 * 파워업 설정 데이터
 * 각 파워업의 지속시간, 출현 확률, 색상을 정의
 */

import { PowerUpConfig, PowerUpType } from '../types';
import { COLORS } from './constants';

/** 파워업 설정 맵 */
export const POWERUP_CONFIGS: Map<PowerUpType, PowerUpConfig> = new Map([
  [
    PowerUpType.SPEED_BOOST,
    {
      type: PowerUpType.SPEED_BOOST,
      duration: 5000,
      spawnChance: 0.3,
      color: COLORS.speedBoost,
    },
  ],
  [
    PowerUpType.INVINCIBLE,
    {
      type: PowerUpType.INVINCIBLE,
      duration: 7000,
      spawnChance: 0.2,
      color: COLORS.invincible,
    },
  ],
  [
    PowerUpType.DOUBLE_SCORE,
    {
      type: PowerUpType.DOUBLE_SCORE,
      duration: 8000,
      spawnChance: 0.5,
      color: COLORS.doubleScore,
    },
  ],
]);

/**
 * 가중치 기반 랜덤 파워업 타입 선택
 * spawnChance를 가중치로 사용
 * @returns 랜덤 선택된 파워업 타입
 */
export function getRandomPowerUpType(): PowerUpType {
  const types: PowerUpType[] = [];
  const weights: number[] = [];

  for (const [type, config] of POWERUP_CONFIGS) {
    types.push(type);
    weights.push(config.spawnChance);
  }

  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  let random = Math.random() * totalWeight;

  for (let i = 0; i < types.length; i++) {
    random -= weights[i];
    if (random <= 0) {
      return types[i];
    }
  }

  // 부동소수점 오차 대비 마지막 타입 반환
  return types[types.length - 1];
}
