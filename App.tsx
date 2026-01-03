
import React, { useState } from 'react';
import { AppProvider, useApp } from './store/AppContext';
import { Layout } from './components/Layout';
import { Auth } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { Profile } from './pages/Profile';
import { Attendance } from './pages/Attendance';
import { Leaves } from './pages/Leaves';
import { Employees } from './pages/Employees';
import { Payroll } from './pages/Payroll';

const AppContent: React.FC = () => {
  const { currentUser } = useApp();
  const [activePage, setActivePage] = useState('dashboard');

  if (!currentUser) {
    return <Auth />;
  }

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <Dashboard />;
      case 'profile': return <Profile />;
      case 'attendance': return <Attendance />;
      case 'leaves': return <Leaves />;
      case 'employees': return <Employees />;
      case 'payroll': return <Payroll />;
      default: return <Dashboard />;
    }
  };

  return (
    <Layout activePage={activePage} onPageChange={setActivePage}>
      {renderPage()}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
