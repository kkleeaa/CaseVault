import { useEffect, useState } from 'react'
import { Container } from 'react-bootstrap'
import cases from './data/cases.js'
import { loadSolvedIds, saveSolvedIds, UNLOCK_AFTER } from './utils/helpers.js'
import AppNavbar from './components/AppNavbar.jsx'
import PageHeader from './components/PageHeader.jsx'
import FilterBar from './components/FilterBar.jsx'
import CaseGrid from './components/CaseGrid.jsx'
import EmptyState from './components/EmptyState.jsx'
import CaseDetailsModal from './components/CaseDetailsModal.jsx'
import Footer from './components/Footer.jsx'

function App() {
  // ---------- state ----------
  const [search, setSearch] = useState('')
  const [difficulty, setDifficulty] = useState('all')
  const [status, setStatus] = useState('all')
  const [solvedIds, setSolvedIds] = useState(loadSolvedIds)
  const [selectedCase, setSelectedCase] = useState(null)

  // save solved cases every time the list changes
  useEffect(() => {
    saveSolvedIds(solvedIds)
  }, [solvedIds])

  const solvedCount = solvedIds.length

  // ---------- filtering ----------
  const searchText = search.trim().toLowerCase()

  const filteredCases = cases.filter((item) => {
    const isSolved = solvedIds.includes(item.id)

    const matchesSearch =
      item.title.toLowerCase().includes(searchText) ||
      item.location.toLowerCase().includes(searchText) ||
      item.summary.toLowerCase().includes(searchText)

    const matchesDifficulty = difficulty === 'all' || item.difficulty === difficulty

    const matchesStatus =
      status === 'all' ||
      (status === 'solved' && isSolved) ||
      (status === 'unsolved' && !isSolved)

    return matchesSearch && matchesDifficulty && matchesStatus
  })

  // ---------- actions ----------
  function resetFilters() {
    setSearch('')
    setDifficulty('all')
    setStatus('all')
  }

  function toggleSolved(caseId) {
    if (solvedIds.includes(caseId)) {
      setSolvedIds(solvedIds.filter((id) => id !== caseId))
    } else {
      setSolvedIds([...solvedIds, caseId])
    }
  }

  function isLocked(caseData) {
    return caseData.locked === true && solvedCount < UNLOCK_AFTER
  }

  return (
    <>
      <AppNavbar solvedCount={solvedCount} totalCount={cases.length} />

      <Container as="main" className="py-5">
        <PageHeader solvedCount={solvedCount} totalCount={cases.length} />

        <FilterBar
          search={search}
          difficulty={difficulty}
          status={status}
          onSearchChange={setSearch}
          onDifficultyChange={setDifficulty}
          onStatusChange={setStatus}
          onReset={resetFilters}
          resultCount={filteredCases.length}
        />

        {filteredCases.length > 0 ? (
          <CaseGrid
            cases={filteredCases}
            solvedIds={solvedIds}
            isLocked={isLocked}
            onOpen={setSelectedCase}
          />
        ) : (
          <EmptyState onReset={resetFilters} />
        )}
      </Container>

      <Footer />

      <CaseDetailsModal
        caseData={selectedCase}
        show={selectedCase !== null}
        isSolved={selectedCase !== null && solvedIds.includes(selectedCase.id)}
        onClose={() => setSelectedCase(null)}
        onToggleSolved={toggleSolved}
      />
    </>
  )
}

export default App
