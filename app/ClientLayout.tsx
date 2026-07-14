'use client';

import { LanguageProvider } from '@/lib/context/LanguageContext';
import { EcoGuideNavbar } from '@/components/layout/Ecoguidenavbar';
import { ReactNode } from 'react';

export function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <EcoGuideNavbar />
      {children}
    </LanguageProvider>
  );
}