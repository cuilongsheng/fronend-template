import { Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-[420px] bg-white p-6 rounded-lg shadow">
        <Outlet />
      </div>
    </div>
  )
}