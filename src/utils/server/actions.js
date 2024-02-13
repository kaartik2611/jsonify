'use server';
import { cookies } from 'next/headers';
import axios from 'axios';
import { redirect } from 'next/navigation';
import { getLikedSongs, getLikedSongsFromOffset } from './spotify';

export async function login() {
  redirect('/auth/login');
}

export async function logout() {
  const cookieList = cookies();
  cookieList.delete('spotify_access_token');
  cookieList.delete('spotify_refresh_token');
  redirect('/');
}

export async function updateCookies(token) {
  const cookieList = cookies();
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
  const cookieList = cookies();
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

export const downloadSongs = async (form) => {
  const length = form.get('length');
  const access_token = cookies().get('spotify_access_token')?.value;
  const { items} = await getLikedSongs(access_token, parseInt(length));
  console.log(items.length);
  // create a JSON file and download it
  const data = JSON.stringify(items);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'liked_songs.json';
  a.click();
};
