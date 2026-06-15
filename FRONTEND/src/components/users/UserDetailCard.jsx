import React from "react";

function UserDetailCard({ user }) {
  if (!user) return null;

  return (
    <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-xl font-semibold text-amber-700">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <div>
            <h2 className="text-xl font-semibold text-stone-900">
              {user?.name || "Unknown User"}
            </h2>
            <p className="text-sm text-stone-500">
              {user?.email || "No email provided"}
            </p>
          </div>
        </div>

        <span className="rounded-full bg-stone-100 px-3 py-1 text-sm font-semibold capitalize text-stone-700">
          {user?.role || "user"}
        </span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-stone-50 p-4">
          <p className="text-sm font-semibold text-stone-700">Contact</p>
          <p className="mt-2 text-sm text-stone-600">
            {user?.email || "Not available"}
          </p>
        </div>
        <div className="rounded-2xl bg-stone-50 p-4">
          <p className="text-sm font-semibold text-stone-700">Account role</p>
          <p className="mt-2 text-sm capitalize text-stone-600">
            {user?.role || "user"}
          </p>
        </div>
      </div>

      {user?.avatar ? (
        <div className="mt-6">
          <p className="mb-2 text-sm font-semibold text-stone-700">Avatar</p>
          <img
            src={user.avatar}
            alt={user.name}
            className="h-24 w-24 rounded-2xl object-cover"
          />
        </div>
      ) : null}
    </div>
  );
}

export default UserDetailCard;
