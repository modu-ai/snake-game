/**
 * UI 렌더링 유틸리티
 * 캔버스 기반 UI 요소(텍스트, 버튼, 패널, 진행바) 그리기 함수
 * 라이트 테마 (흰색 배경, 어두운 텍스트) 기반
 */

import { Rect } from '../types';
import { COLORS } from '../data/constants';

/** 텍스트 렌더링 옵션 */
export interface TextOptions {
  fontSize?: number;
  color?: string;
  align?: CanvasTextAlign;
  font?: string;
}

/** 버튼 렌더링 옵션 */
export interface ButtonOptions {
  bgColor?: string;
  textColor?: string;
  borderColor?: string;
  fontSize?: number;
  borderRadius?: number;
}

/** 패널 렌더링 옵션 */
export interface PanelOptions {
  bgColor?: string;
  borderColor?: string;
  borderRadius?: number;
  shadowBlur?: number;
}

/** 기본 폰트 패밀리 */
const DEFAULT_FONT = '-apple-system, BlinkMacSystemFont, sans-serif';

/**
 * 캔버스에 텍스트 그리기
 * @param ctx - 캔버스 2D 컨텍스트
 * @param text - 표시할 텍스트
 * @param x - X 좌표
 * @param y - Y 좌표
 * @param options - 텍스트 렌더링 옵션
 */
export function drawText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  options: TextOptions = {},
): void {
  const {
    fontSize = 16,
    color = COLORS.text,
    align = 'center',
    font = DEFAULT_FONT,
  } = options;

  ctx.fillStyle = color;
  ctx.font = `${fontSize}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

/**
 * 캔버스에 버튼 그리기
 * 라이트 테마: 흰색/연한 회색 배경, 어두운 텍스트, 미세 테두리
 * @param ctx - 캔버스 2D 컨텍스트
 * @param text - 버튼 텍스트
 * @param x - 버튼 중심 X 좌표
 * @param y - 버튼 중심 Y 좌표
 * @param width - 버튼 너비
 * @param height - 버튼 높이
 * @param options - 버튼 렌더링 옵션
 * @returns 버튼의 바운딩 영역 (클릭 감지용)
 */
export function drawButton(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  width: number,
  height: number,
  options: ButtonOptions = {},
): Rect {
  const {
    bgColor = '#FFFFFF',
    textColor = COLORS.text,
    borderColor = COLORS.border,
    fontSize = 16,
    borderRadius = 6,
  } = options;

  // 버튼 좌상단 좌표 (중심 기준)
  const bx = x - width / 2;
  const by = y - height / 2;

  // 버튼 배경
  ctx.fillStyle = bgColor;
  ctx.beginPath();
  ctx.roundRect(bx, by, width, height, borderRadius);
  ctx.fill();

  // 버튼 테두리
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(bx, by, width, height, borderRadius);
  ctx.stroke();

  // 버튼 텍스트
  drawText(ctx, text, x, y, {
    fontSize,
    color: textColor,
    align: 'center',
  });

  // 바운딩 영역 반환
  return { x: bx, y: by, width, height };
}

/**
 * 캔버스에 패널 (반투명 흰색 배경) 그리기
 * @param ctx - 캔버스 2D 컨텍스트
 * @param x - 패널 좌상단 X 좌표
 * @param y - 패널 좌상단 Y 좌표
 * @param width - 패널 너비
 * @param height - 패널 높이
 * @param options - 패널 렌더링 옵션
 */
export function drawPanel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  options: PanelOptions = {},
): void {
  const {
    bgColor = 'rgba(255, 255, 255, 0.95)',
    borderColor = COLORS.border,
    borderRadius = 8,
    shadowBlur = 10,
  } = options;

  // 그림자 효과
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
  ctx.shadowBlur = shadowBlur;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 2;

  // 패널 배경
  ctx.fillStyle = bgColor;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, borderRadius);
  ctx.fill();

  ctx.restore();

  // 패널 테두리
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, borderRadius);
  ctx.stroke();
}

/**
 * 캔버스에 진행바 그리기 (파워업 타이머 표시용)
 * @param ctx - 캔버스 2D 컨텍스트
 * @param x - 진행바 좌상단 X 좌표
 * @param y - 진행바 좌상단 Y 좌표
 * @param width - 진행바 전체 너비
 * @param height - 진행바 높이
 * @param progress - 진행률 (0~1)
 * @param color - 진행바 색상
 */
export function drawProgressBar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  progress: number,
  color: string,
): void {
  // 진행률을 0~1 범위로 제한
  const clampedProgress = Math.max(0, Math.min(1, progress));

  // 배경 (연한 회색)
  ctx.fillStyle = '#ECEFF1';
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, height / 2);
  ctx.fill();

  // 진행바 (색상 적용)
  if (clampedProgress > 0) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(
      x,
      y,
      width * clampedProgress,
      height,
      height / 2,
    );
    ctx.fill();
  }
}
