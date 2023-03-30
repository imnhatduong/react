import { Button, Text, useCheckboxGroup, VStack } from '@chakra-ui/react'
import React, { Fragment, useState } from 'react'
import ArrowBottom from '../Icons/ArrowBottom'
import ArrowRight from '../Icons/ArrowRight'
import ItemButton from './ItemButton'
import ItemCheckBox from '../Common/ItemCheckBox'
import ItemInput from './ItemInput'

type TOption = {
  id: number
  label: string
  value: string | number
}

type TDropdown = {
  id: number
  label: string
  value: string | number
}

type TNestedItems = {
  id: number
  label: string
  value: TOption[][]
}

interface IProps {
  name: string
  items?: TDropdown[]
  type: 'checkBox' | 'button' | 'input'
  nestedItems?: TNestedItems[]
  level?: '1' | '2'
}

const Dropdown = ({ name, items, type, nestedItems, level = '1' }: IProps) => {
  const [open, setOpen] = useState(false)

  const { value, getCheckboxProps } = useCheckboxGroup({
    defaultValue: [],
  })

  const [valueItemBtn, setValueItemBtn] = useState({} as string | number)

  const handleOpen = () => {
    setOpen(!open)
  }

  const handleButtonItem = (valueButton: string | number) => {
    setValueItemBtn(valueButton)
  }

  // console.log(value.sort().join(' and '))

  const renderButton = () =>
    level === '1' ? (
      <Button
        justifyContent='space-between'
        variant='ghost'
        size={['sm', 'md']}
        style={{ margin: 0 }}
        rightIcon={
          open ? (
            <ArrowBottom width='13px' height='8px' viewBox='0 0 13 8' fill='#29293E' />
          ) : (
            <ArrowRight width='8px' height='13px' viewBox='0 0 8 13' fill='#29293E' />
          )
        }
        onClick={handleOpen}
      >
        <Text size={['16', '20']} variant='small' lineHeight='30px'>
          {name.toLowerCase()}
        </Text>
      </Button>
    ) : (
      <Button
        w='full'
        variant='ghost'
        size={['sm', 'md']}
        fontWeight='Regular'
        style={{ margin: 0 }}
        leftIcon={
          open ? (
            <ArrowBottom
              style={{ marginRight: '8px' }}
              width='13px'
              height='8px'
              viewBox='0 0 13 8'
              fill='#29293E'
            />
          ) : (
            <ArrowRight
              style={{ marginRight: '13px' }}
              width='8px'
              height='13px'
              viewBox='0 0 8 13'
              fill='#29293E'
            />
          )
        }
        onClick={handleOpen}
      >
        <Text size={['16', '20']} lineHeight='30px'>
          {name.toLowerCase()}
        </Text>
      </Button>
    )

  return (
    <VStack style={{ margin: 0 }} w='full' pt='15px'>
      {renderButton()}

      <VStack style={{ margin: 0 }} w='full' display={open ? 'flex' : 'none'}>
        {type === 'checkBox' &&
          items &&
          items.map((item) => (
            <Fragment key={item.id}>
              <ItemCheckBox {...getCheckboxProps({ name: item.label, value: item.value })} />
            </Fragment>
          ))}
        {type === 'button' &&
          items &&
          items.map((item) => (
            <Fragment key={item.id}>
              <ItemButton name={item.value} value={item.value} handleClick={handleButtonItem} />
            </Fragment>
          ))}
        {type === 'input' && items && (
          <form style={{ marginTop: 0, width: '100%' }}>
            {items.map((item) => (
              <Fragment key={item.id}>
                <ItemInput placeholder={item.label} />
              </Fragment>
            ))}
          </form>
        )}
        {nestedItems &&
          nestedItems.map((item, index) => (
            <Fragment key={item.label}>
              <Dropdown name={item.label} items={item.value[index]} type='button' level='2' />
            </Fragment>
          ))}
      </VStack>
    </VStack>
  )
}

export default Dropdown
