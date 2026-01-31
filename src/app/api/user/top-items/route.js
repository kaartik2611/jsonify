import { getAccessToken } from "@/utils/server/actions";
import { getUserTopItems } from "@/utils/server/spotify";
import { cookies } from "next/headers";

export async function GET(request) {
  let cookieList = cookies();
  let refresh_token = cookieList.get("spotify_refresh_token");
  let access_token = cookieList.get("spotify_access_token");

  if (!refresh_token?.value) {
    return Response.json({
      isAuth: false,
      error: "User not logged in",
    });
  }

  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") || "tracks";
  const time_range = searchParams.get("time_range") || "medium_term";

  if (!access_token?.value) {
    let { token, error } = await getAccessToken(refresh_token.value);
    if (error) {
      return Response.json({
        isAuth: false,
        error: error,
      });
    }

    cookieList.set({
      name: "spotify_access_token",
      value: token,
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      expires: Date.now() + 3600 * 1000,
    });

    const data = await getUserTopItems(token, type, time_range);

    return Response.json({
      isAuth: true,
      data: JSON.stringify(data),
    });
  }

  const data = await getUserTopItems(access_token.value, type, time_range);
  return Response.json({
    isAuth: true,
    data: JSON.stringify(data),
  });
}
