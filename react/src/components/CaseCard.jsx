import { Badge, Button, Card } from 'react-bootstrap'
import { getDifficultyVariant, UNLOCK_AFTER } from '../utils/helpers.js'

// One case shown as a manila folder.
// Props: caseData, isSolved, isLocked, onOpen
function CaseCard({ caseData, isSolved, isLocked, onOpen }) {
  const difficultyBadge = (
    <Badge pill bg={getDifficultyVariant(caseData.difficulty)} text={caseData.difficulty === 'Medium' ? 'dark' : undefined}>
      {caseData.difficulty}
    </Badge>
  )

  if (isLocked) {
    return (
      <div className="folder locked">
        <span className="folder-tab">CASE #{caseData.number}</span>
        <Card className="folder-card h-100">
          <Card.Body className="d-flex flex-column">
            <div className="case-icon" aria-hidden="true">❓</div>
            <Card.Title as="h2" className="h4">█████ ████ ██████</Card.Title>
            <Card.Subtitle className="mb-3 text-secondary">Location: classified</Card.Subtitle>
            <Card.Text className="flex-grow-1">
              This file is sealed. Solve {UNLOCK_AFTER} cases to open it.
            </Card.Text>
            <div className="d-flex align-items-center gap-2">
              {difficultyBadge}
              <Button variant="dark" size="sm" className="ms-auto" disabled>
                Locked
              </Button>
            </div>
          </Card.Body>
        </Card>
      </div>
    )
  }

  return (
    <div className="folder">
      <span className="folder-tab">CASE #{caseData.number}</span>
      <Card className="folder-card h-100">
        <Card.Body className="d-flex flex-column">
          <div className="d-flex align-items-start">
            <div className="case-icon" aria-hidden="true">{caseData.icon}</div>
            {isSolved && <span className="stamp ms-auto">SOLVED</span>}
          </div>
          <Card.Title as="h2" className="h4">{caseData.title}</Card.Title>
          <Card.Subtitle className="mb-3 text-secondary">📍 {caseData.location}</Card.Subtitle>
          <Card.Text className="flex-grow-1">{caseData.summary}</Card.Text>
          <div className="d-flex align-items-center gap-2">
            {difficultyBadge}
            <Button
              variant={isSolved ? 'outline-dark' : 'danger'}
              size="sm"
              className="ms-auto"
              onClick={() => onOpen(caseData)}
            >
              {isSolved ? 'View file' : 'Open file'}
            </Button>
          </div>
        </Card.Body>
      </Card>
    </div>
  )
}

export default CaseCard
