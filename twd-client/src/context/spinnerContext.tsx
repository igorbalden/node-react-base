import { createContext, useContext } from 'react';

export interface SpinnerContextType {
  spinning: boolean;
  setSpinning: (spinning: boolean) => void;
}

export const SpinnerContext = createContext<SpinnerContextType | undefined>({
  spinning: false,
  setSpinning: () => {}
});

export function useSpinner() {
  const context = useContext(SpinnerContext);
  if (!context) {
    throw new Error('useSpinner must be used within a SpinnerState provider');
  }
  return context.setSpinning;
}
