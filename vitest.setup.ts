// Registers the jest-dom matchers (toBeInTheDocument, toHaveAttribute, ...)
// on Vitest's expect, including their TypeScript declarations.
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Node 25/26 exposes a built-in globalThis.localStorage stub when no
// --localstorage-file flag is passed, which prevents jsdom from installing a
// working Storage implementation (causing `localStorage.clear is not a function`).
if (typeof globalThis.localStorage?.clear !== 'function') {
  const store = new Map<string, string>()
  const memoryStorage: Storage = {
    get length() {
      return store.size
    },
    clear() {
      store.clear()
    },
    getItem(key: string) {
      return store.get(String(key)) ?? null
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null
    },
    removeItem(key: string) {
      store.delete(String(key))
    },
    setItem(key: string, value: string) {
      store.set(String(key), String(value))
    },
  }
  Object.defineProperty(globalThis, 'localStorage', {
    value: memoryStorage,
    configurable: true,
    writable: true,
  })
  if (typeof window !== 'undefined') {
    Object.defineProperty(window, 'localStorage', {
      value: memoryStorage,
      configurable: true,
      writable: true,
    })
  }
}

// Testing Library only self-registers cleanup when Vitest globals are enabled;
// this config keeps globals off, so unmount between tests explicitly. Without
// it, renders pile up in the same document and queries match twice.
afterEach(cleanup)
