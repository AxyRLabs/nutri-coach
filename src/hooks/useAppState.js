import { useReducer, useEffect } from 'react'
import {
  getProfile, setProfile,
  getPantry, setPantry as storageSetPantry,
  getRecipeHistory,
  getTicketHistory,
  getOnboardingCompleted, setOnboardingCompleted,
  addToPantry as storageMerge,
  removeFromPantry as storageRemove,
  addRecipeToHistory as storageAddRecipe,
  addTicketToHistory as storageAddTicket,
  clearAll,
} from '../lib/storage'

const initialState = {
  loading: true,
  profile: null,
  pantry: [],
  recipeHistory: [],
  ticketHistory: [],
  onboardingCompleted: false,
}

function reducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return { ...state, loading: false, ...action.payload }

    case 'SET_PROFILE':
      return { ...state, profile: action.payload }

    case 'SET_ONBOARDING_COMPLETED':
      return { ...state, onboardingCompleted: action.payload }

    case 'SET_PANTRY':
      return { ...state, pantry: action.payload }

    case 'SET_RECIPE_HISTORY':
      return { ...state, recipeHistory: action.payload }

    case 'SET_TICKET_HISTORY':
      return { ...state, ticketHistory: action.payload }

    case 'CLEAR_ALL':
      return { ...initialState, loading: false }

    default:
      return state
  }
}

export default function useAppState() {
  const [state, dispatch] = useReducer(reducer, initialState)

  // ─── Load all from IndexedDB on mount ───────────────────────
  useEffect(() => {
    Promise.all([
      getProfile(),
      getPantry(),
      getRecipeHistory(),
      getTicketHistory(),
      getOnboardingCompleted(),
    ]).then(([profile, pantry, recipeHistory, ticketHistory, onboardingCompleted]) => {
      dispatch({
        type: 'INIT',
        payload: { profile, pantry, recipeHistory, ticketHistory, onboardingCompleted },
      })
    })
  }, [])

  // ─── Actions ────────────────────────────────────────────────
  async function updateProfile(profile) {
    await setProfile(profile)
    dispatch({ type: 'SET_PROFILE', payload: profile })
  }

  async function completeOnboarding(profile) {
    await setProfile(profile)
    await setOnboardingCompleted(true)
    dispatch({ type: 'SET_PROFILE', payload: profile })
    dispatch({ type: 'SET_ONBOARDING_COMPLETED', payload: true })
  }

  async function addToPantry(items) {
    const updated = await storageMerge(items)
    dispatch({ type: 'SET_PANTRY', payload: updated })
  }

  async function removeFromPantry(itemId) {
    const updated = await storageRemove(itemId)
    dispatch({ type: 'SET_PANTRY', payload: updated })
  }

  async function replacePantry(items) {
    await storageSetPantry(items)
    dispatch({ type: 'SET_PANTRY', payload: items })
  }

  async function addRecipeToHistory(recipe) {
    const updated = await storageAddRecipe(recipe)
    dispatch({ type: 'SET_RECIPE_HISTORY', payload: updated })
  }

  async function addTicketToHistory(ticket) {
    const updated = await storageAddTicket(ticket)
    dispatch({ type: 'SET_TICKET_HISTORY', payload: updated })
  }

  async function resetAll() {
    await clearAll()
    dispatch({ type: 'CLEAR_ALL' })
  }

  return {
    ...state,
    updateProfile,
    completeOnboarding,
    addToPantry,
    removeFromPantry,
    replacePantry,
    addRecipeToHistory,
    addTicketToHistory,
    resetAll,
  }
}
