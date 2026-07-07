import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { signIn } from '../redux/authSlice'

// Sign-up page: validation is implemented with react-hook-form + zod.
const signUpSchema = z
  .object({
    firstName: z.string().min(2, 'First name must be at least 2 characters'),
    lastName: z.string().min(2, 'Last name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters long'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

export default function SignUp() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signUpSchema),
  })

  const onSubmit = (data) => {
    // After a successful sign-up we authenticate the user right away
    dispatch(signIn({ firstName: data.firstName, lastName: data.lastName, email: data.email }))
    navigate('/')
  }

  const inputClass =
    'w-full rounded-lg border border-gray-400 bg-white px-3 py-2 text-black outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600'

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-xl bg-nav-light p-8 shadow-lg dark:bg-nav-dark">
        <h1 className="mb-2 text-center text-3xl font-bold">&lt;/&gt; Coders</h1>
        <h2 className="mb-6 text-center text-xl font-semibold">Create your account</h2>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">First name</label>
              <input type="text" placeholder="Alice" className={inputClass} {...register('firstName')} />
              {errors.firstName && (
                <p className="mt-1 text-sm text-red-500">{errors.firstName.message}</p>
              )}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Last name</label>
              <input type="text" placeholder="Johnson" className={inputClass} {...register('lastName')} />
              {errors.lastName && (
                <p className="mt-1 text-sm text-red-500">{errors.lastName.message}</p>
              )}
            </div>
          </div>

          <div className="mb-4">
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input type="email" placeholder="you@example.com" className={inputClass} {...register('email')} />
            {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
          </div>

          <div className="mb-4">
            <label className="mb-1 block text-sm font-medium">Password</label>
            <input type="password" placeholder="••••••••" className={inputClass} {...register('password')} />
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>

          <div className="mb-6">
            <label className="mb-1 block text-sm font-medium">Confirm password</label>
            <input
              type="password"
              placeholder="••••••••"
              className={inputClass}
              {...register('confirmPassword')}
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-500">{errors.confirmPassword.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 py-2 font-semibold text-white transition hover:bg-indigo-700"
          >
            Sign up
          </button>
        </form>

        <p className="mt-4 text-center text-sm">
          Already have an account?{' '}
          <Link to="/signin" className="font-semibold text-indigo-500 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
