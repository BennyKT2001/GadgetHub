import React from 'react'
import { Navbar, Container, Nav, Badge} from 'react-bootstrap'
import { FaBook, FaHome, FaUser, FaSignOutAlt, FaSignInAlt, FaShoppingCart} from 'react-icons/fa'
import bookHub from '../../assets/bookHub.png'
import { LinkContainer } from 'react-router-bootstrap'
import { useSelector } from 'react-redux'

const Header = () => {

  const cartItems = useSelector((state) => state.cart.cartItems);
  console.log('Cart Items in Header:', cartItems);

  return (
    <header>
      <Navbar bg="dark" variant="dark" expand="md" collapseOnSelect>
        <Container>
          <LinkContainer to="/">
            <Navbar.Brand className="d-flex align-items-center" style={{fontWeight:'bold'}}>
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
          </LinkContainer>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <LinkContainer to="/cart">
                <Nav.Link>
                  <FaShoppingCart /> Cart
                  {
                    cartItems.length > 0 && (
                      <Badge pill bg="success" style={{marginLeft: '5px'}}>
                        {cartItems.reduce((acc, item) => acc + item.qty, 0)}
                      </Badge>
                    )
                  }
                </Nav.Link>
              </LinkContainer>

              <LinkContainer to="/login">
                  <Nav.Link>
                    <FaUser /> Sign In
                  </Nav.Link>
              </LinkContainer>

            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  )
}

export default Header