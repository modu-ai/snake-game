/**
 * AnimationManager 테스트
 * 애니메이션 추가, 업데이트, 이징 함수, 완료 콜백 검증
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { AnimationManager, Easing } from '../../src/rendering/AnimationManager';

describe('AnimationManager', () => {
  let am: AnimationManager;

  beforeEach(() => {
    am = new AnimationManager();
  });

  describe('초기 상태', () => {
    it('생성 직후 활성 애니메이션 없음', () => {
      expect(am.isActive('test')).toBe(false);
    });
  });

  describe('add', () => {
    it('애니메이션을 추가하면 활성 상태가 됨', () => {
      am.add('fadeIn', 1000, () => {});
      expect(am.isActive('fadeIn')).toBe(true);
    });

    it('같은 ID로 추가하면 기존 것을 대체', () => {
      const onUpdate1 = vi.fn();
      const onUpdate2 = vi.fn();
      am.add('anim', 1000, onUpdate1);
      am.add('anim', 500, onUpdate2);
      expect(am.isActive('anim')).toBe(true);
      // 500ms 시점에서 update 하면 두 번째 것만 호출
      am.update(500);
      expect(onUpdate2).toHaveBeenCalled();
    });
  });

  describe('update', () => {
    it('진행률에 따라 onUpdate 콜백 호출', () => {
      const onUpdate = vi.fn();
      am.add('test', 1000, onUpdate);

      // 500ms 시점 -> 진행률 0.5 (linear)
      am.update(500);
      expect(onUpdate).toHaveBeenCalledWith(expect.closeTo(0.5, 1));
    });

    it('duration을 초과하면 진행률 1.0으로 onUpdate 호출', () => {
      const onUpdate = vi.fn();
      am.add('test', 1000, onUpdate);

      am.update(1200);
      // 마지막 호출은 진행률 1.0이어야 함
      expect(onUpdate).toHaveBeenCalledWith(1);
    });

    it('duration 경과 후 애니메이션 제거', () => {
      am.add('test', 1000, () => {});
      am.update(1001);
      expect(am.isActive('test')).toBe(false);
    });

    it('onComplete 콜백이 완료 시 호출됨', () => {
      const onComplete = vi.fn();
      am.add('test', 1000, () => {}, { onComplete });

      am.update(500);
      expect(onComplete).not.toHaveBeenCalled();

      am.update(600);
      expect(onComplete).toHaveBeenCalledOnce();
    });

    it('여러 애니메이션을 동시에 업데이트', () => {
      const onUpdate1 = vi.fn();
      const onUpdate2 = vi.fn();
      am.add('anim1', 1000, onUpdate1);
      am.add('anim2', 2000, onUpdate2);

      am.update(1000);
      // anim1은 완료됨 (progress = 1)
      expect(onUpdate1).toHaveBeenCalledWith(1);
      expect(am.isActive('anim1')).toBe(false);
      // anim2는 진행 중 (progress = 0.5)
      expect(onUpdate2).toHaveBeenCalledWith(expect.closeTo(0.5, 1));
      expect(am.isActive('anim2')).toBe(true);
    });

    it('누적 시간으로 진행률 계산', () => {
      const onUpdate = vi.fn();
      am.add('test', 1000, onUpdate);

      am.update(300);
      expect(onUpdate).toHaveBeenCalledWith(expect.closeTo(0.3, 1));

      am.update(300);
      expect(onUpdate).toHaveBeenCalledWith(expect.closeTo(0.6, 1));
    });
  });

  describe('remove', () => {
    it('특정 애니메이션을 제거', () => {
      am.add('test', 1000, () => {});
      expect(am.isActive('test')).toBe(true);
      am.remove('test');
      expect(am.isActive('test')).toBe(false);
    });

    it('존재하지 않는 ID를 제거해도 에러 없음', () => {
      expect(() => am.remove('nonexistent')).not.toThrow();
    });
  });

  describe('isActive', () => {
    it('존재하는 애니메이션은 true 반환', () => {
      am.add('test', 1000, () => {});
      expect(am.isActive('test')).toBe(true);
    });

    it('존재하지 않는 ID는 false 반환', () => {
      expect(am.isActive('nonexistent')).toBe(false);
    });
  });

  describe('clear', () => {
    it('모든 애니메이션을 제거', () => {
      am.add('anim1', 1000, () => {});
      am.add('anim2', 2000, () => {});
      am.clear();
      expect(am.isActive('anim1')).toBe(false);
      expect(am.isActive('anim2')).toBe(false);
    });

    it('이미 비어있을 때 호출해도 에러 없음', () => {
      expect(() => am.clear()).not.toThrow();
    });
  });

  describe('이징 함수', () => {
    it('Easing.linear: t를 그대로 반환', () => {
      expect(Easing.linear(0)).toBe(0);
      expect(Easing.linear(0.5)).toBe(0.5);
      expect(Easing.linear(1)).toBe(1);
    });

    it('Easing.easeInOut: 시작과 끝이 완만, 중간이 빠름', () => {
      expect(Easing.easeInOut(0)).toBe(0);
      expect(Easing.easeInOut(1)).toBe(1);
      // 0.5에서 정확히 0.5
      expect(Easing.easeInOut(0.5)).toBeCloseTo(0.5, 5);
      // 0.25에서는 linear 0.25보다 작아야 함 (ease in)
      expect(Easing.easeInOut(0.25)).toBeLessThan(0.25);
      // 0.75에서는 linear 0.75보다 커야 함 (ease out)
      expect(Easing.easeInOut(0.75)).toBeGreaterThan(0.75);
    });

    it('Easing.easeOut: 빠르게 시작하여 느리게 끝남', () => {
      expect(Easing.easeOut(0)).toBe(0);
      expect(Easing.easeOut(1)).toBe(1);
      // 중간에서 linear보다 커야 함
      expect(Easing.easeOut(0.5)).toBeGreaterThan(0.5);
    });

    it('Easing.easeIn: 느리게 시작하여 빠르게 끝남', () => {
      expect(Easing.easeIn(0)).toBe(0);
      expect(Easing.easeIn(1)).toBe(1);
      // 중간에서 linear보다 작아야 함
      expect(Easing.easeIn(0.5)).toBeLessThan(0.5);
    });

    it('커스텀 이징 함수를 애니메이션에 적용 가능', () => {
      const customEasing = (t: number): number => t * t;
      const onUpdate = vi.fn();
      am.add('test', 1000, onUpdate, { easingFn: customEasing });

      am.update(500);
      // t = 0.5, eased = 0.25
      expect(onUpdate).toHaveBeenCalledWith(expect.closeTo(0.25, 1));
    });
  });
});
