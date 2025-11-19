/*
  config.js - runtime configuration for the frontend (safe to keep in the repo if it contains no secrets).

  IMPORTANT: Do NOT put your OpenRouter/OpenAI API key here. The serverless proxy on Vercel will inject the secret.

  Example usage (replace the API_BASE with your deployed Vercel URL):

  window.APP_CONFIG = {
    API_BASE: "https://your-vercel-app.vercel.app",
    // Optional: CLIENT_SECRET can be used by the frontend to send a shared secret header to the proxy.
    // CLIENT_SECRET: "some-client-secret"
  };

  The file below provides an empty default so the page doesn't break if you forget to add a config during testing.
*/

window.APP_CONFIG = window.APP_CONFIG || {};
