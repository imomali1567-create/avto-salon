import React from 'react';
import { AppProvider } from '../context/AppContext';
import Header from './Header';
import Footer from './Footer';
import SnowCanvas from './SnowCanvas';
import CarModal from './CarModal';
import {
  FavoritesDrawer,
  CompareModal,
  CommandPalette,
  ToastStack,
} from './DrawersAndModals';

export default function AppShell({ activePage, children }) {
  return (
    <AppProvider>
      <div className="site-shell">
        <SnowCanvas />
        <Header activePage={activePage} />
        <main className="page-main">{children}</main>
        <Footer />
        <CarModal />
        <FavoritesDrawer />
        <CompareModal />
        <CommandPalette />
        <ToastStack />
      </div>
    </AppProvider>
  );
}
