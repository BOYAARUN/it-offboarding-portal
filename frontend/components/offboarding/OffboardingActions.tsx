"use client";

import { useState } from "react";
import axios from "axios";

type Props = {
  email: string;
};

export default function OffboardingActions({ email }: Props) {
  const [disableAccount, setDisableAccount] = useState(true);
  const [revokeSessions, setRevokeSessions] = useState(true);
  const [removeGroups, setRemoveGroups] = useState(false);
  const [removeLicenses, setRemoveLicenses] = useState(false);
  const [convertMailbox, setConvertMailbox] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function executeOffboarding() {
    try {
      setLoading(true);
      setMessage("");

      const response = await axios.post(
        "http://127.0.0.1:8000/offboarding/execute",
        {
          email,
          disableAccount,
          revokeSessions,
          removeGroups,
          removeLicenses,
          convertMailbox,
        }
      );

      setMessage("✅ Offboarding completed successfully.");
      console.log(response.data);
    } catch (error) {
      console.error(error);
      setMessage("❌ Failed to execute offboarding.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">
      <h2 className="text-xl font-bold mb-6">
        Offboarding Actions
      </h2>

      <div className="space-y-3">

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={disableAccount}
            onChange={(e) => setDisableAccount(e.target.checked)}
          />
          Disable Account
        </label>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={revokeSessions}
            onChange={(e) => setRevokeSessions(e.target.checked)}
          />
          Revoke Sign-in Sessions
        </label>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={removeGroups}
            onChange={(e) => setRemoveGroups(e.target.checked)}
          />
          Remove Groups
        </label>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={removeLicenses}
            onChange={(e) => setRemoveLicenses(e.target.checked)}
          />
          Remove Licenses
        </label>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={convertMailbox}
            onChange={(e) => setConvertMailbox(e.target.checked)}
          />
          Convert Mailbox to Shared
        </label>

      </div>

      <button
        onClick={executeOffboarding}
        disabled={loading}
        className="mt-6 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg"
      >
        {loading ? "Executing..." : "Execute Offboarding"}
      </button>

      {message && (
        <p className="mt-4 font-medium">
          {message}
        </p>
      )}
    </div>
  );
}