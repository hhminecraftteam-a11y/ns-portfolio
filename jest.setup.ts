import '@testing-library/jest-dom'

// Mock next/navigation so client components that call useRouter work in tests
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    refresh: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
  }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
}))

// Polyfill for jsdom (framer-motion `whileInView` requires IntersectionObserver)
class IntersectionObserverMock {
  root: Element | null = null
  rootMargin: string = ''
  thresholds: number[] = []
  observe = jest.fn()
  unobserve = jest.fn()
  disconnect = jest.fn()
  takeRecords = jest.fn((): IntersectionObserverEntry[] => [])
}

global.IntersectionObserver = IntersectionObserverMock

// jsdom lacks matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
})

// requestAnimationFrame
global.requestAnimationFrame = (cb: FrameRequestCallback) => setTimeout(cb, 0)
global.cancelAnimationFrame = (id: number) => clearTimeout(id)