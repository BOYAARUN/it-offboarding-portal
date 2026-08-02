"use client";

import { useState } from "react";
import { mockEmployee } from "@/utils/mockEmployee";

export default function EmployeeLookup() {
  const [email, setEmail] = useState("");
  const [employee, setEmployee] = useState<any>(null);

  function lookupEmployee() {
    if (
      email.toLowerCase() ===
      mockEmployee.email.toLowerCase()
    ) {
      setEmployee(mockEmployee);
    } else {
      alert("Employee not found.");
    }
  }

  return (
    <div className="space-y-6">

      <div className="bg-white rounded-xl shadow p-6">

        <label className="font-semibold block mb-2">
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
          className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          Lookup Employee
        </button>

      </div>

      {employee && (

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-xl font-bold mb-6">
            Employee Information
          </h2>

          <div className="grid grid-cols-2 gap-4">

            <div>
              <strong>Name</strong>
              <p>{employee.displayName}</p>
            </div>

            <div>
              <strong>Email</strong>
              <p>{employee.email}</p>
            </div>

            <div>
              <strong>Department</strong>
              <p>{employee.department}</p>
            </div>

            <div>
              <strong>Manager</strong>
              <p>{employee.manager}</p>
            </div>

            <div>
              <strong>Job Title</strong>
              <p>{employee.title}</p>
            </div>

            <div>
              <strong>Mailbox</strong>
              <p>{employee.mailboxType}</p>
            </div>

          </div>

          <div className="mt-6">

            <strong>Licenses</strong>

            <ul className="list-disc ml-6 mt-2">

              {employee.licenses.map((license: string) => (
                <li key={license}>{license}</li>
              ))}

            </ul>

          </div>

        </div>

      )}

    </div>
  );
}