import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { FaInstagram, FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  const socialLinks = {
    linkedin: "https://www.linkedin.com/in/benedictkt/",
    github: "https://github.com/BennyKT2001",
    twitter: "https://x.com/BenedictKitwa?t=2I1cpVRUBIBSuCPLNWEoVg&s=09",
    instagram: "https://www.instagram.com/benedict.kitwa/",
    designedBy: 'https://benny-dev.vercel.app/',
  }

  return (
    <footer style={{ background: '#0f2027', color: '#fff', padding: '50px 0 20px 0', }} >
        <Container>
            <Row className="align-items-center text-center text-md-start mb-4">
                {/* Brand */}
                <Col md={4} className="mb-3 mb-md-0">
                    <h2 style={{ color: '#00e5ff', fontWeight: '700', marginBottom: '8px' }}>
                        GadgetHub
                    </h2>
                    <p style={{ fontSize: '0.95rem', opacity: 0.8 }}>
                        Premium gadgets, accessories, and smart devices delivered to you.
                    </p>
                </Col>

                {/* Social Links */}
                <Col md={4} className="mb-3 mb-md-0">
                    <div className="d-flex justify-content-center justify-content-md-start gap-3">
                        {[ 
                            { icon: <FaInstagram />, link: socialLinks.instagram },
                            { icon: <FaLinkedin />, link: socialLinks.linkedin },
                            { icon: <FaGithub />, link: socialLinks.github },
                            { icon: <FaTwitter />, link: socialLinks.twitter },
                        ].map((social, i) => (
                            <a key={i} href={social.link} target="_blank" rel="noopener noreferrer" className="social-icon" >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </Col>

                {/* Copyright */}
                <Col md={4}>
                    <p style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '5px' }}>
                        &copy; {currentYear} GadgetHub
                    </p>
                    <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>
                        Designed and developed by{' '}
                        <a href={socialLinks.designedBy} target="_blank" rel="noopener noreferrer"
                            style={{ color: '#00e5ff', textDecoration: 'none', fontWeight: '500' }} >
                            Benny Dev
                        </a>
                    </p>
                </Col>
            </Row>

            <hr style={{ borderColor: 'rgba(255,255,255,0.2)' }} />

            <p className="text-center mt-3" style={{ fontSize: '0.8rem', opacity: 0.6 }} >
                Built using the M.E.R.N Stack
            </p>
        </Container>

      <style>
        {`
          .social-icon {
            color: #00e5ff;
            transition: all 0.3s ease;
            font-size: 1.3rem;
          }
          .social-icon:hover {
            color: #fff;
            transform: translateY(-3px);
          }
        `}
      </style>
    </footer>
  )
}

export default Footer
