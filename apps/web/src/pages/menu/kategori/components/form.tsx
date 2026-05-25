import type { FC } from 'react';

import { type Control, Controller } from 'react-hook-form';

import { Button } from '@components/ui/button';
import { Field, FieldError, FieldLabel } from '@components/ui/field';
import { Input } from '@components/ui/input';
import { Switch } from '@components/ui/switch';
import type { CategoryList } from '@repo/utils/schema';

import type { CategoryForm } from '../types';

interface Props {
  row?: CategoryList;
  isLoading: boolean;
  control: Control<CategoryForm, unknown, CategoryForm>;
}
const Form: FC<Props> = props => {
  return (
    <section className="space-y-4">
      <Controller
        name="name"
        control={props.control}
        rules={{ required: 'Nama kategori is required' }}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>Nama Kategori</FieldLabel>
            <Input {...field} id={field.name} placeholder="Cth: Minuman Dingin" aria-invalid={fieldState.invalid} />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name="status"
        control={props.control}
        render={({ field }) => (
          <div className="relative flex items-center gap-4">
            <Switch checked={field.value} onCheckedChange={field.onChange} />
            <FieldLabel htmlFor={field.name}>Status</FieldLabel>
          </div>
        )}
      />

      <Button type="submit" className="w-full" loading={props.isLoading}>
        {props.row ? 'Edit Kategori' : 'Simpan Kategori'}
      </Button>
    </section>
  );
};

export default Form;
