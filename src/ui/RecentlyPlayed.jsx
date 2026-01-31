"use client";
import { updateCookies } from "@/utils/server/actions";
import React, { useEffect } from "react";
import Link from "next/link";

const RecentlyPlayed = ({ token, data }) => {
  const downloadTracks = () => {
    const blob_data = JSON.stringify(data.items);
    const blob = new Blob([blob_data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "RecentlyPlayed.json";
    a.click();
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  useEffect(() => {
    updateCookies(token);
  }, [token]);

  return (
    <div className="mb-8">
      <div className="flex flex-row justify-end space-x-4">
        <button
          onClick={downloadTracks}
          className="w-28 my-2 px-1.5 py-0.5 border-2 dark:border-zinc-700 border-zinc-400 rounded hover:border-zinc-800 dark:hover:border-zinc-500"
        >
          Download
        </button>
      </div>

      <ul className="flex flex-col">
        {data.items.map(({ track, played_at }, i) => (
          <li
            key={track.id + i + played_at}
            className="flex flex-row items-end text-sm border-b border-zinc-700 py-0.5"
          >
            <p className="mr-1">{i + 1}.</p>
            <Link
              href={track.external_urls.spotify}
              target="_blank"
              className="flex-grow truncate"
            >
              {track.name} -{" "}
              <span className="font-medium text-xs">
                {track.artists[0].name}
              </span>
            </Link>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 ml-2 flex-shrink-0">
              {formatDate(played_at)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentlyPlayed;
