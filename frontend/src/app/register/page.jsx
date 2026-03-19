"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { registerUser } from '../../api/client';
import useAuthStore from '../../store/authStore';
import toast from 'react-hot-toast';
import { Mail } from 'lucide-react';
import NextLink from 'next/link';

export default function Register() {
  const router = useRouter();
  const setAuth = useAuthStore(state => state.setAuth);
  const [form, setForm] = useState({
    username: '', email: '', password: '', password2: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.password2) {
      toast.error('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      const res = await registerUser(form);
      setAuth(res.data.user, res.data.access, res.data.refresh);
      toast.success('Account created!');
      router.push('/dashboard');
    } catch (err) {
      const errors = err.response?.data;
      const msg = errors
        ? Object.values(errors).flat().join(', ')
        : 'Registration failed';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full border rounded-lg px-3 py-2 pl-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm";

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <div className="bg-indigo-600 p-3 rounded-full">
              <NextLink href="/" className="text-indigo-600 font-medium hover:underline"><Mail size={28} className="text-white" /></NextLink>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Create Account</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { name: 'username', placeholder: 'Username', type: 'text' },
            { name: 'email', placeholder: 'Email address', type: 'email' },
            { name: 'password', placeholder: 'Password', type: 'password' },
            { name: 'password2', placeholder: 'Confirm password', type: 'password' },
          ].map(field => (
            <div key={field.name}>
              <input
                type={field.type}
                className={inputClass}
                placeholder={field.placeholder}
                value={form[field.name]}
                onChange={e => setForm({ ...form, [field.name]: e.target.value })}
                required
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-60 transition"
          >
            {loading ? 'Creating...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{' '}
          <NextLink href="/login" className="text-indigo-600 font-medium hover:underline">
            Sign in
          </NextLink>
        </p>
      </div>
    </div>
  );
}
