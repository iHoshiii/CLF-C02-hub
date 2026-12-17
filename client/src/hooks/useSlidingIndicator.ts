import { useCallback, useLayoutEffect, useRef, useState } from 'react';

interface IndicatorRect {
  left: number;
  width: number;
  visible: boolean;
}

// Tracks the active tab button bounds so an indicator bar can glide smoothly between tabs.
export function useSlidingIndicator<T extends string>(activeKey: T) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Partial<Record<T, HTMLButtonElement | null>>>({});
  const [rect, setRect] = useState<IndicatorRect>({ left: 0, width: 0, visible: false });

  const measure = useCallback(() => {
    const container = containerRef.current;
    const activeEl = itemRefs.current[activeKey];
    if (!container || !activeEl) {
      setRect((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }

    const containerBounds = container.getBoundingClientRect();
    const activeBounds = activeEl.getBoundingClientRect();
    setRect({
      left: activeBounds.left - containerBounds.left,
      width: activeBounds.width,
      visible: true,
    });
  }, [activeKey]);

  useLayoutEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const registerItem = (key: T) => (el: HTMLButtonElement | null) => {
    itemRefs.current[key] = el;
  };

  return { containerRef, registerItem, rect };
}
