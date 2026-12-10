import { BrowserRouter, Routes, Route } from "react-router";
import Frontpage from "./pages/Frontpage";
import Dashboard from "./pages/Dashboard";
import FindGallery from "./pages/FindGallery";
import Layout from "./components/Layout";
import Find from "./pages/Find";
import CreateFind from "./pages/CreateFind";
import CreateUser from "./pages/CreateUser";

function App() {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Frontpage />} />
          <Route path="users/register" element={<CreateUser />} />
          <Route element={<Layout />}>
            <Route path="users/:userId" element={<Dashboard />} />
            <Route path="users/:userId/finds" element={<FindGallery />} />
            <Route path="users/:userId/finds/:findId" element={<Find />} />
            <Route path="users/:userId/new-find" element={<CreateFind />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;