import axios from "axios";
import { cookies } from "next/headers";
import queryString from "query-string";
import { redirect } from "next/navigation";

export async function GET(request) {
  const REDIRECT_URI = process.env.REDIRECT_URI;
  const CLIENT_ID = process.env.CLIENT_ID;
  const CLIENT_SECRET = process.env.CLIENT_SECRET;

  const cookieList = await cookies();

  const { searchParams } = new URL(request.url);
  const { code, state } = queryString.parse(searchParams.toString());

  const cookieState = cookieList.get("spotify_auth_state");

  if (!code) {
    cookieList.delete("spotify_auth_state");
    redirect("/?error=invalid_token");
  }

  if (state !== cookieState?.value) {
    cookieList.delete("spotify_auth_state");
    redirect("/?error=invalid_state");
  }
  cookieList.delete("spotify_auth_state");
  const response = await axios({
    url: "https://accounts.spotify.com/api/token",
    method: "post",
    params: {
      code,
      redirect_uri: REDIRECT_URI,
      grant_type: "authorization_code",
    },
    headers: {
      Authorization: `Basic ${Buffer.from(
        `${process.env.CLIENT_ID}:${process.env.CLIENT_SECRET}`,
      ).toString("base64")}`,
    },
    auth: {
      username: CLIENT_ID,
      password: CLIENT_SECRET,
    },
  })
    .then((res) => res.data)
    .catch((err) => err.response.data);

  if (response.error) {
    redirect(`/?error=${response.error}`);
  }

  cookieList.set({
    name: "spotify_access_token",
    value: response.access_token,
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    expires: Date.now() + 3600 * 1000,
  });

  cookieList.set({
    name: "spotify_refresh_token",
    value: response.refresh_token,
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    expires: Date.now() + 86400 * 365 * 1000,
  });

  redirect("/");
}
