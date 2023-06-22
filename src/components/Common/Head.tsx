import NextHead from 'next/head'
import React from 'react'

const Head = (): JSX.Element => (
  <NextHead>
    <link rel='shortcut icon' href='/public/favicon.ico' />
    <link rel='manifest' href='/site.webmanifest' key='site-manifest' />
    <meta charSet='utf-8' />
    <meta key='viewport' name='viewport' content='width=device-width, initial-scale=1' />
  </NextHead>
)

export default Head
