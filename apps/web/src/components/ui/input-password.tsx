import { type ComponentProps, type FC, useState } from 'react';

import { EyeIcon, EyeOffIcon } from 'lucide-react';

import { InputGroup, InputGroupAddon, InputGroupInput } from './input-group';

const InputPassword: FC<ComponentProps<'input'>> = ({ className, ...props }) => {
  const [show, setShow] = useState(false);

  return (
    <InputGroup>
      <InputGroupInput className={className} {...props} type={show ? 'text' : 'password'} />
      <InputGroupAddon align="inline-end" onClick={() => setShow(prev => !prev)} className="cursor-pointer">
        {show ? <EyeIcon /> : <EyeOffIcon />}
      </InputGroupAddon>
    </InputGroup>
  );
};

export default InputPassword;
