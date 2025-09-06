import React, { useState } from 'react';
import WasteUpload from './WasteUpload';
import PickupRequest from './PickupRequest';

const ReportWaste = ({ user }) => {
  const [step, setStep] = useState(1);
  const [classificationResult, setClassificationResult] = useState(null);
  const [uploadedImage, setUploadedImage] = useState(null);

  const handleClassificationComplete = (result, imageUrl) => {
    setClassificationResult(result);
    setUploadedImage(imageUrl);
    setStep(2);
  };

  const handlePickupComplete = () => {
    setStep(3);
  };

  const resetFlow = () => {
    setStep(1);
    setClassificationResult(null);
    setUploadedImage(null);
  };

  const getSuccessMessage = () => {
    if (classificationResult?.actionType === 'free') {
      return {
        title: 'Free Item Listed!',
        message: 'Your item has been added to the community free section. Neighbors can now claim it!',
        icon: '🎁'
      };
    } else if (classificationResult?.scheduling) {
      return {
        title: 'Pickup Auto-Scheduled!',
        message: 'Your waste pickup has been automatically scheduled using AI optimization.',
        icon: '🤖'
      };
    } else {
      return {
        title: 'Request Submitted!',
        message: 'Your waste pickup request has been submitted successfully.',
        icon: '✅'
      };
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Enhanced Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-center space-x-4">
          {[
            { num: 1, label: 'AI Analysis', icon: '🤖' },
            { num: 2, label: 'Choose Action', icon: '🎯' },
            { num: 3, label: 'Complete', icon: '✅' }
          ].map((stepInfo) => (
            <div key={stepInfo.num} className="flex items-center">
              <div className={`w-12 h-12 rounded-full flex flex-col items-center justify-center font-medium transition-colors ${
                step >= stepInfo.num 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-200 text-gray-600'
              }`}>
                <div className="text-lg">{step >= stepInfo.num ? stepInfo.icon : stepInfo.num}</div>
              </div>
              {stepInfo.num < 3 && (
                <div className={`w-16 h-1 mx-2 transition-colors ${
                  step > stepInfo.num ? 'bg-green-600' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-4">
          <div className="text-center">
            <div className="text-sm text-gray-600">
              {step === 1 && 'Upload & AI Classification'}
              {step === 2 && 'Choose Your Action'}
              {step === 3 && 'Process Complete'}
            </div>
          </div>
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        {step === 1 && (
          <WasteUpload 
            onClassificationComplete={handleClassificationComplete}
            user={user}
          />
        )}

        {step === 2 && (
          <PickupRequest 
            classificationResult={classificationResult}
            uploadedImage={uploadedImage}
            onComplete={handlePickupComplete}
            user={user}
          />
        )}

        {step === 3 && (
          <div className="text-center space-y-6">
            <div className="text-6xl">{getSuccessMessage().icon}</div>
            <h2 className="text-2xl font-bold text-gray-900">{getSuccessMessage().title}</h2>
            <p className="text-gray-600 max-w-md mx-auto">
              {getSuccessMessage().message}
            </p>
            
            {/* Enhanced Success Details */}
            <div className="bg-green-50 p-6 rounded-lg max-w-md mx-auto">
              <div className="space-y-3">
                <div className="flex items-center justify-center space-x-2 text-green-700">
                  <span>🌱</span>
                  <span className="font-medium">+{classificationResult?.ecoImpact?.pointsEarned || 10} Eco Points Earned!</span>
                </div>
                
                {classificationResult?.scheduling && (
                  <div className="space-y-2 text-sm text-green-800">
                    <div className="font-medium">📅 Scheduled Details:</div>
                    <div>Date: {new Date(classificationResult.scheduling.scheduledDate).toLocaleDateString()}</div>
                    <div>Time: {classificationResult.scheduling.scheduledTime}</div>
                    <div>Truck: {classificationResult.scheduling.truckId}</div>
                    <div>Tracking: {classificationResult.scheduling.trackingId}</div>
                  </div>
                )}

                <div className="text-sm text-green-800">
                  Environmental Impact: {classificationResult?.ecoImpact?.co2Saved || '0.5 kg'} CO₂ saved
                </div>
              </div>
            </div>

            <div className="flex justify-center space-x-4">
              <button
                onClick={resetFlow}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                Report Another Item
              </button>
              <button
                onClick={() => window.location.reload()}
                className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportWaste;