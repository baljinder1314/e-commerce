import React from "react";
import UserProfilePanel from "../components/users/UserProfilePanel";

function UserProfilePage() {
  return (
    <div className="min-h-screen bg-stone-50 px-5 py-10 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-stone-900">User Profile</h1>
        <p className="mt-2 text-sm text-stone-500">
          See all the details for the logged-in user.
        </p>
        <div className="mt-6">
          <UserProfilePanel />
        </div>
      </div>
    </div>
  );
}

export default UserProfilePage;
