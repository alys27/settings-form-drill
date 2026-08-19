import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { settingsSchema, type SettingsFormValues } from './settingsSchema';

// Simulates a save call to a backend. Swap for a real API call.
async function saveSettings(values: SettingsFormValues): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  if (!values.email.includes('@')) {
    throw new Error('Invalid email');
  }
}

export default function SettingsForm() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: { name: '', email: '', notifications: true },
  });

  const onSubmit = async (values: SettingsFormValues) => {
    setStatus('idle');
    try {
      await saveSettings(values);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-labelledby="settings-heading">
      <h2 id="settings-heading">Settings</h2>

      <div>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          aria-invalid={errors.name ? 'true' : 'false'}
          aria-describedby={errors.name ? 'name-error' : undefined}
          {...register('name')}
        />
        {errors.name && (
          <p id="name-error" role="alert">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'email-error' : undefined}
          {...register('email')}
        />
        {errors.email && (
          <p id="email-error" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="notifications">
          <input id="notifications" type="checkbox" {...register('notifications')} />
          Enable notifications
        </label>
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving…' : 'Save'}
      </button>

      <p aria-live="polite">
        {status === 'success' && 'Settings saved.'}
        {status === 'error' && 'Something went wrong. Please try again.'}
      </p>
    </form>
  );
}