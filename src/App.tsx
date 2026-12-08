import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ShowcaseSection } from './components/ShowcaseSection';
import { ServicesSection } from './components/ServicesSection';
import { BioDataSection } from './components/BioDataSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MediaModal } from './components/MediaModal';
import { AdminModal } from './components/AdminModal';
import { GigEditorModal } from './components/GigEditorModal';
import { AmbientNeonBackground } from './components/AmbientNeonBackground';
import { DaySkyBackground } from './components/DaySkyBackground';
import { GigItem, BioData } from './types';
import { INITIAL_BIO_DATA, INITIAL_GIGS } from './data/initialData';
import { fetchBioData, fetchGigs, saveGig, deleteGig, subscribeToAuth, subscribeToGigs, subscribeToBioData, AuthStateUser } from './lib/firebase';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = localStorage.getItem('towfik_theme');
    if (saved === 'light') return false;
    if (saved === 'dark') return true;
    return true;
  });
  const [gigs, setGigs] = useState<GigItem[]>(INITIAL_GIGS);
  const [bioData, setBioData] = useState<BioData>(INITIAL_BIO_DATA);
  const [selectedGig, setSelectedGig] = useState<GigItem | null>(null);
  const [editingGig, setEditingGig] = useState<GigItem | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<AuthStateUser | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll on desktop/fine-pointer devices only;
  // mobile/touch devices use native hardware-accelerated touch scrolling for zero lag.
  useEffect(() => {
    const isTouchOrSmallScreen =
      window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
    if (isTouchOrSmallScreen) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const reqId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(reqId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis background scroll whenever a modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedGig || adminOpen || editingGig) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedGig, adminOpen, editingGig]);

  // Theme synchronization with document (class + data-theme + localStorage)
  useEffect(() => {
    const root = document.documentElement;
    const theme = darkMode ? 'dark' : 'light';
    if (darkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    root.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('towfik_theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  // Real-time subscriptions for Gigs, Bio-Data and Firebase Auth
  useEffect(() => {
    // Initial fetch
    fetchGigs().then(data => { if (data?.length) setGigs(data); });
    fetchBioData().then(bio => { if (bio) setBioData(bio); });

    // Live real-time Firestore listeners
    const unsubscribeGigs = subscribeToGigs((liveGigs) => {
      if (liveGigs && liveGigs.length > 0) {
        setGigs(liveGigs);
      }
    });

    const unsubscribeBio = subscribeToBioData((liveBio) => {
      if (liveBio) {
        setBioData(liveBio);
      }
    });

    const unsubscribeAuth = subscribeToAuth((user) => {
      setCurrentUser(user);
    });

    return () => {
      if (unsubscribeGigs) unsubscribeGigs();
      if (unsubscribeBio) unsubscribeBio();
      if (unsubscribeAuth) unsubscribeAuth();
    };
  }, []);

  // Keyboard shortcut for secret admin access (Ctrl + Shift + A or Cmd + Shift + A)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setAdminOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleExploreWork = () => {
    const el = document.getElementById('showcase');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleUpdateGig = async (updatedGig: GigItem) => {
    const res = await saveGig(updatedGig);
    setGigs((prev) =>
      prev.map((item) => (item.id === updatedGig.id ? updatedGig : item))
    );
    setSelectedGig((prev) => (prev?.id === updatedGig.id ? updatedGig : prev));
    return res;
  };

  const handleDeleteGigById = async (gigId: string) => {
    const res = await deleteGig(gigId);
    setGigs((prev) => prev.filter((item) => item.id !== gigId));
    setSelectedGig((prev) => (prev?.id === gigId ? null : prev));
    return res;
  };

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden bg-[#f8fafc] text-slate-900 dark:bg-[#0a0e17] dark:text-white transition-colors duration-300">
      
      {/* Soft Daylight Sky & Airplanes Layer (visible only in Day/Light Mode) */}
      <DaySkyBackground />

      {/* Real Milky Way Photo & Dark Scrim Layer (visible only in Dark Mode) */}
      <AmbientNeonBackground />

      {/* Navigation */}
      <Navbar
        bioData={bioData}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenAdmin={() => setAdminOpen(true)}
        isAdminLoggedIn={Boolean(currentUser)}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero 
          bioData={bioData} 
          onExploreWork={handleExploreWork} 
        />
        
        <ShowcaseSection 
          gigs={gigs} 
          onSelectGig={(gig) => setSelectedGig(gig)} 
          isAdminLoggedIn={Boolean(currentUser)}
          onEditGig={(gig) => setEditingGig(gig)}
        />
        
        <ServicesSection 
          bioData={bioData} 
        />
        
        <BioDataSection 
          bioData={bioData} 
        />
        
        <ContactSection 
          bioData={bioData} 
        />
      </main>

      {/* Footer */}
      <div className="relative z-10">
        <Footer
          bioData={bioData}
          onOpenAdmin={() => setAdminOpen(true)}
          isAdminLoggedIn={Boolean(currentUser)}
        />
      </div>

      {/* Detail / Playback Modal for Gigs */}
      <MediaModal
        gig={selectedGig}
        onClose={() => setSelectedGig(null)}
      />

      {/* Secret Admin Panel (Firebase Auth + Firestore) */}
      <AdminModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
        gigs={gigs}
        setGigs={setGigs}
        bioData={bioData}
        setBioData={setBioData}
        onEditGig={(gig) => setEditingGig(gig)}
      />

      {/* Edit Published Gig Modal */}
      <GigEditorModal
        gig={editingGig}
        isDemoAdmin={Boolean(currentUser?.isDemo)}
        onClose={() => setEditingGig(null)}
        onSave={handleUpdateGig}
        onDelete={handleDeleteGigById}
      />

    </div>
  );
}
