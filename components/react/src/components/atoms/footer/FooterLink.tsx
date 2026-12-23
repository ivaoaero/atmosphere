import { AnchorHTMLAttributes, ComponentType } from 'react';

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement>;

export type FooterAsLinkProps = AnchorProps &
  Required<Pick<AnchorProps, 'href'>>;

export interface FooterLinkProps {
  title: string;
  href: string;
  label?: string;
  asLink?: ComponentType<FooterAsLinkProps>;
}

export const FooterLink: ComponentType<FooterLinkProps> = ({
  title,
  href,
  label,
  asLink,
}) => {
  const LinkComponent =
    asLink ?? ('a' as unknown as ComponentType<FooterAsLinkProps>);

  return (
    <LinkComponent
      href={href}
      aria-label={label}
      title={label}
      className="text-fuselage-600 hover:text-fuselage-800 dark:text-fuselage-400 dark:hover:text-fuselage-200 text-xs transition-colors"
    >
      {title}
    </LinkComponent>
  );
};
FooterLink.displayName = 'FooterLink';
