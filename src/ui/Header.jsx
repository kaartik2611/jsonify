'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import { login, logout } from '@/utils/server/actions';
const Header = ({ isAuth }) => {
  return (
    <div className="max-w-2xl sticky top-0 py-6 px-3 sm:px-0 w-full flex flex-row justify-between backdrop-filter backdrop-blur-sm">
      <Link
        href={'/'}
        className="flex text-4xl dark:text-zinc-600 text-zinc-400 items-center group"
      >
        <span className="hidden sm:block font-mono font-bold opacity-0 group-hover:opacity-100">
          {'{'}
        </span>
        <Image
          src="/spotify.png"
          alt="JSONify"
          width={40}
          height={40}
          className="size-11 mr-1"
        />
        <span className="text-[#1db954] text-3xl font-serif">JSONify</span>
        <span className="hidden sm:block font-mono font-bold opacity-0 group-hover:opacity-100">
          {'}'}
        </span>
      </Link>
      <div className="flex flex-row items-center space-x-3">
        <ThemeToggle />
        <Link
          href="https://github.com/kaartik2611"
          className="flex flex-col items-center justify-center size-10 rounded-full border-2 border-transparent hover:border-zinc-800 dark:hover:border-zinc-500 dark:border-zinc-700 border-zinc-400"
        >
          <svg
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            className="size-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
            ></path>
          </svg>
        </Link>
        <form action={isAuth ? logout : login}>
          <button
            type="submit"
            className="hidden sm:block w-24 px-2 py-1 text-lg border-2 dark:border-zinc-700 border-zinc-400 rounded hover:border-zinc-800 dark:hover:border-zinc-500"
          >
            {isAuth ? 'Sign Out' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Header;
