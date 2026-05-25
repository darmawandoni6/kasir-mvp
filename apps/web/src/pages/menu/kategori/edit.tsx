import { useEffect } from 'react';

import { type SubmitHandler, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import useAPI from '@hooks/useAPI';
import useCategories from '@hooks/useCategories';
import CategoryProvider from '@provider/category';
import type { CategoryUpdateSchema } from '@repo/utils/schema';
import { CategoriesAPI } from '@services/categories/api';

import Form from './components/form';
import type { CategoryForm } from './types';

const CategoryEdit = () => {
  const navigate = useNavigate();

  const [, action] = useAPI({ asyncFn: CategoriesAPI.update });

  const form = useForm<CategoryForm>({
    defaultValues: {
      name: '',
      status: true,
    },
  });

  const category = useCategories();

  useEffect(() => {
    const row = category.row;
    if (!row) {
      navigate(-1);
      return;
    }

    form.reset({
      id: row.id,
      name: row.name,
      status: row.status,
    });
  }, [category.row]);

  const onSubmit: SubmitHandler<CategoryForm> = async data => {
    try {
      const payload: CategoryUpdateSchema = {
        id: data.id!,
        name: data.name,
        status: data.status,
      };
      const res = await action.fetchData(payload);
      action.toastMessage('Success update');
      category.onUpdate(res);
    } catch (error) {
      action.toastMessage((error as Error).message, 'error');
    }
  };

  return (
    <CategoryProvider>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Form control={form.control} isLoading={false} />
      </form>
    </CategoryProvider>
  );
};

export default CategoryEdit;
