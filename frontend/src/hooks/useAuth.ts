import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  signupSchema,
  type SignupFormData,
} from '@/lib/validation/authSchemas';
import type { User } from '@/types/user';

type UseAuthParams = {
  setUser: (user: User) => void;
  onSuccess: () => void;
};

export function useAuth({ setUser, onSuccess }: UseAuthParams) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  function onSubmit(data: SignupFormData) {
    setUser({
      name: data.name,
      email: data.email,
    });

    reset();
    onSuccess();
  }

  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
  };
}
