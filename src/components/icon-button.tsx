
interface IconButtonProps {
  title: string;
  subtitle?: string;
  icon: "iphone" | "android" | "facebook" | "instagram" | "threads";
  onClick: () => void;
  ariaLabel?: string;
}

export const IconButton = ({
  title,
  subtitle,
  icon,
  onClick,
}: Readonly<IconButtonProps>) => {

  const icons = {
    "iphone": {
      src: "/phone/iphone.png",
      alt: "iPhone icon",
      className: "w-25 h-30",
    },
    "android": {
      src: "/phone/android.png",
      alt: "Android icon",
      className: "w-25 h-30"
    },
    "facebook": {
      src: "/icons/facebook.png",
      alt: "Facebook icon",
      className: "w-25 h-27",
    },
    "instagram": {
      src: "/icons/instagram.png",
      alt: "Instagram icon",
      className: "w-25 h-30",
    },
    "threads": {
      src: "/icons/threads.png",
      alt: "Threads icon",
      className: "w-25 h-27",
    },
  }

  const isPhone = icon === "iphone" || icon === "android";
  const isInstagram = icon === "instagram";

  return (
    <div className="max-w-sm border border-(--button-border) hover:bg-(--button-border) transition duration-150 rounded-xl shadow-xs">
      <button
        className={`w-fit flex flex-col items-center justify-center ${!isPhone ? "py-6 px-10" : "py-6 px-20"}`}
        onClick={onClick}
      >
        <div className="mb-2">
          <img
            src={icons[icon].src}
            alt={icons[icon].alt}
            className={icons[icon].className}
          />
        </div>

        <div className={`text-center ${isInstagram ? "pt-3" : "pt-6"}`}>
          <p className="text-gray-700 font-medium">{title}</p>
          {subtitle ? (
            <span className="text-gray-600 text-sm">{subtitle}</span>
          ) : null}
        </div>
      </button>
    </div>
  )
}