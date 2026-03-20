import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up",
};

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-orange-600">Templo</h1>
          <p className="mt-2 text-sm text-stone-600">
            Create your account
          </p>
        </div>
        <p className="text-center text-xs text-stone-400">
          Registration UI coming soon.
        </p>
      </div>
    </div>
  );
}
