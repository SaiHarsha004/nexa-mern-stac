import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { authService } from '../services/authService';
import { Button } from '../components/Button';
import { toast } from 'react-toastify';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [demoResetPath, setDemoResetPath] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await authService.forgotPassword(email);
      toast.success('Password reset link generated!');
      if (res.resetUrl) {
        try {
          const url = new URL(res.resetUrl);
          setDemoResetPath(url.pathname);
        } catch {
          setDemoResetPath('');
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send reset email. Ensure the email is registered.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
        <h1 className="text-3xl font-heading font-bold text-center text-text-main mb-3">Forgot Password</h1>
        <p className="text-sm text-slate-500 text-center mb-8">Enter your email and we’ll generate a password reset link.</p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="forgot-email" className="block text-sm font-medium text-slate-700 mb-1.5">Email address</label>
            <input
              id="forgot-email"
              required
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-black transition-colors"
              placeholder="you@example.com"
            />
          </div>
          <Button type="submit" className="w-full py-3" disabled={isLoading}>
            {isLoading ? 'Sending...' : 'Send Reset Link'}
          </Button>
        </form>
        {demoResetPath && (
          <div className="mt-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900">
            <p className="font-semibold mb-1">Reset link ready:</p>
            <Link to={demoResetPath} className="underline font-medium break-all">
              Click here to reset your password →
            </Link>
          </div>
        )}
        <p className="mt-6 text-center text-sm text-slate-600">
          <Link to="/login" className="font-semibold text-black hover:underline">Back to Sign in</Link>
        </p>
      </div>
    </div>
  );
};
