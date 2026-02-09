import React from 'react'
import { Nav, Card } from 'react-bootstrap'
import { LinkContainer } from 'react-router-bootstrap'

const CheckOutSteps = ({ step1, step2, step3, step4 }) => {
  const steps = [
    { step: step1, label: 'Sign In', path: '/login' },
    { step: step2, label: 'Shipping', path: '/shipping' },
    { step: step3, label: 'Payment', path: '/payment' },
    { step: step4, label: 'Place Order', path: '/placeorder' },
  ]

  return (
    <Card className="mb-4 text-center"
      style={{ background: '#0f2027', color: '#fff', borderRadius: '12px', padding: '12px 20px', }}
    >
      <Nav className="justify-content-center gap-3 flex-wrap">
        {steps.map((s, idx) => (
          <Nav.Item key={idx}>
            {s.step ? (
              <LinkContainer to={s.path}>
                <Nav.Link className="checkout-step active-step px-3 py-2" >
                  {s.label}
                </Nav.Link>
              </LinkContainer>
            ) : (
              <Nav.Link disabled className="checkout-step disabled px-3 py-2" >
                {s.label}
              </Nav.Link>
            )}
          </Nav.Item>
        ))}
      </Nav>

      <style>
        {`
          .checkout-step {
            border-radius: 25px;
            font-weight: 600;
            font-size: 0.9rem;
            letter-spacing: 0.5px;
            color: #aaa !important;
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.2);
            transition: all 0.3s ease;
            pointer-events: none;
          }

          .checkout-step.active-step {
            background: #00e5ff;
            color: #0f2027 !important;
            pointer-events: auto;
          }

          .checkout-step.active-step:hover {
            transform: translateY(-2px);
          }

          .checkout-step.disabled {
            opacity: 0.5;
          }
        `}
      </style>
    </Card>
  )
}

export default CheckOutSteps
