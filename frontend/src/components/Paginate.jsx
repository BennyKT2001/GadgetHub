import React from 'react'
import { Pagination } from 'react-bootstrap'
import { LinkContainer } from 'react-router-bootstrap'

const Paginate = ({
  pages,
  page,
  isAdmin = false,
  keyword = '',
  basePath = '',
}) => {
  if (pages <= 1) return null

  return (
    <Pagination className="justify-content-center my-4 flex-wrap gap-2">
      {[...Array(pages).keys()].map((x) => {
        const pageNumber = x + 1

        let link = ''

        if (isAdmin && basePath) {
          link = `${basePath}/page/${pageNumber}`
        } else if (keyword) {
          link = `/search/${keyword}/page/${pageNumber}`
        } else {
          link = `/page/${pageNumber}`
        }

        return (
          <LinkContainer key={pageNumber} to={link}>
            <Pagination.Item active={pageNumber === page}>
              {pageNumber}
            </Pagination.Item>
          </LinkContainer>
        )
      })}
    </Pagination>
  )
}

export default Paginate