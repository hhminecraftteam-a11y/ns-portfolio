import React from 'react'
import { render } from '@testing-library/react'
import Modal from '../Modal'
import LocaleProvider from '../LocaleProvider'

describe('Modal', () => {
  it('renders open modal with title and children', () => {
    const onClose = jest.fn()
    const { getByRole, getByText } = render(
      <LocaleProvider>
        <Modal open title="Test Dialog" onClose={onClose}>
          <p>Hello world</p>
        </Modal>
      </LocaleProvider>
    )
    expect(getByRole('dialog')).toBeInTheDocument()
    expect(getByText('Test Dialog')).toBeInTheDocument()
    expect(getByText('Hello world')).toBeInTheDocument()
  })

  it('closes on Escape key', async () => {
    const onClose = jest.fn()
    render(
      <LocaleProvider>
        <Modal open title="Test" onClose={onClose}>
          <p>Content</p>
        </Modal>
      </LocaleProvider>
    )
    // Simulate Escape keydown
    const escEvent = new KeyboardEvent('keydown', { key: 'Escape' })
    window.dispatchEvent(escEvent)
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(onClose).toHaveBeenCalled()
  })
})