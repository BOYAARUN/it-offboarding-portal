import EmployeeLookup from "@/components/offboarding/EmployeeLookup";

export default function OffboardingPage() {
  return (
    <div>

      <h1 className="text-3xl font-bold">
        New Offboarding
      </h1>

      <p className="text-gray-500 mb-8">
        Search an employee before starting the offboarding process.
      </p>

      <EmployeeLookup />

    </div>
  );
}