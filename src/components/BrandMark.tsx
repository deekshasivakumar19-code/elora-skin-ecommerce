interface BrandMarkProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandMonogram({
  variant = 'dark',
  className = 'w-8 h-8',
}: {
  variant?: 'light' | 'dark';
  className?: string;
}) {
  const strokeColor = variant === 'light' ? '#D6BC8B' : '#B6945A';
  const textColor = variant === 'light' ? '#FAF7F2' : '#221F1D';
  const fillBg = variant === 'light' ? 'rgba(250,247,242,0.06)' : 'rgba(234,225,213,0.45)';

  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        fill={fillBg}
        stroke={strokeColor}
        strokeWidth="1.1"
      />
      <rect
        x="5.5"
        y="5.5"
        width="29"
        height="29"
        stroke={strokeColor}
        strokeWidth="0.5"
        opacity="0.65"
      />
      <text
        x="20"
        y="27"
        textAnchor="middle"
        fill={textColor}
        style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '21px',
          fontWeight: 500,
        }}
      >
        É
      </text>
    </svg>
  );
}

export function BrandLogo({
  variant = 'dark',
  showTagline = false,
  size = 'md',
}: BrandMarkProps) {
  const textClass =
    variant === 'light' ? 'text-[#FAF7F2]' : 'text-[#221F1D]';
  const subClass =
    variant === 'light' ? 'text-[#D6C7B5]' : 'text-[#5C554E]';

  const wordmarkSize =
    size === 'sm'
      ? 'text-base sm:text-lg tracking-[0.15em]'
      : size === 'lg'
        ? 'text-2xl sm:text-3xl tracking-[0.18em]'
        : 'text-lg sm:text-xl tracking-[0.16em]';

  const monogramSize =
    size === 'sm'
      ? 'w-7 h-7'
      : size === 'lg'
        ? 'w-10 h-10'
        : 'w-8 h-8';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <BrandMonogram variant={variant} className={monogramSize} />
      <span className="inline-flex flex-col text-left">
        <span
          className={`font-serif font-medium leading-none whitespace-nowrap ${wordmarkSize} ${textClass}`}
        >
          ÉLORA SKIN
        </span>
        {showTagline && (
          <span
            className={`font-serif italic text-xs tracking-wide mt-1 ${subClass}`}
          >
            The Art of Beautiful Skin.
          </span>
        )}
      </span>
    </span>
  );
}
