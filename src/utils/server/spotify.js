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
  const response = await fetch(
    "https://api.spotify.com/v1/me",
    middleware(token),
  );
  const { display_name, type, email, country, images } = await response.json();
  return { display_name, type, email, country, images };
};

export const getUserPlaylists = async (token, limit = null) => {
  const response = await fetch(
    "https://api.spotify.com/v1/me/playlists",
    middleware(token),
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
      `${"https://api.spotify.com/v1/me/playlists"}?offset=${(i + 1) * 20}`,
      middleware(token),
    );
    const data2 = await response.json();
    data.items = [...data.items, ...data2.items];
  }
  return data;
};

export const getUserPlaylistsFromOffset = async (token, offset = 0) => {
  const response = await fetch(
    `https://api.spotify.com/v1/me/playlists?offset=${offset}`,
    middleware(token),
  );
  const data = await response.json();
  return data.items;
};

export const getLikedSongs = async (token, limit = null) => {
  const response = await fetch(
    "https://api.spotify.com/v1/me/tracks",
    middleware(token),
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
      `${"https://api.spotify.com/v1/me/tracks"}?offset=${(i + 1) * 20}`,
      middleware(token),
    );
    const data2 = await response.json();
    data.items = [...data.items, ...data2.items];
  }
  return data;
};

export const getLikedSongsFromOffset = async (token, offset = 0) => {
  const response = await fetch(
    `https://api.spotify.com/v1/me/tracks?offset=${offset}`,
    middleware(token),
  );
  const data = await response.json();
  return data.items;
};

export const getPlaylistData = async (token, id) => {
  const response = await fetch(
    `https://api.spotify.com/v1/playlists/${id}`,
    middleware(token),
  );
  const data = await response.json();
  return data;
};

export const getTracksByOffset = async (token, id, offset) => {
  const res = await fetch(
    `https://api.spotify.com/v1/playlists/${id}/tracks?offset=${offset}`,
    middleware(token),
  );
  const data = await res.json();
  return data.items;
};

export const getAllPlaylistTracks = async (token, id) => {
  const res = await fetch(`https://api.spotify.com/v1/playlists/${id}/tracks`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await res.json();

  let forLoop = Math.ceil((data.total - 100) / 100);
  for (let i = 0; i < forLoop; i++) {
    const res = await fetch(
      `${`https://api.spotify.com/v1/playlists/${id}/tracks`}?offset=${(i + 1) * 100}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    const datax = await res.json();
    data.items = [...data.items, ...datax.items];
  }
  return data.items;
};

export const getAvailableGenres = async (token) => {
  const response = await fetch(
    "https://api.spotify.com/v1/recommendations/available-genre-seeds",
    middleware(token),
  );
  const data = await response.json();
  return data;
};

export const getUserProfile = async (token) => {
  const response = await fetch(
    "https://api.spotify.com/v1/me",
    middleware(token),
  );
  const data = await response.json();
  return data;
};

export const getUserTopItems = async (
  token,
  type = "tracks",
  time_range = "medium_term",
  limit = 50,
) => {
  const response = await fetch(
    `https://api.spotify.com/v1/me/top/${type}?time_range=${time_range}&limit=${limit}`,
    middleware(token),
  );
  const data = await response.json();
  return data;
};

export const getRecentlyPlayed = async (token, limit = 50) => {
  const response = await fetch(
    `https://api.spotify.com/v1/me/player/recently-played?limit=${limit}`,
    middleware(token),
  );
  const data = await response.json();
  return data;
};

export const getOwnedPlaylists = async (token) => {
  const userProfileResponse = await fetch(
    "https://api.spotify.com/v1/me",
    middleware(token),
  );
  const userProfile = await userProfileResponse.json();
  const userId = userProfile.id;

  const playlistsData = await getUserPlaylists(token);
  const ownedPlaylists = playlistsData.items.filter(
    (playlist) => playlist.owner.id === userId,
  );

  return {
    ...playlistsData,
    items: ownedPlaylists,
    total: ownedPlaylists.length,
  };
};

export const getFollowedArtists = async (token, limit = 50) => {
  const response = await fetch(
    `https://api.spotify.com/v1/me/following?type=artist&limit=${limit}`,
    middleware(token),
  );
  const data = await response.json();
  let artists = data.artists;

  // Handle pagination if there are more artists
  while (artists.next) {
    const nextResponse = await fetch(artists.next, middleware(token));
    const nextData = await nextResponse.json();
    artists.items = [...artists.items, ...nextData.artists.items];
    artists.next = nextData.artists.next;
  }

  return artists;
};
