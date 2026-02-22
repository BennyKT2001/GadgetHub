import React, { useState, useEffect } from 'react'
import { Button, Col, Form, Row, Card } from 'react-bootstrap'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Loader from '../../components/Loader'
import { useRegisterMutation } from '../../slices/usersApiSlice'
import { setCredentials } from '../../slices/authSlice'
import { toast } from 'react-toastify'

const RegisterScreen = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [register, { isLoading }] = useRegisterMutation()
  const { userInfo } = useSelector((state) => state.auth)

  const { search } = useLocation()
  const sp = new URLSearchParams(search)
  const redirect = sp.get('redirect') || '/'

  useEffect(() => {
    if (userInfo) {
      navigate(redirect)
    }
  }, [navigate, userInfo, redirect])

  const submitHandler = async (e) => {
    e.preventDefault()

    if (password !== confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    try {
      const res = await register({ name, email, password }).unwrap()
      dispatch(setCredentials({ ...res }))
      navigate(redirect)
      toast.success('Welcome! Your account has been created 🎉')
    } catch (err) {
      toast.error(err?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
        <Card className="border-0 shadow-lg rounded-4 p-4" style={{ width: '100%', maxWidth: '460px' }}>
            <Card.Body>
                {/* Header */}
                <div className="text-center mb-4">
                    <h3 className="fw-bold mb-1">Create Your Account 👤</h3>
                    <p className="text-muted mb-0">
                        Join us and start shopping smart
                    </p>
                </div>

                {/* Form */}
                <Form onSubmit={submitHandler}>
                    <Form.Group controlId="name" className="mb-3">
                        <Form.Label className="fw-semibold">
                            Full Name
                        </Form.Label>
                        <Form.Control type="text" placeholder="John Doe" value={name}
                            onChange={(e) => setName(e.target.value)}
                            size="lg" className="rounded-3"
                        />
                    </Form.Group>

                    <Form.Group controlId="email" className="mb-3">
                        <Form.Label className="fw-semibold">
                            Email Address
                        </Form.Label>
                        <Form.Control type="email" placeholder="you@example.com" value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            size="lg" className="rounded-3"
                        />
                    </Form.Group>

                    <Form.Group controlId="password" className="mb-3">
                        <Form.Label className="fw-semibold">
                            Password
                        </Form.Label>
                        <Form.Control type="password" placeholder="Create a strong password" value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            size="lg" className="rounded-3"
                        />
                    </Form.Group>

                    <Form.Group controlId="confirmPassword" className="mb-4">
                        <Form.Label className="fw-semibold">
                            Confirm Password
                        </Form.Label>
                        <Form.Control type="password" placeholder="Repeat your password" value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            size="lg" className="rounded-3"
                        />
                    </Form.Group>

                    <Button type="submit" disabled={isLoading} className="w-100 py-2 fw-bold rounded-3"
                        style={{
                            background: 'linear-gradient(135deg, #00e5ff, #00bcd4)',
                            border: 'none',
                            color: '#000',
                        }}
                    >
                        Create Account
                    </Button>

                    {isLoading && (
                        <div className="text-center mt-3">
                            <Loader />
                        </div>
                    )}
                </Form>

                {/* Footer */}
                <div className="text-center mt-4">
                    <small className="text-muted">
                        Already have an account?{' '}
                        {/* <Link to={redirect ? `/login?redirect=${redirect}` : '/login'}
                            className="fw-semibold text-decoration-none"
                            style={{ color: '#00bcd4' }}
                        >
                            Sign in
                        </Link> */}
                        <Link to={`/login${location.search}`}
                            className="fw-semibold text-decoration-none"
                            style={{ color: '#00bcd4' }}
                        >
                            Sign in
                        </Link>
                    </small>
                </div>
            </Card.Body>
        </Card>
    </div>
  )
}

export default RegisterScreen
