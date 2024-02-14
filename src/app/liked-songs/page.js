import LikedSongs from '@/ui/LikedSongs';
import { authCheck, login } from '@/utils/server/actions';
import { getLikedSongs } from '@/utils/server/spotify';
import { redirect } from 'next/navigation';
import React from 'react';

const LikedSongsPage = async () => {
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
  const { items: data, total } = await getLikedSongs(token, 20);
  return (
    <div>
      <h1 className="text-2xl font-black">Liked Songs</h1>
      <p className="text-lg text-balance">
        Here are all the songs you&apos;ve liked on Spotify.
      </p>
      <div className="flex flex-col text-lg text-right my-2">Total: {total} Songs</div>
      <LikedSongs token={token} data={data} total={total} />
    </div>
  );
};

export default LikedSongsPage;
