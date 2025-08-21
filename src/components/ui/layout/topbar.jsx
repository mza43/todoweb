import { useAuth } from '@/context/authContext'

export default function Topbar() {
  const { user, logOut } = useAuth()
  return (
    <header className="flex items-center justify-end gap-3 border-b px-4 py-2">
      <div className="text-sm">{user?.email}</div>
      <button
        className="rounded border px-3 py-1 text-sm hover:bg-muted"
        onClick={logOut}
      >
        Logout
      </button>
    </header>
  )
}
