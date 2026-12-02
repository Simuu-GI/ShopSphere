import React from 'react';

export const ProductCardSkeleton = () => {
  return (
    <div className="rounded-2xl border border-slate-100 dark:border-slate-800 p-4 bg-white dark:bg-slate-900/40">
      <div className="w-full h-48 rounded-xl skeleton-shimmer mb-4"></div>
      <div className="h-4 w-1/3 skeleton-shimmer rounded mb-2"></div>
      <div className="h-6 w-3/4 skeleton-shimmer rounded mb-2"></div>
      <div className="h-4 w-1/2 skeleton-shimmer rounded mb-4"></div>
      <div className="flex justify-between items-center">
        <div className="h-6 w-1/4 skeleton-shimmer rounded"></div>
        <div className="h-9 w-1/3 skeleton-shimmer rounded-lg"></div>
      </div>
    </div>
  );
};

export const ProductGridSkeleton = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <ProductCardSkeleton key={idx} />
      ))}
    </div>
  );
};

export const DetailSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 py-10">
      <div className="w-full aspect-square rounded-2xl skeleton-shimmer"></div>
      <div className="flex flex-col gap-4">
        <div className="h-4 w-1/4 skeleton-shimmer rounded"></div>
        <div className="h-10 w-3/4 skeleton-shimmer rounded"></div>
        <div className="h-6 w-1/3 skeleton-shimmer rounded"></div>
        <div className="h-8 w-1/4 skeleton-shimmer rounded"></div>
        <div className="h-24 w-full skeleton-shimmer rounded mt-4"></div>
        <div className="flex gap-4 mt-6">
          <div className="h-12 w-1/2 skeleton-shimmer rounded-xl"></div>
          <div className="h-12 w-1/2 skeleton-shimmer rounded-xl"></div>
        </div>
      </div>
    </div>
  );
};
