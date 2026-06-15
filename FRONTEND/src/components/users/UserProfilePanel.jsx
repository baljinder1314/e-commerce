import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { me } from "../../features/user/userApi";
import UserDetailCard from "./UserDetailCard";
import { useNavigate } from "react-router-dom";

function UserProfilePanel() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate()

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const res = await me();
        setUser(res?.data?.user || null);
      } catch (error) {
        toast.error(
          error?.response?.data?.message || "Unable to load user profile",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  return (
    <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-stone-900">Your Profile</h2>
        <p className="text-sm text-stone-500">
          See all your account details in one place.
        </p>
      </div>

      {loading ? (
        <div className="rounded-2xl bg-stone-50 p-6 text-center text-sm text-stone-400">
          Loading profile...
        </div>
      ) : (
        <UserDetailCard user={user} />
      )}
    </div>
  );
}

export default UserProfilePanel;
