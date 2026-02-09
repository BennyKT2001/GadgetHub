import React, { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Row, Col, Image, ListGroup, Card, Button, Form } from 'react-bootstrap'
import Rating from '../Rating/Rating.jsx'
import { useCreateReviewMutation, useGetProductDetailsQuery } from '../../slices/productsApiSlice'
import Loader from '../Loader.jsx'
import Message from '../Message.jsx'
import { addToCart } from '../../slices/cartSlice'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import Meta from '../Meta.jsx'
import '../Products/Products.css'

const ProductDetails = () => {
  const { id: productId } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [qty, setQty] = useState(1)
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')

  const { userInfo } = useSelector((state) => state.auth)
  const { data: product, refetch, isLoading, error } =
    useGetProductDetailsQuery(productId)

  const [createReview, { isLoading: loadingReview }] =
    useCreateReviewMutation()

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }))
    navigate('/cart')
  }

  const submitHandler = async (e) => {
    e.preventDefault()
    try {
      await createReview({ productId, rating, comment }).unwrap()
      toast.success('Review submitted successfully')
      refetch()
      setRating(0)
      setComment('')
    } catch (err) {
      toast.error(err?.data?.message || err.error)
    }
  }

  if (isLoading) return <Loader />
  if (error) return <Message variant="danger">{error?.data?.message || error.error}</Message>

  return (
    <>
        <Meta title={product.name} />

        <Link to="/" className="btn btn-light mb-4">
            ← Back to Shop
        </Link>

        {/* PRODUCT MAIN */}
        <Row className="product-details-main">
            <Col md={6}>
                <div className="product-image-box">
                    <Image src={product.image} alt={product.name} fluid />
                </div>
            </Col>

            <Col md={6}>
                <div className="product-info-box">
                    <h1 className="product-details-title">
                        {product.name}
                    </h1>

                    <Rating value={product.rating} text={`${product.numReviews} reviews`} />

                    <div className="product-details-price">
                        R{product.price}
                    </div>

                    <p className="product-details-description">
                        {product.description}
                    </p>

                    <Card className="product-purchase-card">
                        <ListGroup variant="flush">
                            <ListGroup.Item>
                                <strong>Status:</strong>{' '}
                                <span className={product.countInStock > 0 ? 'text-success' : 'text-danger'}>
                                    {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
                                </span>
                            </ListGroup.Item>

                            {product.countInStock > 0 && (
                                <ListGroup.Item>
                                    <Form.Select value={qty} onChange={(e) => setQty(Number(e.target.value))} >
                                        {[...Array(product.countInStock).keys()].map((x) => (
                                            <option key={x + 1} value={x + 1}>
                                                Qty: {x + 1}
                                            </option>
                                        ))}
                                    </Form.Select>
                                </ListGroup.Item>
                            )}

                            <ListGroup.Item>
                                <Button className="add-to-cart-btn" disabled={product.countInStock === 0}
                                    onClick={addToCartHandler} >
                                    Add to Cart
                                </Button>
                            </ListGroup.Item>
                        </ListGroup>
                    </Card>
                </div>
            </Col>
        </Row>

        {/* REVIEWS */}
        <Row className="mt-5">
            <Col md={8}>
                <h2 className="section-title mb-4">
                    Customer Reviews
                </h2>

                {product.reviews.length === 0 && (
                    <Message>No reviews yet</Message>
                )}

                {/* EXISTING REVIEWS */}
                <div className="reviews-wrapper">
                    {product.reviews.map((review) => (
                        <div key={review._id} className="single-review">
                            <div className="review-header">
                                <strong className="review-author">{review.name}</strong>
                                <Rating value={review.rating} />
                            </div>

                            <p className="review-date">
                                Reviewed on {review.createdAt.substring(0, 10)}
                            </p>

                            <p className="review-comment">
                                {review.comment}
                            </p>
                        </div>
                    ))}
                </div>

                {/* ADD REVIEW */}
                <div className="add-review-box mt-5">
                    <h4 className="mb-3">
                        Write a Review
                    </h4>

                    {loadingReview && <Loader />}

                    {userInfo ? (
                        <Form onSubmit={submitHandler}>
                            <Form.Group className="mb-3">
                                <Form.Label>Rating</Form.Label>
                                <Form.Select value={rating}
                                onChange={(e) => setRating(e.target.value)} >
                                    <option value="">Select rating...</option>
                                    <option value="1">1 – Poor</option>
                                    <option value="2">2 – Fair</option>
                                    <option value="3">3 – Good</option>
                                    <option value="4">4 – Very Good</option>
                                    <option value="5">5 – Excellent</option>
                                </Form.Select>
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Your Review</Form.Label>
                                <Form.Control as="textarea" rows={4}
                                placeholder="Share your experience with this product..."
                                value={comment}
                                onChange={(e) => setComment(e.target.value)} />
                            </Form.Group>

                            <Button type="submit" className="submit-review-btn"
                                disabled={loadingReview} >
                                    Submit Review
                            </Button>
                        </Form>
                        ) : (
                        <Message>
                            Please <Link to="/login">sign in</Link> to write a review
                        </Message>
                    )}
                </div>
            </Col>
        </Row>

    </>
  )
}

export default ProductDetails
