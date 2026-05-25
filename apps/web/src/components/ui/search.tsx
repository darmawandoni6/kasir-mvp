import type { ComponentProps, FC } from 'react';

import { MdSearch } from 'react-icons/md';

import { InputGroup, InputGroupAddon, InputGroupInput } from '@components/ui/input-group';

const Search: FC<ComponentProps<'input'>> = props => {
  return (
    <div className="shrink-0">
      <InputGroup>
        <InputGroupInput {...props} />
        <InputGroupAddon>
          <MdSearch />
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
};

export default Search;
