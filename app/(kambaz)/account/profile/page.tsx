"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAccountContext } from "../AccountContext";
import * as client from "../client";
export default function Profile() {
  const { currentUser, setCurrentUser } = useAccountContext();
  const router = useRouter();
  const [profile, setProfile] = useState(currentUser);
  if (!currentUser || !profile) {
    return (
      <div id="wd-profile-screen">
        <h3>Profile</h3>
        <p>Not signed in. <a href="/account/signin">Sign in</a></p>
      </div>
    );
  }
  const signout = async () => {
    await client.signout();
    setCurrentUser(null);
    router.push("/account/signin");
  };
  const updateProfile = async () => {
    const updated = await client.updateUser(profile as any);
    setCurrentUser(updated);
    setProfile(updated);
  };
  const inp = "mb-2 block rounded border border-neutral-300 px-3 py-1.5";
  return (
    <div id="wd-profile-screen">
      <h3>Profile</h3>
      <input readOnly value={profile.username} placeholder="username"
        className={`wd-username ${inp}`} />
      <br />
      <input readOnly value={profile.password} type="password" placeholder="password"
        className={`wd-password ${inp}`} />
      <br />
      <input value={profile.firstName} placeholder="First Name" id="wd-firstname"
        className={inp} onChange={(e) => setProfile({ ...profile, firstName: e.target.value })} />
      <br />
      <input value={profile.lastName} placeholder="Last Name" id="wd-lastname"
        className={inp} onChange={(e) => setProfile({ ...profile, lastName: e.target.value })} />
      <br />
      <input value={profile.email} type="email" id="wd-email"
        className={inp} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
      <br />
      <select value={profile.role} id="wd-role" className={`mb-3 ${inp}`}
        onChange={(e) => setProfile({ ...profile, role: e.target.value as typeof profile.role })}>
        <option value="USER">User</option>
        <option value="ADMIN">Admin</option>
        <option value="FACULTY">Faculty</option>
        <option value="STUDENT">Student</option>
      </select>
      <br />
      <button type="button" onClick={updateProfile} id="wd-update-btn"
        className="me-2 rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white">
        Update
      </button>
      <button type="button" onClick={signout} id="wd-signout-btn"
        className="rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white">
        Sign out
      </button>
    </div>
  );
}
