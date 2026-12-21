import type { PointerEvent } from 'react';

function canUseMagnetic(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  return window.matchMedia('(pointer: fine)').matches;
}

function clamp(value: number, limit: number): number {
  return Math.max(-limit, Math.min(limit, value));
}

export function applyMagneticOffset(
  element: HTMLElement,
  clientX: number,
  clientY: number,
  strength = 0.24,
  maxOffset = 5,
): void {
  if (!canUseMagnetic()) return;
  const rect = element.getBoundingClientRect();
  const dx = (clientX - (rect.left + rect.width / 2)) * strength;
  const dy = (clientY - (rect.top + rect.height / 2)) * strength;
  element.style.setProperty('--mag-x', `${clamp(dx, maxOffset).toFixed(2)}px`);
  element.style.setProperty('--mag-y', `${clamp(dy, maxOffset).toFixed(2)}px`);
}

export function resetMagneticOffset(element: HTMLElement | null): void {
  if (!element) return;
  element.style.setProperty('--mag-x', '0px');
  element.style.setProperty('--mag-y', '0px');
}

export function magneticProps<T extends HTMLElement>(strength = 0.24, maxOffset = 5) {
  return {
    onPointerMove: (event: PointerEvent<T>) => {
      if (event.pointerType === 'touch') return;
      applyMagneticOffset(event.currentTarget, event.clientX, event.clientY, strength, maxOffset);
    },
    onPointerLeave: (event: PointerEvent<T>) => {
      resetMagneticOffset(event.currentTarget);
    },
  };
}
