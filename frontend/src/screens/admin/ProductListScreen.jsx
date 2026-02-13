import React from 'react'
import { Button, Col, Row, Table, Card, Badge } from 'react-bootstrap'
import { FaEdit, FaTrash, FaPlus, FaBoxOpen } from 'react-icons/fa'
import { LinkContainer } from 'react-router-bootstrap'
import Message from '../../components/Message'
import Loader from '../../components/Loader'
import { useCreateProductMutation, useDeleteProductMutation,
  useGetProductsQuery,
} from '../../slices/productsApiSlice'
import { toast } from 'react-toastify'
import Paginate from '../../components/Paginate'
import { useParams } from 'react-router-dom'

const ProductListScreen = () => {
  const { pageNumber } = useParams()

  const { data, isLoading, error, refetch } = useGetProductsQuery({ pageNumber })

  const [ createProduct, { isLoading: loadingCreate, error: errorCreate }, ] = useCreateProductMutation()

  const [
    deleteProduct,
    { isLoading: loadingDelete, error: errorDelete },
  ] = useDeleteProductMutation()

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id).unwrap()
        toast.success('Product deleted successfully')
        refetch()
      } catch (err) {
        toast.error(err?.data?.message || err.error)
      }
    }
  }

  const createProductHandler = async () => {
    if (window.confirm('Create a new product?')) {
      try {
        await createProduct({}).unwrap()
        toast.success('Product created successfully')
        refetch()
      } catch (err) {
        toast.error(err?.data?.message || err.error)
      }
    }
  }

  return (
    <>
        {/* Header */}
        <Row className="align-items-center mb-4">
            <Col className="d-flex align-items-center gap-2">
                <FaBoxOpen size={28} className="text-primary" />
                <div>
                    <h1 className="mb-0 fw-bold">Products</h1>
                    <small className="text-muted">
                    Manage and organise your store items
                    </small>
                </div>
            </Col>

            <Col className="text-end">
                <Button className="px-4 py-2 fw-semibold shadow-sm" onClick={createProductHandler} >
                    <FaPlus className="me-2" />
                    New Product
                </Button>
            </Col>
        </Row>

        {/* Global loaders */}
        {(loadingCreate || loadingDelete) && <Loader />}

        {/* Errors */}
        {errorCreate && (
            <Message variant="danger">
            {errorCreate?.data?.message || errorCreate.error}
            </Message>
        )}

        {errorDelete && (
            <Message variant="danger">
            {errorDelete?.data?.message || errorDelete.error}
            </Message>
        )}

        {/* Content */}
        {isLoading ? (
            <Loader />
        ) : error ? (
            <Message variant="danger">
            {error?.data?.message || error.error}
            </Message>
        ) : (
            <>
                <Card className="shadow-lg border-0 rounded-4">
                    <Card.Body className="p-0">
                        <Table hover responsive className="align-middle mb-0" >
                            <thead className="table-light text-uppercase small">
                                <tr>
                                    <th>ID</th>
                                    <th>Product</th>
                                    <th>Price</th>
                                    <th>Category</th>
                                    <th>Brand</th>
                                    <th className="text-end">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {data.products.map((product) => (
                                    <tr key={product._id}>
                                        <td className="text-muted small">
                                            {product._id.slice(0, 10)}…
                                        </td>

                                        <td className="fw-semibold" style={{textAlign: 'left'}}>
                                            {product.name}
                                        </td>

                                        <td className="fw-semibold">
                                            <Badge bg="success" pill>
                                            R{product.price}
                                            </Badge>
                                        </td>

                                        <td>{product.category}</td>

                                        <td style={{textAlign: 'left'}}>{product.brand}</td>

                                        <td className="text-end">
                                            <LinkContainer to={`/admin/product/${product._id}/edit`} >
                                                <Button variant="outline-primary" size="sm" className="me-2 rounded-circle" >
                                                    <FaEdit />
                                                </Button>
                                            </LinkContainer>

                                            <Button variant="outline-danger" size="sm" className="rounded-circle"
                                                onClick={() =>deleteHandler(product._id) }>
                                                <FaTrash />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </Card.Body>
                </Card>

                {/* Pagination */}
                <div className="mt-4 d-flex justify-content-center">
                    <Paginate pages={data.pages} page={data.page} isAdmin basePath='/admin/productlist' />
                </div>
            </>
        )}
    </>
  )
}

export default ProductListScreen
