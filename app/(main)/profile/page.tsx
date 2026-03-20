import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profile",
  description: "Manage your Templo profile.",
};

export default function ProfilePage() {
  return (
    <div className="px-4 py-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-bold sm:text-3xl">Profile</h1>
        <p className="mt-2 text-sm text-stone-600">
          Manage your profile, native place, and preferences.
        </p>
        <p className="mt-8 text-center text-stone-400 text-sm">
          Sign in to view your profile.
        </p>
      </div>
    </div>
  );
}
