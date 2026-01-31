'use server';
import { cookies } from 'next/headers';
import axios from 'axios';
import { redirect } from 'next/navigation';
import { getRandomString } from './helpers';
import queryString from 'query-string';


export async function login() {
  'use server';
  const CLIENT_ID = process.env.CLIENT_ID;
  const AUTH_ENDPOINT = process.env.AUTH_ENDPOINT;
  const REDIRECT_URI = process.env.REDIRECT_URI;
  const stateKey = 'spotify_auth_state';

  const scope =
    'playlist-read-private playlist-read-collaborative playlist-modify-public user-read-recently-played playlist-modify-private ugc-image-upload user-follow-modify user-follow-read user-library-read user-library-modify user-read-private user-read-email user-top-read user-read-playback-state';
  const state = getRandomString(16);

  const cookieList = await cookies();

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

export async function logout() {
  const cookieList = await cookies();
  cookieList.delete('spotify_access_token');
  cookieList.delete('spotify_refresh_token');
  redirect('/');
}

export async function updateCookies(token) {
  const cookieList = await cookies();
  if (!cookieList.get('spotify_access_token')?.value)
    cookieList.set({
      name: 'spotify_access_token',
      value: token,
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 3500,
    });
}

export async function authCheck() {
  const cookieList = await cookies();
  const refresh_token = cookieList.get('spotify_refresh_token');
  const access_token = cookieList.get('spotify_access_token');

  if (!refresh_token?.value) {
    return {
      isAuth: false,
      token: null,
      error: 'User not logged in',
    };
  }
  if (access_token?.value) {
    return {
      isAuth: true,
      token: access_token.value,
      error: null,
    };
  }
  let { token, error } = await getAccessToken(refresh_token.value);
  if (error) {
    return {
      isAuth: false,
      token: null,
      error: error,
    };
  }
  return {
    isAuth: true,
    token: token,
    error: error,
  };
}

export async function getAccessToken(refresh_token) {
  const CLIENT_ID = process.env.CLIENT_ID;
  const CLIENT_SECRET = process.env.CLIENT_SECRET;
  // new token has to be updated in cookies in client side; or a server component.
  let res = await axios({
    url: 'https://accounts.spotify.com/api/token',
    method: 'post',
    params: {
      grant_type: 'refresh_token',
      refresh_token,
    },
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    auth: {
      username: CLIENT_ID,
      password: CLIENT_SECRET,
    },
  })
    .then((res) => res.data)
    .catch((err) => err.response.data);

  if (res.error) {
    return {
      token: null,
      error: res.error,
    };
  }

  return {
    token: res.access_token,
    error: false,
  };
}
