import React from 'react'
import { Row, Col, Container } from 'react-bootstrap'
// import products from '../products'
import Products from '../components/Products/Products.jsx'
import { useGetProductsQuery } from '../slices/productsApiSlice';
import Loader from '../components/Loader.jsx';
import Message from '../components/Message.jsx';
import { Link, useParams } from 'react-router-dom';
import Paginate from '../components/Paginate.jsx';
import ProductCarousel from '../components/ProductCarousel.jsx';
import Meta from '../components/Meta.jsx';
// import { useEffect, useState } from 'react'
// import axios from 'axios'


const HomeScreen = () => {

    const { pageNumber, keyword } = useParams();

    const { data, isLoading, error } = useGetProductsQuery({keyword, pageNumber});

  return (

    <>

        { !keyword ? (<ProductCarousel />) : (<Link to='/' className='btn btn-light mb-4'>Go Back</Link>) }

            { isLoading ? ('') : error ? (<Message variant='danger'>{error?.data?.message || error.error}</Message>) : (
            <>
                <Container className="mt-4">
                    <Meta title='Welcome To BookHub' />
                    <h1 className="cart-title mb-4">{keyword ? keyword : 'Latest Products'}</h1>
                    <Row>
                        {data.products.map((product) => ( // key={product._id }
                            <Col key={product._id} sm={12} md={6} lg={4} xl={3}>
                                {/* <h3>{product.name}</h3> */}
                                <Products product={product} />
                            </Col>
                        ))}
                    </Row>
                    <Paginate pages={data.pages} page={data.page} keyword={keyword ? keyword : ''} />
                </Container>        
            </>
        )}
    </>
  )
}

export default HomeScreen