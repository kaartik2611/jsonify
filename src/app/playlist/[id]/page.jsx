import Playlist from "@/ui/Playlist";
import { authCheck } from "@/utils/server/actions";
import { getPlaylistData } from "@/utils/server/spotify";
import React from "react";

const PlaylistPage = async ({ params }) => {
  const { id } = await params;

  const { isAuth, token } = await authCheck();
  if (!isAuth) {
    redirect("/");
  }

  if (!isAuth) {
    return (
      <div className="w-full flex flex-col justify-center items-center">
        <div>
          <h1 className="font-bold text-2xl text-balance py-2">
            View and download your Spotify Data in{" "}
            <span className="text-[#1db954]">JSON</span> format.
          </h1>
        </div>
        <form action={login}>
          <button
            type="submit"
            className="text-lg m-4 p-2 px-8 rounded-lg border-2 border-transparent hover:border-zinc-800 dark:hover:border-zinc-100 dark:border-zinc-700 border-zinc-400 transition duration-300"
          >
            Login With Spotify
          </button>
        </form>
      </div>
    );
  }

  const data = await getPlaylistData(token, id);

  return (
    <div>
      <Playlist data={data} token={token} />
    </div>
  );
};

export default PlaylistPage;
