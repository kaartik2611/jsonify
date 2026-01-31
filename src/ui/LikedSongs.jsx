"use client";
import { updateCookies } from "@/utils/server/actions";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { getLikedSongs, getLikedSongsFromOffset } from "@/utils/server/spotify";

const LikedSongs = ({ token, data, total }) => {
  const [likedSongs, setLikedSongs] = useState(data);
  const [offset, setOffset] = useState(20);
  const loadMore = async () => {
    const res = await getLikedSongsFromOffset(token, offset);
    setLikedSongs([...likedSongs, ...res]);
    setOffset(offset + 20);
  };

  const downloadSongs = async (form) => {
    const length = form.get("length");
    let blob_data;
    if (!length) {
      const { items } = await getLikedSongs(token, length);
      setLikedSongs(items);
      items.forEach((item) => {
        delete item.track.available_markets;
        delete item.track.album.available_markets;
        item.track.artists.forEach((artist) => {
          delete artist.available_markets;
        });
      });
      blob_data = JSON.stringify(items);
    } else {
      likedSongs.forEach((item) => {
        delete item.track.available_markets;
        delete item.track.album.available_markets;
        item.track.artists.forEach((artist) => {
          delete artist.available_markets;
        });
      });
      blob_data = JSON.stringify(likedSongs);
    }
    const blob = new Blob([blob_data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "LikedSongs.json";
    a.click();
  };

  useEffect(() => {
    // update access token in cookies if it's not there during first render
    updateCookies(token);
  }, [token]);

  return (
    <div className="mb-8">
      <div className="flex flex-row justify-end space-x-4">
        {total > 20 && (
          <form action={downloadSongs}>
            <input type="hidden" name="length" value={likedSongs.length} />
            <button
              className=" my-2 px-1.5 py-0.5 border-2 dark:border-zinc-700 border-zinc-400 rounded hover:border-zinc-800 dark:hover:border-zinc-500"
              type="submit"
            >
              Download {likedSongs.length} Songs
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
        {likedSongs.map(({ track }, i) => (
          <Link
            key={track.id + i}
            href={track.external_urls.spotify}
            target="_blank"
          >
            <li className="text-sm border-b border-zinc-700 py-0.5 truncate">
              {track.name} -{" "}
              <span className="font-medium text-xs">
                {track.artists[0].name}
              </span>
            </li>
          </Link>
        ))}
      </ul>

      {likedSongs.length < total && (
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

export default LikedSongs;
