// src/components/ui/SkeletonLoader.jsx
import React from 'react';

export const CardSkeleton = () => (
  <div className="bg-surface rounded-2xl border-2 border-border overflow-hidden animate-pulse">
    <div className="w-full h-48 bg-gray-300"></div>
    <div className="p-4 space-y-3">
      <div className="h-4 bg-gray-300 rounded w-3/4"></div>
      <div className="h-3 bg-gray-300 rounded w-full"></div>
      <div className="h-3 bg-gray-300 rounded w-5/6"></div>
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
        <div className="h-3 bg-gray-300 rounded w-20"></div>
      </div>
    </div>
  </div>
);

export const ArticleSkeleton = () => (
  <div className="bg-surface rounded-xl border-2 border-border overflow-hidden animate-pulse flex flex-col">
    <div className="w-full h-32 bg-gray-300"></div>
    <div className="p-3 flex-1 space-y-2">
      <div className="h-3 bg-gray-300 rounded w-16"></div>
      <div className="h-4 bg-gray-300 rounded w-full"></div>
      <div className="h-3 bg-gray-300 rounded w-5/6"></div>
      <div className="flex items-center gap-1">
        <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
        <div className="h-2 bg-gray-300 rounded w-12"></div>
      </div>
    </div>
  </div>
);

export const TrendingSkeleton = () => (
  <div className="bg-background/80 backdrop-blur-sm border-2 border-border/30 rounded-2xl p-6 animate-pulse">
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gray-300 rounded"></div>
          <div className="space-y-2">
            <div className="h-6 bg-gray-300 rounded w-48"></div>
            <div className="h-4 bg-gray-300 rounded w-32"></div>
          </div>
        </div>
        <div className="h-4 bg-gray-300 rounded w-full"></div>
        <div className="h-4 bg-gray-300 rounded w-5/6"></div>
        <div className="flex gap-6">
          <div className="text-center">
            <div className="h-8 bg-gray-300 rounded w-12 mx-auto"></div>
            <div className="h-3 bg-gray-300 rounded w-16 mt-1"></div>
          </div>
          <div className="text-center">
            <div className="h-8 bg-gray-300 rounded w-12 mx-auto"></div>
            <div className="h-3 bg-gray-300 rounded w-16 mt-1"></div>
          </div>
        </div>
      </div>
      <div className="w-full h-64 bg-gray-300 rounded-2xl"></div>
    </div>
  </div>
);

export const FeedSkeleton = () => (
  <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="bg-surface rounded-2xl border-2 border-border overflow-hidden animate-pulse">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-300 rounded w-32"></div>
              <div className="h-3 bg-gray-300 rounded w-24"></div>
            </div>
          </div>
          <div className="h-6 bg-gray-300 rounded w-3/4 mb-3"></div>
          <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-300 rounded w-5/6 mb-4"></div>
          <div className="h-48 bg-gray-300 rounded-xl mb-4"></div>
        </div>
      </div>
    ))}
  </div>
);