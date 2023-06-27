// Libs
import React, { createContext, useCallback, useMemo, useReducer } from 'react'

// Constants
import { LOCAL_STORAGE_KEY } from '@constants/variables'

// Types
import type { IUser, LoginAccount, UserSession } from '@matched-types/auth'

// Services
import { loginUser } from '@services/index'

// Stores
import AuthReducer, { UserActions } from '@store/reducers/AuthReducer'

export type IAuthContext = {
  userSession: UserSession | null
  login: (account: LoginAccount) => Promise<Omit<IUser, 'password'>>
}

export const AuthContext = createContext<IAuthContext | null>(null)

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [userSession, dispatch] = useReducer(AuthReducer, {}, () =>
    JSON.parse(
      typeof window !== 'undefined'
        ? localStorage.getItem(LOCAL_STORAGE_KEY.USER_SESSION) || 'null'
        : 'null',
    ),
  )

  const login = useCallback(
    async (account: LoginAccount) => {
      const response = await loginUser(account)

      if (response.id) {
        dispatch({
          type: UserActions.SET_USER,
          userSession: { userId: response.id },
        })

        localStorage.setItem(
          LOCAL_STORAGE_KEY.USER_SESSION,
          JSON.stringify({ userId: response.id }),
        )
      }

      return response
    },
    [dispatch],
  )

  const value = useMemo(() => ({ userSession, login }), [login, userSession])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
