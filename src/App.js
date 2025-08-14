import "./App.css";
import LoginButton from "./components/LoginButton";
import LogoutButton from "./components/LogoutButton";
import Profile from "./components/Profile";
import Callback from "./components/Callback";
import { useAuth0 } from "@auth0/auth0-react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  const { isAuthenticated, isLoading } = useAuth0();

  if (isLoading) {
    return <div>Loading ...</div>;
  }

  return (
    <BrowserRouter>
      <div className="App">
        <header className="App-header">
          <h1>Auth0 App2 Login</h1>
          <Routes>
            <Route
              path="/"
              element={
                isAuthenticated ? (
                  <>
                    <Profile />
                    <LogoutButton />
                  </>
                ) : (
                  <LoginButton />
                )
              }
            />
            <Route path="/callback" element={<Callback />} />
            <Route
              path="/dashboard"
              element={
                isAuthenticated ? (
                  <div>
                    <h2>Dashboard</h2>
                    <Profile />
                    <LogoutButton />
                  </div>
                ) : (
                  <LoginButton />
                )
              }
            />
          </Routes>
        </header>
      </div>
    </BrowserRouter>
  );
}

export default App;
