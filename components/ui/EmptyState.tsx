type EmptyStateProps = {
  title?: string;
  message?: string;
  icon?: "lotus" | "temple" | "search";
};

function LotusIcon() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      className="text-stone-200"
    >
      {/* Lotus petals */}
      <ellipse
        cx="32"
        cy="32"
        rx="9"
        ry="16"
        fill="currentColor"
        opacity="0.6"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="9"
        ry="16"
        fill="currentColor"
        opacity="0.6"
        transform="rotate(45 32 32)"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="9"
        ry="16"
        fill="currentColor"
        opacity="0.6"
        transform="rotate(90 32 32)"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="9"
        ry="16"
        fill="currentColor"
        opacity="0.6"
        transform="rotate(135 32 32)"
      />
      <circle cx="32" cy="32" r="8" fill="white" />
      <circle cx="32" cy="32" r="5" fill="currentColor" opacity="0.3" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      className="text-stone-200"
    >
      <circle
        cx="28"
        cy="28"
        r="16"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
      />
      <line
        x1="40"
        y1="40"
        x2="56"
        y2="56"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M22 28 Q28 20 34 28"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
    </svg>
  );
}

export default function EmptyState({
  title = "No temples found",
  message = "Try adjusting your search or filters.",
  icon = "lotus",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
      <div className="mb-6">
        {icon === "search" ? <SearchIcon /> : <LotusIcon />}
      </div>
      <h3 className="font-heading text-xl font-semibold text-stone-500">
        {title}
      </h3>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-stone-400">
        {message}
      </p>
    </div>
  );
}
