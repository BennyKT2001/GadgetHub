import React from 'react'
import { Row, Col, Container } from 'react-bootstrap'
// import products from '../products'
import Products from '../components/Products/Products.jsx'
import { useGetProductsQuery } from '../slices/productsApiSlice';
import Loader from '../components/Loader.jsx';
import Message from '../components/Message.jsx';
import { useParams } from 'react-router-dom';
import Paginate from '../components/Paginate.jsx';
// import { useEffect, useState } from 'react'
// import axios from 'axios'


const HomeScreen = () => {

    const { pageNumber } = useParams();

    const { data, isLoading, error } = useGetProductsQuery({pageNumber});

  return (
    <>
        {isLoading ? (
            <Loader />
        ) : error ? (<Message variant='danger'>{error?.data?.message || error.error}</Message>) : (
        <>        
            <Container className="mt-4">
                <h1>Latest Products</h1>
                <Row>
                    {data.products.map((product) => ( // key={product._id }
                        <Col key={product._id} sm={12} md={6} lg={4} xl={3}>
                            {/* <h3>{product.name}</h3> */}
                            <Products product={product} />
                        </Col>
                    ))}
                </Row>
                <Paginate pages={data.pages} page={data.page} />
            </Container>        
        </>
    )}
    </>
  )
}

export default HomeScreen