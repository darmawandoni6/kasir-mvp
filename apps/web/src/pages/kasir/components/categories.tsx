import { type FC, useEffect, useState } from 'react';

import { Badge } from '@components/ui/badge';
import { cn } from '@libs/utils';
import { useStore } from '@libs/zustand';
import useCategories from '@provider/category/useCategories';

interface Props {
  onFilter: (value: string) => void;
}
const Categories: FC<Props> = ({ onFilter }) => {
  const [selected, setSelected] = useState('');

  const categories = useStore(state => state.categories);
  const { options, fetchData } = useCategories();

  const refetch = categories.length === 0;

  useEffect(() => {
    fetchData(refetch);
  }, [refetch]);

  const onSelect = (value: string) => {
    setSelected(value);
    onFilter(value);
  };

  return (
    <div className="no-scrollbar flex shrink-0 gap-2 overflow-x-auto">
      {options.map(item => (
        <Badge
          asChild
          key={item.value ?? '-'}
          className={cn('text-foreground cursor-pointer bg-transparent px-4 py-1.5 font-semibold', {
            ['text-primary bg-[#f0efff]']: selected === item.value,
          })}
          onClick={() => onSelect(item.value)}
        >
          <span>{item.label}</span>
        </Badge>
      ))}
    </div>
  );
};

export default Categories;
