import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center space-y-6">
        <h1 className="text-8xl font-black tracking-tight text-zinc-900 dark:text-white">404</h1>
        <h2 className="text-2xl font-bold dark:text-zinc-200">Page Not Found</h2>
        <p className="text-gray-500 dark:text-zinc-400 max-w-sm mx-auto text-sm">
          The curated item or page you are looking for does not exist in our catalog.
        </p>
        <Link
          to="/"
          className="inline-block bg-[#0B0B0C] text-white px-8 py-3.5 rounded-full font-bold text-xs hover:bg-zinc-800 dark:bg-white dark:text-[#0B0B0C] dark:hover:bg-zinc-200 transition shadow-lg"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
