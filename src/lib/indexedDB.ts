import { openDB, DBSchema, IDBPDatabase } from "idb"
import type { NoveltyOnSession, Session } from "@/types/globals"

const DB_NAME = "charqteria-offline"
const DB_VERSION = 3
const NOVELTIES_STORE_NAME = "pending-novelties"
const SESSION_STORE_NAME = "active-sessions"

interface CharqteriaDB extends DBSchema {
  [NOVELTIES_STORE_NAME]: {
    key: string
    value: NoveltyOnSession & { sessionId: string }
    indexes: { "by-session": string }
  }
  [SESSION_STORE_NAME]: {
    key: string
    value: Session
  }
}

let dbPromise: Promise<IDBPDatabase<CharqteriaDB>> | null = null

const initDB = () => {
  if (dbPromise) return dbPromise

  dbPromise = openDB<CharqteriaDB>(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion, newVersion, tx) {
      if (oldVersion < 1) {
        db.createObjectStore(NOVELTIES_STORE_NAME, { keyPath: "id" })
        db.createObjectStore(SESSION_STORE_NAME, { keyPath: "id" })
      }

      if (oldVersion < 2) {
        if (!db.objectStoreNames.contains(SESSION_STORE_NAME)) {
          db.createObjectStore(SESSION_STORE_NAME, { keyPath: "id" })
        }
      }

      if (oldVersion < 3) {
        const noveltyStore = tx.objectStore(NOVELTIES_STORE_NAME)
        if (!noveltyStore.indexNames.contains("by-session")) {
          noveltyStore.createIndex("by-session", "sessionId")
        }
      }
    },
  })
  return dbPromise
}

export const addPendingNovelty = async (novelty: NoveltyOnSession & { sessionId: string }) => {
  const db = await initDB()
  await db.put(NOVELTIES_STORE_NAME, novelty)
}

export const getPendingNoveltiesBySession = async (sessionId: string): Promise<NoveltyOnSession[]> => {
  const db = await initDB()
  return db.getAllFromIndex(NOVELTIES_STORE_NAME, "by-session", sessionId)
}

export const deletePendingNovelty = async (id: string) => {
  const db = await initDB()
  await db.delete(NOVELTIES_STORE_NAME, id)
}

export const cacheSession = async (session: Session) => {
  const db = await initDB()
  await db.put(SESSION_STORE_NAME, session)
}

export const getCachedSession = async (sessionId: string): Promise<Session | undefined> => {
  const db = await initDB()
  return db.get(SESSION_STORE_NAME, sessionId)
}

export const deleteCachedSession = async (sessionId: string) => {
  const db = await initDB()
  await db.delete(SESSION_STORE_NAME, sessionId)
} 