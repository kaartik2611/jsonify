import { getRandomString } from '@/utils/server/helpers';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import queryString from 'query-string';

export async function GET() {
  const CLIENT_ID = process.env.CLIENT_ID;
  const AUTH_ENDPOINT = process.env.AUTH_ENDPOINT;
  const REDIRECT_URI = process.env.REDIRECT_URI;
  const stateKey = 'spotify_auth_state';

  const scope =
    'playlist-read-private playlist-read-collaborative playlist-modify-public user-read-recently-played playlist-modify-private ugc-image-upload user-follow-modify user-follow-read user-library-read user-library-modify user-read-private user-read-email user-top-read user-read-playback-state';
  const state = getRandomString(16);

  const cookieList = cookies();

  cookieList.set({
    name: stateKey,
    value: state,
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    expires: Date.now() + 3600,
  });

  redirect(
    `${AUTH_ENDPOINT}?${queryString.stringify({
      response_type: 'code',
      client_id: CLIENT_ID,
      scope,
      redirect_uri: REDIRECT_URI,
      state,
    })}`
  );
}
