

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="w-full max-w-7xl mx-auto">
        {children}
      </main>
    </>
  )
}