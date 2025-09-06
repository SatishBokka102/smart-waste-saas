import React from 'react';

const HomePage = ({ onNavigate, user }) => {
  const features = [
    {
      icon: '📸',
      title: 'Smart Waste Classification',
      description: 'Upload photos of items and get AI-powered classification for proper disposal',
      action: () => onNavigate('report'),
      buttonText: 'Report Waste'
    },
    {
      icon: '🛒',
      title: 'Marketplace',
      description: 'Buy, sell, or rent reusable items to reduce waste and earn eco-points',
      action: () => onNavigate('marketplace'),
      buttonText: 'Browse Items'
    },
    {
      icon: '📊',
      title: 'Track Impact',
      description: 'Monitor your environmental impact and earn rewards for sustainable actions',
      action: () => onNavigate('dashboard'),
      buttonText: 'View Dashboard'
    }
  ];

  const stats = [
    { label: 'Items Recycled', value: '12,543', icon: '♻️' },
    { label: 'CO2 Saved', value: '2.4 tons', icon: '🌱' },
    { label: 'Active Users', value: '1,247', icon: '👥' },
    { label: 'Items Reused', value: '3,891', icon: '🔄' }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <div className="text-6xl mb-4">♻️</div>
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
          Smart Waste Management
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Transform waste into opportunity with AI-powered classification, 
          community marketplace, and sustainable impact tracking
        </p>
        {!user && (
          <button
            onClick={() => onNavigate('login')}
            className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-green-700 transition-colors"
          >
            Get Started
          </button>
        )}
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100">
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            <div className="text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div key={index} className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
            <p className="text-gray-600 mb-6">{feature.description}</p>
            <button
              onClick={feature.action}
              className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
            >
              {feature.buttonText}
            </button>
          </div>
        ))}
      </div>

      {/* How It Works */}
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-center mb-8">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { step: '1', icon: '📱', title: 'Upload Photo', desc: 'Take a picture of your waste item' },
            { step: '2', icon: '🤖', title: 'AI Classification', desc: 'Get instant categorization and disposal advice' },
            { step: '3', icon: '🚛', title: 'Request Pickup', desc: 'Schedule collection or list for reuse' },
            { step: '4', icon: '🌱', title: 'Earn Points', desc: 'Get rewarded for sustainable actions' }
          ].map((item, index) => (
            <div key={index} className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-green-600 font-bold">{item.step}</span>
              </div>
              <div className="text-2xl mb-2">{item.icon}</div>
              <h4 className="font-semibold mb-2">{item.title}</h4>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;