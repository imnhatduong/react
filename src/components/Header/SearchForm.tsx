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
  <Stack width='full' px={['0', '50px', '50px']} display={displayScreen} style={{ marginTop: 0 }}>
    <form style={{ marginTop: 0 }} onSubmit={onHandleSearchForm}>
      <FormControl>
        <InputGroup>
          <Input
            variant='outline'
            type='text'
            borderRadius='10px'
            borderColor='black'
            placeholder='Search here'
            fontSize={['sm', 'md', 'md']}
            height={['46px', '60px', '60px']}
            pl={['15px', '25px', '25px']}
          />
          <InputRightElement
            height={['46px', '60px', '60px']}
            paddingRight={['15px', '25px', '25px']}
          >
            <IconButton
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
))

SearchForm.displayName = 'SearchForm'

export default SearchForm
