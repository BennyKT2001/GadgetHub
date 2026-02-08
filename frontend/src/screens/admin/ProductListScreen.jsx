import React from 'react'
import { Button, Col, Row, Table } from 'react-bootstrap'
import { FaEdit, FaTimes, FaTrash } from 'react-icons/fa'
import { LinkContainer } from 'react-router-bootstrap'
import Message from '../../components/Message'
import Loader from '../../components/Loader'
import { useCreateProductMutation, useDeleteProductMutation, useGetProductsQuery } from '../../slices/productsApiSlice'
import { toast } from 'react-toastify'
import Paginate from '../../components/Paginate'
import { useParams } from 'react-router-dom'


const ProductListScreen = () => {

    const { pageNumber } = useParams();

    const { data, isLoading, error, refetch } = useGetProductsQuery({pageNumber});

    const [ createProduct, { isLoading: loadingCreate, error: errorCreate } ] = useCreateProductMutation();

    const [ deleteProduct, { isLoading: loadingDelete, error: errorDelete } ] = useDeleteProductMutation();

    const deleteHandler = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await deleteProduct(id);
                refetch();
                toast.success('Product Successfully Deleted');
            } catch (error) {
                toast.error(error?.data?.message || error.error);
            }
        }
    };

    const createProductHandler = async () => {
        if (window.confirm('Are you sure you want to create a new product?')) {
            try {
                await createProduct({});
                refetch();
                toast.success('Product Successfully Created');
            } catch (error) {
                toast.error(error?.data?.message || error.error);
            }
        }
    };
    

  return (
    <>
        <Row className='align-items-center'>
            <Col>
                <h1>Products</h1>
            </Col>
            <Col className='text-end'>
                {/* <LinkContainer to='/admin/product/create'> */}
                {errorCreate && <Message variant='danger'>{errorCreate?.data?.message || errorCreate.error}</Message>}
                    <Button className='my-3' onClick={createProductHandler}>
                        <FaEdit /> Create Product
                    </Button>
                {/* </LinkContainer> */}
            </Col>
        </Row>

        {loadingCreate && <Loader />}
        {/* {errorCreate && <Message variant='danger'>{errorCreate?.data?.message || errorCreate.error}</Message>} */}

        {loadingDelete && <Loader />}
        {/* {errorDelete && <Message variant='danger'>{errorDelete?.data?.message || errorDelete.error}</Message>} */}

        {isLoading ? <Loader /> : error ? <Message variant='danger'>{error?.data?.message || error.error}</Message> : (
            <>
                <Table striped bordered hover responsive className='table-sm'>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>NAME</th>
                            <th>PRICE</th>
                            <th>CATEGORY</th>
                            <th>BRAND</th>
                            <th></th>
                        </tr>
                    </thead>

                    <tbody>
                        {data.products.map((product) => (
                            <tr key={product._id}>
                                <td>{product._id}</td>
                                <td>{product.name}</td>
                                <td>R{product.price}</td>
                                <td>{product.category}</td>
                                <td>{product.brand}</td>
                                <td>
                                    <LinkContainer to={`/admin/product/${product._id}/edit`}>
                                        <Button variant='light' className='btn-sm mx-2'>
                                            <FaEdit />
                                        </Button>
                                    </LinkContainer>

                                    {errorDelete && <Message variant='danger'>{errorDelete?.data?.message || errorDelete.error}</Message>}
                                    <Button variant='danger' className='btn-sm' onClick={() => deleteHandler(product._id)}>
                                        <FaTrash style={{color: 'white'}} />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>

                <Paginate pages={data.pages} page={data.page} isAdmin={true} />
            </>
        )}
    </>
  )
}

export default ProductListScreen