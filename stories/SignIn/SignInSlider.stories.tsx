import SignInSlider from '@components/SignIn/SignInSlider'
import { SLIDE_DATA } from '@mock/dataMock'
import type { Meta } from '@storybook/react'

const meta: Meta<typeof SignInSlider> = {
  title: 'SignIn/SignInSlider',
  component: SignInSlider,
}

export default meta

const SignInSliderStories = () => {
  return <SignInSlider sliders={SLIDE_DATA} />
}

export const Default = {
  render: () => <SignInSliderStories />,
}
