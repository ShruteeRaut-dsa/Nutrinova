import { useState, useRef } from 'react';
import HeroSection from '../components/HeroSection';
import ImpactCounter from '../components/ImpactCounter';
import AboutPreview from '../components/AboutPreview';
import WhatWeDo from '../components/WhatWeDo';
import OdishaMap from '../components/OdishaMap';
import OdishaMapDashboard from './OdishaMapDashboard';
import GalleryPreview from '../components/GalleryPreview';
import Testimonials from '../components/Testimonials';
import Partners from '../components/Partners';
import ContactPreview from '../components/ContactPreview';

export default function Home() {
  const [showOdisha, setShowOdisha] = useState(false);
  const [isIndiaNavigating, setIsIndiaNavigating] = useState(false);
  const [hideIndiaMap, setHideIndiaMap] = useState(false);
  const indiaRef = useRef(null);
  const odishaRef = useRef(null);

  const handleSelectOdisha = () => {
    setIsIndiaNavigating(true);
    // Smoothly scroll to Odisha map after the zoom animation (750ms)
    setTimeout(() => {
      setHideIndiaMap(true);
      setShowOdisha(true);
      setTimeout(() => {
        if (odishaRef.current) {
          odishaRef.current.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    }, 750);
  };

  const handleBackToIndia = () => {
    // Show India map immediately so we can scroll to it
    setHideIndiaMap(false);
    setIsIndiaNavigating(false);
    
    // Smoothly scroll back to India map
    setTimeout(() => {
      if (indiaRef.current) {
        indiaRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);

    // Unmount the Odisha map section after the scroll finishes
    setTimeout(() => {
      setShowOdisha(false);
    }, 1000);
  };

  return (
    <main style={{ padding: 0 }}>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Impact Counter Statistics */}
      <ImpactCounter />

      {/* 3. About Preview */}
      <AboutPreview />

      {/* 4. What We Do - Programs Section */}
      <WhatWeDo />

      {/* 4.5. Geographic Operations Map */}
      <div 
        ref={indiaRef} 
        id="india-map-section"
        style={{ display: hideIndiaMap ? 'none' : 'block' }}
      >
        <OdishaMap 
          onSelectOdisha={handleSelectOdisha}
          isNavigatingProp={isIndiaNavigating}
          setIsNavigatingProp={setIsIndiaNavigating}
        />
      </div>

      {showOdisha && (
        <div ref={odishaRef} id="odisha-map-section">
          <OdishaMapDashboard onBackToIndia={handleBackToIndia} isHomePage={true} />
        </div>
      )}

      {/* 5. Gallery Preview */}
      <GalleryPreview />

      {/* 6. Testimonials Slider */}
      <Testimonials />

      {/* 7. Infinite Logo Marquee */}
      <Partners />

      {/* 8. Pre-Footer Call to Action */}
      <ContactPreview />
    </main>
  );
}
