import React, { useState } from 'react'
import { Form, Button, InputGroup } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom'
import { FaSearch } from 'react-icons/fa'

const SearchBox = () => {
    const navigate = useNavigate()
    const { keyword: urlKeyword } = useParams()

    const [keyword, setKeyword] = useState(urlKeyword || '')

    const submitHandler = (e) => {
        e.preventDefault()
        if (keyword.trim()) {
            navigate(`/search/${keyword}`)
            setKeyword('')
        } else {
            navigate('/')
        }
    }

    return (
        <Form onSubmit={submitHandler} className="w-100">
            <InputGroup className="shadow-sm">
                <Form.Control type="text" name="q" value={keyword} onChange={(e) => setKeyword(e.target.value)}
                    placeholder="Search products..."
                    className="border-0 px-3 py-2"
                    style={{ borderTopLeftRadius: '30px', borderBottomLeftRadius: '30px', }} 
                />

                <Button type="submit" variant="dark" className="px-4"
                    style={{ borderTopRightRadius: '30px', borderBottomRightRadius: '30px', }}
                >
                    <FaSearch />
                </Button>
            </InputGroup>
        </Form>
    )
}

export default SearchBox
