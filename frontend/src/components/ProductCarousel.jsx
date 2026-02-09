import React from 'react'
import { Carousel, Image } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import Loader from './Loader'
import Message from './Message'
import { useGetToProductsQuery } from '../slices/productsApiSlice'

const ProductCarousel = () => {
    const { data: products, isLoading, error } = useGetToProductsQuery()

    if (isLoading) return <Loader />
    if (error) return <Message variant="danger">{error?.data?.message || error.error}</Message>

    return (
        <Carousel
            pause="hover"
            className="mb-5 shadow-lg"
            indicators={false}
        >
            {products.map((product) => (
                <Carousel.Item key={product._id}>
                    <Link to={`/product/${product._id}`} className="carousel-link">
                        <div className="carousel-image-wrapper">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fluid
                                className="carousel-image"
                            />
                        </div>

                        <Carousel.Caption className="carousel-caption-custom text-center">
                            <h2 className="carousel-title">{product.name}</h2>
                            <p className="carousel-price">R{product.price}</p>
                        </Carousel.Caption>

                    </Link>
                </Carousel.Item>
            ))}
        </Carousel>
    )
}

export default ProductCarousel
