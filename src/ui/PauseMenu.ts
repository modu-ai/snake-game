/**
 * 일시정지 메뉴
 * 반투명 오버레이 위에 "PAUSED" 타이틀, 재개/메인메뉴 버튼 표시
 * 라이트 테마 기반
 */

import { Rect } from '../types';
import { COLORS } from '../data/constants';
import { drawText, drawButton, drawPanel } from '../rendering/UIRenderer';

export class PauseMenu {
  /** 캔버스 너비 */
  private canvasWidth: number;
  /** 캔버스 높이 */
  private canvasHeight: number;
  /** 재개 버튼 바운딩 영역 */
  private _resumeBounds: Rect;
  /** 메인 메뉴 버튼 바운딩 영역 */
  private _mainMenuBounds: Rect;

  /**
   * 일시정지 메뉴 생성
   * @param canvasWidth - 캔버스 너비
   * @param canvasHeight - 캔버스 높이
   */
  constructor(canvasWidth: number, canvasHeight: number) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this._resumeBounds = { x: 0, y: 0, width: 0, height: 0 };
    this._mainMenuBounds = { x: 0, y: 0, width: 0, height: 0 };
  }

  /**
   * 일시정지 메뉴 렌더링
   * @param ctx - 캔버스 2D 컨텍스트
   */
  render(ctx: CanvasRenderingContext2D): void {
    const centerX = this.canvasWidth / 2;
    const centerY = this.canvasHeight / 2;

    // 반투명 흰색 오버레이
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight);

    // 패널
    const panelWidth = this.canvasWidth * 0.6;
    const panelHeight = this.canvasHeight * 0.45;
    drawPanel(
      ctx,
      centerX - panelWidth / 2,
      centerY - panelHeight / 2,
      panelWidth,
      panelHeight,
    );

    // 타이틀
    drawText(ctx, 'PAUSED', centerX, centerY - 50, {
      fontSize: 28,
      color: COLORS.text,
      font: 'bold -apple-system, BlinkMacSystemFont, sans-serif',
    });

    // 재개 버튼
    this._resumeBounds = drawButton(
      ctx,
      'Resume',
      centerX,
      centerY + 5,
      140,
      36,
      { fontSize: 14 },
    );

    // 메인 메뉴 버튼
    this._mainMenuBounds = drawButton(
      ctx,
      'Main Menu',
      centerX,
      centerY + 55,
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
   * @returns 재개 버튼과 메인 메뉴 버튼의 바운딩 영역
   */
  getButtonBounds(): { resume: Rect; mainMenu: Rect } {
    return {
      resume: { ...this._resumeBounds },
      mainMenu: { ...this._mainMenuBounds },
    };
  }

  /**
   * 클릭 처리
   * @param x - 클릭 X 좌표
   * @param y - 클릭 Y 좌표
   * @returns 클릭된 버튼 식별자 또는 null
   */
  handleClick(x: number, y: number): 'resume' | 'menu' | null {
    if (isInsideRect(x, y, this._resumeBounds)) {
      return 'resume';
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
