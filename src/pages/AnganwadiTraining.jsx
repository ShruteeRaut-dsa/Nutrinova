import { useState, useEffect, useRef } from 'react';
import { BookOpen, GraduationCap, CheckCircle2, Award, Calendar, BarChart, Heart, Sparkles, Laptop, Users, Activity, Volume2, VolumeX, Play, Pause, ChevronLeft, ChevronRight, X, Image as ImageIcon } from 'lucide-react';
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
  const hasHrs = target.includes("Hrs");
  return (
    <span ref={elementRef}>
      {count}
      {hasPercent && "%"}
      {hasHrs && " Hrs"}
      {hasPlus && "+"}
    </span>
  );
}

export default function AnganwadiTraining() {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeBar, setActiveBar] = useState(null);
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

  const curriculum = [
    { title: "Growth & BMI Tracking", desc: "Scientific monitoring of heights and weights, plotting growth curves, and early detection of malnutrition wasting indices.", icon: "📈" },
    { title: "Early Childhood Pedagogy", desc: "Creative game setup, interactive storytelling, and utilization of digital devices to foster brain development.", icon: "🎨" },
    { title: "Clinical Child Nutrition", desc: "Formulation of diet plans and nutritious menus using locally available, organic, and low-cost ingredients.", icon: "🍏" },
    { title: "Community Hygiene & Care", desc: "Water purification protocols, local sanitation campaigns, and advice for pregnant or lactating mothers.", icon: "🧼" }
  ];

  const milestones = [
    { step: "Step 1: Enrollment & Onboarding", title: "Needs Assessment Audit", desc: "Rural Sevikas and child helpers are enrolled based on baseline growth tracking assessments conducted at their home centers." },
    { step: "Step 2: Interactive Modules", title: "Hands-on Workshops", desc: "Sevikas attend intensive local weekend training labs, experimenting with BMI devices, tablets, and play-based tools." },
    { step: "Step 3: Practical Assessment", title: "Field Skill Evaluation", desc: "Instructors perform on-site center audits, testing Sevikas on height-chart calibrations, parent consultations, and lesson setups." },
    { step: "Step 4: Certification Graduation", title: "Certified NutriNova Sevika", desc: "Graduates receive formal certifications, custom toolkits, and enroll in continuous digital coaching programs." }
  ];

  const testimonials = [
    {
      name: "Sabita Sahu",
      title: "Anganwadi Worker, Balangir Hub",
      quote: "Before this training, we did not know how to measure height accurately, and we guessed child BMIs. Now, we plot cards correctly. The children in my center look forward to the early education story lessons. They treat this place like a home.",
      img: "/training.png"
    },
    {
      name: "Dr. Ramesh Patra",
      title: "Chief Pediatrician, Keonjhar District Hospital",
      quote: "Since the local Sevikas underwent this clinical nutrition curriculum, childhood wasting referrals are coming in 3 weeks earlier. Early intervention saves lives, and this training has been the primary bridge between rural centers and clinical diagnostics.",
      img: "/classroom.png"
    },
    {
      name: "Gita Rani",
      title: "Senior Sevika, Kalahandi District Hub",
      quote: "Integrating digital aids and physical sensory toys has changed our classroom dynamics. Center attendance rose by 32%. Children are learning cognitive patterns through games instead of dull repetition.",
      img: "/children.png"
    }
  ];

  const galleryImages = [
    { src: "/training.png", title: "Hands-on Sevika Training Workshop" },
    { src: "/classroom.png", title: "Interactive Child Pedagogy Sandbox" },
    { src: "/children.png", title: "Cognitive Play Session" }
  ];

  // SVG Chart Data (Accuracy Growth over 4 Quarters)
  const accuracyChartData = [
    { quarter: "Q1 Baseline", score: 42, label: "Manual Wasting Logging", note: "High measurement errors" },
    { quarter: "Q2 Mid-term", score: 62, label: "Digital BMI Onboarding", note: "Device training active" },
    { quarter: "Q3 Implementation", score: 80, label: "Continuous Evaluation", note: "Consistent reporting standard" },
    { quarter: "Q4 Validation", score: 94, label: "Target Certification", note: "Outstanding precision scores" }
  ];

  const svgWidth = 500;
  const svgHeight = 280;
  const paddingX = 60;
  const paddingY = 40;
  const chartWidth = svgWidth - 2 * paddingX;
  const chartHeight = svgHeight - 2 * paddingY;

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
          <source src="aganwadi.mp4" type="video/mp4" />
        </video>

        {/* Cinematic Translucent Overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(180deg, rgba(7, 9, 14, 0.4) 0%, rgba(7, 9, 14, 0.75) 100%)',
          zIndex: 2
        }} />

        <div className="glow-blur-emerald" style={{ top: '-10%', right: '30%', opacity: 0.2, zIndex: 2 }} />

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
            Anganwadi Training <span className="gradient-text">Program</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ maxWidth: '750px', margin: '0 auto', fontSize: '20px', color: 'rgba(255, 255, 255, 0.9)', lineHeight: 1.6, textShadow: '0 2px 4px rgba(0,0,0,0.4)' }}
          >
            Empowering child caregivers and educators in rural hubs with modern child growth tracking tools, clinical nutrition knowledge, and preschool pedagogy.
          </motion.p>

          {/* Scroll down indicator */}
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }} className="training-counters">
          <style>{`
            @media (max-width: 768px) {
              .training-counters { grid-template-columns: 1fr !important; }
            }
          `}</style>
          {[
            { value: "1,040+", desc: "Anganwadi workers certified", icon: GraduationCap, label: "Certified Caregivers" },
            { value: "480+ Hrs", desc: "Child pedagogy and nutrition taught", icon: Laptop, label: "Training Curriculum Hours" },
            { value: "350+", desc: "Rural centers actively mentored", icon: Users, label: "Mentored Playrooms" }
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

      {/* 3. CORE MODULE CURRICULUM */}
      <section style={{
        backgroundColor: 'var(--bg-secondary)',
        backgroundImage: 'linear-gradient(rgba(238, 247, 238, 0.25), rgba(238, 247, 238, 0.25)), url("/bg3.png")',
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
            <span style={{ color: 'var(--color-emerald)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>ACADEMIC FRAMEWORK</span>
            <h2 style={{ fontSize: '32px', color: 'var(--text-light)', fontWeight: 800, marginTop: '8px' }}>Training Syllabus Highlights</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '16px', marginTop: '10px' }}>Empowering rural caregivers across 4 primary healthcare and educational sectors.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }} className="syllabus-grid">
            <style>{`
              @media (max-width: 1024px) {
                .syllabus-grid { grid-template-columns: repeat(2, 1fr) !important; }
              }
              @media (max-width: 520px) {
                .syllabus-grid { grid-template-columns: 1fr !important; }
              }
            `}</style>
            {curriculum.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4, borderColor: 'var(--border-medium)' }}
                className="glass-panel"
                style={{ padding: '28px 24px', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-light)' }}
              >
                <div style={{ fontSize: '32px', marginBottom: '16px' }}>{item.icon}</div>
                <h4 style={{ color: 'var(--text-light)', fontSize: '17px', fontWeight: 700, marginBottom: '8px' }}>{item.title}</h4>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE ACCURACY SCORE CHART */}
      <section className="container" style={{ marginBottom: '80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '50px', alignItems: 'center' }} className="chart-split">
          <style>{`
            @media (max-width: 990px) {
              .chart-split { grid-template-columns: 1fr !important; gap: 40px !important; }
            }
          `}</style>

          {/* Left: Custom SVG Bar Chart */}
          <div className="glass-panel" style={{ padding: '40px 30px', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-light)' }}>
            <h3 style={{ color: 'var(--text-light)', fontSize: '20px', fontWeight: 700, marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BarChart size={20} style={{ color: 'var(--color-emerald)' }} /> Growth Monitoring Accuracy Growth
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '30px' }}>
              Hover or click on individual bars to view accuracy indices and milestones.
            </p>

            <div style={{ width: '100%', overflowX: 'auto' }}>
              <div style={{ minWidth: '460px', position: 'relative' }}>
                <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} width="100%" height={svgHeight} style={{ overflow: 'visible' }}>
                  {/* Grid Lines */}
                  {[0, 25, 50, 75, 100].map((val, idx) => {
                    const y = svgHeight - paddingY - (val / 100) * chartHeight;
                    return (
                      <g key={idx}>
                        <line x1={paddingX} y1={y} x2={svgWidth - paddingX} y2={y} stroke="var(--border-light)" strokeDasharray="3" />
                        <text x={paddingX - 12} y={y + 4} fill="var(--text-muted)" fontSize="11" textAnchor="end">{val}%</text>
                      </g>
                    );
                  })}

                  {/* Draw Bars */}
                  {accuracyChartData.map((d, i) => {
                    const barWidth = 46;
                    const spacing = chartWidth / accuracyChartData.length;
                    const x = paddingX + i * spacing + (spacing - barWidth) / 2;
                    const y = svgHeight - paddingY - (d.score / 100) * chartHeight;
                    const height = (d.score / 100) * chartHeight;
                    const isBarActive = activeBar === i;

                    return (
                      <g
                        key={i}
                        onMouseEnter={() => setActiveBar(i)}
                        onMouseLeave={() => setActiveBar(null)}
                        style={{ cursor: 'pointer' }}
                      >
                        {/* Bar */}
                        <rect
                          x={x}
                          y={y}
                          width={barWidth}
                          height={height}
                          fill={isBarActive ? "var(--color-cyan)" : "var(--color-emerald)"}
                          rx="4"
                          style={{ transition: 'all 0.2s ease', opacity: isBarActive ? 0.9 : 0.75 }}
                        />
                        {/* X-axis labels */}
                        <text
                          x={x + barWidth / 2}
                          y={svgHeight - 12}
                          fill="var(--text-muted)"
                          fontSize="11"
                          textAnchor="middle"
                        >
                          {d.quarter.split(' ')[0]}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Tooltip Popup */}
                <AnimatePresence>
                  {activeBar !== null && (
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
                        {accuracyChartData[activeBar].quarter}
                      </h5>
                      <h4 style={{ margin: '4px 0', color: 'var(--text-light)', fontSize: '18px', fontWeight: 800 }}>
                        {accuracyChartData[activeBar].score}% Accuracy
                      </h4>
                      <p style={{ margin: 0, fontSize: '11px', color: 'var(--text-secondary)' }}>
                        <strong>{accuracyChartData[activeBar].label}</strong>
                      </p>
                      <p style={{ margin: '2px 0 0 0', fontSize: '10px', color: 'var(--text-muted)' }}>
                        {accuracyChartData[activeBar].note}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right: Metrics Insight Text */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ color: 'var(--color-emerald)', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>LOGGING PERFORMANCE INDEX</span>
            <h3 style={{ fontSize: '28px', color: 'var(--text-light)', fontWeight: 800, marginTop: '6px', marginBottom: '16px' }}>Reversing Diagnostic Errors in Wasting</h3>
            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '20px' }}>
              Historically, growth monitoring accuracy suffered from bad weight scales and manual logging offsets. The baseline logged error rate sat at 58% in Balangir block.
            </p>
            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '24px' }}>
              Following digital scale deployments and calibrated height-charts training, accuracy indices reached an outstanding <strong>94%</strong>. Wasting detect indices became precise and verifiable.
            </p>
            <div style={{ padding: '16px 20px', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', fontSize: '13px', color: 'var(--text-primary)' }}>
              <strong>Logistics Benefit:</strong> Real-time accuracy improvements enabled the NutriNova clinical team to dispatch TB Nutrition Baskets 14 days faster on average.
            </div>
          </div>
        </div>
      </section>

      {/* 5. CERTIFICATION MILESTONES TIMELINE */}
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
          <source src="water.mp4" type="video/mp4" />
        </video>

        {/* Overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(238, 247, 238, 0.25)',
          zIndex: 2
        }} />

        {/* Content Wrapper */}
        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <span style={{ color: 'var(--color-emerald)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>CURRICULUM FLOW</span>
            <h2 style={{ fontSize: '32px', color: 'var(--text-light)', fontWeight: 800, marginTop: '8px' }}>The Certification Pipeline</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }} className="timeline-grid">
            {milestones.map((m, idx) => (
              <div key={idx} className="glass-panel" style={{ padding: '30px 24px', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-light)' }}>
                <span style={{ fontSize: '11px', color: 'var(--color-emerald)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{m.step}</span>
                <h4 style={{ color: 'var(--text-light)', fontSize: '18px', fontWeight: 700, margin: '8px 0 10px 0' }}>{m.title}</h4>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DYNAMIC TESTIMONIAL SLIDER */}
      <section style={{ backgroundColor: 'var(--bg-secondary)', padding: '80px 0', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)', marginBottom: '80px' }}>
        <div className="container" style={{ maxWidth: '800px', position: 'relative' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span style={{ color: 'var(--color-emerald)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>FIELD VOICE LOGS</span>
            <h2 style={{ fontSize: '30px', color: 'var(--text-light)', fontWeight: 800, marginTop: '6px' }}>What Graduates Say</h2>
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

      {/* 7. IMAGE GALLERY & LIGHTBOX */}
      <section className="container" style={{ marginBottom: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span style={{ color: 'var(--color-emerald)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>FIELD ARCHIVE</span>
          <h2 style={{ fontSize: '32px', color: 'var(--text-light)', fontWeight: 800, marginTop: '8px' }}>Program Activity Gallery</h2>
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
