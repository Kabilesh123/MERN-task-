import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import EditUser from "./pages/edit";
import ViewUser from "./pages/view";
import AddUser from "./pages/AddUser";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/edit/:id"
          element={<EditUser />}
        />

        <Route
          path="/view/:id"
          element={<ViewUser />}
        />

        <Route
  path="/add-user"
  element={<AddUser />}
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;