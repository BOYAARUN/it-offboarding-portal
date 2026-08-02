"use client";

import { useState } from "react";

export default function EmployeeLookup() {
  const [email, setEmail] = useState("");

  function lookupEmployee() {
    alert(`Looking up ${email}`);
  }

  return (
    <div className="bg-white rounded-xl shadow p-6">

      <label className="block font-semibold mb-2">
        Employee Email
      </label>

      <input
        className="border rounded-lg w-full p-3"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="john.smith@company.com"
      />

      <button
        onClick={lookupEmployee}
        className="mt-5 bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Lookup Employee
      </button>

    </div>
  );
}