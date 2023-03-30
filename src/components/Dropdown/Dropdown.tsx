// Libs
import { Button, Text, useCheckboxGroup, VStack } from '@chakra-ui/react'
import React, { Fragment, useState } from 'react'

// Components
import ArrowBottom from '~/components/Icons/ArrowBottom'
import ArrowRight from '~/components/Icons/ArrowRight'
import ItemCheckBox from '~/components/Common/ItemCheckBox'
import ItemButton from '~/components/Common/ItemButton'
import ItemInput from '~/components/Dropdown/ItemInput'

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
  search: string | undefined
  selectedCategory: string | undefined
}

const Dropdown = ({
  name,
  items,
  type,
  nestedItems,
  level = '1',
  search,
  selectedCategory,
}: IProps) => {
  const [open, setOpen] = useState(false)

  const { value, getCheckboxProps } = useCheckboxGroup({
    defaultValue: [],
  })

  const handleOpen = () => {
    setOpen(!open)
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
              <ItemButton
                name={item.value}
                href={{
                  pathname: '/product',
                  query: {
                    ...(search && { search }),
                    ...(item.value !== 'All' && { category: item.value }),
                  },
                }}
                active={selectedCategory === item.value}
              />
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
              <Dropdown
                name={item.label}
                items={item.value[index]}
                type='button'
                level='2'
                search={search}
                selectedCategory={selectedCategory}
              />
            </Fragment>
          ))}
      </VStack>
    </VStack>
  )
}

export default Dropdown
