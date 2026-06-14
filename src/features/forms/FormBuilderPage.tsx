import { useMemo, useState } from 'react';
import { useForm, type FieldValues, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useAppDispatch } from '@/app/hooks';
import { pushNotification } from '@/features/notifications/notificationsSlice';
import { agentOnboardingFields, buildSchema } from './formConfig';

export function FormBuilderPage() {
  const dispatch = useAppDispatch();
  const [submitted, setSubmitted] = useState<FieldValues | null>(null);

  const schema = useMemo(() => buildSchema(agentOnboardingFields), []);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FieldValues>({ resolver: zodResolver(schema) as Resolver<FieldValues> });

  function onSubmit(values: FieldValues) {
    setSubmitted(values);
    dispatch(
      pushNotification({
        id: `f-${Date.now()}`,
        title: 'Agent onboarded',
        body: `${values.fullName} added to ${values.region} region.`,
        level: 'success',
        read: false,
        createdAt: new Date().toISOString(),
      }),
    );
    reset();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Form Builder</h1>
        <p className="text-sm text-muted-foreground">
          Schema-driven form: fields and validation come from a single config (react-hook-form + zod).
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">Agent onboarding</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
              {agentOnboardingFields.map((field) => (
                <div key={field.name} className="space-y-1.5">
                  <Label htmlFor={field.name}>{field.label}</Label>
                  {field.type === 'select' ? (
                    <select
                      id={field.name}
                      defaultValue=""
                      className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      {...register(field.name)}
                    >
                      <option value="" disabled>
                        Select…
                      </option>
                      {field.options?.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <Input
                      id={field.name}
                      type={field.type}
                      placeholder={field.placeholder}
                      {...register(field.name)}
                    />
                  )}
                  {errors[field.name] && (
                    <p className="text-xs text-destructive">{String(errors[field.name]?.message)}</p>
                  )}
                </div>
              ))}
              <Button type="submit">Onboard agent</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">Submitted payload</CardTitle>
          </CardHeader>
          <CardContent>
            {submitted ? (
              <pre className="overflow-auto rounded-md bg-muted p-4 text-xs">{JSON.stringify(submitted, null, 2)}</pre>
            ) : (
              <p className="text-sm text-muted-foreground">Submit the form to see the validated payload here.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
