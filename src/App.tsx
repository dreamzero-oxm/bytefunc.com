import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import BlogSection from './sections/BlogSection';
import FooterSection from './sections/FooterSection';
import DarkModeToggle from './components/DarkModeToggle';

function App() {
  return (
    <div className="min-h-screen">
      <DarkModeToggle />
      <HeroSection />
      <AboutSection />
      <BlogSection />
      <FooterSection />
    </div>
  );
}

export default App;
