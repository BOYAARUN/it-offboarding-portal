"use client";

import Stepper from "@/components/offboarding/Stepper";
import EmployeeLookup from "@/components/offboarding/EmployeeLookup";

export default function OffboardingPage() {
  return (
    <div className="max-w-6xl mx-auto">

      <h1 className="text-3xl font-bold">
        New Offboarding Request
      </h1>

      <p className="text-gray-500 mb-6">
        Microsoft 365 Enterprise Offboarding Wizard
      </p>

      <Stepper currentStep={0} />

      <EmployeeLookup />

    </div>
  );
}