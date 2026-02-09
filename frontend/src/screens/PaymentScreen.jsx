import React, { useEffect, useState } from 'react'
import { Button, Col, Form, Card } from 'react-bootstrap'
import FormContainer from '../components/FormContainer'
import CheckOutSteps from '../components/CheckOutSteps.jsx'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { savePaymentMethod } from '../slices/cartSlice'

const PaymentScreen = () => {
  const [paymentMethod, setPaymentMethod] = useState('PayPal')

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const cart = useSelector((state) => state.cart)
  const { shippingAddress } = cart

  useEffect(() => {
    if (!shippingAddress) {
      navigate('/shipping')
    }
  }, [shippingAddress, navigate])

  const submitHandler = (e) => {
    e.preventDefault()
    dispatch(savePaymentMethod(paymentMethod))
    navigate('/placeorder')
  }

  return (
    <FormContainer>
        <CheckOutSteps step1 step2 step3 />

        <Card className="payment-card p-4 shadow-sm">
            <h2 className="payment-title mb-4">
                Payment Method
            </h2>

            <Form onSubmit={submitHandler}>
                <Form.Group>
                    <Form.Label as="legend" className="mb-3">
                        Select Method
                    </Form.Label>
                    <Col>
                        <Form.Check type="radio" className="payment-radio my-2" label="PayPal or Credit Card"
                            id="PayPal" name="paymentMethod" value="PayPal" checked
                            onChange={(e) => setPaymentMethod(e.target.value)}
                        />
                        
                        <Form.Check type="radio" className="payment-radio my-2" label="Stripe"
                            id="Stripe" name="paymentMethod"
                            value="Stripe" // checked
                            onChange={(e) => setPaymentMethod(e.target.value)}
                        />
                    </Col>
                </Form.Group>

                <Button type="submit" className="payment-btn mt-3">
                    Continue
                </Button>
            </Form>
        </Card>
    </FormContainer>
  )
}

export default PaymentScreen
