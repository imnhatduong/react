// Libs
import {
  FormControl,
  IconButton,
  Input,
  InputGroup,
  InputRightElement,
  Stack,
} from '@chakra-ui/react'
import React, { FormEvent, memo } from 'react'

// Components
import SearchIcon from '~/components/Icons/SearchIcon'

interface IProps {
  onHandleSearchForm: (event: FormEvent<HTMLFormElement>) => void
  displayScreen: string | string[]
}

const SearchForm = memo(({ onHandleSearchForm, displayScreen }: IProps) => (
  <Stack width='full' px={['0', '50px']} display={displayScreen} style={{ marginTop: 0 }}>
    <form style={{ marginTop: 0 }} onSubmit={onHandleSearchForm}>
      <FormControl>
        <InputGroup>
          <Input
            variant='outlineGhost'
            type='text'
            placeholder='Search here'
            size={['xs', '2md']}
            px={['15px !important', '25px !important']}
          />
          <InputRightElement height='100%' w='max-content'>
            <IconButton
              w='max-content'
              variant='ghost'
              colorScheme='teal'
              aria-label='Search'
              pr={['15px', '25px']}
              icon={<SearchIcon width='18px' height='18px' viewBox='0 0 18 18' fill='black' />}
              type='submit'
            />
          </InputRightElement>
        </InputGroup>
      </FormControl>
    </form>
  </Stack>
))

SearchForm.displayName = 'SearchForm'

export default SearchForm
