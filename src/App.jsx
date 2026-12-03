import { BrowserRouter, Routes, Route } from "react-router";
import Frontpage from "./pages/Frontpage";
import Dashboard from "./pages/Dashboard";
import Layout from "./components/Layout";

function App() {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Frontpage />} />
          <Route element={<Layout />}>
            <Route path="users/:userId" element={<Dashboard />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;