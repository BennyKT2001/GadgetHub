import React, { useState, useEffect } from 'react'
import { Button, Col, Form, Row, Card } from 'react-bootstrap'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Loader from '../../components/Loader'
import { useLoginMutation } from '../../slices/usersApiSlice'
import { setCredentials } from '../../slices/authSlice'
import { toast } from 'react-toastify'

const LoginScreen = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [login, { isLoading }] = useLoginMutation()
  const { userInfo } = useSelector((state) => state.auth)

  const { search } = useLocation()
//   const sp = new URLSearchParams(search)
//   const redirect = sp.get('redirect') || '/'
const redirect = '/' + (new URLSearchParams(search).get('redirect') || '')

  useEffect(() => {
    if (userInfo) {
    //   navigate(redirect)
    navigate(redirect.startsWith('/') ? redirect : '/')
    }
  }, [navigate, userInfo, redirect])

  const submitHandler = async (e) => {
    e.preventDefault()
    try {
      const res = await login({ email, password }).unwrap()
      dispatch(setCredentials({ ...res }))
    //   navigate(redirect)
        //  navigate(redirect.startsWith('/') ? redirect : '/')
        navigate(redirect)
      toast.success('Welcome back! You have successfully logged in 🎉')
    } catch (err) {
      toast.error(err?.data?.message || err.error)
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
        <Card className="border-0 shadow-lg rounded-4 p-4"
            style={{ width: '100%', maxWidth: '420px' }} >
            <Card.Body>
                {/* Header */}
                <div className="text-center mb-4">
                    <h3 className="fw-bold mb-1">Welcome Back 👋</h3>
                    <p className="text-muted mb-0">
                        Sign in to continue
                    </p>
                </div>

                {/* Form */}
                <Form onSubmit={submitHandler}>
                    <Form.Group controlId="email" className="mb-3">
                        <Form.Label className="fw-semibold">
                            Email Address
                        </Form.Label>
                        <Form.Control type="email" placeholder="you@example.com" value={email}
                            onChange={(e) => setEmail(e.target.value)} size="lg"
                            className="rounded-3" />
                    </Form.Group>

                    <Form.Group controlId="password" className="mb-4">
                        <Form.Label className="fw-semibold">
                            Password
                        </Form.Label>
                        <Form.Control type="password" placeholder="••••••••" value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            size="lg" className="rounded-3" />
                    </Form.Group>

                    <Button type="submit" disabled={isLoading} className="w-100 py-2 fw-bold rounded-3"
                        style={{ background: 'linear-gradient(135deg, #00e5ff, #00bcd4)',
                        border: 'none', color: '#000', }} >
                        Sign In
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
                        New here ?{' '}
                            <Link to={redirect ? `/register?redirect=${redirect}` : '/register'}
                                className="fw-semibold text-decoration-none"
                                style={{ color: '#00bcd4' }} >
                                Create an account
                        </Link>
                    </small>
                </div>
            </Card.Body>
        </Card>
    </div>
  )
}

export default LoginScreen
