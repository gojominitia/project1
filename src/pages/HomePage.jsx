import React from 'react';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-background text-text">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center">Home Page</h1>
        <p className="text-center mt-4">Welcome to your dashboard! (Protected Route)</p>
      </div>
    </div>
  );
};

export default HomePage;