import { type FC } from 'react';

import { type Control, Controller } from 'react-hook-form';

import { Button } from '@components/ui/button';
import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from '@components/ui/field';
import { Input } from '@components/ui/input';
import { RadioGroup, RadioGroupItem } from '@components/ui/radio-group';
import { handleChange } from '@libs/on-change';
import { cn } from '@libs/utils';

import { adjustmentOption } from '../constants';
import type { ItemAdjustmentForm } from '../types';

interface Props {
  isLoading: boolean;
  control: Control<ItemAdjustmentForm, unknown, ItemAdjustmentForm>;
}
const Form: FC<Props> = props => {
  return (
    <section className="space-y-4">
      <Controller
        name="type"
        control={props.control}
        render={({ field, fieldState }) => (
          <FieldSet>
            <FieldLegend>Jenis Penyesuaian</FieldLegend>
            <RadioGroup
              name={field.name}
              value={field.value}
              onValueChange={field.onChange}
              className="grid grid-cols-2 gap-3"
            >
              {adjustmentOption.map(item => (
                <FieldLabel
                  key={item.value}
                  htmlFor={`form-rhf-radiogroup-${item.value}`}
                  className="flex w-full flex-col border"
                >
                  <Button
                    type="button"
                    variant={field.value === item.value ? 'default' : 'outline'}
                    className={cn(
                      'pointer-events-none w-full',
                      field.value === item.value ? '' : 'border-primary text-primary',
                    )}
                  >
                    {item.label}
                  </Button>
                  <RadioGroupItem value={item.value} id={`form-rhf-radiogroup-${item.value}`} className="hidden" />
                </FieldLabel>
              ))}
            </RadioGroup>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </FieldSet>
        )}
      />
      <Controller
        name="quantity"
        control={props.control}
        rules={{
          required: 'Jumlah is required',
        }}
        render={({ field: { onChange, ...field }, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>Jumlah (Qty)</FieldLabel>
            <Input
              {...field}
              value={field.value ?? field.value}
              id={field.name}
              placeholder="0"
              aria-invalid={fieldState.invalid}
              onChange={e => {
                const res = handleChange(e).toSeparator();
                onChange(res);
              }}
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <Controller
        name="note"
        control={props.control}
        rules={{
          required: 'Catatan is required',
        }}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>Catatan</FieldLabel>
            <Input
              {...field}
              value={field.value ?? field.value}
              id={field.name}
              placeholder="Cth: Stok masuk dari supplier"
              aria-invalid={fieldState.invalid}
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <Button className="mt-4 w-full" loading={props.isLoading}>
        Simpan Penyesuaian
      </Button>
    </section>
  );
};

export default Form;
