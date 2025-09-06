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
    actionType: 'pickup', // pickup, marketplace, donate, free
    autoSchedule: true,
    urgency: 'normal'
  });

  const [schedulingResult, setSchedulingResult] = useState(null);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const autoSchedulePickup = (requestData) => {
    // Simulate intelligent scheduling algorithm
    const currentDate = new Date();
    const availableSlots = [];
    
    // Generate next 7 days of available slots
    for (let i = 1; i <= 7; i++) {
      const date = new Date(currentDate);
      date.setDate(currentDate.getDate() + i);
      
      // Skip weekends for regular pickup
      if (date.getDay() !== 0 && date.getDay() !== 6) {
        availableSlots.push({
          date: date.toISOString().split('T')[0],
          timeSlots: ['morning', 'afternoon'],
          truckCapacity: Math.floor(Math.random() * 80) + 20, // 20-100% capacity
          routeOptimized: true
        });
      }
    }

    // Find optimal slot based on location, urgency, and truck capacity
    const optimalSlot = availableSlots.find(slot => slot.truckCapacity < 80) || availableSlots[0];
    
    return {
      scheduledDate: optimalSlot.date,
      scheduledTime: requestData.urgency === 'urgent' ? 'morning' : 'afternoon',
      truckId: `TRK-${Math.floor(Math.random() * 100) + 1}`,
      estimatedArrival: `${optimalSlot.date} ${requestData.urgency === 'urgent' ? '09:00' : '14:00'}`,
      routePosition: Math.floor(Math.random() * 12) + 1,
      driverContact: '+1-555-0123',
      trackingId: `ECO-${Date.now().toString().slice(-6)}`
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Auto-schedule pickup if enabled
    let scheduling = null;
    if (formData.actionType === 'pickup' && formData.autoSchedule) {
      scheduling = autoSchedulePickup(formData);
    }

    const pickupRequest = {
      id: Date.now(),
      userId: user.id,
      classification: classificationResult,
      image: uploadedImage,
      ...formData,
      scheduling: scheduling,
      status: scheduling ? 'scheduled' : 'pending',
      createdAt: new Date().toISOString()
    };

    // Save to localStorage for demo
    const existingRequests = JSON.parse(localStorage.getItem('pickupRequests') || '[]');
    existingRequests.push(pickupRequest);
    localStorage.setItem('pickupRequests', JSON.stringify(existingRequests));

    // Update user eco points
    const currentPoints = user.ecoPoints || 0;
    user.ecoPoints = currentPoints + classificationResult.ecoImpact.pointsEarned;

    // If it's a free item, also add it to free items list
    if (formData.actionType === 'free') {
      const freeItem = {
        id: Date.now(),
        title: `Free ${classificationResult.item}`,
        category: classificationResult.category,
        condition: 'Good', // Could be determined by AI
        location: `${formData.city}, ${formData.zipCode}`,
        image: uploadedImage,
        description: formData.notes || `Free ${classificationResult.item} available for pickup`,
        donor: user.name,
        contactInfo: formData.phoneNumber,
        createdAt: new Date().toISOString(),
        status: 'available'
      };

      const existingFreeItems = JSON.parse(localStorage.getItem('freeItems') || '[]');
      existingFreeItems.push(freeItem);
      localStorage.setItem('freeItems', JSON.stringify(existingFreeItems));
    }

    setSchedulingResult(scheduling);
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
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Enhanced Classification Results</h2>
        <p className="text-gray-600">AI analysis complete - Choose your action</p>
      </div>

      {/* Enhanced Classification Results */}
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
                Confidence: {(classificationResult.confidence * 100).toFixed(1)}%
              </span>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-medium text-gray-900">Detected Item:</h3>
                <p className="text-gray-700 capitalize">{classificationResult.item}</p>
              </div>
              
              {classificationResult.marketValue && (
                <div>
                  <h3 className="font-medium text-gray-900">Estimated Value:</h3>
                  <p className="text-gray-700">
                    ${classificationResult.marketValue.min} - ${classificationResult.marketValue.max}
                  </p>
                </div>
              )}
            </div>

            {classificationResult.materialComposition && (
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Material Composition:</h3>
                <div className="flex flex-wrap gap-2">
                  {classificationResult.materialComposition.map((material, index) => (
                    <span key={index} className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded">
                      {material}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-green-50 p-3 rounded-lg">
              <h3 className="font-medium text-green-900 mb-1">Environmental Impact:</h3>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <span className="text-green-700">🌱 CO₂: {classificationResult.ecoImpact.co2Saved}</span>
                <span className="text-green-700">💧 Water: {classificationResult.ecoImpact.waterSaved}</span>
                <span className="text-green-700">⭐ Points: +{classificationResult.ecoImpact.pointsEarned}</span>
              </div>
            </div>

            {classificationResult.recyclingInstructions && (
              <div className="bg-blue-50 p-3 rounded-lg">
                <h3 className="font-medium text-blue-900 mb-1">Processing Instructions:</h3>
                <p className="text-sm text-blue-800">{classificationResult.recyclingInstructions}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Enhanced Action Selection */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-900">What would you like to do?</h3>
        <div className="grid md:grid-cols-4 gap-4">
          {[
            { value: 'pickup', icon: '🚛', title: 'Auto-Schedule Pickup', desc: 'AI-optimized collection', badge: 'Smart' },
            { value: 'marketplace', icon: '🛒', title: 'List for Sale', desc: 'Earn money from reuse', badge: null },
            { value: 'donate', icon: '❤️', title: 'Donate', desc: 'Give to charity', badge: null },
            { value: 'free', icon: '🎁', title: 'Give Away Free', desc: 'Help your community', badge: 'New' }
          ].map((option) => (
            <label key={option.value} className="cursor-pointer relative">
              <input
                type="radio"
                name="actionType"
                value={option.value}
                checked={formData.actionType === option.value}
                onChange={handleInputChange}
                className="sr-only"
              />
              <div className={`p-4 rounded-lg border-2 transition-colors relative ${
                formData.actionType === option.value 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-gray-200 hover:border-green-300'
              }`}>
                {option.badge && (
                  <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    {option.badge}
                  </span>
                )}
                <div className="text-2xl mb-2">{option.icon}</div>
                <div className="font-medium">{option.title}</div>
                <div className="text-sm text-gray-600">{option.desc}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Pickup Form with Auto-Scheduling */}
      {formData.actionType === 'pickup' && (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Auto-scheduling toggle */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="autoSchedule"
                checked={formData.autoSchedule}
                onChange={(e) => setFormData({...formData, autoSchedule: e.target.checked})}
                className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
              />
              <div>
                <span className="font-medium text-blue-900">🤖 Enable Smart Auto-Scheduling</span>
                <p className="text-sm text-blue-700">AI will find the optimal pickup time and route</p>
              </div>
            </label>
          </div>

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
                Urgency Level
              </label>
              <select
                name="urgency"
                value={formData.urgency}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="normal">Normal (2-3 days)</option>
                <option value="urgent">Urgent (Next day)</option>
                <option value="flexible">Flexible (Within a week)</option>
              </select>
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
              placeholder="Special instructions, access information, or additional details..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            {formData.autoSchedule ? '🤖 Submit & Auto-Schedule' : 'Submit Pickup Request'}
          </button>
        </form>
      )}

      {/* Free Items Form */}
      {formData.actionType === 'free' && (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-medium text-green-900 mb-2">🎁 Give Away for Free</h3>
            <p className="text-sm text-green-800">
              Your item will be listed in our community free section where neighbors can claim it.
              This is perfect for books, furniture, and other items that still have value!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Location (City) *
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                placeholder="e.g., Downtown, Midtown"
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
                Contact Phone *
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
                Item Condition
              </label>
              <select
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="Excellent">Excellent - Like new</option>
                <option value="Good">Good - Minor wear</option>
                <option value="Fair">Fair - Some wear but functional</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description & Pickup Instructions
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              rows={3}
              placeholder="Describe the item and provide pickup instructions (e.g., 'Leave on front porch', 'Ring doorbell', etc.)"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            🎁 List Item for Free
          </button>
        </form>
      )}

      {/* Other Actions */}
      {(formData.actionType === 'marketplace' || formData.actionType === 'donate') && (
        <div className="text-center space-y-4">
          <div className="text-4xl">
            {formData.actionType === 'marketplace' ? '🛒' : '❤️'}
          </div>
          <p className="text-gray-600">
            {formData.actionType === 'marketplace' 
              ? 'Marketplace feature coming soon! You can list items for sale or rent.'
              : 'Donation feature coming soon! You can donate items to local charities.'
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