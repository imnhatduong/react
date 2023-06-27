import type { ComponentStyleConfig } from '@chakra-ui/react'

export const Button: ComponentStyleConfig = {
  // 1. We can update the base styles
  baseStyle: {
    fontWeight: 'SemiBold', // Normally, it is "semibold"
    radii: 'base',
    width: 'full',
    bg: 'black',
    color: 'white',
    textTransform: 'capitalize',
    _focus: {
      bgColor: 'transparent !important',
    },
  },
  // 2. We can add a new button size or extend existing
  sizes: {
    xs: {
      h: '52px',
      fontSize: '12px',
    },
    sm: {
      h: '52px',
      fontSize: '16px',
    },
    md: {
      h: '60px',
      fontSize: '20px',
    },
    lg: {
      h: '66px',
      fontSize: '20px',
    },
  },
  // 3. We can add a new visual variant
  variants: {
    // 5. We can add responsive variants
    outline: {
      border: 'solid 1px',
      borderColor: 'black',
      bg: 'white',
      color: 'black',
      _hover: {
        bgColor: 'transparent',
      },
    },
    ghost: {
      colorScheme: 'white',
      bgColor: 'transparent',
      padding: '0 !important',
      h: 'max-content !important',
      justifyContent: 'flex-start',
      _hover: {
        bgColor: 'transparent',
      },
    },
  },
  // 6. We can overwrite defaultProps
  defaultProps: {
    variant: 'sm', // default is solid
  },
}
