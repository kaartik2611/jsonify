import { authCheck } from "@/utils/server/actions";
import { getUserProfile } from "@/utils/server/spotify";
import { redirect } from "next/navigation";
import React from "react";
import UserProfile from "@/ui/UserProfile";

const UserProfilePage = async () => {
  const { isAuth, token } = await authCheck();
  if (!isAuth) {
    redirect("/");
  }

  const data = await getUserProfile(token);

  return (
    <div>
      <h1 className="text-2xl font-black">User Profile</h1>
      <p className="text-lg text-balance">
        Here is your Spotify profile information.
      </p>
      <div className="my-4">
        <UserProfile token={token} data={data} />
      </div>
    </div>
  );
};

export default UserProfilePage;
