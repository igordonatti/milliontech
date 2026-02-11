import { Navigate, Route, Routes } from "react-router-dom";
import { LoginPage } from "./pages/LoginPage";
import { ClientsListPage } from "./pages/ClientsListPage";
import { ClientFormPage } from "./pages/ClientFormPage";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { AppLayout } from "./components/layout/AppLayout";
import { getToken } from "./services/auth";

function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={getToken() ? <Navigate to="/clients" replace /> : <LoginPage />}
      />

      <Route
        path="/clients"
        element={
          <ProtectedRoute>
            <AppLayout>
              <ClientsListPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/clients/new"
        element={
          <ProtectedRoute>
            <AppLayout>
              <ClientFormPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/clients/:id/edit"
        element={
          <ProtectedRoute>
            <AppLayout>
              <ClientFormPage />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="*"
        element={
          <Navigate to={getToken() ? "/clients" : "/login"} replace />
        }
      />
    </Routes>
  );
}

export default App;
