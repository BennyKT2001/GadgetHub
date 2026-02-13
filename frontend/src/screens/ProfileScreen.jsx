import React, { useEffect, useState } from 'react'
import { Button, Col, Form, Row, Card, Table } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { LinkContainer } from 'react-router-bootstrap'
import { toast } from 'react-toastify'
import { FaTimes } from 'react-icons/fa'

import Loader from '../components/Loader'
import Message from '../components/Message'
import { useProfileMutation } from '../slices/usersApiSlice'
import { setCredentials } from '../slices/authSlice'
import { useGetMyOrdersQuery } from '../slices/ordersApiSlice'


const ProfileScreen = () => {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const dispatch = useDispatch()
  const [updateProfile, { isLoading: loadingUpdateProfile }] = useProfileMutation()
  const { data: orders, isLoading, error } = useGetMyOrdersQuery()
  const { userInfo } = useSelector((state) => state.auth)

  useEffect(() => {
    if (userInfo) {
      setName(userInfo.name)
      setEmail(userInfo.email)
    }
  }, [userInfo])

  const submitHandler = async (e) => {
    e.preventDefault()
    if (password !== confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    try {
      const res = await updateProfile({ _id: userInfo._id, name, email, password }).unwrap()
      dispatch(setCredentials({ ...res }))
      toast.success('Profile updated successfully')
      setPassword('')
      setConfirmPassword('')
    } catch (err) {
      toast.error(err?.data?.message || err.error)
    }
  }

  return (
    <Row className="g-4">
      {/* Profile Card */}
      <Col lg={4}>
        <Card className="shadow-sm border-0">
          <Card.Body>
            <h3 className="mb-4 text-primary">My Profile</h3>

            <Form onSubmit={submitHandler}>
              <Form.Group className="mb-3" controlId="name">
                <Form.Label>Name</Form.Label>
                <Form.Control type="text" placeholder="Enter your name" value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="email">
                <Form.Label>Email Address</Form.Label>
                <Form.Control type="email" placeholder="Enter your email" value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="password">
                <Form.Label>Password</Form.Label>
                <Form.Control type="password" placeholder="Enter new password" value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="confirmPassword">
                <Form.Label>Confirm Password</Form.Label>
                <Form.Control type="password" placeholder="Confirm new password" value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </Form.Group>

              <Button type="submit" className="w-100 fw-semibold" variant="primary">
                Update Profile
              </Button>

              {loadingUpdateProfile && <Loader />}
            </Form>
          </Card.Body>
        </Card>
      </Col>

      {/* Orders Table */}
      <Col lg={8}>
        <Card className="shadow-sm border-0">
          <Card.Body>
            <h3 className="mb-4 text-primary">My Orders</h3>

            {isLoading ? (
              <Loader />
            ) : error ? (
              <Message variant="danger">{error?.data?.message || error.error}</Message>
            ) : orders.length === 0 ? (
              <Message variant="info">You have no orders yet.</Message>
            ) : (
              <>
                <Table hover responsive className="align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>ID</th>
                      <th>DATE</th>
                      <th>TOTAL</th>
                      <th>PAID</th>
                      <th>DELIVERED</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>

                  <tbody>
                    {orders.map((order) => (
                      <tr key={order._id}>
                        <td className="text-muted small">{order._id}</td>
                        <td>{order.createdAt.substring(0, 10)}</td>
                        <td>ZAR {order.totalPrice}</td>
                        <td>
                          {order.isPaid ? order.paidAt.substring(0, 10) : <FaTimes style={{ color: 'red' }} />}
                        </td>
                        <td>
                          {order.isDelivered
                            ? order.deliveredAt.substring(0, 10)
                            : <FaTimes style={{ color: 'red' }} />}
                        </td>
                        <td>
                          <LinkContainer to={`/order/${order._id}`}>
                            <Button size="sm" variant="outline-primary">
                              Details
                            </Button>
                          </LinkContainer>
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </Table>

              </>
            )}
          </Card.Body>
        </Card>
      </Col>
    </Row>
  )
}

export default ProfileScreen
