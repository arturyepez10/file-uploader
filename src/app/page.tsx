"use client";

import { useState } from "react";

// import { Initial } from "./initial";
import { Container } from "../components/container";
import { TitleHeader } from "../components/stepper/title";
import { StepperState } from "../utils";
import { InitialStep } from "../components/stepper/initial";
import { NonPhoneSourcesStep } from "../components/stepper/non-source";

export const MainContent = () => {
  const [currentStep, setCurrentStep] = useState<StepperState>(StepperState.INITIAL);
  const [files, setFiles] = useState<FileList | null>(null);

  const changeStep = (step: StepperState) => {
    setCurrentStep(step);
  };

  const loadFiles = (selectedFiles: FileList | null) => {
    setFiles(selectedFiles);
  };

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
        return <div>Hello upload-files step</div>;
      case StepperState.LOADING:
        return <div>Hello loading step</div>;
      case StepperState.COMPLETED:
        return <div>Hello completed step</div>;
      default:
        return null;
    }
  };

  return (
    <>
      {/* <Initial /> */}
      <Container>
        <TitleHeader state="starting" />

        {/* Stepper components and transition logic will go here */}
        <div className="my-2 mx-10">
          {renderStepContent()}
        </div>
      </Container>
    </>
  );
}

export default MainContent;
