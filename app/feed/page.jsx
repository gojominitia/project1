'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ForYouFeed, ExploreContent, RankingsContent } from '../../src/components/feed';
import FeedHeader from '../../src/components/layout/headers/FeedHeader';
import FeedFooterNav from '../../src/components/layout/FeedFooterNav';
import { useModal } from '../../src/contexts/ModalContext';

export default function FeedPage() {
  const router = useRouter();
  const { openModal } = useModal();
  const [searchQuery, setSearchQuery] = useState('');

  // Handler functions for the feed components
  const handleViewRanking = (ranking) => {
    console.log('View ranking:', ranking);
    // For now, just log - you can add navigation or modal logic here
    // router.push(`/ranking/${ranking.id}`);
  };

  const handleViewArgument = (argument) => {
    console.log('View argument:', argument);
    // For now, just log - you can add navigation or modal logic here
    // router.push(`/argument/${argument.id}`);
  };

  const handleExploreTopic = (topic) => {
    console.log('Explore topic:', topic);
    // For now, just log - you can add navigation or modal logic here
    // router.push(`/topic/${topic.id}`);
  };

  // Search handler for opening search modal
  const handleSearchIconClick = () => {
    console.log('Search icon clicked');
    // Open search modal or navigate to search page
    // For now, we'll just log the action
    // You can implement search modal here
  };

  const handleSearchQueryChange = (query) => {
    setSearchQuery(query);
    console.log('Search query changed:', query);
  };

  // Mock current user for the components
  const currentUser = {
    id: 'user1',
    name: 'Demo User',
    username: '@demouser',
    avatar: '/api/placeholder/40/40'
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <FeedHeader
        searchQuery={searchQuery}
        onSearchQueryChange={handleSearchQueryChange}
        onSearchIconClick={handleSearchIconClick}
      />
      
      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        <div className="space-y-8">
          <ForYouFeed
            currentUser={currentUser}
            batch={0}
            onViewRanking={handleViewRanking}
            onViewArgument={handleViewArgument}
          />
          <ExploreContent
            currentUser={currentUser}
            onViewRanking={handleViewRanking}
            onViewArgument={handleViewArgument}
            onExploreTopic={handleExploreTopic}
          />
          <RankingsContent
            currentUser={currentUser}
            onViewRanking={handleViewRanking}
          />
        </div>
      </main>
      
      {/* Footer Navigation */}
      <FeedFooterNav />
    </div>
  );
}