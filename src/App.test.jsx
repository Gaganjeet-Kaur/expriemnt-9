import { afterEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

afterEach(() => {
  delete window.__ENV__
})

describe('App', () => {
  it('renders the default experiment heading', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: /react docker experiment/i }),
    ).toBeInTheDocument()
  })

  it('uses runtime environment values when present', () => {
    window.__ENV__ = {
      APP_NAME: 'Runtime Config App',
      API_BASE_URL: 'https://api.runtime.example',
      APP_ENV: 'staging',
    }

    render(<App />)

    expect(screen.getByText('Runtime Config App')).toBeInTheDocument()
    expect(screen.getByText('https://api.runtime.example')).toBeInTheDocument()
    expect(screen.getByText('staging')).toBeInTheDocument()
  })
})
