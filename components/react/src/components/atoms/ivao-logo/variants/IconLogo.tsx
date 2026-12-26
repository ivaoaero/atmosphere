import { VariantProps } from 'class-variance-authority';

import { cn } from '@utils/styles';

import { IVAOLogoVariants } from '../IVAOlogoVariants';
import { LogoEmblem } from '../LogoEmblem';

type LogoProps = VariantProps<typeof IVAOLogoVariants>;

export const IconLogo = ({ color, size }: LogoProps) => {
  return (
    <svg
      xmlns={'http://www.w3.org/2000/svg'}
      fill={'none'}
      viewBox={'0 0 40 40'}
      className={cn(IVAOLogoVariants({ color, size }))}
    >
      <LogoEmblem />
    </svg>
  );
};
IconLogo.displayName = 'IconLogo';
