
interface ButtonProps {
  label: string;
  onClick: () => void;
  fullWidth?: boolean;
}

export const Button = ({ label, onClick, fullWidth }: ButtonProps) => {

  return (
    <button
      className={`bg-(--action-color) hover:bg-(--action-hover-color) transition duration-150 text-white font-bold py-2 px-4 border border-blue-700 rounded ${fullWidth ? "w-full" : ""}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}