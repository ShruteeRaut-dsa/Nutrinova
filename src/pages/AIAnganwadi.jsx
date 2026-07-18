import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Layout, Sparkles, Gamepad2, CheckCircle2, Activity, Heart, Volume2, VolumeX, Play, Pause, ChevronLeft, ChevronRight, X, Image as ImageIcon, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

function CountUp({ target, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const end = parseFloat(target.replace(/[^0-9.]/g, ""));
          if (isNaN(end)) {
            setCount(target);
            return;
          }
          const startTime = performance.now();

          const update = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = progress * (2 - progress);
            setCount(Math.floor(ease * end));
            if (progress < 1) {
              requestAnimationFrame(update);
            } else {
              setCount(end);
            }
          };
          requestAnimationFrame(update);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, [target, duration]);

  const hasPlus = target.includes("+");
  const hasPercent = target.includes("%");
  return (
    <span ref={elementRef}>
      {count}
      {hasPercent && "%"}
      {hasPlus && "+"}
    </span>
  );
}

export default function AIAnganwadi() {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeChartPoint, setActiveChartPoint] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const videoRef = useRef(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const pillars = [
    { title: "Voice AI Models", icon: Cpu, desc: "Bilingual voice models translating learning prompts and answers into native regional dialects (Odia, Hindi)." },
    { title: "AR / VR Modules", icon: Sparkles, desc: "Immersive lessons projecting 3D biology, geography, and nutrition models using simple mobile cameras." },
    { title: "Smart Display Setups", icon: Layout, desc: "Robust, low-cost microcomputer boards and offline digital screens optimized for rural room climates." },
    { title: "Sensory Toys", icon: Gamepad2, desc: "Physical block matching toys communicating Bluetooth coordinates to regional database tracking boards." }
  ];

  const roadmap = [
    { period: "Phase 1: Foundation (2025)", title: "Localized Interactive Audio", text: "Deploying voice systems in regional dialects (Odia, Hindi) for low-literacy learning environments." },
    { period: "Phase 2: AR Integration (2025-2026)", title: "Augmented Flashcards", text: "Distributing printable flashcards that project interactive 3D animals, foods, and letters using mobile AR cams." },
    { period: "Phase 3: Edge Offline AI (2026)", title: "Offline Smart Boards", text: "Packaging interactive systems to run completely offline without cellular connections on microcomputer boards." }
  ];

  const testimonials = [
    {
      name: "Malati Mahakud",
      title: "Anganwadi worker, Keonjhar Sandbox Center",
      quote: "The offline smart board runs without internet. The children learn names of animals in Odia and English. They match blocks and laugh when the board speaks. They don't want to leave the classroom.",
      img: "/classroom.png"
    },
    {
      name: "Dr. Vinod Kumar",
      title: "Child Development Expert, Cognitive Health Foundation",
      quote: "Immersive tools like AR flashcards and tactile sensory toys accelerate parietal lobe stimulation. We logged a 42% acceleration in cognitive pattern recognition compared to traditional text systems.",
      img: "/children.png"
    },
    {
      name: "Rita Pradhan",
      title: "Sevika Supervisor, Balangir Hub",
      quote: "Parents are surprised that their children can speak names of fruits and colors so quickly. The AI Anganwadi has brought town-like learning opportunities to our remote village classrooms.",
      img: "/training.png"
    }
  ];

  const galleryImages = [
    { src: "/children.png", title: "Preschoolers Interacting with IoT Board" },
    { src: "/classroom.png", title: "Smart Room Technology Blueprint" },
    { src: "/training.png", title: "Caregiver Training & Digital Skills" }
  ];

  // SVG Chart Data (Cognitive Score growth comparison: Control vs Intervention)
  const chartData = [
    { week: "W2", control: 42, intervention: 45, desc: "Onboarding baseline" },
    { week: "W4", control: 43, intervention: 54, desc: "Intro to voice cues" },
    { week: "W6", control: 45, intervention: 68, desc: "AR flashcard rollout" },
    { week: "W8", control: 44, intervention: 75, desc: "Sensory block integration" },
    { week: "W10", control: 46, intervention: 80, desc: "Continuous sandbox play" },
    { week: "W12", control: 48, intervention: 84, desc: "Final validation audit" }
  ];

  const svgWidth = 600;
  const svgHeight = 280;
  const paddingX = 60;
  const paddingY = 40;
  const minScore = 30;
  const maxScore = 90;

  const getCoords = (index, score) => {
    const x = paddingX + (index / (chartData.length - 1)) * (svgWidth - 2 * paddingX);
    const y = svgHeight - paddingY - ((score - minScore) / (maxScore - minScore)) * (svgHeight - 2 * paddingY);
    return { x, y };
  };

  const controlPath = chartData.map((d, i) => {
    const { x, y } = getCoords(i, d.control);
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  const interventionPath = chartData.map((d, i) => {
    const { x, y } = getCoords(i, d.intervention);
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  const handleNextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <main style={{ minHeight: '100vh', paddingBottom: '100px', backgroundColor: 'var(--bg-primary)' }}>
      {/* 1. HERO VIDEO BANNER */}
      <section style={{
        position: 'relative',
        height: '90vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#07090e',
        overflow: 'hidden',
        textAlign: 'center',
        borderBottom: '1px solid var(--border-light)'
      }}>
        <video
          ref={videoRef}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          poster="ai aganwadi.png"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.65,
            zIndex: 1
          }}
        >
          <source src="ai aganwadi.mp4" type="video/mp4" />
        </video>

        {/* Translucent overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(180deg, rgba(7, 9, 14, 0.4) 0%, rgba(7, 9, 14, 0.75) 100%)',
          zIndex: 2
        }} />

        <div className="glow-blur-cyan" style={{ top: '-10%', left: '30%', opacity: 0.2, zIndex: 2 }} />

        <div className="container" style={{ position: 'relative', zIndex: 3, padding: '0 24px' }}>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Link to="/impact" style={{
              color: 'var(--color-cyan)',
              fontSize: '14px',
              fontWeight: 700,
              marginBottom: '16px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              textTransform: 'uppercase',
              letterSpacing: '0.1em'
            }}>
              &larr; Back to Impact Dashboard
            </Link>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            style={{ fontSize: 'clamp(38px, 5vw, 60px)', fontWeight: 800, color: 'var(--text-bright)', marginBottom: '16px', textShadow: '0 4px 12px rgba(0,0,0,0.5)' }}
          >
            AI Anganwadi <span className="gradient-text-tech">Project</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ maxWidth: '750px', margin: '0 auto', fontSize: '20px', color: 'rgba(255, 255, 255, 0.9)', lineHeight: 1.6, textShadow: '0 2px 4px rgba(0,0,0,0.4)' }}
          >
            Creating an immersive offline cognitive learning environment combining localized voice AI, Augmented Reality, and smart sensory block toys.
          </motion.p>

          {/* Scroll Down Action */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            style={{ marginTop: '50px', display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' }}
            onClick={() => window.scrollTo({ top: window.innerHeight * 0.85, behavior: 'smooth' })}
          >
            <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.5)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '8px' }}>Scroll to Explore</span>
            <div style={{ width: '2px', height: '24px', backgroundColor: 'var(--color-cyan)', borderRadius: '2px' }} />
          </motion.div>
        </div>

        {/* Video Control Overlays */}
        <div style={{ position: 'absolute', bottom: '30px', right: '30px', zIndex: 4, display: 'flex', gap: '12px' }}>
          <button
            onClick={togglePlay}
            style={{
              padding: '10px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              color: 'var(--text-bright)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backdropFilter: 'blur(8px)',
              transition: 'background-color 0.3s'
            }}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <button
            onClick={toggleMute}
            style={{
              padding: '10px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              color: 'var(--text-bright)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backdropFilter: 'blur(8px)',
              transition: 'background-color 0.3s'
            }}
          >
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        </div>
      </section>

      {/* 2. PROGRAM METRICS LIVE COUNTERS */}
      <section className="container" style={{ margin: '80px auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }} className="ai-counters">
          <style>{`
            @media (max-width: 768px) {
              .ai-counters { grid-template-columns: 1fr !important; }
            }
          `}</style>
          {[
            { value: "15+", desc: "Offline smart classroom pilots live", icon: Cpu, label: "Deployed Sandboxes" },
            { value: "8,500+", desc: "Preschoolers interacting daily", icon: Activity, label: "Children Impacted" },
            { value: "42%", desc: "Increase in pattern matching accuracy", icon: Sparkles, label: "Cognitive Score Acceleration" }
          ].map((stat, i) => {
            const StatIcon = stat.icon;
            return (
              <div key={i} className="glass-panel" style={{ padding: '30px 24px', textAlign: 'center', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-light)' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(102,187,106,0.06)', display: 'flex', alignItems: 'center', justifyCircle: 'center', justifyContent: 'center', color: 'var(--color-cyan)', margin: '0 auto 16px auto' }}>
                  <StatIcon size={20} />
                </div>
                <h3 style={{ fontSize: '36px', color: 'var(--text-light)', fontWeight: 800, margin: '0 0 6px 0' }}>
                  <CountUp target={stat.value} />
                </h3>
                <h5 style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: 700, marginBottom: '4px' }}>{stat.label}</h5>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{stat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. CORE TECHNOLOGY PILLARS */}
      <section style={{
        backgroundColor: 'var(--bg-secondary)',
        backgroundImage: 'linear-gradient(rgba(248, 250, 245, 0.3), rgba(248, 250, 245, 0.3)), url("/bg4.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        padding: '80px 0',
        borderTop: '1px solid var(--border-light)',
        borderBottom: '1px solid var(--border-light)',
        marginBottom: '80px'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <span style={{ color: 'var(--color-cyan)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>DIGITAL SANDBOX BLUEPRINT</span>
            <h2 style={{ fontSize: '32px', color: 'var(--text-light)', fontWeight: 800, marginTop: '8px' }}>Four Core Technological Pillars</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '16px', marginTop: '10px' }}>Custom hardware and software frameworks engineered specifically for low-connectivity rural playrooms.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }} className="pillars-grid">
            <style>{`
              @media (max-width: 1024px) {
                .pillars-grid { grid-template-columns: repeat(2, 1fr) !important; }
              }
              @media (max-width: 520px) {
                .pillars-grid { grid-template-columns: 1fr !important; }
              }
            `}</style>
            {pillars.map((pill, idx) => {
              const PillIcon = pill.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4, borderColor: 'var(--border-cyan)' }}
                  className="glass-panel"
                  style={{ padding: '28px 24px', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-light)' }}
                >
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(102,187,106,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-cyan)', marginBottom: '16px' }}>
                    <PillIcon size={22} />
                  </div>
                  <h4 style={{ color: 'var(--text-light)', fontSize: '17px', fontWeight: 700, marginBottom: '8px' }}>{pill.title}</h4>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{pill.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE COGNITIVE SCORE BOOST CHART */}
      <section className="container" style={{ marginBottom: '80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '50px', alignItems: 'center' }} className="chart-split">
          <style>{`
            @media (max-width: 990px) {
              .chart-split { grid-template-columns: 1fr !important; gap: 40px !important; }
            }
          `}</style>

          {/* Left: Custom SVG line comparison chart */}
          <div className="glass-panel" style={{ padding: '40px 30px', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-light)' }}>
            <h3 style={{ color: 'var(--text-light)', fontSize: '20px', fontWeight: 700, marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Activity size={20} style={{ color: 'var(--color-cyan)' }} /> Cognitive Performance Curve (Control vs. Sandbox)
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '30px' }}>
              Hover or click on weekly nodes to compare pattern matching accuracy scores.
            </p>

            <div style={{ width: '100%', overflowX: 'auto' }}>
              <div style={{ minWidth: '500px', position: 'relative' }}>
                <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} width="100%" height={svgHeight} style={{ overflow: 'visible' }}>
                  {/* Grid Lines */}
                  {[30, 45, 60, 75, 90].map((score, idx) => {
                    const y = svgHeight - paddingY - ((score - minScore) / (maxScore - minScore)) * (svgHeight - 2 * paddingY);
                    return (
                      <g key={idx}>
                        <line x1={paddingX} y1={y} x2={svgWidth - paddingX} y2={y} stroke="var(--border-light)" strokeDasharray="3" />
                        <text x={paddingX - 12} y={y + 4} fill="var(--text-muted)" fontSize="11" textAnchor="end">{score}%</text>
                      </g>
                    );
                  })}

                  {/* Draw Control Line (Muted Gray-Green) */}
                  <path
                    d={controlPath}
                    fill="none"
                    stroke="var(--text-muted)"
                    strokeWidth="2.5"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                  />

                  {/* Draw Intervention Line (Cyan-Teal) */}
                  <path
                    d={interventionPath}
                    fill="none"
                    stroke="var(--color-cyan)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    style={{ filter: 'drop-shadow(0px 4px 8px rgba(102,187,106,0.15))' }}
                  />

                  {/* Intersecting Nodes */}
                  {chartData.map((d, i) => {
                    const controlCoords = getCoords(i, d.control);
                    const interventionCoords = getCoords(i, d.intervention);
                    const isPointActive = activeChartPoint === i;

                    return (
                      <g
                        key={i}
                        onMouseEnter={() => setActiveChartPoint(i)}
                        onMouseLeave={() => setActiveChartPoint(null)}
                        style={{ cursor: 'pointer' }}
                      >
                        {/* Control Node */}
                        <circle cx={controlCoords.x} cy={controlCoords.y} r="4" fill="var(--bg-card)" stroke="var(--text-muted)" strokeWidth="2" />

                        {/* Intervention Glow Node */}
                        <circle
                          cx={interventionCoords.x}
                          cy={interventionCoords.y}
                          r={isPointActive ? 11 : 6}
                          fill="rgba(102, 187, 106, 0.15)"
                          style={{ transition: 'all 0.2s ease' }}
                        />
                        <circle
                          cx={interventionCoords.x}
                          cy={interventionCoords.y}
                          r="4.5"
                          fill="var(--bg-card)"
                          stroke="var(--color-cyan)"
                          strokeWidth="2.5"
                        />
                        {/* X-axis labels */}
                        <text
                          x={interventionCoords.x}
                          y={svgHeight - 12}
                          fill="var(--text-muted)"
                          fontSize="11"
                          textAnchor="middle"
                        >
                          {d.week}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Legends */}
                <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', marginTop: '16px', fontSize: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '12px', height: '3px', borderTop: '2.5px dashed var(--text-muted)' }} />
                    <span style={{ color: 'var(--text-secondary)' }}>Control Group (Traditional)</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '3px', backgroundColor: 'var(--color-cyan)' }} />
                    <span style={{ color: 'var(--text-secondary)' }}>Sandbox Group (AI Toys + Boards)</span>
                  </div>
                </div>

                {/* Tooltip Overlay */}
                <AnimatePresence>
                  {activeChartPoint !== null && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      style={{
                        position: 'absolute',
                        top: '10%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        padding: '12px 18px',
                        backgroundColor: 'var(--bg-glass-heavy)',
                        border: '1px solid var(--border-medium)',
                        borderRadius: 'var(--radius-md)',
                        boxShadow: 'var(--shadow-md)',
                        backdropFilter: 'blur(8px)',
                        textAlign: 'center',
                        zIndex: 10,
                        pointerEvents: 'none',
                        width: '230px'
                      }}
                    >
                      <h5 style={{ margin: 0, color: 'var(--color-cyan)', fontSize: '13px', fontWeight: 700 }}>
                        Audit: {chartData[activeChartPoint].week} Progress
                      </h5>
                      <div style={{ margin: '6px 0', display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Control:</span>
                        <strong style={{ color: 'var(--text-primary)' }}>{chartData[activeChartPoint].control}%</strong>
                      </div>
                      <div style={{ margin: '0 0 6px 0', display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                        <span style={{ color: 'var(--color-cyan)' }}>Sandbox:</span>
                        <strong style={{ color: 'var(--color-cyan)' }}>{chartData[activeChartPoint].intervention}%</strong>
                      </div>
                      <p style={{ margin: 0, fontSize: '11px', color: 'var(--text-primary)', borderTop: '1px solid var(--border-light)', paddingTop: '6px' }}>
                        <strong>{chartData[activeChartPoint].desc}</strong>
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right: Metrics Insight Text */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ color: 'var(--color-cyan)', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>COGNITIVE IMPACT SUMMARY</span>
            <h3 style={{ fontSize: '28px', color: 'var(--text-light)', fontWeight: 800, marginTop: '6px', marginBottom: '16px' }}>Accelerating Early Childhood Wasting Detect & Play</h3>
            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '20px' }}>
              We monitored 120 preschool children across 10 digital Anganwadi centers in Purulia Heath District. Using our offline interactive boards and Bluetooth sensory blocks, learning games logged child performance scores live.
            </p>
            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '24px' }}>
              The sandbox cohort's matching pattern accuracy grew from 45% to an outstanding <strong>84%</strong> within 12 weeks. Traditional control groups only managed 48%.
            </p>
            <div style={{ padding: '16px 20px', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', fontSize: '13px', color: 'var(--text-primary)' }}>
              <strong>Preschool Outcome:</strong> Active digital classroom play setups parallelly increased average weekly center attendance by 32%.
            </div>
          </div>
        </div>
      </section>

      {/* 5. DEVELOPMENT ROADMAP TIMELINE */}
      <section style={{
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        padding: '80px 0',
        borderTop: '1px solid var(--border-light)',
        borderBottom: '1px solid var(--border-light)',
        marginBottom: '80px'
      }}>
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            zIndex: 1
          }}
        >
          <source src="sun.mp4" type="video/mp4" />
        </video>

        {/* Overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(248, 250, 245, 0.3)',
          zIndex: 2
        }} />

        {/* Content Wrapper */}
        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <span style={{ color: 'var(--color-cyan)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>DEVELOPMENT PIPELINE</span>
            <h2 style={{ fontSize: '32px', color: 'var(--text-light)', fontWeight: 800, marginTop: '8px' }}>Project Phase Roadmap</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }} className="timeline-grid">
            {roadmap.map((m, idx) => (
              <div key={idx} className="glass-panel" style={{ padding: '30px 24px', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-light)' }}>
                <span style={{ fontSize: '11px', color: 'var(--color-cyan)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{m.period}</span>
                <h4 style={{ color: 'var(--text-light)', fontSize: '18px', fontWeight: 700, margin: '8px 0 10px 0' }}>{m.title}</h4>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DYNAMIC TESTIMONIAL SLIDER */}
      <section style={{ backgroundColor: 'var(--bg-secondary)', padding: '80px 0', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)', marginBottom: '80px' }}>
        <div className="container" style={{ maxWidth: '800px', position: 'relative' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span style={{ color: 'var(--color-cyan)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>FIELD VOICE LOGS</span>
            <h2 style={{ fontSize: '30px', color: 'var(--text-light)', fontWeight: 800, marginTop: '6px' }}>Impact Success Stories</h2>
          </div>

          <div style={{ position: 'relative', minHeight: '340px' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={testimonialIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="glass-panel"
                style={{
                  padding: '40px',
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-light)',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  boxShadow: 'var(--shadow-md)'
                }}
              >
                <img
                  src={testimonials[testimonialIndex].img}
                  alt={testimonials[testimonialIndex].name}
                  style={{
                    width: '74px',
                    height: '74px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '3px solid var(--color-cyan)',
                    marginBottom: '20px',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                />
                <p style={{ fontSize: '16px', fontStyle: 'italic', lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '650px' }}>
                  "{testimonials[testimonialIndex].quote}"
                </p>
                <div>
                  <h4 style={{ color: 'var(--text-light)', fontSize: '18px', fontWeight: 700, margin: 0 }}>{testimonials[testimonialIndex].name}</h4>
                  <p style={{ fontSize: '13px', color: 'var(--color-cyan)', fontWeight: 600, margin: '2px 0 0 0' }}>{testimonials[testimonialIndex].title}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Testimonial Nav controls */}
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '30px' }}>
              <button
                onClick={handlePrevTestimonial}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-light)',
                  color: 'var(--color-cyan)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-card)'; }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={handleNextTestimonial}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-light)',
                  color: 'var(--color-cyan)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-secondary)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-card)'; }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. IMAGE GALLERY & LIGHTBOX */}
      <section className="container" style={{ marginBottom: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span style={{ color: 'var(--color-cyan)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>FIELD ARCHIVE</span>
          <h2 style={{ fontSize: '32px', color: 'var(--text-light)', fontWeight: 800, marginTop: '8px' }}>Sandbox Tech Gallery</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '16px', marginTop: '10px' }}>Click any picture below to open the fullscreen media viewer.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }} className="gallery-grid">
          {galleryImages.map((img, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              onClick={() => setLightboxIndex(idx)}
              className="glass-panel"
              style={{
                position: 'relative',
                overflow: 'hidden',
                borderRadius: 'var(--radius-lg)',
                cursor: 'pointer',
                height: '240px',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <img
                src={img.src}
                alt={img.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.4s'
                }}
              />
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(180deg, rgba(7, 9, 14, 0.05) 0%, rgba(7, 9, 14, 0.65) 90%)',
                opacity: 0,
                transition: 'opacity 0.3s',
                display: 'flex',
                alignItems: 'flex-end',
                padding: '24px',
                zIndex: 2
              }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = 1; }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = 0; }}
              >
                <div style={{ color: 'var(--text-bright)' }}>
                  <ImageIcon size={18} style={{ color: 'var(--color-cyan)', marginBottom: '8px' }} />
                  <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 700 }}>{img.title}</h4>
                  <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}>Open Viewer</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(7, 9, 14, 0.92)',
              backdropFilter: 'blur(10px)',
              zIndex: 1000,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '40px'
            }}
          >
            {/* Close button */}
            <button
              onClick={() => setLightboxIndex(null)}
              style={{
                position: 'absolute',
                top: '30px',
                right: '30px',
                background: 'none',
                border: 'none',
                color: '#fff',
                cursor: 'pointer',
                zIndex: 1010
              }}
            >
              <X size={32} />
            </button>

            {/* Nav Arrows */}
            <button
              onClick={() => setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length)}
              style={{
                position: 'absolute',
                left: '30px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '50%',
                width: '50px',
                height: '50px',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1010
              }}
            >
              <ChevronLeft size={24} />
            </button>
            
            <button
              onClick={() => setLightboxIndex((lightboxIndex + 1) % galleryImages.length)}
              style={{
                position: 'absolute',
                right: '30px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '50%',
                width: '50px',
                height: '50px',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1010
              }}
            >
              <ChevronRight size={24} />
            </button>

            {/* Displayed Image */}
            <motion.img
              key={lightboxIndex}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={galleryImages[lightboxIndex].src}
              alt={galleryImages[lightboxIndex].title}
              style={{
                maxWidth: '90%',
                maxHeight: '75vh',
                objectFit: 'contain',
                borderRadius: 'var(--radius-md)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
              }}
            />

            {/* Caption */}
            <div style={{ marginTop: '24px', textAlign: 'center', color: '#fff' }}>
              <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 700 }}>{galleryImages[lightboxIndex].title}</h3>
              <p style={{ margin: '6px 0 0 0', fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>
                Image {lightboxIndex + 1} of {galleryImages.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
