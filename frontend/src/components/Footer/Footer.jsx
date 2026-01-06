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
    <footer>
        <Container>
            <Row className="text-center py-3">
                <Col md={4} className="mb-3 mb-md-0">
                    <h5>Follow Us</h5>
                    <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="mx-2"><FaInstagram size={24} /></a>
                    <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="mx-2"><FaLinkedin size={24} /></a>
                    <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="mx-2"><FaGithub size={24} /></a>
                    <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="mx-2"><FaTwitter size={24} /></a>
                </Col>
                <Col md={4} className="mb-3 mb-md-0">
                    <h5>BookHub</h5>
                    <p>Your one-stop shop for all your reading needs.</p>
                </Col>
                <Col md={4}>
                    <h5>&copy; {currentYear} BookHub</h5>
                    <p>Designed by <a href={socialLinks.designedBy} target="_blank" rel="noopener noreferrer">Benny Dev</a></p>
                </Col>
        </Row>
        </Container>
    </footer>
  )
}

export default Footer