import { nerdIcons, type NerdIconName } from '@/lib/nerd-icons';

export function Icon({
  name,
  className = '',
  label,
}: {
  name: NerdIconName;
  className?: string;
  label?: string;
}) {
  return (
    <span
      className={`nf ${className}`}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
    >
      {nerdIcons[name]}
    </span>
  );
}

/**
 * The Scratch cat, drawn inline: the nerd font has no glyph for it, and the
 * "source" button on a Scratch project should not wear a GitHub mark.
 */
export function ScratchMark({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`scratch-mark ${className}`}
      viewBox="0 0 24 24"
      role="img"
      aria-label="scratch"
      focusable="false"
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3.3 3.1a.65.65 0 0 1 .98-.62l3.35 2.02A9.9 9.9 0 0 1 12 3.6c1.55 0 3.02.36 4.37.9l3.35-2.02a.65.65 0 0 1 .98.62l-.72 3.79A8.6 8.6 0 0 1 21.4 12c0 4.42-4.2 7.6-9.4 7.6S2.6 16.42 2.6 12c0-1.83.6-3.5 1.6-4.83L3.3 3.1Zm5.8 6.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm5.8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm-4.8 4.3c.55.62 1.2.95 1.9.95s1.35-.33 1.9-.95a.47.47 0 0 1 .65.7c-.72.8-1.58 1.25-2.55 1.25s-1.83-.45-2.55-1.25a.47.47 0 0 1 .65-.7Z"
      />
    </svg>
  );
}
