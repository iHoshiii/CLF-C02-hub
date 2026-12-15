import { useCallback, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

type Axis = 'horizontal' | 'vertical';
type Direction = 'initial' | 'forward' | 'backward';

// Tracks directional transition state and optionally persists the active value in URL search params.
export function useDirectionalState<T extends string>(
  order: readonly T[],
  fallbackValue: T,
  axis: Axis,
  paramKey?: string
) {
  const [searchParams, setSearchParams] = useSearchParams();
  const fromUrl = paramKey ? searchParams.get(paramKey) : null;
  const initialValue = fromUrl && order.includes(fromUrl as T) ? (fromUrl as T) : fallbackValue;

  const [state, setState] = useState<{ value: T; direction: Direction }>({
    value: initialValue,
    direction: 'initial',
  });

  const setValue = useCallback(
    (next: T) => {
      setState((prev) => {
        if (prev.value === next) return prev;
        const prevIndex = order.indexOf(prev.value);
        const nextIndex = order.indexOf(next);
        return {
          value: next,
          direction: nextIndex >= prevIndex ? 'forward' : 'backward',
        };
      });

      if (paramKey) {
        setSearchParams(
          (prev) => {
            const updated = new URLSearchParams(prev);
            updated.set(paramKey, next);
            return updated;
          },
          { replace: true }
        );
      }
    },
    [order, paramKey, setSearchParams]
  );

  const enterClass =
    state.direction === 'initial'
      ? 'aws-panel-enter'
      : axis === 'horizontal'
        ? state.direction === 'forward'
          ? 'aws-enter-ltr'
          : 'aws-enter-rtl'
        : state.direction === 'forward'
          ? 'aws-enter-ttb'
          : 'aws-enter-btt';

  return { value: state.value, setValue, enterClass };
}
