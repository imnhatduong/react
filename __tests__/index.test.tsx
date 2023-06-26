import '@testing-library/jest-dom'

import { render } from '@testing-library/react'

import Home from '../app/(routing)/page'

describe('Home', () => {
  it('Should Home match snapshot', () => {
    const { container } = render(<Home />)

    expect(container).toMatchSnapshot()
  })
})
