import React from 'react';

interface SkeletonProps {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '' }) => (
  <div className={`skeleton rounded ${className}`} />
);

export const MusicCardSkeleton: React.FC = () => (
  <div className="glass-card rounded-2xl overflow-hidden">
    <div className="aspect-square skeleton" />
    <div className="p-4 space-y-3">
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
      <div className="flex justify-between pt-2">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-3 w-12" />
      </div>
    </div>
  </div>
);

export const ArtistCardSkeleton: React.FC = () => (
  <div className="glass-card rounded-2xl overflow-hidden p-6 text-center">
    <Skeleton className="w-24 h-24 rounded-full mx-auto mb-4" />
    <Skeleton className="h-5 w-3/4 mx-auto mb-2" />
    <Skeleton className="h-4 w-1/2 mx-auto" />
  </div>
);

export const GenreCardSkeleton: React.FC = () => (
  <div className="glass-card rounded-2xl overflow-hidden p-6">
    <Skeleton className="w-12 h-12 rounded-xl mb-4" />
    <Skeleton className="h-5 w-2/3 mb-2" />
    <Skeleton className="h-4 w-1/3" />
  </div>
);

export const TableRowSkeleton: React.FC = () => (
  <tr className="border-b border-white/5">
    <td className="p-4"><Skeleton className="h-4 w-full" /></td>
    <td className="p-4"><Skeleton className="h-4 w-3/4" /></td>
    <td className="p-4"><Skeleton className="h-4 w-1/2" /></td>
    <td className="p-4"><Skeleton className="h-4 w-1/4" /></td>
  </tr>
);

export const StatCardSkeleton: React.FC = () => (
  <div className="stat-card">
    <Skeleton className="w-10 h-10 rounded-lg mb-4" />
    <Skeleton className="h-8 w-1/2 mb-2" />
    <Skeleton className="h-4 w-3/4" />
  </div>
);

export const ChartSkeleton: React.FC = () => (
  <div className="chart-container">
    <div className="flex justify-between mb-4">
      <Skeleton className="h-6 w-32" />
      <Skeleton className="h-6 w-24" />
    </div>
    <Skeleton className="h-64 w-full rounded-lg" />
  </div>
);

export default Skeleton;
