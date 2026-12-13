import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useCallback, useState } from 'react';

// Row 1 projects (original 3 + 2 new = 5 cards) — scrolls LEFT to RIGHT
const row1Projects = [
  {
    title: "E-COMMERCE EVOLUTION",
    category: "Demo",
    year: "2026",
    image: "/images/portfolio/gg.webp",
    href: "https://aoakh.pages.dev",
  },
  {
    title: "FINTECH DASHBOARD",
    category: "UI/UX Design",
    year: "2023",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop",
  },
  {
    title: "AI CHAT INTERFACE",
    category: "Product",
    year: "2023",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2000&auto=format&fit=crop",
  },
  {
    title: "SAAS ANALYTICS",
    category: "Web App",
    year: "2025",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000&auto=format&fit=crop",
  },
  {
    title: "PORTFOLIO STUDIO",
    category: "Branding",
    year: "2024",
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=2000&auto=format&fit=crop",
  },
];

// Row 2 projects (original 3 + 2 new = 5 cards) — scrolls RIGHT to LEFT
const row2Projects = [
  {
    title: "LUXURY REAL ESTATE",
    category: "Web Design",
    year: "2024",
    image: "/images/portfolio/LuxuryRealEstate.webp",
  },
  {
    title: "BUSINESS WEBSITE",
    category: "Web Design",
    year: "2025",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
  },
  {
    title: "LANDING PAGE WEBSITE",
    category: "Web Design",
    year: "2025",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=2000&auto=format&fit=crop",
  },
  {
    title: "STARTUP LAUNCHPAD",
    category: "Product Design",
    year: "2026",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2000&auto=format&fit=crop",
  },
  {
    title: "CREATIVE AGENCY",
    category: "Branding",
    year: "2025",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=2000&auto=format&fit=crop",
  },
];

interface Project {
  title: string;
  category: string;
  year: string;
  image: string;
  href?: string;
}

// ── Single Card ──────────────────────────────────────────────
const ProjectCard = ({ project, width }: { project: Project; width: number }) => {
  const height = Math.round(width * (width < 420 ? 0.63 : 320 / 420));

  return (
    <div
      className="group relative rounded-[24px] overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-500 ease-out flex-shrink-0"
      style={{
        width,
        height,
      }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          width={width}
          height={height}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          draggable={false}
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
      </div>

      <div className="absolute inset-0 p-5 sm:p-8 flex flex-col justify-between text-white">
        <div className="flex justify-between items-start">
          <div className="bg-black/30 backdrop-blur-md px-4 py-2 rounded-full font-mono text-xs border border-white/20">
            {project.category}
          </div>
          {project.href ? (
            <a
              href={project.href}
              aria-label={`Open project: ${project.title}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="w-12 h-12 bg-[#ccff00] rounded-full flex items-center justify-center text-black transform translate-x-20 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 hover:scale-110 z-20"
            >
              <ArrowUpRight size={24} />
            </a>
          ) : (
            <div className="w-12 h-12 bg-[#ccff00]/40 rounded-full flex items-center justify-center text-black/40 transform translate-x-20 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 cursor-default">
              <ArrowUpRight size={24} />
            </div>
          )}
        </div>

        <div>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            {project.title}
          </h3>
          <p className="font-mono text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
            {project.year}
          </p>
        </div>
      </div>
    </div>
  );
};

// ── Scrolling Row — continuous auto-scroll + manual drag ─────
const ScrollingRow = ({
  projects,
  direction,
}: {
  projects: Project[];
  direction: 'left' | 'right';
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const getCardWidth = () => Math.min(420, Math.max(280, window.innerWidth - 40));
  const [cardWidth, setCardWidth] = useState(420);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const GAP = cardWidth < 420 ? 16 : 32;
  const CARD_STEP = cardWidth + GAP;
  const SET_WIDTH = projects.length * CARD_STEP;

  // Triplicate for seamless looping
  const tripled = [...projects, ...projects, ...projects];

  const animState = useRef({
    pos: direction === 'left' ? 0 : SET_WIDTH,
    speed: 0.8,
    rafId: 0,
    // Drag state
    isDragging: false,
    dragStartX: 0,
    dragStartPos: 0,
    lastDragX: 0,
    dragVelocity: 0,
    // Resume timer after drag
    resumeTimer: null as ReturnType<typeof setTimeout> | null,
    autoScrollPaused: false,
    mobileStepStart: 0,
    mobileStepTarget: 0,
    mobileMoveStarted: 0,
    mobilePauseUntil: performance.now() + 1000,
    mobileInitialized: false,
  });

  useEffect(() => {
    const updateCardWidth = () => {
      setCardWidth(getCardWidth());
      setIsMobile(window.innerWidth < 640);
    };
    updateCardWidth();
    window.addEventListener('resize', updateCardWidth);
    return () => window.removeEventListener('resize', updateCardWidth);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  // Wrap position to keep it within [0, SET_WIDTH) for seamless looping
  const wrapPos = useCallback(
    (p: number) => ((p % SET_WIDTH) + SET_WIDTH) % SET_WIDTH,
    [SET_WIDTH]
  );

  // ── Animation loop ──────────────────────────────────────────
  const animate = useCallback(() => {
    const st = animState.current;
    const track = trackRef.current;
    if (prefersReducedMotion) return;
    if (!track) {
      st.rafId = requestAnimationFrame(animate);
      return;
    }

    if (!st.isDragging) {
      if (isMobile) {
        const now = performance.now();

        if (!st.mobileInitialized) {
          st.pos = wrapPos(st.pos);
          st.mobileInitialized = true;
        }

        if (now >= st.mobilePauseUntil) {
          if (!st.mobileMoveStarted) {
            st.mobileStepStart = st.pos;
            st.mobileStepTarget = st.pos + (direction === 'left' ? CARD_STEP : -CARD_STEP);
            st.mobileMoveStarted = now;
          }

          const progress = Math.min(1, (now - st.mobileMoveStarted) / 900);
          const easedProgress = progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;
          st.pos = st.mobileStepStart + (st.mobileStepTarget - st.mobileStepStart) * easedProgress;

          if (progress >= 1) {
            st.pos = wrapPos(st.mobileStepTarget);
            st.mobileMoveStarted = 0;
            st.mobilePauseUntil = now + 2200;
          }
        }
      } else if (st.autoScrollPaused && Math.abs(st.dragVelocity) > 0.1) {
        st.pos += st.dragVelocity;
        st.dragVelocity *= 0.95;
      } else if (!st.autoScrollPaused) {
        st.pos += direction === 'left' ? st.speed : -st.speed;
      }

      if (!isMobile) st.pos = wrapPos(st.pos);
    }

    const containerWidth = containerRef.current?.clientWidth ?? 0;
    const centeredOffset = isMobile ? Math.max(0, (containerWidth - cardWidth) / 2) : 0;
    track.style.transform = `translateX(${centeredOffset - st.pos}px)`;
    st.rafId = requestAnimationFrame(animate);
  }, [CARD_STEP, cardWidth, direction, isMobile, prefersReducedMotion, wrapPos]);

  // ── Drag handlers ───────────────────────────────────────────
  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      // Don't hijack clicks on the arrow link
      if ((e.target as HTMLElement).closest('a')) return;

      const st = animState.current;
      st.isDragging = true;
      st.mobileMoveStarted = 0;
      st.mobilePauseUntil = isMobile ? Number.POSITIVE_INFINITY : st.mobilePauseUntil;
      st.dragStartX = e.clientX;
      st.dragStartPos = st.pos;
      st.lastDragX = e.clientX;
      st.dragVelocity = 0;
      st.autoScrollPaused = true;

      if (st.resumeTimer) clearTimeout(st.resumeTimer);

      containerRef.current?.setPointerCapture(e.pointerId);
    },
    []
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      const st = animState.current;
      if (!st.isDragging) return;

      const dx = e.clientX - st.lastDragX;
      st.dragVelocity = -dx; // track velocity for momentum
      st.lastDragX = e.clientX;

      const totalDx = e.clientX - st.dragStartX;
      st.pos = isMobile ? st.dragStartPos - totalDx : wrapPos(st.dragStartPos - totalDx);

      if (isMobile) {
        const containerWidth = containerRef.current?.clientWidth ?? 0;
        const centeredOffset = Math.max(0, (containerWidth - cardWidth) / 2);
        if (trackRef.current) {
          trackRef.current.style.transform = `translateX(${centeredOffset - st.pos}px)`;
        }
      }
    },
    [wrapPos]
  );

  const onPointerUp = useCallback(
    (e: React.PointerEvent) => {
      const st = animState.current;
      st.isDragging = false;

      containerRef.current?.releasePointerCapture(e.pointerId);

      if (isMobile) {
        const nearestStop = Math.round(st.pos / CARD_STEP) * CARD_STEP;
        st.mobileStepStart = st.pos;
        st.mobileStepTarget = nearestStop;
        st.mobileMoveStarted = performance.now();
        st.mobilePauseUntil = 0;
        return;
      }

      // Resume desktop auto-scroll after 2s of inactivity
      if (st.resumeTimer) clearTimeout(st.resumeTimer);
      st.resumeTimer = setTimeout(() => {
        st.dragVelocity = 0;
        st.autoScrollPaused = false;
      }, 2000);
    },
    []
  );

  // ── Mouse-wheel horizontal scroll ──────────────────────────
  const onWheel = useCallback(
    (e: WheelEvent) => {
      if (isMobile) return;
      // Let ordinary vertical wheel movement continue scrolling the page.
      if (Math.abs(e.deltaY) >= Math.abs(e.deltaX) && !e.shiftKey) return;
      const delta = e.shiftKey ? e.deltaY : e.deltaX;
      if (delta === 0) return;

      e.preventDefault();
      const st = animState.current;
      st.autoScrollPaused = true;
      st.dragVelocity = 0;
      st.pos = wrapPos(st.pos + delta);

      if (st.resumeTimer) clearTimeout(st.resumeTimer);
      st.resumeTimer = setTimeout(() => {
        st.autoScrollPaused = false;
      }, 2000);
    },
    [wrapPos]
  );

  // ── Mount / unmount ─────────────────────────────────────────
  useEffect(() => {
    const st = animState.current;
    st.rafId = requestAnimationFrame(animate);

    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', onWheel, { passive: false });
    }

    return () => {
      cancelAnimationFrame(st.rafId);
      if (st.resumeTimer) clearTimeout(st.resumeTimer);
      if (container) {
        container.removeEventListener('wheel', onWheel);
      }
    };
  }, [animate, onWheel]);

  return (
    <div
      ref={containerRef}
      className="overflow-hidden w-full select-none"
      style={{ cursor: isMobile ? 'default' : 'grab', touchAction: 'pan-y' }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <div
        ref={trackRef}
        className="flex items-center"
        style={{
          gap: `${GAP}px`,
          willChange: 'transform',
        }}
      >
        {tripled.map((project, i) => (
          <ProjectCard key={`${project.title}-${i}`} project={project} width={cardWidth} />
        ))}
      </div>
    </div>
  );
};

// ── Main Section ────────────────────────────────────────────
const PortfolioSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="portfolio" className="py-32">
      <div className="max-w-[95%] mx-auto">
        <div className="flex justify-between items-end mb-20 border-b border-black/10 pb-8">
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-black">
            SELECTED<br/>WORKS
          </h2>
          <span className="font-mono text-sm hidden md:block">(2023 - 2026)</span>
        </div>

        <div
          ref={ref}
          className={`flex flex-col gap-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
        >
          {/* Row 1 — auto-scrolls left to right */}
          <ScrollingRow projects={row1Projects} direction="left" />

          {/* Row 2 — auto-scrolls right to left (opposite) */}
          <ScrollingRow projects={row2Projects} direction="right" />
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
