/**
 * HUD (Heads-Up Display)
 * 게임 중 화면 상단에 표시되는 정보 (점수, 레벨, 활성 파워업)
 * 라이트 테마 기반
 */

import { PowerUpType } from '../types';
import { COLORS } from '../data/constants';
import { POWERUP_CONFIGS } from '../data/powerups';
import { drawText, drawProgressBar } from '../rendering/UIRenderer';

/** HUD에 전달되는 게임 데이터 */
export interface HUDData {
  score: number;
  level: number;
  activePowerUp: { type: PowerUpType; remainingTime: number } | null;
}

/** 파워업 타입별 표시 이름 */
const POWERUP_LABELS: Record<PowerUpType, string> = {
  [PowerUpType.SPEED_BOOST]: 'SPEED',
  [PowerUpType.INVINCIBLE]: 'INVINCIBLE',
  [PowerUpType.DOUBLE_SCORE]: 'x2 SCORE',
};

export class HUD {
  /** 캔버스 너비 */
  private canvasWidth: number;

  /**
   * HUD 생성
   * @param canvasWidth - 캔버스 너비
   * @param _canvasHeight - 캔버스 높이 (향후 확장용)
   */
  constructor(canvasWidth: number, _canvasHeight: number) {
    this.canvasWidth = canvasWidth;
  }

  /**
   * HUD 렌더링
   * @param ctx - 캔버스 2D 컨텍스트
   * @param data - 게임 데이터 (점수, 레벨, 활성 파워업)
   */
  render(ctx: CanvasRenderingContext2D, data: HUDData): void {
    const padding = 12;
    const topY = 20;

    // 좌상단: 점수 표시
    drawText(ctx, `Score: ${data.score}`, padding, topY, {
      fontSize: 14,
      color: COLORS.text,
      align: 'left',
      font: 'bold -apple-system, BlinkMacSystemFont, sans-serif',
    });

    // 우상단: 레벨 표시
    drawText(ctx, `Level: ${data.level}`, this.canvasWidth - padding, topY, {
      fontSize: 14,
      color: COLORS.text,
      align: 'right',
      font: 'bold -apple-system, BlinkMacSystemFont, sans-serif',
    });

    // 상단 중앙: 활성 파워업 표시
    if (data.activePowerUp) {
      const { type, remainingTime } = data.activePowerUp;
      const config = POWERUP_CONFIGS.get(type);
      const duration = config ? config.duration : 5000;
      const progress = remainingTime / duration;
      const color = config ? config.color : COLORS.text;
      const label = POWERUP_LABELS[type] || 'POWER-UP';

      // 파워업 이름
      const centerX = this.canvasWidth / 2;
      drawText(ctx, label, centerX, topY - 4, {
        fontSize: 11,
        color,
        align: 'center',
      });

      // 타이머 진행바
      const barWidth = 80;
      const barHeight = 6;
      drawProgressBar(
        ctx,
        centerX - barWidth / 2,
        topY + 6,
        barWidth,
        barHeight,
        progress,
        color,
      );
    }
  }
}
