import { createFileRoute } from '@tanstack/react-router'
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle, Car, User, FileText } from 'lucide-react';

export const Route = createFileRoute('/(auth)/driver-registration/')({
  component: RegisterPage,
})

const Modal = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800">Notification</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <XCircle size={24} />
          </button>
        </div>
        <p className="text-gray-700 mb-6">{message}</p>
        <div className="flex justify-end">
          <button onClick={onClose} className="px-4 py-2 bg-yellow-500 text-white font-semibold rounded-md hover:bg-yellow-600">
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

function RegisterPage() {
 const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    companyName: '',
    regIdNumber: '',
    vehicleType: '',
    vehicleMake: '',
    vehicleModel: '',
    vehicleColor: '',
    vinNumber: '',
    firstName: '',
    lastName: '',
    email: '',
    mobileNumber: '',
    password: '',
    idPassport: null,
    driversLicense: null,
    prdp: null,
    proofOfResidence: null,
    vehicleRegistration: null,
    vehicleLicenseDisk: null,
    roadworthyCertificate: null,
    companyRegistration: null,
  });
  const [modalMessage, setModalMessage] = useState('');

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const nextStep = () => {
    let isValid = true;
    const currentStepFields = {
      1: ['companyName', 'regIdNumber', 'vehicleType', 'vehicleMake', 'vehicleModel', 'vehicleColor', 'vinNumber'],
      2: ['firstName', 'lastName', 'email', 'mobileNumber', 'password'],
      3: ['idPassport', 'driversLicense', 'prdp', 'proofOfResidence', 'vehicleRegistration', 'vehicleLicenseDisk', 'roadworthyCertificate', 'companyRegistration'],
    };

    const missingFields = currentStepFields[step].filter(field => {
      const value = formData[field];
      return !value || (value instanceof File && value.size === 0);
    });

    if (missingFields.length > 0) {
      isValid = false;
      const fieldNames = missingFields.map(field => field.replace(/([A-Z])/g, ' $1').toLowerCase()).join(', ');
      setModalMessage(`Please fill in all the required fields: ${fieldNames}.`);
    }
    
    if (isValid) {
      setStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting form data:", formData);
    setModalMessage('Registration Complete! Check the console for the data.');
    // Here you would typically send `formData` to your backend API
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="flex items-center justify-center gap-2 text-3xl font-bold mb-6 text-center text-yellow-700">
                <Car className="text-yellow-500" />
                Company & Vehicle Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Company Name or Full Names</label>
                <input type="text" name="companyName" value={formData.companyName} onChange={handleChange} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 bg-gray-50 p-2.5 transition-colors" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Registration Number or ID Number</label>
                <input type="text" name="regIdNumber" value={formData.regIdNumber} onChange={handleChange} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 bg-gray-50 p-2.5 transition-colors" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Vehicle Type</label>
                <input type="text" name="vehicleType" value={formData.vehicleType} onChange={handleChange} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 bg-gray-50 p-2.5 transition-colors" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Vehicle Make</label>
                <input type="text" name="vehicleMake" value={formData.vehicleMake} onChange={handleChange} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 bg-gray-50 p-2.5 transition-colors" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Vehicle Model</label>
                <input type="text" name="vehicleModel" value={formData.vehicleModel} onChange={handleChange} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 bg-gray-50 p-2.5 transition-colors" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Vehicle Color</label>
                <input type="text" name="vehicleColor" value={formData.vehicleColor} onChange={handleChange} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 bg-gray-50 p-2.5 transition-colors" required />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">VIN Number</label>
                <input type="text" name="vinNumber" value={formData.vinNumber} onChange={handleChange} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 bg-gray-50 p-2.5 transition-colors" required />
              </div>
            </div>
            <div className="flex justify-end pt-8">
              <button onClick={nextStep} className="inline-flex items-center px-8 py-3 bg-yellow-500 text-white font-semibold rounded-full shadow-lg hover:bg-yellow-600 transition duration-300 transform hover:scale-105">
                Next <ChevronRight className="ml-2" size={20} />
              </button>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="flex items-center justify-center gap-2 text-3xl font-bold mb-6 text-center text-yellow-700">
                <User className="text-yellow-500" />
                User Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">First Name</label>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 bg-gray-50 p-2.5 transition-colors" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Last Name</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 bg-gray-50 p-2.5 transition-colors" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 bg-gray-50 p-2.5 transition-colors" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Mobile Number</label>
                <input type="tel" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 bg-gray-50 p-2.5 transition-colors" required />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500 bg-gray-50 p-2.5 transition-colors" required />
              </div>
            </div>
            <div className="flex justify-between pt-8">
              <button onClick={prevStep} className="inline-flex items-center px-6 py-3 border border-yellow-500 text-yellow-500 font-semibold rounded-full hover:bg-yellow-50 transition duration-300 transform hover:scale-105">
                <ChevronLeft className="mr-2" size={20} /> Previous
              </button>
              <button onClick={nextStep} className="inline-flex items-center px-8 py-3 bg-yellow-500 text-white font-semibold rounded-full shadow-lg hover:bg-yellow-600 transition duration-300 transform hover:scale-105">
                Next <ChevronRight className="ml-2" size={20} />
              </button>
            </div>
          </div>
        );
      case 3:
        return (
          <form className="space-y-6" onSubmit={handleSubmit}>
            <h2 className="flex items-center justify-center gap-2 text-3xl font-bold mb-6 text-center text-yellow-700">
                <FileText className="text-yellow-500" />
                Supporting Documents
            </h2>
            <p className="mb-6 text-sm text-gray-600 text-center">Please upload a clear copy of each required document.</p>
            <div>
              <label className="block text-sm font-medium text-gray-700">Certified Copy of ID / Passport</label>
              <input type="file" name="idPassport" onChange={handleChange} className="mt-1 block w-full text-yellow-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-100 file:text-yellow-700 hover:file:bg-yellow-200" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Valid Driver’s License</label>
              <input type="file" name="driversLicense" onChange={handleChange} className="mt-1 block w-full text-yellow-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-100 file:text-yellow-700 hover:file:bg-yellow-200" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Professional Driving Permit (PrDP)</label>
              <input type="file" name="prdp" onChange={handleChange} className="mt-1 block w-full text-yellow-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-100 file:text-yellow-700 hover:file:bg-yellow-200" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Proof of Residence</label>
              <input type="file" name="proofOfResidence" onChange={handleChange} className="mt-1 block w-full text-yellow-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-100 file:text-yellow-700 hover:file:bg-yellow-200" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Vehicle Registration Certificate (Logbook)</label>
              <input type="file" name="vehicleRegistration" onChange={handleChange} className="mt-1 block w-full text-yellow-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-100 file:text-yellow-700 hover:file:bg-yellow-200" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Vehicle License Disk (Up-to-date)</label>
              <input type="file" name="vehicleLicenseDisk" onChange={handleChange} className="mt-1 block w-full text-yellow-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-100 file:text-yellow-700 hover:file:bg-yellow-200" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Vehicle Roadworthy Certificate</label>
              <input type="file" name="roadworthyCertificate" onChange={handleChange} className="mt-1 block w-full text-yellow-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-100 file:text-yellow-700 hover:file:bg-yellow-200" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Company Registration Documents (CIPC)</label>
              <input type="file" name="companyRegistration" onChange={handleChange} className="mt-1 block w-full text-yellow-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-100 file:text-yellow-700 hover:file:bg-yellow-200" required />
            </div>
            <div className="flex justify-between pt-8">
              <button type="button" onClick={prevStep} className="inline-flex items-center px-6 py-3 border border-yellow-500 text-yellow-500 font-semibold rounded-full hover:bg-yellow-50 transition duration-300 transform hover:scale-105">
                <ChevronLeft className="mr-2" size={20} /> Previous
              </button>
              <button type="submit" className="inline-flex items-center px-8 py-3 bg-yellow-500 text-white font-semibold rounded-full shadow-lg hover:bg-yellow-600 transition duration-300 transform hover:scale-105">
                Submit <CheckCircle className="ml-2" size={20} />
              </button>
            </div>
          </form>
        );
      default:
        return null;
    }
  };

  const progress = (step / 3) * 100;

  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white shadow-2xl rounded-3xl p-8 md:p-12">
        
        {/* Progress Bar */}
        <div className="mb-10">
          <div className="flex justify-between font-semibold text-sm mb-2 text-gray-600">
            <span>Step {step} of 3</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-yellow-500 transition-all duration-500 ease-in-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
        
        {renderStep()}

      </div>
      <Modal message={modalMessage} onClose={() => setModalMessage('')} />
    </div>
  );
}
