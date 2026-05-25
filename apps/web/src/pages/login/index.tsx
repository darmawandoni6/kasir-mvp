import { Controller, type SubmitHandler, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { Button } from '@components/ui/button';
import { Card, CardContent } from '@components/ui/card';
import { Field, FieldError, FieldGroup, FieldLabel } from '@components/ui/field';
import { Input } from '@components/ui/input';
import InputPassword from '@components/ui/input-password';
import useAPI from '@hooks/useAPI';
import type { LoginSchema } from '@repo/utils/schema';
import { AuthAPI } from '@services/auth/api';

const Login = () => {
  const navigate = useNavigate();

  const [state, action] = useAPI({ asyncFn: AuthAPI.login });

  const form = useForm<LoginSchema>({ defaultValues: { email: '', password: '' } });

  const onSubmit: SubmitHandler<LoginSchema> = async data => {
    try {
      await action.fetchData(data);

      action.toastMessage('Logged in successfully');
      navigate('/dashboard'); // Redirect to
    } catch (error) {
      action.toastMessage((error as Error).message, 'error');
    }
  };

  return (
    <div className="flex flex-1">
      <div className={'m-auto flex w-full flex-col gap-6'}>
        <Card>
          <CardContent>
            <form className="space-y-3 p-6" onSubmit={form.handleSubmit(onSubmit)}>
              <FieldGroup>
                <div className="flex flex-col items-center gap-2 text-center">
                  <h1 className="text-2xl font-bold">Welcome back</h1>
                  <p className="text-muted-foreground text-balance">Login to your Lite POS</p>
                </div>
                <Controller
                  control={form.control}
                  name="email"
                  rules={{ required: 'Email is required' }}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                      <Input
                        id={field.name}
                        {...field}
                        type="email"
                        placeholder="m@example.com"
                        aria-invalid={fieldState.invalid}
                        className="normal-case"
                      />
                      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )}
                />
                <Controller
                  control={form.control}
                  name="password"
                  rules={{ required: 'Password is required' }}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                      <InputPassword id={field.name} {...field} aria-invalid={fieldState.invalid} />
                      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                    </Field>
                  )}
                />

                <Field>
                  <Button type="submit" loading={state.isLoading}>
                    Login
                  </Button>
                </Field>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;
