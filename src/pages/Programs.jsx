import { motion } from 'framer-motion';
import { Apple, GraduationCap, Cpu, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Programs() {
  const initiatives = [
    {
      title: "Nutrition Basket Initiative",
      desc: "Combating malnutrition in tuberculosis (TB) patients through direct supplementation of high-protein grains, pulses, millets, and daily cooking essentials.",
      icon: Apple,
      route: "/what-we-do/nutrition-basket",
      color: "emerald",
      stats: "500+ Patients Supported",
      video: "/WhatsApp Video 2026-06-24 at 01.16.44.mp4"
    },
    {
      title: "Anganwadi Training Initiative",
      desc: "Capacity building, growth-monitoring training, and educational guidance for rural sevikas, helpers, and early childhood teachers.",
      icon: GraduationCap,
      route: "/what-we-do/anganwadi-training",
      color: "emerald",
      stats: "1000+ Workers Certified",
      video: "/aganwadi.mp4"
    },
    {
      title: "AI Anganwadi Project",
      desc: "Developing and deploying localized tech frameworks including smart microcomputer boards, augmented learning apps, and brain development toys.",
      icon: Cpu,
      route: "/what-we-do/ai-anganwadi",
      color: "cyan",
      stats: "Interactive Tech Sandboxes",
      video: "/ai aganwadi.mp4"
    }
  ];

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <main style={{ minHeight: '100vh' }}>
      {/* Program Showcase Grid */}
      <section style={{
        backgroundImage: 'linear-gradient(rgba(10, 25, 12, 0.09), rgba(10, 25, 12, 0.09)), url("/valley_background.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        minHeight: '100vh',
        width: '100%',
        padding: '120px 0 80px 0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <style>{`
          .section-header {
            text-align: center;
            margin-bottom: 80px;
            position: relative;
            z-index: 5;
          }
          .initiatives-container {
            display: flex;
            flex-direction: column;
            gap: 60px;
            width: 100%;
            position: relative;
            z-index: 2;
          }
          .initiative-card {
            display: flex;
            width: 100%;
            min-height: 460px;
            background: rgba(255, 255, 255, 0.82);
            backdrop-filter: blur(24px);
            border: 1px solid rgba(46, 125, 50, 0.12);
            border-radius: 30px;
            overflow: hidden;
            box-shadow: 0 20px 40px rgba(31, 41, 55, 0.04), 0 1px 3px rgba(31, 41, 55, 0.01);
            position: relative;
            transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.6s ease;
          }
          .initiative-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 30px 60px rgba(46, 125, 50, 0.12);
            border-color: rgba(46, 125, 50, 0.25);
          }
          .initiative-card.even {
            flex-direction: row;
          }
          .initiative-card.odd {
            flex-direction: row-reverse;
          }
          .initiative-content {
            width: 50%;
            padding: 48px;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }
          .initiative-video-wrapper {
            width: 50%;
            position: relative;
            overflow: hidden;
          }
          .initiative-video {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.8s ease;
          }
          .initiative-card:hover .initiative-video {
            transform: scale(1.04);
          }
          .floating-node {
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            width: 56px;
            height: 56px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(10px);
            border: 2px solid var(--color-emerald);
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--color-emerald);
            box-shadow: 0 0 15px rgba(46, 125, 50, 0.25), inset 0 2px 4px rgba(255, 255, 255, 0.8);
            z-index: 10;
            animation: float-node 3s ease-in-out infinite, pulse-glow-node 2.5s infinite;
          }
          @keyframes float-node {
            0%, 100% {
              transform: translate(-50%, -50%) translateY(0);
            }
            50% {
              transform: translate(-50%, -50%) translateY(-6px);
            }
          }
          @keyframes pulse-glow-node {
            0%, 100% {
              box-shadow: 0 0 12px rgba(46, 125, 50, 0.2), inset 0 2px 4px rgba(255, 255, 255, 0.8);
            }
            50% {
              box-shadow: 0 0 22px rgba(46, 125, 50, 0.5), inset 0 2px 4px rgba(255, 255, 255, 0.8);
            }
          }
          @media (max-width: 1024px) {
            .initiative-card {
              flex-direction: column !important;
              min-height: auto;
            }
            .initiative-content {
              width: 100% !important;
              padding: 36px !important;
            }
            .initiative-video-wrapper {
              width: 100% !important;
              aspect-ratio: 16/9;
            }
            .floating-node {
              display: none;
            }
          }
          @media (max-width: 640px) {
            .initiative-content {
              padding: 24px !important;
            }
          }
        `}</style>

        <div className="section-header">
          <span style={{ color: '#ffffff', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em' }}>WHAT WE DO</span>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 54px)', fontWeight: 800, color: 'var(--text-light)', marginTop: '8px' }}>
            Our Focal <span className="gradient-text-tech">Initiatives</span>
          </h1>
          <p style={{ maxWidth: '700px', margin: '16px auto 0 auto', fontSize: '18px', color: '#ffffff' }}>
            Empowering communities through targeted nutritional support and technology-led cognitive training.
          </p>
        </div>

        <div className="container">
          <div className="initiatives-container">
            {initiatives.map((init, idx) => {
              const InitIcon = init.icon;
              return (
                <motion.div
                  key={idx}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  className={`initiative-card ${idx % 2 === 0 ? 'even' : 'odd'}`}
                >
                  {/* Left or Right Content Block */}
                  <div className="initiative-content">
                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '20px' }}>
                      <div style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '14px',
                        backgroundColor: init.color === 'emerald' ? 'rgba(16, 185, 129, 0.08)' : 'rgba(6, 182, 212, 0.08)',
                        border: init.color === 'emerald' ? '1px solid var(--border-emerald)' : '1px solid var(--border-cyan)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: init.color === 'emerald' ? 'var(--color-emerald)' : 'var(--color-cyan)',
                        flexShrink: 0
                      }}>
                        <InitIcon size={24} />
                      </div>
                      <span style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        color: init.color === 'emerald' ? 'var(--color-emerald)' : 'var(--color-cyan)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        backgroundColor: init.color === 'emerald' ? 'rgba(16, 185, 129, 0.05)' : 'rgba(6, 182, 212, 0.05)',
                        padding: '4px 10px',
                        borderRadius: 'var(--radius-full)',
                        display: 'inline-block'
                      }}>{init.stats}</span>
                    </div>

                    <h3 style={{ color: 'var(--text-light)', fontSize: '24px', fontWeight: 700, marginBottom: '14px' }}>{init.title}</h3>
                    <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '28px' }}>{init.desc}</p>
                    
                    <div>
                      <Link
                        to={init.route}
                        className={`btn ${init.color === 'emerald' ? 'btn-outline-emerald' : 'btn-outline-cyan'}`}
                        style={{ padding: '12px 28px', whiteSpace: 'nowrap', display: 'inline-flex', transition: 'var(--transition-smooth)' }}
                      >
                        Explore Initiative &nbsp; <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>

                  {/* Central Floating Icon Node */}
                  <div className="floating-node">
                    <InitIcon size={24} style={{ strokeWidth: 2 }} />
                  </div>

                  {/* Video Block */}
                  <div className="initiative-video-wrapper">
                    <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="initiative-video"
                    >
                      <source src={init.video} type="video/mp4" />
                    </video>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
