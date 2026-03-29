import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Resume from './components/Resume';
import Work from './components/Work';
import Footer from './components/Footer';

function App() {
  const [activeTab, setActiveTab] = useState('About Me');

  const renderContent = () => {
    switch (activeTab) {
      case 'About Me':
        return (
          <>
            <Hero />
            <About />
          </>
        );
      case 'Resume':
        return <Resume />;
      case 'Work':
        return <Work />;
      default:
        return (
          <>
            <Hero />
            <About />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="pb-4">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
