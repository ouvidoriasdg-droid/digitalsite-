import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import PurchaseNotification from '../../components/feature/PurchaseNotification';
import ChatWidget from '../../components/feature/ChatWidget';
import SEOHead from '../../components/feature/SEOHead';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import DifferentialsSection from './components/DifferentialsSection';
import SecuritySection from './components/SecuritySection';
import TestimonialsSection from './components/TestimonialsSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import PackagesSection from './components/PackagesSection';
import CTASection from './components/CTASection';
import AboutSection from './components/AboutSection';
import FinalSecuritySection from './components/FinalSecuritySection';
import Treinamento10KSection from './components/Treinamento10KSection';
import VantagesSection from './components/VantagesSection';
import HowToBuySection from './components/HowToBuySection';
import SupportSection from './components/SupportSection';

const Home = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "SuperDigitalGram",
    "url": `${import.meta.env.VITE_SITE_URL || 'https://superdigitalgram.com.br'}`,
    "logo": "https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e7514fcc0e34b95277a86ad91fe3f715.png",
    "description": "SuperDigitalGram: 8 anos especializados em crescimento de redes sociais. +50k projetos, +10M seguidores entregues, 98% satisfação. Instagram, TikTok, YouTube. Reputação ÓTIMA Reclame Aqui. Suporte 24/7, métodos seguros, resultados garantidos.",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "BR"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+55-75-9141-3321",
      "contactType": "customer service",
      "availableLanguage": "Portuguese"
    },
    "sameAs": [
      "https://instagram.com/superdigitalgram",
      "https://whatsapp.com/channel/0029VaAqYKiAInPZOzAqCH2w"
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "50000",
      "bestRating": "5"
    },
    "offers": {
      "@type": "Offer",
      "description": "Pacotes de crescimento para redes sociais",
      "availability": "https://schema.org/InStock"
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOHead
        title="SuperDigitalGram - Crescimento de Redes Sociais"
        description="SuperDigitalGram: 8 anos especializados em crescimento de redes sociais. +50k projetos, +10M seguidores entregues, 98% satisfação. Instagram, TikTok, YouTube. Reputação ÓTIMA Reclame Aqui. Suporte 24/7, métodos seguros, resultados garantidos."
        keywords="crescimento redes sociais, seguidores instagram, seguidores tiktok, marketing digital, SuperDigitalGram"
        canonical="/"
        ogImage="https://static.readdy.ai/image/12a44ff2710182355bdc535a4ba11bd0/e7514fcc0e34b95277a86ad91fe3f715.png"
        structuredData={structuredData}
      />
      
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <HowToBuySection />
        <SupportSection />
        <AboutSection />
        <PackagesSection />
        <DifferentialsSection />
        <SecuritySection />
        <TestimonialsSection />
        <FAQSection />
        <FinalSecuritySection />
        <CTASection />
        <Treinamento10KSection />
        <ContactSection />
        <VantagesSection />
      </main>
      <Footer />
      <ChatWidget />
      <PurchaseNotification />
    </div>
  );
};

export default Home;
