"use client";
import { updateCookies } from "@/utils/server/actions";
import React, { useEffect } from "react";

const UserProfile = ({ token, data }) => {
  const downloadProfile = () => {
    const blob_data = JSON.stringify(data);
    const blob = new Blob([blob_data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "UserProfile.json";
    a.click();
  };

  useEffect(() => {
    updateCookies(token);
  }, [token]);

  return (
    <div className="mb-8">
      <div className="flex flex-row justify-end space-x-4">
        <button
          onClick={downloadProfile}
          className="w-28 my-2 px-1.5 py-0.5 border-2 dark:border-zinc-700 border-zinc-400 rounded hover:border-zinc-800 dark:hover:border-zinc-500"
        >
          Download
        </button>
      </div>

      <div className="border-2 dark:border-zinc-700 border-zinc-400 rounded-lg p-6 space-y-4">
        {data.images && data.images[0] && (
          <div className="flex justify-center">
            <img
              src={data.images[0].url}
              alt={data.display_name}
              className="w-32 h-32 rounded-full"
            />
          </div>
        )}

        <div className="space-y-2">
          <div className="flex flex-col sm:flex-row sm:justify-between border-b border-zinc-700 py-2">
            <span className="font-medium">Display Name:</span>
            <span className="text-zinc-600 dark:text-zinc-400">
              {data.display_name}
            </span>
          </div>

          {data.id && (
            <div className="flex flex-col sm:flex-row sm:justify-between border-b border-zinc-700 py-2">
              <span className="font-medium">Username:</span>
              <span className="text-zinc-600 dark:text-zinc-400">
                {data.id}
              </span>
            </div>
          )}

          {data.email && (
            <div className="flex flex-col sm:flex-row sm:justify-between border-b border-zinc-700 py-2">
              <span className="font-medium">Email:</span>
              <span className="text-zinc-600 dark:text-zinc-400">
                {data.email}
              </span>
            </div>
          )}

          {data.country && (
            <div className="flex flex-col sm:flex-row sm:justify-between border-b border-zinc-700 py-2">
              <span className="font-medium">Country:</span>
              <span className="text-zinc-600 dark:text-zinc-400">
                {data.country}
              </span>
            </div>
          )}

          {data.product && (
            <div className="flex flex-col sm:flex-row sm:justify-between border-b border-zinc-700 py-2">
              <span className="font-medium">Product Type:</span>
              <span className="text-zinc-600 dark:text-zinc-400">
                {data.product}
              </span>
            </div>
          )}

          {data.followers && (
            <div className="flex flex-col sm:flex-row sm:justify-between border-b border-zinc-700 py-2">
              <span className="font-medium">Followers:</span>
              <span className="text-zinc-600 dark:text-zinc-400">
                {data.followers.total}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
