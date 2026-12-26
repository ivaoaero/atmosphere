import { VariantProps } from 'class-variance-authority';

import { cn } from '@utils/styles';

import { IVAOLogoVariants } from '../IVAOlogoVariants';
import { LogoEmblem } from '../LogoEmblem';

type LogoProps = VariantProps<typeof IVAOLogoVariants>;

export const HorizontalLogo = ({ color, size }: LogoProps) => {
  return (
    <svg
      xmlns={'http://www.w3.org/2000/svg'}
      fill={'none'}
      viewBox={'0 0 123 40'}
      className={cn(IVAOLogoVariants({ color, size }))}
    >
      <LogoEmblem />
      <path
        fill={'currentColor'}
        d={
          'M52.055 29.852V10.148h5.308v19.704h-5.308zM75.898 10.148h5.365l-9.26 19.704h-4.212l-9.26-19.704h5.51l5.914 13.304 5.943-13.305zM95.885 29.852l-1.817-4.08h-9l-1.818 4.08h-5.337l9.491-19.704h4.212l9.519 19.704h-5.25zm-9.115-7.938h5.596l-2.798-6.316-2.798 6.316zM111.468 30.104c-2.077 0-3.885-.41-5.424-1.23a8.754 8.754 0 01-3.519-3.522c-.826-1.528-1.24-3.316-1.24-5.366s.414-3.83 1.24-5.338a8.53 8.53 0 013.519-3.522c1.539-.82 3.347-1.23 5.424-1.23 2.077 0 3.875.41 5.394 1.23a8.304 8.304 0 013.519 3.522c.827 1.509 1.241 3.288 1.241 5.338 0 2.05-.414 3.838-1.241 5.366-.826 1.51-2.009 2.684-3.548 3.522-1.519.82-3.308 1.23-5.365 1.23zm0-3.941c1.539 0 2.74-.522 3.605-1.565.866-1.062 1.299-2.6 1.299-4.612s-.443-3.54-1.327-4.584c-.866-1.043-2.058-1.565-3.577-1.565-1.539 0-2.741.522-3.606 1.565-.865 1.025-1.298 2.553-1.298 4.584 0 2.031.433 3.568 1.298 4.612.865 1.043 2.067 1.565 3.606 1.565z'
        }
      ></path>
    </svg>
  );
};
HorizontalLogo.displayName = 'HorizontalLogo';
