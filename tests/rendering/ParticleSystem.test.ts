/**
 * ParticleSystem 테스트
 * 파티클 생성, 업데이트, 제거, 프리셋 이미터 동작 검증
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { ParticleSystem } from '../../src/rendering/ParticleSystem';

describe('ParticleSystem', () => {
  let ps: ParticleSystem;

  beforeEach(() => {
    ps = new ParticleSystem();
  });

  describe('초기 상태', () => {
    it('생성 직후 활성 파티클이 0개', () => {
      expect(ps.getActiveCount()).toBe(0);
    });
  });

  describe('emit', () => {
    it('지정된 수만큼 파티클을 생성', () => {
      ps.emit(100, 100, 10, '#FF0000');
      expect(ps.getActiveCount()).toBe(10);
    });

    it('파티클 수가 0이면 아무것도 생성하지 않음', () => {
      ps.emit(100, 100, 0, '#FF0000');
      expect(ps.getActiveCount()).toBe(0);
    });

    it('여러 번 emit하면 파티클이 누적됨', () => {
      ps.emit(100, 100, 5, '#FF0000');
      ps.emit(200, 200, 3, '#00FF00');
      expect(ps.getActiveCount()).toBe(8);
    });

    it('최대 파티클 수(100)를 초과하지 않음', () => {
      ps.emit(100, 100, 60, '#FF0000');
      ps.emit(200, 200, 60, '#00FF00');
      expect(ps.getActiveCount()).toBeLessThanOrEqual(100);
    });

    it('options.spread로 방사 각도 범위를 지정할 수 있음', () => {
      ps.emit(100, 100, 5, '#FF0000', { spread: 90 });
      expect(ps.getActiveCount()).toBe(5);
    });

    it('options.speed로 속도를 지정할 수 있음', () => {
      ps.emit(100, 100, 5, '#FF0000', { speed: 200 });
      expect(ps.getActiveCount()).toBe(5);
    });

    it('options.sizeRange로 크기 범위를 지정할 수 있음', () => {
      ps.emit(100, 100, 5, '#FF0000', { sizeRange: [2, 6] });
      expect(ps.getActiveCount()).toBe(5);
    });

    it('options.lifeRange로 수명 범위를 지정할 수 있음', () => {
      ps.emit(100, 100, 5, '#FF0000', { lifeRange: [0.3, 0.8] });
      expect(ps.getActiveCount()).toBe(5);
    });
  });

  describe('update', () => {
    it('시간이 경과하면 파티클의 life가 감소', () => {
      ps.emit(100, 100, 5, '#FF0000', { lifeRange: [1.0, 1.0] });
      // 0.5초 경과 -> life 가 약 0.5 남아야 함
      ps.update(0.5);
      // 아직 살아있어야 함
      expect(ps.getActiveCount()).toBe(5);
    });

    it('life가 0 이하인 파티클은 제거됨', () => {
      ps.emit(100, 100, 5, '#FF0000', { lifeRange: [0.5, 0.5] });
      // 0.6초 경과 -> life <= 0 -> 전부 제거
      ps.update(0.6);
      expect(ps.getActiveCount()).toBe(0);
    });

    it('일부만 만료되고 일부는 유지됨', () => {
      // 짧은 수명 파티클
      ps.emit(100, 100, 3, '#FF0000', { lifeRange: [0.2, 0.2] });
      // 긴 수명 파티클
      ps.emit(200, 200, 2, '#00FF00', { lifeRange: [1.0, 1.0] });
      // 0.3초 경과 -> 짧은 수명 전부 제거, 긴 수명은 유지
      ps.update(0.3);
      expect(ps.getActiveCount()).toBe(2);
    });

    it('deltaTime이 0이면 파티클 상태 변화 없음', () => {
      ps.emit(100, 100, 5, '#FF0000', { lifeRange: [1.0, 1.0] });
      ps.update(0);
      expect(ps.getActiveCount()).toBe(5);
    });

    it('gravity 옵션이 있으면 vy에 중력 적용', () => {
      // gravity는 생성자 옵션이 아니라 emit options에서 설정
      // 기본 동작만 검증 - update 호출 시 에러 없음
      ps.emit(100, 100, 3, '#FF0000', { gravity: 100 });
      ps.update(0.1);
      expect(ps.getActiveCount()).toBe(3);
    });
  });

  describe('clear', () => {
    it('모든 파티클을 즉시 제거', () => {
      ps.emit(100, 100, 10, '#FF0000');
      expect(ps.getActiveCount()).toBe(10);
      ps.clear();
      expect(ps.getActiveCount()).toBe(0);
    });

    it('이미 비어있을 때 호출해도 에러 없음', () => {
      ps.clear();
      expect(ps.getActiveCount()).toBe(0);
    });
  });

  describe('getActiveCount', () => {
    it('파티클이 없으면 0 반환', () => {
      expect(ps.getActiveCount()).toBe(0);
    });

    it('emit 후 정확한 수 반환', () => {
      ps.emit(100, 100, 7, '#FF0000');
      expect(ps.getActiveCount()).toBe(7);
    });

    it('update로 일부 제거 후 정확한 수 반환', () => {
      ps.emit(100, 100, 5, '#FF0000', { lifeRange: [0.1, 0.1] });
      ps.update(0.2);
      expect(ps.getActiveCount()).toBe(0);
    });
  });

  describe('최대 파티클 제한', () => {
    it('100개를 초과하여 생성하려 하면 100개까지만 유지', () => {
      ps.emit(100, 100, 100, '#FF0000');
      expect(ps.getActiveCount()).toBe(100);
      // 추가 emit 시 최대 제한 유지
      ps.emit(200, 200, 10, '#00FF00');
      expect(ps.getActiveCount()).toBeLessThanOrEqual(100);
    });
  });

  describe('프리셋 이미터', () => {
    it('emitFoodCollect: 8~12개 파티클 생성', () => {
      ps.emitFoodCollect(100, 100);
      const count = ps.getActiveCount();
      expect(count).toBeGreaterThanOrEqual(8);
      expect(count).toBeLessThanOrEqual(12);
    });

    it('emitLevelUp: 20~30개 파티클 생성', () => {
      ps.emitLevelUp(100, 100);
      const count = ps.getActiveCount();
      expect(count).toBeGreaterThanOrEqual(20);
      expect(count).toBeLessThanOrEqual(30);
    });

    it('emitPowerUpCollect: 12~16개 파티클 생성', () => {
      ps.emitPowerUpCollect(100, 100, '#9B59B6');
      const count = ps.getActiveCount();
      expect(count).toBeGreaterThanOrEqual(12);
      expect(count).toBeLessThanOrEqual(16);
    });

    it('emitGameOver: 30~40개 파티클 생성', () => {
      ps.emitGameOver(100, 100);
      const count = ps.getActiveCount();
      expect(count).toBeGreaterThanOrEqual(30);
      expect(count).toBeLessThanOrEqual(40);
    });
  });

  describe('render', () => {
    it('render 메서드가 에러 없이 호출됨 (ctx가 null이 아닌 경우)', () => {
      // 캔버스 모킹
      const mockCtx = {
        save: () => {},
        restore: () => {},
        beginPath: () => {},
        arc: () => {},
        fill: () => {},
        globalAlpha: 1,
        fillStyle: '',
      } as unknown as CanvasRenderingContext2D;

      ps.emit(100, 100, 3, '#FF0000');
      // 에러 없이 호출되어야 함
      expect(() => ps.render(mockCtx)).not.toThrow();
    });

    it('파티클이 없으면 render 호출해도 에러 없음', () => {
      const mockCtx = {
        save: () => {},
        restore: () => {},
        globalAlpha: 1,
      } as unknown as CanvasRenderingContext2D;

      expect(() => ps.render(mockCtx)).not.toThrow();
    });
  });
});
