"use client";

import { useEffect, useState } from "react";
import * as client from "./client";

export default function HttpClient() {
  const [welcomeOnClick, setWelcomeOnClick] = useState("");
  const [welcomeOnLoad, setWelcomeOnLoad] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWelcomeOnLoad = async () => {
      try {
        const welcome = await client.fetchWelcomeMessage();
        setWelcomeOnLoad(welcome);
      } catch (error) {
        console.error("Could not fetch the Lab 5 welcome message on load:", error);
        setError(
          error instanceof Error ? error.message : "An unknown error occurred",
        );
      }
    };

    void fetchWelcomeOnLoad();
  }, []);

  const fetchWelcomeOnClick = async () => {
    setError(null);
    try {
      const message = await client.fetchWelcomeMessage();
      setWelcomeOnClick(message);
    } catch (error) {
      console.error("Could not fetch the Lab 5 welcome message:", error);
      setError(
        error instanceof Error ? error.message : "An unknown error occurred",
      );
    }
  };

  return (
    <div id="wd-http-client">
      <h4>HTTP Client</h4>
      <button id="wd-fetch-welcome" type="button" onClick={fetchWelcomeOnClick}>
        Fetch Welcome
      </button>
      <p>
        Response from server: <b>{welcomeOnClick}</b>
      </p>
      <h4>Requesting on Load</h4>
      <p>
        Response from server: <b>{welcomeOnLoad}</b>
      </p>
      {error && <p role="alert">Could not fetch welcome: {error}</p>}
    </div>
  );
}
