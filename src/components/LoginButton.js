import React from "react";
import { useAuth0 } from "@auth0/auth0-react";

const LoginButton = () => {
  const { loginWithRedirect } = useAuth0();

  console.log("LoginButton rendered");
  // Log the current environment variables for debugging
  console.log("Auth0 Domain:", process.env.REACT_APP_AUTH0_DOMAIN);
  console.log("Auth0 Client ID:", process.env.REACT_APP_AUTH0_CLIENT_ID);
  console.log(
    "Redirect URI:",
    process.env.REACT_APP_REDIRECT_URI || window.location.origin + "/callback"
  );

  return (
    <button
      onClick={() =>
        loginWithRedirect({
          appState: {
            returnTo:
              process.env.REACT_APP_REDIRECT_URI || window.location.pathname,
          },
        })
      }
    >
      Log In
    </button>
  );
};

export default LoginButton;
