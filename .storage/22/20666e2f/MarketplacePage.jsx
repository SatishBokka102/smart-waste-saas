import React, { useState, useEffect } from 'react';

const MarketplacePage = ({ user }) => {
  const [activeTab, setActiveTab] = useState('browse');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [freeItems, setFreeItems] = useState([]);

  useEffect(() => {
    // Load free items from localStorage
    const items = JSON.parse(localStorage.getItem('freeItems') || '[]');
    setFreeItems(items);
  }, []);

  // Mock marketplace data with enhanced items
  const marketplaceItems = [
    {
      id: 1,
      title: 'Vintage Hardcover Books Collection',
      category: 'Books',
      price: 25,
      type: 'sale',
      condition: 'Good',
      location: 'Downtown',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop',
      seller: 'BookLover123',
      description: 'Collection of classic literature books in good condition.',
      ecoPoints: 15
    },
    {
      id: 2,
      title: 'Working Laptop - Dell Inspiron',
      category: 'Electronics',
      price: 200,
      type: 'sale',
      condition: 'Fair',
      location: 'Midtown',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop',
      seller: 'TechSaver',
      description: 'Functional laptop, some wear but works perfectly for basic tasks.',
      ecoPoints: 50
    },
    {
      id: 3,
      title: 'Plastic Storage Containers Set',
      category: 'Household',
      price: 15,
      type: 'rent',
      condition: 'Excellent',
      location: 'Uptown',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop',
      seller: 'OrganizedHome',
      description: 'Set of 10 various sized storage containers, perfect for moving or organizing.',
      ecoPoints: 10
    },
    {
      id: 4,
      title: 'Garden Tools Set',
      category: 'Garden',
      price: 30,
      type: 'sale',
      condition: 'Good',
      location: 'Suburbs',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=200&fit=crop',
      seller: 'GreenThumb',
      description: 'Complete set of garden tools including spade, rake, and pruning shears.',
      ecoPoints: 20
    },
    {
      id: 5,
      title: 'Wooden Coffee Table',
      category: 'Furniture',
      price: 75,
      type: 'sale',
      condition: 'Good',
      location: 'Downtown',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop',
      seller: 'FurnitureFlip',
      description: 'Solid wood coffee table with minor scratches, perfect for upcycling.',
      ecoPoints: 25
    },
    {
      id: 6,
      title: 'Winter Clothing Bundle',
      category: 'Clothing',
      price: 40,
      type: 'sale',
      condition: 'Excellent',
      location: 'Midtown',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=200&fit=crop',
      seller: 'WardrobeRefresh',
      description: 'Bundle of winter jackets and sweaters, various sizes.',
      ecoPoints: 18
    }
  ];

  const categories = ['all', 'Books', 'Electronics', 'Household', 'Garden', 'Furniture', 'Clothing'];

  const filteredItems = marketplaceItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const filteredFreeItems = freeItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    return matchesSearch && matchesCategory && item.status === 'available';
  });

  const ItemCard = ({ item, isFree = false }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative">
        <img 
          src={item.image} 
          alt={item.title}
          className="w-full h-48 object-cover"
        />
        {isFree && (
          <span className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 text-xs rounded-full font-medium">
            FREE 🎁
          </span>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-medium text-gray-900 line-clamp-2">{item.title}</h3>
          {!isFree && (
            <span className={`px-2 py-1 text-xs rounded-full ${
              item.type === 'sale' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
            }`}>
              {item.type === 'sale' ? 'For Sale' : 'For Rent'}
            </span>
          )}
        </div>
        
        <div className="space-y-2 text-sm text-gray-600">
          {!isFree && (
            <div className="flex justify-between">
              <span>Price:</span>
              <span className="font-medium text-gray-900">
                ${item.price} {item.type === 'rent' && '/day'}
              </span>
            </div>
          )}
          <div className="flex justify-between">
            <span>Condition:</span>
            <span>{item.condition}</span>
          </div>
          <div className="flex justify-between">
            <span>Location:</span>
            <span>{item.location}</span>
          </div>
          {!isFree && (
            <div className="flex justify-between">
              <span>Eco Points:</span>
              <span className="text-green-600 font-medium">+{item.ecoPoints}</span>
            </div>
          )}
        </div>

        <p className="text-sm text-gray-600 mt-3 line-clamp-2">{item.description}</p>
        
        <div className="flex items-center justify-between mt-4">
          <span className="text-sm text-gray-500">
            by {isFree ? item.donor : item.seller}
          </span>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700 transition-colors">
            {isFree ? 'Claim Item' : 'Contact Seller'}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Community Marketplace</h1>
        <p className="text-gray-600">Buy, sell, rent, and share reusable items to reduce waste</p>
      </div>

      {/* Enhanced Tabs */}
      <div className="flex justify-center">
        <div className="bg-gray-100 rounded-lg p-1">
          {[
            { id: 'browse', label: 'Browse Items', icon: '🔍' },
            { id: 'free', label: 'Free Items', icon: '🎁', badge: freeItems.length },
            { id: 'sell', label: 'Sell Item', icon: '💰' },
            { id: 'my-items', label: 'My Items', icon: '📦' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-green-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
              {tab.badge && tab.badge > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Browse Items Tab */}
      {activeTab === 'browse' && (
        <div className="space-y-6">
          {/* Search and Filters */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search items..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Items Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No items found</h3>
              <p className="text-gray-600">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      )}

      {/* Free Items Tab */}
      {activeTab === 'free' && (
        <div className="space-y-6">
          {/* Search and Filters for Free Items */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-medium text-gray-900">Free Community Items</h2>
                <p className="text-sm text-gray-600">Items shared by community members for free</p>
              </div>
              <div className="bg-green-100 px-3 py-1 rounded-full">
                <span className="text-green-800 font-medium">{filteredFreeItems.length} available</span>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search free items..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Free Items Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFreeItems.map((item) => (
              <ItemCard key={item.id} item={item} isFree={true} />
            ))}
          </div>

          {filteredFreeItems.length === 0 && (
            <div className="text-center py-12">
              <div className="text-4xl mb-4">🎁</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {freeItems.length === 0 ? 'No free items yet' : 'No items match your search'}
              </h3>
              <p className="text-gray-600 mb-4">
                {freeItems.length === 0 
                  ? 'Be the first to share something with your community!'
                  : 'Try adjusting your search or filters'
                }
              </p>
              {freeItems.length === 0 && (
                <button
                  onClick={() => setActiveTab('sell')}
                  className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Share a Free Item
                </button>
              )}
            </div>
          )}

          {/* How Free Items Work */}
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="font-medium text-blue-900 mb-3">🎁 How Free Items Work:</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
              <div className="space-y-2">
                <div>• Items are completely free to claim</div>
                <div>• Perfect for books, furniture, electronics</div>
                <div>• Help reduce waste in your community</div>
              </div>
              <div className="space-y-2">
                <div>• Contact the donor directly</div>
                <div>• Arrange pickup at their convenience</div>
                <div>• Both parties earn eco-points!</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sell Item Tab */}
      {activeTab === 'sell' && (
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
            <div className="text-center mb-8">
              <div className="text-4xl mb-4">💰</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">List Your Item</h2>
              <p className="text-gray-600">Help others reuse items and earn eco-points</p>
            </div>

            <div className="text-center space-y-4">
              <div className="text-6xl">🚧</div>
              <h3 className="text-xl font-medium text-gray-900">Coming Soon!</h3>
              <p className="text-gray-600 max-w-md mx-auto">
                The item listing feature is under development. Soon you'll be able to:
              </p>
              <ul className="text-left text-gray-600 space-y-2 max-w-md mx-auto">
                <li>• Upload photos of your items</li>
                <li>• Set prices for sale or rent</li>
                <li>• List items for free sharing</li>
                <li>• Manage your listings</li>
                <li>• Communicate with buyers</li>
                <li>• Earn eco-points for each transaction</li>
              </ul>
              
              <div className="mt-6 p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-green-800">
                  💡 <strong>Tip:</strong> You can already list items for free when reporting waste! 
                  Just choose "Give Away Free" when classifying your items.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* My Items Tab */}
      {activeTab === 'my-items' && (
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
            <div className="text-center space-y-4">
              <div className="text-4xl">📦</div>
              <h2 className="text-2xl font-bold text-gray-900">My Items</h2>
              <p className="text-gray-600">
                You haven't listed any items yet. Start by sharing something with your community!
              </p>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={() => setActiveTab('sell')}
                  className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  List for Sale
                </button>
                <button
                  onClick={() => setActiveTab('free')}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Share for Free
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketplacePage;