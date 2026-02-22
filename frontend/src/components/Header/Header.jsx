import React from 'react'
import { Navbar, Container, Nav, Badge, NavDropdown } from 'react-bootstrap'
import {
  FaUser,
  FaSignOutAlt,
  FaSignInAlt,
  FaShoppingCart,
  FaUserPlus,
} from 'react-icons/fa'
import bookHub from '../../assets/bookHub.png'
import { LinkContainer } from 'react-router-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { useLogoutMutation } from '../../slices/usersApiSlice'
import { logout } from '../../slices/authSlice'
import { useNavigate } from 'react-router-dom'
import SearchBox from '../SearchBox'
import './Header.css'
import { resetCart } from '../../slices/cartSlice'
import { useLocation } from 'react-router-dom'

const Header = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const location = useLocation()

  const cartItems = useSelector((state) => state.cart.cartItems)
  const userInfo = useSelector((state) => state.auth.userInfo)

  const [logoutApiCall] = useLogoutMutation()

  const logoutHandler = async () => {
    await logoutApiCall().unwrap()
    dispatch(logout())
    dispatch(resetCart())
    navigate('/login')
  }

  return (
    <header>
      <Navbar
        expand="md"
        sticky="top"
        variant="dark"
        className="shadow-sm"
        style={{
          background:
            'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
          padding: '10px 0',
        }}
      >
        <Container className="d-flex align-items-center">

          {/* ================= LOGO ================= */}
          <LinkContainer to="/">
            <Navbar.Brand className="d-flex align-items-center gap-2 fw-bold me-3">
              <img src={bookHub} width="44" height="44"
                className="rounded-circle border border-light"
                alt="GadgetHub" />
              <span style={{ color: '#00e5ff', letterSpacing: '1px' }}>
                Gadget<span style={{ color: '#fff' }}>Hub</span>
              </span>
            </Navbar.Brand>
          </LinkContainer>

          {/* ================= SEARCH ================= */}
          <div className="flex-grow-1 mx-2"style={{ maxWidth: '600px' }} >
            <SearchBox />
          </div>

          {/* MOBILE TOGGLE */}
          <Navbar.Toggle aria-controls="main-nav" />

          {/* ================= RIGHT SIDE ================= */}
          <Navbar.Collapse id="main-nav">
            <Nav className="align-items-center gap-3 ms-auto">

              {/* CART */}
              <LinkContainer to="/cart">
                <Nav.Link className="position-relative">
                  <FaShoppingCart size={18} /> Cart
                  {cartItems.length > 0 && (
                    <Badge pill bg="danger"
                      className="position-absolute start-100 translate-middle"
                      style={{ fontSize: '0.65rem' }}
                    >
                      {cartItems.reduce(
                        (acc, item) => acc + item.qty,
                        0
                      )}
                    </Badge>
                  )}
                </Nav.Link>
              </LinkContainer>

              {/* ACCOUNT */}
              <NavDropdown align='end' menuVariant="dark" id="account-menu"
                title={
                  <span className="fw-semibold">
                    <FaUser className="me-1" />
                    {userInfo ? userInfo.name : 'Account'}
                  </span>
                }
              >
                {userInfo ? (
                  <>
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
                      <FaSignOutAlt className="me-2" />
                      Logout
                    </NavDropdown.Item>
                  </>
                ) : (
                  // to="/register"
                  <>
                    <LinkContainer to={`/login${location.search}`}>
                      <NavDropdown.Item>
                        <FaSignInAlt className="me-2" />
                        Sign In
                      </NavDropdown.Item>
                    </LinkContainer>

                    {/* to="/register" */}
                    <LinkContainer to={`/register${location.search}`}>
                      <NavDropdown.Item>
                        <FaUserPlus className="me-2" />
                        Create Account
                      </NavDropdown.Item>
                    </LinkContainer>
                  </>
                )}
              </NavDropdown>

              {/* ADMIN */}
              {userInfo?.isAdmin && (
                <NavDropdown align="end" menuVariant="dark" title="Admin"
                  id="admin-menu"
                >
                  <LinkContainer to="/admin/userlist">
                    <NavDropdown.Item>
                      Users
                    </NavDropdown.Item>
                  </LinkContainer>

                  <LinkContainer to="/admin/productlist">
                    <NavDropdown.Item>
                      Products
                    </NavDropdown.Item>
                  </LinkContainer>

                  <LinkContainer to="/admin/orderlist">
                    <NavDropdown.Item>
                      Orders
                    </NavDropdown.Item>
                  </LinkContainer>
                </NavDropdown>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  )
}

export default Header