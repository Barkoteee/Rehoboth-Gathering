interface BrandLogoProps {
  size?: 'xs' | 'sm' | 'lg';
  surface?: 'auto' | 'dark' | 'light';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  xs: 'w-7 h-7',
  sm: 'w-8 h-8',
  lg: 'w-14 h-14 sm:w-16 sm:h-16',
};

const LIGHT_LOGO = '/assets/aistudio/LOGO_for_light_mode_db9f66ca.png';
const DARK_LOGO = '/assets/aistudio/LOGO_for_dark_mode_606eff5b.png';

export function BrandLogo({ size = 'sm', surface = 'auto', className = '' }: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden bg-transparent shrink-0 ${SIZE_CLASSES[size]} ${className}`}
    >
      {surface === 'dark' && (
        <img
          src={DARK_LOGO}
          alt="Rehoboth Gathering Place logo"
          className="w-full h-full object-contain scale-[1.85] select-none pointer-events-none"
        />
      )}

      {surface === 'light' && (
        <img
          src={LIGHT_LOGO}
          alt="Rehoboth Gathering Place logo"
          className="w-full h-full object-contain scale-[1.85] select-none pointer-events-none"
        />
      )}

      {surface === 'auto' && (
        <>
          <img
            src={LIGHT_LOGO}
            alt="Rehoboth Gathering Place logo"
            className="w-full h-full object-contain scale-[1.85] select-none pointer-events-none block dark:hidden"
          />
          <img
            src={DARK_LOGO}
            alt="Rehoboth Gathering Place logo"
            className="w-full h-full object-contain scale-[1.85] select-none pointer-events-none hidden dark:block"
          />
        </>
      )}
    </span>
  );
}
