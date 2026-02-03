export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 px-6 py-4 text-lg font-semibold">
        NextUs Dashboard
      </header>
      <div className="px-6 py-8">{children}</div>
    </div>
  );
}
