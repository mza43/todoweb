// src/App.jsx
import { Suspense, lazy } from "react"
import { Routes, Route, Navigate } from "react-router-dom"

const LoginPage      = lazy(() => import("@/pages/loginPage"))
const DashboardPage  = lazy(() => import("@/pages/dashboardPage"))
const TodoFormPage   = lazy(() => import("@/pages/todoFormPage"))
const CategoriesPage = lazy(() => import("@/pages/categoriesPage"))
const ProtectedRoute = lazy(() => import("@/components/ui/protectedRoute")) 

export default function App() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-muted-foreground">Loading…</div>}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/todos/:id?"
          element={
            <ProtectedRoute>
              <TodoFormPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/categories"
          element={
            <ProtectedRoute>
              <CategoriesPage />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}
