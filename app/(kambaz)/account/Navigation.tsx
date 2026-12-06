"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAccountContext } from "./AccountContext";
export default function AccountNavigation() {
  const { currentUser } = useAccountContext();
  const pathname = usePathname() ?? "";
  return (
    <div id="wd-account-navigation">
      {!currentUser && (
        <>
          <Link href="/account/signin">Signin</Link> <br />
          <Link href="/account/signup">Signup</Link> <br />
        </>
      )}
      {currentUser && (
        <Link href="/account/profile">Profile</Link>
      )} <br />
      {currentUser && currentUser.role === "ADMIN" && (
        <>
          <Link
            href="/account/users"
            className={pathname.endsWith("users") ? "font-semibold text-black" : "text-red-600"}
          >
            Users
          </Link>
          <br />
        </>
      )}
    </div>
  );
}
