import { Accordion, Badge, Button, ListGroup, Modal } from 'react-bootstrap'
import { getDifficultyVariant } from '../utils/helpers.js'

// Pop-up with the full case file.
// Props: caseData, show, isSolved, onClose, onToggleSolved
function CaseDetailsModal({ caseData, show, isSolved, onClose, onToggleSolved }) {
  if (caseData === null) {
    return null
  }

  return (
    <Modal show={show} onHide={onClose} size="lg" centered scrollable>
      <Modal.Header closeButton className="modal-folder">
        <Modal.Title as="h2" className="h4">
          <span aria-hidden="true">{caseData.icon}</span> {caseData.title}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p className="d-flex flex-wrap gap-2 align-items-center mb-3">
          <Badge pill bg={getDifficultyVariant(caseData.difficulty)} text={caseData.difficulty === 'Medium' ? 'dark' : undefined}>
            {caseData.difficulty}
          </Badge>
          <span className="text-secondary">📍 {caseData.location}</span>
          {isSolved && <span className="stamp small-stamp">SOLVED</span>}
        </p>

        <section className="case-brief mb-4">
          <h3 className="h6 file-label">CASE BRIEF</h3>
          {caseData.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <section className="mb-4">
          <h3 className="h5">Suspects</h3>
          <Accordion>
            {caseData.suspects.map((suspect, index) => (
              <Accordion.Item eventKey={String(index)} key={suspect.name}>
                <Accordion.Header>
                  <span className="me-2" aria-hidden="true">{suspect.icon}</span>
                  <strong>{suspect.name}</strong>
                  <span className="text-secondary ms-2">· {suspect.role}</span>
                </Accordion.Header>
                <Accordion.Body>
                  <p className="fst-italic">"{suspect.alibi}"</p>
                  <p className="mb-0">
                    <strong>Possible motive:</strong> {suspect.motive}
                  </p>
                </Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        </section>

        <section>
          <h3 className="h5">Evidence</h3>
          <ListGroup>
            {caseData.evidence.map((item) => (
              <ListGroup.Item key={item.name}>
                <span className="me-2" aria-hidden="true">{item.icon}</span>
                <strong>{item.name}:</strong> {item.detail}
              </ListGroup.Item>
            ))}
          </ListGroup>
        </section>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="outline-dark" onClick={onClose}>
          Close
        </Button>
        <Button
          variant={isSolved ? 'secondary' : 'danger'}
          onClick={() => onToggleSolved(caseData.id)}
        >
          {isSolved ? 'Mark as unsolved' : 'Mark as solved'}
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default CaseDetailsModal
