// Libs
import type { NextApiRequest, NextApiResponse } from 'next'

// Constants
import { SUCCESS_RESPONSE } from '@constants/responseStatus'

// Types
import type { IUser } from '@matched-types/auth'

// Mocks
import { USERS } from '@mock/dataMock'

export default async function usersHandler(_: NextApiRequest, res: NextApiResponse) {
  const response: IUser[] = USERS

  // Username and password match
  return res.status(SUCCESS_RESPONSE.OK).json(response)
}
