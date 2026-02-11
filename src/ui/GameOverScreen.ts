/**
 * 게임 오버 화면
 * 최종 점수, 레벨, 최고 점수 알림, 재시작/메인메뉴 버튼 표시
 * 라이트 테마 기반
 */

import { Rect } from '../types';
import { COLORS } from '../data/constants';
import { drawText, drawButton, drawPanel } from '../rendering/UIRenderer';

/** 게임 오버 화면에 전달되는 데이터 */
export interface GameOverData {
  score: number;
  level: number;
  isHighScore: boolean;
}

export class GameOverScreen {
  /** 캔버스 너비 */
  private canvasWidth: number;
  /** 캔버스 높이 */
  private canvasHeight: number;
  /** 재시작 버튼 바운딩 영역 */
  private _restartBounds: Rect;
  /** 메인 메뉴 버튼 바운딩 영역 */
  private _mainMenuBounds: Rect;

  /**
   * 게임 오버 화면 생성
   * @param canvasWidth - 캔버스 너비
   * @param canvasHeight - 캔버스 높이
   */
  constructor(canvasWidth: number, canvasHeight: number) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this._restartBounds = { x: 0, y: 0, width: 0, height: 0 };
    this._mainMenuBounds = { x: 0, y: 0, width: 0, height: 0 };
  }

  /**
   * 게임 오버 화면 렌더링
   * @param ctx - 캔버스 2D 컨텍스트
   * @param data - 게임 오버 데이터
   */
  render(ctx: CanvasRenderingContext2D, data: GameOverData): void {
    const centerX = this.canvasWidth / 2;
    const centerY = this.canvasHeight / 2;

    // 반투명 오버레이
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight);

    // 패널
    const panelWidth = this.canvasWidth * 0.7;
    const panelHeight = this.canvasHeight * 0.65;
    drawPanel(
      ctx,
      centerX - panelWidth / 2,
      centerY - panelHeight / 2,
      panelWidth,
      panelHeight,
    );

    // 타이틀
    drawText(ctx, 'GAME OVER', centerX, centerY - 80, {
      fontSize: 28,
      color: COLORS.text,
      font: 'bold -apple-system, BlinkMacSystemFont, sans-serif',
    });

    // 최종 점수
    drawText(ctx, `Score: ${data.score}`, centerX, centerY - 40, {
      fontSize: 18,
      color: COLORS.text,
    });

    // 최종 레벨
    drawText(ctx, `Level: ${data.level}`, centerX, centerY - 15, {
      fontSize: 16,
      color: COLORS.textSecondary,
    });

    // 최고 점수 안내
    if (data.isHighScore) {
      drawText(ctx, 'NEW HIGH SCORE!', centerX, centerY + 15, {
        fontSize: 16,
        color: COLORS.doubleScore,
        font: 'bold -apple-system, BlinkMacSystemFont, sans-serif',
      });
      drawText(ctx, 'Enter your nickname', centerX, centerY + 35, {
        fontSize: 12,
        color: COLORS.textSecondary,
      });
    }

    // 버튼들
    const buttonY = data.isHighScore ? centerY + 70 : centerY + 40;

    this._restartBounds = drawButton(
      ctx,
      'Restart',
      centerX,
      buttonY,
      140,
      36,
      { fontSize: 14 },
    );

    this._mainMenuBounds = drawButton(
      ctx,
      'Main Menu',
      centerX,
      buttonY + 50,
      140,
      36,
      {
        fontSize: 14,
        bgColor: '#F8F9FA',
        borderColor: COLORS.border,
      },
    );
  }

  /**
   * 버튼 바운딩 영역 반환
   * @returns 재시작 버튼과 메인 메뉴 버튼의 바운딩 영역
   */
  getButtonBounds(): { restart: Rect; mainMenu: Rect } {
    return {
      restart: { ...this._restartBounds },
      mainMenu: { ...this._mainMenuBounds },
    };
  }

  /**
   * 클릭 처리
   * @param x - 클릭 X 좌표
   * @param y - 클릭 Y 좌표
   * @returns 클릭된 버튼 식별자 또는 null
   */
  handleClick(x: number, y: number): 'restart' | 'menu' | null {
    if (isInsideRect(x, y, this._restartBounds)) {
      return 'restart';
    }
    if (isInsideRect(x, y, this._mainMenuBounds)) {
      return 'menu';
    }
    return null;
  }
}

/**
 * 좌표가 영역 내부에 있는지 확인
 */
function isInsideRect(x: number, y: number, rect: Rect): boolean {
  return (
    x >= rect.x &&
    x <= rect.x + rect.width &&
    y >= rect.y &&
    y <= rect.y + rect.height
  );
}
