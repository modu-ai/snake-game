/**
 * 애니메이션 매니저
 * 시간 기반 애니메이션(이징, 콜백)을 관리
 * 레벨업 플래시, 파워업 이펙트 등에 사용
 */

/** 개별 애니메이션 인터페이스 */
export interface Animation {
  /** 고유 ID */
  id: string;
  /** 총 지속 시간 (밀리초) */
  duration: number;
  /** 경과 시간 (밀리초) */
  elapsed: number;
  /** 이징 함수 */
  easingFn: (t: number) => number;
  /** 프레임마다 호출 (이징 적용된 진행률 0~1) */
  onUpdate: (progress: number) => void;
  /** 완료 시 콜백 */
  onComplete?: () => void;
}

/** add 옵션 */
export interface AnimationOptions {
  /** 커스텀 이징 함수 */
  easingFn?: (t: number) => number;
  /** 완료 콜백 */
  onComplete?: () => void;
}

/** 내장 이징 함수 모음 */
export const Easing = {
  /** 등속 보간: t 그대로 반환 */
  linear(t: number): number {
    return t;
  },

  /** 부드러운 시작과 끝 */
  easeInOut(t: number): number {
    return t < 0.5
      ? 2 * t * t
      : 1 - Math.pow(-2 * t + 2, 2) / 2;
  },

  /** 빠르게 시작, 느리게 끝 */
  easeOut(t: number): number {
    return 1 - Math.pow(1 - t, 3);
  },

  /** 느리게 시작, 빠르게 끝 */
  easeIn(t: number): number {
    return t * t * t;
  },
} as const;

export class AnimationManager {
  /** 활성 애니메이션 맵 */
  private animations: Map<string, Animation>;

  constructor() {
    this.animations = new Map();
  }

  /**
   * 애니메이션 추가
   * @param id - 고유 식별자
   * @param duration - 지속 시간 (밀리초)
   * @param onUpdate - 프레임 업데이트 콜백 (진행률 0~1)
   * @param options - 이징 함수, 완료 콜백 등
   */
  add(
    id: string,
    duration: number,
    onUpdate: (progress: number) => void,
    options?: AnimationOptions,
  ): void {
    this.animations.set(id, {
      id,
      duration,
      elapsed: 0,
      easingFn: options?.easingFn ?? Easing.linear,
      onUpdate,
      onComplete: options?.onComplete,
    });
  }

  /**
   * 모든 활성 애니메이션 업데이트
   * @param deltaTime - 경과 시간 (밀리초)
   */
  update(deltaTime: number): void {
    const completedIds: string[] = [];

    for (const [id, anim] of this.animations) {
      anim.elapsed += deltaTime;

      // 원시 진행률 (0~1)
      const rawProgress = Math.min(anim.elapsed / anim.duration, 1);

      // 이징 함수 적용
      const easedProgress = anim.easingFn(rawProgress);

      // 업데이트 콜백 호출
      anim.onUpdate(easedProgress);

      // 완료 체크
      if (anim.elapsed >= anim.duration) {
        completedIds.push(id);
      }
    }

    // 완료된 애니메이션 처리
    for (const id of completedIds) {
      const anim = this.animations.get(id);
      if (anim?.onComplete) {
        anim.onComplete();
      }
      this.animations.delete(id);
    }
  }

  /**
   * 특정 애니메이션 제거
   * @param id - 제거할 애니메이션 ID
   */
  remove(id: string): void {
    this.animations.delete(id);
  }

  /**
   * 특정 애니메이션이 활성 상태인지 확인
   * @param id - 확인할 애니메이션 ID
   * @returns 활성 상태이면 true
   */
  isActive(id: string): boolean {
    return this.animations.has(id);
  }

  /**
   * 모든 애니메이션 제거
   */
  clear(): void {
    this.animations.clear();
  }
}
