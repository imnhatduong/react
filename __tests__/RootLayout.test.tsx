// Utils
import React from 'react'
import TestRenderer from 'react-test-renderer'

// App
import RootLayout from '../app/(routing)/layout'

describe('Auth Layout render', () => {
  it('RootLayout should match snapshot', () => {
    const tree = TestRenderer.create(<RootLayout>Test Content</RootLayout>).toJSON()
    expect(tree).toMatchSnapshot()
  })
})
