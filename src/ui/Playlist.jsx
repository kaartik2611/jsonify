'use client';
import { updateCookies } from '@/utils/server/actions';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getAllPlaylistTracks, getTracksByOffset } from '@/utils/server/spotify';
const Playlist = ({ data, token }) => {
  let total = data.tracks.total;
  console.log(data);
  const [tracks, setTracks] = useState(data.tracks.items);

  const downloadSongs = async (form) => {
    const length = form.get('length');
    const name = data.name;
    let blob_data;
    if (!length) {
      const all = await getAllPlaylistTracks(token, data.id);
      setTracks(all);
      all.forEach(({ track }) => {
        delete track.available_markets;
        delete track.album.available_markets;
      });
      blob_data = JSON.stringify(all);
    } else {
      tracks.forEach(({ track }) => {
        delete track.available_markets;
        delete track.album.available_markets;
      });
      blob_data = JSON.stringify(tracks);
    }
    const blob = new Blob([blob_data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name}.json`;
    a.click();
  };

  const loadMore = async () => {
    const res = await getTracksByOffset(token, data.id, tracks.length);
    console.log(res);
    setTracks([...tracks, ...res]);
  };
  useEffect(() => {
    updateCookies(token);
  }, [token]);
  return (
    <div className="my-8">
      <h1 className="text-2xl font-black">{data.name}</h1>
      <p className="text-lg dark:text-zinc-400 text-zinc-600 my-2">{data.description}</p>
      <div className="flex flex-row justify-end space-x-4">
        {(total > 100 || tracks.length < total) && (
          <form action={downloadSongs}>
            <input type="hidden" name="length" value={tracks.length} />
            <button
              className=" my-2 px-1.5 py-0.5 border-2 dark:border-zinc-700 border-zinc-400 rounded hover:border-zinc-800 dark:hover:border-zinc-500"
              type="submit"
            >
              Download {tracks.length} Songs
            </button>
          </form>
        )}
        <form action={downloadSongs}>
          <button
            className="w-28 my-2 px-1.5 py-0.5 border-2 dark:border-zinc-700 border-zinc-400 rounded hover:border-zinc-800 dark:hover:border-zinc-500"
            type="submit"
          >
            Download All
          </button>
        </form>
      </div>
      <ul className="flex flex-col list-decimal list-inside">
        {tracks.map(({ track }, i) =>
          track.name === '' ? (
            <li
              key={track.id + i}
              className="text-sm font-medium text-zinc-500 border-b border-zinc-700 py-0.5 truncate"
            >
              Song not available on Spotify
            </li>
          ) : (
            <Link key={track.id + i} href={track.external_urls.spotify} target="_blank">
              <li className="text-sm border-b border-zinc-700 py-0.5 truncate">
                {track.name} -{' '}
                <span className="font-medium text-xs">{track.artists[0].name}</span>
              </li>
            </Link>
          )
        )}
      </ul>
      {tracks.length < total && (
        <div className="flex justify-center items-center">
          <button
            className="w-28 my-2 px-11py-0.5 border-2 dark:border-zinc-700 border-zinc-400 rounded hover:border-zinc-800 dark:hover:border-zinc-500"
            onClick={() => {
              loadMore();
            }}
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default Playlist;
