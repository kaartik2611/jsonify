export function middleware(token) {
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
}

export const userData = async (token) => {
  if (!token) {
    return null;
  }
  const response = await fetch('https://api.spotify.com/v1/me', middleware(token));
  const { display_name, type, email, country, images } = await response.json();
  return { display_name, type, email, country, images };
};

export const getUserPlaylists = async (token, limit = null) => {
  const response = await fetch(
    'https://api.spotify.com/v1/me/playlists',
    middleware(token)
  );
  const data = await response.json();
  let forLoop;
  if (limit === null) {
    forLoop = Math.ceil((data.total - 20) / 20);
  } else {
    forLoop = Math.ceil((limit - 20) / 20);
  }
  for (let i = 0; i < forLoop; i++) {
    const response = await fetch(
      `${'https://api.spotify.com/v1/me/playlists'}?offset=${(i + 1) * 20}`,
      middleware(token)
    );
    const data2 = await response.json();
    data.items = [...data.items, ...data2.items];
  }
  return data;
};

export const getUserPlaylistsFromOffset = async (token, offset = 0) => {
  const response = await fetch(
    `https://api.spotify.com/v1/me/playlists?offset=${offset}`,
    middleware(token)
  );
  const data = await response.json();
  return data.items;
};

export const getLikedSongs = async (token, limit = null) => {
  const response = await fetch('https://api.spotify.com/v1/me/tracks', middleware(token));
  const data = await response.json();
  let forLoop;
  if (limit === null) {
    forLoop = Math.ceil((data.total - 20) / 20);
  } else {
    forLoop = Math.ceil((limit - 20) / 20);
  }

  for (let i = 0; i < forLoop; i++) {
    const response = await fetch(
      `${'https://api.spotify.com/v1/me/tracks'}?offset=${(i + 1) * 20}`,
      middleware(token)
    );
    const data2 = await response.json();
    data.items = [...data.items, ...data2.items];
  }
  return data;
};

export const getLikedSongsFromOffset = async (token, offset = 0) => {
  const response = await fetch(
    `https://api.spotify.com/v1/me/tracks?offset=${offset}`,
    middleware(token)
  );
  const data = await response.json();
  return data.items;
};
