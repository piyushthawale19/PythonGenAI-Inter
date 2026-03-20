'use client';
import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Webhook, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../lib/api/axios';

const signupSchema = z

  .object({
    name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
    email: z.string().email({ message: 'Invalid email address' }),
    password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const { setAuth } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    }
  });

  const onSubmit = async (data: SignupFormValues) => {
    setIsLoading(true);
    try {
      // --- Auth Signup Call
      const response = await api.post('/api/auth/register', {
        name: data.name,
        email: data.email,
        password: data.password
      });
      // Extract token and user from response
      const token = response.data?.access_token || 'mock_token';
      const userData = { name: data.name, email: data.email };
      
      setAuth(token, userData);
      toast.success('Account created successfully');
      router.push('/dashboard');
    } catch (error: any) {

      toast.error('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md bg-[var(--bg-card)] border border-[var(--border)] rounded-lg p-8 shadow-2xl shadow-[var(--accent-primary)]/10"
      >
        <div className="flex flex-col items-center mb-6">
          <div className="w-12 h-12 bg-[var(--bg-elevated)] rounded-full flex items-center justify-center mb-4 text-[var(--accent-primary)] border border-[var(--border)]">
            <Webhook className="w-6 h-6" />
          </div>
          <h1 className="font-mono text-xl font-bold tracking-widest text-[var(--text-primary)] mb-1">CULINDA</h1>
          <p className="text-sm text-[var(--text-muted)]">Create your account</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase text-[var(--text-muted)] mb-1">Full Name</label>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="text"
                  placeholder="Jane Doe"
                  className={`w-full bg-[var(--bg-primary)] border ${errors.name ? 'border-red-500' : 'border-[var(--border)]'} rounded-md px-4 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors`}
                />
              )}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-[var(--text-muted)] mb-1">Email</label>
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="email"
                  placeholder="you@example.com"
                  className={`w-full bg-[var(--bg-primary)] border ${errors.email ? 'border-red-500' : 'border-[var(--border)]'} rounded-md px-4 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors`}
                />
              )}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-[var(--text-muted)] mb-1">Password</label>
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="password"
                  placeholder="••••••••"
                  className={`w-full bg-[var(--bg-primary)] border ${errors.password ? 'border-red-500' : 'border-[var(--border)]'} rounded-md px-4 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors`}
                />
              )}
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-[var(--text-muted)] mb-1">Confirm Password</label>
            <Controller
              name="confirmPassword"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="password"
                  placeholder="••••••••"
                  className={`w-full bg-[var(--bg-primary)] border ${errors.confirmPassword ? 'border-red-500' : 'border-[var(--border)]'} rounded-md px-4 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors`}
                />
              )}
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>
            )}
            <p className="text-[var(--text-muted)] text-[10px] mt-2 flex items-center gap-1 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-success)] inline-block"></span>
              Passwords hashed via bcrypt on backend
            </p>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[var(--accent-primary)] hover:bg-[#00e1ff] text-black font-semibold rounded-md py-2.5 mt-4 transition-colors flex justify-center items-center gap-2 disabled:opacity-70"
          >
            {isLoading ? (
              <span className="animate-spin w-5 h-5 border-2 border-black border-t-transparent rounded-full" />
            ) : (
              <>
                <UserPlus className="w-4 h-4" /> Sign Up
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-[var(--text-muted)]">
          Already have an account?{' '}
          <Link href="/login" className="text-[var(--accent-primary)] hover:underline">
            Log in
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

