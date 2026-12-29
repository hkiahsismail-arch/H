import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ServiceAreaSection } from './components/ServiceAreaSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import type { ServiceId } from './data/business';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceId>('service-repair');
  const [selectedCity, setSelectedCity] = useState<string>('New Waverly');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (serviceId: ServiceId) => {
    setSelectedService(serviceId);
    scrollToContact();
  };

  const handleSelectCity = (cityName: string) => {
    setSelectedCity(cityName);
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#111C2D]">
      <Header onRequestService={scrollToContact} />
      <main className="flex-1">
        <Hero onScheduleClick={scrollToContact} />
        <ServicesSection onSelectService={handleSelectService} />
        <ServiceAreaSection onSelectCity={handleSelectCity} />
        <ProcessSection />
        <ContactSection
          preselectedService={selectedService}
          preselectedCity={selectedCity}
        />
      </main>
      <Footer />
    </div>
  );
}
