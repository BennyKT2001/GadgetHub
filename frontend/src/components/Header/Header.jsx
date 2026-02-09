import React from 'react'
import { Navbar, Container, Nav, Badge, NavDropdown} from 'react-bootstrap'
import { FaBook, FaHome, FaUser, FaSignOutAlt, FaSignInAlt, FaShoppingCart} from 'react-icons/fa'
import bookHub from '../../assets/bookHub.png'
import { LinkContainer } from 'react-router-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { useLogoutMutation } from '../../slices/usersApiSlice'
import { logout } from '../../slices/authSlice.js'
import { useNavigate } from 'react-router-dom'
import SearchBox from '../SearchBox.jsx'


const Header = () => {

  const cartItems = useSelector((state) => state.cart.cartItems);
  const userInfo = useSelector((state) => state.auth.userInfo);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [logoutApiCall] = useLogoutMutation();

  const logoutHandler = async() => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
      navigate('/login');
    } catch (error) {
      console.log(error);
    }
    console.log('logout');
  }

  console.log('Cart Items in Header:', cartItems);

  return (
    <header>
      <Navbar
        expand="md"
        collapseOnSelect
        className="shadow-sm"
        style={{
          background: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
          padding: '12px 0',
        }}
        variant="dark"
      >
        <Container>

          {/* Brand */}
          <LinkContainer to="/">
            <Navbar.Brand
              className="d-flex align-items-center gap-2"
              style={{
                fontWeight: '700',
                fontSize: '1.4rem',
                letterSpacing: '1px',
              }}
            >
              <img
                src={bookHub}
                width="50"
                height="50"
                className="rounded-circle border border-light"
                alt="BookHub"
              />

              <span style={{ color: '#00e5ff' }}>
                Gadget<span style={{ color: '#fff' }}>Hub</span>
              </span>
            </Navbar.Brand>
          </LinkContainer>

          <Navbar.Toggle aria-controls="basic-navbar-nav" />

          <Navbar.Collapse id="basic-navbar-nav">

            {/* Right Side */}

            {/* <SearchBox /> */}


            <Nav className="ms-auto align-items-center gap-3">

              <SearchBox />

              {/* Cart */}
              <LinkContainer to="/cart">
                <Nav.Link
                  className="position-relative px-3"
                  style={{
                    fontSize: '1.1rem',
                    transition: '0.3s',
                  }}
                >
                  <FaShoppingCart size={15} />{' '}
                  <span className="ms-1"></span>

                  {cartItems.length > 0 && (
                    <Badge
                      pill
                      bg="danger"
                      className="position-absolute top-0 start-100 translate-middle"
                      style={{
                        fontSize: '0.7rem',
                        padding: '6px 8px',
                      }}
                    >
                      {cartItems.reduce((acc, item) => acc + item.qty, 0)}
                    </Badge>
                  )}
                </Nav.Link>
              </LinkContainer>

              {/* User */}
              {userInfo ? (
                <NavDropdown
                  title={
                    <span className="fw-semibold">
                      <FaUser className="me-1" />
                      {userInfo.name}
                    </span>
                  }
                  id="username"
                  menuVariant="dark"
                  align="end"
                >
                  <LinkContainer to="/profile">
                    <NavDropdown.Item>
                      Profile
                    </NavDropdown.Item>
                  </LinkContainer>

                  <NavDropdown.Divider />

                  <NavDropdown.Item
                    onClick={logoutHandler}
                    className="text-danger"
                  >
                    <FaSignOutAlt className="me-1" />
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <LinkContainer to="/login">
                  <Nav.Link
                    className="px-3 py-2 rounded-pill"
                    style={{
                      background: '#00e5ff',
                      color: '#000',
                      fontWeight: '600',
                      transition: '0.3s',
                    }}
                  >
                    <FaSignInAlt className="me-1" />
                    Sign In
                  </Nav.Link>
                </LinkContainer>
              )}

              {/* Admin */}
              {userInfo && userInfo.isAdmin && (
                <NavDropdown
                  title={
                    <span className="fw-semibold">
                      <FaUser className="me-1" />
                      Admin
                    </span>
                  }
                  id="adminmenu"
                  menuVariant="dark"
                  align="end"
                >
                  <LinkContainer to="/admin/userlist">
                    <NavDropdown.Item>Users</NavDropdown.Item>
                  </LinkContainer>

                  <LinkContainer to="/admin/productlist">
                    <NavDropdown.Item>Products</NavDropdown.Item>
                  </LinkContainer>

                  <LinkContainer to="/admin/orderlist">
                    <NavDropdown.Item>Orders</NavDropdown.Item>
                  </LinkContainer>
                </NavDropdown>
              )}

            </Nav>
          </Navbar.Collapse>

        </Container>
      </Navbar>
    </header>
  );
}

export default Header