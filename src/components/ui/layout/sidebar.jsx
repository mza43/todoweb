import { Link, useLocation } from 'react-router-dom'

export default function Sidebar() {
  const { pathname } = useLocation()
  const item = (to, label) => (
    <Link
      to={to}
      className={
        'block rounded-lg px-3 py-2 text-sm hover:bg-muted ' +
        (pathname === to ? 'bg-muted' : '')
      }
    >
      {label}
    </Link>
  )

  return (
    <aside className="w-60 shrink-0 border-r p-4">
      <div className="font-semibold mb-2">Todos App</div>
      <div className="h-px bg-border mb-3" />
      <nav className="space-y-1">
        {item('/dashboard', 'Dashboard')}
        {item('/todos/new', 'New Todo')}
        {item('/categories', 'Categories')}
      </nav>
    </aside>
  )
}
