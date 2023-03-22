import { extendTheme } from '@chakra-ui/react'

export default extendTheme({
  // add appropriate properties here
  fontWeights: {
    light: '400',
    regular: '600',
    bold: '700',
    extraBold: '800',
  },
  fontSizes: {
    xs: '12px',
    '2xs': '14px',
    '3xs': '15px',
    sm: '16px',
    '2sm': '18px',
    md: '20px',
    '2md': '21px',
    lg: '22px',
    '2lg': '24px',
    '3lg': '25px',
    xl: '40px',
    '2xl': '50px',
  },
  textStyles: {
    small: {
      fontSize: ['2xs', 'sm', 'sm'],
    },
    medium: {
      fontSize: ['sm', 'lg', 'lg'],
    },
    large: {
      fontSize: ['2sm', '2lg', '2lg'],
    },
  },
  components: {
    Text: {
      variants: {
        small: {
          fontSize: ['sm', '2sm', '2sm'],
        },
        medium: {
          fontSize: ['sm', 'md', 'md'],
        },
        large: {
          fontSize: ['lg', 'xl', 'xl'],
        },
      },
    },
  },
})
