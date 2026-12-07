"use client";

import { useState } from "react";
import Link from "next/link";
import * as client from "../client";
import { useAccountContext } from "../AccountContext";

export default function Profile() {
  const { setCurrentUser } = useAccountContext();

  const [profile, setProfile] = useState({
    username: "alice",
    password: "123",
    firstName: "Alice",
    lastName: "Wonderland",
    dob: "2000-01-01",
    email: "alice@wonderland",
    role: "FACULTY",
  });

  const updateProfile = async () => {
    const user = await client.updateUser(profile);
    setCurrentUser(user);
  };

  return (
    <div id="wd-profile-screen">
      <h3>Profile</h3>
      <input
        value={profile.username}
        placeholder="username"
        className="wd-username"
        onChange={(e) => setProfile({ ...profile, username: e.target.value })}
      />
      <br />
      <input
        value={profile.password}
        placeholder="password"
        type="password"
        className="wd-password"
        onChange={(e) => setProfile({ ...profile, password: e.target.value })}
      />
      <br />
      <input
        value={profile.firstName}
        placeholder="First Name"
        id="wd-firstname"
        onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
      />
      <br />
      <input
        value={profile.lastName}
        placeholder="Last Name"
        id="wd-lastname"
        onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
      />
      <br />
      <input
        value={profile.dob}
        type="date"
        id="wd-dob"
        onChange={(e) => setProfile({ ...profile, dob: e.target.value })}
      />
      <br />
      <input
        value={profile.email}
        type="email"
        id="wd-email"
        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
      />
      <br />
      <select
        value={profile.role}
        id="wd-role"
        onChange={(e) => setProfile({ ...profile, role: e.target.value })}
      >
        <option value="USER">User</option>
        <option value="ADMIN">Admin</option>
        <option value="FACULTY">Faculty</option>
        <option value="STUDENT">Student</option>
      </select>
      <br />
      <button type="button" onClick={updateProfile} id="wd-update-profile">
        Update
      </button>
      <br />
      <Link href="/account/signin">Sign out</Link>
    </div>
  );
}
