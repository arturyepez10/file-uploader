import { IconButton } from "../icon-button"
import { UploadButton } from "../upload-button";

interface NonPhoneSourcesProps {
  previousStep: () => void;
  loadFiles: (files: FileList | null) => void;
}

export const NonPhoneSourcesStep = ({ previousStep, loadFiles }: NonPhoneSourcesProps) => {

  return (
    <div className="flex flex-col justify-between">
      {/* Social media sources */}
      <div className="flex space-x-8 justify-between">
        <IconButton 
          icon="facebook"
          title="Facebook"
          onClick={() => { console.log("Facebook clicked") }}
        />
        <IconButton 
          icon="instagram"
          title="Instagram"
          onClick={() => { console.log("Instagram clicked") }}
        />
        <IconButton 
          icon="threads"
          title="Threads"
          onClick={() => { console.log("Threads clicked") }}
        />
      </div>
      <div className="pt-8 w-full">
        <UploadButton expanded loadFiles={loadFiles} />
      </div>
      
      {/* File upload directly */}
      <div className="pt-8 w-full">
        <button
          type="button"
          className="inline-flex w-full justify-center space-x-2 hover:bg-(--button-border) transition duration-150 rounded-lg py-3"
          onClick={previousStep}
        >
          <span className="text-gray-600 font-bold">Back</span>
        </button>
      </div>
    </div>
  )
}