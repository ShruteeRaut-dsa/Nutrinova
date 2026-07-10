export default function Partners() {
  const partners = [
    { name: "Logo 1", src: "/logo1.png" },
    { name: "Logo 2", src: "/logo2.jpg" },
    { name: "Logo 3", src: "/logo3.jpg" },
    { name: "Logo 4", src: "/logo4.jpg" },
    { name: "Logo 5", src: "/logo5.jpg" },
    { name: "Logo 6", src: "/logo6.jpg" }
  ];

  // Double the partners to create a seamless infinite loop
  const doublePartners = [...partners, ...partners];

  return (
    <section className="section-padding" style={{
      position: 'relative',
      overflow: 'hidden',
      backgroundColor: 'var(--bg-primary)',
      borderTop: '1px solid var(--border-light)'
    }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <p style={{
            fontSize: '13px',
            color: 'var(--text-muted)',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            marginBottom: '8px'
          }}>Supported By Leading Organizations</p>
        </div>

        {/* Marquee track */}
        <div className="marquee-container">
          <div className="marquee-content">
            {doublePartners.map((partner, index) => {
              return (
                <div key={index} className="partner-logo-card">
                  <img 
                    src={partner.src} 
                    alt={partner.name} 
                    className="partner-logo-img"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

