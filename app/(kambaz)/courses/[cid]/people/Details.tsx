"use client";
import { useEffect, useState } from "react";
import * as client from "../../../account/client";
import type { User } from "../../../account/users/page";
export default function PeopleDetails({
  uid,
  onClose,
}: {
  uid: string | null;
  onClose: () => void;
}) {
  const [user, setUser] = useState<Partial<User>>({});
  useEffect(() => {
    if (!uid) return;
    client.findAllUsers().then((users: User[]) => {
      const found = users.find((u) => u._id === uid);
      if (found) setUser(found);
    });
  }, [uid]);
  if (!uid) return null;
  return (
    <div className="mb-4 rounded border border-neutral-300 bg-white p-4">
      <div className="flex items-center justify-between">
        <h4 className="text-lg font-semibold">
          {user.firstName} {user.lastName}
        </h4>
        <button type="button" onClick={onClose} className="text-neutral-500 hover:text-neutral-800">✕</button>
      </div>
      <p className="text-sm text-neutral-600">Role: {user.role}</p>
      <p className="text-sm text-neutral-600">Login ID: {user.loginId}</p>
      <p className="text-sm text-neutral-600">Section: {user.section}</p>
    </div>
  );
}
