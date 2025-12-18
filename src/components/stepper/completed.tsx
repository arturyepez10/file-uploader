

interface CompletedStepProps {
  previousStep: () => void;
  resetFlow: () => void;
}

export const CompletedStep = ({ previousStep, resetFlow }: CompletedStepProps) => {

  return (
    <div className="w-full flex flex-col items-center justify-between space-y-6">
      <img src="/icons/completed.png" alt="Completed" className="w-35 h-35" />

      <div className="w-full pt-2 text-center">
        <h3 className="font-bold">You&apos;re all set!</h3>
        <span className="text-(--subtitle)">Share more files or head back to the dashboard</span>
      </div>

      <div className="pt-5 w-full">
        <button
          type="button"
          className="inline-flex w-full items-center justify-center space-x-2 border border-(--button-border) hover:bg-(--button-border) transition duration-150 rounded-lg py-3"
          onClick={previousStep}
        >
          <img src="/icons/lookup.png" alt="Lookup icon" className="w-4 h-4 ml-2"/>
          <span className="text-gray-700 font-semibold">Share more files</span>
          <img src="/icons/arrow-right.png" alt="Arrow right icon" className="w-4 h-4 ml-2"/>
        </button>
      </div>

      {/* Navigation */}
      <div className="w-full">
        <button
          type="button"
          className="inline-flex w-full justify-center space-x-2 hover:bg-(--button-border) transition duration-150 rounded-lg py-3"
          onClick={resetFlow}
        >
          <span className="text-gray-600 font-bold">Go to Dashboard</span>
        </button>
      </div>
    </div>
  );
}