import React, { useState, useEffect } from 'react';
import Button from '../../../components/Button';
import Input from '../../../components/Input';

const ClientForm = ({ client, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    company_name: '',
    email: '',
    phone: '',
    website: '',
    address: '',
    notes: '',
  });

  useEffect(() => {
    if (client) {
      setFormData(client);
    }
  }, [client]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-2xl font-bold mb-6">{client ? 'Edit Client' : 'Create Client'}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
        <Input name="company_name" placeholder="Company Name" value={formData.company_name} onChange={handleChange} />
        <Input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <Input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
        <Input name="website" placeholder="Website" value={formData.website} onChange={handleChange} />
        <Input name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
      </div>
      <div className="mt-6">
        <textarea
          name="notes"
          placeholder="Notes"
          value={formData.notes}
          onChange={handleChange}
          className="form-input w-full min-h-36"
        />
      </div>
      <div className="flex justify-end gap-4 mt-6">
        <Button onClick={onCancel} className="bg-gray-200 text-gray-800">Cancel</Button>
        <Button type="submit" className="bg-blue-600 text-white">Save</Button>
      </div>
    </form>
  );
};

export default ClientForm;
