import { img } from "../utils/img";

type Props = {
  src: string;
  alt: string;
  size?: "hero" | "feature" | "compact" | "footer";
  cropBottom?: boolean;
  className?: string;
};

/**
 * Clean flat iPhone frame for app UI screenshots.
 */
export default function PhoneFrame({
  src,
  alt,
  size = "feature",
  cropBottom = false,
  className = "",
}: Props) {
  return (
    <div
      className={`phone phone--${size} ${cropBottom ? "phone--crop" : ""} ${className}`.trim()}
    >
      <div className="phone__screen">
        <img src={img(src)} alt={alt} loading={size === "hero" ? "eager" : "lazy"} />
      </div>
    </div>
  );
}
