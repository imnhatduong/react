'use client'

import dynamic from 'next/dynamic'

import LoadingIndicator from '@components/Common/LoadingIndicator'

const SignInPage = dynamic(() => import('./SignInPage'), {
  loading: () => <LoadingIndicator size='lg' />,
  ssr: false,
})

export default function SignIn() {
  return <SignInPage />
}
