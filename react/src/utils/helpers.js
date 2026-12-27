// Small helper functions used by several components.

const STORAGE_KEY = 'caseVaultReactSolved'


export function loadSolvedIds() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}


export function saveSolvedIds(ids) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  } catch {
   
  }
}


export function getDifficultyVariant(difficulty) {
  switch (difficulty) {
    case 'Easy':
      return 'success'
    case 'Medium':
      return 'warning'
    case 'Hard':
      return 'danger'
    default:
      return 'dark'
  }
}

// How many cases must be solved to open the Top Secret case
export const UNLOCK_AFTER = 3
