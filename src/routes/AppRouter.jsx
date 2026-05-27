import { Routes, Route, Navigate } from 'react-router-dom'

import Login from '../pages/Login'
import Panel from '../pages/Panel'
import ProtectedRoute from '../components/layout/ProtectedRoute'

function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/panel"
        element={
          <ProtectedRoute>
            <Panel />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  )
}

export default AppRouter