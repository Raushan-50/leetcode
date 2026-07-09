import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, NavLink } from 'react-router';
import { registerUser } from '../authSlice';

const signupSchema = z.object({
  firstName: z.string().min(3, "Minimum character should be 3"),
  emailId: z.string().email("Invalid Email"),
  password: z.string().min(8, "Password is too weak")
});

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useSelector((state) => state.auth); // Removed error as it wasn't used

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(signupSchema) });

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = (data) => {
    dispatch(registerUser(data));
  };

  return (
    <div className="min-h-screen flex bg-base-200">
      {/* Decorative left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-base-300 items-center justify-center p-12">
        <div className="absolute inset-0 opacity-40" style={{
          backgroundImage: 'radial-gradient(circle at 20% 20%, oklch(74% 0.17 300 / 0.35), transparent 45%), radial-gradient(circle at 80% 70%, oklch(72% 0.16 218 / 0.3), transparent 45%)'
        }}></div>
        <div className="relative z-10 max-w-md">
          <NavLink to="/" className="font-display text-2xl font-bold tracking-tight">
            <span className="text-primary">&lt;</span>CodeForge<span className="text-primary">/&gt;</span>
          </NavLink>
          <h1 className="font-display text-4xl font-bold mt-8 mb-4 leading-tight">
            Join the grind.<br />Track every win.
          </h1>
          <p className="text-base-content/60 mb-8">
            Curated problems, instant feedback, and editorial walkthroughs
            when you get stuck.
          </p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <span className="badge badge-success badge-sm"></span>
              Run &amp; submit code against real test cases
            </li>
            <li className="flex items-center gap-3">
              <span className="badge badge-warning badge-sm"></span>
              Video editorials for tricky problems
            </li>
            <li className="flex items-center gap-3">
              <span className="badge badge-info badge-sm"></span>
              AI chat assistant when you're stuck
            </li>
          </ul>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="card w-96 bg-base-100 shadow-xl border border-base-300">
          <div className="card-body">
            <h2 className="card-title justify-center text-2xl font-display mb-1">Create your account</h2>
            <p className="text-center text-sm text-base-content/50 mb-6">Start solving in under a minute</p>

            <form onSubmit={handleSubmit(onSubmit)}>
              {/* First Name Field */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text">First Name</span>
                </label>
                <input
                  type="text"
                  placeholder="John"
                  className={`input input-bordered w-full ${errors.firstName ? 'input-error' : ''}`} 
                  {...register('firstName')}
                />
                {errors.firstName && (
                  <span className="text-error text-sm mt-1">{errors.firstName.message}</span>
                )}
              </div>

              {/* Email Field */}
              <div className="form-control mt-4">
                <label className="label">
                  <span className="label-text">Email</span>
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className={`input input-bordered w-full ${errors.emailId ? 'input-error' : ''}`}
                  {...register('emailId')}
                />
                {errors.emailId && (
                  <span className="text-error text-sm mt-1">{errors.emailId.message}</span>
                )}
              </div>

              {/* Password Field with Toggle */}
              <div className="form-control mt-4">
                <label className="label">
                  <span className="label-text">Password</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className={`input input-bordered w-full pr-10 ${errors.password ? 'input-error' : ''}`}
                    {...register('password')}
                  />
                  <button
                    type="button"
                    className="absolute top-1/2 right-3 transform -translate-y-1/2 text-base-content/40 hover:text-base-content"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
                {errors.password && (
                  <span className="text-error text-sm mt-1">{errors.password.message}</span>
                )}
              </div>

              {/* Submit Button */}
              <div className="form-control mt-8 flex justify-center">
                <button
                  type="submit"
                  className={`btn btn-primary w-full ${loading ? 'loading' : ''}`}
                  disabled={loading}
                >
                  {loading ? 'Signing Up...' : 'Sign Up'}
                </button>
              </div>
            </form>

            {/* Login Redirect */}
            <div className="text-center mt-6">
              <span className="text-sm">
                Already have an account?{' '}
                <NavLink to="/login" className="link link-primary">
                  Login
                </NavLink>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
