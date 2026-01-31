import { getAccessToken } from "@/utils/server/actions";
import { getOwnedPlaylists } from "@/utils/server/spotify";
import { cookies } from "next/headers";

export async function GET() {
  let cookieList = cookies();
  let refresh_token = cookieList.get("spotify_refresh_token");
  let access_token = cookieList.get("spotify_access_token");

  if (!refresh_token?.value) {
    return Response.json({
      isAuth: false,
      error: "User not logged in",
    });
  }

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

    const data = await getOwnedPlaylists(token);

    return Response.json({
      isAuth: true,
      playlists: JSON.stringify(data),
    });
  }

  const data = await getOwnedPlaylists(access_token.value);
  return Response.json({
    isAuth: true,
    playlists: JSON.stringify(data),
  });
}
