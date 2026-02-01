import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { FaInstagram, FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa'

const Footer = () => {
    const currentYear = new Date().getFullYear();
   const socialLinks = {
    instagram: "https://www.instagram.com/yourprofile",
    linkedin: "https://www.linkedin.com/in/yourprofile",
    github: "https://github.com/yourprofile",
    twitter: "https://twitter.com/yourprofile",
    designedBy: "https://benny-dev.vercel.app/"
   }

  return (
    <footer style={{ background: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)', color: '#fff', marginTop: '60px', }}>
        <Container>

            <Row className="text-center py-5 align-items-center">

                {/* Social Links */}
                <Col md={4} className="mb-4 mb-md-0">

                    <h5 className="mb-3" style={{ fontWeight: '600', letterSpacing: '1px', }} >
                        Connect With Us
                    </h5>

                    <div className="d-flex justify-content-center gap-3">

                        <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="social-icon" >
                            <FaInstagram size={22} />
                        </a>

                        <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon" >
                            <FaLinkedin size={22} />
                        </a>

                        <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="social-icon" >
                            <FaGithub size={22} />
                        </a>

                        <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="social-icon" >
                            <FaTwitter size={22} />
                        </a>

                    </div>

                </Col>

                {/* Brand Info */}
                <Col md={4} className="mb-4 mb-md-0">

                    <h4 className="mb-2" style={{ fontWeight: '700', color: '#00e5ff', }} >
                        GadgetHub
                    </h4>

                    <p style={{ fontSize: '0.95rem', opacity: 0.85, maxWidth: '260px', margin: '0 auto', }} >
                        Your trusted online store for premium gadgets, accessories,
                        and smart devices.
                    </p>

                </Col>

                {/* Copyright */}
                <Col md={4}>

                    <h6 className="mb-2">
                        &copy; {currentYear} GadgetHub
                    </h6>

                    <p style={{ fontSize: '0.9rem', opacity: 0.8, }} >
                        Designed by{' '}
                        <a href={socialLinks.designedBy} target="_blank" rel="noopener noreferrer" style={{ color: '#00e5ff', 
                            textDecoration: 'none', fontWeight: '500', }} >
                        Benny Dev
                        </a>
                    </p>

                </Col>

            </Row>

            {/* Bottom Line */}
            <Row>
                <Col>
                    <hr style={{ borderColor: 'rgba(255,255,255,0.2)', }} />

                    <p className="text-center pb-3" style={{ fontSize: '0.8rem', opacity: 0.6, }} >
                        Built with ❤️ using MERN Stack
                    </p>
                </Col>
            </Row>

        </Container>

        <style>
        {`
            .social-icon {
            color: #fff;
            background: rgba(255,255,255,0.1);
            padding: 10px;
            border-radius: 50%;
            transition: all 0.3s ease;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            }

            .social-icon:hover {
            color: #000;
            background: #00e5ff;
            transform: translateY(-3px);
            }
        `}
        </style>

    </footer>
    );
}

export default Footer