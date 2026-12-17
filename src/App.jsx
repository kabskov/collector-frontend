import { Routes, Route } from "react-router";
import LoginPage from "./pages/LoginPage";
import Layout from "./shared/Layout";
import ProtectedRoute from "./auth/ProtectedRoute";
import NotFoundPage from "./pages/NotFoundPage";
import RegisterUserPage from "./pages/RegisterUserPage";
import FindsPage from "./pages/FindsPage";
import FindDetailsPage from "./pages/FindDetailsPage";
import RegisterFindPage from "./pages/RegisterFindPage";
import EditFindPage from "./pages/EditFindPage";
import DashboardPage from "./pages/DashboardPage";

function App() {

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<LoginPage />} />
        <Route path="users/register" element={<RegisterUserPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="users/:userId" element={<DashboardPage />} />
          <Route path="users/:userId/finds" element={<FindsPage />} />
          <Route path="users/:userId/finds/:findId" element={<FindDetailsPage />} />
          <Route path="users/:userId/new-find" element={<RegisterFindPage />} />
          <Route path="users/:userId/finds/:findId/edit" element={<EditFindPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;