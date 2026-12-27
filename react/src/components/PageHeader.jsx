import { Card, Col, ProgressBar, Row } from 'react-bootstrap'

// Page title + progress box. Props: solvedCount, totalCount
function PageHeader({ solvedCount, totalCount }) {
  const percent = Math.round((solvedCount / totalCount) * 100)

  return (
    <Row className="align-items-end g-4 mb-4">
      <Col lg={8}>
        <span className="file-label">THE VAULT</span>
        <h1 className="display-5 fw-bold mb-2">Case Files</h1>
        <p className="lead text-secondary mb-0">
          Pick a mystery, read the file and mark it as solved when you crack it.
        </p>
      </Col>
      <Col lg={4}>
        <Card className="vault-card">
          <Card.Body>
            <Card.Text className="fw-bold mb-2">
              {solvedCount} of {totalCount} cases solved
            </Card.Text>
            <ProgressBar
              now={percent}
              label={`${percent}%`}
              variant="info"
              striped
              animated={percent > 0 && percent < 100}
              aria-label="Cases solved"
            />
          </Card.Body>
        </Card>
      </Col>
    </Row>
  )
}

export default PageHeader
