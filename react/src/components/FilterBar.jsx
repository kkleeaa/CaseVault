import { Button, Card, Col, Form, InputGroup, Row } from 'react-bootstrap'

// Search + filters. The values live in App (state), this component only shows them
// and tells App when they change (props + callback functions).
function FilterBar({
  search,
  difficulty,
  status,
  onSearchChange,
  onDifficultyChange,
  onStatusChange,
  onReset,
  resultCount,
}) {
  return (
    <Card className="vault-card mb-5">
      <Card.Body>
        <Form onSubmit={(event) => event.preventDefault()}>
          <Row className="g-3 align-items-end">
            <Col md={5}>
              <Form.Label htmlFor="search">Search</Form.Label>
              <InputGroup>
                <InputGroup.Text aria-hidden="true">🔍</InputGroup.Text>
                <Form.Control
                  id="search"
                  type="text"
                  placeholder="Try ghost or bakery..."
                  value={search}
                  onChange={(event) => onSearchChange(event.target.value)}
                />
              </InputGroup>
            </Col>

            <Col sm={6} md={3}>
              <Form.Label htmlFor="difficulty">Difficulty</Form.Label>
              <Form.Select
                id="difficulty"
                value={difficulty}
                onChange={(event) => onDifficultyChange(event.target.value)}
              >
                <option value="all">All levels</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
                <option value="Top Secret">Top Secret</option>
              </Form.Select>
            </Col>

            <Col sm={6} md={2}>
              <Form.Label htmlFor="status">Status</Form.Label>
              <Form.Select
                id="status"
                value={status}
                onChange={(event) => onStatusChange(event.target.value)}
              >
                <option value="all">All</option>
                <option value="unsolved">Unsolved</option>
                <option value="solved">Solved</option>
              </Form.Select>
            </Col>

            <Col md={2} className="d-grid">
              <Button variant="outline-dark" onClick={onReset}>
                Reset
              </Button>
            </Col>
          </Row>
        </Form>
        <p className="small text-secondary mt-3 mb-0" aria-live="polite">
          Showing {resultCount} {resultCount === 1 ? 'case' : 'cases'}
        </p>
      </Card.Body>
    </Card>
  )
}

export default FilterBar
