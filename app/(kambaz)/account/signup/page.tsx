"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import * as client from "../client";
import { useAccountContext } from "../AccountContext";

export default function Signup() {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { setCurrentUser } = useAccountContext();
  const router = useRouter();

  const signup = async () => {
    setErrorMessage(null);
    try {
      const current = await client.signup({
        ...credentials,
        firstName: "",
        lastName: "",
        email: "",
        role: "STUDENT",
        loginId: "",
        section: "",
        lastActivity: "",
        totalActivity: "",
      });
      setCurrentUser(current);
      router.push("/account/profile");
    } catch (error) {
      console.error("Could not sign up:", error);
      setErrorMessage(
        axios.isAxiosError<{ message?: string }>(error)
          ? error.response?.data?.message ?? error.message
          : error instanceof Error
            ? error.message
            : "An unknown error occurred",
      );
    }
  };

  return (
    <div id="wd-signup-screen">
      <h3>Sign up</h3>
      <input
        id="wd-username"
        placeholder="username"
        value={credentials.username}
        onChange={(e) =>
          setCredentials({ ...credentials, username: e.target.value })
        }
      />
      <input
        id="wd-password"
        placeholder="password"
        type="password"
        value={credentials.password}
        onChange={(e) =>
          setCredentials({ ...credentials, password: e.target.value })
        }
      />
      <button type="button" onClick={signup} id="wd-signup-btn">
        Sign up
      </button>{" "}
      <Link href="/account/signin" id="wd-signin-link">
        Sign in
      </Link>
      {errorMessage && (
        <p id="wd-signup-error" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
}