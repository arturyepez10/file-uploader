import { IconButton } from "../icon-button"
import { UploadButton } from "../upload-button";

interface InitialStepProps {
  nextStep: () => void;
  loadFiles: (files: FileList | null) => void;
}

export const InitialStep = ({ nextStep, loadFiles }: InitialStepProps) => {

  return (
    <div className="flex flex-col justify-between">
      {/* Iphone / Android action buttons */}
      <div className="flex space-x-8 justify-between">
        <IconButton 
          icon="iphone"
          title="iPhone"
          subtitle="iOS versions 11.1+"
          onClick={() => { console.log("iPhone clicked") }}
        />
        <IconButton 
          icon="android"
          title="Android"
          subtitle="OS versions 11.1+"
          onClick={() => { console.log("Android clicked") }}
        />
      </div>

      {/* Alternative sources of information */}
      <div className="pt-8 w-full">
        <button
          type="button"
          className="inline-flex w-full items-center justify-center space-x-2 border border-(--button-border) hover:bg-(--button-border) transition duration-150 rounded-lg py-3"
          onClick={nextStep}
        >
          <span className="text-gray-700 font-semibold">Extract from a Non-Phone Source</span>
          <img src="/icons/arrow-right.png" alt="Arrow right icon" className="w-4 h-4 ml-2"/>
        </button>
      </div>
      
      {/* File upload directly */}
      <div className="pt-8 w-full">
        <UploadButton loadFiles={loadFiles} />
      </div>
    </div>
  )
}