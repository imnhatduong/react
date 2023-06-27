// Constants
import { BASE_URL, LOGIN_ENDPOINT } from '@constants/endPoints'
import { SERVER_ERROR } from '@constants/errorMessage'

// Types
import type { IUser, LoginAccount } from '@matched-types/auth'

export const loginUser = async (credentials: LoginAccount): Promise<Omit<IUser, 'password'>> => {
  const config = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  }

  try {
    const response = await fetch(`${BASE_URL}${LOGIN_ENDPOINT}`, config)

    return await response.json()
  } catch (error) {
    throw new Error(SERVER_ERROR)
  }
}
