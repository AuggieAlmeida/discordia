import { render, screen } from '@testing-library/react'
import Page from '../app/page'

describe('Page', () => {
  it('renders a heading', () => {
    render(<Page />)

    const heading = screen.getByRole('heading', {
      name: /welcome to discordia/i,
    })

    expect(heading).toBeInTheDocument()
  })
})
