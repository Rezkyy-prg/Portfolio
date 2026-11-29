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
