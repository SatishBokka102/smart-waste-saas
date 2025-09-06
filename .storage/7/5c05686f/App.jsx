import React, { useState } from 'react';
import Navigation from './components/Navigation';
import HomePage from './components/HomePage';
import ReportWaste from './components/ReportWaste';
import MarketplacePage from './components/MarketplacePage';
import DashboardPage from './components/DashboardPage';
import LoginPage from './components/LoginPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);

  const renderPage = () => {
    if (!user && currentPage !== 'home') {
      return <LoginPage onLogin={setUser} onNavigate={setCurrentPage} />;
    }

    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} user={user} />;
      case 'report':
        return <ReportWaste user={user} />;
      case 'marketplace':
        return <MarketplacePage user={user} />;
      case 'dashboard':
        return <DashboardPage user={user} />;
      case 'login':
        return <LoginPage onLogin={setUser} onNavigate={setCurrentPage} />;
      default:
        return <HomePage onNavigate={setCurrentPage} user={user} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Navigation 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        user={user}
        onLogout={() => setUser(null)}
      />
      <main className="container mx-auto px-4 py-8">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;