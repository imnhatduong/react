'use client'

import { CacheProvider } from '@chakra-ui/next-js'
import { ChakraProvider } from '@chakra-ui/react'
import type { ReactNode } from 'react'
import React from 'react'

export interface IProviderProps {
  children: ReactNode
}

const StyleProvider = ({ children }: IProviderProps) => (
  <CacheProvider>
    <ChakraProvider>{children}</ChakraProvider>
  </CacheProvider>
)

export default StyleProvider
