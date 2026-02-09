import React from 'react'
import { Button, Card, Col, Form, Image, ListGroup, Row } from 'react-bootstrap'
import { FaTrash } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import Message from '../components/Message'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, removeFromCart } from '../slices/cartSlice'

const CartScreen = () => {

    const addToCartHandler = async (product, qty) => {
        dispatch(addToCart({ ...product, qty }));
    };

    const removeFromCartHandler = async (id) => {
        dispatch(removeFromCart(id));
    };

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const cart = useSelector((state) => state.cart);
    const { cartItems } = cart;


  return (
    <Row className="cart-screen">
        {/* CART ITEMS */}
        <Col md={8}>
            <h1 className="cart-title mb-4">Shopping Cart</h1>

            {cartItems.length === 0 ? (
            <Message>
                Your cart is empty. <Link to="/">Go back</Link>
            </Message>
            ) : (
            <div className="cart-items-wrapper">
                {cartItems.map((item) => (
                <Card key={item._id} className="cart-item-card mb-3">
                    <Card.Body>
                    <Row className="align-items-center">
                        <Col md={2} className="text-center">
                        <Image
                            src={item.image}
                            alt={item.name}
                            fluid
                            className="cart-item-image"
                        />
                        </Col>

                        <Col md={4}>
                        <Link
                            to={`/product/${item._id}`}
                            className="cart-item-name"
                        >
                            {item.name}
                        </Link>
                        </Col>

                        <Col md={2} className="cart-item-price">
                        R{item.price}
                        </Col>

                        <Col md={2}>
                        <Form.Select
                            value={item.qty}
                            className="cart-qty-select"
                            onChange={(e) =>
                            addToCartHandler(item, Number(e.target.value))
                            }
                        >
                            {[...Array(item.countInStock).keys()].map((x) => (
                            <option key={x + 1} value={x + 1}>
                                {x + 1}
                            </option>
                            ))}
                        </Form.Select>
                        </Col>

                        <Col md={2} className="text-end">
                        <Button
                            type="button"
                            variant="light"
                            className="remove-btn"
                            onClick={() => removeFromCartHandler(item._id)}
                        >
                            <FaTrash />
                        </Button>
                        </Col>
                    </Row>
                    </Card.Body>
                </Card>
                ))}
            </div>
            )}
        </Col>

        {/* SUMMARY */}
        <Col md={4}>
            <Card className="cart-summary-card">
            <Card.Body>
                <h3 className="summary-title">
                Order Summary
                </h3>

                <div className="summary-row">
                <span>Items</span>
                <span>
                    {cartItems.reduce((acc, item) => acc + item.qty, 0)}
                </span>
                </div>

                <div className="summary-row total">
                <span>Total</span>
                <span>
                    R
                    {cartItems
                    .reduce((acc, item) => acc + item.qty * item.price, 0)
                    .toFixed(2)}
                </span>
                </div>

                <Button
                type="button"
                className="checkout-btn mt-3"
                disabled={cartItems.length === 0}
                onClick={() => navigate('/login?redirect=shipping')}
                >
                Proceed to Checkout
                </Button>
            </Card.Body>
            </Card>
        </Col>
    </Row>

  )
}

export default CartScreen