/**
 * 메인 메뉴 화면
 * 게임 타이틀, 시작 버튼, 리더보드 버튼 표시
 * 라이트 테마: 깔끔한 흰색 배경 디자인
 */

import { Rect } from '../types';
import { COLORS } from '../data/constants';
import { drawText, drawButton, drawPanel } from '../rendering/UIRenderer';

export class Menu {
  /** 캔버스 너비 */
  private canvasWidth: number;
  /** 캔버스 높이 */
  private canvasHeight: number;
  /** 시작 버튼 바운딩 영역 */
  private _startGameBounds: Rect;
  /** 리더보드 버튼 바운딩 영역 */
  private _leaderboardBounds: Rect;

  /**
   * 메뉴 생성
   * @param canvasWidth - 캔버스 너비
   * @param canvasHeight - 캔버스 높이
   */
  constructor(canvasWidth: number, canvasHeight: number) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    // 초기 바운딩 영역 (render 시 갱신됨)
    this._startGameBounds = { x: 0, y: 0, width: 0, height: 0 };
    this._leaderboardBounds = { x: 0, y: 0, width: 0, height: 0 };
  }

  /**
   * 메뉴 화면 렌더링
   * @param ctx - 캔버스 2D 컨텍스트
   */
  render(ctx: CanvasRenderingContext2D): void {
    const centerX = this.canvasWidth / 2;
    const centerY = this.canvasHeight / 2;

    // 배경 패널
    const panelWidth = this.canvasWidth * 0.7;
    const panelHeight = this.canvasHeight * 0.6;
    drawPanel(
      ctx,
      centerX - panelWidth / 2,
      centerY - panelHeight / 2,
      panelWidth,
      panelHeight,
    );

    // 게임 타이틀
    drawText(ctx, 'SNAKE GAME', centerX, centerY - 70, {
      fontSize: 28,
      color: COLORS.text,
      font: 'bold -apple-system, BlinkMacSystemFont, sans-serif',
    });

    // 부제목
    drawText(ctx, '2026', centerX, centerY - 40, {
      fontSize: 16,
      color: COLORS.textSecondary,
    });

    // 시작 버튼
    this._startGameBounds = drawButton(
      ctx,
      'Start Game',
      centerX,
      centerY + 10,
      140,
      40,
      { fontSize: 16 },
    );

    // 리더보드 버튼
    this._leaderboardBounds = drawButton(
      ctx,
      'Leaderboard',
      centerX,
      centerY + 65,
      140,
      40,
      {
        fontSize: 14,
        bgColor: '#F8F9FA',
        borderColor: COLORS.border,
      },
    );
  }

  /**
   * 버튼 바운딩 영역 반환
   * @returns 시작 버튼과 리더보드 버튼의 바운딩 영역
   */
  getButtonBounds(): { startGame: Rect; leaderboard: Rect } {
    return {
      startGame: { ...this._startGameBounds },
      leaderboard: { ...this._leaderboardBounds },
    };
  }

  /**
   * 클릭 처리
   * @param x - 클릭 X 좌표
   * @param y - 클릭 Y 좌표
   * @returns 클릭된 버튼 식별자 또는 null
   */
  handleClick(x: number, y: number): 'start' | 'leaderboard' | null {
    if (isInsideRect(x, y, this._startGameBounds)) {
      return 'start';
    }
    if (isInsideRect(x, y, this._leaderboardBounds)) {
      return 'leaderboard';
    }
    return null;
  }
}

/**
 * 좌표가 영역 내부에 있는지 확인
 * @param x - X 좌표
 * @param y - Y 좌표
 * @param rect - 확인할 영역
 * @returns 내부이면 true
 */
function isInsideRect(x: number, y: number, rect: Rect): boolean {
  return (
    x >= rect.x &&
    x <= rect.x + rect.width &&
    y >= rect.y &&
    y <= rect.y + rect.height
  );
}
