import { Alert, Button } from 'react-bootstrap'

// Shown when no case matches the filters. Props: onReset
function EmptyState({ onReset }) {
  return (
    <Alert variant="warning" className="text-center py-5">
      <p className="fs-4 mb-3">🕸️ The trail went cold... no cases match these filters.</p>
      <Button variant="dark" onClick={onReset}>
        Show all cases
      </Button>
    </Alert>
  )
}

export default EmptyState
