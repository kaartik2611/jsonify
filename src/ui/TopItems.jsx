"use client";
import { updateCookies } from "@/utils/server/actions";
import { getUserTopItems } from "@/utils/server/spotify";
import React, { useEffect, useState } from "react";
import Link from "next/link";

const TopItems = ({ token, initialData, initialType, initialTimeRange }) => {
  const [data, setData] = useState(initialData);
  const [type, setType] = useState(initialType);
  const [timeRange, setTimeRange] = useState(initialTimeRange);
  const [loading, setLoading] = useState(false);

  const timeRangeLabels = {
    short_term: "Last 4 Weeks",
    medium_term: "Last 6 Months",
    long_term: "All Time",
  };

  const fetchData = async (newType, newTimeRange) => {
    setLoading(true);
    const result = await getUserTopItems(token, newType, newTimeRange);
    setData(result);
    setType(newType);
    setTimeRange(newTimeRange);
    setLoading(false);
  };

  const downloadData = () => {
    const blob_data = JSON.stringify(data.items);
    const blob = new Blob([blob_data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Top${type === "tracks" ? "Tracks" : "Artists"}_${timeRange}.json`;
    a.click();
  };

  useEffect(() => {
    updateCookies(token);
  }, [token]);

  return (
    <div className="mb-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0 mb-4">
        <div className="flex flex-row space-x-2">
          <button
            onClick={() => fetchData("tracks", timeRange)}
            className={`px-3 py-1 border-2 rounded ${
              type === "tracks"
                ? "dark:border-zinc-500 border-zinc-800"
                : "dark:border-zinc-700 border-zinc-400"
            } hover:border-zinc-800 dark:hover:border-zinc-500`}
          >
            Tracks
          </button>
          <button
            onClick={() => fetchData("artists", timeRange)}
            className={`px-3 py-1 border-2 rounded ${
              type === "artists"
                ? "dark:border-zinc-500 border-zinc-800"
                : "dark:border-zinc-700 border-zinc-400"
            } hover:border-zinc-800 dark:hover:border-zinc-500`}
          >
            Artists
          </button>
        </div>

        <div className="flex flex-row space-x-2">
          {["short_term", "medium_term", "long_term"].map((range) => (
            <button
              key={range}
              onClick={() => fetchData(type, range)}
              className={`px-3 py-1 border-2 rounded text-sm ${
                timeRange === range
                  ? "dark:border-zinc-500 border-zinc-800"
                  : "dark:border-zinc-700 border-zinc-400"
              } hover:border-zinc-800 dark:hover:border-zinc-500`}
            >
              {timeRangeLabels[range]}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-row justify-end mb-2">
        <button
          onClick={downloadData}
          className="w-28 px-1.5 py-0.5 border-2 dark:border-zinc-700 border-zinc-400 rounded hover:border-zinc-800 dark:hover:border-zinc-500"
        >
          Download
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-8">
          <p>Loading...</p>
        </div>
      ) : (
        <ul className="flex flex-col list-decimal list-inside">
          {type === "tracks"
            ? data.items.map((track, i) => (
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
              ))
            : data.items.map((artist, i) => (
                <Link
                  key={artist.id + i}
                  href={artist.external_urls.spotify}
                  target="_blank"
                >
                  <li className="text-sm border-b border-zinc-700 py-0.5 truncate">
                    {artist.name}
                    {artist.genres && artist.genres.length > 0 && (
                      <span className="font-medium text-xs ml-2">
                        ({artist.genres.slice(0, 2).join(", ")})
                      </span>
                    )}
                  </li>
                </Link>
              ))}
        </ul>
      )}
    </div>
  );
};

export default TopItems;
