import { authCheck, login } from '@/utils/server/actions';
import { availableRoutes } from '@/utils/server/helpers';
import { userData } from '@/utils/server/spotify';
import Link from 'next/link';

export default async function Home() {
  const { isAuth, token } = await authCheck();

  if (!isAuth) {
    return (
      <div className="w-full flex flex-col justify-center items-center">
        <div>
          <h1 className="font-bold text-2xl text-balance py-2">
            View and download your Spotify Data in{' '}
            <span className="text-[#1db954]">JSON</span> format.
          </h1>
        </div>
        <form action={login}>
          <button
            type="submit"
            className="text-lg m-4 p-2 px-8 rounded-lg border-2 border-transparent hover:border-zinc-800 dark:hover:border-zinc-100 dark:border-zinc-700 border-zinc-400 transition duration-300"
          >
            Login With Spotify
          </button>
        </form>
      </div>
    );
  }

  const data = await userData(token);

  return (
    <div className="w-full flex flex-col">
      <h1 className="text-5xl font-serif font-semibold tracking-[0.01rem] leading-snug">
        Hello, {data.display_name}
      </h1>
      <p className="text-2xl my-3 font-black">Available Routes:</p>

      <ul className="flex flex-col space-y-2 list-disc text-lg list-inside">
        {availableRoutes.map((route) => (
          <li key={route}>
            <Link
              key={route}
              href={route}
              className="underline text-blue-500 hover:decoration-blue-500 decoration-transparent"
            >
              /{route}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
