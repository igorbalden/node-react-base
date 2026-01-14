import { useContext } from "react";
import { SpinnerContext } from '../../context/spinnerContext';

export function Spinner() {
  const context = useContext(SpinnerContext);
  const spinning = context?.spinning || false;

  return (
    <div id="skSpinner" className={`${spinning ? '' : 'invisible'} fixed inset-0 flex items-center justify-center z-50 pointer-events-none`}>
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
};
