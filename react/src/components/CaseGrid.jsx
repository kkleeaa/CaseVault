import { Col, Row } from 'react-bootstrap'
import CaseCard from './CaseCard.jsx'

// Grid of case cards. Props: cases, solvedIds, isLocked, onOpen
function CaseGrid({ cases, solvedIds, isLocked, onOpen }) {
  return (
    <Row xs={1} md={2} lg={3} className="g-4 gy-5 case-grid">
      {cases.map((caseData) => (
        <Col key={caseData.id}>
          <CaseCard
            caseData={caseData}
            isSolved={solvedIds.includes(caseData.id)}
            isLocked={isLocked(caseData)}
            onOpen={onOpen}
          />
        </Col>
      ))}
    </Row>
  )
}

export default CaseGrid
