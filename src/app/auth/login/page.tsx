import { LoginForm } from "@/components/auth/LoginForm";
import { Suspense } from "react";

export const metadata = {
  title: "Admin Login — MAISON",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="mb-12 text-center">
          <h1 className="font-display text-4xl text-[#f5f2ee] tracking-[0.3em] uppercase">MAISON</h1>
          <p className="text-[#f5f2ee]/30 text-xs tracking-[0.3em] uppercase mt-2">Admin Access</p>
        </div>
        <Suspense fallback={<div className="text-[#f5f2ee]/30 text-xs text-center uppercase tracking-widest">Loading...</div>}>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
