import { useState } from "react";
import { SpinnerContext } from './spinnerContext';

export const SpinnerState = (props: { children: React.ReactNode }) => {
  const [spinning, setSpinning] = useState(false);

  return (
    <SpinnerContext.Provider value={{ spinning, setSpinning }}>
      {props.children}
    </SpinnerContext.Provider>
  );
};
