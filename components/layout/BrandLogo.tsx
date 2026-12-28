
import Link from "next/link";

type BrandLogoProps = {
  compact?: boolean;
};

export default function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="header-brand"
      aria-label="GTA VI WORLD Home"
    >
      <svg
        width={compact ? "38" : "46"}
        height={compact ? "38" : "46"}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M24 3L43 14V34L24 45L5 34V14L24 3Z"
          stroke="#A855F7"
          strokeWidth="2"
        />
        <path
          d="M12 29L24 10L36 29H29L24 21L19 29H12Z"
          fill="#C084FC"
        />
        <path
          d="M14 34H34"
          stroke="#38BDF8"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="24" cy="34" r="2" fill="#F472B6" />
      </svg>

      {!compact && (
        <span className="brand-wordmark">
          GTA VI <span>WORLD</span>
        </span>
      )}
    </Link>
  );
}
