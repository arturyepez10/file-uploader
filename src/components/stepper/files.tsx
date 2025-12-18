import { Button } from "../button";
import { UploadButton } from "../upload-button";

interface FilesStepProps {
  nextStep: () => void;
  previousStep: () => void;
  files: FileList | null;
  deleteFile: (index: number) => void;
  addFiles: (files: FileList | null) => void;
}

export const FilesStep = ({ files, deleteFile, previousStep, nextStep, addFiles }: FilesStepProps) => {

  return (
    <div className="flex flex-col justify-between">
      {/* More files */}
      <UploadButton title="Find Files to upload" loadFiles={addFiles} />

      {/* List of files pre-uploaded */}
      <div className="mt-8 w-full overflow-y-scroll max-h-60">
        {files ? (
          Array.from(files).map((file, index) => (
            <div
              key={`${file.name}-${index}`}
              className="flex space-x-4 py-2"
            >
              <img src="/icons/check.png" alt="Check icon" className="w-6 h-6"/>
              <span>{file.name}</span>
              <button onClick={() => deleteFile(index)}>
                <img src="/icons/delete.png" alt="Delete icon" className="w-6 h-6"/>
              </button>
            </div>
          ))
        ) : null}
      </div>

      <div className= "pt-8 w-full">
        <Button 
          label="Upload"
          onClick={nextStep}
          fullWidth
        />
      </div>

      {/* Navigation */}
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
  );
}