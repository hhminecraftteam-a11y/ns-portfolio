import React from 'react'
import { render } from '@testing-library/react'
import ContactForm from '../ContactForm'
import LocaleProvider from '../LocaleProvider'

describe('ContactForm', () => {
  it('renders form elements', () => {
    const onDone = jest.fn()
    const { getByLabelText, getByRole } = render(
      <LocaleProvider>
        <ContactForm onDone={onDone} />
      </LocaleProvider>
    )
    expect(getByLabelText('Name')).toBeInTheDocument()
    expect(getByLabelText('Email')).toBeInTheDocument()
    expect(getByLabelText('Message')).toBeInTheDocument()
    expect(getByRole('button', { name: /send message/i })).toBeInTheDocument()
  })
})