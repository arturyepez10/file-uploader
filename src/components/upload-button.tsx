import { useRef, ChangeEvent } from 'react';

interface UploadButtonProps {
  title?: string;
  expanded?: boolean;
  loadFiles?: (files: FileList | null) => void;
}

export const UploadButton = ({
  expanded = false,
  loadFiles,
  title = "Or, Upload Files"
}: UploadButtonProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      console.log('Selected files:', files);
      if (loadFiles) loadFiles(files);
    }
  };

  const handleButtonClick = () => {
    // Trigger the hidden file input when the button is clicked
    fileInputRef.current?.click();
  };

  return (
    <div
      className="w-full border border-(--button-border) hover:bg-(--button-border) transition duration-150 rounded-lg"
    >
      <input
        type="file"
        multiple
        className="hidden"
        ref={fileInputRef}
        onChange={handleFileChange}
      >
      </input>
      <button
        className={`inline-flex w-full items-center justify-center space-x-2 py-3 ${expanded ? "flex-col" : ""}`}
        onClick={handleButtonClick}
      >
        <img src="/icons/upload.png" alt="Upload icon" className={`w-4 h-4 ml-2 ${expanded ? "mb-2" : ""}`}/>
        <span className="text-gray-700">{title}</span>
      </button>
    </div>
  )
}