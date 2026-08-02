import Link from "next/link";

export default function Home() {
  const cards = [
    { title: "Pending Jobs", value: "12" },
    { title: "Scheduled Today", value: "5" },
    { title: "Completed Today", value: "28" },
    { title: "Failed Jobs", value: "1" },
  ];

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}

      <header className="bg-white border-b px-8 py-4 flex justify-between items-center">

        <div>

          <h1 className="text-2xl font-bold text-blue-700">
            OffBoard Pro
          </h1>

          <p className="text-sm text-gray-500">
            Enterprise Microsoft 365 Offboarding Portal
          </p>

        </div>

        <div className="text-right">

          <p className="font-semibold">
            boyaarun
          </p>

          <p className="text-sm text-gray-500">
            AK Labs
          </p>

        </div>

      </header>

      <div className="flex">

        {/* Sidebar */}

        <aside className="w-64 bg-slate-900 text-white min-h-screen p-6">

          <h2 className="font-bold mb-8">
            Navigation
          </h2>

          <nav className="space-y-4">

            <Link href="/">Dashboard</Link><br />
            <Link href="/offboarding">New Offboarding</Link><br />
            <Link href="/scheduled">Scheduled Jobs</Link><br />
            <Link href="/history">History</Link><br />
            <Link href="/reports">Reports</Link><br />
            <Link href="/settings">Settings</Link>

          </nav>

        </aside>

        {/* Content */}

        <main className="flex-1 p-8">

          <h2 className="text-3xl font-bold mb-8">
            Dashboard
          </h2>

          <div className="grid grid-cols-4 gap-6">

            {cards.map((card) => (

              <div
                key={card.title}
                className="bg-white rounded-xl shadow p-6"
              >

                <h3 className="text-gray-500">
                  {card.title}
                </h3>

                <p className="text-4xl font-bold mt-3">
                  {card.value}
                </p>

              </div>

            ))}

          </div>

        </main>

      </div>

    </div>
  );
}