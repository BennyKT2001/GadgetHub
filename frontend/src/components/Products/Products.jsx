import React from 'react'
import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import Rating from '../Rating/Rating.jsx'
import { BASE_URL} from '../../constants.js'

const Products = ({ product }) => {
  return (
    <Card className="product-card h-100">
      <Link to={`/product/${product._id}`} className="product-image-link">
        <div className="product-image-wrapper">
          {/* src={product.image} */}
          {/* src={`${BASE_URL}${product.image}`} */}
          <Card.Img variant="top"  src={product.image} alt={product.name}
            className="product-image" />
        </div>
      </Link>

        <Card.Body className="d-flex flex-column">
            <Link to={`/product/${product._id}`} className="product-title-link">
                <Card.Title className="product-title">
                    {product.name}
                </Card.Title>
            </Link>

            <div className="mt-2">
                <Rating value={product.rating}
                    text={`${product.numReviews} reviews`} />
            </div>

            <div className="mt-auto product-price">
                R{product.price}
            </div>
        </Card.Body>
    </Card>
  )
}

export default Products