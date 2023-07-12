import type { RenderResult } from '@utils/testUtils'
import { cleanup, render, waitFor } from '@utils/testUtils'
import Home from '../app/(routing)/page'

describe('Home', () => {
  let wrapper: RenderResult

  const setup = async () => {
    const view = render(<Home />)

    await waitFor(() => {
      wrapper = view
    })
  }

  beforeEach(() => {
    cleanup()

    setup()
  })

  it('Should Home match snapshot', () => {
    const { container } = wrapper

    expect(container).toMatchSnapshot()
  })
})
