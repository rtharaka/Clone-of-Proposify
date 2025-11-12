import React from 'react';

const ClientDetails = ({ client }) => {
  if (!client) {
    return <div className="flex items-center justify-center h-full">Select a client to see details</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">{client.name}</h1>
      <p className="text-gray-500">{client.company_name}</p>

      <div className="mt-10">
        <h2 className="text-2xl font-bold">Contact</h2>
        <div className="p-4 grid grid-cols-[20%_1fr] gap-x-6">
          <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#dbdfe6] py-5">
            <p className="text-[#616f89]">Name</p>
            <p>{client.name}</p>
          </div>
          <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#dbdfe6] py-5">
            <p className="text-[#616f89]">Email</p>
            <p>{client.email}</p>
          </div>
          <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#dbdfe6] py-5">
            <p className="text-[#616f89]">Phone</p>
            <p>{client.phone}</p>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold">Company</h2>
        <div className="p-4 grid grid-cols-[20%_1fr] gap-x-6">
          <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#dbdfe6] py-5">
            <p className="text-[#616f89]">Company Name</p>
            <p>{client.company_name}</p>
          </div>
          <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#dbdfe6] py-5">
            <p className="text-[#616f89]">Website</p>
            <p>{client.website}</p>
          </div>
          <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#dbdfe6] py-5">
            <p className="text-[#616f89]">Address</p>
            <p>{client.address}</p>
          </div>
        </div>
      </div>

      <div className="mt-10">
          <h2 className="text-2xl font-bold">Notes</h2>
          <p className="mt-4">{client.notes}</p>
      </div>

    </div>
  );
};

export default ClientDetails;
