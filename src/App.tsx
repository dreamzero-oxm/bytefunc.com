import HeroSection from './sections/HeroSection';
import WorksSection from './sections/WorksSection';
import AboutSection from './sections/AboutSection';
import FooterSection from './sections/FooterSection';
import DarkModeToggle from './components/DarkModeToggle';

function App() {
  return (
    <div className="min-h-screen">
      <DarkModeToggle />
      <HeroSection />
      <WorksSection />
      <AboutSection />
      <FooterSection />
    </div>
  );
}

export default App;
