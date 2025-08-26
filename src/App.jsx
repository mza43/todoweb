// src/App.jsx
import { Suspense, lazy } from "react"
import { Routes, Route, Navigate } from "react-router-dom"

import AppLayout from "@/components/ui/layout/appLayout"
import AuthLayout from "@/components/ui/layout/authLayout"

const LoginPage      = lazy(() => import("@/pages/loginPage"))
const DashboardPage  = lazy(() => import("@/pages/dashboardPage"))
const TodoFormPage   = lazy(() => import("@/pages/todoFormPage"))
const CategoriesPage = lazy(() => import("@/pages/categoriesPage"))
const ProtectedRoute = lazy(() => import("@/components/ui/protectedRoute"))

export default function App() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-muted-foreground">Loading…</div>}>
      <Routes>
        {/* Auth routes: centered */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        {/* Protected app routes: normal app layout */}
        <Route element={<AppLayout />}>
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
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}
