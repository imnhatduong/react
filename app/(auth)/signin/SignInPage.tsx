'use client'

// Libs
import type { FormEvent } from 'react'
import React, { useCallback, useState } from 'react'
import { Flex, useToast } from '@chakra-ui/react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'

// Mocks
import { SLIDE_DATA } from '@mock/dataMock'

// Hooks
import { useAuthContext } from 'hooks/useAuthContext'
import { useLoadingContext } from 'hooks/useLoadingContext'

// Stores
import type { IAuthContext } from '@store/providers/AuthProvider'

// Constants
import { SERVER_ERROR } from '@constants/errorMessage'
import { PAGE_URL } from '@constants/routes'

// Utils
import { signInValidate } from '@utils/signInValidate'

// Components
import LoadingIndicator from '@components/Common/LoadingIndicator'
import SignInSlider from '@components/SignIn/SignInSlider'

const SignInForm = dynamic(() => import('@components/SignIn/SignInForm'), {
  loading: () => <LoadingIndicator size='lg' />,
})

type ErrorMessage = {
  username?: string
  password?: string
}

const SignInPage = () => {
  const router = useRouter()
  const toast = useToast({ isClosable: true, position: 'top-right' })
  const { signIn } = useAuthContext() as IAuthContext
  const { setLoading, loading } = useLoadingContext()
  const [errorMsgs, setErrorMsgs] = useState<ErrorMessage>()

  // Function submit signIn form
  const handleSubmit = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const target = event.target as typeof event.target & {
      username: { value: string }
      password: { value: string }
    }

    const signInAccount = {
      username: target.username.value,
      password: target.password.value,
    }

    const formatValidation = signInValidate(signInAccount)

    if (!formatValidation.isValid && formatValidation.error) {
      setErrorMsgs(formatValidation.error)
    } else {
      try {
        setLoading(true)

        const response = await signIn(signInAccount)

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
      <SignInSlider sliders={SLIDE_DATA} />
      <SignInForm
        usernameError={errorMsgs?.username}
        passwordError={errorMsgs?.password}
        onSubmit={handleSubmit}
      />
      {loading && <LoadingIndicator size='lg' />}
    </Flex>
  )
}

export default SignInPage
