"use client";

import { useState } from "react";
import axios from "axios";
import OffboardingActions from "@/components/offboarding/OffboardingActions";

export default function EmployeeLookup() {
  const [email, setEmail] = useState("");
  const [employee, setEmployee] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function lookupEmployee() {
    if (!email) {
      alert("Please enter an email.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.get(
        `http://127.0.0.1:8000/employee/${email}`
      );

      setEmployee(response.data);
    } catch (error) {
      console.error(error);
      alert("Employee not found.");
    } finally {
      setLoading(false);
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
          placeholder="user@company.com"
        />

        <button
          onClick={lookupEmployee}
          disabled={loading}
          className="mt-5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg"
        >
          {loading ? "Searching..." : "Lookup Employee"}
        </button>

      </div>

      {employee && (

        <>
          <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-bold mb-6">
              Employee Information
            </h2>

            <div className="grid grid-cols-2 gap-4">

              <div>
                <strong>Name</strong>
                <p>{employee.user.displayName}</p>
              </div>

              <div>
                <strong>Email</strong>
                <p>{employee.user.userPrincipalName}</p>
              </div>

              <div>
                <strong>Department</strong>
                <p>{employee.user.department || "-"}</p>
              </div>

              <div>
                <strong>Job Title</strong>
                <p>{employee.user.jobTitle || "-"}</p>
              </div>

              <div>
                <strong>Office</strong>
                <p>{employee.user.officeLocation || "-"}</p>
              </div>

              <div>
                <strong>Mobile</strong>
                <p>{employee.user.mobilePhone || "-"}</p>
              </div>

            </div>

            <div className="mt-8">

              <h3 className="font-semibold text-lg mb-2">
                Groups
              </h3>

              <ul className="list-disc ml-6">

                {employee.groups.value?.length ? (
                  employee.groups.value.map((group: any) => (
                    <li key={group.id}>
                      {group.displayName}
                    </li>
                  ))
                ) : (
                  <li>No groups found.</li>
                )}

              </ul>

            </div>

            <div className="mt-8">

              <h3 className="font-semibold text-lg mb-2">
                Licenses
              </h3>

              <ul className="list-disc ml-6">

                {employee.licenses.value?.length ? (
                  employee.licenses.value.map((license: any, index: number) => (
                    <li key={index}>
                      {license.skuPartNumber}
                    </li>
                  ))
                ) : (
                  <li>No licenses assigned.</li>
                )}

              </ul>

            </div>

            <div className="mt-8">

              <h3 className="font-semibold text-lg mb-2">
                Devices
              </h3>

              <ul className="list-disc ml-6">

                {employee.devices.value?.length ? (
                  employee.devices.value.map((device: any) => (
                    <li key={device.id}>
                      {device.displayName}
                    </li>
                  ))
                ) : (
                  <li>No registered devices.</li>
                )}

              </ul>

            </div>

          </div>

          <OffboardingActions
            email={employee.user.userPrincipalName}
          />

        </>

      )}

    </div>
  );
}