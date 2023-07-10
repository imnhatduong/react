import { render } from '@utils/testUtils'
import React from 'react'
import Header from '../Header'

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}))

jest.mock('next/navigation', () => ({
  useSearchParams: jest.fn(),
}))

describe('Header', () => {
  it('Should Header match Snapshot', () => {
    const { container } = render(<Header />)

    expect(container).toMatchSnapshot()
  })
})
