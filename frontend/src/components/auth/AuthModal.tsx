'use client';

import Button from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import Input from '@/components/ui/input';

import { X } from 'lucide-react';

import { useState } from 'react';

type AuthModalProps = {
  onClose: () => void;
};

type Mode = 'login' | 'signup';

export default function AuthModal({ onClose }: AuthModalProps) {
  const [mode, setMode] = useState<Mode>('login');

  const {
    register,
    handleSubmit,
    clearErrors,
    formState: { errors, isSubmitting },
    onSubmit,
  } = useAuth(mode, onClose);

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

        <form onSubmit={handleSubmit(onSubmit)}>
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
            required
            {...register('email')}
            className="mt-4 w-full"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
          )}
          <Input
            type="password"
            placeholder="Password"
            required
            {...register('password')}
            className="mt-4 w-full"
          />
          {errors.password && (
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

          <p role="alert" className="text-sm text-red-600">
            {errors.root?.message}
          </p>
          <Button disabled={isSubmitting} type="submit" className="mt-5 w-full">
            {mode === 'login' ? 'Login' : 'Create Account'}
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600">
          {mode === 'login' ? (
            <>
              Don&apos;t have an account?{' '}
              <button
                disabled={isSubmitting}
                onClick={() => {
                  clearErrors();
                  setMode('signup');
                }}
                className="font-medium text-slate-900"
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                disabled={isSubmitting}
                onClick={() => {
                  clearErrors();
                  setMode('login');
                }}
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
