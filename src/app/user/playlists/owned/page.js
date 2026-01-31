import { authCheck } from "@/utils/server/actions";
import { getOwnedPlaylists } from "@/utils/server/spotify";
import { redirect } from "next/navigation";
import React from "react";
import Playlists from "@/ui/Playlists";

const OwnedPlaylistsPage = async () => {
  const { isAuth, token } = await authCheck();
  if (!isAuth) {
    redirect("/");
  }

  const data = await getOwnedPlaylists(token);

  return (
    <div>
      <h1 className="text-2xl font-black">Your Created Playlists</h1>
      <p className="text-lg text-balance">
        Here are all the playlists you&apos;ve created on Spotify.
      </p>
      <div className="flex flex-col text-lg text-right my-2">
        Total: {data.total} Playlists
      </div>
      <Playlists token={token} data={data.items} total={data.total} />
    </div>
  );
};

export default OwnedPlaylistsPage;
