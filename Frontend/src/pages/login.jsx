import React, { useEffect, useState } from 'react';

const CLIENT_ID = "your_client_id_here"; // Publicly safe
const REDIRECT_URI = "http://localhost:3000/callback";
const AUTH_ENDPOINT = "https://accounts.spotify.com/authorize";
const RESPONSE_TYPE = "code";
const SCOPES = "user-read-private user-read-email user-top-read";

function App() {
  const [token, setToken] = useState(null);

  useEffect(() => {
    // 1. Check if the URL has the "code" parameter from Spotify
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");

    if (code && !token) {
      // 2. Send the code to FastAPI to get the token
      fetch("http://localhost:8000/auth/token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: code }),
      })
        .then((res) => res.json())
        .then((data) => {
          setToken(data.access_token);
          // Clean the URL bar
          window.history.pushState({}, null, "/");
        })
        .catch((err) => console.error("Error exchanging code:", err));
    }
  }, [token]);

  const login = () => {
    window.location.href = `${AUTH_ENDPOINT}?client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}&response_type=${RESPONSE_TYPE}&scope=${SCOPES}`;
  };

  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <h1>Spotify + FastAPI Auth</h1>
      {!token ? (
        <button onClick={login} style={{ padding: '10px 20px', fontSize: '16px' }}>
          Login with Spotify
        </button>
      ) : (
        <div>
          <h2 style={{ color: 'green' }}>Authenticated!</h2>
          <p>Token: {token.substring(0, 20)}...</p>
        </div>
      )}
    </div>
  );
}

export default App;