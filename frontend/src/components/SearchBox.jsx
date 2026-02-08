import React, { useState } from 'react'
import { Form, Button } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom'

const SearchBox = () => {

    const navigate = useNavigate()
    const { keyword: urlKeyword } = useParams();

    const [keyword, setKeyword] = useState(urlKeyword || '');


    const submitHandler = (e) => {
        e.preventDefault();
        if (keyword.trim()) {
            setKeyword('');
            navigate(`/search/${keyword}`);
        } else {
            navigate('/');
        }
    }

  return (
    <Form onSubmit={submitHandler} className='d-flex'>
        <Form.Control type='text' name='q' value={keyword} onChange={(e) => setKeyword(e.target.value)} className='mr-sm-3 ml-sm-5' placeholder='Search products...'>

        </Form.Control>
        <Button type='submit' variant='outline-light' className='p-2 mr-sm-2'>Search</Button>
    </Form>
  )
}

export default SearchBox