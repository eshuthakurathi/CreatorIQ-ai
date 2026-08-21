'use client';

import Input from '@/components/ui/input';
import type { User } from '@/types/user';
import { X } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

type AuthModalProps = {
  onClose: () => void;
  setUser: (user: User) => void;
};

type Mode = 'login' | 'signup';

const signupSchema = z
  .object({
    name: z.string().trim().min(1, 'Please enter your name'),
    email: z
      .string()
      .trim()
      .min(1, 'Please enter your email')
      .email('Please enter a valid email address'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
      .regex(/[0-9]/, 'Password must contain at least one number')
      .regex(
        /[^A-Za-z0-9]/,
        'Password must contain at least one special character',
      ),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type SignupFormData = z.infer<typeof signupSchema>;

export default function AuthModal({ onClose, setUser }: AuthModalProps) {
  const [mode, setMode] = useState<Mode>('login');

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
    onClose();
  }

  return (
    <div
      onClick={onClose}
      className="
      fixed inset-0 z-50
      flex items-center justify-center
      bg-black/40 backdrop-blur-sm
      "
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
        relative
        w-full max-w-md
        rounded-2xl
        bg-white
        p-8
        shadow-xl
        "
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-500"
        >
          <X size={20} />
        </button>
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-slate-900">
            CreatorIQ.ai
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            {mode === 'login'
              ? 'Welcome back! Login to continue'
              : 'Create your account to get started'}
          </p>
        </div>

        <button
          className="
          mt-8
          flex w-full items-center justify-center gap-3
          rounded-xl
          border border-slate-500
          px-4 py-3
          font-medium text-slate-900
          hover:bg-slate-50
          "
        >
          <FcGoogle size={22} />
          Continue with Google
        </button>

        <div className="my-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-slate-500" />
          <span className="text-sm text-slate-500">OR</span>
          <div className="h-px flex-1 bg-slate-500" />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {mode === 'signup' && (
            <>
              <Input
                type="text"
                placeholder="Name"
                {...register('name')}
                className="w-full"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.name.message}
                </p>
              )}
            </>
          )}

          <Input
            type="email"
            placeholder="Email"
            {...register('email')}
            className="mt-4 w-full"
          />
          {mode === 'signup' && errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
          )}
          <Input
            type="password"
            placeholder="Password"
            {...register('password')}
            className="mt-4 w-full"
          />
          {mode === 'signup' && errors.password && (
            <p className="mt-1 text-sm text-red-500">
              {errors.password.message}
            </p>
          )}

          {mode === 'signup' && (
            <>
              <Input
                type="password"
                placeholder="Confirm Password"
                {...register('confirmPassword')}
                className="mt-4 w-full"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.confirmPassword.message}
                </p>
              )}
            </>
          )}

          <button
            type="submit"
            className="
          mt-5
          w-full
          rounded-xl
          bg-slate-900
          py-3
         font-medium
          text-white
          "
          >
            {mode === 'login' ? 'Login' : 'Create Account'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600">
          {mode === 'login' ? (
            <>
              Don't have an account?{' '}
              <button
                onClick={() => setMode('signup')}
                className="font-medium text-slate-900"
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                onClick={() => setMode('login')}
                className="font-medium text-slate-900"
              >
                Login
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
