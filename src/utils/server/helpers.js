export const getRandomString = (length) => {
  let randomChars = "";
  const possible =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  for (let i = 0; i < length; i++) {
    randomChars += possible.charAt(Math.floor(Math.random() * possible.length));
  }
  return randomChars;
};

export const availableRoutes = [
  "liked-songs",
  "playlists",
  "user/profile",
  "user/top-items",
  "user/recently-played",
  "user/playlists/owned",
  "user/followed-artists",
];
