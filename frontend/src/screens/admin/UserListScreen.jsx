import React from 'react'
import { LinkContainer } from 'react-router-bootstrap'
import { Table, Button } from 'react-bootstrap'
import { FaTrash, FaTimes, FaEdit, FaCheck } from 'react-icons/fa'
import Loader from '../../components/Loader'
import Message from '../../components/Message'
import { useDeleteUserMutation, useGetUsersQuery } from '../../slices/usersApiSlice'
import { toast } from 'react-toastify'

const UserListScreen = () => {

  const { data: users, refetch, isLoading, error } = useGetUsersQuery();

  const [ deleteUser, { isLoading: loadingDelete, error: errorDelete } ] = useDeleteUserMutation();

  const deleteUserHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
        try {
            await deleteUser(id);
            refetch();
            toast.success('User Successfully Deleted');
        } catch (error) {
            toast.error(error?.data?.message || error.error);
        }
    }
  }

  return (
    <>
      <h1>
        Users
      </h1>

      { loadingDelete && <Loader /> }
      { errorDelete && <Message variant='danger'>{errorDelete}</Message> }

      { isLoading ? <Loader /> : error ? <Message variant='danger'>{error}</Message> : (
        
        <Table striped bordered hover responsive className='table-sm'>
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>EMAIL</th>
              <th>ADMIN</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            { users.map((user) => (
              <tr key={user._id}>
                <td>{user._id}</td>
                <td>{user.name}</td>
                <td><a href={`mailto:${user.email}`}>{user.email}</a></td>
                <td>{user.isAdmin ? <FaCheck style={{ color: 'green' }} /> : <FaTimes style={{ color: 'red' }} />}</td>
                <td>
                  <LinkContainer to={`/admin/user/${user._id}/edit`}>
                    <Button variant='light' className='btn-sm'>
                      <FaEdit />
                    </Button>
                  </LinkContainer>

                  <Button variant='danger' className='btn-sm' onClick={() => deleteUserHandler(user._id)}>
                    <FaTrash style={{ color: 'white' }} />
                  </Button>
                </td>
              </tr>

            )) }
          </tbody>
        </Table>
      )}
    </>
  )
}

export default UserListScreen