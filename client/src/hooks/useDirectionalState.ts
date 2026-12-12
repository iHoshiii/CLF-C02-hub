import { useCallback, useState } from 'react';

type Axis = 'horizontal' | 'vertical';
type Direction = 'initial' | 'forward' | 'backward';

// Tracks state and directional animation class based on index order along an axis.
export function useDirectionalState<T extends string>(
  order: readonly T[],
  initialValue: T,
  axis: Axis
) {
  const [state, setState] = useState<{ value: T; direction: Direction }>({
    value: initialValue,
    direction: 'initial',
  });

  const setValue = useCallback(
    (next: T) => {
      setState((prev) => {
        if (prev.value === next) {
          return prev;
        }
        const prevIndex = order.indexOf(prev.value);
        const nextIndex = order.indexOf(next);
        return {
          value: next,
          direction: nextIndex >= prevIndex ? 'forward' : 'backward',
        };
      });
    },
    [order]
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
