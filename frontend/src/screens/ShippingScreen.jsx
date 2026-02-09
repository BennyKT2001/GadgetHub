import React, { useState } from 'react'
import { Form, Button, Card } from 'react-bootstrap'
import FormContainer from '../components/FormContainer'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { saveShippingAddress } from '../slices/cartSlice'
import CheckOutSteps from '../components/CheckOutSteps'

const ShippingScreen = () => {
  const cart = useSelector((state) => state.cart)
  const { shippingAddress } = cart

  const [address, setAddress] = useState(shippingAddress?.address || '')
  const [city, setCity] = useState(shippingAddress?.city || '')
  const [postalCode, setPostalCode] = useState(shippingAddress?.postalCode || '')
  const [country, setCountry] = useState(shippingAddress?.country || '')

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const submitHandler = (e) => {
    e.preventDefault()
    dispatch(saveShippingAddress({ address, city, postalCode, country }))
    navigate('/payment')
  }

  return (
    <FormContainer>
        <CheckOutSteps step1 step2 />

        <Card className="shipping-card p-4 shadow-sm">
            <h2 className="shipping-title mb-4">
                Shipping Information
            </h2>
            <Form onSubmit={submitHandler}>
                <Form.Group controlId="address" className="mb-3">
                    <Form.Label>Address</Form.Label>
                    <Form.Control type="text" placeholder="Enter address" value={address} required
                    onChange={(e) => setAddress(e.target.value)} />
                </Form.Group>

                <Form.Group controlId="city" className="mb-3">
                    <Form.Label>City</Form.Label>
                    <Form.Control type="text" placeholder="Enter city" value={city} required
                    onChange={(e) => setCity(e.target.value)} />
                </Form.Group>

                <Form.Group controlId="postalCode" className="mb-3">
                    <Form.Label>Postal Code</Form.Label>
                    <Form.Control type="text" placeholder="Enter postal code" value={postalCode} required
                    onChange={(e) => setPostalCode(e.target.value)} />
                </Form.Group>

                <Form.Group controlId="country" className="mb-3">
                    <Form.Label>Country</Form.Label>
                    <Form.Control type="text" placeholder="Enter country" value={country} required
                    onChange={(e) => setCountry(e.target.value)} />
                </Form.Group>

                <Button type="submit" className="shipping-btn mt-3">
                    Continue
                </Button>
            </Form>
        </Card>
    </FormContainer>
  )
}

export default ShippingScreen
