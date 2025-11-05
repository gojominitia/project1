import React from 'react';

const FeaturesSection = () => {
  const features = [
    {
      icon: 'fas fa-users',
      title: 'Community Driven',
      description: 'Every ranking is created and voted on by our passionate community of experts and enthusiasts.'
    },
    {
      icon: 'fas fa-bolt',
      title: 'Real-time Updates',
      description: 'Watch rankings change in real-time as new votes come in and opinions shift.'
    },
    {
      icon: 'fas fa-trophy',
      title: 'Earn Recognition',
      description: 'Build your reputation as a top contributor and earn badges for your expertise.'
    }
  ];

  return (
    <section className="features">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Why YOTop10?</h2>
      <p className="text-current text-center max-w-2xl mx-auto mb-12">
        Discover, debate, and decide on the best of everything with our community-driven rankings.
      </p>
      
      <div className="feature-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <div className="feature-icon">
              <i className={feature.icon}></i>
            </div>
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            <p className="text-current">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;