import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Row, Col, Button, Image, Card, ListGroup } from 'react-bootstrap'
import Message from '../components/Message'
import Loader from '../components/Loader'
import { useSelector } from 'react-redux'
import { useDeliverOrderMutation, useGetOrderDetailsQuery, useGetPayPalClientIdQuery, usePayOrderMutation } from '../slices/ordersApiSlice'
import { PayPalButtons, usePayPalScriptReducer } from '@paypal/react-paypal-js'
import { toast } from 'react-toastify'

const OrderScreen = () => {
  const { id: orderId } = useParams()
  const { data: order, isLoading, error, refetch } = useGetOrderDetailsQuery(orderId)
  const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation()
  const [deliverOrder, { isLoading: loadingDeliver }] = useDeliverOrderMutation()
  const [{ isPending }, paypalDispatch] = usePayPalScriptReducer()
  const { data: paypal, isLoading: loadingPayPal, error: errorPayPal } = useGetPayPalClientIdQuery()
  const { userInfo } = useSelector((state) => state.auth)

  useEffect(() => {
    if (!errorPayPal && !loadingPayPal && paypal?.clientId && order && !order.isPaid) {
      paypalDispatch({ type: 'resetOptions', value: { 'client-id': paypal.clientId, currency: 'USD' } })
      paypalDispatch({ type: 'setLoadingStatus', value: 'pending' })
    }
  }, [order, paypal, loadingPayPal, errorPayPal, paypalDispatch])

  const createOrder = (data, actions) =>
    actions.order.create({ purchase_units: [{ amount: { value: order.totalPrice.toString() } }] }).then((orderId) => orderId)

  const onApprove = (data, actions) =>
    actions.order.capture().then(async (details) => {
      try {
        await payOrder({ orderId, details })
        refetch()
        toast.success('Payment Successful ✅')
      } catch (err) {
        toast.error(err?.data?.message || err.error)
      }
    })

  const onError = (err) => toast.error(err?.data?.message || err.error)

  const deliverOrderHandler = async () => {
    try {
      await deliverOrder(orderId)
      refetch()
      toast.success('Order Delivered ✅')
    } catch (err) {
      toast.error(err?.data?.message || err.error)
    }
  }

  if (isLoading) return <Loader />
  if (error) return <Message variant="danger">{error?.data?.message || error.error}</Message>

  return (
    <>
        {/* Page Header */}
        <div className="mb-5 text-center">
            <h2 className="fw-bold">📦 Order Details</h2>
            <p className="text-muted">
                Order ID: <span className="fw-semibold">{order._id}</span>
            </p>
        </div>

        <Row className="justify-content-center mb-5 gx-4">
            {/* LEFT: Shipping, Payment, Items */}
            <Col md={8}>
                <Card className="shadow-sm border-0 rounded-4 mb-4 p-3">
                    <Card.Body>
                        {/* Shipping */}
                        <section className="mb-4">
                            <h5 className="fw-bold mb-2">🚚 Shipping Information</h5>
                            <p className="mb-1"><strong>Name:</strong> {order.user.name}</p>
                            <p className="mb-1">
                                <strong>Email: </strong>
                                    <a href={`mailto:${order.user.email}`}>
                                        {order.user.email}
                                    </a>
                            </p>
                            <p className="mb-2 text-muted">
                                <strong>Address:</strong> {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.postalCode}, {order.shippingAddress.country}
                            </p>
                            {order.isDelivered ? (
                                <Message variant="success">✅ Delivered on {order.deliveredAt}</Message>
                                ) : (
                                <Message variant="danger">❌ Not Delivered</Message>
                            )}
                        </section>

                        <hr />

                        {/* Payment */}
                        <section className="mb-4">
                            <h5 className="fw-bold mb-2">💳 Payment Method</h5>
                            <p className="mb-2 text-muted">{order.paymentMethod}</p>
                            {order.isPaid ? (
                                <Message variant="success">✅ Paid on {order.paidAt}</Message>
                                ) : (
                                <Message variant="danger">❌ Not Paid</Message>
                            )}
                        </section>

                        <hr />

                        {/* Order Items */}
                        <section>
                            <h5 className="fw-bold mb-3">🛒 Order Items</h5>
                            {order.orderItems.length === 0 ? (
                                <Message>Order is empty</Message>
                                ) : (
                                    <ListGroup variant="flush">
                                        {order.orderItems.map((item, idx) => (
                                            <ListGroup.Item key={idx} className="py-3 hover-shadow rounded-3 mb-2">
                                                <Row className="align-items-center">
                                                    <Col md={2}>
                                                        <Image src={item.image} alt={item.name} fluid rounded className="border" />
                                                    </Col>
                                                    <Col md={6}>
                                                        <Link to={`/product/${item.product}`} className="fw-semibold       text-decoration-none item-link">
                                                            {item.name}
                                                        </Link>
                                                    </Col>
                                                    <Col md={4} className="text-end fw-semibold">
                                                        {item.qty} × R{item.price} = <span className="text-success">R{item.qty * item.price}</span>
                                                    </Col>
                                                </Row>
                                            </ListGroup.Item>
                                        ))}
                                    </ListGroup>
                            )}
                        </section>
                    </Card.Body>
                </Card>
            </Col>

            {/* RIGHT: Order Summary & Actions */}
            <Col md={4}>
            <Card className="shadow-lg border-0 rounded-4 sticky-top summary-card" style={{ top: '90px' }}>
                <Card.Body>
                    <h5 className="fw-bold mb-4 text-center">🧾 Order Summary</h5>
                    <ListGroup variant="flush">
                        <ListGroup.Item className="border-0 px-0 py-2">
                            <Row>
                                <Col>Items</Col><Col className="text-end">R{order.itemsPrice}</Col>
                            </Row>
                        </ListGroup.Item>
                        <ListGroup.Item className="border-0 px-0 py-2">
                            <Row><Col>Shipping</Col><Col className="text-end">R{order.shippingPrice}</Col></Row>
                        </ListGroup.Item>
                        <ListGroup.Item className="border-0 px-0 py-2">
                            <Row>
                                <Col>Tax</Col><Col className="text-end">R{order.taxPrice}</Col>
                            </Row>
                        </ListGroup.Item>
                        <hr />
                        <ListGroup.Item className="border-0 px-0 py-2">
                        <Row className="fw-bold fs-5">
                            <Col>Total</Col>
                            <Col className="text-end text-success">R{order.totalPrice}</Col>
                        </Row>
                        </ListGroup.Item>

                        {/* PayPal Section */}
                        {!order.isPaid && (
                        <ListGroup.Item className="border-0 px-0 mt-3">
                            {loadingPay && <Loader />}
                            {isPending ? <Loader /> : (
                            <div className="mt-2 text-center">
                                <p className="text-muted mb-2">🔒 Secure payment via PayPal</p>
                                <PayPalButtons createOrder={createOrder} onApprove={onApprove} onError={onError}
                                style={{ layout: 'vertical', color: 'blue', shape: 'pill', label: 'pay' }} />
                            </div>
                            )}
                        </ListGroup.Item>
                        )}

                        {/* Admin Deliver Button */}
                        {loadingDeliver && <Loader />}
                        {userInfo && userInfo.isAdmin && order.isPaid && !order.isDelivered && (
                            <ListGroup.Item className="border-0 px-0 mt-3">
                                <Button type="button" className="w-100 btn-gradient fw-semibold" onClick={deliverOrderHandler}>
                                    ✅ Mark As Delivered
                                </Button>
                            </ListGroup.Item>
                        )}
                    </ListGroup>
                </Card.Body>
            </Card>
            </Col>
        </Row>
    </>
  )
}

export default OrderScreen