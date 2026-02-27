import { Outlet } from 'react-router-dom'

export default function AppLayout() {
  return (
    <div className="flex min-h-screen">
      <aside className="w-60 border-r">Sidebar</aside>
      <main className="flex-1">
        <header className="h-14 border-b">Header</header>
        <section className="p-4">
          <Outlet />
        </section>
      </main>
    </div>
  )
}