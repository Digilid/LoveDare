import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MakeYourBoxBuilder, {
  MIN_BOX_ITEMS,
  BOX_CATEGORIES,
  CUSTOM_BOX_PRODUCTS
} from '../components/MakeYourBoxBuilder';

export { MIN_BOX_ITEMS, BOX_CATEGORIES, CUSTOM_BOX_PRODUCTS };

export default function MakeYourBoxPage() {
  useEffect(() => {
    document.title = 'Make Your Own Box | Custom Happy Period Box — Lovdare';
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F4EF] text-[#2B2B2B] font-sans pb-24 lg:pb-0">
      <Navbar isDetailPage={true} />

      {/* =====================================================================
          TOP COMPACT STUDIO HERO BANNER
         ===================================================================== */}
      <section className="relative pt-24 pb-8 sm:pt-28 sm:pb-10 px-4 sm:px-6 overflow-hidden bg-[#2B211B] border-b border-[#B89F8A]/35">
        <div className="absolute inset-0 z-0">
          <img
            src="assets/images/hero-open-box.jpg"
            alt="Make Your Own Happy Period Box Studio Background"
            className="w-full h-full object-cover object-[50%_42%] scale-105"
            style={{ filter: 'blur(3px) brightness(0.85)' }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(43, 33, 27, 0.72) 0%, rgba(75, 54, 42, 0.54) 50%, rgba(43, 33, 27, 0.84) 100%)'
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <h1
              className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight mb-2"
              style={{
                color: '#F7F4EF',
                textShadow: '0 3px 18px rgba(20, 14, 10, 0.7)'
              }}
            >
              Make Your Own Box
            </h1>
            <p
              className="text-xs sm:text-base mb-0 font-medium"
              style={{
                color: '#E6DCC6',
                textShadow: '0 2px 10px rgba(20, 14, 10, 0.65)'
              }}
            >
              Handpick her favorite comfort essentials, treats, and pain-relief rituals into one personalized Lovdare keepsake gift box.
            </p>
          </div>
        </div>
      </section>

      <MakeYourBoxBuilder isStandalone={true} />

      <Footer />
    </div>
  );
}
