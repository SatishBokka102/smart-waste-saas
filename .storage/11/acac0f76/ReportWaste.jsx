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

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-center space-x-4">
          {[1, 2, 3].map((stepNum) => (
            <div key={stepNum} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium ${
                step >= stepNum 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {stepNum}
              </div>
              {stepNum < 3 && (
                <div className={`w-16 h-1 mx-2 ${
                  step > stepNum ? 'bg-green-600' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-4">
          <div className="text-center">
            <div className="text-sm text-gray-600">
              {step === 1 && 'Upload & Classify'}
              {step === 2 && 'Request Pickup'}
              {step === 3 && 'Complete'}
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
            <div className="text-6xl">✅</div>
            <h2 className="text-2xl font-bold text-gray-900">Request Submitted!</h2>
            <p className="text-gray-600 max-w-md mx-auto">
              Your waste pickup request has been submitted successfully. 
              You'll receive a notification when a collection truck is assigned.
            </p>
            
            <div className="bg-green-50 p-4 rounded-lg max-w-md mx-auto">
              <div className="flex items-center justify-center space-x-2 text-green-700">
                <span>🌱</span>
                <span className="font-medium">+10 Eco Points Earned!</span>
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