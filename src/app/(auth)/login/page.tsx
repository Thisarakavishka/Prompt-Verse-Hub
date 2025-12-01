"use client";

import { doSocialLogin, doCredentialLogin } from "@/app/actions";
import Link from "next/link";
import { Sparkles, Eye, EyeOff, AlertCircle } from "lucide-react"; // Added AlertCircle
import { useState } from "react";
import { useRouter } from "next/navigation"; // To handle redirect

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null); // State to hold error messages
  const [isPending, setIsPending] = useState(false); // State to show loading spinner
  const router = useRouter();

  // Custom handler for Email/Password Login
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsPending(true);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await doCredentialLogin(formData);

      if (response?.error) {
        setError(response.error);
        setIsPending(false);
      } else {
        // Login Success!
        router.push("/");
        router.refresh(); // Refresh navbar to show avatar
      }
    } catch (e) {
      // Use 'e' or console log it if needed, but for user display:
      console.error(e);
      setError("An unexpected error occurred. Try again.");
      setIsPending(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="p-2 bg-orange-50 rounded-full text-orange-600">
              <Sparkles size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight">HotPrompts</span>
          </Link>
          <h2 className="text-3xl font-bold text-neutral-900 tracking-tight">
            Welcome back
          </h2>
          <p className="mt-2 text-neutral-500">
            Sign in to save your favorite prompts.
          </p>
        </div>

        {/* --- ERROR MESSAGE BOX --- */}
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm flex items-center gap-2 border border-red-100 animate-pulse">
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        {/* --- GOOGLE LOGIN --- */}
        <form action={doSocialLogin}>
          <button
            type="submit"
            name="action"
            value="google"
            className="w-full flex items-center justify-center gap-3 bg-white border border-neutral-200 text-neutral-700 font-medium px-4 py-3 rounded-xl hover:bg-neutral-50 hover:border-neutral-300 transition-all duration-200 shadow-sm"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-neutral-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-neutral-400">
              Or continue with email
            </span>
          </div>
        </div>

        {/* --- EMAIL/PASSWORD FORM (Changed to onSubmit) --- */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Email address
            </label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              required
              className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-neutral-900 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                required
                className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-neutral-900 outline-none transition-all pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors"
              >
                {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-neutral-900 text-white font-medium px-4 py-3 rounded-xl hover:bg-neutral-800 transition-colors shadow-lg shadow-neutral-900/20 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isPending ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-sm text-neutral-500">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-neutral-900 hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
