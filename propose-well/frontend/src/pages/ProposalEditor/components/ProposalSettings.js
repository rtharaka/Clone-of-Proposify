import React from 'react';

const ProposalSettings = () => {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Proposal Settings</h2>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Proposal Title</label>
        <input
          type="text"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Client</label>
        <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50">
          <option>Select a client</option>
          <option>Acme Corp</option>
          <option>Tech Solutions Inc.</option>
        </select>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Template</label>
        <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50">
          <option>Select a template</option>
          <option>Consulting Proposal</option>
          <option>Marketing Strategy Proposal</option>
        </select>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Theme</label>
        <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50">
          <option>Select a theme</option>
          <option>Modern</option>
          <option>Classic</option>
        </select>
      </div>

      <h2 className="text-2xl font-bold mt-8 mb-4">Sections</h2>
      <ul>
        <li className="p-2 border-b cursor-pointer">Introduction</li>
        <li className="p-2 border-b cursor-pointer">Services Offered</li>
        <li className="p-2 border-b cursor-pointer">Pricing</li>
      </ul>
    </div>
  );
};

export default ProposalSettings;
