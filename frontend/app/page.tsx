export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center text-blue-700">
          IT Offboarding Portal
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Microsoft 365 Employee Offboarding
        </p>

        <div className="mt-8">

          <label className="block text-sm font-medium mb-2">
            Employee Email
          </label>

          <input
            type="email"
            placeholder="john.smith@company.com"
            className="w-full border rounded-lg p-3"
          />

        </div>

        <div className="mt-6">

          <label className="block font-medium mb-3">
            Execution
          </label>

          <div className="space-y-2">

            <label className="flex items-center gap-2">
              <input type="radio" name="run" defaultChecked />
              Run Immediately
            </label>

            <label className="flex items-center gap-2">
              <input type="radio" name="run" />
              Schedule
            </label>

          </div>

        </div>

        <button
          className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 font-semibold"
        >
          Continue
        </button>

      </div>
    </main>
  );
}