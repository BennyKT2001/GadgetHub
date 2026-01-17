import React from 'react'
import { Row, Col, Container } from 'react-bootstrap'
// import products from '../products'
import Products from '../components/Products/Products.jsx'
import { useGetProductsQuery } from '../slices/productsApiSlice';
// import { useEffect, useState } from 'react'
// import axios from 'axios'


const HomeScreen = () => {

    const { data: products, isLoading, error } = useGetProductsQuery();

  return (
    <>

    {isLoading ? (
        <h2>Loading...</h2>
    ) : error ? (<div>{error?.data?.message || error.error}</div>) : (<>
    
    <Container className="mt-4">
            <h1>Latest Products</h1>
            <Row>
                {products.map((product) => ( // key={product._id }
                    <Col key={product._id} sm={12} md={6} lg={4} xl={3}>
                        {/* <h3>{product.name}</h3> */}
                        <Products product={product} />
                    </Col>
                ))}
            </Row>
        </Container>
    
    </>)}

    </>
  )
}

export default HomeScreen