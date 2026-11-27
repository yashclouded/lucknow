import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { ActOneArrival } from './components/ActOneArrival';
import { ActTwoSoul } from './components/ActTwoSoul';
import { ActThreeArchitecture } from './components/ActThreeArchitecture';
import { ActFourTaste } from './components/ActFourTaste';
import { ActFiveLiving } from './components/ActFiveLiving';
import { ActSixAtlas } from './components/ActSixAtlas';
import { ActSevenGoodbye } from './components/ActSevenGoodbye';
import { MyWalkDrawer } from './components/MyWalkDrawer';

gsap.registerPlugin(ScrollTrigger);

const INITIAL_SAVED = ['sharma-lalbagh-map', 'rumi-bara', 'chowk-akbari', 'aminabad-map'];

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeAct, setActiveAct] = useState('act-1');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [savedStopIds, setSavedStopIds] = useState<string[]>(INITIAL_SAVED);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const onScroll = () => {
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        setScrollProgress(window.scrollY / maxScroll);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    const lenis = new Lenis({
      duration: 1.18,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e: { progress: number }) => {
      ScrollTrigger.update();
      if (typeof e?.progress === 'number' && !Number.isNaN(e.progress)) {
        setScrollProgress(e.progress);
      }
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger after images & fonts settle
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 600);

    return () => {
      window.clearTimeout(refreshId);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const actIds = ['act-1', 'act-2', 'act-3', 'act-4', 'act-5', 'act-6', 'act-7'];
    const elements = actIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveAct(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.25 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const toggleSavedStop = useCallback((id: string) => {
    setSavedStopIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const loadOneDayPreset = useCallback(() => {
    setSavedStopIds([
      'sharma-lalbagh-map',
      'chota-imambara',
      'clock-tower-map',
      'rumi-bara',
      'chowk-akbari',
      'qaiserbagh-tomb-map',
      'hazratganj-map',
      'aminabad-map',
    ]);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#11100E] text-[#F3ECE0]">
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar
        activeAct={activeAct}
        scrollProgress={scrollProgress}
        savedCount={savedStopIds.length}
        onJump={scrollToSection}
        onOpenTrailDrawer={() => setDrawerOpen(true)}
      />

      <main className="w-full overflow-x-clip">
        <ActOneArrival onEnterCity={() => scrollToSection('act-2')} />
        <ActTwoSoul />
        <ActThreeArchitecture />
        <ActFourTaste />
        <ActFiveLiving />
        <ActSixAtlas savedStopIds={savedStopIds} onToggleSaveStop={toggleSavedStop} />
        <ActSevenGoodbye
          savedCount={savedStopIds.length}
          onOpenWalk={() => setDrawerOpen(true)}
          onBackToTop={() => scrollToSection('act-1')}
        />
      </main>

      <MyWalkDrawer
        open={drawerOpen}
        savedStopIds={savedStopIds}
        onClose={() => setDrawerOpen(false)}
        onRemoveStop={toggleSavedStop}
        onLoadOneDayPreset={loadOneDayPreset}
      />
    </div>
  );
}

export default App;
