"use client";

import { useState, useEffect } from "react";
import * as client from "./client";

export default function HttpClient() {
  const [welcomeOnLoad, setWelcomeOnLoad] = useState("");
const fetchWelcomeOnLoad = async () => {
  const welcome = await client.fetchWelcomeMessage();
  setWelcomeOnLoad(welcome);
};
useEffect(() => {
  fetchWelcomeOnLoad();
}, []);
return (
    <div>
  ...
    <h4>Requesting on Load</h4>
  <p>
    Response from server: <b>{welcomeOnLoad}</b>
  </p>
  ...
  </div>
);
}