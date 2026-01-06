import React from 'react'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import { Container } from 'react-bootstrap'

const App = () => {
  return (
    <>
      <Header />
      <main className="py-3">
        <Container>
          <h1>Welcome to BookHub</h1>
        </Container>
      </main>
      <Footer />
    </>
  )
}

export default App