import { Box, Select, Text, VStack } from '@chakra-ui/react'
import React, { Fragment, memo } from 'react'
import { colorOptions } from '~/data/options'

interface IProps {
  color: string
}

const SelectOptionContent = memo(({ color }: IProps) => (
  <VStack w='full' alignItems='flex-start' style={{ margin: 0 }} pt='15px'>
    <Text size={['16', '25']} variant='small' pb='15px'>
      Color
    </Text>
    <Box style={{ margin: 0 }} w='full'>
      <Select
        maxW={['145px', '197px', '197px']}
        height='52px'
        placeholder={color}
        textTransform='capitalize'
        borderColor='black'
        _focusVisible={{ boxShadow: 'none', outline: 'none' }}
        fontSize={['16px', '25px', '25px']}
        fontWeight='regular'
      >
        {colorOptions.map((item) => (
          <Fragment key={item.id}>
            <option value={item.value}>{item.label}</option>
          </Fragment>
        ))}
      </Select>
    </Box>
  </VStack>
))

SelectOptionContent.displayName = 'ProductSelectOptionContent'

export default SelectOptionContent
