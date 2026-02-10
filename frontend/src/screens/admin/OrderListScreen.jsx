import React from 'react'
import { LinkContainer } from 'react-router-bootstrap'
import { Table, Button, Card, Badge } from 'react-bootstrap'
import { FaTimes } from 'react-icons/fa'
import { useGetOrdersQuery } from '../../slices/ordersApiSlice'
import Loader from '../../components/Loader'
import Message from '../../components/Message'
import Paginate from '../../components/Paginate'
import { useParams } from 'react-router-dom'

const OrderListScreen = () => {

  const { pageNumber } = useParams()

  const { data, isLoading, error } = useGetOrdersQuery({pageNumber})

  return (
    <>
      {/* Header */}
      <div className="d-flex align-items-center mb-4 gap-2">
        <h1 className="fw-bold mb-0">Orders</h1>
        <small className="text-muted">Manage all orders</small>
      </div>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{error?.data?.message || error.error}</Message>
      ) : (
        <Card className="shadow-sm border-0 rounded-4">
          <Card.Body className="p-0">
            <Table hover responsive className="align-middle mb-0">
              <thead className="table-light text-uppercase small">
                <tr>
                  <th>ID</th>
                  <th>User</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Paid</th>
                  <th>Delivered</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>

              <tbody>
                {data.orders.map((order) => (
                  <tr key={order._id}>
                    <td className="text-muted small" style={{textAlign: 'left'}}>
                      {order._id.slice(0, 10)}…
                    </td>
                    <td>{order.user?.name || 'Unknown'}</td>
                    <td>{order.createdAt.substring(0, 10)}</td>
                    <td>
                      <Badge bg="info" pill>
                        R{order.totalPrice}
                      </Badge>
                    </td>

                    {/* Paid */}
                    <td>
                      {order.isPaid ? (
                        <Badge bg="success" pill>
                          {order.paidAt.substring(0, 10)}
                        </Badge>
                      ) : (
                        <FaTimes className="text-danger" />
                      )}
                    </td>

                    {/* Delivered */}
                    <td>
                      {order.isDelivered ? (
                        <Badge bg="success" pill>
                          {order.deliveredAt.substring(0, 10)}
                        </Badge>
                      ) : (
                        <FaTimes className="text-danger" />
                      )}
                    </td>

                    {/* Actions */}
                    <td className="text-end">
                      <LinkContainer to={`/order/${order._id}`}>
                        <Button variant="outline-primary" size="sm" className="rounded-pill" >
                          Details
                        </Button>
                      </LinkContainer>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      )}

      {/* Pagination */}
      <div className="mt-4 d-flex justify-content-center">
        <Paginate pages={data?.orderPages} page={data?.orderPage} isAdmin basePath="/admin/orderlist/" />
      </div>

    </>
  )
}

export default OrderListScreen
