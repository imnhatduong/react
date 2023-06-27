'use client'

// Libs
import type { FormEvent } from 'react'
import React, { useCallback, useState } from 'react'
import { Flex, useToast } from '@chakra-ui/react'

// Mock
import { SLIDE_DATA } from '@mock/dataMock'

// Components
import LoginSlider from '@components/SignIn/LoginSlider'
import LoginForm from '@components/SignIn/LoginForm'
import { useRouter } from 'next/router'
import { useAuthContext } from 'hooks/useAuthContext'
import type { IAuthContext } from '@store/providers/AuthProvider'
import { useLoadingContext } from 'hooks/useLoadingContext'
// import type { LoginAccount } from '@matched-types/auth'
import LoadingIndicator from '@components/Common/LoadingIndicator'
import { SERVER_ERROR } from '@constants/errorMessage'
import { loginValidate } from '@utils/loginValidate'
import { PAGE_URL } from '@constants/routes'

type ErrorMessage = {
  username?: string
  password?: string
}

const SignInPage = () => {
  const [showPassword, setShowPassword] = useState(false)
  const router = useRouter()
  const toast = useToast({ isClosable: true, position: 'top-right' })
  const { login } = useAuthContext() as IAuthContext
  const { setLoading, loading } = useLoadingContext()
  const [errorMsgs, setErrorMsgs] = useState<ErrorMessage>()

  // Check disable button login
  // const isDisableButton = useMemo(() => !loginAccount?.username || !loginAccount?.password, [])

  const handleShowPassword = useCallback(() => setShowPassword(!showPassword), [])

  // Function submit login form
  const handleSubmit = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const target = event.target as typeof event.target & {
      username: { value: string }
      password: { value: string }
    }

    const loginAccount = {
      username: target.username.value,
      password: target.password.value,
    }

    const formatValidation = loginValidate(loginAccount)

    if (!formatValidation.isValid && formatValidation.error) {
      setErrorMsgs(formatValidation.error)
    } else {
      try {
        setLoading(true)
        const response = await login(loginAccount)

        if (response.id) {
          router.push(PAGE_URL.HOME.URL)
        }

        const responseError = response as unknown as {
          error: ErrorMessage
        }

        setErrorMsgs((prev) => ({
          ...prev,
          ...responseError.error,
        }))
      } catch (error) {
        toast({
          title: 'Error',
          description: SERVER_ERROR,
          status: 'error',
        })
      } finally {
        setLoading(false)
      }
    }
  }, [])

  return (
    <Flex flexDirection={['column', 'row']} w='full' h='full'>
      <LoginSlider sliders={SLIDE_DATA} />
      <LoginForm
        showPassword={showPassword}
        // disableSubmit={isDisableButton}
        usernameError={errorMsgs?.username}
        passwordError={errorMsgs?.password}
        onShowPassword={handleShowPassword}
        onSubmit={handleSubmit}
      />
      {loading && <LoadingIndicator size='lg' />}
    </Flex>
  )
}

export default SignInPage
