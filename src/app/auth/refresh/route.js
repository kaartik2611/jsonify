import axios from 'axios';
import { cookies } from 'next/headers';

export async function POST(req) {
  const CLIENT_ID = process.env.CLIENT_ID;
  const CLIENT_SECRET = process.env.CLIENT_SECRET;
  let { refresh_token } = await req.json();
  if (!refresh_token) {
    return new Response(
      JSON.stringify({
        error: 'No refresh token provided',
        message: 'No refresh token provided',
      }),
      {
        status: 400,
        statusText: 'No refresh token provided',
      }
    );
  }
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
    return new Response(
      JSON.stringify({
        error: res.error,
        message: res.error_description,
      }),
      {
        status: 400,
        statusText: `${res.error_description}`,
      }
    );
  }
  return Response.json({
    token: res.access_token,
  });
}
