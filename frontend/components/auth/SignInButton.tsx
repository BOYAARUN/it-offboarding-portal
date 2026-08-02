"use client";

import { signIn } from "next-auth/react";

export default function SignInButton() {
  return (
    <button
      onClick={() => signIn("microsoft-entra-id")}
      className="rounded-lg bg-blue-600 px-6 py-3 text-white font-medium hover:bg-blue-700"
    >
      Sign in with Microsoft
    </button>
  );
}