import { useEffect } from 'react';

import { Controller, type SubmitHandler, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { Button } from '@components/ui/button';
import { Field, FieldError, FieldLabel } from '@components/ui/field';
import { Input } from '@components/ui/input';
import InputPassword from '@components/ui/input-password';
import { Textarea } from '@components/ui/textarea';
import useAPI from '@hooks/useAPI';
import { useStore } from '@libs/zustand';
import ProfileProvider from '@provider/profile';
import useProfile from '@provider/profile/useProfile';
import type { UserUpdateSchema } from '@repo/utils/schema';
import { StoreAPI } from '@services/store/api';

import type { SettingForm } from './types';

const StoreSettings = () => {
  const navigate = useNavigate();

  const [state, action] = useAPI({ asyncFn: StoreAPI.update });

  const data = useStore(state => state.store);

  const form = useForm<SettingForm>({
    defaultValues: {
      id: data.email,
      alamat: data.address,
      name: data.store,
      note: data.note_struct,
      tlp: data.phone,
    },
  });

  const store = useProfile();

  useEffect(() => {
    if (!data.email) return;

    form.reset({
      id: data.email,
      alamat: data.address,
      name: data.store,
      note: data.note_struct,
      tlp: data.phone,
    });
  }, [data.email]);

  const onSubmit: SubmitHandler<SettingForm> = async data => {
    try {
      const payload: UserUpdateSchema = {
        email: data.id,
        phone: data.tlp,
        store: data.name,
        address: data.alamat,
        note_struct: data.note,
      };

      if (data.password) payload.password = data.password;

      const res = await action.fetchData(payload);
      store.onUpdate(res);
      action.toastMessage('Success edit');
      navigate(-1);
    } catch (error) {
      action.toastMessage((error as Error).message, 'error');
    }
  };

  return (
    <ProfileProvider>
      <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <Controller
          name="id"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Email</FieldLabel>
              <Input {...field} id={field.name} readOnly className="normal-case" />
            </Field>
          )}
        />

        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                Password <span className="font-normal text-gray-400">(Optional)</span>
              </FieldLabel>
              <InputPassword {...field} id={field.name} className="normal-case" placeholder="Cth: ****" />
            </Field>
          )}
        />
        <Controller
          name="name"
          control={form.control}
          rules={{ required: 'Nama kategori is required' }}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Nama Toko</FieldLabel>
              <Input {...field} id={field.name} aria-invalid={fieldState.invalid} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="alamat"
          control={form.control}
          rules={{ required: 'Alamat lengkap is required' }}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Alamat Lengkap</FieldLabel>
              <Textarea {...field} id={field.name} aria-invalid={fieldState.invalid} rows={3} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="tlp"
          control={form.control}
          rules={{ required: 'Nomor telepon is required' }}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Nomor Telepon</FieldLabel>
              <Input {...field} id={field.name} aria-invalid={fieldState.invalid} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="note"
          control={form.control}
          rules={{ required: 'Catatan kaki is required' }}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Catatan Kaki Struk</FieldLabel>
              <Input {...field} id={field.name} aria-invalid={fieldState.invalid} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button type="submit" className="w-full" loading={state.isLoading}>
          Simpan Pengaturan
        </Button>
      </form>
    </ProfileProvider>
  );
};

export default StoreSettings;
