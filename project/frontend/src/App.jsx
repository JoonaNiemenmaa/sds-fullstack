import { BrowserRouter, Route, Routes } from "react-router";
import { useState } from "react";

import History from "./pages/History";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AuthContext from "./AuthContext";
import NavBar from "./components/NavBar";
import Create from "./pages/Create";
import CheckLogin from "./components/CheckLogin";

import "./style.css";
import "./colors.css";

const App = () => {
    const [user, setUser] = useState(null);

    return (
        <BrowserRouter>
            <AuthContext value={user}>
                <NavBar setUser={setUser} />
                <div className="content">
                    <Routes>
                        <Route
                            path="/login"
                            element={<Login setUser={setUser} />}
                        />
                        <Route path="/register" element={<Register />} />
                        <Route
                            path="/"
                            element={<CheckLogin setUser={setUser} />}
                        >
                            <Route index element={<History />} />
                            <Route path="create" element={<Create />} />
                        </Route>
                    </Routes>
                </div>
            </AuthContext>
        </BrowserRouter>
    );
};

export default App;
