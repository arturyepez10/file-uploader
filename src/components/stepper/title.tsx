
interface TitleHeaderProps {
  state: "starting" | "inProgress" | "completed";
}

export const TitleHeader = ({ state }: TitleHeaderProps) => {

  const states = {
    starting: {
      text: "Starting Extraction",
      bgColor: "bg-(--action-color-background)",
      textColor: "text-(--action-color)",
    },
    inProgress: {
      text: "Uploading In Progress",
      bgColor: "bg-green-100",
      textColor: "text-green-700",
    },
    completed: {
      text: "Uploading Completed",
      bgColor: "bg-green-700",
      textColor: "text-green-50",
    },
  }

  return (
    <div className="py-8 bg-[url(/pattern-background.png)] bg-no-repeat bg-size-[70%] bg-top-left">
      <div className={`w-fit ${states[state].bgColor} rounded-md py-2 px-4 mb-4`}>
        <span
          className={`text-bold ${states[state].textColor}`}
          style={{ fontWeight: "600" }} // TODO: check why "text-bold" is not working
        >
          {states[state].text}
        </span>
      </div>

      <div>
        <h2 className="tracking-wide">Hearsay Extraction Assistant</h2>
        <p className="text-(--subtitle)">Follow the instructions bellow to prepare for an extraction.</p>
      </div>
    </div>
  );
}