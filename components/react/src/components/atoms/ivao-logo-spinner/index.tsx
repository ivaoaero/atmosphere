import { useId } from 'react';

import { VariantProps } from 'class-variance-authority';

import { cn } from '@utils/styles';

import { LogoEmblem } from '../ivao-logo/LogoEmblem';
import { IVAOLogoSpinnerVariants } from './IVAOLogoSpinnerVariants';

type IVAOLogoSpinnerProps = VariantProps<typeof IVAOLogoSpinnerVariants> & {
  label?: string;
};

export const IVAOLogoSpinner = ({
  color,
  size,
  label = 'Loading',
}: IVAOLogoSpinnerProps) => {
  const haloMaskId = useId();

  return (
    <svg
      xmlns={'http://www.w3.org/2000/svg'}
      fill={'none'}
      viewBox={'0 0 40 40'}
      role={'status'}
      aria-label={label}
      className={cn(
        IVAOLogoSpinnerVariants({ color, size }),
        'overflow-visible',
      )}
    >
      <mask id={haloMaskId} maskUnits={'userSpaceOnUse'}>
        <rect x={'-20'} y={'-20'} width={'80'} height={'80'} fill={'white'} />
        <circle cx={'20'} cy={'20'} r={'19.55'} fill={'black'} />
      </mask>
      <g mask={`url(#${haloMaskId})`} className={'motion-reduce:hidden'}>
        <circle
          cx={'20'}
          cy={'20'}
          r={'19.55'}
          fill={'currentColor'}
          className={'animate-logo-halo origin-center opacity-0 transform-fill'}
        ></circle>
      </g>
      <LogoEmblem />
    </svg>
  );
};
IVAOLogoSpinner.displayName = 'IVAOLogoSpinner';
