import React from 'react'
import { Navbar, Container, Nav} from 'react-bootstrap'
import { FaBook, FaHome, FaUser, FaSignOutAlt, FaSignInAlt, FaShoppingCart} from 'react-icons/fa'
import bookHub from '../../assets/bookHub.png'

const Header = () => {
  return (
    <header>
      <Navbar bg="dark" variant="dark" expand="md" collapseOnSelect>
        <Container>
          <Navbar.Brand href="/" className="d-flex align-items-center" style={{fontWeight:'bold'}}>
            <img
              src={bookHub}
              width="80"
              height="50"
              style={{borderRadius: '45%'}}
              className="d-inline-block align-top me-2"
              alt="BookHub"
            />
            BookHub
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="/cart"><FaShoppingCart /> Cart</Nav.Link>
              <Nav.Link href="/login"><FaUser /> Sign In</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  )
}

export default Header