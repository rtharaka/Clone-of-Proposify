import React, { useState } from 'react';
import Header from '../../../components/Header/Header';
import Button from '../../../components/Button';
import Input from '../../../components/Input';
import SettingsNav from './components/SettingsNav';

const SettingsPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    job_title: '',
    company: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Updating profile:', formData);
  };

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <div className="flex flex-1">
        <div className="w-80 border-r p-4">
            <SettingsNav />
        </div>
        <div className="flex-1 p-10">
          <h1 className="text-3xl font-bold">Settings</h1>
          <div className="mt-6">
            <h2 className="text-2xl font-bold">Profile</h2>
            <form onSubmit={handleSubmit} className="mt-4 max-w-md">
              <div className="grid grid-cols-1 gap-6">
                <Input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
                <Input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
                <Input name="job_title" placeholder="Job Title" value={formData.job_title} onChange={handleChange} />
                <Input name="company" placeholder="Company" value={formData.company} onChange={handleChange} />
              </div>
              <div className="mt-6">
                <Button type="submit" className="bg-blue-600 text-white">Update Profile</Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
