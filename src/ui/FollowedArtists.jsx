"use client";
import { updateCookies } from "@/utils/server/actions";
import React, { useEffect } from "react";
import Link from "next/link";

const FollowedArtists = ({ token, data }) => {
  const downloadArtists = () => {
    const blob_data = JSON.stringify(data.items);
    const blob = new Blob([blob_data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "FollowedArtists.json";
    a.click();
  };

  useEffect(() => {
    updateCookies(token);
  }, [token]);

  return (
    <div className="mb-8">
      <div className="flex flex-row justify-end space-x-4">
        <button
          onClick={downloadArtists}
          className="w-28 my-2 px-1.5 py-0.5 border-2 dark:border-zinc-700 border-zinc-400 rounded hover:border-zinc-800 dark:hover:border-zinc-500"
        >
          Download
        </button>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {data.items.map((artist, i) => (
          <Link
            key={artist.id}
            href={artist.external_urls.spotify}
            target="_blank"
            className="border-2 dark:border-zinc-700 border-zinc-400 rounded-lg p-4 hover:border-zinc-800 dark:hover:border-zinc-500 transition-colors"
          >
            <div className="flex flex-row items-center space-x-3">
              {artist.images && artist.images[0] && (
                <img
                  src={artist.images[0].url}
                  alt={artist.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
              )}
              <div className="flex-grow min-w-0">
                <p className="font-medium text-sm truncate">{artist.name}</p>
                {artist.genres && artist.genres.length > 0 && (
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 truncate">
                    {artist.genres.slice(0, 2).join(", ")}
                  </p>
                )}
                {artist.followers && (
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    {artist.followers.total.toLocaleString()} followers
                  </p>
                )}
              </div>
            </div>
          </Link>
        ))}
      </ul>
    </div>
  );
};

export default FollowedArtists;
