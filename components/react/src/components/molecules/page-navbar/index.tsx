import { ComponentPropsWithoutRef, ComponentType, ReactNode } from 'react';

import { IVAOLogo } from '@components/atoms/ivao-logo';
import { NavigationMenuAsLinkProps } from '@components/atoms/navigation-menu/NavigationMenuLink';
import {
  NavigationMenu,
  NavigationMenuSectionProps,
} from '@components/molecules/navigation-menu';

import { cn } from '@utils/styles';

import { PageNavbarMobileMenu } from './PageNavbarMobileMenu';

type PageNavbarBreakpoint = 'md' | 'lg' | 'xl';

const inlineNavClassName: Record<PageNavbarBreakpoint, string> = {
  md: 'hidden md:flex',
  lg: 'hidden lg:flex',
  xl: 'hidden xl:flex',
};
const minWidthQuery: Record<PageNavbarBreakpoint, string> = {
  md: '(min-width: 48rem)',
  lg: '(min-width: 64rem)',
  xl: '(min-width: 80rem)',
};
const mobileMenuClassName: Record<PageNavbarBreakpoint, string> = {
  md: 'md:hidden',
  lg: 'lg:hidden',
  xl: 'xl:hidden',
};

export interface PageNavbarProps extends ComponentPropsWithoutRef<'header'> {
  appName?: ReactNode;
  sections?: NavigationMenuSectionProps[];
  actions?: ReactNode;
  logoHref?: string;
  asLink?: ComponentType<NavigationMenuAsLinkProps>;
  darkMode?: boolean;
  collapseBelow?: PageNavbarBreakpoint;
}

export const PageNavbar: ComponentType<PageNavbarProps> = ({
  appName,
  sections = [],
  actions,
  logoHref = '/',
  asLink,
  darkMode,
  collapseBelow = 'xl',
  className,
  ...props
}) => {
  const LinkComponent =
    asLink ?? ('a' as unknown as ComponentType<NavigationMenuAsLinkProps>);
  const appNameText = typeof appName === 'string' ? appName : undefined;
  const hasSections = sections.length > 0;

  return (
    <header
      className={cn(
        'right-scroll-bar-position sticky top-0 right-0 left-0 z-50 px-4 py-4 sm:px-10 sm:py-6',
        darkMode && 'dark',
        className,
      )}
      {...props}
    >
      <div className="dark:bg-fuselage-900/40 flex items-center gap-4 rounded-md bg-white/80 p-3 backdrop-blur sm:p-4 lg:gap-10 lg:px-10">
        <LinkComponent
          href={logoHref}
          className="flex min-w-0 items-center gap-3"
        >
          <span className="sr-only">IVAO</span>
          <span className="block shrink-0 sm:hidden">
            <IVAOLogo onlyIcon />
          </span>
          <span className="hidden shrink-0 sm:block">
            <IVAOLogo />
          </span>
          {appName && (
            <>
              <span
                aria-hidden="true"
                className="bg-fuselage-300 dark:bg-fuselage-500 h-6 w-px shrink-0"
              />
              <span className="text-atmos-700 min-w-16 truncate text-xl font-bold dark:text-white">
                {appName}
              </span>
            </>
          )}
        </LinkComponent>

        {hasSections && (
          <NavigationMenu
            className={cn('bg-transparent', inlineNavClassName[collapseBelow])}
            sections={sections}
            asLink={asLink}
            darkMode={darkMode ? true : undefined}
          />
        )}

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-4">
          {actions}
          {hasSections && (
            <PageNavbarMobileMenu
              title={appNameText ?? 'Menu'}
              sections={sections}
              linkComponent={LinkComponent}
              closeAt={minWidthQuery[collapseBelow]}
              darkMode={darkMode}
              className={mobileMenuClassName[collapseBelow]}
            />
          )}
        </div>
      </div>
    </header>
  );
};
PageNavbar.displayName = 'PageNavbar';
