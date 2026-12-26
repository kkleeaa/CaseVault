import { Badge, Container, Nav, Navbar } from 'react-bootstrap'

// Top navigation bar. Props: solvedCount, totalCount
function AppNavbar({ solvedCount, totalCount }) {
  return (
    <header>
      <Navbar expand="md" variant="dark" className="app-navbar">
        <Container>
          <Navbar.Brand href="#" className="brand">
            <span aria-hidden="true">🔐</span> Case Vault
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="main-nav" />
          <Navbar.Collapse id="main-nav">
            <Nav className="ms-auto align-items-md-center gap-2">
              <Nav.Link href="#" active aria-current="page">
                Case Files
              </Nav.Link>
              <Badge pill bg="warning" text="dark" className="nav-badge">
                {solvedCount} / {totalCount} solved
              </Badge>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <div className="caution-tape" aria-hidden="true"></div>
    </header>
  )
}

export default AppNavbar
