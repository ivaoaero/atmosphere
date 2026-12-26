import { ComponentType, ReactNode } from 'react';

import { ExternalLink } from '@components/atoms/external-link';

export interface FooterSocialLinkProps {
  href: string;
  title: string;
  icon: ReactNode;
}

export interface FooterSocialLinksProps {
  links: FooterSocialLinkProps[];
}

export const FooterSocialLinks: ComponentType<FooterSocialLinksProps> = ({
  links,
}) => (
  <ul className="flex items-center gap-4 py-2">
    {links.map(({ href, title, icon }) => (
      <li key={href} className="flex">
        <ExternalLink
          href={href}
          title={title}
          aria-label={title}
          className="text-fuselage-500 hover:text-fuselage-800 dark:text-fuselage-250 flex size-4 items-center justify-center transition-colors dark:hover:text-white"
        >
          {icon}
        </ExternalLink>
      </li>
    ))}
  </ul>
);
FooterSocialLinks.displayName = 'FooterSocialLinks';
