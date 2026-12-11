import { useForm } from 'react-hook-form';
import {
  signupSchema,
  type SignupFormData,
} from '@/lib/validation/authSchemas';
import { api, errorText, saveSession, type Session } from '@/services/api';

export function useAuth(mode: 'login' | 'signup', onSuccess: () => void) {
  const form = useForm<SignupFormData>();
  async function onSubmit(data: SignupFormData) {
    form.clearErrors();
    const email = data.email.trim();
    if (mode === 'signup') {
      const parsed = signupSchema.safeParse(data);
      if (!parsed.success) {
        for (const issue of parsed.error.issues) {
          form.setError(issue.path[0] as keyof SignupFormData, {
            message: issue.message,
          });
        }
        return;
      }
    }
    try {
      const credentials = { email, password: data.password };
      const session =
        mode === 'signup'
          ? await api<Session>(
              '/users/register',
              { ...credentials, username: data.name.trim() },
              false,
            )
          : await api<Session>('/users/login', credentials, false);
      saveSession(session);
      onSuccess();
    } catch (error) {
      form.setError('root', { message: errorText(error) });
    }
  }
  return { ...form, onSubmit };
}
