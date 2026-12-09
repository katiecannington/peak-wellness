import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { config } from './config';

// Clean SVG Icons
const Icons = {
  person: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="8" r="4"/>
      <path d="M4 20c0-4 4-6 8-6s8 2 8 6"/>
    </svg>
  ),
  heart: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 21C12 21 4 14 4 8.5C4 5.5 6.5 3 9.5 3C11 3 12 4 12 4C12 4 13 3 14.5 3C17.5 3 20 5.5 20 8.5C20 14 12 21 12 21Z"/>
    </svg>
  ),
  shield: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 3L4 7V12C4 16.4 7.4 20.5 12 21.5C16.6 20.5 20 16.4 20 12V7L12 3Z"/>
      <path d="M9 12L11 14L15 10"/>
    </svg>
  ),
  family: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="8" cy="6" r="2.5"/>
      <circle cx="16" cy="6" r="2.5"/>
      <path d="M3 18c0-3 2.5-4.5 5-4.5s5 1.5 5 4.5"/>
      <path d="M11 18c0-3 2.5-4.5 5-4.5s5 1.5 5 4.5"/>
    </svg>
  ),
  cross: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 4V20M8 8H16"/>
    </svg>
  ),
  video: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="6" width="13" height="12" rx="2"/>
      <path d="M15 10L22 6V18L15 14"/>
    </svg>
  )
};

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Navigation Component
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Team', path: '/team' },
    { name: 'Resources', path: '/resources' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <nav style={{
        ...styles.nav,
        background: isScrolled ? 'rgba(255, 253, 250, 0.98)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(20px)' : 'none',
        boxShadow: isScrolled ? '0 4px 30px rgba(45, 80, 72, 0.08)' : 'none'
      }}>
        <div style={styles.navContainer}>
          <Link to="/" style={styles.logo}>
            <img src="/peak_icon.png" alt="Peak Wellness" style={styles.logoImage} />
            <span style={styles.logoText}>{config.businessName}</span>
          </Link>
          
          <div className="desktop-nav" style={styles.navLinks}>
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                style={{
                  ...styles.navLink,
                  color: location.pathname === item.path ? '#5B8A72' : '#2D3B35'
                }}
              >
                {item.name}
              </Link>
            ))}
            <Link to="/contact" className="cta-button" style={styles.navCta}>
              Schedule Now
            </Link>
          </div>
          
          <button 
            className="mobile-toggle"
            style={styles.mobileToggle}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`} 
        style={{
          ...styles.mobileMenu,
          transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(100%)'
        }}
      >
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            style={styles.mobileMenuItem}
            onClick={() => setMobileMenuOpen(false)}
          >
            {item.name}
          </Link>
        ))}
        <Link to="/contact" style={styles.mobileCta} onClick={() => setMobileMenuOpen(false)}>
          Schedule Now
        </Link>
      </div>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div 
          style={styles.mobileOverlay} 
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

// Footer Component
const Footer = () => (
  <footer style={styles.footer}>
    <div style={styles.footerContainer}>
      <div className="footer-main" style={styles.footerMain}>
        <div style={styles.footerBrand}>
          <div style={styles.footerLogoWrapper}>
            <img src="/peak_full.png" alt={config.businessName} style={styles.footerLogoImage} />
          </div>
          <p style={styles.footerTagline}>{config.tagline}</p>
        </div>
        <div className="footer-links" style={styles.footerLinks}>
          <div style={styles.footerColumn}>
            <h4 style={styles.footerHeading}>Services</h4>
            <Link to="/services" className="footer-link" style={styles.footerLink}>Individual Therapy</Link>
            <Link to="/services" className="footer-link" style={styles.footerLink}>Marriage Counseling</Link>
            <Link to="/services" className="footer-link" style={styles.footerLink}>Family Therapy</Link>
            <Link to="/services" className="footer-link" style={styles.footerLink}>Telehealth</Link>
          </div>
          <div style={styles.footerColumn}>
            <h4 style={styles.footerHeading}>Resources</h4>
            <Link to="/resources" className="footer-link" style={styles.footerLink}>FAQ</Link>
            <Link to="/resources#insurance" className="footer-link" style={styles.footerLink}>Insurance Info</Link>
            <Link to="/resources#rights" className="footer-link" style={styles.footerLink}>Patient Rights</Link>
            <Link to="/privacy-policy" className="footer-link" style={styles.footerLink}>Privacy Policy</Link>
          </div>
          <div style={styles.footerColumn}>
            <h4 style={styles.footerHeading}>Contact</h4>
            <a href={`tel:${config.phoneRaw}`} className="footer-link" style={styles.footerLink}>{config.phone}</a>
            <a href={`mailto:${config.email}`} className="footer-link" style={styles.footerLink}>{config.email}</a>
            <p style={styles.footerAddress}>
              {config.address.street}<br/>
              {config.address.city}, {config.address.state} {config.address.zip}
            </p>
            <a
              href="https://share.google/wOymr8f9ioNgDgETo"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
              style={{ ...styles.footerLink, display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Find Us on Google
            </a>
          </div>
        </div>
      </div>
      <div style={styles.footerBottom}>
        <p style={styles.footerCopyright}>© {new Date().getFullYear()} {config.businessName}. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

// HOME PAGE
const HomePage = () => {
  const navigate = useNavigate();
  
  return (
    <>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroBackground}>
          <svg style={styles.mountainsSvg} viewBox="0 0 1440 400" preserveAspectRatio="none">
            <path className="mountain-1" d="M0,400 L0,280 Q180,200 360,240 T720,180 T1080,220 T1440,200 L1440,400 Z" fill="rgba(45, 80, 72, 0.08)" />
            <path className="mountain-2" d="M0,400 L0,300 Q240,220 480,270 T960,210 T1440,250 L1440,400 Z" fill="rgba(91, 138, 114, 0.1)" />
            <path className="mountain-3" d="M0,400 L0,320 Q300,260 600,300 T1200,270 T1440,290 L1440,400 Z" fill="rgba(168, 198, 182, 0.12)" />
          </svg>
        </div>
        
        <div style={styles.heroContent} className="fade-in">
          <p style={styles.heroTagline}>{config.tagline}</p>
          <h1 style={styles.heroTitle}>{config.heroHeadline}</h1>
          <p style={styles.heroSubtitle}>{config.heroSubhead}</p>
          <div style={styles.heroCtas}>
            <button onClick={() => navigate('/contact')} className="cta-button" style={styles.primaryCta}>
              Get Started
            </button>
            <button onClick={() => navigate('/services')} className="secondary-cta" style={styles.secondaryCta}>
              Our Services →
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section style={styles.aboutSection}>
        <div className="about-grid" style={styles.aboutContainer}>
          <div style={styles.aboutContent}>
            <span style={styles.sectionLabel}>Who We Are</span>
            <h2 style={styles.aboutTitle}>{config.aboutTitle}</h2>
            {config.aboutText.map((text, i) => (
              <p key={i} style={styles.aboutText}>{text}</p>
            ))}
            <div style={styles.aboutFeatures}>
              {config.benefits.map((benefit, i) => (
                <div key={i} style={styles.featureItem}>
                  <span style={styles.featureIcon}>✓</span>
                  <div>
                    <strong>{benefit.title}</strong>
                    <p style={{ margin: '4px 0 0', color: '#5A6B62', fontSize: '14px' }}>{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={styles.aboutVisual}>
            <div style={styles.visualCard}>
              <div style={styles.visualQuote}>"Come to me, all who labor and are heavy laden, and I will give you rest."</div>
              <div style={styles.visualAttribution}>— Matthew 11:28</div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Highlight Section */}
      {config.showPartner && config.partner && (
        <section style={styles.partnerSection}>
          <div style={styles.sectionContainer}>
            <span style={styles.sectionLabel}>{config.partner.title || "Our Partner"}</span>
            <div className="partner-card" style={styles.partnerCard}>
              <div style={styles.partnerLogoWrapper}>
                {config.partner.link ? (
                  <a href={config.partner.link} target="_blank" rel="noopener noreferrer">
                    <img 
                      src={config.partner.logo} 
                      alt={config.partner.name}
                      style={styles.partnerLogo}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  </a>
                ) : (
                  <img 
                    src={config.partner.logo} 
                    alt={config.partner.name}
                    style={styles.partnerLogo}
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                )}
              </div>
              <div style={styles.partnerContent}>
                <h3 style={styles.partnerName}>{config.partner.name}</h3>
                <p style={styles.partnerDescription}>{config.partner.description}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Services Preview */}
      <section style={styles.servicesSection}>
        <div style={styles.sectionContainer}>
          <span style={styles.sectionLabel}>Our Services</span>
          <h2 style={styles.sectionTitle}>Comprehensive Care for Your Journey</h2>
          <p style={styles.sectionSubtitle}>We offer a range of therapeutic services tailored to meet you where you are.</p>
          
          <div className="services-grid-5" style={styles.servicesGrid5}>
            {config.services.map((service, index) => (
              <div key={index} className="service-card-photo" style={styles.serviceCardPhoto}>
                <div style={styles.serviceCardImageWrapper}>
                  <img 
                    src={service.image} 
                    alt={service.title}
                    style={styles.serviceCardImage}
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  <div style={styles.serviceCardImageOverlay}></div>
                </div>
                <div style={styles.serviceCardContent}>
                  <div style={styles.serviceIconWrapper}>
                    {Icons[service.icon] || Icons.person}
                  </div>
                  <h3 style={styles.serviceTitle}>{service.title}</h3>
                  <p style={styles.serviceDescription}>{service.description}</p>
                  <Link to="/contact" style={styles.serviceLink}>Get Started →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - only shown when showTestimonials is true */}
      {config.showTestimonials && config.testimonials.length > 0 && (
        <section style={styles.testimonialsSection}>
          <div style={styles.sectionContainer}>
            <span style={styles.sectionLabelLight}>Testimonials</span>
            <h2 style={styles.sectionTitleLight}>What Our Clients Are Saying</h2>
            
            <div className="testimonials-grid" style={styles.testimonialsGrid}>
              {config.testimonials.map((testimonial, index) => (
                <div key={index} className="testimonial-card" style={styles.testimonialCard}>
                  <div style={styles.testimonialQuote}>"</div>
                  <p style={styles.testimonialText}>{testimonial.quote}</p>
                  <p style={styles.testimonialAuthor}>{testimonial.author}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.ctaTitle}>Ready to Begin Your Journey?</h2>
          <p style={styles.ctaText}>Take the first step toward healing today.</p>
          <button onClick={() => navigate('/contact')} style={styles.ctaButton}>
            Contact Us
          </button>
        </div>
      </section>
    </>
  );
};

// SERVICES PAGE
const ServicesPage = () => {
  const navigate = useNavigate();
  
  return (
    <div style={{ paddingTop: '80px' }}>
      <section style={styles.pageHeader}>
        <span style={styles.sectionLabel}>What We Offer</span>
        <h1 style={styles.pageTitle}>Our Services</h1>
        <p style={styles.pageSubtitle}>Comprehensive, Christian counseling tailored to your needs.</p>
      </section>

      <section style={styles.servicesPageSection}>
        <div style={styles.sectionContainer}>
          <div style={styles.servicesListLarge}>
            {config.services.map((service, index) => (
              <div key={index} className="service-card-large" style={styles.serviceCardWithPhoto}>
                <div style={styles.serviceCardPhotoLeft}>
                  <img 
                    src={service.image} 
                    alt={service.title}
                    style={styles.serviceCardPhotoImg}
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                </div>
                <div style={styles.serviceCardRightContent}>
                  <div style={styles.serviceIconWrapperLarge}>
                    {Icons[service.icon] || Icons.person}
                  </div>
                  <h3 style={styles.serviceTitleLarge}>{service.title}</h3>
                  <p style={styles.serviceDescriptionLarge}>{service.description}</p>
                  <div style={styles.serviceDetails}>
                    {service.details.map((detail, i) => (
                      <span key={i} style={styles.serviceTag}>{detail}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Telehealth Banner */}
      <section style={{ padding: '60px 32px', background: '#FFFDF9' }}>
        <div style={styles.sectionContainer}>
          <div className="telehealth-banner" style={styles.telehealthBanner}>
            <div style={styles.telehealthIconWrapper}>
              {Icons.video}
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={styles.telehealthTitle}>Telehealth Available</h4>
              <p style={styles.telehealthText}>Secure video sessions for clients in {config.telehealthStates.join(', ')}</p>
            </div>
            <button onClick={() => navigate('/contact')} style={styles.telehealthCta}>
              Schedule Telehealth →
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.ctaTitle}>Ready to Get Started?</h2>
          <p style={styles.ctaText}>Contact us to schedule your first appointment.</p>
          <button onClick={() => navigate('/contact')} style={styles.ctaButton}>
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
};

// TEAM PAGE
const TeamPage = () => {
  const navigate = useNavigate();

  const TeamMemberCard = ({ member }) => {
    const [imageLoaded, setImageLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);
    const hasBio = member.slug && member.bio;
    
    const cardContent = (
      <>
        <div style={styles.teamImageWrapperPage}>
          {!imageError && (
            <img 
              src={member.image} 
              alt={member.name}
              style={{
                ...styles.teamImagePage,
                opacity: imageLoaded ? 1 : 0,
              }}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
            />
          )}
          <div style={{
            ...styles.teamAvatarFallback,
            display: (imageError || !imageLoaded) ? 'flex' : 'none',
            position: 'absolute',
            top: 0,
            left: 0
          }}>
            {member.name.split(' ').map(n => n[0]).join('')}
          </div>
        </div>
        <h4 style={styles.teamNamePage}>{member.name}</h4>
        <p style={styles.teamRolePage}>{member.role}</p>
        <span style={styles.teamSpecialtyPage}>{member.specialty}</span>
        {hasBio && (
          <span style={styles.viewBioLink}>View Full Bio →</span>
        )}
      </>
    );
    
    return hasBio ? (
      <div 
        className="team-card" 
        style={{...styles.teamCardPage, cursor: 'pointer'}}
        onClick={() => navigate(`/team/${member.slug}`)}
      >
        {cardContent}
      </div>
    ) : (
      <div className="team-card" style={styles.teamCardPage}>
        {cardContent}
      </div>
    );
  };

  return (
    <div style={{ paddingTop: '80px' }}>
      <section style={styles.pageHeader}>
        <span style={styles.sectionLabel}>Our Team</span>
        <h1 style={styles.pageTitle}>Meet the Team</h1>
        <p style={styles.pageSubtitle}>Our team combines diverse expertise with a shared belief: that true healing begins when faith meets professional care.</p>
      </section>

      <section style={{ padding: '60px 32px', background: '#FFFDF9' }}>
        <div style={styles.sectionContainer}>
          {/* First row - 3 members */}
          <div className="team-grid-3" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px',
            maxWidth: '900px',
            margin: '0 auto 24px auto'
          }}>
            {config.team.slice(0, 3).map((member, index) => (
              <TeamMemberCard key={index} member={member} />
            ))}
          </div>
          {/* Second row - 2 members centered */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '24px',
            maxWidth: '900px',
            margin: '0 auto'
          }} className="team-row-2">
            {config.team.slice(3, 5).map((member, index) => (
              <div key={index} style={{ width: 'calc(33.333% - 16px)', minWidth: '250px' }}>
                <TeamMemberCard member={member} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.ctaTitle}>Ready to Connect?</h2>
          <p style={styles.ctaText}>Schedule an appointment with one of our team members.</p>
          <button onClick={() => navigate('/contact')} style={styles.ctaButton}>
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
};

// BIO PAGE (Individual team member bio)
const BioPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  const member = config.team.find(m => m.slug === slug);
  
  if (!member || !member.bio) {
    return (
      <div style={{ paddingTop: '120px', textAlign: 'center', minHeight: '60vh' }}>
        <h1 style={styles.pageTitle}>Team member not found</h1>
        <button onClick={() => navigate('/team')} style={styles.ctaButton}>
          Back to Team
        </button>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Back Link */}
      <div style={{ padding: '20px 32px', background: '#FFFDF9' }}>
        <div style={styles.sectionContainer}>
          <button 
            onClick={() => navigate('/team')} 
            style={styles.backLink}
          >
            ← Back to Team
          </button>
        </div>
      </div>

      {/* Bio Header */}
      <section style={styles.bioHeaderSection}>
        <div style={styles.sectionContainer}>
          <div className="bio-header" style={styles.bioHeader}>
            <div style={styles.bioImageWrapper}>
              {!imageError && (
                <img 
                  src={member.image} 
                  alt={member.name}
                  style={{
                    ...styles.bioImage,
                    opacity: imageLoaded ? 1 : 0,
                  }}
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageError(true)}
                />
              )}
              {(imageError || !imageLoaded) && (
                <div style={styles.bioAvatarFallback}>
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
              )}
            </div>
            <div className="bio-header-content" style={styles.bioHeaderContent}>
              <h1 style={styles.bioName}>{member.name}</h1>
              <p style={styles.bioRole}>{member.role}</p>
              <p style={styles.bioCredentials}>{member.credentials}</p>
              {member.licenses && (
                <p style={styles.bioLicenses}>{member.licenses}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Bio Content */}
      <section style={styles.bioContentSection}>
        <div style={styles.sectionContainer}>
          <div style={styles.bioContent}>
            {/* Summary (for Morgan) */}
            {member.bio.summary && (
              <div style={styles.bioSection}>
                <p style={styles.bioParagraph}>{member.bio.summary}</p>
              </div>
            )}

            {/* Education */}
            {member.bio.education && (
              <div style={styles.bioSection}>
                <h3 style={styles.bioSectionTitle}>Education & Training</h3>
                <ul className="bio-list" style={styles.bioList}>
                  {member.bio.education.map((item, i) => (
                    <li key={i} style={styles.bioListItem}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Experience (for Kevin) */}
            {member.bio.experience && (
              <div style={styles.bioSection}>
                <h3 style={styles.bioSectionTitle}>Experience</h3>
                {member.bio.experience.split('\n\n').map((para, i) => (
                  <p key={i} style={styles.bioParagraph}>{para}</p>
                ))}
              </div>
            )}

            {/* Approach (for Morgan) */}
            {member.bio.approach && (
              <div style={styles.bioSection}>
                <h3 style={styles.bioSectionTitle}>Approach</h3>
                <p style={styles.bioParagraph}>{member.bio.approach}</p>
              </div>
            )}

            {/* Personal Note (for Morgan) */}
            {member.bio.personal && (
              <div style={styles.bioSection}>
                <h3 style={styles.bioSectionTitle}>A Word from {member.name.split(',')[0].split(' ').find(word => !['Rev.', 'Dr.', 'Mr.', 'Ms.', 'Mrs.'].includes(word))}</h3>
                <p style={{...styles.bioParagraph, fontStyle: 'italic'}}>"{member.bio.personal}"</p>
              </div>
            )}

            {/* CTA */}
            <div style={styles.bioCta}>
              <h3 style={styles.bioCtaTitle}>Ready to schedule with {member.name.split(',')[0].split(' ').find(word => !['Rev.', 'Dr.', 'Mr.', 'Ms.', 'Mrs.'].includes(word))}?</h3>
              <button onClick={() => navigate('/contact')} style={styles.ctaButton}>
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// CONTACT PAGE
const ContactPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
    smsConsent: false
  });
  const [formStatus, setFormStatus] = useState('idle');

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ 
      ...formData, 
      [name]: type === 'checkbox' ? checked : value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    try {
      const response = await fetch(`https://formspree.io/f/${config.formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setFormStatus('success');
        setFormData({ firstName: '', lastName: '', email: '', phone: '', message: '', smsConsent: false });
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
  };

  return (
    <div style={{ paddingTop: '80px' }}>
      <section style={styles.pageHeader}>
        <span style={styles.sectionLabel}>Get In Touch</span>
        <h1 style={styles.pageTitle}>Contact Us</h1>
        <p style={styles.pageSubtitle}>Take the first step toward healing. We're here to help.</p>
      </section>

      <section style={styles.contactPageSection}>
        <div className="contact-grid" style={styles.contactPageGrid}>
          <div style={styles.contactPageInfo}>
            <h2 style={styles.contactPageTitle}>Let's Connect</h2>
            <p style={styles.contactPageText}>
              Whether you're ready to schedule an appointment or just have questions, 
              we'd love to hear from you.
            </p>
            
            <div style={styles.contactPageDetails}>
              <a href={`tel:${config.phoneRaw}`} style={styles.contactPageItem}>
                <span style={styles.contactPageIcon}>📞</span>
                <div>
                  <p style={styles.contactPageLabel}>Phone</p>
                  <p style={styles.contactPageValue}>{config.phone}</p>
                </div>
              </a>
              <a href={`mailto:${config.email}`} style={styles.contactPageItem}>
                <span style={styles.contactPageIcon}>✉️</span>
                <div>
                  <p style={styles.contactPageLabel}>Email</p>
                  <p style={styles.contactPageValue}>{config.email}</p>
                </div>
              </a>
              <div style={styles.contactPageItem}>
                <span style={styles.contactPageIcon}>📍</span>
                <div>
                  <p style={styles.contactPageLabel}>Address</p>
                  <p style={styles.contactPageValue}>
                    {config.address.street}<br/>
                    {config.address.city}, {config.address.state} {config.address.zip}
                  </p>
                </div>
              </div>
              <div style={styles.contactPageItem}>
                <span style={styles.contactPageIcon}>🕐</span>
                <div>
                  <p style={styles.contactPageLabel}>Hours</p>
                  <p style={styles.contactPageValue}>{config.hours}</p>
                </div>
              </div>
            </div>
            
            <div style={styles.emergencyBox}>
              <h4 style={styles.emergencyTitle}>Crisis Support</h4>
              <p style={styles.emergencyText}>
                If you're experiencing an emergency, please call 911 or the 
                National Suicide Prevention Lifeline at <strong>988</strong>.
              </p>
            </div>
          </div>
          
          <div style={styles.contactPageForm}>
            <h3 style={styles.formTitle}>Send Us a Message</h3>
            <p style={styles.formNote}>Please do not include private health information.</p>
            
            {formStatus === 'success' ? (
              <div style={styles.successMessage}>
                <span style={styles.successIcon}>✓</span>
                <h4>Message Sent!</h4>
                <p>We'll get back to you within 24 hours.</p>
                <button 
                  onClick={() => setFormStatus('idle')} 
                  style={{ ...styles.submitButton, marginTop: '20px' }}
                >
                  Send Another Message
                </button>
              </div>
            ) : formStatus === 'error' ? (
              <div style={styles.errorMessage}>
                <span style={styles.errorIcon}>!</span>
                <h4>Something went wrong</h4>
                <p>Please try again or call us directly.</p>
                <button 
                  onClick={() => setFormStatus('idle')} 
                  style={{ ...styles.submitButton, marginTop: '20px' }}
                >
                  Try Again
                </button>
              </div>
            ) : (
              <form style={styles.form} onSubmit={handleSubmit}>
                <div className="form-row" style={styles.formRow}>
                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>First Name *</label>
                    <input 
                      type="text" 
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      style={styles.formInput} 
                      required
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.formLabel}>Last Name *</label>
                    <input 
                      type="text" 
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      style={styles.formInput} 
                      required
                    />
                  </div>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Email *</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    style={styles.formInput} 
                    required
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Phone</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    style={styles.formInput} 
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>How Can We Help You?</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    style={styles.formTextarea} 
                    rows={5} 
                  />
                </div>
                
                {/* SMS Consent */}
                <div style={styles.smsConsentBox}>
                  <label style={styles.checkboxLabel}>
                    <input 
                      type="checkbox"
                      name="smsConsent"
                      checked={formData.smsConsent}
                      onChange={handleInputChange}
                      style={styles.checkbox}
                    />
                    <span style={styles.checkboxText}>
                      I agree to receive text messages from Peak Wellness Centers regarding appointment confirmations, reminders, and service-related communications.
                    </span>
                  </label>
                  <p style={styles.smsDisclosure}>
                    Message frequency may vary. Message and data rates may apply. Reply STOP to opt out, HELP for help. Consent is not required to receive services. View our <Link to="/privacy-policy" style={styles.inlineLink}>Privacy Policy</Link>.
                  </p>
                </div>

                <button 
                  type="submit" 
                  className="submit-btn" 
                  style={styles.submitButton}
                  disabled={formStatus === 'submitting'}
                >
                  {formStatus === 'submitting' ? 'Sending...' : 'Submit'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Our Location Section */}
      <section style={styles.locationSection}>
        <div style={styles.sectionContainer}>
          <div className="location-grid" style={styles.locationGrid}>
            <div style={styles.locationImageWrapper}>
              <img 
                src="/office_building.jpg" 
                alt="Peak Wellness Centers office building"
                style={styles.locationImage}
              />
            </div>
            <div style={styles.locationContent}>
              <h3 style={styles.locationTitle}>Our Location</h3>
              <p style={styles.locationText}>
                We're located in a welcoming, private setting designed to help you feel comfortable from the moment you arrive.
              </p>
              <div style={styles.locationAddress}>
                <p><strong>{config.address.street}</strong></p>
                <p>{config.address.city}, {config.address.state} {config.address.zip}</p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${config.address.street}, ${config.address.city}, ${config.address.state} ${config.address.zip}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.directionsLink}
                >
                  Get Directions →
                </a>
                <a
                  href="https://share.google/wOymr8f9ioNgDgETo"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ ...styles.directionsLink, display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  View on Google
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// RESOURCES PAGE
const ResourcesPage = () => {
  const [expandedFaq, setExpandedFaq] = useState(null);

  return (
    <div style={{ paddingTop: '80px' }}>
      <section style={styles.pageHeader}>
        <span style={styles.sectionLabel}>Resources</span>
        <h1 style={styles.pageTitle}>Helpful Information</h1>
        <p style={styles.pageSubtitle}>Find answers to common questions and important information about our services.</p>
      </section>

      {/* FAQ Section */}
      <section id="faq" style={styles.resourceSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.resourceSectionTitle}>Frequently Asked Questions</h2>
          
          <div style={styles.faqContainer}>
            {config.faqItems.map((item, index) => (
              <div 
                key={index} 
                className="faq-item"
                style={styles.faqItem}
                onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
              >
                <div style={styles.faqQuestion}>
                  <h4 style={styles.faqQuestionText}>{item.question}</h4>
                  <span style={{
                    ...styles.faqToggle,
                    transform: expandedFaq === index ? 'rotate(180deg)' : 'rotate(0deg)'
                  }}>▼</span>
                </div>
                {expandedFaq === index && (
                  <div style={styles.faqAnswer}>
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance Section */}
      <section id="insurance" style={{ ...styles.resourceSection, background: 'linear-gradient(180deg, #F7F5F0 0%, #FFFDF9 100%)' }}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.resourceSectionTitle}>Insurance & Payment</h2>
          
          {config.showInsuranceProviders ? (
            <>
              <p style={styles.resourceSectionSubtitle}>We work with many insurance providers to make counseling accessible.</p>
              <div className="insurance-grid" style={styles.insuranceGrid}>
                {config.insuranceProviders.map((provider, index) => (
                  <div key={index} style={styles.insuranceCard}>
                    <span style={styles.insuranceIcon}>✓</span>
                    <span style={styles.insuranceName}>{provider}</span>
                  </div>
                ))}
              </div>
              <div style={styles.insuranceNote}>
                <h4>Verify Your Coverage</h4>
                <p>
                  Coverage varies by plan. We recommend contacting your insurance provider or 
                  calling our office at <a href={`tel:${config.phoneRaw}`} style={styles.inlineLink}>{config.phone}</a> to 
                  verify your specific benefits before your first appointment.
                </p>
                <p style={{ marginTop: '16px', fontStyle: 'italic' }}>
                  <strong>Note:</strong> Marriage counseling is typically not covered by insurance 
                  as it usually doesn't meet medical necessity requirements.
                </p>
              </div>
            </>
          ) : (
            <div style={styles.insuranceNote}>
              <h4>Payment Information</h4>
              <p>
                {config.insuranceMessage || "We are currently working towards accepting insurance. In the meantime, we offer competitive self-pay rates."}
              </p>
              <p style={{ marginTop: '16px' }}>
                Contact us at <a href={`tel:${config.phoneRaw}`} style={styles.inlineLink}>{config.phone}</a> or{' '}
                <a href={`mailto:${config.email}`} style={styles.inlineLink}>{config.email}</a> to discuss payment options and scheduling.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Patient Rights Section */}
      <section id="rights" style={styles.resourceSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.resourceSectionTitle}>Patient Rights & Protections</h2>
          
          <div className="rights-grid" style={styles.rightsContainer}>
            <div style={styles.rightsCard}>
              <h3>Your Rights as a Patient</h3>
              <ul style={styles.rightsList}>
                <li>The right to receive respectful, compassionate care</li>
                <li>The right to confidentiality of your health information</li>
                <li>The right to be informed about your treatment options</li>
                <li>The right to participate in decisions about your care</li>
                <li>The right to refuse treatment</li>
                <li>The right to access your medical records</li>
                <li>The right to file a complaint without retaliation</li>
              </ul>
            </div>
            
            <div style={styles.rightsCard}>
              <h3>Protection Against Surprise Medical Bills</h3>
              <p style={{ marginBottom: '16px', lineHeight: '1.7' }}>
                You have the right to receive a "Good Faith Estimate" explaining how much your 
                medical care will cost.
              </p>
              <p style={{ lineHeight: '1.7' }}>
                For more information, visit{' '}
                <a href="https://www.cms.gov/nosurprises" target="_blank" rel="noopener noreferrer" style={styles.inlineLink}>
                  www.cms.gov/nosurprises
                </a>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Parenting Resources Section */}
      <section id="parenting" style={{ ...styles.resourceSection, background: 'linear-gradient(180deg, #F7F5F0 0%, #FFFDF9 100%)' }}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.resourceSectionTitle}>Parenting Resources</h2>
          <p style={styles.resourceSectionSubtitle}>Practical guides to support your family's journey.</p>

          <Link to="/resources/growing-up-in-grace" style={{ textDecoration: 'none' }}>
            <div style={{
              background: '#FFFDF9',
              borderRadius: '16px',
              padding: '32px',
              boxShadow: '0 4px 20px rgba(45, 80, 72, 0.08)',
              border: '1px solid #A8C6B6',
              maxWidth: '600px',
              margin: '0 auto',
              cursor: 'pointer',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(45, 80, 72, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(45, 80, 72, 0.08)';
            }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #5B8A72 0%, #2D5048 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <span style={{ fontSize: '28px' }}>📖</span>
                </div>
                <div>
                  <h3 style={{
                    color: '#2D5048',
                    fontSize: '1.3rem',
                    marginBottom: '8px',
                    fontWeight: '600'
                  }}>Growing Up in Grace</h3>
                  <p style={{
                    color: '#4A5B52',
                    fontSize: '0.95rem',
                    lineHeight: '1.6',
                    margin: 0
                  }}>
                    A 5-phase parenting guide from early childhood through high school.
                    Learn how to adapt your role as your child grows.
                  </p>
                </div>
                <div style={{
                  color: '#5B8A72',
                  fontSize: '24px',
                  marginLeft: 'auto'
                }}>→</div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Relational Resources Section */}
      <section id="relational" style={styles.resourceSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.resourceSectionTitle}>Relational Resources</h2>
          <p style={styles.resourceSectionSubtitle}>Gospel-centered guidance for every season of relationships.</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '600px', margin: '0 auto' }}>
            <Link to="/resources/rooted-and-rekindled" style={{ textDecoration: 'none' }}>
              <div style={{
                background: '#FFFDF9',
                borderRadius: '16px',
                padding: '32px',
                boxShadow: '0 4px 20px rgba(45, 80, 72, 0.08)',
                border: '1px solid #A8C6B6',
                cursor: 'pointer',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(45, 80, 72, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(45, 80, 72, 0.08)';
              }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #5B8A72 0%, #2D5048 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <span style={{ fontSize: '28px' }}>💍</span>
                  </div>
                  <div>
                    <h3 style={{
                      color: '#2D5048',
                      fontSize: '1.3rem',
                      marginBottom: '8px',
                      fontWeight: '600'
                    }}>Rooted & Rekindled</h3>
                    <p style={{
                      color: '#4A5B52',
                      fontSize: '0.95rem',
                      lineHeight: '1.6',
                      margin: 0
                    }}>
                      A gospel-centered marriage guide with covenant love, secure connection,
                      and practical rhythms for couples.
                    </p>
                  </div>
                  <div style={{
                    color: '#5B8A72',
                    fontSize: '24px',
                    marginLeft: 'auto'
                  }}>→</div>
                </div>
              </div>
            </Link>

            <Link to="/resources/rooted-and-connected" style={{ textDecoration: 'none' }}>
              <div style={{
                background: '#FFFDF9',
                borderRadius: '16px',
                padding: '32px',
                boxShadow: '0 4px 20px rgba(45, 80, 72, 0.08)',
                border: '1px solid #A8C6B6',
                cursor: 'pointer',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(45, 80, 72, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(45, 80, 72, 0.08)';
              }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #5B8A72 0%, #2D5048 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <span style={{ fontSize: '28px' }}>🤝</span>
                  </div>
                  <div>
                    <h3 style={{
                      color: '#2D5048',
                      fontSize: '1.3rem',
                      marginBottom: '8px',
                      fontWeight: '600'
                    }}>Rooted & Connected</h3>
                    <p style={{
                      color: '#4A5B52',
                      fontSize: '0.95rem',
                      lineHeight: '1.6',
                      margin: 0
                    }}>
                      A relational guide for singles, dating, divorced, or widowed - building
                      covenant friendships in every season.
                    </p>
                  </div>
                  <div style={{
                    color: '#5B8A72',
                    fontSize: '24px',
                    marginLeft: 'auto'
                  }}>→</div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Seasonal Resources Section */}
      <section id="seasonal" style={{ ...styles.resourceSection, background: 'linear-gradient(180deg, #F7F5F0 0%, #FFFDF9 100%)' }}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.resourceSectionTitle}>Seasonal Resources</h2>
          <p style={styles.resourceSectionSubtitle}>Guidance for navigating holidays and special seasons with grace.</p>

          <Link to="/resources/thriving-the-holidays" style={{ textDecoration: 'none' }}>
            <div style={{
              background: '#FFFDF9',
              borderRadius: '16px',
              padding: '32px',
              boxShadow: '0 4px 20px rgba(45, 80, 72, 0.08)',
              border: '1px solid #A8C6B6',
              maxWidth: '600px',
              margin: '0 auto',
              cursor: 'pointer',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(45, 80, 72, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(45, 80, 72, 0.08)';
            }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #5B8A72 0%, #2D5048 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <span style={{ fontSize: '28px' }}>🎄</span>
                </div>
                <div>
                  <h3 style={{
                    color: '#2D5048',
                    fontSize: '1.3rem',
                    marginBottom: '8px',
                    fontWeight: '600'
                  }}>Thriving the Holidays</h3>
                  <p style={{
                    color: '#4A5B52',
                    fontSize: '0.95rem',
                    lineHeight: '1.6',
                    margin: 0
                  }}>
                    Seasonal rhythms, heart reflection, and grace for every age at home
                    during the holiday season.
                  </p>
                </div>
                <div style={{
                  color: '#5B8A72',
                  fontSize: '24px',
                  marginLeft: 'auto'
                }}>→</div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Privacy Policy Section */}
      <section id="privacy" style={styles.resourceSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.resourceSectionTitle}>Privacy Policy</h2>
          
          <div style={styles.privacyContainer}>
            <div style={styles.privacySection}>
              <h3>Confidentiality</h3>
              <p>
                Your privacy is of utmost importance to us. All information shared during therapy 
                sessions is kept strictly confidential, with limited exceptions required by law.
              </p>
            </div>
            
            <div style={styles.privacySection}>
              <h3>HIPAA Compliance</h3>
              <p>
                {config.businessName} is fully compliant with the Health Insurance Portability and 
                Accountability Act (HIPAA).
              </p>
            </div>
            
            <div style={styles.privacySection}>
              <h3>Telehealth Privacy</h3>
              <p>
                Our telehealth services use secure, HIPAA-compliant video platforms to ensure your 
                sessions remain private.
              </p>
            </div>
            
            <div style={styles.privacySection}>
              <h3>Questions?</h3>
              <p>
                Contact us at{' '}
                <a href={`mailto:${config.email}`} style={styles.inlineLink}>{config.email}</a> or 
                call <a href={`tel:${config.phoneRaw}`} style={styles.inlineLink}>{config.phone}</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// GROWING UP IN GRACE PAGE
const GrowingUpInGracePage = () => {
  const navigate = useNavigate();
  
  const phases = [
    {
      number: 1,
      title: "Early Childhood",
      ages: "Ages 3-4½",
      stage: "Entering Preschool / Pre-K",
      role: "The Commander",
      description: "Loving, steady authority providing a safe perimeter of routines."
    },
    {
      number: 2,
      title: "Middle Childhood",
      ages: "Ages 5-7",
      stage: "Entering Kindergarten - 2nd Grade",
      role: "The Coach",
      description: "Standing on the sidelines to guide, encourage, and prompt independent effort."
    },
    {
      number: 3,
      title: "Pre-Adolescence",
      ages: "Ages 8-10",
      stage: "Entering 3rd - 5th Grade",
      role: "The Coach",
      description: "Shifting from micromanagement to protecting your relational connection."
    },
    {
      number: 4,
      title: "Early Adolescence",
      ages: "Ages 11-12",
      stage: "Entering 6th - 7th Grade",
      role: "The Counselor",
      description: "Trading lectures and top-down control for active listening and guiding wisdom."
    },
    {
      number: 5,
      title: "High School & Adulthood",
      ages: "Ages 13-18+",
      stage: "Entering 9th Grade & Beyond",
      role: "The Consultant",
      description: "Moving from direct authority to an on-call advisor, respecting their growing independence."
    }
  ];

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Hero Section */}
      <section style={styles.guideHeroSection}>
        <div style={styles.sectionContainer}>
          <span style={styles.sectionLabel}>Concord Parent Promotion Guide</span>
          <h1 style={styles.guideTitle}>Growing Up in Grace</h1>
          <p style={styles.guideSubtitle}>A Parent's Milestone, Screen, & Grade Transition Guide</p>
          
          <div style={styles.guideQuote}>
            <p style={styles.quoteText}>"Train up a child in the way he should go; even when he is old he will not depart from it."</p>
            <p style={styles.quoteRef}>Proverbs 22:6</p>
          </div>
          
          <a 
            href="/growing-up-in-grace.pdf" 
            download
            style={styles.downloadButton}
          >
            Download Complete Guide (PDF)
          </a>
        </div>
      </section>

      {/* Five Phases Section */}
      <section style={styles.phasesSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.phasesSectionTitle}>The Five Phases</h2>
          <p style={styles.phasesIntro}>Each phase of your child's development calls for a different parenting posture. This guide helps you understand what to expect and how to respond with grace.</p>
          
          <div style={styles.phasesGrid}>
            {phases.map((phase) => (
              <div key={phase.number} style={styles.phaseCard}>
                <div style={styles.phaseNumber}>{phase.number}</div>
                <div style={styles.phaseContent}>
                  <h3 style={styles.phaseTitle}>{phase.title}</h3>
                  <p style={styles.phaseAges}>{phase.ages}</p>
                  <p style={styles.phaseStage}>{phase.stage}</p>
                  <div style={styles.phaseRoleBox}>
                    <span style={styles.phaseRoleLabel}>Your Posture:</span>
                    <span style={styles.phaseRole}>{phase.role}</span>
                  </div>
                  <p style={styles.phaseDescription}>{phase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Inside Section */}
      <section style={styles.guideContentsSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.contentsSectionTitle}>What's Inside the Guide</h2>
          <div className="contents-grid" style={styles.contentsGrid}>
            <div style={styles.contentItem}>
              <div style={styles.contentIcon}>📊</div>
              <h4 style={styles.contentTitle}>Developmental Milestones</h4>
              <p style={styles.contentText}>Neurological, physical, and social-emotional markers for each phase.</p>
            </div>
            <div style={styles.contentItem}>
              <div style={styles.contentIcon}>📱</div>
              <h4 style={styles.contentTitle}>Screen Considerations</h4>
              <p style={styles.contentText}>Age-appropriate guidelines for technology and digital boundaries.</p>
            </div>
            <div style={styles.contentItem}>
              <div style={styles.contentIcon}>🎒</div>
              <h4 style={styles.contentTitle}>Grade Transition Dynamics</h4>
              <p style={styles.contentText}>What to watch for and how to support each school transition.</p>
            </div>
            <div style={styles.contentItem}>
              <div style={styles.contentIcon}>🤝</div>
              <h4 style={styles.contentTitle}>How to Parent This Season</h4>
              <p style={styles.contentText}>Practical, faith-centered strategies for each developmental stage.</p>
            </div>
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <a 
              href="/growing-up-in-grace.pdf" 
              download
              style={styles.downloadButton}
            >
              Download the Full Guide
            </a>
          </div>
        </div>
      </section>

      {/* Partnership Note */}
      <section style={styles.partnershipNoteSection}>
        <div style={styles.sectionContainer}>
          <div style={styles.partnershipNote}>
            <h4 style={styles.partnershipNoteTitle}>A Resource for Concord Families</h4>
            <p style={styles.partnershipNoteText}>
              This guide is brought to you through our intentional partnership with Peak Wellness Centers, PLLC. 
              Located directly on the campus of First Baptist Concord and Concord Christian School, Peak provides 
              seamlessly integrated, clinically excellent, and spiritually aligned care for our families.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.ctaTitle}>Need Support Along the Way?</h2>
          <p style={styles.ctaText}>Our counselors are here to help you navigate each season of parenting.</p>
          <button onClick={() => navigate('/contact')} style={styles.ctaButton}>
            Contact Us
          </button>
          <p style={{ marginTop: '20px', color: 'rgba(255,255,255,0.8)', fontSize: '15px' }}>
            {config.phone} • {config.email}
          </p>
        </div>
      </section>
    </div>
  );
};

// PRIVACY POLICY PAGE (Standalone for SMS compliance)
const PrivacyPolicyPage = () => {
  return (
    <div style={{ paddingTop: '80px' }}>
      <section style={styles.pageHeader}>
        <span style={styles.sectionLabel}>Legal</span>
        <h1 style={styles.pageTitle}>Privacy Policy</h1>
        <p style={styles.pageSubtitle}>Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
      </section>

      <section style={styles.privacySection}>
        <div style={styles.privacyContainer}>
          <div style={styles.privacyContent}>
            <h2 style={styles.privacySectionTitle}>Introduction</h2>
            <p style={styles.privacyText}>
              Peak Wellness Centers PLLC ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our services, or communicate with us.
            </p>

            <h2 style={styles.privacySectionTitle}>Information We Collect</h2>
            <p style={styles.privacyText}>
              We may collect personal information that you voluntarily provide to us when you:
            </p>
            <ul style={styles.privacyList}>
              <li>Fill out forms on our website (contact forms, intake paperwork)</li>
              <li>Schedule appointments through our website or scheduling tools</li>
              <li>Communicate with us via phone, email, or text message</li>
              <li>Subscribe to receive communications from us</li>
            </ul>
            <p style={styles.privacyText}>
              This information may include your name, email address, phone number, and any other information you choose to provide.
            </p>

            <h2 style={styles.privacySectionTitle}>How We Use Your Information</h2>
            <p style={styles.privacyText}>
              We use the information we collect to:
            </p>
            <ul style={styles.privacyList}>
              <li>Provide and manage our counseling services</li>
              <li>Send appointment confirmations, reminders, and telehealth session links</li>
              <li>Respond to your inquiries and service requests</li>
              <li>Send intake and paperwork follow-ups</li>
              <li>Communicate important information about our services</li>
            </ul>

            <h2 style={styles.privacySectionTitle}>Text Messaging (SMS) Communications</h2>
            <p style={styles.privacyText}>
              When you provide your phone number through our website forms, intake paperwork, or scheduling tools, you may receive text messages from Peak Wellness Centers. These messages may include:
            </p>
            <ul style={styles.privacyList}>
              <li>Appointment confirmations and reminders</li>
              <li>Telehealth session links</li>
              <li>Intake and paperwork follow-ups</li>
              <li>Responses to scheduling or service questions</li>
            </ul>
            <p style={styles.privacyText}>
              <strong>Message frequency may vary. Message and data rates may apply.</strong>
            </p>
            <p style={styles.privacyText}>
              Consent to receive text messages is not a condition of receiving services. You can opt out at any time by replying <strong>STOP</strong> to any text message. Reply <strong>HELP</strong> for more information or contact us at {config.email}.
            </p>
            <p style={styles.privacyText}>
              <strong>No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.</strong>
            </p>

            <h2 style={styles.privacySectionTitle}>Information Sharing</h2>
            <p style={styles.privacyText}>
              We do not sell, trade, or otherwise transfer your personal information to outside parties except as required to provide our services or as required by law. This does not include trusted third parties who assist us in operating our website or conducting our business, so long as those parties agree to keep this information confidential.
            </p>

            <h2 style={styles.privacySectionTitle}>Health Information (HIPAA)</h2>
            <p style={styles.privacyText}>
              As a healthcare provider, we are committed to protecting your health information in accordance with the Health Insurance Portability and Accountability Act (HIPAA). Protected health information (PHI) is handled according to our Notice of Privacy Practices, which is provided to all clients at the start of services.
            </p>

            <h2 style={styles.privacySectionTitle}>Data Security</h2>
            <p style={styles.privacyText}>
              We implement appropriate security measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2 style={styles.privacySectionTitle}>Your Rights</h2>
            <p style={styles.privacyText}>
              You have the right to:
            </p>
            <ul style={styles.privacyList}>
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your information (subject to legal requirements)</li>
              <li>Opt out of text message communications at any time</li>
            </ul>

            <h2 style={styles.privacySectionTitle}>Changes to This Policy</h2>
            <p style={styles.privacyText}>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page with an updated revision date.
            </p>

            <h2 style={styles.privacySectionTitle}>Contact Us</h2>
            <p style={styles.privacyText}>
              If you have questions about this Privacy Policy or our privacy practices, please contact us:
            </p>
            <div style={styles.privacyContactBox}>
              <p><strong>Peak Wellness Centers PLLC</strong></p>
              <p>{config.address.street}</p>
              <p>{config.address.city}, {config.address.state} {config.address.zip}</p>
              <p>Phone: <a href={`tel:${config.phoneRaw}`} style={styles.inlineLink}>{config.phone}</a></p>
              <p>Email: <a href={`mailto:${config.email}`} style={styles.inlineLink}>{config.email}</a></p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// ROOTED & REKINDLED PAGE (Marriage Guide)
const RootedAndRekindledPage = () => {
  const navigate = useNavigate();

  const sections = [
    {
      number: 1,
      title: "The Order of the Home",
      description: "Establishing God's design for the marriage relationship and household."
    },
    {
      number: 2,
      title: "The Heart of Covenant",
      description: "Understanding marriage as a sacred covenant, not merely a contract."
    },
    {
      number: 3,
      title: "The Secure Bond",
      description: "Building emotional safety and secure attachment in your relationship."
    },
    {
      number: 4,
      title: "Investing at the Heart Level",
      description: "Practical ways to nurture intimacy and connection daily."
    },
    {
      number: 5,
      title: "The 14 Days to Valentine's",
      description: "A two-week journey of intentional investments in your marriage."
    }
  ];

  const frameworks = [
    {
      icon: "💍",
      title: "Covenant Love",
      source: "Tim Keller",
      description: "Understanding marriage as a reflection of God's unconditional commitment to His people."
    },
    {
      icon: "✝️",
      title: "Sacred Purpose",
      source: "Gary Thomas",
      description: "Seeing marriage as a tool for sanctification and spiritual growth."
    },
    {
      icon: "🤝",
      title: "Secure Connection",
      source: "Dr. Sue Johnson",
      description: "Building emotional safety and responsive attachment bonds."
    },
    {
      icon: "📅",
      title: "Everyday Investment",
      source: "FamilyLife",
      description: "Practical rhythms and habits that strengthen your marriage daily."
    }
  ];

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Hero Section */}
      <section style={{
        ...styles.guideHeroSection,
        background: 'linear-gradient(135deg, #2D5048 0%, #5B8A72 100%)'
      }}>
        <div style={styles.sectionContainer}>
          <span style={{ ...styles.sectionLabel, color: 'rgba(255,255,255,0.85)' }}>Marriage Formation Guide</span>
          <h1 style={{ ...styles.guideTitle, color: '#FFFDF9' }}>Rooted & Rekindled</h1>
          <p style={{ ...styles.guideSubtitle, color: 'rgba(255,255,255,0.9)' }}>Covenant love, secure connection, and practical rhythms for married couples</p>

          <div style={styles.guideQuote}>
            <p style={styles.quoteText}>"A cord of three strands is not quickly broken."</p>
            <p style={styles.quoteRef}>Ecclesiastes 4:12</p>
          </div>

          <a
            href="/rooted-and-rekindled.pdf"
            download
            style={styles.downloadButton}
          >
            Download Complete Guide (PDF)
          </a>
        </div>
      </section>

      {/* Four Streams Framework Section */}
      <section style={styles.phasesSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.phasesSectionTitle}>The Marriage Formation Framework</h2>
          <p style={styles.phasesIntro}>This guide weaves together four streams of wisdom to help you build a thriving, God-honoring marriage.</p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '24px',
            marginTop: '40px'
          }} className="contents-grid">
            {frameworks.map((framework, index) => (
              <div key={index} style={{
                background: '#FFFDF9',
                borderRadius: '16px',
                padding: '28px 24px',
                boxShadow: '0 4px 20px rgba(45, 80, 72, 0.08)',
                border: '1px solid rgba(168, 198, 182, 0.3)',
                textAlign: 'center'
              }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #5B8A72 0%, #2D5048 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                  fontSize: '24px'
                }}>
                  {framework.icon}
                </div>
                <h4 style={{
                  color: '#2D5048',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  marginBottom: '4px'
                }}>{framework.title}</h4>
                <p style={{
                  color: '#5B8A72',
                  fontSize: '0.85rem',
                  fontStyle: 'italic',
                  marginBottom: '12px'
                }}>{framework.source}</p>
                <p style={{
                  color: '#4A5B52',
                  fontSize: '0.9rem',
                  lineHeight: '1.6',
                  margin: 0
                }}>{framework.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Five Sections Overview */}
      <section style={styles.guideContentsSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.contentsSectionTitle}>What's Inside the Guide</h2>

          <div style={styles.phasesGrid}>
            {sections.map((section) => (
              <div key={section.number} style={styles.phaseCard}>
                <div style={styles.phaseNumber}>{section.number}</div>
                <div style={styles.phaseContent}>
                  <h3 style={styles.phaseTitle}>{section.title}</h3>
                  <p style={styles.phaseDescription}>{section.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <a
              href="/rooted-and-rekindled.pdf"
              download
              style={styles.downloadButton}
            >
              Download the Full Guide
            </a>
          </div>
        </div>
      </section>

      {/* Partnership Note */}
      <section style={styles.partnershipNoteSection}>
        <div style={styles.sectionContainer}>
          <div style={styles.partnershipNote}>
            <h4 style={styles.partnershipNoteTitle}>Strengthen Your Marriage</h4>
            <p style={styles.partnershipNoteText}>
              Whether you're newlyweds or celebrating decades together, every marriage benefits from
              intentional investment. This guide provides a framework for deeper connection and renewed
              commitment, rooted in faith and supported by research.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.ctaTitle}>Looking for Marriage Support?</h2>
          <p style={styles.ctaText}>Our counselors specialize in helping couples build stronger, healthier relationships.</p>
          <button onClick={() => navigate('/contact')} style={styles.ctaButton}>
            Contact Us
          </button>
          <p style={{ marginTop: '20px', color: 'rgba(255,255,255,0.8)', fontSize: '15px' }}>
            {config.phone} • {config.email}
          </p>
        </div>
      </section>
    </div>
  );
};

// ROOTED & CONNECTED PAGE (Relational Guide)
const RootedAndConnectedPage = () => {
  const navigate = useNavigate();

  const sections = [
    {
      number: 1,
      title: "The Order of a Rooted Life",
      subtitle: "The Foundation",
      description: "Christ first, the family of God second, and intentional rhythms built on both."
    },
    {
      number: 2,
      title: "The Heart of Covenant Friendship",
      subtitle: "The Purpose",
      description: "Gospel-shaped love and loyalty in all your relationships."
    },
    {
      number: 3,
      title: "The Secure Bond in Community",
      subtitle: "The Connection",
      description: "Safe, honest connection with others through accessibility, responsiveness, and engagement."
    },
    {
      number: 4,
      title: "Investing at the Heart Level",
      subtitle: "The Practice",
      description: "Rhythms that keep love and community growing daily, weekly, monthly, and yearly."
    },
    {
      number: 5,
      title: "The 14 Days to Valentine's",
      subtitle: "The Plan",
      description: "February 1-14, 2027: One small, intentional step each day to practice gospel love."
    }
  ];

  const frameworks = [
    {
      icon: "💛",
      title: "Covenant Love",
      source: "Timothy Keller & C.S. Lewis",
      description: "Gospel friendship as a covenant commitment, not consumer convenience."
    },
    {
      icon: "✝️",
      title: "Sacred Purpose",
      source: "1 Corinthians 7 & Spiritual Formation",
      description: "Every season of life is an arena where God shapes our character."
    },
    {
      icon: "🤝",
      title: "Secure Connection",
      source: "Dr. Sue Johnson",
      description: "Being accessible, responsive, and engaged with the people God has placed around us."
    },
    {
      icon: "🏠",
      title: "Everyday Investment",
      source: "Biblical Community & Hospitality",
      description: "Deep belonging built through ordinary, repeated choices of presence and prayer."
    }
  ];

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Hero Section */}
      <section style={{
        ...styles.guideHeroSection,
        background: 'linear-gradient(135deg, #2D5048 0%, #5B8A72 100%)'
      }}>
        <div style={styles.sectionContainer}>
          <span style={{ ...styles.sectionLabel, color: 'rgba(255,255,255,0.85)' }}>Relational Formation Guide</span>
          <h1 style={{ ...styles.guideTitle, color: '#FFFDF9' }}>Rooted & Connected</h1>
          <p style={{ ...styles.guideSubtitle, color: 'rgba(255,255,255,0.9)' }}>Covenant friendship, secure connection, and practical rhythms for every season of life</p>

          <div style={styles.guideQuote}>
            <p style={styles.quoteText}>"A friend loves at all times, and a brother is born for a time of adversity."</p>
            <p style={styles.quoteRef}>Proverbs 17:17</p>
          </div>

          <a
            href="/rooted-and-connected.pdf"
            download
            style={styles.downloadButton}
          >
            Download Complete Guide (PDF)
          </a>
        </div>
      </section>

      {/* Four Streams Framework Section */}
      <section style={styles.phasesSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.phasesSectionTitle}>The Relational Formation Framework</h2>
          <p style={styles.phasesIntro}>Whether you are single, dating, divorced, or widowed, this guide draws on four streams of wisdom to help you build deeply rooted, gospel-centered relationships.</p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '24px',
            marginTop: '40px'
          }} className="contents-grid">
            {frameworks.map((framework, index) => (
              <div key={index} style={{
                background: '#FFFDF9',
                borderRadius: '16px',
                padding: '28px 24px',
                boxShadow: '0 4px 20px rgba(45, 80, 72, 0.08)',
                border: '1px solid rgba(168, 198, 182, 0.3)',
                textAlign: 'center'
              }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #5B8A72 0%, #2D5048 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                  fontSize: '24px'
                }}>
                  {framework.icon}
                </div>
                <h4 style={{
                  color: '#2D5048',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  marginBottom: '4px'
                }}>{framework.title}</h4>
                <p style={{
                  color: '#5B8A72',
                  fontSize: '0.85rem',
                  fontStyle: 'italic',
                  marginBottom: '12px'
                }}>{framework.source}</p>
                <p style={{
                  color: '#4A5B52',
                  fontSize: '0.9rem',
                  lineHeight: '1.6',
                  margin: 0
                }}>{framework.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Five Sections Overview */}
      <section style={styles.guideContentsSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.contentsSectionTitle}>What's Inside the Guide</h2>

          <div style={styles.phasesGrid}>
            {sections.map((section) => (
              <div key={section.number} style={styles.phaseCard}>
                <div style={styles.phaseNumber}>{section.number}</div>
                <div style={styles.phaseContent}>
                  <h3 style={styles.phaseTitle}>{section.title}</h3>
                  <p style={styles.phaseAges}>{section.subtitle}</p>
                  <p style={styles.phaseDescription}>{section.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <a
              href="/rooted-and-connected.pdf"
              download
              style={styles.downloadButton}
            >
              Download the Full Guide
            </a>
          </div>
        </div>
      </section>

      {/* Partnership Note */}
      <section style={styles.partnershipNoteSection}>
        <div style={styles.sectionContainer}>
          <div style={styles.partnershipNote}>
            <h4 style={styles.partnershipNoteTitle}>For Every Season of Life</h4>
            <p style={styles.partnershipNoteText}>
              Human beings were never meant to walk alone. Whether you're single, dating, divorced, or widowed,
              this guide offers practical wisdom for building covenant friendships and community that reflect
              the love of Christ. Use it on your own, with a close friend, or in your small group.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.ctaTitle}>Need Support on Your Journey?</h2>
          <p style={styles.ctaText}>Our counselors are here to help you navigate relationships in every season of life.</p>
          <button onClick={() => navigate('/contact')} style={styles.ctaButton}>
            Contact Us
          </button>
          <p style={{ marginTop: '20px', color: 'rgba(255,255,255,0.8)', fontSize: '15px' }}>
            {config.phone} • {config.email}
          </p>
        </div>
      </section>
    </div>
  );
};

// THRIVING THE HOLIDAYS PAGE
const ThrivingTheHolidaysPage = () => {
  const navigate = useNavigate();

  const phases = [
    {
      number: 1,
      title: "Early Childhood",
      ages: "Ages 3-4½",
      stage: "Preschool / Pre-K",
      role: "The Commander",
      description: "Providing a safe perimeter of routines and calm amidst holiday chaos."
    },
    {
      number: 2,
      title: "Middle Childhood",
      ages: "Ages 5-7",
      stage: "Kindergarten - 2nd Grade",
      role: "The Coach",
      description: "Guiding excitement and expectations while maintaining healthy limits."
    },
    {
      number: 3,
      title: "Pre-Adolescence",
      ages: "Ages 8-10",
      stage: "3rd - 5th Grade",
      role: "The Captain",
      description: "Navigating social dynamics and family gatherings with growing awareness."
    },
    {
      number: 4,
      title: "Early Adolescence",
      ages: "Ages 11-12",
      stage: "6th - 7th Grade",
      role: "The Counselor",
      description: "Listening to anxieties and helping process complex family emotions."
    },
    {
      number: 5,
      title: "High School & Adulthood",
      ages: "Ages 13-18+",
      stage: "9th Grade & Beyond",
      role: "The Consultant",
      description: "Respecting their independence while staying available for support."
    }
  ];

  const frameworks = [
    {
      icon: "🪞",
      title: "Heart Mirror",
      source: "Dan Allender",
      description: "Recognizing what your child's behavior exposes in your own heart."
    },
    {
      icon: "🧠",
      title: "Phase Wisdom",
      source: "Daystar Counseling",
      description: "Honoring your child's emotional and neurological limits this season."
    },
    {
      icon: "🕯️",
      title: "Household Liturgies",
      source: "Justin Whitmel Earley",
      description: "Protecting rhythms of prayer, mealtime, and rest that form hearts in the gospel."
    },
    {
      icon: "⚙️",
      title: "Habit Mechanics",
      source: "James Clear",
      description: "Using micro-steps and environmental design to lower friction for peace."
    }
  ];

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Hero Section */}
      <section style={{
        ...styles.guideHeroSection,
        background: 'linear-gradient(135deg, #2D5048 0%, #5B8A72 100%)'
      }}>
        <div style={styles.sectionContainer}>
          <span style={{ ...styles.sectionLabel, color: 'rgba(255,255,255,0.85)' }}>A Gospel-Centered Guide</span>
          <h1 style={{ ...styles.guideTitle, color: '#FFFDF9' }}>Thriving the Holidays</h1>
          <p style={{ ...styles.guideSubtitle, color: 'rgba(255,255,255,0.9)' }}>Seasonal rhythms, heart reflection, and grace for every age at home</p>

          <div style={styles.guideQuote}>
            <p style={styles.quoteText}>"Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid."</p>
            <p style={styles.quoteRef}>John 14:27</p>
          </div>

          <a
            href="/thriving-the-holidays.pdf"
            download
            style={styles.downloadButton}
          >
            Download Complete Guide (PDF)
          </a>
        </div>
      </section>

      {/* Four Frameworks Section */}
      <section style={styles.phasesSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.phasesSectionTitle}>The Holiday Formation Framework</h2>
          <p style={styles.phasesIntro}>When holiday expectations hit, our household scaffolding crumbles. These four frameworks help you navigate the season with peace.</p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '24px',
            marginTop: '40px'
          }} className="contents-grid">
            {frameworks.map((framework, index) => (
              <div key={index} style={{
                background: '#FFFDF9',
                borderRadius: '16px',
                padding: '28px 24px',
                boxShadow: '0 4px 20px rgba(45, 80, 72, 0.08)',
                border: '1px solid rgba(168, 198, 182, 0.3)',
                textAlign: 'center'
              }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #5B8A72 0%, #2D5048 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                  fontSize: '24px'
                }}>
                  {framework.icon}
                </div>
                <h4 style={{
                  color: '#2D5048',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  marginBottom: '4px'
                }}>{framework.title}</h4>
                <p style={{
                  color: '#5B8A72',
                  fontSize: '0.85rem',
                  fontStyle: 'italic',
                  marginBottom: '12px'
                }}>{framework.source}</p>
                <p style={{
                  color: '#4A5B52',
                  fontSize: '0.9rem',
                  lineHeight: '1.6',
                  margin: 0
                }}>{framework.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Five Phases Section */}
      <section style={styles.guideContentsSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.contentsSectionTitle}>Phase-by-Phase Guidance</h2>
          <p style={styles.phasesIntro}>Each phase of your child's development calls for a different parenting posture during the holidays.</p>

          <div style={styles.phasesGrid}>
            {phases.map((phase) => (
              <div key={phase.number} style={styles.phaseCard}>
                <div style={styles.phaseNumber}>{phase.number}</div>
                <div style={styles.phaseContent}>
                  <h3 style={styles.phaseTitle}>{phase.title}</h3>
                  <p style={styles.phaseAges}>{phase.ages}</p>
                  <p style={styles.phaseStage}>{phase.stage}</p>
                  <div style={styles.phaseRoleBox}>
                    <span style={styles.phaseRoleLabel}>Your Posture:</span>
                    <span style={styles.phaseRole}>{phase.role}</span>
                  </div>
                  <p style={styles.phaseDescription}>{phase.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <a
              href="/thriving-the-holidays.pdf"
              download
              style={styles.downloadButton}
            >
              Download the Full Guide
            </a>
          </div>
        </div>
      </section>

      {/* Partnership Note */}
      <section style={styles.partnershipNoteSection}>
        <div style={styles.sectionContainer}>
          <div style={styles.partnershipNote}>
            <h4 style={styles.partnershipNoteTitle}>Peace This Season</h4>
            <p style={styles.partnershipNoteText}>
              The holidays can be overwhelming, but they don't have to be. This guide helps you shift from
              performance to presence, anchoring your family in the real purpose of the season: honoring
              Christ, connecting intentionally, and communicating His love.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <div style={styles.sectionContainer}>
          <h2 style={styles.ctaTitle}>Need Support This Season?</h2>
          <p style={styles.ctaText}>Our counselors are here to help your family navigate the holidays with grace.</p>
          <button onClick={() => navigate('/contact')} style={styles.ctaButton}>
            Contact Us
          </button>
          <p style={{ marginTop: '20px', color: 'rgba(255,255,255,0.8)', fontSize: '15px' }}>
            {config.phone} • {config.email}
          </p>
        </div>
      </section>
    </div>
  );
};

// MAIN APP COMPONENT
const App = () => {
  return (
    <div style={styles.container}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Outfit:wght@300;400;500;600&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; }
        a { text-decoration: none; }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes mountainRise {
          from { opacity: 0; transform: translateY(100px) scale(0.9); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        
        .mountain-1 { animation: mountainRise 1.5s ease-out 0.2s forwards; opacity: 0; }
        .mountain-2 { animation: mountainRise 1.5s ease-out 0.4s forwards; opacity: 0; }
        .mountain-3 { animation: mountainRise 1.5s ease-out 0.6s forwards; opacity: 0; }
        
        .fade-in { animation: fadeInUp 0.8s ease-out forwards; }
        
        .nav-link { transition: all 0.2s ease; text-decoration: none; }
        .nav-link:hover { color: #5B8A72 !important; }
        
        .cta-button { transition: all 0.3s ease; }
        .cta-button:hover { transform: translateY(-3px); box-shadow: 0 15px 35px rgba(91, 138, 114, 0.4); }
        
        .service-card { transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
        .service-card:hover { transform: translateY(-8px); box-shadow: 0 25px 50px rgba(45, 80, 72, 0.15); }
        
        .service-card-photo { transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
        .service-card-photo:hover { transform: translateY(-8px); box-shadow: 0 25px 50px rgba(45, 80, 72, 0.15); }
        .service-card-photo:hover img { transform: scale(1.05); }
        
        .service-card-large { transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
        .service-card-large:hover { transform: translateY(-5px); box-shadow: 0 20px 40px rgba(45, 80, 72, 0.12); }
        .service-card-large:hover img { transform: scale(1.05); }
        
        .team-card { transition: all 0.3s ease; }
        .team-card:hover { transform: scale(1.02); }
        
        .testimonial-card { transition: all 0.3s ease; }
        .testimonial-card:hover { transform: translateY(-5px); background: rgba(255,255,255,0.1); }
        
        .faq-item { transition: all 0.3s ease; cursor: pointer; }
        .faq-item:hover { background: rgba(91, 138, 114, 0.03); }
        
        .footer-link { transition: all 0.2s ease; display: block; }
        .footer-link:hover { color: white !important; }
        
        .secondary-cta { transition: all 0.2s ease; }
        .secondary-cta:hover { transform: translateX(5px); }
        
        .submit-btn { transition: all 0.3s ease; }
        .submit-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 25px rgba(91, 138, 114, 0.3); }
        
        input:focus, textarea:focus {
          border-color: #5B8A72 !important;
          box-shadow: 0 0 0 3px rgba(91, 138, 114, 0.1);
          outline: none;
        }
        
        /* MOBILE STYLES */
        @media (max-width: 1024px) {
          .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .services-grid-5 .service-card-photo { width: calc(50% - 12px) !important; max-width: none !important; }
          .team-grid, .team-grid-3 { grid-template-columns: repeat(2, 1fr) !important; }
          .team-row-2 { flex-wrap: wrap !important; }
          .team-row-2 > div { width: calc(50% - 12px) !important; min-width: auto !important; }
          .testimonials-grid { grid-template-columns: 1fr !important; }
          .insurance-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .rights-grid { grid-template-columns: 1fr !important; }
          .contents-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: flex !important; }
          
          .services-grid { grid-template-columns: 1fr !important; }
          .services-grid-5 { flex-direction: column !important; align-items: center !important; }
          .services-grid-5 .service-card-photo { width: 100% !important; max-width: 100% !important; min-width: auto !important; }
          .team-grid, .team-grid-3 { grid-template-columns: 1fr !important; }
          .team-row-2 { flex-direction: column !important; align-items: center !important; }
          .team-row-2 > div { width: 100% !important; max-width: 350px !important; }
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .location-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .contents-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .insurance-grid { grid-template-columns: 1fr !important; }
          
          .service-card-large {
            flex-direction: column !important;
          }
          .service-card-large > div:first-child {
            width: 100% !important;
            min-width: 100% !important;
            height: 200px !important;
          }
          
          .form-row { grid-template-columns: 1fr !important; }
          
          .footer-main { 
            flex-direction: column !important; 
            gap: 40px !important;
            text-align: center;
          }
          .footer-links { 
            flex-direction: column !important; 
            gap: 32px !important;
            width: 100%;
          }
          .footer-column {
            align-items: center;
          }
          .footer-link {
            text-align: center;
          }
          .footer-address {
            text-align: center;
          }
          
          .hero-content {
            padding: 0 16px;
          }
          
          .telehealth-banner {
            flex-direction: column !important;
            text-align: center;
            gap: 20px !important;
          }
          .telehealth-banner > div {
            text-align: center;
          }
          .telehealth-banner button {
            margin-left: 0 !important;
          }
          
          .partner-card {
            flex-direction: column !important;
            text-align: center !important;
            padding: 30px 24px !important;
          }
          .partner-card > div:last-child {
            text-align: center !important;
          }
          
          .bio-header {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
          }
          .bio-header-content {
            text-align: center !important;
          }
          
          .photo-gallery-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        
        /* Bio list bullet styles */
        .bio-list li::before {
          content: "•";
          color: #5B8A72;
          font-weight: bold;
          position: absolute;
          left: 0;
        }
      `}</style>

      <ScrollToTop />
      <Navigation />
      
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/team/:slug" element={<BioPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/resources/growing-up-in-grace" element={<GrowingUpInGracePage />} />
          <Route path="/resources/rooted-and-rekindled" element={<RootedAndRekindledPage />} />
          <Route path="/resources/rooted-and-connected" element={<RootedAndConnectedPage />} />
          <Route path="/resources/thriving-the-holidays" element={<ThrivingTheHolidaysPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        </Routes>
      </main>
      
      <Footer />
    </div>
  );
};

// STYLES
const styles = {
  container: {
    fontFamily: "'Outfit', sans-serif",
    background: '#FFFDF9',
    color: '#2D3B35',
    minHeight: '100vh'
  },
  
  // Navigation
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    padding: '12px 0',
    transition: 'all 0.3s ease'
  },
  navContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    textDecoration: 'none'
  },
  logoImage: {
    height: '40px',
    width: 'auto'
  },
  logoText: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '18px',
    fontWeight: '600',
    color: '#2D5048'
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '28px'
  },
  navLink: {
    background: 'none',
    border: 'none',
    color: '#2D3B35',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    fontFamily: "'Outfit', sans-serif",
    padding: '8px 0'
  },
  navCta: {
    background: 'linear-gradient(135deg, #5B8A72 0%, #2D5048 100%)',
    color: 'white',
    padding: '10px 20px',
    borderRadius: '30px',
    fontSize: '14px',
    fontWeight: '600'
  },
  mobileToggle: {
    display: 'none',
    background: 'none',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    color: '#2D3B35',
    padding: '8px'
  },
  mobileMenu: {
    position: 'fixed',
    top: 0,
    right: 0,
    bottom: 0,
    width: '280px',
    background: 'white',
    zIndex: 1001,
    padding: '80px 32px 32px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    boxShadow: '-10px 0 30px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s ease'
  },
  mobileMenuItem: {
    background: 'none',
    border: 'none',
    textAlign: 'left',
    padding: '16px 0',
    fontSize: '18px',
    fontWeight: '500',
    color: '#2D3B35',
    cursor: 'pointer',
    fontFamily: "'Outfit', sans-serif",
    borderBottom: '1px solid rgba(45, 80, 72, 0.1)',
    display: 'block',
    textDecoration: 'none'
  },
  mobileCta: {
    background: 'linear-gradient(135deg, #5B8A72 0%, #2D5048 100%)',
    color: 'white',
    padding: '16px 24px',
    borderRadius: '30px',
    fontSize: '16px',
    fontWeight: '600',
    marginTop: '24px',
    textAlign: 'center',
    display: 'block'
  },
  mobileOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.3)',
    zIndex: 1000
  },

  // Hero
  hero: {
    position: 'relative',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '120px 24px 80px',
    overflow: 'hidden'
  },
  heroBackground: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(180deg, #F7F5F0 0%, #FFFDF9 100%)',
    zIndex: 0
  },
  mountainsSvg: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    height: '400px'
  },
  heroContent: {
    position: 'relative',
    zIndex: 1,
    textAlign: 'center',
    maxWidth: '700px'
  },
  heroTagline: {
    fontSize: '14px',
    fontWeight: '600',
    letterSpacing: '3px',
    textTransform: 'uppercase',
    color: '#5B8A72',
    marginBottom: '20px'
  },
  heroTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(36px, 7vw, 64px)',
    fontWeight: '400',
    lineHeight: '1.1',
    color: '#2D3B35',
    marginBottom: '24px'
  },
  heroSubtitle: {
    fontSize: '17px',
    lineHeight: '1.7',
    color: '#5A6B62',
    marginBottom: '36px'
  },
  heroCtas: {
    display: 'flex',
    gap: '16px',
    justifyContent: 'center',
    flexWrap: 'wrap'
  },
  primaryCta: {
    background: 'linear-gradient(135deg, #5B8A72 0%, #2D5048 100%)',
    color: 'white',
    padding: '16px 32px',
    borderRadius: '40px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '600',
    fontFamily: "'Outfit', sans-serif"
  },
  secondaryCta: {
    color: '#5B8A72',
    padding: '16px 24px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '600',
    fontFamily: "'Outfit', sans-serif"
  },

  // About Section
  aboutSection: {
    padding: '100px 24px',
    background: '#FFFDF9'
  },
  aboutContainer: {
    maxWidth: '1100px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '60px',
    alignItems: 'center'
  },
  aboutContent: {},
  sectionLabel: {
    display: 'inline-block',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '3px',
    textTransform: 'uppercase',
    color: '#5B8A72',
    marginBottom: '16px'
  },
  aboutTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(26px, 4vw, 36px)',
    fontWeight: '500',
    lineHeight: '1.2',
    color: '#2D3B35',
    marginBottom: '24px'
  },
  aboutText: {
    fontSize: '15px',
    lineHeight: '1.8',
    color: '#5A6B62',
    marginBottom: '16px'
  },
  aboutFeatures: {
    marginTop: '28px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  featureItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    fontSize: '14px',
    color: '#2D3B35'
  },
  featureIcon: {
    color: '#5B8A72',
    fontWeight: '700',
    marginTop: '2px'
  },
  aboutVisual: {
    display: 'flex',
    justifyContent: 'center'
  },
  visualCard: {
    background: 'linear-gradient(135deg, #5B8A72 0%, #2D5048 100%)',
    padding: '48px 40px',
    borderRadius: '20px',
    maxWidth: '360px',
    boxShadow: '0 25px 50px rgba(45, 80, 72, 0.2)'
  },
  visualQuote: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(18px, 2.5vw, 24px)',
    fontStyle: 'italic',
    color: 'white',
    lineHeight: '1.5',
    marginBottom: '20px'
  },
  visualAttribution: {
    fontSize: '14px',
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '500'
  },

  // Partner Section
  partnerSection: {
    padding: '80px 24px',
    background: 'linear-gradient(180deg, #F7F5F0 0%, #FFFDF9 100%)',
    textAlign: 'center'
  },
  partnerCard: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '40px',
    background: 'white',
    padding: '40px 50px',
    borderRadius: '20px',
    boxShadow: '0 4px 25px rgba(45, 80, 72, 0.08)',
    maxWidth: '800px',
    margin: '30px auto 0',
    flexWrap: 'wrap'
  },
  partnerLogoWrapper: {
    flex: '0 0 auto'
  },
  partnerLogo: {
    maxHeight: '100px',
    maxWidth: '200px',
    objectFit: 'contain'
  },
  partnerContent: {
    flex: '1 1 300px',
    textAlign: 'left'
  },
  partnerName: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '24px',
    fontWeight: '600',
    color: '#2D3B35',
    marginBottom: '10px'
  },
  partnerDescription: {
    fontSize: '15px',
    color: '#5A6B62',
    lineHeight: '1.7'
  },

  // Photo Gallery Section
  photoGallerySection: {
    padding: '0',
    background: '#FFFDF9',
    overflow: 'hidden'
  },
  photoGalleryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(6, 1fr)',
    gap: '4px'
  },
  photoGalleryItem: {
    aspectRatio: '1',
    overflow: 'hidden',
    background: 'linear-gradient(135deg, #A8C6B6 0%, #5B8A72 100%)'
  },
  photoGalleryImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s ease',
    display: 'block'
  },

  // Services Section
  servicesSection: {
    padding: '100px 24px',
    background: 'linear-gradient(180deg, #F7F5F0 0%, #FFFDF9 100%)'
  },
  sectionContainer: {
    maxWidth: '1100px',
    margin: '0 auto'
  },
  sectionTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(28px, 5vw, 40px)',
    fontWeight: '500',
    color: '#2D3B35',
    marginBottom: '16px',
    textAlign: 'center'
  },
  sectionSubtitle: {
    fontSize: '16px',
    color: '#5A6B62',
    textAlign: 'center',
    maxWidth: '600px',
    margin: '0 auto 50px',
    lineHeight: '1.7'
  },
  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px'
  },
  // New 5-item grid for services with photos - uses flexbox to center last row
  servicesGrid5: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '24px',
    maxWidth: '1100px',
    margin: '0 auto'
  },
  serviceCardPhoto: {
    background: 'white',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(45, 80, 72, 0.08)',
    border: '1px solid rgba(45, 80, 72, 0.06)',
    overflow: 'hidden',
    transition: 'all 0.3s ease',
    width: 'calc(33.333% - 16px)',
    minWidth: '300px',
    maxWidth: '350px',
    flex: '1 1 calc(33.333% - 16px)'
  },
  serviceCardImageWrapper: {
    position: 'relative',
    height: '180px',
    overflow: 'hidden',
    background: 'linear-gradient(135deg, #A8C6B6 0%, #5B8A72 100%)'
  },
  serviceCardImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.4s ease'
  },
  serviceCardImageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60px',
    background: 'linear-gradient(to top, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 100%)'
  },
  serviceCardContent: {
    padding: '24px'
  },
  serviceCard: {
    background: 'white',
    padding: '32px 24px',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(45, 80, 72, 0.06)',
    border: '1px solid rgba(45, 80, 72, 0.06)'
  },
  serviceIconWrapper: {
    width: '52px',
    height: '52px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, rgba(91, 138, 114, 0.1) 0%, rgba(45, 80, 72, 0.1) 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '20px',
    color: '#5B8A72'
  },
  serviceTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '20px',
    fontWeight: '600',
    color: '#2D3B35',
    marginBottom: '12px'
  },
  serviceDescription: {
    fontSize: '14px',
    color: '#5A6B62',
    lineHeight: '1.7',
    marginBottom: '16px'
  },
  serviceLink: {
    fontSize: '14px',
    color: '#5B8A72',
    fontWeight: '600'
  },

  // Services Page
  servicesPageSection: {
    padding: '60px 24px',
    background: '#FFFDF9'
  },
  servicesGridLarge: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '24px'
  },
  servicesListLarge: {
    display: 'flex',
    flexDirection: 'column',
    gap: '32px'
  },
  serviceCardWithPhoto: {
    background: 'white',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(45, 80, 72, 0.06)',
    border: '1px solid rgba(45, 80, 72, 0.06)',
    display: 'flex',
    overflow: 'hidden',
    transition: 'all 0.3s ease'
  },
  serviceCardPhotoLeft: {
    width: '280px',
    minWidth: '280px',
    background: 'linear-gradient(135deg, #A8C6B6 0%, #5B8A72 100%)',
    overflow: 'hidden'
  },
  serviceCardPhotoImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.4s ease'
  },
  serviceCardRightContent: {
    padding: '32px',
    flex: 1
  },
  serviceCardLarge: {
    background: 'white',
    padding: '36px',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(45, 80, 72, 0.06)',
    border: '1px solid rgba(45, 80, 72, 0.06)',
    display: 'flex',
    gap: '28px',
    alignItems: 'flex-start'
  },
  serviceIconWrapperLarge: {
    width: '64px',
    height: '64px',
    minWidth: '64px',
    borderRadius: '14px',
    background: 'linear-gradient(135deg, rgba(91, 138, 114, 0.1) 0%, rgba(45, 80, 72, 0.1) 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#5B8A72'
  },
  serviceTitleLarge: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '24px',
    fontWeight: '600',
    color: '#2D3B35',
    marginBottom: '8px'
  },
  serviceDescriptionLarge: {
    fontSize: '15px',
    color: '#5A6B62',
    lineHeight: '1.7',
    marginBottom: '16px'
  },
  serviceDetails: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px'
  },
  serviceTag: {
    background: 'rgba(91, 138, 114, 0.1)',
    color: '#5B8A72',
    padding: '6px 14px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600'
  },

  // Team Page
  teamGridPage: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '24px',
    maxWidth: '1000px',
    margin: '0 auto'
  },
  teamCardPage: {
    textAlign: 'center',
    padding: '32px 24px',
    borderRadius: '16px',
    background: 'white',
    boxShadow: '0 4px 20px rgba(45, 80, 72, 0.06)',
    border: '1px solid rgba(45, 80, 72, 0.06)'
  },
  teamImageWrapperPage: {
    width: '140px',
    height: '140px',
    borderRadius: '50%',
    overflow: 'hidden',
    margin: '0 auto 20px',
    background: 'linear-gradient(135deg, #A8C6B6 0%, #5B8A72 100%)',
    position: 'relative'
  },
  teamImagePage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s ease'
  },
  teamAvatarFallback: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '36px',
    fontWeight: '600',
    color: 'white',
    fontFamily: "'Cormorant Garamond', serif"
  },
  teamNamePage: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '22px',
    fontWeight: '600',
    color: '#2D3B35',
    marginBottom: '4px'
  },
  teamRolePage: {
    fontSize: '14px',
    color: '#5A6B62',
    marginBottom: '12px'
  },
  teamSpecialtyPage: {
    fontSize: '12px',
    color: '#5B8A72',
    fontWeight: '600',
    background: 'rgba(91, 138, 114, 0.1)',
    padding: '6px 14px',
    borderRadius: '20px',
    display: 'inline-block'
  },
  viewBioLink: {
    display: 'block',
    marginTop: '16px',
    fontSize: '14px',
    color: '#5B8A72',
    fontWeight: '500'
  },

  // Bio Page
  backLink: {
    background: 'none',
    border: 'none',
    color: '#5B8A72',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    padding: '0'
  },
  bioHeaderSection: {
    padding: '40px 32px 60px',
    background: 'linear-gradient(180deg, #FFFDF9 0%, #F7F5F0 100%)'
  },
  bioHeader: {
    display: 'flex',
    gap: '40px',
    alignItems: 'flex-start',
    flexWrap: 'wrap'
  },
  bioImageWrapper: {
    width: '200px',
    height: '200px',
    borderRadius: '50%',
    overflow: 'hidden',
    flexShrink: 0,
    background: 'linear-gradient(135deg, #A8C6B6 0%, #5B8A72 100%)',
    boxShadow: '0 10px 30px rgba(45, 80, 72, 0.15)',
    position: 'relative'
  },
  bioImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  bioAvatarFallback: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '48px',
    fontWeight: '600',
    color: 'white',
    fontFamily: "'Cormorant Garamond', serif",
    position: 'absolute',
    top: 0,
    left: 0
  },
  bioHeaderContent: {
    flex: 1,
    minWidth: '280px'
  },
  bioName: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(28px, 4vw, 36px)',
    fontWeight: '600',
    color: '#2D3B35',
    marginBottom: '8px'
  },
  bioRole: {
    fontSize: '18px',
    color: '#5B8A72',
    fontWeight: '600',
    marginBottom: '12px'
  },
  bioCredentials: {
    fontSize: '15px',
    color: '#5A6B62',
    lineHeight: '1.6',
    marginBottom: '8px'
  },
  bioLicenses: {
    fontSize: '13px',
    color: '#7A8B82',
    fontStyle: 'italic'
  },
  bioContentSection: {
    padding: '40px 32px 60px',
    background: '#FFFDF9'
  },
  bioContent: {
    maxWidth: '800px',
    margin: '0 auto'
  },
  bioSection: {
    marginBottom: '32px'
  },
  bioSectionTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '22px',
    fontWeight: '600',
    color: '#2D3B35',
    marginBottom: '12px'
  },
  bioParagraph: {
    fontSize: '15px',
    color: '#4A5B52',
    lineHeight: '1.7',
    marginBottom: '12px'
  },
  bioList: {
    listStyle: 'none',
    padding: 0,
    margin: 0
  },
  bioListItem: {
    fontSize: '15px',
    color: '#4A5B52',
    lineHeight: '1.6',
    paddingLeft: '24px',
    position: 'relative',
    marginBottom: '8px'
  },
  bioCta: {
    marginTop: '40px',
    padding: '32px',
    background: 'linear-gradient(135deg, rgba(91, 138, 114, 0.1) 0%, rgba(45, 80, 72, 0.05) 100%)',
    borderRadius: '16px',
    textAlign: 'center'
  },
  bioCtaTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '24px',
    fontWeight: '500',
    color: '#2D3B35',
    marginBottom: '20px'
  },

  // Testimonials
  testimonialsSection: {
    padding: '100px 24px',
    background: 'linear-gradient(135deg, #2D5048 0%, #1A3530 100%)'
  },
  sectionLabelLight: {
    display: 'block',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '3px',
    textTransform: 'uppercase',
    color: '#A8C6B6',
    marginBottom: '16px',
    textAlign: 'center'
  },
  sectionTitleLight: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(28px, 5vw, 40px)',
    fontWeight: '500',
    color: 'white',
    marginBottom: '50px',
    textAlign: 'center'
  },
  testimonialsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px'
  },
  testimonialCard: {
    background: 'rgba(255,255,255,0.05)',
    padding: '32px',
    borderRadius: '16px'
  },
  testimonialQuote: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '48px',
    color: '#5B8A72',
    lineHeight: '0.5',
    marginBottom: '16px'
  },
  testimonialText: {
    fontSize: '15px',
    color: 'rgba(255,255,255,0.9)',
    lineHeight: '1.8',
    fontStyle: 'italic',
    marginBottom: '16px'
  },
  testimonialAuthor: {
    fontSize: '14px',
    color: '#A8C6B6',
    fontWeight: '600'
  },

  // CTA Section
  ctaSection: {
    padding: '80px 24px',
    background: 'linear-gradient(135deg, #5B8A72 0%, #2D5048 100%)',
    textAlign: 'center'
  },
  ctaTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(26px, 4vw, 36px)',
    fontWeight: '500',
    color: 'white',
    marginBottom: '16px'
  },
  ctaText: {
    fontSize: '17px',
    color: 'rgba(255,255,255,0.9)',
    marginBottom: '28px'
  },
  ctaButton: {
    background: 'white',
    color: '#2D5048',
    padding: '16px 36px',
    borderRadius: '40px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: '600',
    fontFamily: "'Outfit', sans-serif"
  },

  // Page Headers
  pageHeader: {
    padding: '80px 24px 60px',
    background: 'linear-gradient(180deg, #F7F5F0 0%, #FFFDF9 100%)',
    textAlign: 'center'
  },
  pageTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(32px, 6vw, 48px)',
    fontWeight: '500',
    color: '#2D3B35',
    marginBottom: '16px'
  },
  pageSubtitle: {
    fontSize: '17px',
    color: '#5A6B62',
    maxWidth: '600px',
    margin: '0 auto',
    lineHeight: '1.7'
  },

  // Contact Page
  contactPageSection: {
    padding: '60px 24px 100px',
    background: '#FFFDF9'
  },
  contactPageGrid: {
    maxWidth: '1000px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '60px'
  },
  contactPageInfo: {},
  contactPageTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '28px',
    fontWeight: '500',
    color: '#2D3B35',
    marginBottom: '16px'
  },
  contactPageText: {
    fontSize: '15px',
    color: '#5A6B62',
    lineHeight: '1.8',
    marginBottom: '32px'
  },
  contactPageDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    marginBottom: '32px'
  },
  contactPageItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '14px',
    textDecoration: 'none',
    color: 'inherit'
  },
  contactPageIcon: { fontSize: '20px' },
  contactPageLabel: {
    fontSize: '12px',
    color: '#5A6B62',
    marginBottom: '2px'
  },
  contactPageValue: {
    fontSize: '15px',
    color: '#2D3B35',
    fontWeight: '500'
  },
  emergencyBox: {
    background: 'rgba(91, 138, 114, 0.08)',
    padding: '20px',
    borderRadius: '12px',
    borderLeft: '3px solid #5B8A72'
  },
  emergencyTitle: {
    fontSize: '15px',
    color: '#2D5048',
    fontWeight: '600',
    marginBottom: '8px'
  },
  emergencyText: {
    fontSize: '14px',
    color: '#5A6B62',
    lineHeight: '1.6'
  },
  
  // Location Section (Contact Page)
  locationSection: {
    padding: '80px 32px',
    background: 'linear-gradient(180deg, #F7F5F0 0%, #FFFDF9 100%)'
  },
  locationGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '60px',
    alignItems: 'center',
    maxWidth: '1000px',
    margin: '0 auto'
  },
  locationImageWrapper: {
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 15px 40px rgba(45, 80, 72, 0.12)'
  },
  locationImage: {
    width: '100%',
    height: 'auto',
    display: 'block'
  },
  locationContent: {
    padding: '20px 0'
  },
  locationTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '32px',
    fontWeight: '600',
    color: '#2D3B35',
    marginBottom: '16px'
  },
  locationText: {
    fontSize: '16px',
    color: '#5A6B62',
    lineHeight: '1.7',
    marginBottom: '24px'
  },
  locationAddress: {
    fontSize: '16px',
    color: '#2D3B35',
    lineHeight: '1.6',
    marginBottom: '20px'
  },
  directionsLink: {
    display: 'inline-block',
    color: '#5B8A72',
    fontSize: '16px',
    fontWeight: '600',
    textDecoration: 'none'
  },

  // Privacy Policy Page
  privacySection: {
    padding: '60px 32px 80px',
    background: '#FFFDF9'
  },
  privacyContainer: {
    maxWidth: '800px',
    margin: '0 auto'
  },
  privacyContent: {
    background: 'white',
    padding: '48px',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(45, 80, 72, 0.06)'
  },
  privacySectionTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '22px',
    fontWeight: '600',
    color: '#2D3B35',
    marginTop: '32px',
    marginBottom: '12px'
  },
  privacyText: {
    fontSize: '15px',
    color: '#4A5B52',
    lineHeight: '1.7',
    marginBottom: '12px'
  },
  privacyList: {
    paddingLeft: '24px',
    marginBottom: '16px'
  },
  privacyContactBox: {
    background: 'rgba(91, 138, 114, 0.08)',
    padding: '20px 24px',
    borderRadius: '12px',
    marginTop: '16px',
    fontSize: '15px',
    color: '#4A5B52',
    lineHeight: '1.8'
  },

  // Growing Up in Grace Page
  guideHeroSection: {
    padding: '80px 32px',
    background: 'linear-gradient(180deg, #F7F5F0 0%, #FFFDF9 100%)',
    textAlign: 'center'
  },
  guideTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: 'clamp(36px, 6vw, 56px)',
    fontWeight: '500',
    color: '#2D3B35',
    marginBottom: '12px'
  },
  guideSubtitle: {
    fontSize: '18px',
    color: '#5A6B62',
    fontStyle: 'italic',
    marginBottom: '40px'
  },
  guideQuote: {
    background: 'white',
    padding: '32px 40px',
    borderRadius: '16px',
    maxWidth: '600px',
    margin: '0 auto 40px',
    boxShadow: '0 4px 20px rgba(45, 80, 72, 0.06)'
  },
  quoteText: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '20px',
    fontStyle: 'italic',
    color: '#2D3B35',
    lineHeight: '1.6',
    marginBottom: '12px'
  },
  quoteRef: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#5B8A72',
    letterSpacing: '2px',
    textTransform: 'uppercase'
  },
  downloadButton: {
    display: 'inline-block',
    background: 'linear-gradient(135deg, #5B8A72 0%, #2D5048 100%)',
    color: 'white',
    padding: '16px 32px',
    borderRadius: '30px',
    fontSize: '16px',
    fontWeight: '600',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(91, 138, 114, 0.3)'
  },
  phasesSection: {
    padding: '80px 32px',
    background: '#FFFDF9'
  },
  phasesSectionTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '32px',
    fontWeight: '600',
    color: '#2D3B35',
    textAlign: 'center',
    marginBottom: '16px'
  },
  phasesIntro: {
    fontSize: '16px',
    color: '#5A6B62',
    textAlign: 'center',
    maxWidth: '600px',
    margin: '0 auto 48px',
    lineHeight: '1.7'
  },
  phasesGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    maxWidth: '900px',
    margin: '0 auto'
  },
  phaseCard: {
    display: 'flex',
    gap: '24px',
    background: 'white',
    padding: '28px 32px',
    borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(45, 80, 72, 0.06)',
    border: '1px solid rgba(45, 80, 72, 0.06)',
    alignItems: 'flex-start'
  },
  phaseNumber: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #5B8A72 0%, #2D5048 100%)',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
    fontWeight: '600',
    flexShrink: 0
  },
  phaseContent: {
    flex: 1
  },
  phaseTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '24px',
    fontWeight: '600',
    color: '#2D3B35',
    marginBottom: '4px'
  },
  phaseAges: {
    fontSize: '15px',
    fontWeight: '600',
    color: '#5B8A72',
    marginBottom: '4px'
  },
  phaseStage: {
    fontSize: '14px',
    color: '#7A8B82',
    marginBottom: '12px'
  },
  phaseRoleBox: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    background: 'rgba(91, 138, 114, 0.1)',
    padding: '6px 14px',
    borderRadius: '20px',
    marginBottom: '12px'
  },
  phaseRoleLabel: {
    fontSize: '12px',
    color: '#5A6B62'
  },
  phaseRole: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#2D5048'
  },
  phaseDescription: {
    fontSize: '14px',
    color: '#5A6B62',
    lineHeight: '1.6'
  },
  guideContentsSection: {
    padding: '80px 32px',
    background: 'linear-gradient(180deg, #F7F5F0 0%, #FFFDF9 100%)'
  },
  contentsSectionTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '32px',
    fontWeight: '600',
    color: '#2D3B35',
    textAlign: 'center',
    marginBottom: '48px'
  },
  contentsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '24px',
    maxWidth: '1000px',
    margin: '0 auto'
  },
  contentItem: {
    textAlign: 'center',
    padding: '24px 20px'
  },
  contentIcon: {
    fontSize: '32px',
    marginBottom: '16px'
  },
  contentTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#2D3B35',
    marginBottom: '8px'
  },
  contentText: {
    fontSize: '14px',
    color: '#5A6B62',
    lineHeight: '1.6'
  },
  partnershipNoteSection: {
    padding: '60px 32px',
    background: '#FFFDF9'
  },
  partnershipNote: {
    background: 'rgba(91, 138, 114, 0.08)',
    padding: '32px 40px',
    borderRadius: '16px',
    maxWidth: '800px',
    margin: '0 auto',
    borderLeft: '4px solid #5B8A72'
  },
  partnershipNoteTitle: {
    fontSize: '14px',
    fontWeight: '700',
    color: '#5B8A72',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    marginBottom: '12px'
  },
  partnershipNoteText: {
    fontSize: '15px',
    color: '#4A5B52',
    lineHeight: '1.7'
  },

  contactPageForm: {
    background: 'white',
    padding: '40px',
    borderRadius: '20px',
    boxShadow: '0 10px 40px rgba(45, 80, 72, 0.08)',
    border: '1px solid rgba(45, 80, 72, 0.06)'
  },
  formTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '24px',
    fontWeight: '600',
    color: '#2D3B35',
    marginBottom: '8px'
  },
  formNote: {
    fontSize: '13px',
    color: '#5A6B62',
    marginBottom: '28px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px'
  },
  formRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  formLabel: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#2D3B35'
  },
  formInput: {
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid rgba(45, 80, 72, 0.2)',
    fontSize: '15px',
    fontFamily: "'Outfit', sans-serif",
    width: '100%'
  },
  formTextarea: {
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid rgba(45, 80, 72, 0.2)',
    fontSize: '15px',
    fontFamily: "'Outfit', sans-serif",
    resize: 'vertical',
    minHeight: '120px',
    width: '100%'
  },
  smsConsentBox: {
    background: 'rgba(91, 138, 114, 0.05)',
    padding: '16px 20px',
    borderRadius: '12px',
    marginBottom: '20px',
    border: '1px solid rgba(91, 138, 114, 0.15)'
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    cursor: 'pointer'
  },
  checkbox: {
    width: '18px',
    height: '18px',
    marginTop: '2px',
    accentColor: '#5B8A72',
    cursor: 'pointer'
  },
  checkboxText: {
    fontSize: '14px',
    color: '#4A5B52',
    lineHeight: '1.5'
  },
  smsDisclosure: {
    fontSize: '12px',
    color: '#7A8B82',
    lineHeight: '1.5',
    marginTop: '10px',
    paddingLeft: '30px'
  },
  submitButton: {
    background: 'linear-gradient(135deg, #5B8A72 0%, #2D5048 100%)',
    color: 'white',
    padding: '14px 28px',
    borderRadius: '30px',
    border: 'none',
    fontSize: '15px',
    fontWeight: '600',
    fontFamily: "'Outfit', sans-serif",
    cursor: 'pointer',
    marginTop: '8px'
  },
  successMessage: {
    textAlign: 'center',
    padding: '40px 20px'
  },
  successIcon: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #5B8A72 0%, #2D5048 100%)',
    color: 'white',
    fontSize: '24px',
    marginBottom: '16px'
  },
  errorMessage: {
    textAlign: 'center',
    padding: '40px 20px'
  },
  errorIcon: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    background: '#e74c3c',
    color: 'white',
    fontSize: '24px',
    marginBottom: '16px'
  },

  // Telehealth
  telehealthBanner: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    background: 'linear-gradient(135deg, rgba(91, 138, 114, 0.08) 0%, rgba(168, 198, 182, 0.08) 100%)',
    padding: '28px 36px',
    borderRadius: '16px',
    border: '1px solid rgba(91, 138, 114, 0.15)',
    flexWrap: 'wrap'
  },
  telehealthIconWrapper: {
    color: '#5B8A72'
  },
  telehealthTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '20px',
    fontWeight: '600',
    color: '#2D3B35',
    marginBottom: '4px'
  },
  telehealthText: {
    fontSize: '14px',
    color: '#5A6B62'
  },
  telehealthCta: {
    marginLeft: 'auto',
    background: 'linear-gradient(135deg, #5B8A72 0%, #2D5048 100%)',
    color: 'white',
    padding: '12px 24px',
    borderRadius: '30px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    fontFamily: "'Outfit', sans-serif"
  },

  // Resources Page
  resourceSection: {
    padding: '60px 24px',
    background: '#FFFDF9'
  },
  resourceSectionTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '28px',
    fontWeight: '500',
    color: '#2D3B35',
    marginBottom: '16px',
    textAlign: 'center'
  },
  resourceSectionSubtitle: {
    fontSize: '15px',
    color: '#5A6B62',
    textAlign: 'center',
    marginBottom: '40px'
  },
  faqContainer: {
    maxWidth: '800px',
    margin: '0 auto'
  },
  faqItem: {
    background: 'white',
    borderRadius: '12px',
    marginBottom: '12px',
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(45, 80, 72, 0.05)',
    border: '1px solid rgba(45, 80, 72, 0.06)'
  },
  faqQuestion: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 24px',
    gap: '16px'
  },
  faqQuestionText: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '18px',
    fontWeight: '600',
    color: '#2D3B35',
    margin: 0
  },
  faqToggle: {
    color: '#5B8A72',
    fontSize: '12px',
    transition: 'transform 0.3s ease'
  },
  faqAnswer: {
    padding: '0 24px 20px',
    color: '#5A6B62',
    lineHeight: '1.7',
    fontSize: '15px'
  },
  insuranceGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '12px',
    marginBottom: '32px',
    maxWidth: '700px',
    margin: '0 auto 32px'
  },
  insuranceCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: 'white',
    padding: '16px 20px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(45, 80, 72, 0.05)',
    border: '1px solid rgba(45, 80, 72, 0.06)'
  },
  insuranceIcon: {
    color: '#5B8A72',
    fontWeight: '700',
    fontSize: '16px'
  },
  insuranceName: {
    fontSize: '14px',
    color: '#2D3B35',
    fontWeight: '500'
  },
  insuranceNote: {
    background: 'white',
    padding: '28px',
    borderRadius: '14px',
    boxShadow: '0 4px 20px rgba(45, 80, 72, 0.06)',
    lineHeight: '1.7',
    color: '#5A6B62',
    fontSize: '15px',
    border: '1px solid rgba(45, 80, 72, 0.06)',
    maxWidth: '700px',
    margin: '0 auto'
  },
  inlineLink: {
    color: '#5B8A72',
    fontWeight: '600',
    textDecoration: 'underline'
  },
  rightsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '24px',
    maxWidth: '900px',
    margin: '0 auto'
  },
  rightsCard: {
    background: 'white',
    padding: '32px',
    borderRadius: '14px',
    boxShadow: '0 4px 20px rgba(45, 80, 72, 0.06)',
    border: '1px solid rgba(45, 80, 72, 0.06)'
  },
  rightsList: {
    paddingLeft: '20px',
    lineHeight: '2',
    color: '#5A6B62',
    fontSize: '14px'
  },
  privacyContainer: {
    maxWidth: '800px',
    margin: '0 auto'
  },
  privacySection: {
    background: 'white',
    padding: '28px',
    borderRadius: '14px',
    marginBottom: '16px',
    boxShadow: '0 4px 20px rgba(45, 80, 72, 0.06)',
    border: '1px solid rgba(45, 80, 72, 0.06)',
    fontSize: '15px',
    lineHeight: '1.7',
    color: '#5A6B62'
  },

  // Footer
  footer: {
    background: '#1A2E28',
    padding: '60px 24px 36px'
  },
  footerContainer: {
    maxWidth: '1100px',
    margin: '0 auto'
  },
  footerMain: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '40px',
    flexWrap: 'wrap',
    gap: '40px'
  },
  footerBrand: {},
  footerLogoWrapper: {
    marginBottom: '12px'
  },
  footerLogoImage: {
    height: '45px',
    width: 'auto'
  },
  footerTagline: {
    fontSize: '13px',
    color: 'rgba(255,255,255,0.5)'
  },
  footerLinks: {
    display: 'flex',
    gap: '50px',
    flexWrap: 'wrap'
  },
  footerColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  footerHeading: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#A8C6B6',
    marginBottom: '8px'
  },
  footerLink: {
    fontSize: '14px',
    color: 'rgba(255,255,255,0.7)',
    textDecoration: 'none'
  },
  footerAddress: {
    fontSize: '14px',
    color: 'rgba(255,255,255,0.7)',
    lineHeight: '1.6'
  },
  footerBottom: {
    paddingTop: '28px',
    borderTop: '1px solid rgba(255,255,255,0.1)'
  },
  footerCopyright: {
    fontSize: '13px',
    color: 'rgba(255,255,255,0.4)',
    textAlign: 'center'
  }
};

export default App;
