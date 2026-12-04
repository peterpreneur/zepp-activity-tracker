// Session persistence on the watch. LocalStorage is API_LEVEL 3.0+ and needs
// the "device:os.local_storage" permission in app.json.
// Docs: https://docs.zepp.com/docs/reference/device-app-api/newAPI/storage/localStorage/
import { LocalStorage } from '@zos/storage'
import { parseSessions, computeTotals } from './sessions'

const KEY = 'sessions'
let store = null

function getStore() {
  if (!store) store = new LocalStorage()
  return store
}

export function getSessions() {
  return parseSessions(getStore().getItem(KEY, ''))
}

export function addSession(activity, startMs, durationSec) {
  const list = getSessions()
  list.push({ activity, start: startMs, durationSec })
  // Stored as a JSON string so we never depend on object support in the store.
  getStore().setItem(KEY, JSON.stringify(list))
}

export function getTotals() {
  return computeTotals(getSessions())
}
