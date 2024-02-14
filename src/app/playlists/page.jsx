import { authCheck } from '@/utils/server/actions';
import React from 'react';
import { redirect } from 'next/navigation';
import Playlists from '@/ui/Playlists';
import { getUserPlaylists } from '@/utils/server/spotify';

const PlaylistsPage = async () => {
  const { isAuth, token } = await authCheck();
  if (!isAuth) {
    redirect('/');
  }

  if (!isAuth) {
    return (
      <div className="w-full flex flex-col justify-center items-center">
        <div>
          <h1 className="font-bold text-2xl text-balance py-2">
            View and download your Spotify Data in{' '}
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

  const { items: data, total } = await getUserPlaylists(token, 20);
  return (
    <div>
      <h1 className="text-2xl font-black">Playlists</h1>
      <p className="text-lg text-balance">
        Here are all the playlists you&apos;ve added in your Spotify library.
      </p>
      <div className="flex flex-col text-lg text-right my-2">
        Total: {total} Playlists
      </div>
      <Playlists token={token} data={data} total={total} />
    </div>
  );
};

export default PlaylistsPage;
