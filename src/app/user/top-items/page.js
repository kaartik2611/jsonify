import { authCheck } from "@/utils/server/actions";
import { getUserTopItems } from "@/utils/server/spotify";
import { redirect } from "next/navigation";
import React from "react";
import TopItems from "@/ui/TopItems";

const TopItemsPage = async () => {
  const { isAuth, token } = await authCheck();
  if (!isAuth) {
    redirect("/");
  }

  const data = await getUserTopItems(token, "tracks", "medium_term");

  return (
    <div>
      <h1 className="text-2xl font-black">Top Items</h1>
      <p className="text-lg text-balance mb-4">
        Here are your most listened tracks and artists on Spotify.
      </p>

      <TopItems
        token={token}
        initialData={data}
        initialType="tracks"
        initialTimeRange="medium_term"
      />
    </div>
  );
};

export default TopItemsPage;
