import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Heart, Eye, Award, Sparkles, Sliders, Globe, Activity, BookOpen, Users, GraduationCap, ChevronLeft, ChevronRight, Rocket, Cpu } from 'lucide-react';

function ValueCard({ title, desc, icon: Icon, delay }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });

    // Max 12 degrees tilt
    const tiltX = -((y - rect.height / 2) / (rect.height / 20));
    const tiltY = (x - rect.width / 2) / (rect.width / 20);
    setRotateX(tiltX);
    setRotateY(tiltY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const finalRotateY = isHovered ? 180 - rotateY : rotateY;
  const finalRotateX = isHovered ? -rotateX : rotateX;

  return (
    <motion.div
      initial={{ opacity: 0, y: 55 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: delay, ease: [0.16, 1, 0.3, 1] }}
      className="flip-card-container"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '1000px',
        width: '100%',
        height: '320px',
        cursor: 'pointer',
        position: 'relative',
        zIndex: isHovered ? 10 : 1
      }}
    >
      <div 
        className="flip-card-inner"
        style={{
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          position: 'relative',
          transform: `rotateX(${finalRotateX}deg) rotateY(${finalRotateY}deg)`
        }}
      >
        {/* Front Side */}
        <div 
          className="flip-card-front glass-panel" 
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            backfaceVisibility: 'hidden',
            borderRadius: 'var(--radius-lg)',
            padding: '30px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-light)',
            boxShadow: 'var(--shadow-sm)',
            transformStyle: 'preserve-3d',
            overflow: 'hidden'
          }}
        >
          {/* Spotlight Shine */}
          <div 
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: `radial-gradient(circle 180px at ${mousePos.x}px ${mousePos.y}px, rgba(46, 125, 50, 0.08), transparent 80%)`,
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Border Glow Beam */}
          <div 
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              borderRadius: 'var(--radius-lg)',
              padding: '1px',
              background: `radial-gradient(circle 130px at ${mousePos.x}px ${mousePos.y}px, var(--color-emerald), transparent 60%)`,
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              MaskComposite: 'exclude',
              pointerEvents: 'none',
              zIndex: 3,
              opacity: isHovered ? 0 : 0.6,
              transition: 'opacity 0.4s ease'
            }}
          />

          <div style={{ 
            width: '48px', 
            height: '48px', 
            borderRadius: '50%', 
            backgroundColor: 'rgba(255,255,255,0.03)', 
            border: '1px solid var(--border-light)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            color: 'var(--color-emerald)', 
            margin: '0 auto 20px auto',
            transform: 'translateZ(40px)',
            transition: 'transform 0.3s ease',
            boxShadow: '0 4px 12px rgba(46, 125, 50, 0.05)'
          }}>
            <Icon size={20} />
          </div>
          <h4 style={{ color: 'var(--text-light)', fontSize: '18px', fontWeight: 700, marginBottom: '10px', transform: 'translateZ(25px)' }}>{title}</h4>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, transform: 'translateZ(15px)' }}>{desc}</p>
        </div>

        {/* Back Side */}
        <div 
          className="flip-card-back glass-panel" 
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            borderRadius: 'var(--radius-lg)',
            padding: '30px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            background: 'linear-gradient(135deg, rgba(46, 125, 50, 0.08) 0%, rgba(102, 187, 106, 0.15) 100%), var(--bg-card)',
            border: '2px solid var(--color-emerald)',
            boxShadow: '0 12px 30px rgba(46, 125, 50, 0.18)',
            transformStyle: 'preserve-3d',
            overflow: 'hidden'
          }}
        >
          <div className="card-back-decor-1" />
          <div className="card-back-decor-2" />
          <div className="card-back-border-glow" />

          {/* Spotlight Shine on the back */}
          <div 
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: `radial-gradient(circle 180px at ${mousePos.x}px ${mousePos.y}px, rgba(102, 187, 106, 0.15), transparent 80%)`,
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Border Glow Beam on the back */}
          <div 
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              borderRadius: 'var(--radius-lg)',
              padding: '1px',
              background: `radial-gradient(circle 130px at ${mousePos.x}px ${mousePos.y}px, var(--color-cyan), transparent 60%)`,
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              MaskComposite: 'exclude',
              pointerEvents: 'none',
              zIndex: 3,
              opacity: isHovered ? 0.7 : 0,
              transition: 'opacity 0.4s ease'
            }}
          />
          
          <div style={{ 
            width: '56px', 
            height: '56px', 
            borderRadius: '50%', 
            background: 'var(--gradient-primary)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            color: '#FFFFFF', 
            marginBottom: '16px',
            boxShadow: '0 6px 16px rgba(46, 125, 50, 0.25)',
            position: 'relative',
            zIndex: 2,
            transform: 'translateZ(50px)'
          }}>
            <Icon size={24} />
          </div>
          <h4 style={{ color: 'var(--text-light)', fontSize: '20px', fontWeight: 800, marginBottom: '8px', position: 'relative', zIndex: 2, transform: 'translateZ(30px)' }}>{title}</h4>
          <p style={{ fontSize: '13.5px', color: '#1F2937', fontWeight: 500, lineHeight: 1.6, position: 'relative', zIndex: 2, transform: 'translateZ(20px)' }}>{desc}</p>
        </div>
      </div>
    </motion.div>
  );
}


function MilestoneCard({ year, title, text, index }) {
  const isEven = index % 2 === 0;
  const [isCardHovered, setIsCardHovered] = useState(false);
  
  // Map images to years
  const imagesByYear = {
    "2023": "/vegbasket.jpg",
    "2024": "/training.png",
    "2025": "/classroom.png",
    "2026": "/family.png"
  };

  // Map icons to years
  const iconsByYear = {
    "2023": Rocket,
    "2024": Users,
    "2025": Cpu,
    "2026": Globe
  };

  const imgUrl = imagesByYear[year] || "/vegbasket.jpg";
  const IconComponent = iconsByYear[year] || Rocket;

  // Framer Motion scroll animation variants for the card
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      x: isEven ? -60 : 60,
      y: 20
    },
    visible: { 
      opacity: 1, 
      x: 0,
      y: 0,
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1] 
      }
    }
  };

  // Variants for outside year sliding + fade
  const yearVariantsRight = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }
    }
  };

  const yearVariantsLeft = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }
    }
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      position: 'relative',
      marginBottom: '40px'
    }} className="timeline-row">
      
      {/* Year Badge (Icon Center Element) */}
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="timeline-badge-new"
        style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          backgroundColor: '#ffffff',
          border: isCardHovered ? '2px solid var(--color-cyan)' : '2px solid var(--color-emerald)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2,
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          boxShadow: isCardHovered 
            ? '0 0 25px rgba(6, 182, 212, 0.6)' 
            : '0 0 15px rgba(46, 125, 50, 0.2)',
          transition: 'all 0.3s ease'
        }}
      >
        <motion.div
          animate={{ 
            boxShadow: isCardHovered 
              ? [
                  '0 0 15px rgba(6, 182, 212, 0.3)',
                  '0 0 25px rgba(6, 182, 212, 0.7)',
                  '0 0 15px rgba(6, 182, 212, 0.3)'
                ]
              : [
                  '0 0 10px rgba(46, 125, 50, 0.1)',
                  '0 0 20px rgba(46, 125, 50, 0.4)',
                  '0 0 10px rgba(46, 125, 50, 0.1)'
                ]
          }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '100%',
            borderRadius: '50%'
          }}
        >
          <IconComponent 
            size={22} 
            style={{ 
              color: isCardHovered ? 'var(--color-cyan)' : '#2E7D32',
              filter: isCardHovered 
                ? 'drop-shadow(0 0 6px rgba(6, 182, 212, 0.5))' 
                : 'drop-shadow(0 0 4px rgba(46, 125, 50, 0.3))',
              transition: 'all 0.3s ease'
            }} 
          />
        </motion.div>
      </motion.div>

      {isEven ? (
        <>
          {/* Card (Left Side) */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="timeline-left-new"
            style={{ width: '44%' }}
          >
            <div 
              className="timeline-card glass-panel-premium"
              onMouseEnter={() => setIsCardHovered(true)}
              onMouseLeave={() => setIsCardHovered(false)}
            >
              <div className="timeline-year-mobile">
                {year}
              </div>
              
              {/* Image with subtle floating animation */}
              <motion.div 
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                style={{ width: '100%', height: '140px', borderRadius: '16px', overflow: 'hidden', marginBottom: '16px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}
              >
                <img src={imgUrl} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </motion.div>

              <h4 style={{ color: 'var(--text-light)', fontSize: '18px', fontWeight: 800, marginBottom: '8px' }}>{title}</h4>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{text}</p>
            </div>
          </motion.div>
          
          {/* Right Side Year / Connector */}
          <motion.div
            variants={yearVariantsRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="timeline-year-container-right"
            style={{
              width: '44%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-start',
              gap: '12px'
            }}
          >
            {/* Animated dotted connector drawing left-to-right */}
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
              style={{
                borderBottom: '2px dotted rgba(46, 125, 50, 0.4)',
                height: '1px'
              }}
            />

            {/* Green Dot */}
            <div style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: '#2E7D32',
              flexShrink: 0
            }} />

            {/* Year Typography */}
            <span style={{
              fontSize: '32px',
              fontWeight: 700,
              color: '#2E7D32',
              letterSpacing: '1px',
              lineHeight: 1
            }}>
              {year}
            </span>
          </motion.div>
        </>
      ) : (
        <>
          {/* Left Side Year / Connector */}
          <motion.div
            variants={yearVariantsLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="timeline-year-container-left"
            style={{
              width: '44%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: '12px'
            }}
          >
            {/* Year Typography */}
            <span style={{
              fontSize: '32px',
              fontWeight: 700,
              color: '#2E7D32',
              letterSpacing: '1px',
              lineHeight: 1
            }}>
              {year}
            </span>

            {/* Green Dot */}
            <div style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: '#2E7D32',
              flexShrink: 0
            }} />

            {/* Animated dotted connector drawing right-to-left */}
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
              style={{
                borderBottom: '2px dotted rgba(46, 125, 50, 0.4)',
                height: '1px'
              }}
            />
          </motion.div>

          {/* Card (Right Side) */}
          <motion.div 
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="timeline-right-new"
            style={{ width: '44%' }}
          >
            <div 
              className="timeline-card glass-panel-premium"
              onMouseEnter={() => setIsCardHovered(true)}
              onMouseLeave={() => setIsCardHovered(false)}
            >
              <div className="timeline-year-mobile">
                {year}
              </div>

              {/* Image with subtle floating animation */}
              <motion.div 
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.5 }}
                style={{ width: '100%', height: '140px', borderRadius: '16px', overflow: 'hidden', marginBottom: '16px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}
              >
                <img src={imgUrl} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </motion.div>

              <h4 style={{ color: 'var(--text-light)', fontSize: '18px', fontWeight: 800, marginBottom: '8px' }}>{title}</h4>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{text}</p>
            </div>
          </motion.div>
        </>
      )}

    </div>
  );
}

export default function About() {
  const [baskets, setBaskets] = useState(30);
  const [centers, setCenters] = useState(3);
  const [region, setRegion] = useState('jajpur');

  const regionModifiers = {
    jajpur: { reachCoeff: 1.2, nutritionWeight: 0.98, cognitiveWeight: 0.90 },
    parjang: { reachCoeff: 1.0, nutritionWeight: 0.92, cognitiveWeight: 0.98 },
    Keonjhar: { reachCoeff: 0.9, nutritionWeight: 0.95, cognitiveWeight: 0.95 }
  };

  const currentMod = regionModifiers[region] || { reachCoeff: 1.0, nutritionWeight: 0.95, cognitiveWeight: 0.95 };

  const reach = Math.round((baskets * 6 + centers * 85) * currentMod.reachCoeff);
  const compliance = baskets > 0 
    ? Math.min(99, Math.round(80 + (baskets * 0.22) * currentMod.nutritionWeight)) 
    : 0;
  const cognitiveBoost = centers > 0 
    ? Math.min(38, Math.round((10 + centers * 2.8) * currentMod.cognitiveWeight)) 
    : 0;
  const caregiversTrained = centers * 3;

  const [slideIndex, setSlideIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const slides = [
    {
      id: "01",
      heading: "Our Story",
      paragraph: "NutriNova was born out of a realization that traditional healthcare and early childhood assistance are often siloed. While medical programs exist, nutrition is sometimes ignored; while schools are built, modern teaching methodologies are rarely integrated. By treating child development and nutrition as a unified engineering problem, we design solutions that are scalable, verifiable, and community-driven.",
      icon: BookOpen,
      img: "/valley_background.png"
    },
    {
      id: "02",
      heading: "Our Mission",
      paragraph: "Strengthening early nutrition, local capacities, and cognitive education through scalable technological solutions. We focus on enabling Anganwadi workers, empowering caregivers with pediatric diagnostics, and delivering clean, scientifically balanced supplemental food to vulnerable cohorts.",
      icon: Target,
      img: "/school.jpg"
    },
    {
      id: "03",
      heading: "Our Vision",
      paragraph: "Building healthier, smarter, and self-sustaining community structures across rural and suburban sectors. We envision a future where digital smartboards, voice translation AI, and nutritional logistics are standard across every Anganwadi, eradicating preventable developmental delays.",
      icon: Eye,
      img: "/family.png"
    }
  ];

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovered, slides.length]);

  const values = [
    { title: "Innovation", desc: "Using AI, augmented reality, and edge computing to redefine child pedagogy and field monitoring.", icon: Sparkles },
    { title: "Inclusion", desc: "Ensuring high-protein supplements and smart education tools reach under-served communities.", icon: Heart },
    { title: "Sustainability", desc: "Building capacity so community workers and local teachers can sustain and grow these frameworks.", icon: Award },
    { title: "Community Impact", desc: "Prioritizing actual field-verified weight gain, treatment compliance, and literacy scores.", icon: Target }
  ];

  const milestones = [
    { year: "2023", title: "Inception & First Pilot", text: "NutriNova founded. Launched Nutrition Basket Program for 50 TB patients in rural jajpur." },
    { year: "2024", title: "Caregiver Training", text: "Introduced government-approved Anganwadi capacity training. Mentored 300+ local sevikas." },
    { year: "2025", title: "AI Smart Boards", text: "Partnered with technical institutes to build and deploy micro-displays and AR cards in 25 centers." },
    { year: "2026", title: "Statewide Expansion", text: "Scaling operations to serve over 1,000 workers and thousands of children across Odisha." }
  ];

  return (
    <main style={{ minHeight: '100vh', paddingBottom: '80px' }}>
      {/* SECTION 1 — ABOUT HERO (100vh) */}
      <section 
        style={{
          position: 'relative',
          backgroundImage: 'linear-gradient(rgba(15, 23, 42, 0.12), rgba(15, 23, 42, 0.12)), url("/soil.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          zIndex: 1
        }}
      >
        <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <span style={{ 
            color: '#FFFFFF', 
            fontSize: '14px', 
            fontWeight: 700, 
            textTransform: 'uppercase', 
            letterSpacing: '0.2em',
            display: 'block',
            marginBottom: '16px',
            textShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            WHO WE ARE
          </span>
          <h1 style={{ 
            fontSize: 'clamp(36px, 6vw, 64px)', 
            fontWeight: 900, 
            color: '#FFFFFF', 
            margin: '0 0 24px 0',
            lineHeight: 1.1,
            textShadow: '0 2px 8px rgba(0,0,0,0.15)'
          }}>
            Empowering Through <span style={{ color: '#3BA54A' }}>Innovation</span>
          </h1>
          <p style={{ 
            maxWidth: '750px', 
            margin: '0 auto', 
            fontSize: 'clamp(16px, 2.5vw, 20px)', 
            color: '#FFFFFF',
            lineHeight: 1.6,
            fontWeight: 500,
            textShadow: '0 2px 6px rgba(0,0,0,0.1)'
          }}>
            NutriNova fuses data science, augmented reality, and supplemental nutrition to drive sustainable community growth.
          </p>
        </div>
      </section>

      {/* SECTION 2 — ABOUT CONTENT (Auto Swiper) */}
      <section style={{ 
        backgroundColor: '#F8FAF7', 
        padding: '100px 0', 
        borderTop: '1px solid rgba(0, 0, 0, 0.04)',
        position: 'relative'
      }}>
        <style>{`
          .swiper-card {
            background: #ffffff;
            border-radius: 32px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.03), 0 1px 3px rgba(0,0,0,0.01);
            border: 1px solid rgba(0,0,0,0.04);
            padding: 48px;
            display: flex;
            gap: 48px;
            align-items: center;
            position: relative;
            min-height: 420px;
            overflow: visible;
          }
          .swiper-image-container {
            width: 50%;
            height: 320px;
            border-radius: 20px;
            overflow: hidden;
            position: relative;
            box-shadow: 0 8px 24px rgba(0,0,0,0.05);
            flex-shrink: 0;
          }
          .swiper-content-container {
            width: 50%;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }
          .swiper-index {
            font-size: 13px;
            font-weight: 800;
            color: #94a3b8;
            letter-spacing: 0.1em;
            margin-bottom: 8px;
          }
          .swiper-heading {
            font-size: 32px;
            font-weight: 800;
            color: #1B1F23;
            margin: 8px 0 16px 0;
            letter-spacing: -0.02em;
          }
          .swiper-paragraph {
            font-size: 15px;
            line-height: 1.7;
            color: #5F6C7B;
            margin: 0;
          }
          .swiper-icon-wrapper {
            width: 52px;
            height: 52px;
            border-radius: 14px;
            background: #DCEFD9;
            color: #3BA54A;
            display: flex;
            align-items: center;
            justifyContent: center;
            margin-bottom: 16px;
            box-shadow: 0 4px 12px rgba(59, 165, 74, 0.15);
          }
          .swiper-bottom-nav {
            display: flex;
            justify-content: center;
            gap: 16px;
            margin-top: 40px;
            flex-wrap: wrap;
          }
          .swiper-nav-pill {
            position: relative;
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 12px 24px;
            border-radius: 99px;
            border: 1px solid rgba(0,0,0,0.05);
            background: rgba(255, 255, 255, 0.9);
            color: #5F6C7B;
            font-size: 13px;
            font-weight: 700;
            cursor: pointer;
            overflow: hidden;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 4px 10px rgba(0,0,0,0.02);
          }
          .swiper-nav-pill span, .swiper-nav-pill svg {
            position: relative;
            z-index: 2;
          }
          .swiper-nav-pill.active {
            color: #ffffff;
            border-color: transparent;
          }
          .active-pill-bg {
            position: absolute;
            inset: 0;
            background: #3BA54A;
            border-radius: 99px;
            z-index: 1;
            box-shadow: 0 4px 12px rgba(59, 165, 74, 0.25);
          }
          .swiper-arrow-btn {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 56px;
            height: 56px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.4);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid rgba(16, 185, 129, 0.2);
            color: #1B1F23;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 10;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          }
          .swiper-arrow-btn:hover {
            background: rgba(255, 255, 255, 0.8);
            transform: translateY(-50%) scale(1.1);
            box-shadow: 0 0 15px rgba(59, 165, 74, 0.25);
            border-color: rgba(59, 165, 74, 0.4);
            color: #3BA54A;
          }
          .prev-btn { left: -28px; display: flex; }
          .next-btn { right: -28px; display: flex; }
          .swiper-arrows-row { display: none; }

          @media (max-width: 900px) {
            .swiper-card {
              flex-direction: column !important;
              padding: 24px;
              gap: 24px;
            }
            .swiper-image-container {
              width: 100% !important;
              height: 220px !important;
            }
            .swiper-content-container {
              width: 100% !important;
            }
            .prev-btn, .next-btn { display: none !important; }
            .swiper-arrows-row {
              display: flex !important;
              justify-content: center;
              gap: 16px;
              margin-top: 24px;
            }
            .swiper-arrow-btn {
              position: static;
              transform: none;
              width: 48px;
              height: 48px;
            }
            .swiper-arrow-btn:hover {
              transform: scale(1.05);
            }
          }
        `}</style>

        <div className="container" style={{ position: 'relative' }}>
          
          {/* Large Premium Card */}
          <div 
            className="swiper-card"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Left Image (50%) */}
            <div className="swiper-image-container">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={slideIndex}
                  src={slides[slideIndex].img} 
                  alt={slides[slideIndex].heading}
                  initial={{ scale: 1.08, opacity: 0 }}
                  animate={{ scale: 1.0, opacity: 1 }}
                  exit={{ scale: 0.96, opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </AnimatePresence>
            </div>

            {/* Right Content (50%) */}
            <div className="swiper-content-container">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slideIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  style={{ display: 'flex', flexDirection: 'column' }}
                >
                  {/* Icon */}
                  <div className="swiper-icon-wrapper">
                    {(() => {
                      const Icon = slides[slideIndex].icon;
                      return <Icon size={24} />;
                    })()}
                  </div>

                  {/* Index */}
                  <div className="swiper-index">{slides[slideIndex].id} / 03</div>

                  {/* Heading */}
                  <h3 className="swiper-heading">{slides[slideIndex].heading}</h3>

                  {/* Paragraph */}
                  <p className="swiper-paragraph">{slides[slideIndex].paragraph}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Desktop Navigation Floating Arrows */}
            <button 
              onClick={() => setSlideIndex(prev => (prev - 1 + slides.length) % slides.length)}
              className="swiper-arrow-btn prev-btn"
              aria-label="Previous slide"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => setSlideIndex(prev => (prev + 1) % slides.length)}
              className="swiper-arrow-btn next-btn"
              aria-label="Next slide"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Mobile Navigation Arrows Row */}
          <div className="swiper-arrows-row">
            <button 
              onClick={() => setSlideIndex(prev => (prev - 1 + slides.length) % slides.length)}
              className="swiper-arrow-btn"
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={() => setSlideIndex(prev => (prev + 1) % slides.length)}
              className="swiper-arrow-btn"
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Bottom Segment Navigation Indicators */}
          <div className="swiper-bottom-nav">
            {slides.map((slide, idx) => {
              const Icon = slide.icon;
              const isActive = idx === slideIndex;
              return (
                <button
                  key={slide.id}
                  onClick={() => setSlideIndex(idx)}
                  className={`swiper-nav-pill ${isActive ? 'active' : ''}`}
                >
                  <Icon size={16} />
                  <span>{slide.heading}</span>
                  {isActive && (
                    <motion.div 
                      layoutId="activeNavBackground"
                      className="active-pill-bg"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

        </div>
      </section>

      {/* Core Values */}
      <section style={{
        backgroundColor: 'var(--bg-secondary)',
        padding: '80px 0',
        borderTop: '1px solid var(--border-light)',
        borderBottom: '1px solid var(--border-light)',
        marginBottom: '80px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle Animated Background Blobs */}
        <div className="values-section-bg">
          <div className="bg-blob bg-blob-1" />
          <div className="bg-blob bg-blob-2" />
          <div className="bg-blob bg-blob-3" />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <span style={{ color: 'var(--color-emerald)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>OUR GUIDING PRINCIPLES</span>
            <h2 style={{ color: 'var(--text-light)', fontSize: '32px', fontWeight: 800, marginTop: '8px' }}>Values We Stand By</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', position: 'relative', zIndex: 1 }} className="values-grid">
            <style>{`
              .flip-card-container {
                perspective: 1000px;
              }
              .flip-card-container:nth-child(1) {
                animation: float-y-0 5s ease-in-out infinite alternate;
              }
              .flip-card-container:nth-child(2) {
                animation: float-y-1 6s ease-in-out infinite alternate;
              }
              .flip-card-container:nth-child(3) {
                animation: float-y-2 5.5s ease-in-out infinite alternate;
              }
              .flip-card-container:nth-child(4) {
                animation: float-y-3 5.8s ease-in-out infinite alternate;
              }

              @keyframes float-y-0 {
                0% { transform: translateY(0px); }
                100% { transform: translateY(-6px); }
              }
              @keyframes float-y-1 {
                0% { transform: translateY(0px); }
                100% { transform: translateY(-8px); }
              }
              @keyframes float-y-2 {
                0% { transform: translateY(0px); }
                100% { transform: translateY(-5px); }
              }
              @keyframes float-y-3 {
                0% { transform: translateY(0px); }
                100% { transform: translateY(-7px); }
              }

              .card-back-decor-1 {
                position: absolute;
                top: -20px;
                right: -20px;
                width: 80px;
                height: 80px;
                border-radius: 50%;
                background: radial-gradient(circle, rgba(102, 187, 106, 0.18) 0%, transparent 70%);
                pointer-events: none;
                z-index: 1;
              }
              .card-back-decor-2 {
                position: absolute;
                bottom: -30px;
                left: -30px;
                width: 120px;
                height: 120px;
                border-radius: 50%;
                background: radial-gradient(circle, rgba(46, 125, 50, 0.12) 0%, transparent 70%);
                pointer-events: none;
                z-index: 1;
              }
              .card-back-border-glow {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                border: 2px solid transparent;
                border-radius: var(--radius-lg);
                background: linear-gradient(135deg, var(--color-emerald), var(--color-cyan)) border-box;
                -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
                -webkit-mask-composite: destination-out;
                mask-composite: exclude;
                opacity: 0.5;
                pointer-events: none;
                z-index: 3;
              }
              
              /* Background Animated Blobs */
              .values-section-bg {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                overflow: hidden;
                pointer-events: none;
                z-index: 0;
              }
              .bg-blob {
                position: absolute;
                border-radius: 50%;
                filter: blur(80px);
                opacity: 0.12;
                animation: pulse-blob 12s infinite alternate;
              }
              .bg-blob-1 {
                width: 350px;
                height: 350px;
                background: var(--color-emerald);
                top: -10%;
                left: -10%;
              }
              .bg-blob-2 {
                width: 450px;
                height: 450px;
                background: var(--color-cyan);
                bottom: -15%;
                right: -10%;
                animation-delay: 3s;
              }
              .bg-blob-3 {
                width: 280px;
                height: 280px;
                background: var(--color-indigo);
                top: 40%;
                left: 45%;
                animation-delay: 6s;
              }
              @keyframes pulse-blob {
                0% { transform: scale(1) translate(0, 0); }
                100% { transform: scale(1.25) translate(30px, -20px); }
              }

              @media (max-width: 1024px) {
                .values-grid { grid-template-columns: repeat(2, 1fr) !important; }
              }
              @media (max-width: 520px) {
                .values-grid { grid-template-columns: 1fr !important; }
              }
            `}</style>
            {values.map((val, idx) => (
              <ValueCard 
                key={idx} 
                title={val.title} 
                desc={val.desc} 
                icon={val.icon} 
                delay={idx * 0.15} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Social Impact Simulator Section */}
      <section style={{
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.12)), url("/bg.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '80px 0',
        marginBottom: '80px',
        position: 'relative'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span style={{ color: 'var(--color-emerald)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>INTERACTIVE PLANNER</span>
            <h2 style={{ color: 'var(--text-light)', fontSize: '32px', fontWeight: 800, marginTop: '8px' }}>Social Impact Simulator</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '600px', margin: '10px auto 0 auto' }}>
              Adjust the sliders to allocate resources and see the projected live social impact across local districts.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            gap: '40px',
            alignItems: 'start'
          }} className="simulator-layout">
            <style>{`
              .simulator-layout {
                display: grid !important;
              }
              @media (max-width: 991px) {
                .simulator-layout {
                  grid-template-columns: 1fr !important;
                  gap: 30px !important;
                }
              }
              .slider-group {
                margin-bottom: 28px;
              }
              .slider-label-row {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 10px;
              }
              .custom-slider {
                width: 100%;
                height: 6px;
                border-radius: 3px;
                outline: none;
                -webkit-appearance: none;
                background: var(--border-medium);
                cursor: pointer;
              }
              .custom-slider::-webkit-slider-thumb {
                -webkit-appearance: none;
                width: 18px;
                height: 18px;
                border-radius: 50%;
                background: var(--gradient-primary);
                box-shadow: var(--shadow-glow);
                cursor: pointer;
                transition: transform 0.1s ease;
              }
              .custom-slider::-webkit-slider-thumb:hover {
                transform: scale(1.2);
              }
              .region-btn {
                padding: 10px 20px;
                font-size: 14px;
                font-weight: 600;
                border-radius: var(--radius-full);
                border: 1px solid var(--border-light);
                background: var(--bg-card);
                color: var(--text-secondary);
                cursor: pointer;
                transition: var(--transition-smooth);
              }
              .region-btn.active {
                background: var(--gradient-primary);
                color: var(--text-bright);
                border-color: transparent;
                box-shadow: var(--shadow-glow);
              }
              .region-btn:hover:not(.active) {
                background: var(--bg-secondary);
                border-color: var(--border-medium);
                color: var(--text-primary);
              }
              .metric-card {
                display: flex;
                gap: 16px;
                align-items: center;
                padding: 20px;
                border-radius: var(--radius-lg);
                transition: var(--transition-smooth);
              }
              .metric-card:hover {
                transform: translateY(-2px);
                border-color: var(--border-medium);
              }
            `}</style>

            {/* Left Panel: Inputs */}
            <div className="glass-panel" style={{ padding: '32px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid var(--border-light)', paddingBottom: '16px' }}>
                <Sliders size={20} style={{ color: 'var(--color-emerald)' }} />
                <h3 style={{ color: 'var(--text-light)', fontSize: '20px', fontWeight: 700 }}>Allocation Controls</h3>
              </div>

              {/* Slider 1 */}
              <div className="slider-group">
                <div className="slider-label-row">
                  <span style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: 600 }}>Nutrition Baskets Funded</span>
                  <span className="gradient-text" style={{ fontSize: '18px', fontWeight: 800 }}>{baskets} Baskets</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={baskets} 
                  onChange={(e) => setBaskets(Number(e.target.value))} 
                  className="custom-slider"
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-muted)', marginTop: '6px' }}>
                  <span>0 Baskets</span>
                  <span>100 Baskets</span>
                </div>
              </div>

              {/* Slider 2 */}
              <div className="slider-group">
                <div className="slider-label-row">
                  <span style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: 600 }}>AI Anganwadis Supported</span>
                  <span className="gradient-text" style={{ fontSize: '18px', fontWeight: 800 }}>{centers} Centers</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="10" 
                  value={centers} 
                  onChange={(e) => setCenters(Number(e.target.value))} 
                  className="custom-slider"
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-muted)', marginTop: '6px' }}>
                  <span>0 Centers</span>
                  <span>10 Centers</span>
                </div>
              </div>

              {/* Region Selection */}
              <div style={{ marginTop: '30px' }}>
                <h4 style={{ color: 'var(--text-primary)', fontSize: '15px', fontWeight: 600, marginBottom: '12px' }}>Target Region / District</h4>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button 
                    className={`region-btn ${region === 'jajpur' ? 'active' : ''}`}
                    onClick={() => setRegion('jajpur')}
                  >
                    Balangir
                  </button>
                  <button 
                    className={`region-btn ${region === 'parjang' ? 'active' : ''}`}
                    onClick={() => setRegion('parjang')}
                  >
                    kalahandi
                  </button>
                  <button 
                    className={`region-btn ${region === 'Keonjhar' ? 'active' : ''}`}
                    onClick={() => setRegion('Keonjhar')}
                  >
                    Keonjhar
                  </button>
                </div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '10px' }}>
                  * Regional stats adjust compliance weight and educational reach coefficients based on demographic density.
                </p>
              </div>
            </div>

            {/* Right Panel: Projected Outcomes */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Metric 1: Reach */}
              <div className="glass-panel metric-card" style={{ borderColor: reach > 150 ? 'var(--border-emerald)' : 'var(--border-light)' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-emerald)' }}>
                  <Users size={24} />
                </div>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Community Members Reached</span>
                  <h3 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-light)', marginTop: '2px' }}>
                    {reach.toLocaleString()} <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-secondary)' }}>people</span>
                  </h3>
                </div>
              </div>

              {/* Metric 2: Compliance */}
              <div className="glass-panel metric-card" style={{ borderColor: compliance > 90 ? 'var(--border-emerald)' : 'var(--border-light)' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(6, 182, 212, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-cyan)' }}>
                  <Activity size={24} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', width: '100%' }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>TB Recovery/Treatment Compliance</span>
                    <span style={{ fontSize: '16px', fontWeight: 800, color: 'var(--color-cyan)', marginLeft: 'auto' }}>{compliance}%</span>
                  </div>
                  <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: '3px', marginTop: '8px', overflow: 'hidden' }}>
                    <div style={{ width: `${compliance}%`, height: '100%', backgroundColor: 'var(--color-cyan)', borderRadius: '3px', transition: 'width 0.4s ease-out' }} />
                  </div>
                </div>
              </div>

              {/* Metric 3: Cognitive Boost */}
              <div className="glass-panel metric-card" style={{ borderColor: cognitiveBoost > 25 ? 'var(--border-cyan)' : 'var(--border-light)' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-indigo)' }}>
                  <BookOpen size={24} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', width: '100%' }}>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Early Childhood Cognitive Growth</span>
                    <span style={{ fontSize: '16px', fontWeight: 800, color: 'var(--color-indigo)', marginLeft: 'auto' }}>+{cognitiveBoost}%</span>
                  </div>
                  <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: '3px', marginTop: '8px', overflow: 'hidden' }}>
                    <div style={{ width: `${cognitiveBoost}%`, height: '100%', backgroundColor: 'var(--color-indigo)', borderRadius: '3px', transition: 'width 0.4s ease-out' }} />
                  </div>
                </div>
              </div>

              {/* Metric 4: Caregivers Trained */}
              <div className="glass-panel metric-card" style={{ borderColor: caregiversTrained > 15 ? 'var(--border-emerald)' : 'var(--border-light)' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-emerald)' }}>
                  <GraduationCap size={24} />
                </div>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Local Anganwadi Teachers Trained</span>
                  <h3 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-light)', marginTop: '2px' }}>
                    {caregiversTrained} <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-secondary)' }}>workers</span>
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '100px 0',
        backgroundColor: 'var(--bg-primary)'
      }} className="timeline-section-wrapper">
        
        {/* Subtle Animated Background Blobs */}
        <div className="values-section-bg">
          <div className="bg-blob bg-blob-1" style={{ background: 'var(--color-emerald)', opacity: 0.08, top: '10%', left: '-20%' }} />
          <div className="bg-blob bg-blob-2" style={{ background: 'var(--color-cyan)', opacity: 0.08, bottom: '10%', right: '-20%' }} />
          <div className="bg-blob bg-blob-3" style={{ background: 'var(--color-indigo)', opacity: 0.06, top: '40%', left: '30%' }} />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span style={{ color: 'var(--color-emerald)', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>ORGANIZATION CHRONOLOGY</span>
            <h2 style={{ color: 'var(--text-light)', fontSize: '32px', fontWeight: 800, marginTop: '8px' }}>Milestones & Achievements</h2>
          </div>

          <div className="timeline-container" style={{ maxWidth: '900px', margin: '0 auto', position: 'relative' }}>
            {/* Background Style Overrides for Timeline */}
            <style>{`
              .glass-panel-premium {
                background: var(--bg-card);
                backdrop-filter: blur(16px);
                -webkit-backdrop-filter: blur(16px);
                border: 1px solid var(--border-light);
                border-radius: 28px;
                padding: 24px;
                transition: var(--transition-smooth);
                box-shadow: 0 8px 32px rgba(31, 41, 55, 0.05);
                position: relative;
                overflow: hidden;
              }
              .glass-panel-premium::after {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                border-radius: 28px;
                border: 2px solid transparent;
                background: linear-gradient(135deg, var(--color-emerald), var(--color-cyan)) border-box;
                -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
                -webkit-mask-composite: destination-out;
                mask-composite: exclude;
                opacity: 0;
                transition: opacity 0.4s ease;
                pointer-events: none;
              }
              .glass-panel-premium:hover {
                transform: translateY(-8px) scale(1.02);
                box-shadow: 0 20px 40px rgba(46, 125, 50, 0.12);
                border-color: transparent;
              }
              .glass-panel-premium:hover::after {
                opacity: 0.8;
              }

              .timeline-year-mobile {
                display: none;
              }
              .timeline-year-container-left,
              .timeline-year-container-right {
                display: flex;
              }

              @media (max-width: 768px) {
                .timeline-row {
                  flex-direction: column !important;
                  align-items: flex-start !important;
                  padding-left: 60px !important;
                  margin-bottom: 30px !important;
                }
                .timeline-left-new, .timeline-right-new {
                  width: 100% !important;
                }
                .timeline-badge-new {
                  left: 30px !important;
                  transform: translateX(-50%) !important;
                  width: 44px !important;
                  height: 44px !important;
                  font-size: 13px !important;
                }
                .desktop-spacer {
                  display: none !important;
                }
                .timeline-line-bg, .timeline-line-active {
                  left: 30px !important;
                }
                .timeline-year-container-left,
                .timeline-year-container-right {
                  display: none !important;
                }
                .timeline-year-mobile {
                  display: block !important;
                  font-size: 20px !important;
                  font-weight: 700 !important;
                  color: #2E7D32 !important;
                  margin-bottom: 8px !important;
                }
              }
            `}</style>

            {/* Static background center line */}
            <div style={{
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              top: 0,
              bottom: 0,
              width: '4px',
              backgroundColor: 'rgba(46, 125, 50, 0.08)',
              borderRadius: '2px',
              zIndex: 1
            }} className="timeline-line-bg" />
            
            {/* Flowing animated scroll line */}
            <motion.div
              className="timeline-line-active"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 2.0, ease: "easeInOut" }}
              style={{
                position: 'absolute',
                left: '50%',
                transform: 'translateX(-50%)',
                top: 0,
                bottom: 0,
                width: '4px',
                background: 'linear-gradient(to bottom, var(--color-emerald) 0%, var(--color-cyan) 50%, var(--color-indigo) 100%)',
                borderRadius: '2px',
                originY: 0,
                zIndex: 1
              }}
            />
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative', zIndex: 2 }}>
              {milestones.map((m, idx) => (
                <MilestoneCard 
                  key={idx} 
                  year={m.year} 
                  title={m.title} 
                  text={m.text} 
                  index={idx} 
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
