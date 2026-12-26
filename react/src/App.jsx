import { Container } from 'react-bootstrap'
import AppNavbar from './components/AppNavbar.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <AppNavbar solvedCount={0} totalCount={6} />

      <Container as="main" className="py-5">
        <span className="file-label">THE VAULT</span>
        <h1 className="display-5 fw-bold mb-2">Case Files</h1>
        <p className="lead text-secondary">The case files are being prepared.</p>
      </Container>

      <Footer />
    </>
  )
}

export default App
