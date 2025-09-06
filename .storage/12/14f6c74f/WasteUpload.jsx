import React, { useState, useRef } from 'react';

const WasteUpload = ({ onClassificationComplete, user }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  // Mock AI classification - in real app, this would call Hugging Face API
  const mockClassifyImage = async (file) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const categories = [
      { type: 'Recyclable', items: ['plastic bottle', 'aluminum can', 'glass jar', 'cardboard box'] },
      { type: 'Reusable', items: ['book', 'electronics', 'furniture', 'clothing'] },
      { type: 'Organic Waste', items: ['food scraps', 'garden waste', 'paper towel'] },
      { type: 'Hazardous', items: ['battery', 'paint can', 'chemical container'] }
    ];

    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const randomItem = randomCategory.items[Math.floor(Math.random() * randomCategory.items.length)];
    
    return {
      category: randomCategory.type,
      item: randomItem,
      confidence: (Math.random() * 0.3 + 0.7).toFixed(2), // 0.70 - 1.00
      recommendations: getRecommendations(randomCategory.type),
      ecoImpact: getEcoImpact(randomCategory.type)
    };
  };

  const getRecommendations = (category) => {
    const recommendations = {
      'Recyclable': [
        'Clean the item before disposal',
        'Remove any labels or caps',
        'Place in designated recycling bin'
      ],
      'Reusable': [
        'Consider selling or donating',
        'List on our marketplace',
        'Check for repair options'
      ],
      'Organic Waste': [
        'Compost if possible',
        'Use for garden fertilizer',
        'Separate from other waste'
      ],
      'Hazardous': [
        'Take to special disposal center',
        'Do not put in regular trash',
        'Handle with care'
      ]
    };
    return recommendations[category] || [];
  };

  const getEcoImpact = (category) => {
    const impacts = {
      'Recyclable': { co2Saved: '0.5 kg', pointsEarned: 10 },
      'Reusable': { co2Saved: '2.1 kg', pointsEarned: 25 },
      'Organic Waste': { co2Saved: '0.3 kg', pointsEarned: 5 },
      'Hazardous': { co2Saved: '1.2 kg', pointsEarned: 15 }
    };
    return impacts[category] || { co2Saved: '0.1 kg', pointsEarned: 5 };
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = async (file) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target.result);
    reader.readAsDataURL(file);

    // Start classification
    setUploading(true);
    try {
      const result = await mockClassifyImage(file);
      onClassificationComplete(result, URL.createObjectURL(file));
    } catch (error) {
      console.error('Classification failed:', error);
      alert('Classification failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Upload Waste Item</h2>
        <p className="text-gray-600">
          Take a photo or upload an image of your waste item for AI-powered classification
        </p>
      </div>

      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
          dragActive 
            ? 'border-green-500 bg-green-50' 
            : 'border-gray-300 hover:border-green-400'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {uploading ? (
          <div className="space-y-4">
            <div className="animate-spin w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full mx-auto"></div>
            <div className="text-lg font-medium text-gray-900">Analyzing image...</div>
            <div className="text-sm text-gray-600">Our AI is classifying your waste item</div>
          </div>
        ) : imagePreview ? (
          <div className="space-y-4">
            <img 
              src={imagePreview} 
              alt="Preview" 
              className="max-w-xs max-h-64 mx-auto rounded-lg shadow-md"
            />
            <div className="text-sm text-gray-600">Image uploaded successfully</div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-6xl">📸</div>
            <div>
              <div className="text-lg font-medium text-gray-900 mb-2">
                Drop your image here, or click to browse
              </div>
              <div className="text-sm text-gray-600">
                Supports JPG, PNG, GIF up to 10MB
              </div>
            </div>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Choose File
            </button>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileInput}
          className="hidden"
        />
      </div>

      {/* Tips */}
      <div className="bg-blue-50 rounded-lg p-4">
        <h3 className="font-medium text-blue-900 mb-2">📝 Tips for better classification:</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Ensure good lighting and clear visibility</li>
          <li>• Include any labels or text on the item</li>
          <li>• Take the photo from multiple angles if needed</li>
          <li>• Remove any background clutter</li>
        </ul>
      </div>
    </div>
  );
};

export default WasteUpload;