import React, { useEffect, useState } from 'react'
import { Button, Form, Card, Row, Col } from 'react-bootstrap'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Message from '../../components/Message'
import Loader from '../../components/Loader'
import { toast } from 'react-toastify'
import { useGetProductDetailsQuery, useUpdateProductMutation, useUploadProductImageMutation } from '../../slices/productsApiSlice'
import FormContainer from '../../components/FormContainer'
import { FaEdit, FaImage } from 'react-icons/fa'

const ProductEditScreen = () => {
    const { id: productId } = useParams()
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')
    const [image, setImage] = useState('')
    const [brand, setBrand] = useState('')
    const [category, setCategory] = useState('')
    const [countInStock, setCountInStock] = useState('')
    const [description, setDescription] = useState('')

    const { data: product, isLoading, refetch, error } = useGetProductDetailsQuery(productId)
    const [updateProduct, { isLoading: loadingUpdate }] = useUpdateProductMutation()
    const [uploadProductImage, { isLoading: loadingUpload }] = useUploadProductImageMutation()

    const navigate = useNavigate()

    const uploadFileHandler = async (e) => {
        const formData = new FormData()
        formData.append('image', e.target.files[0])

        try {
            const result = await uploadProductImage(formData).unwrap()
            toast.success(result.message)
            setImage(result.image)
        } catch (err) {
            toast.error(err?.data?.message || err.error)
        }
    }

    useEffect(() => {
        if (product) {
            setName(product.name)
            setPrice(product.price)
            setImage(product.image)
            setBrand(product.brand)
            setCategory(product.category)
            setCountInStock(product.countInStock)
            setDescription(product.description)
        }
    }, [product])

    const submitHandler = async (e) => {
        e.preventDefault()
        const updatedProduct = {
            productId,
            name,
            price,
            image,
            brand,
            category,
            countInStock,
            description,
        }

        const result = await updateProduct(updatedProduct)
        if (result.error) {
            toast.error(result.error)
        } else {
            toast.success('Product updated successfully')
            refetch()
            navigate('/admin/productlist')
        }
    }

    return (
        <>
            <Link to='/admin/productlist' className='btn btn-light mb-3'>
                Go Back
            </Link>

            <FormContainer>
                <Card className='shadow-sm border-0 rounded-4 p-4'>
                    <Card.Header className='bg-primary text-white rounded-3 mb-4 d-flex align-items-center gap-2'>
                        <FaEdit size={24} />
                        <h3 className='mb-0'>Edit Product</h3>
                    </Card.Header>

                    {loadingUpdate && <Loader />}
                    {loadingUpload && <Loader />}

                    {isLoading ? (
                        <Loader />
                    ) : error ? (
                        <Message variant='danger'>{error?.data?.message || error.error}</Message>
                    ) : (
                        <Form onSubmit={submitHandler}>
                            <Row className='g-3'>
                                {/* Name */}
                                <Col md={6}>
                                    <Form.Group controlId='name'>
                                        <Form.Label>Name</Form.Label>
                                        <Form.Control type='text' placeholder='Enter name' value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className='rounded-3'
                                        />
                                    </Form.Group>
                                </Col>

                                {/* Price */}
                                <Col md={6}>
                                    <Form.Group controlId='price'>
                                        <Form.Label>Price</Form.Label>
                                        <Form.Control type='number' placeholder='Enter price' value={price}
                                            onChange={(e) => setPrice(e.target.value)}
                                            className='rounded-3'
                                        />
                                    </Form.Group>
                                </Col>

                                {/* Image */}
                                <Col md={12}>
                                    <Form.Group controlId='image'>
                                        <Form.Label>Image</Form.Label>
                                        <div className='d-flex gap-2'>
                                            <Form.Control type='text' placeholder='Enter image URL' value={image}
                                                onChange={(e) => setImage(e.target.value)}
                                                className='rounded-3'
                                            />
                                            <Form.Control type='file' label='Choose File'
                                                onChange={uploadFileHandler}
                                                className='rounded-3'
                                            />
                                            <FaImage size={24} className='align-self-center text-primary' />
                                        </div>
                                    </Form.Group>
                                </Col>

                                {/* Brand */}
                                <Col md={6}>
                                    <Form.Group controlId='brand'>
                                        <Form.Label>Brand</Form.Label>
                                        <Form.Control type='text' placeholder='Enter brand' value={brand}
                                            onChange={(e) => setBrand(e.target.value)}
                                            className='rounded-3'
                                        />
                                    </Form.Group>
                                </Col>

                                {/* Category */}
                                <Col md={6}>
                                    <Form.Group controlId='category'>
                                        <Form.Label>Category</Form.Label>
                                        <Form.Control type='text' placeholder='Enter category' value={category}
                                            onChange={(e) => setCategory(e.target.value)}
                                            className='rounded-3'
                                        />
                                    </Form.Group>
                                </Col>

                                {/* Count In Stock */}
                                <Col md={6}>
                                    <Form.Group controlId='countInStock'>
                                        <Form.Label>Count In Stock</Form.Label>
                                        <Form.Control type='number' placeholder='Enter stock count' value={countInStock}
                                            onChange={(e) => setCountInStock(e.target.value)}
                                            className='rounded-3'
                                        />
                                    </Form.Group>
                                </Col>

                                {/* Description */}
                                <Col md={12}>
                                    <Form.Group controlId='description'>
                                        <Form.Label>Description</Form.Label>
                                        <Form.Control type='text' placeholder='Enter description' value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                            className='rounded-3'
                                        />
                                    </Form.Group>
                                </Col>
                            </Row>

                            <Button type='submit' variant='success' className='mt-4 px-4 rounded-pill fw-semibold' >
                                Update Product
                            </Button>
                        </Form>
                    )}
                </Card>
            </FormContainer>
        </>
    )
}

export default ProductEditScreen