# @ivao/atmosphere-react

## 3.0.0-next.7
### Minor Changes

- 8822658: ivao-logo-spinner: add `IVAOLogoSpinner`, an IVAO logo with a pulsing halo to use as a loading spinner

### Patch Changes

- 4423679: toast: make the close button inherit the variant's text colour so it stays visible on every variant
- 0e6b5f9: logo: move the shared emblem paths into a single internal component

## 3.0.0-next.6
### Minor Changes

- b5eea20: Add `ExternalLink`, an anchor that opens in a new tab with safe `rel` defaults. Pass it as `asLink` to open a link externally.
- b5eea20: Add `Footer`, with `FooterSection`, `FooterLink` and `FooterSocialLinks`. Social links default to the IVAO networks using Simple Icons.
- b5eea20: Add `Page`, the main content wrapper with the common page spacing, and `PageContainer` for full-bleed sections that must align with it. `PageContainer` supports `asChild`, and `Page` accepts `navbarOffset` to leave room for a fixed `PageNavbar`.
- b5eea20: Add `PageNavbar`, a floating, responsive navbar for public and marketing pages with an optional `appName`. Below the `collapseBelow` breakpoint its sections move into a side menu. The existing `Navbar` remains the application header.
- b5eea20: Add `UserMenu`, an account trigger showing the avatar, name and VID, with a dropdown for account actions.

### Patch Changes

- b5eea20: `DarkModeToggle` no longer requires `children` in its props type.

## 3.0.0-next.5
### Minor Changes

- 77f333a: Sidebar groups can now be expanded whilst the sidebar is collapsed, showing their child items as icons beneath the group without opening the sidebar.

## 3.0.0-next.4
### Patch Changes

- 52575c1: Fix dark mode's `--input` colour, which matched the background: inputs, textareas and selects had no visible border, and an unchecked switch had no visible track. It now matches `--border`, as in light mode.

## 3.0.0-next.3
### Minor Changes

- 8433665: toast: add 3 new color variants

## 3.0.0-next.2
### Minor Changes

- ed80851: navigation-menu: add option to force dark mode

### Patch Changes

- fa2e0eb: navigation-menu: font and background colors, and active state
- 9b801c0: sidebar: fix overflow and adjust colors
- Updated dependencies [b475ee6]
  - @ivao/atmosphere-brand@2.0.0-next.1

## 3.0.0-next.1
### Major Changes

- 7596195: TailwindCSS v4 bump

### Minor Changes

- 0f64e8e: data-table: unrestrict view options dropdown width
- 0f64e8e: data-table: add option to hide selected row count

### Patch Changes

- c1c59d0: data-table: display meta.name in view options
- 6d56c68: alert: no background for non-default variants
- 3ec9c6e: sidebar: make overflowing content accesible
- 2d1ac20: data-table: apply meta-className to table cells
- Updated dependencies [7596195]
  - @ivao/atmosphere-brand@2.0.0-next.0

## 2.1.0-next.0
### Minor Changes

- 167c383: add React 19 support

### Patch Changes

- 0c446e8: select: forward id to SelectTrigger instead of leaking to SelectRoot

## 2.0.0

### Major Changes

- d9b81fa: colors: add seperate body background color and variable
- 0dc1b30: upgrade Calendar to react-day-picker to v9

### Minor Changes

- 95c54af: Added dark mode support for ErrorBoundary
- 0260a7d: data table: add no results text option
- 2ff2247: Fixed navigation menu colors
- 48a5060: Enhanced Navbar component with new customization options:

  - Added `logoVariant` prop: set to 'icon-only' to always show only the icon, or leave undefined for responsive behavior (icon on mobile, full logo on desktop)
  - Added `diagonalDivider` prop: boolean to toggle between straight (default) and diagonal divider
  - Changed `title` prop type from `string` to `ReactNode` to allow custom styling and formatting of the title
- 9505b47: add tailwind preset
- 0260a7d: data table: add loading row
- 9b98964: Add error boundary component
- d50f21a: alert: allow ReactNode description

### Patch Changes

- 4b95a34: use default path exports
- 3bea7a7: toast: fix toastProps type
- f460ed6: navbar: remove default class `dark`
- c4acf70: prepare for OIDC release
- a967a6f: card: add background contrast to default background
- 7f25f9c: toast: make action alt text only required with action
- b0aa84d: make `getCoreRowModel` optional

## 1.0.0

### Major Changes

- 2f6bb17: 🎉 Initial Release - v1.0.0

  First stable release of Atmosphere Design System for React.

### Minor Changes

- 59990dc: move and unify stories + improve component docs
- 4265826: Update Navbar design & IVAOLogo usage and rendering logic
- 731b64d: Updated sidebar design on light and dark mode.
- f35fd7b: Fix build process to include the Tailwind CSS file.
- a2d7537: Update DarkModeToggle design
- 11d6f96: Fix primary button border color
- eb0f41c: Updated fuselage 50 and 100 colors. Added new ListItem component.
- c270c9d: fix pagination component showing non-existent pages
- 0ebdadb: Fix error on `Button` when using `asChild` prop or multiple children.
- e3b670f: feat(sidebar): add groups
- 85526f0: Fix sidebar item not having a defined size
- f47be02: Updated the design of the button. Removed green on dark mode. Fixed font on the @ivao/atmosphere-brand package
- 1b71f45: Added default style & fix contrast on some components

### Patch Changes

- 096e0f1: Export `ListItem` atoms & molecule
- b9f4b19: initial changeset release
