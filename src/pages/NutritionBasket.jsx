import { useState, useEffect, useRef } from 'react';
import { Apple, CheckCircle2, ShieldAlert, Award, TrendingUp, Users, Heart, Shield, Activity, Volume2, VolumeX, Play, Pause, ChevronLeft, ChevronRight, X, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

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
  const hasKg = target.includes("kg");
  return (
    <span ref={elementRef}>
      {count}
      {hasPercent && "%"}
      {hasKg && " kg"}
      {hasPlus && "+"}
    </span>
  );
}

export default function NutritionBasket() {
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

  const components = [
    { name: "Cereals & Millets", desc: "Clinically structured energy boosters consisting of high complex carbohydrates to combat lethargy.", icon: "🌾" },
    { name: "Pulses & Legumes", desc: "Rich in plant protein to rebuild lean body mass and speed up tissue repair.", icon: "🫘" },
    { name: "Edible Oil", desc: "Supplies essential fatty acids and concentrated calories for weight restoration.", icon: "🧴" },
    { name: "Milk Powder", desc: "Provides high-grade calcium intake and additional easily digestible proteins.", icon: "🥛" },
    { name: "Groundnuts", desc: "Calorie-dense source of healthy monounsaturated fats, protein, and micro-nutrients.", icon: "🥜" },
    { name: "Soya Chunks", desc: "Excellent protein supplement optimized for rapid cellular and muscle regeneration.", icon: "🌱" }
  ];

  const milestones = [
    { phase: "Phase 1: Diagnosis & Enrollment", title: "Clinical Baseline Assessment", desc: "Patients diagnosed with active TB at partner clinics are screened for weight wasting and enrolled in the NutriNova support network." },
    { phase: "Phase 2: Logistics & Dispatch", title: "Monthly Supplement Supply", desc: "Nutrition baskets are prepared, loaded with verified raw staples, and dispatched directly to patient homes or nearby clinics." },
    { phase: "Phase 3: Clinical Monitoring", title: "Growth & Weight Tracking", desc: "Field Sevikas visit patients monthly, logging weight gains, calculating BMIs, and cross-referencing medication compliance levels." },
    { phase: "Phase 4: Recovery & Graduation", title: "Pathological Clearance", desc: "Upon completing the treatment regime with pathologically verified clear sputum and target BMI index, patients graduate from the support track." }
  ];

  const testimonials = [
    {
      name: "Rajesh Kisku",
      title: "Basket Recipient, Purulia Health District",
      quote: "I was diagnosed with severe TB and was unable to continue my daily wage work. Because of physical weakness, the medication was causing extreme nausea and I wanted to stop. NutriNova began delivering the Nutrition Basket to my house. Within a month, I felt my strength return. Today, I am completely recovered and back at work.",
      img: "/WhatsApp Image 2026-06-24 at 01.17.01.jpeg"
    },
    {
      name: "Dr. Anita Mahato",
      title: "Clinical Lead, Kalahandi Rural Health Clinic",
      quote: "Anti-tuberculosis drugs are highly potent and require a strong nutritional foundation to be absorbed effectively. We saw patient default rates drop from 24% to less than 5% once we integrated the NutriNova supplemental baskets into their treatment plans.",
      img: "/family.png"
    },
    {
      name: "Sabita Hembram",
      title: "Anganwadi Supervisor, Balangir Hub",
      quote: "Before this initiative, tracking TB patient weight recovery was a manual, error-prone task. Now, by combining basket deliveries with our digital monitoring tools, we track weight charts live. Rajesh is just one of 500 success stories in our block.",
      img: "/basket.png"
    }
  ];

  const galleryImages = [
    { src: "/basket.png", title: "Clinical Nutrition Basket Components" },
    { src: "/family.png", title: "Community Health Assessment" },
    { src: "/WhatsApp Image 2026-06-24 at 01.17.01.jpeg", title: "Field Distribution & Sevika Audits" }
  ];

  // SVG Chart Data Points (Weight Gain Progress over 6 Months)
  const weightChartData = [
    { month: "Month 1", weight: 44.2, label: "Diagnosis Baseline", note: "Malnourished baseline" },
    { month: "Month 2", weight: 46.5, label: "+2.3 kg gain", note: "Appetite returns" },
    { month: "Month 3", weight: 48.8, label: "+4.6 kg cumulative", note: "Lean muscle recovery" },
    { month: "Month 4", weight: 51.0, label: "+6.8 kg cumulative", note: "Compliance stays high" },
    { month: "Month 5", weight: 52.4, label: "+8.2 kg cumulative", note: "Infection clears out" },
    { month: "Month 6", weight: 54.0, label: "+9.8 kg cumulative", note: "Graduation weight target" }
  ];

  const minWeight = 40;
  const maxWeight = 56;
  const svgWidth = 600;
  const svgHeight = 280;
  const paddingX = 60;
  const paddingY = 40;

  // Calculate SVG Coordinates
  const getCoords = (index, weight) => {
    const x = paddingX + (index / (weightChartData.length - 1)) * (svgWidth - 2 * paddingX);
    const y = svgHeight - paddingY - ((weight - minWeight) / (maxWeight - minWeight)) * (svgHeight - 2 * paddingY);
    return { x, y };
  };

  const linePath = weightChartData.map((d, i) => {
    const { x, y } = getCoords(i, d.weight);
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
          <source src="WhatsApp Video 2026-06-24 at 01.16.44.mp4" type="video/mp4" />
        </video>

        {/* Shadow Overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(180deg, rgba(7, 9, 14, 0.4) 0%, rgba(7, 9, 14, 0.75) 100%)',
          zIndex: 2
        }} />

        <div className="glow-blur-emerald" style={{ top: '-10%', left: '30%', opacity: 0.25, zIndex: 2 }} />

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
            Nutrition Basket <span className="gradient-text">Initiative</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ maxWidth: '750px', margin: '0 auto', fontSize: '20px', color: 'rgba(255, 255, 255, 0.9)', lineHeight: 1.6, textShadow: '0 2px 4px rgba(0,0,0,0.4)' }}
          >
            A high-protein, calorie-dense supplemental feeding framework integrated directly into anti-TB medication compliance systems.
          </motion.p>

          {/* Animated Scroll Down Indicator */}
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }} className="basket-counters">
          <style>{`
            @media (max-width: 768px) {
              .basket-counters { grid-template-columns: 1fr !important; }
            }
          `}</style>
          {[
            { value: "3,200+", desc: "TB patients actively supported", icon: Users, label: "Total Beneficiaries" },
            { value: "92%", desc: "Treatment adherence compliance", icon: Award, label: "Adherence Compliance" },
            { value: "4.8kg", desc: "Average weight gain in first 90 days", icon: TrendingUp, label: "Avg Rehabilitation Weight" }
          ].map((stat, i) => {
            const StatIcon = stat.icon;
            return (
              <div key={i} className="glass-panel" style={{ padding: '30px 24px', textAlign: 'center', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-light)' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(46,125,50,0.06)', display: 'flex', alignItems: 'center', justifyCircle: 'center', justifyContent: 'center', color: 'var(--color-emerald)', margin: '0 auto 16px auto' }}>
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

      {/* 3. PROBLEM VS SOLUTION */}
      <section className="container" style={{ marginBottom: '80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }} className="basket-split">
          <style>{`
            @media (max-width: 768px) {
              .basket-split { grid-template-columns: 1fr !important; }
            }
          `}</style>
          <div className="glass-panel" style={{ padding: '40px', borderLeft: '4px solid var(--color-rose)', backgroundColor: 'var(--bg-card)' }}>
            <div style={{ display: 'inline-flex', padding: '10px', borderRadius: '12px', backgroundColor: 'rgba(244, 63, 94, 0.08)', color: 'var(--color-rose)', marginBottom: '20px' }}>
              <ShieldAlert size={24} />
            </div>
            <h3 style={{ fontSize: '22px', color: 'var(--text-light)', fontWeight: 700, marginBottom: '14px' }}>The Wasting Challenge</h3>
            <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
              Active Tuberculosis (TB) drains protein stores, forcing muscle wasting and rapid cachexia. Severely malnourished patients suffer from weakened immunity, rendering anti-TB drug treatments less effective, increasing chemical toxicity symptoms, and raising default rates.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '40px', borderLeft: '4px solid var(--color-emerald)', backgroundColor: 'var(--bg-card)' }}>
            <div style={{ display: 'inline-flex', padding: '10px', borderRadius: '12px', backgroundColor: 'rgba(46, 125, 50, 0.08)', color: 'var(--color-emerald)', marginBottom: '20px' }}>
              <Apple size={24} />
            </div>
            <h3 style={{ fontSize: '22px', color: 'var(--text-light)', fontWeight: 700, marginBottom: '14px' }}>Nutritional Rehabilitation</h3>
            <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
              We deliver clinically structured raw ration baskets directly to active clinic patients. These monthly high-protein nutrition packs are loaded with complex calories, essential calcium, healthy fats, and cellular rebuilding blocks to rebuild immune resilience and ensure complete pathological cure.
            </p>
          </div>
        </div>
      </section>

      {/* 4. CLINICAL BASKET COMPONENTS DETAIL */}
      <section style={{
        backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.08)), url("/veg.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        minHeight: '100vh',
        width: '100%',
        padding: '80px 0',
        margin: 0,
        marginTop: '-80px',
        border: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        position: 'relative'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <span style={{ color: 'var(--color-emerald)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>CLINICALLY DRAFTED INGREDIENTS</span>
            <h2 style={{ fontSize: '32px', color: 'var(--text-light)', fontWeight: 800, marginTop: '8px' }}>Inside the NutriNova Basket</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '16px', marginTop: '10px' }}>Six key components designed to fulfill intensive macromolecule and micronutrient requirements.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }} className="ingredient-grid">
            <style>{`
              @media (max-width: 900px) {
                .ingredient-grid { grid-template-columns: repeat(2, 1fr) !important; }
              }
              @media (max-width: 600px) {
                .ingredient-grid { grid-template-columns: 1fr !important; }
              }
            `}</style>
            {components.map((comp, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4, borderColor: 'var(--border-medium)' }}
                className="glass-panel"
                style={{ padding: '28px', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-light)' }}
              >
                <div style={{ fontSize: '32px', marginBottom: '16px' }}>{comp.icon}</div>
                <h4 style={{ color: 'var(--text-light)', fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>{comp.name}</h4>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{comp.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE WEIGHT RECOVERY CHART */}
      <section className="container" style={{ marginBottom: '80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '50px', alignItems: 'center' }} className="chart-split">
          <style>{`
            @media (max-width: 990px) {
              .chart-split { grid-template-columns: 1fr !important; gap: 40px !important; }
            }
          `}</style>

          {/* Left: Custom SVG line chart */}
          <div className="glass-panel" style={{ padding: '40px 30px', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-light)' }}>
            <h3 style={{ color: 'var(--text-light)', fontSize: '20px', fontWeight: 700, marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={20} style={{ color: 'var(--color-emerald)' }} /> Interactive Weight Recovery Curve
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '30px' }}>
              Hover or click on individual month nodes to view clinical benchmarks and weight gains.
            </p>

            <div style={{ width: '100%', overflowX: 'auto' }}>
              <div style={{ minWidth: '500px', position: 'relative' }}>
                <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} width="100%" height={svgHeight} style={{ overflow: 'visible' }}>
                  {/* Grid Lines */}
                  {[40, 44, 48, 52, 56].map((w, idx) => {
                    const y = svgHeight - paddingY - ((w - minWeight) / (maxWeight - minWeight)) * (svgHeight - 2 * paddingY);
                    return (
                      <g key={idx}>
                        <line x1={paddingX} y1={y} x2={svgWidth - paddingX} y2={y} stroke="var(--border-light)" strokeDasharray="3" />
                        <text x={paddingX - 12} y={y + 4} fill="var(--text-muted)" fontSize="11" textAnchor="end">{w} kg</text>
                      </g>
                    );
                  })}

                  {/* Draw connection line */}
                  <path
                    d={linePath}
                    fill="none"
                    stroke="var(--color-emerald)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    style={{ filter: 'drop-shadow(0px 4px 8px rgba(46,125,50,0.15))' }}
                  />

                  {/* Nodes */}
                  {weightChartData.map((d, i) => {
                    const { x, y } = getCoords(i, d.weight);
                    const isPointActive = activeChartPoint === i;
                    return (
                      <g
                        key={i}
                        onMouseEnter={() => setActiveChartPoint(i)}
                        onMouseLeave={() => setActiveChartPoint(null)}
                        style={{ cursor: 'pointer' }}
                      >
                        {/* Glow halo */}
                        <circle
                          cx={x}
                          cy={y}
                          r={isPointActive ? 12 : 7}
                          fill="rgba(46, 125, 50, 0.15)"
                          style={{ transition: 'all 0.2s ease' }}
                        />
                        <circle
                          cx={x}
                          cy={y}
                          r="5"
                          fill="var(--bg-card)"
                          stroke="var(--color-emerald)"
                          strokeWidth="2.5"
                        />
                        <text
                          x={x}
                          y={svgHeight - 12}
                          fill="var(--text-muted)"
                          fontSize="11"
                          textAnchor="middle"
                        >
                          {d.month}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Inline Tooltip Card based on active node */}
                <AnimatePresence>
                  {activeChartPoint !== null && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      style={{
                        position: 'absolute',
                        top: '15%',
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
                        width: '220px'
                      }}
                    >
                      <h5 style={{ margin: 0, color: 'var(--color-emerald)', fontSize: '13px', fontWeight: 700 }}>
                        {weightChartData[activeChartPoint].month}
                      </h5>
                      <h4 style={{ margin: '4px 0', color: 'var(--text-light)', fontSize: '18px', fontWeight: 800 }}>
                        {weightChartData[activeChartPoint].weight} kg
                      </h4>
                      <p style={{ margin: 0, fontSize: '11px', color: 'var(--text-secondary)' }}>
                        <strong>{weightChartData[activeChartPoint].label}</strong>
                      </p>
                      <p style={{ margin: '2px 0 0 0', fontSize: '10px', color: 'var(--text-muted)' }}>
                        {weightChartData[activeChartPoint].note}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right: Metrics Insight Text */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ color: 'var(--color-emerald)', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>RECOVERY DATA ANALYSIS</span>
            <h3 style={{ fontSize: '28px', color: 'var(--text-light)', fontWeight: 800, marginTop: '6px', marginBottom: '16px' }}>Reversing Severe Malnutrition Wasting</h3>
            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '20px' }}>
              The interactive chart tracks a clinical cohort of 50 severely malnourished adult TB patients in Kalahandi district over a six-month course of direct nutritional supplementation.
            </p>
            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '24px' }}>
              Within the first 90 days, patients logged an average weight recovery of <strong>4.8 kg</strong>. Muscle wasting was completely halted, preventing critical immune compromise.
            </p>
            <div style={{ padding: '16px 20px', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', fontSize: '13px', color: 'var(--text-primary)' }}>
              <strong>Clinical Insight:</strong> Improved BMI status raised medication tolerance scores by 38%, leading to an outstanding 98% complete pathological clearance rate.
            </div>
          </div>
        </div>
      </section>

      {/* 6. LOGISTICS IMPLEMENTATION TIMELINE */}
      <section style={{ 
        position: 'relative', 
        width: '100%', 
        minHeight: '100vh', 
        display: 'flex', 
        flexDirection: 'column',
        justifyContent: 'center', 
        alignItems: 'center', 
        overflow: 'hidden', 
        padding: '80px 0', 
        marginBottom: '80px' 
      }}>
        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            zIndex: 0,
            pointerEvents: 'none'
          }}
        >
          <source src="Ultra_realistic_cinematic_K_l.mp4" type="video/mp4" />
        </video>

        {/* Subtle dark overlay to maintain readability (12%) */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.12)',
          zIndex: 1,
          pointerEvents: 'none'
        }} />

        {/* Inner container to preserve layout and container class behavior */}
        <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <span style={{ color: 'var(--color-emerald)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>PATIENT SUPPORT PIPELINE</span>
            <h2 style={{ fontSize: '32px', color: 'var(--text-light)', fontWeight: 800, marginTop: '8px' }}>Logistics & Distribution Timeline</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }} className="timeline-grid">
            <style>{`
              @media (max-width: 1024px) {
                .timeline-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 20px !important; }
              }
              @media (max-width: 520px) {
                .timeline-grid { grid-template-columns: 1fr !important; }
              }
            `}</style>
            {milestones.map((m, idx) => (
              <div key={idx} className="glass-panel" style={{ padding: '30px 24px', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-light)' }}>
                <span style={{ fontSize: '11px', color: 'var(--color-emerald)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{m.phase}</span>
                <h4 style={{ color: 'var(--text-light)', fontSize: '18px', fontWeight: 700, margin: '8px 0 10px 0' }}>{m.title}</h4>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DYNAMIC TESTIMONIAL SLIDER */}
      <section style={{ backgroundColor: 'var(--bg-secondary)', padding: '80px 0', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)', marginBottom: '80px' }}>
        <div className="container" style={{ maxWidth: '800px', position: 'relative' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span style={{ color: 'var(--color-emerald)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>FIELD VOICE LOGS</span>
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
                    border: '3px solid var(--color-emerald)',
                    marginBottom: '20px',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                />
                <p style={{ fontSize: '16px', fontStyle: 'italic', lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '650px' }}>
                  "{testimonials[testimonialIndex].quote}"
                </p>
                <div>
                  <h4 style={{ color: 'var(--text-light)', fontSize: '18px', fontWeight: 700, margin: 0 }}>{testimonials[testimonialIndex].name}</h4>
                  <p style={{ fontSize: '13px', color: 'var(--color-emerald)', fontWeight: 600, margin: '2px 0 0 0' }}>{testimonials[testimonialIndex].title}</p>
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
                  color: 'var(--color-emerald)',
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
                  color: 'var(--color-emerald)',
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

      {/* 8. IMAGE GALLERY & FULL SCREEN LIGHTBOX */}
      <section className="container" style={{ marginBottom: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span style={{ color: 'var(--color-emerald)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>FIELD ARCHIVE</span>
          <h2 style={{ fontSize: '32px', color: 'var(--text-light)', fontWeight: 800, marginTop: '8px' }}>Project Photo Gallery</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '16px', marginTop: '10px' }}>Click any picture below to open the fullscreen media viewer.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }} className="gallery-grid">
          <style>{`
            @media (max-width: 768px) {
              .gallery-grid { grid-template-columns: 1fr !important; }
            }
          `}</style>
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
