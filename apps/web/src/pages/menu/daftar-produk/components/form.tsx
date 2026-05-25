import { type FC, useEffect, useState } from 'react';

import { Controller, type SubmitHandler, useForm, useWatch } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { Button } from '@components/ui/button';
import { Field, FieldError, FieldLabel } from '@components/ui/field';
import { Input } from '@components/ui/input';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@components/ui/select';
import { Switch } from '@components/ui/switch';
import useCategories from '@hooks/useCategories';
import { number } from '@libs/number';
import { handleChange } from '@libs/on-change';
import { string } from '@libs/string';
import { useStore } from '@libs/zustand';
import type { ItemsList } from '@repo/utils/schema';

import type { ItemForm } from '../types';

const defaultValues: ItemForm = {
  name: '',
  selling_price: '',
  buying_price: '',
  stock: '',
  minimum_stock: '',
  status: true,
  category: '',
};

interface Props {
  row?: ItemsList;
  onSubmit: (data: ItemForm) => Promise<void>;
}
const Form: FC<Props> = props => {
  const [isLoading, setLoading] = useState(false);

  const navigate = useNavigate();

  const categories = useStore(state => state.categories);

  const form = useForm<ItemForm>({ defaultValues });
  const watch = useWatch({ control: form.control });

  const category = useCategories();

  useEffect(() => {
    const refresh = categories.length === 0;
    category.fetchData(refresh);
  }, [categories]);

  useEffect(() => {
    if (!props.row) return;
    const row = props.row;
    form.reset({
      id: row.id,
      name: row.name,
      selling_price: number(row.selling_price).toRupiah(),
      buying_price: number(row.buying_price).toRupiah(),
      stock: number(row.stock).formatRibuan(),
      minimum_stock: number(row.minimum_stock).formatRibuan(),
      status: row.status,
      category: row.category_id,
    });
  }, [props.row]);

  const onSubmit: SubmitHandler<ItemForm> = async data => {
    try {
      setLoading(true);
      await props.onSubmit(data);
      navigate(-1);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <Controller
        name="name"
        control={form.control}
        rules={{ required: 'Nama produk is required' }}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>Nama Produk</FieldLabel>
            <Input {...field} id={field.name} placeholder="Cth: Kopi Gula Aren" aria-invalid={fieldState.invalid} />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <div className="grid grid-cols-2 gap-4">
        <Controller
          name="buying_price"
          control={form.control}
          rules={{
            required: 'Harga beli is required',
          }}
          render={({ field: { onChange, ...field }, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Harga Beli</FieldLabel>
              <Input
                {...field}
                value={field.value ?? field.value}
                id={field.name}
                placeholder="Rp0"
                aria-invalid={fieldState.invalid}
                onChange={e => {
                  const res = handleChange(e).toRupiah();
                  onChange(res);
                  form.trigger('selling_price');
                }}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="selling_price"
          control={form.control}
          rules={{
            required: 'Harga jual is required',
            validate: (value, { buying_price }) => {
              const number = string(value).toNumber();

              if (!buying_price) return true;

              const buyingPrice = string(buying_price).toNumber();

              if (number < buyingPrice) {
                return 'Harga jual terlalu kecil';
              }
              return true;
            },
          }}
          render={({ field: { onChange, ...field }, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Harga Jual</FieldLabel>
              <Input
                {...field}
                id={field.name}
                placeholder="Rp0"
                aria-invalid={fieldState.invalid}
                onChange={e => {
                  const res = handleChange(e).toRupiah();
                  onChange(res);
                }}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </div>
      <Controller
        name="category"
        control={form.control}
        rules={{ required: 'Kategori is required' }}
        render={({ field, fieldState }) => {
          return (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Kategori</FieldLabel>
              <Select
                name={field.name}
                value={field.value}
                onValueChange={val => {
                  field.onChange(val || field.value);
                }}
              >
                <SelectTrigger className="w-full" aria-invalid={fieldState.invalid} id={field.name}>
                  <SelectValue placeholder="Pilih Kategori" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {category.options
                      .filter(item => !!item.value)
                      .map(item => (
                        <SelectItem value={item.value} key={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                  </SelectGroup>
                </SelectContent>
              </Select>

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          );
        }}
      />

      <div className="grid grid-cols-2 gap-4">
        <Controller
          name="stock"
          control={form.control}
          rules={{ required: 'Stock is required' }}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Stock</FieldLabel>
              <Input
                {...field}
                id={field.name}
                placeholder="Rp0"
                aria-invalid={fieldState.invalid}
                disabled={!!watch.id}
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="minimum_stock"
          control={form.control}
          rules={{ required: 'Minimum stock is required' }}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Minimum Stock</FieldLabel>
              <Input {...field} id={field.name} placeholder="Rp0" aria-invalid={fieldState.invalid} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </div>
      <Controller
        name="status"
        control={form.control}
        render={({ field }) => (
          <div className="relative flex items-center gap-4">
            <Switch checked={field.value} onCheckedChange={field.onChange} />
            <FieldLabel htmlFor={form.register('status').name}>Status</FieldLabel>
          </div>
        )}
      />

      <Button type="submit" className="w-full" loading={isLoading}>
        {props.row ? 'Edit Produk' : 'Simpan Produk'}
      </Button>
    </form>
  );
};

export default Form;
