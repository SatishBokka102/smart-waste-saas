import React, { useState } from 'react';

const PickupRequest = ({ classificationResult, uploadedImage, onComplete, user }) => {
  const [formData, setFormData] = useState({
    address: '',
    city: '',
    zipCode: '',
    phoneNumber: '',
    preferredDate: '',
    preferredTime: 'morning',
    quantity: '1',
    notes: '',
    actionType: 'pickup' // pickup, marketplace, donate
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock API call - in real app, this would submit to backend
    const pickupRequest = {
      id: Date.now(),
      userId: user.id,
      classification: classificationResult,
      image: uploadedImage,
      ...formData,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    // Save to localStorage for demo
    const existingRequests = JSON.parse(localStorage.getItem('pickupRequests') || '[]');
    existingRequests.push(pickupRequest);
    localStorage.setItem('pickupRequests', JSON.stringify(existingRequests));

    // Update user eco points
    const currentPoints = user.ecoPoints || 0;
    user.ecoPoints = currentPoints + classificationResult.ecoImpact.pointsEarned;

    onComplete();
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Recyclable': 'bg-green-100 text-green-800',
      'Reusable': 'bg-blue-100 text-blue-800',
      'Organic Waste': 'bg-yellow-100 text-yellow-800',
      'Hazardous': 'bg-red-100 text-red-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Classification Results</h2>
        <p className="text-gray-600">Review the AI classification and request pickup</p>
      </div>

      {/* Classification Results */}
      <div className="bg-gray-50 rounded-lg p-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-1/3">
            <img 
              src={uploadedImage} 
              alt="Uploaded item" 
              className="w-full h-48 object-cover rounded-lg"
            />
          </div>
          
          <div className="md:w-2/3 space-y-4">
            <div className="flex items-center space-x-3">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(classificationResult.category)}`}>
                {classificationResult.category}
              </span>
              <span className="text-sm text-gray-600">
                Confidence: {(classificationResult.confidence * 100).toFixed(0)}%
              </span>
            </div>
            
            <div>
              <h3 className="font-medium text-gray-900">Detected Item:</h3>
              <p className="text-gray-700 capitalize">{classificationResult.item}</p>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-2">Recommendations:</h3>
              <ul className="space-y-1">
                {classificationResult.recommendations.map((rec, index) => (
                  <li key={index} className="text-sm text-gray-700 flex items-start">
                    <span className="text-green-600 mr-2">•</span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-green-50 p-3 rounded-lg">
              <h3 className="font-medium text-green-900 mb-1">Environmental Impact:</h3>
              <div className="flex items-center space-x-4 text-sm">
                <span className="text-green-700">🌱 CO₂ Saved: {classificationResult.ecoImpact.co2Saved}</span>
                <span className="text-green-700">⭐ Points: +{classificationResult.ecoImpact.pointsEarned}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Selection */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-900">What would you like to do?</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { value: 'pickup', icon: '🚛', title: 'Schedule Pickup', desc: 'Request collection service' },
            { value: 'marketplace', icon: '🛒', title: 'List for Sale', desc: 'Add to marketplace' },
            { value: 'donate', icon: '❤️', title: 'Donate', desc: 'Give to charity' }
          ].map((option) => (
            <label key={option.value} className="cursor-pointer">
              <input
                type="radio"
                name="actionType"
                value={option.value}
                checked={formData.actionType === option.value}
                onChange={handleInputChange}
                className="sr-only"
              />
              <div className={`p-4 rounded-lg border-2 transition-colors ${
                formData.actionType === option.value 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-gray-200 hover:border-green-300'
              }`}>
                <div className="text-2xl mb-2">{option.icon}</div>
                <div className="font-medium">{option.title}</div>
                <div className="text-sm text-gray-600">{option.desc}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Pickup Form */}
      {formData.actionType === 'pickup' && (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Street Address *
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                City *
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ZIP Code *
              </label>
              <input
                type="text"
                name="zipCode"
                value={formData.zipCode}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preferred Date
              </label>
              <input
                type="date"
                name="preferredDate"
                value={formData.preferredDate}
                onChange={handleInputChange}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preferred Time
              </label>
              <select
                name="preferredTime"
                value={formData.preferredTime}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="morning">Morning (8AM - 12PM)</option>
                <option value="afternoon">Afternoon (12PM - 5PM)</option>
                <option value="evening">Evening (5PM - 8PM)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantity/Size
            </label>
            <input
              type="text"
              name="quantity"
              value={formData.quantity}
              onChange={handleInputChange}
              placeholder="e.g., 1 item, 5 bags, large appliance"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Notes
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              rows={3}
              placeholder="Any special instructions or additional information..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            Submit Pickup Request
          </button>
        </form>
      )}

      {/* Marketplace/Donate Actions */}
      {(formData.actionType === 'marketplace' || formData.actionType === 'donate') && (
        <div className="text-center space-y-4">
          <div className="text-4xl">
            {formData.actionType === 'marketplace' ? '🛒' : '❤️'}
          </div>
          <p className="text-gray-600">
            {formData.actionType === 'marketplace' 
              ? 'This feature will be available soon! You can list items for sale or rent.'
              : 'This feature will be available soon! You can donate items to local charities.'
            }
          </p>
          <button
            onClick={() => setFormData({...formData, actionType: 'pickup'})}
            className="text-green-600 hover:text-green-700"
          >
            ← Back to Pickup Request
          </button>
        </div>
      )}
    </div>
  );
};

export default PickupRequest;