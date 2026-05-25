import { type FC } from 'react';

import { HiMinusSm, HiPlusSm } from 'react-icons/hi';

import { Button } from '@components/ui/button';
import { ButtonGroup } from '@components/ui/button-group';

interface Props {
  value: number;
  max: boolean;
  onIncrement: (val: number) => void;
  onDecrement: (val: number) => void;
  showAlert: VoidFunction;
}
const ButtonIncrement: FC<Props> = ({ value, max, onDecrement, onIncrement, showAlert }) => {
  const addOrder = (type: 'inc' | 'dec') => {
    if (max && type == 'inc') return showAlert();

    if (type === 'inc') {
      onIncrement(value + 1);
      return;
    }
    onDecrement(value - 1);
  };

  if (value > 0)
    return (
      <ButtonGroup orientation="horizontal" aria-label="Media controls" className="h-8 w-full">
        <Button variant="outline" size="icon" onClick={() => addOrder('dec')}>
          <HiMinusSm />
        </Button>
        <Button variant="outline" size="icon" className="flex-1">
          {value}
        </Button>
        <Button variant="default" size="icon" onClick={() => addOrder('inc')}>
          <HiPlusSm />
        </Button>
      </ButtonGroup>
    );
  return (
    <Button className="w-full text-lg" onClick={() => addOrder('inc')}>
      +
    </Button>
  );
};

export default ButtonIncrement;
