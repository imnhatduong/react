// Libs
import {
  FormControl,
  IconButton,
  Input,
  InputGroup,
  InputRightElement,
  Stack,
} from '@chakra-ui/react'
import Router, { useRouter } from 'next/router'
import React, { FormEvent, memo } from 'react'

// Components
import SearchIcon from '~/components/Icons/SearchIcon'
import { QueryType } from '~/components/Product/FilterProduct'

interface IProps {
  displayScreen: string | string[]
  onHandleToggleSearch?: () => void
}

const SearchForm = memo(({ displayScreen, onHandleToggleSearch }: IProps): JSX.Element => {
  const {
    pathname,
    query: { search, category },
  } = useRouter() as QueryType

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const valueFrom = Object.fromEntries(formData.entries())
    const searchValue = valueFrom.searchBar.toString()

    await Router.push({
      pathname: '/product',
      query: {
        ...(searchValue && { search: searchValue }),
        ...(category && { category }),
      },
    })

    if (onHandleToggleSearch) {
      onHandleToggleSearch()
    }
  }

  return (
    <Stack width='full' px={['0', '50px']} display={displayScreen} style={{ marginTop: 0 }}>
      <form style={{ marginTop: 0 }} onSubmit={handleSubmit}>
        <FormControl>
          <InputGroup>
            <Input
              defaultValue={search}
              name='searchBar'
              variant='outlineGhost'
              type='text'
              placeholder='Search here'
              size={['xs', '2md']}
              px={['15px', '25px']}
            />
            <InputRightElement height='100%' w='max-content'>
              <IconButton
                w='max-content'
                variant='ghost'
                colorScheme='teal'
                aria-label='Search'
                icon={<SearchIcon width='18px' height='18px' viewBox='0 0 18 18' fill='black' />}
                type='submit'
              />
            </InputRightElement>
          </InputGroup>
        </FormControl>
      </form>
    </Stack>
  )
})

SearchForm.displayName = 'SearchForm'

export default SearchForm
