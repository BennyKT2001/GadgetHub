import React from 'react'
import { LinkContainer } from 'react-router-bootstrap'
import { Table, Button, Card } from 'react-bootstrap'
import { FaTrash, FaTimes, FaEdit, FaCheck, FaUsers } from 'react-icons/fa'
import Loader from '../../components/Loader'
import Message from '../../components/Message'
import {
  useDeleteUserMutation,
  useGetUsersQuery,
} from '../../slices/usersApiSlice'
import { toast } from 'react-toastify'
import Paginate from '../../components/Paginate'
import { useParams } from 'react-router-dom'

const UserListScreen = () => {
  const { pageNumber } = useParams()

  const { data = [], refetch, isLoading, error, } = useGetUsersQuery({ pageNumber })

  const [ deleteUser, { isLoading: loadingDelete, error: errorDelete }, ] = useDeleteUserMutation()

  const deleteUserHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(id).unwrap()
        toast.success('User successfully deleted')
        refetch()
      } catch (err) {
        toast.error(err?.data?.message || err.error)
      }
    }
  }

  return (
    <>
      {/* Header */}
      <div className="d-flex align-items-center mb-4">
        <FaUsers size={28} className="me-2 text-primary" />
        <h1 className="mb-0 fw-bold">Users</h1>
        {/* <small className="text-muted">
          Manage and organise your store items
        </small> */}
      </div>

      {loadingDelete && <Loader />}
      {errorDelete && (
        <Message variant="danger">
          {errorDelete?.data?.message || errorDelete}
        </Message>
      )}

      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">
          {error?.data?.message || error}
        </Message>
      ) : (
        <>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <Table hover responsive className="align-middle mb-0" >
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>User</th>
                    <th>Email</th>
                    <th className="text-center">Role</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {data.users.map((user) => (
                    <tr key={user._id}>
                      <td className="text-muted small">
                        {user._id}
                      </td>

                      <td className="fw-semibold">
                        {user.name}
                      </td>

                      <td>
                        <a href={`mailto:${user.email}`} className="text-decoration-none" >
                          {user.email}
                        </a>
                      </td>

                      <td className="text-center">
                        {user.isAdmin ? (
                          <span className="badge bg-success px-3 py-2">
                            <FaCheck className="me-1" />
                            Admin
                          </span>
                        ) : (
                          <span className="badge bg-secondary px-3 py-2">
                            <FaTimes className="me-1" />
                            User
                          </span>
                        )}
                      </td>

                      <td className="text-end">
                        <LinkContainer to={`/admin/user/${user._id}/edit`}>
                          <Button variant="outline-primary" size="sm" className="me-2" >
                            <FaEdit />
                          </Button>
                        </LinkContainer>

                        <Button variant="outline-danger" size="sm" onClick={() => deleteUserHandler(user._id) } >
                          <FaTrash />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>


          <div className="mt-4 d-flex justify-content-center">
            <Paginate pages={data.pages} page={data.page}
              isAdmin basePath="/admin/userlist"
            />
          </div>

        </>

      )}

      {/* Pagination
        <div className="mt-4 d-flex justify-content-center">
          <Paginate pages={data.pages} page={data.page}
            isAdmin basePath="/admin/userlist"
          />
        </div> */}

    </>
  )
}

export default UserListScreen
