/**
 * 파티클 시스템
 * 시각적 이펙트(먹이 수집, 레벨업, 게임 오버 등)를 위한 파티클 관리
 * 오브젝트 풀링으로 GC 부하 최소화
 */

import { COLORS } from '../data/constants';

/** 개별 파티클 인터페이스 */
export interface Particle {
  /** X 위치 (픽셀) */
  x: number;
  /** Y 위치 (픽셀) */
  y: number;
  /** X 속도 (픽셀/초) */
  vx: number;
  /** Y 속도 (픽셀/초) */
  vy: number;
  /** 크기 (반지름, 픽셀) */
  size: number;
  /** 남은 수명 (0~1 비율) */
  life: number;
  /** 최대 수명 (초) */
  maxLife: number;
  /** 색상 */
  color: string;
  /** 투명도 (0~1) */
  alpha: number;
  /** 중력 가속도 (픽셀/초^2, 선택) */
  gravity: number;
}

/** emit 옵션 */
export interface EmitOptions {
  /** 방사 각도 범위 (도, 0~360) */
  spread?: number;
  /** 기본 속도 (픽셀/초) */
  speed?: number;
  /** 크기 범위 [최소, 최대] */
  sizeRange?: [number, number];
  /** 수명 범위 [최소, 최대] (초) */
  lifeRange?: [number, number];
  /** 중력 가속도 (픽셀/초^2) */
  gravity?: number;
}

/** 최대 파티클 수 */
const MAX_PARTICLES = 100;

/** 기본 속도 (픽셀/초) */
const DEFAULT_SPEED = 100;

/** 기본 크기 범위 */
const DEFAULT_SIZE_RANGE: [number, number] = [2, 5];

/** 기본 수명 범위 (초) */
const DEFAULT_LIFE_RANGE: [number, number] = [0.5, 1.0];

export class ParticleSystem {
  /** 활성 파티클 배열 */
  private particles: Particle[];

  constructor() {
    this.particles = [];
  }

  /**
   * 파티클 방출
   * @param x - 방출 위치 X (픽셀)
   * @param y - 방출 위치 Y (픽셀)
   * @param count - 생성할 파티클 수
   * @param color - 파티클 색상
   * @param options - 추가 옵션
   */
  emit(x: number, y: number, count: number, color: string, options?: EmitOptions): void {
    const spread = options?.spread ?? 360;
    const speed = options?.speed ?? DEFAULT_SPEED;
    const sizeRange = options?.sizeRange ?? DEFAULT_SIZE_RANGE;
    const lifeRange = options?.lifeRange ?? DEFAULT_LIFE_RANGE;
    const gravity = options?.gravity ?? 0;

    for (let i = 0; i < count; i++) {
      // 최대 파티클 수 제한
      if (this.particles.length >= MAX_PARTICLES) {
        break;
      }

      // 랜덤 각도 (라디안)
      const angleDeg = (Math.random() - 0.5) * spread;
      const angleRad = (angleDeg * Math.PI) / 180;

      // 랜덤 속도 (기본 속도의 50%~150%)
      const particleSpeed = speed * (0.5 + Math.random());

      // 속도 벡터
      const vx = Math.cos(angleRad) * particleSpeed;
      const vy = Math.sin(angleRad) * particleSpeed;

      // 랜덤 크기
      const size = sizeRange[0] + Math.random() * (sizeRange[1] - sizeRange[0]);

      // 랜덤 수명
      const maxLife = lifeRange[0] + Math.random() * (lifeRange[1] - lifeRange[0]);

      this.particles.push({
        x,
        y,
        vx,
        vy,
        size,
        life: 1.0,
        maxLife,
        color,
        alpha: 1.0,
        gravity,
      });
    }
  }

  /**
   * 파티클 상태 업데이트
   * @param deltaTime - 경과 시간 (초)
   */
  update(deltaTime: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];

      // 위치 업데이트
      p.x += p.vx * deltaTime;
      p.y += p.vy * deltaTime;

      // 중력 적용
      if (p.gravity !== 0) {
        p.vy += p.gravity * deltaTime;
      }

      // 수명 감소
      p.life -= deltaTime / p.maxLife;

      // 투명도를 수명에 비례하여 설정
      p.alpha = Math.max(0, p.life);

      // 수명이 다한 파티클 제거
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  /**
   * 파티클 렌더링
   * @param ctx - 캔버스 2D 컨텍스트
   */
  render(ctx: CanvasRenderingContext2D): void {
    if (this.particles.length === 0) {
      return;
    }

    ctx.save();

    for (const p of this.particles) {
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  /**
   * 모든 파티클 제거
   */
  clear(): void {
    this.particles.length = 0;
  }

  /**
   * 현재 활성 파티클 수 반환
   * @returns 활성 파티클 수
   */
  getActiveCount(): number {
    return this.particles.length;
  }

  // ========== 프리셋 이미터 ==========

  /**
   * 먹이 수집 이펙트 (8~12개 파티클)
   * @param x - 이펙트 위치 X (픽셀)
   * @param y - 이펙트 위치 Y (픽셀)
   */
  emitFoodCollect(x: number, y: number): void {
    const count = 8 + Math.floor(Math.random() * 5); // 8~12
    this.emit(x, y, count, COLORS.food, {
      spread: 360,
      speed: 80,
      sizeRange: [2, 4],
      lifeRange: [0.4, 0.6],
    });
  }

  /**
   * 레벨업 이펙트 (20~30개 파티클)
   * @param x - 이펙트 위치 X (픽셀)
   * @param y - 이펙트 위치 Y (픽셀)
   */
  emitLevelUp(x: number, y: number): void {
    const count = 20 + Math.floor(Math.random() * 11); // 20~30
    this.emit(x, y, count, '#F1C40F', {
      spread: 360,
      speed: 120,
      sizeRange: [3, 6],
      lifeRange: [0.8, 1.2],
    });
  }

  /**
   * 파워업 수집 이펙트 (12~16개 파티클)
   * @param x - 이펙트 위치 X (픽셀)
   * @param y - 이펙트 위치 Y (픽셀)
   * @param color - 파워업 색상
   */
  emitPowerUpCollect(x: number, y: number, color: string): void {
    const count = 12 + Math.floor(Math.random() * 5); // 12~16
    this.emit(x, y, count, color, {
      spread: 360,
      speed: 100,
      sizeRange: [2, 5],
      lifeRange: [0.5, 0.9],
    });
  }

  /**
   * 게임 오버 이펙트 (30~40개 파티클)
   * 빨간색/주황색 혼합
   * @param x - 이펙트 위치 X (픽셀)
   * @param y - 이펙트 위치 Y (픽셀)
   */
  emitGameOver(x: number, y: number): void {
    const redCount = 15 + Math.floor(Math.random() * 6); // 15~20
    const orangeCount = 15 + Math.floor(Math.random() * 6); // 15~20
    this.emit(x, y, redCount, '#E74C3C', {
      spread: 360,
      speed: 150,
      sizeRange: [3, 7],
      lifeRange: [1.0, 1.5],
      gravity: 50,
    });
    this.emit(x, y, orangeCount, '#E67E22', {
      spread: 360,
      speed: 130,
      sizeRange: [2, 5],
      lifeRange: [1.0, 1.5],
      gravity: 50,
    });
  }
}
