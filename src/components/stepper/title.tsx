
interface TitleHeaderProps {
  state: "starting" | "uploading" | "inProgress" | "completed";
}

interface StateTitleType {
  [title: string]: {
    text: string;
    bgColor: string;
    textColor: string;
    title?: string;
    subtitle?: string;
  }
}

export const TitleHeader = ({ state }: TitleHeaderProps) => {

  const states: StateTitleType = {
    starting: {
      text: "Starting Extraction",
      bgColor: "bg-(--action-color-background)",
      textColor: "text-(--action-color)",
    },
    uploading: {
      text: "Starting Extraction",
      bgColor: "bg-(--action-color-background)",
      textColor: "text-(--action-color)",

      title: "File Upload",
      subtitle: "Select files to upload for review"
    },
    inProgress: {
      text: "Uploading In Progress",
      bgColor: "bg-green-100",
      textColor: "text-green-700",

      subtitle: "Extraction in progress"
    },
    completed: {
      text: "Uploading Completed",
      bgColor: "bg-green-700",
      textColor: "text-green-50",

      title: "Files Uploaded Successfully",
      subtitle: "Files are being processed for review online."
    },
  }

  return (
    <div className="py-8 bg-[url(/pattern-background.png)] bg-no-repeat bg-size-[70%] bg-top-left">
      <div className={`w-fit ${states[state].bgColor} rounded-md py-2 px-4 mb-4`}>
        <span
          className={`${states[state].textColor}`}
          style={{ fontWeight: 600 }}
        >
          {states[state].text}
        </span>
      </div>

      <div>
        <h2 className="tracking-wide">
          {states[state]?.title || "Hearsay Extraction Assistant"}
        </h2>
          <p className="text-(--subtitle)">
            {states[state]?.subtitle || "Follow the instructions bellow to prepare for an extraction."}
          </p>
        </div>
    </div>
  );
}