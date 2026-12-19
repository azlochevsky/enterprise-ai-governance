import React, { useState } from "react";
import { ShieldCheck, Lock } from "lucide-react";
import { signInWithCognito, type AuthSession } from "../auth/cognitoAuth";

interface LoginCardProps {
  onAuthenticated: (session: AuthSession) => void;
}

export const LoginCard: React.FC<LoginCardProps> = ({ onAuthenticated }) => {
  const [email, setEmail] = useState("employee@demo.local");
  const [password, setPassword] = useState("StandardPass123!");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const session = await signInWithCognito(email, password);
      onAuthenticated(session);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Cognito sign-in failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex flex-col items-center text-center">
          <ShieldCheck className="w-10 h-10 text-emerald-600 mb-2" />
          <h1 className="text-lg font-bold text-slate-900">Enterprise AI Governance Console</h1>
          <p className="text-xs text-slate-500 mt-1">
            Sign in with Amazon Cognito to verify JWT RBAC clearance
          </p>
        </div>

        {/* 1-Click Demo Role Fillers */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              setEmail("employee@demo.local");
              setPassword("StandardPass123!");
            }}
            className="p-2.5 text-xs font-semibold rounded-lg border border-blue-200 bg-blue-50 text-blue-900 hover:bg-blue-100 cursor-pointer"
          >
            Fill Standard User
          </button>
          <button
            type="button"
            onClick={() => {
              setEmail("exec@demo.local");
              setPassword("PrivilegedPass123!");
            }}
            className="p-2.5 text-xs font-semibold rounded-lg border border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100 cursor-pointer"
          >
            Fill Privileged User
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
              required
            />
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Lock className="w-4 h-4 text-emerald-400" />
            <span>{loading ? "Authenticating..." : "Sign In with Cognito"}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
