import { USERS } from '@mock/dataMock'
import type { RenderResult } from '@testing-library/react'
import { screen, fireEvent } from '@utils/testUtils'
// import React from 'react'
// import SignInPage from '../app/(auth)/signin/SignInPage'

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}))

describe('Login Page', () => {
  const accountMock = {
    username: 'foodzero@gmail.com',
    password: '123456789',
  }

  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve(USERS),
    }),
  ) as jest.Mock

  let wrapper: RenderResult

  //! ERRORR
  // beforeEach(() => {
  //   cleanup()

  //   wrapper = render(<SignInPage />)
  // })

  it('Login Page matches snapshot', () => {
    const { container } = wrapper

    expect(container).toMatchSnapshot()
  })

  it('Should call onChange input username', () => {
    const username = screen.getByTestId('username')

    fireEvent.change(username, {
      target: { value: accountMock.username },
    })

    expect(username).toHaveValue(accountMock.username)
  })

  it('Should call onChange input password', () => {
    const password = screen.getByTestId('password')

    fireEvent.change(password, {
      target: { value: accountMock.password },
    })

    expect(password).toHaveValue(accountMock.password)
  })

  // it('Should call submit form', async () => {
  //   const username = screen.getByTestId('username')
  //   fireEvent.change(username, {
  //     target: { value: accountMock.username },
  //   })

  //   const password = screen.getByTestId('password')
  //   fireEvent.change(password, {
  //     target: { value: accountMock.password },
  //   })

  //   const button = screen.getByRole('button', {
  //     name: /Login/i,
  //   })

  //   fireEvent.submit(button)

  //   await waitFor(() => {
  //     expect(Router.push).toHaveBeenCalledWith(PAGE_URL.HOME)
  //   })
  // })

  // it('Should call submit form error', async () => {
  //   const username = screen.getByTestId('username')
  //   fireEvent.change(username, {
  //     target: { value: 'username' },
  //   })

  //   const password = screen.getByTestId('password')
  //   fireEvent.change(password, {
  //     target: { value: accountMock.password },
  //   })

  //   const button = screen.getByRole('button', {
  //     name: /Login/i,
  //   })
  //   fireEvent.submit(button)

  //   await waitFor(() => {
  //     expect(screen.getByText(USERNAME_NOT_EXIST)).toBeInTheDocument()
  //     expect(screen.getByText(INVALID_PASSWORD)).toBeInTheDocument()
  //   })
  // })

  // it('Should call submit form with server error', async () => {
  //   jest.fn().mockImplementationOnce(() => Promise.reject(SERVER_ERROR))

  //   const username = screen.getByTestId('username')
  //   fireEvent.change(username, {
  //     target: { value: accountMock.username },
  //   })

  //   const password = screen.getByTestId('password')
  //   fireEvent.change(password, {
  //     target: { value: accountMock.password },
  //   })

  //   const button = screen.getByRole('button', {
  //     name: /Login/i,
  //   })

  //   fireEvent.submit(button)

  //   await waitFor(() => {
  //     expect(screen.getByText(SERVER_ERROR)).toBeInTheDocument()
  //   })
  // })
})
