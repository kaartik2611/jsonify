import { authCheck } from "@/utils/server/actions";
import { getFollowedArtists } from "@/utils/server/spotify";
import { redirect } from "next/navigation";
import React from "react";
import FollowedArtists from "@/ui/FollowedArtists";

const FollowedArtistsPage = async () => {
  const { isAuth, token } = await authCheck();
  if (!isAuth) {
    redirect("/");
  }

  const data = await getFollowedArtists(token);

  return (
    <div>
      <h1 className="text-2xl font-black">Followed Artists</h1>
      <p className="text-lg text-balance">
        Here are all the artists you follow on Spotify.
      </p>
      <div className="flex flex-col text-lg text-right my-2">
        Total: {data.items.length} artists
      </div>
      <FollowedArtists token={token} data={data} />
    </div>
  );
};

export default FollowedArtistsPage;
