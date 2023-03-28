import { extendTheme, theme } from '@chakra-ui/react'

export default extendTheme({
  // add appropriate properties here
  breakpoints: {
    sm: '1440px', // 480px
    md: '1440px', // 768px
    lg: '1440px', // 992px
    xl: '1440px', // 1280px
    '2xl': '1536px', // 1536px
  },
  fonts: {
    heading: `'Open Sans', sans-serif, ${theme.fonts.heading}`,
    body: `Open Sans, sans-serif, ${theme.fonts.body}`,
  },
  fontWeights: {
    Light: '300',
    Regular: '400',
    SemiBold: '600',
    Bold: '700',
    ExtraBold: '800',
  },
  textStyles: {
    small: {
      fontSize: '16px',
    },
    medium: {
      fontSize: '20px',
    },
  },
  components: {
    Text: {
      baseStyle: {
        margin: '0 !important',
        fontWeight: 'Regular',
        fontSize: '16px',
      },
      sizes: {
        12: {
          fontSize: '12px',
        },
        14: {
          fontSize: '14px',
        },
        15: {
          fontSize: '15px',
        },
        16: {
          fontSize: '16px',
        },
        18: {
          fontSize: '18px',
        },
        20: {
          fontSize: '20px',
        },
        22: {
          fontSize: '22px',
        },
        25: {
          fontSize: '25px',
        },
        30: {
          fontSize: '30px',
        },
        40: {
          fontSize: '40px',
        },
      },
      variants: {
        grayScheme: {
          color: '#78788C',
        },
        redScheme: {
          color: 'red',
        },
        greenScheme: {
          color: 'green',
        },
        light: {
          fontWeight: 'Light',
        },
        small: {
          fontWeight: 'SemiBold',
        },
        medium: {
          fontWeight: 'Bold',
        },
        large: {
          fontWeight: 'ExtraBold',
        },
      },
      defaultProps: {
        size: 15,
      },
    },
    Button: {
      // 1. We can update the base styles
      baseStyle: {
        fontWeight: 'SemiBold', // Normally, it is "semibold"
        borderRadius: '10px',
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
    },
    Input: {
      baseStyle: {
        field: {
          fontWeight: 'Regular',
          width: 'full',
          color: '#78788C',
          borderColor: '#CACACA',
          _focusVisible: { boxShadow: 'none', outline: 'none !important' },
          ':focus': {
            borderColor: '#CACACA',
          },
        },
      },
      variants: {
        outline: {
          field: {
            color: 'black',
            border: 'solid 1px #CACACA',
            borderRadius: '5px',
            ':focus': {
              border: 'solid 1px #CACACA',
            },
            bg: '#f9f9f9',
            _focusVisible: {
              boxShadow: 'none',
              outline: 'none !important',
            },
          },
        },
        outlineGhost: {
          field: {
            color: 'black',
            border: 'solid 1px black',
            borderRadius: '10px !important',
            ':focus': {
              border: 'solid 1px black',
            },
            bg: 'white',
            _placeholder: {
              color: 'black',
            },
          },
        },
      },
      sizes: {
        xs: {
          field: {
            h: '46px',
            fontSize: '16px',
          },
        },
        sm: {
          field: {
            h: '52px',
            fontSize: '16px',
          },
        },
        md: {
          field: {
            h: '57px',
            fontSize: '20px',
          },
        },
        '2md': {
          field: {
            h: '60px',
            fontSize: '20px',
          },
        },
        lg: {
          field: {
            h: '66px',
            fontSize: '20px',
          },
        },
      },
      defaultProps: {
        size: 'sm',
      },
    },
    Heading: {
      baseStyle: {
        color: 'black',
        fontWeight: 'ExtraBold',
      },
      sizes: {
        xs: {
          fontSize: '16px',
        },
        sm: {
          fontSize: '20px',
        },
        md: {
          fontSize: '22px',
        },
        xl: {
          fontSize: '40px',
        },
        '2xl': {
          fontSize: '50px',
        },
      },
      variants: {
        small: {
          fontSize: '16px',
          fontBold: 'Bold',
        },
        medium: {
          fontSize: '20px',
          fontBold: 'Bold',
        },
        large: {
          fontSize: '23px',
          fontBold: 'Bold',
        },
        extraBoldSM: {
          fontSize: '18px',
        },
        extraBoldMD: {
          fontSize: '22px',
        },
        extraBoldXL: {
          fontSize: '40px',
        },
        extraBold2XL: {
          fontSize: '50px',
        },
        boldXS: {
          fontWeight: 'Bold',
          fontSize: '16px',
        },
        boldSM: {
          fontWeight: 'Bold',
          fontSize: '18px',
        },
        boldMD: {
          fontWeight: 'Bold',
          fontSize: '22px',
        },
        boldXL: {
          fontWeight: 'Bold',
          fontSize: '40px',
        },
      },
      defaultProps: {
        size: 'sm',
      },
    },
  },
})
