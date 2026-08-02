import SignInButton from "@/components/auth/SignInButton";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">OffBoard Pro</h1>

      <p className="text-gray-500">
        Enterprise Microsoft 365 Offboarding Portal
      </p>

      <div className="rounded-xl bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-semibold">
          Welcome
        </h2>

        <p className="mb-6 text-gray-600">
          Sign in with your Microsoft 365 administrator account to continue.
        </p>

        <SignInButton />
      </div>
    </div>
  );
}