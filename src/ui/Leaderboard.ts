/**
 * 리더보드 화면
 * 상위 10명의 점수 테이블과 뒤로가기 버튼 표시
 * 라이트 테마: 깔끔한 흰색 배경 테이블 레이아웃
 */

import { Rect, LeaderboardEntry } from '../types';
import { COLORS } from '../data/constants';
import { drawText, drawButton, drawPanel } from '../rendering/UIRenderer';

export class LeaderboardScreen {
  /** 캔버스 너비 */
  private canvasWidth: number;
  /** 캔버스 높이 */
  private canvasHeight: number;
  /** 뒤로가기 버튼 바운딩 영역 */
  private _backBounds: Rect;

  /**
   * 리더보드 화면 생성
   * @param canvasWidth - 캔버스 너비
   * @param canvasHeight - 캔버스 높이
   */
  constructor(canvasWidth: number, canvasHeight: number) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this._backBounds = { x: 0, y: 0, width: 0, height: 0 };
  }

  /**
   * 리더보드 화면 렌더링
   * @param ctx - 캔버스 2D 컨텍스트
   * @param entries - 리더보드 항목 배열 (최대 10개)
   */
  render(ctx: CanvasRenderingContext2D, entries: LeaderboardEntry[]): void {
    const centerX = this.canvasWidth / 2;

    // 전체 배경
    ctx.fillStyle = COLORS.background;
    ctx.fillRect(0, 0, this.canvasWidth, this.canvasHeight);

    // 패널
    const panelWidth = this.canvasWidth * 0.85;
    const panelHeight = this.canvasHeight * 0.85;
    const panelX = centerX - panelWidth / 2;
    const panelY = (this.canvasHeight - panelHeight) / 2;
    drawPanel(ctx, panelX, panelY, panelWidth, panelHeight);

    // 타이틀
    drawText(ctx, 'LEADERBOARD', centerX, panelY + 30, {
      fontSize: 22,
      color: COLORS.text,
      font: 'bold -apple-system, BlinkMacSystemFont, sans-serif',
    });

    // 테이블 헤더
    const tableTop = panelY + 58;
    const colRank = panelX + 25;
    const colName = panelX + 55;
    const colScore = panelX + panelWidth - 75;
    const colLevel = panelX + panelWidth - 30;

    drawText(ctx, '#', colRank, tableTop, {
      fontSize: 11,
      color: COLORS.textSecondary,
      align: 'left',
    });
    drawText(ctx, 'Name', colName, tableTop, {
      fontSize: 11,
      color: COLORS.textSecondary,
      align: 'left',
    });
    drawText(ctx, 'Score', colScore, tableTop, {
      fontSize: 11,
      color: COLORS.textSecondary,
      align: 'right',
    });
    drawText(ctx, 'Lv', colLevel, tableTop, {
      fontSize: 11,
      color: COLORS.textSecondary,
      align: 'right',
    });

    // 구분선
    ctx.strokeStyle = COLORS.border;
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(panelX + 15, tableTop + 10);
    ctx.lineTo(panelX + panelWidth - 15, tableTop + 10);
    ctx.stroke();

    // 테이블 행
    const rowHeight = 24;
    const displayEntries = entries.slice(0, 10);

    if (displayEntries.length === 0) {
      drawText(ctx, 'No records yet', centerX, tableTop + 80, {
        fontSize: 14,
        color: COLORS.textSecondary,
      });
    } else {
      displayEntries.forEach((entry, index) => {
        const rowY = tableTop + 28 + index * rowHeight;
        const isTop3 = index < 3;
        const textColor = isTop3 ? COLORS.text : COLORS.textSecondary;

        // 순위
        drawText(ctx, `${index + 1}`, colRank, rowY, {
          fontSize: 12,
          color: textColor,
          align: 'left',
          font: isTop3
            ? 'bold -apple-system, BlinkMacSystemFont, sans-serif'
            : '-apple-system, BlinkMacSystemFont, sans-serif',
        });

        // 이름
        drawText(ctx, entry.name, colName, rowY, {
          fontSize: 12,
          color: textColor,
          align: 'left',
        });

        // 점수
        drawText(ctx, `${entry.score}`, colScore, rowY, {
          fontSize: 12,
          color: textColor,
          align: 'right',
        });

        // 레벨
        drawText(ctx, `${entry.level}`, colLevel, rowY, {
          fontSize: 12,
          color: textColor,
          align: 'right',
        });
      });
    }

    // 뒤로가기 버튼
    this._backBounds = drawButton(
      ctx,
      'Back',
      centerX,
      panelY + panelHeight - 30,
      100,
      32,
      {
        fontSize: 13,
        bgColor: '#F8F9FA',
        borderColor: COLORS.border,
      },
    );
  }

  /**
   * 버튼 바운딩 영역 반환
   * @returns 뒤로가기 버튼의 바운딩 영역
   */
  getButtonBounds(): { back: Rect } {
    return {
      back: { ...this._backBounds },
    };
  }

  /**
   * 클릭 처리
   * @param x - 클릭 X 좌표
   * @param y - 클릭 Y 좌표
   * @returns 클릭된 버튼 식별자 또는 null
   */
  handleClick(x: number, y: number): 'back' | null {
    if (isInsideRect(x, y, this._backBounds)) {
      return 'back';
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
