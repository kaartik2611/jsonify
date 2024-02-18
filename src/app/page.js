import { authCheck, login } from '@/utils/server/actions';
import { availableRoutes } from '@/utils/server/helpers';
import { userData } from '@/utils/server/spotify';
import Link from 'next/link';

export default async function Home() {
  const { isAuth, token } = await authCheck();
  if (!isAuth) {
    return (
      <div className="w-full flex flex-col justify-center items-center">
        <div className="sm:my-20">
          <h1 className="font-black text-3xl text-balance py-6">
            Play around with your Spotify data ✨
          </h1>
          <p className="text-xl text-zinc-500 dark:text-zinc-400">
            <span className="font-serif text-[#1db954] text-2xl">JSONify</span> ables you
            to explore your Spotify data in{' '}
            <span className="font-black text-[#1db954]">JSON</span>
          </p>
        </div>
        <form action={login}>
          <button
            type="submit"
            className="text-lg m-4 p-2 px-8 rounded-lg border-2 border-transparent hover:border-zinc-800 dark:hover:border-zinc-500 dark:border-zinc-700 border-zinc-400 transition duration-300"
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
      <h1 className="text-4xl font-serif font-semibold tracking-[0.01rem] leading-snug">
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
