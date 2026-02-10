import React, { useEffect, useState } from 'react'
import { Button, Form, Card } from 'react-bootstrap'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

import Loader from '../../components/Loader'
import Message from '../../components/Message'
import FormContainer from '../../components/FormContainer'
import {
  useGetUserDetailsQuery,
  useUpdateUserMutation,
} from '../../slices/usersApiSlice'

const UserEditScreen = () => {
  const { id: userId } = useParams()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [isAdmin, setIsAdmin] = useState(false)

  const { data: user, isLoading, error, refetch } = useGetUserDetailsQuery(userId)

  const [updateUser, { isLoading: loadingUpdate }] = useUpdateUserMutation()

  useEffect(() => {
    if (user) {
      setName(user.name)
      setEmail(user.email)
      setIsAdmin(user.isAdmin)
    }
  }, [user])

  const submitHandler = async (e) => {
    e.preventDefault()
    try {
      await updateUser({ userId, name, email, isAdmin }).unwrap()
      toast.success('User updated successfully')
      refetch()
      navigate('/admin/userlist')
    } catch (err) {
      toast.error(err?.data?.message || err.error)
    }
  }

  return (
    <>
        <Link to="/admin/userlist" className="btn btn-outline-secondary mb-4" >
            ← Back to Users
        </Link>

        <FormContainer>
            <Card className="shadow-sm border-0">
                <Card.Body>
                    <h2 className="mb-4 fw-bold text-primary">
                        Edit User
                    </h2>

                    {loadingUpdate && <Loader />}

                    {isLoading ? (
                            <Loader />
                        ) : error ? (
                            <Message variant="danger">
                                {error?.data?.message || error.error}
                            </Message>
                        ) : (
                        <Form onSubmit={submitHandler}>
                            <Form.Group className="mb-3" controlId="name">
                                <Form.Label className="fw-semibold">
                                    Full Name
                                </Form.Label>
                                <Form.Control type="text" placeholder="Enter user name"
                                    value={name} onChange={(e) => setName(e.target.value)}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="email">
                                <Form.Label className="fw-semibold">
                                    Email Address
                                </Form.Label>
                                <Form.Control type="email" placeholder="Enter email"
                                    value={email} onChange={(e) => setEmail(e.target.value)}
                                />
                            </Form.Group>

                            <Form.Group className="mb-4" controlId="isAdmin">
                                <Form.Check type="switch" label="Administrator Access" checked={isAdmin}
                                    onChange={(e) => setIsAdmin(e.target.checked) }
                                />
                            </Form.Group>

                            <Button type="submit" variant="primary" className="w-100 fw-semibold" >
                                Update User
                            </Button>
                        </Form>
                    )}
                </Card.Body>
            </Card>
        </FormContainer>
    </>
  )
}

export default UserEditScreen
