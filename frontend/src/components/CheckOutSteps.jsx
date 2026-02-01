import React from 'react'
import { Nav } from 'react-bootstrap'
import { LinkContainer } from 'react-router-bootstrap'

const CheckOutSteps = ({step1, step2, step3, step4}) => {
  return (
    <Nav className="justify-content-center mb-5 gap-3 flex-wrap"
      style={{
        background: 'rgba(15, 32, 39, 0.8)',
        padding: '15px 20px',
        borderRadius: '12px',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
      }} >

      {/* Step 1: Sign In */}
      <Nav.Item>
        {step1 ? (
          <LinkContainer to="/login">
            <Nav.Link className="checkout-step active-step">
              1. Sign In
            </Nav.Link>
          </LinkContainer>
        ) : (
          <Nav.Link disabled className="checkout-step">
            1. Sign In
          </Nav.Link>
        )}
      </Nav.Item>

      {/* Step 2: Shipping */}
      <Nav.Item>
        {step2 ? (
          <LinkContainer to="/shipping">
            <Nav.Link className="checkout-step active-step">
              2. Shipping
            </Nav.Link>
          </LinkContainer>
        ) : (
          <Nav.Link disabled className="checkout-step">
            2. Shipping
          </Nav.Link>
        )}
      </Nav.Item>

      {/* Step 3: Payment */}
      <Nav.Item>
        {step3 ? (
          <LinkContainer to="/payment">
            <Nav.Link className="checkout-step active-step">
              3. Payment
            </Nav.Link>
          </LinkContainer>
        ) : (
          <Nav.Link disabled className="checkout-step">
            3. Payment
          </Nav.Link>
        )}
      </Nav.Item>

      {/* Step 4: Place Order */}
      <Nav.Item>
        {step4 ? (
          <LinkContainer to="/placeorder">
            <Nav.Link className="checkout-step active-step">
              4. Place Order
            </Nav.Link>
          </LinkContainer>
        ) : (
          <Nav.Link disabled className="checkout-step">
            4. Place Order
          </Nav.Link>
        )}
      </Nav.Item>

      {/* Styles */}
      <style>
        {`
          .checkout-step {
            padding: 8px 18px !important;
            border-radius: 25px !important;
            font-weight: 600;
            font-size: 0.9rem;
            letter-spacing: 0.5px;
            color: #aaa !important;
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.15);
            transition: all 0.3s ease;
            pointer-events: none;
          }

          .checkout-step.active-step {
            color: #000 !important;
            background: #00e5ff;
            border: none;
            box-shadow: 0 4px 10px rgba(0,229,255,0.4);
            pointer-events: auto;
          }

          .checkout-step.active-step:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 15px rgba(0,229,255,0.6);
          }

          .checkout-step.disabled {
            opacity: 0.5;
          }
        `}
      </style>

    </Nav>
  );
}

export default CheckOutSteps