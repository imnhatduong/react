import { Box } from '@chakra-ui/react'
import Slider from '@components/Slider/Slider'
import { SLIDE_DATA } from '@mock/dataMock'
import type { Meta } from '@storybook/react'

const meta: Meta<typeof Slider> = {
  title: 'Components/Slider',
  component: Slider,
}

export default meta

export const Default = {
  render: () => (
    <Box width={500}>
      <Slider
        slides={SLIDE_DATA}
        timerChange={3000}
        heightSlider={['200px', '547px']}
        sxControl={{ boxSize: ['8px', '15px'] }}
      />
    </Box>
  ),
}

export const Image = {
  render: () => (
    <Box width={500}>
      <Slider
        slides={SLIDE_DATA}
        timerChange={3000}
        heightSlider={['200px', '547px']}
        sxControl={{ boxSize: ['8px', '15px'] }}
        variant='image'
      />
    </Box>
  ),
}

export const Paragraph = {
  render: () => (
    <Box width={500}>
      <Slider
        slides={SLIDE_DATA}
        timerChange={3000}
        heightSlider={['200px', '547px']}
        sxControl={{ boxSize: ['8px', '15px'] }}
        variant='paragraph'
      />
    </Box>
  ),
}
