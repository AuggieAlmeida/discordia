import Script from 'next/script';
import './styles/base.css';
import './styles/navbar.css';
import './styles/hero.css';
import './styles/features.css';
import './styles/about.css';
import './styles/servers.css';
import './styles/team.css';
import './styles/cta.css';
import './styles/footer.css';
import './styles/responsive.css';
import { Navbar } from '../components/layout/Navbar';
import { Hero } from '../components/layout/Hero';
import { Features } from '../components/sections/Features';
import { About } from '../components/sections/About';
import { Servers } from '../components/sections/Servers';
import { Team } from '../components/sections/Team';
import { CTASection } from '../components/sections/CTA';
import { Footer } from '../components/layout/Footer';

export default function HomePage() {
  return (
    <>
      <Script
        src="https://kit.fontawesome.com/19c29ff20d.js"
        crossOrigin="anonymous"
        strategy="beforeInteractive"
      />

      <Navbar />

      <Hero />
      <Features />
      <About />
      <Servers />
      <Team />
      <CTASection />
      <Footer />
    </>
  );
}


