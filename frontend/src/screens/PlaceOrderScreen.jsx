import React from 'react'
import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Col, Row, ListGroup, Image, Card } from 'react-bootstrap'
import { toast } from 'react-toastify'
import CheckoutSteps from '../components/CheckoutSteps'
import Message from '../components/Message'
import Loader from '../components/Loader'
import { useCreateOrderMutation } from '../slices/ordersApiSlice'
import { clearCartItems } from '../slices/cartSlice'


const PlaceOrderScreen = () => {

    const navigate = useNavigate()
    const cart = useSelector(state => state.cart)

    const dispatch = useDispatch();
    const [createOrder, {isLoading, error}] = useCreateOrderMutation();

    useEffect(() => {
        if (!cart.shippingAddress.address) {
            navigate('/shipping')
        } else if (!cart.paymentMethod) {
            navigate('/payment')
        }
    }, [cart.paymentMethod, cart.shippingAddress.address, navigate]);

    const placeOrderHandler = async () => {
        try {
            const res = await createOrder({
                orderItems: cart.cartItems,
                shippingAddress: cart.shippingAddress,
                paymentMethod: cart.paymentMethod,
                itemsPrice: cart.itemsPrice,
                taxPrice: cart.taxPrice,
                shippingPrice: cart.shippingPrice,
                totalPrice: cart.totalPrice
            }).unwrap();
            dispatch(clearCartItems());
            navigate(`/order/${res._id}`);
        } catch (error) {
            toast.error(error?.data?.message || error.error);
        }
    }

  return (
  <>
    <CheckoutSteps step1 step2 step3 step4 />

    <Row className="justify-content-center mb-5">

      {/* Left Section */}
        <Col md={8}>

            <Card className="mb-4 shadow-sm border-0 rounded-4">

                <Card.Body>

                    {/* Shipping */}
                    <div className="mb-4">
                        <h4 className="fw-bold mb-2">
                            📦 Shipping Address
                        </h4>

                        <p className="text-muted mb-0">
                            {cart.shippingAddress.address},{' '}
                            {cart.shippingAddress.city},{' '}
                            {cart.shippingAddress.postalCode},{' '}
                            {cart.shippingAddress.country}
                        </p>
                    </div>

                    <hr />

                    {/* Payment */}
                    <div className="mb-4">
                        <h4 className="fw-bold mb-2">
                            💳 Payment Method
                        </h4>

                        <p className="text-muted mb-0">
                            {cart.paymentMethod}
                        </p>
                    </div>

                    <hr />

                    {/* Items */}
                    <div>
                        <h4 className="fw-bold mb-3">
                            🛒 Order Items
                        </h4>

                        {cart.cartItems.length === 0 ? (
                            <Message variant="info">
                                Your cart is empty
                            </Message>
                        ) : (
                            <ListGroup variant="flush">

                            {cart.cartItems.map((item, index) => (
                                <ListGroup.Item key={index} className="py-3" >
                                    <Row className="align-items-center">

                                        <Col md={2}>
                                            <Image src={item.image} alt={item.name} fluid rounded className="border" />
                                        </Col>

                                        <Col md={6}>
                                            <Link to={`/product/${item._id}`} className="fw-semibold text-decoration-none"
                                                style={{ color: '#00bcd4' }} >
                                                {item.name}
                                            </Link>
                                        </Col>

                                        <Col md={4} className="text-end fw-semibold" >
                                            {item.qty} × R{item.price} ={' '}
                                            <span className="text-success">
                                                R{item.qty * item.price}
                                            </span>
                                        </Col>

                                    </Row>
                                </ListGroup.Item>
                            ))}

                            </ListGroup>
                        )}
                    </div>

                </Card.Body>
            </Card>

        </Col>

        {/* Right Section */}
        <Col md={4}>

            <Card className="shadow-lg border-0 rounded-4 sticky-top" style={{ top: '90px' }}>

                <Card.Body>

                    <h4 className="fw-bold mb-4 text-center">
                        🧾 Order Summary
                    </h4>

                    <ListGroup variant="flush">

                        <ListGroup.Item className="border-0 px-0">
                            <Row>
                                <Col>Items</Col>
                                <Col className="text-end">
                                    R{cart.itemsPrice}
                                </Col>
                            </Row>
                        </ListGroup.Item>

                        <ListGroup.Item className="border-0 px-0">
                            <Row>
                                <Col>Shipping</Col>
                                <Col className="text-end">
                                    R{cart.shippingPrice}
                                </Col>
                            </Row>
                        </ListGroup.Item>

                        <ListGroup.Item className="border-0 px-0">
                            <Row>
                                <Col>Tax</Col>
                                <Col className="text-end">
                                    R{cart.taxPrice}
                                </Col>
                            </Row>
                        </ListGroup.Item>

                        <hr />

                        <ListGroup.Item className="border-0 px-0">
                            <Row className="fw-bold fs-5">
                                <Col>Total</Col>
                                <Col className="text-end text-success">
                                    R{cart.totalPrice}
                                </Col>
                            </Row>
                        </ListGroup.Item>

                        {error && (
                            <ListGroup.Item className="border-0 px-0">
                                <Message variant="danger">
                                    {error?.data?.message || error.error}
                                </Message>
                            </ListGroup.Item>
                        )}

                        <ListGroup.Item className="border-0 px-0 mt-3">

                            <Button type="button" className="w-100 py-2 fw-semibold" disabled={cart.cartItems === 0} onClick={placeOrderHandler}
                                style={{
                                    background: '#00e5ff',
                                    border: 'none',
                                    color: '#000', }} >
                                        
                                    ✅ Place Order Securely
                            </Button>

                            {isLoading && (
                            <div className="text-center mt-3">
                                <Loader />
                            </div>
                            )}

                        </ListGroup.Item>

                    </ListGroup>

                </Card.Body>
            </Card>

        </Col>

    </Row>
  </>
);

}

export default PlaceOrderScreen