import React from 'react'
import { Pagination } from 'react-bootstrap'
import { LinkContainer } from 'react-router-bootstrap'

const Paginate = ({ pages, page, isAdmin = false, keyword = '' }) => {
  if (pages <= 1) return null

  return (
    <Pagination className="justify-content-center my-4 flex-wrap gap-2">
      {[...Array(pages).keys()].map((x) => (
        <LinkContainer
          key={x + 1}
          to={
            !isAdmin
              ? keyword
                ? `/search/${keyword}/page/${x + 1}`
                : `/page/${x + 1}`
              : `/admin/productlist/${x + 1}`
          }
        >
          <Pagination.Item
            active={x + 1 === page}
            style={{
              background: x + 1 === page ? '#00e5ff' : 'transparent',
              color: x + 1 === page ? '#0f2027' : '#00e5ff',
              border: '1px solid #00e5ff',
              fontWeight: '600',
              minWidth: '36px',
              textAlign: 'center',
              transition: 'all 0.3s ease',
            }}
          >
            {x + 1}
          </Pagination.Item>
        </LinkContainer>
      ))}
    </Pagination>
  )
}

export default Paginate
