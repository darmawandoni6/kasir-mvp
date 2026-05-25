import { useState } from 'react';

import type { ItemsList } from '@repo/utils/schema';

const useSearch = (list: ItemsList[]) => {
  const [items, setItems] = useState(list);
  const [text, setText] = useState('');
  const [category, setCategory] = useState('');

  const filter = ({ q, category }: Partial<{ q: string; category: string }>) => {
    const text = (q || '').trim().toLowerCase();
    const itemCategory = category || '';

    setText(text);
    setCategory(itemCategory);

    const result = list.filter(item => {
      const match = {
        q: text ? item.name.toLowerCase().includes(text) : true,
        category: itemCategory ? item.category_id === itemCategory : true,
      };

      return match.q && match.category;
    });
    setItems(result);
  };

  return { items, text, category, filter };
};

export default useSearch;
