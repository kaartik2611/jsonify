import { authCheck } from "@/utils/server/actions";
import { getRecentlyPlayed } from "@/utils/server/spotify";
import { redirect } from "next/navigation";
import React from "react";
import RecentlyPlayed from "@/ui/RecentlyPlayed";

const RecentlyPlayedPage = async () => {
  const { isAuth, token } = await authCheck();
  if (!isAuth) {
    redirect("/");
  }

  const data = await getRecentlyPlayed(token);

  return (
    <div>
      <h1 className="text-2xl font-black">Recently Played Tracks</h1>
      <p className="text-lg text-balance">
        Here are your recently played tracks on Spotify.
      </p>
      <div className="flex flex-col text-lg text-right my-2">
        Total: {data.items.length} tracks
      </div>
      <RecentlyPlayed token={token} data={data} />
    </div>
  );
};

export default RecentlyPlayedPage;
