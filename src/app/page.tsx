"use client";

import { useState } from "react";

import { Container } from "../components/container";
import { TitleHeader } from "../components/stepper/title";
import { StepperState } from "../utils";
import { InitialStep } from "../components/stepper/initial";
import { NonPhoneSourcesStep } from "../components/stepper/non-source";
import { FilesStep } from "../components/stepper/files";
import { LoadingStep } from "../components/stepper/loading";
import { CompletedStep } from "../components/stepper/completed";

export const MainContent = () => {
  const [currentStep, setCurrentStep] = useState<StepperState>(StepperState.INITIAL);
  const [files, setFiles] = useState<FileList | null>(null);

  const changeStep = (step: StepperState, cleanFiles?: boolean) => {
    setCurrentStep(step);
    
    if (cleanFiles) {
      setFiles(null);
    }
  };

  const loadFiles = (selectedFiles: FileList | null) => {
    setFiles(selectedFiles);

    // Move to the UPLOAD_FILES step after loading files
    setCurrentStep(StepperState.UPLOAD_FILES);
  };

  const deleteFile = (index: number) => {
    /*
      Delete files by index and then update the state,
      rebuilding the FileList since it's immutable.
    */
    if (!files) return;
    const fileArray = Array.from(files);
    fileArray.splice(index, 1);
    const newFileList = new DataTransfer();
    fileArray.forEach((file) => newFileList.items.add(file));

    setFiles(newFileList.files);
  };

  const addFiles = (selectedFiles: FileList | null) => {
    /*
      Add more files to the existing FileList,
      rebuilding the FileList since it's immutable.
    */
    if (!selectedFiles) return;
    const newFileList = new DataTransfer();

    // Add existing files
    if (files) {
      Array.from(files).forEach((file) => newFileList.items.add(file));
    }

    // Add new selected files
    Array.from(selectedFiles).forEach((file) => newFileList.items.add(file));

    setFiles(newFileList.files);
  };

  const resetFlow = () => {
    setFiles(null);
    setCurrentStep(StepperState.INITIAL);
  };

  /* 
    Aux function to render the current step component
  */
  const renderStepContent = () => {
    switch (currentStep) {
      case StepperState.INITIAL:
        return (
          <InitialStep 
            nextStep={() => changeStep(StepperState.NON_PHONE_SOURCE)}
            loadFiles={loadFiles}
          />
        );
      case StepperState.NON_PHONE_SOURCE:
        return (
          <NonPhoneSourcesStep
            previousStep={() => changeStep(StepperState.INITIAL)} 
            loadFiles={loadFiles}
          />
        );
      case StepperState.UPLOAD_FILES:
        return (
          <FilesStep
            nextStep={() => changeStep(StepperState.LOADING)}
            previousStep={() => changeStep(StepperState.NON_PHONE_SOURCE, true)}
            files={files}
            deleteFile={deleteFile}
            addFiles={addFiles}
          />
        );
      case StepperState.LOADING:
        return (
          <LoadingStep
            nextStep={() => changeStep(StepperState.COMPLETED)}
          />
        );
      case StepperState.COMPLETED:
        return (
          <CompletedStep
            previousStep={() => changeStep(StepperState.UPLOAD_FILES)}
            resetFlow={resetFlow}
          />
        );
      default:
        return null;
    }
  };

  const renderTitleState = () => {
    switch (currentStep) {
      case StepperState.NON_PHONE_SOURCE:
      case StepperState.INITIAL:
        return "starting";
      case StepperState.UPLOAD_FILES:
        return "uploading";
      case StepperState.LOADING:
        return "inProgress";
      case StepperState.COMPLETED:
        return "completed";
      default:
        return "starting";
    }
  }

  return (
    <Container>
      <TitleHeader state={renderTitleState()} />

      {/* Stepper components and transition logic will go here */}
      <div className="my-2 mx-10">
        {renderStepContent()}
      </div>
    </Container>
  );
}

export default MainContent;
