'use client'

import dynamic from 'next/dynamic'

import LoadingIndicator from '@components/Common/LoadingIndicator'

const SignInPage = dynamic(() => import('./SignInPage'), {
  loading: () => <LoadingIndicator size='lg' />,
  ssr: false,
})

const SignIn = () => {
  return <SignInPage />
}

export default SignIn
