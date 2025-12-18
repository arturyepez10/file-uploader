import { Loader } from "../loader";

interface LoadingStepProps {
  nextStep: () => void;
}

export const LoadingStep = ({ nextStep }: LoadingStepProps) => {

  return (
    <div className="flex flex-col justify-between items-center">
      <Loader nextStep={nextStep} />
    </div>
  );
}