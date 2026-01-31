"use client";
import { updateCookies } from "@/utils/server/actions";
import {
  getUserPlaylists,
  getUserPlaylistsFromOffset,
} from "@/utils/server/spotify";
import React, { useEffect, useState } from "react";
import Link from "next/link";

const Playlists = ({ token, data, total }) => {
  const [playlists, setPlaylists] = useState(data);
  const [offset, setOffset] = useState(20);

  const loadMore = async () => {
    const res = await getUserPlaylistsFromOffset(token, offset);
    setPlaylists([...playlists, ...res]);
    setOffset(offset + 20);
  };

  const downloadSongs = async (form) => {
    const length = form.get("length");
    let blob_data;
    if (!length) {
      const { items } = await getUserPlaylists(token, length);
      setPlaylists(items);
      blob_data = JSON.stringify(items);
    } else {
      blob_data = JSON.stringify(playlists);
    }
    const blob = new Blob([blob_data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Playlists.json";
    a.click();
  };
  useEffect(() => {
    updateCookies(token);
  }, [token]);
  return (
    <div className="mb-8">
      <div className="flex flex-row justify-end space-x-4">
        <form action={downloadSongs}>
          <input type="hidden" name="length" value={playlists.length} />
          <button
            className=" my-2 px-1.5 py-0.5 border-2 dark:border-zinc-700 border-zinc-400 rounded hover:border-zinc-800 dark:hover:border-zinc-500"
            type="submit"
          >
            Download {playlists.length} playlists
          </button>
        </form>
        <form action={downloadSongs}>
          <button
            className="w-28 my-2 px-1.5 py-0.5 border-2 dark:border-zinc-700 border-zinc-400 rounded hover:border-zinc-800 dark:hover:border-zinc-500"
            type="submit"
          >
            Download All
          </button>
        </form>
      </div>
      <ul className="flex flex-col">
        {playlists.map(({ name, owner, tracks, id }, i) => (
          <li
            key={name + i}
            className="flex flex-row items-end text-sm border-b border-zinc-700 py-0.5 truncate"
          >
            <p>{1 + i}.</p>
            <Link href={`/playlist/${id}`} className="block flex-grow ml-1">
              {name}
            </Link>
            <p className="basis-1/6 font-medium text-xs">
              {owner.display_name}
            </p>
            <p className="basis-1/6 font-mono text-xs text-right">
              {tracks.total}{" "}
              <span className="font-sans font-medium">Songs</span>
            </p>
          </li>
        ))}
      </ul>
      {playlists.length < total && (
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

export default Playlists;
