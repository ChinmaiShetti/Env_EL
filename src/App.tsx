import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { CarbonFootprintPage } from './components/CarbonFootprintPage';

type PageType = 'landing' | 'dashboard' | 'carbon';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('landing');

  if (currentPage === 'carbon') {
    return <CarbonFootprintPage onBack={() => setCurrentPage('dashboard')} />;
  }

  if (currentPage === 'dashboard') {
    return (
      <Dashboard
        onBack={() => setCurrentPage('landing')}
        onViewCarbon={() => setCurrentPage('carbon')}
      />
    );
  }

  return <LandingPage onEnter={() => setCurrentPage('dashboard')} />;
}
