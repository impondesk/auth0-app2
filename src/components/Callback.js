import { useAuth0 } from "@auth0/auth0-react";
import { useEffect } from "react";

export default function Callback() {
  const { handleRedirectCallback, isLoading } = useAuth0();

  useEffect(() => {
    (async () => {
      await handleRedirectCallback();
      window.location.replace("/dashboard"); // Or wherever you want to go after login
    })();
  }, [handleRedirectCallback]);

  return isLoading ? <p>Loading...</p> : null;
}
