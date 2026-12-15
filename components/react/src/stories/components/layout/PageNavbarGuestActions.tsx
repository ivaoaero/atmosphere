import { Button } from '@components/atoms/button';
import { TooltipProvider } from '@components/atoms/tooltip';
import { DarkModeToggle } from '@components/molecules/dark-mode-toggle';

import { ThemeProvider } from 'src/lib/contexts/ThemeProvider';

export const PageNavbarGuestActions = () => (
  <ThemeProvider>
    <TooltipProvider>
      <DarkModeToggle buttonVariant="ghost" side="bottom" />
      <Button variant="primary">Log in</Button>
    </TooltipProvider>
  </ThemeProvider>
);
