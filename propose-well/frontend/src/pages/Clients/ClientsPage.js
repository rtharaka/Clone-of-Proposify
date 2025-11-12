import React, { useState, useEffect } from 'react';
import Header from '../../components/Header/Header';
import ClientDetails from './components/ClientDetails';
import ClientForm from './components/ClientForm/ClientForm';
import Button from '../../components/Button';

const ClientsPage = () => {
  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingClient, setEditingClient] = useState(null);

  const fetchClients = async () => {
    try {
      // For now, we will mock the functionality of the API
      const mockClients = [
        { id: 1, name: 'Emily Carter', company_name: 'Acme Corp', email: 'emily@acme.com', phone: '123-456-7890', website: 'acme.com', address: '123 Main St', notes: 'Notes about Emily' },
        { id: 2, name: 'David Lee', company_name: 'Tech Solutions Inc.', email: 'david@tech.com', phone: '987-654-3210', website: 'tech.com', address: '456 Oak Ave', notes: 'Notes about David' },
      ];
      setClients(mockClients);
      if (mockClients.length > 0) {
        setSelectedClient(mockClients[0]);
      }
    } catch (error) {
      console.error('Error fetching clients:', error);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleSaveClient = async (clientData) => {
    const url = editingClient ? `/clients/${editingClient.id}` : '/clients';
    const method = editingClient ? 'PUT' : 'POST';

    try {
      // Mock API call
      console.log('Saving client:', clientData);
      setIsFormOpen(false);
      setEditingClient(null);
      fetchClients();
    } catch (error) {
      console.error('Error saving client:', error);
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <div className="w-80 border-r overflow-y-auto">
          <div className="p-4">
            <Button onClick={() => { setEditingClient(null); setIsFormOpen(true); }} className="w-full bg-blue-600 text-white">New Client</Button>
          </div>
          <ul>
            {clients.map(client => (
              <li key={client.id} onClick={() => setSelectedClient(client)} className={`flex items-center gap-4 px-4 py-3 cursor-pointer ${selectedClient?.id === client.id ? 'bg-gray-100' : ''}`}>
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-12 w-12" style={{backgroundImage: 'url("https://avatar.iran.liara.run/public")'}}></div>
                <div>
                  <p className="font-medium">{client.name}</p>
                  <p className="text-sm text-gray-500">{client.company_name}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex-1 p-10 overflow-y-auto">
          {isFormOpen ? (
            <ClientForm client={editingClient} onSave={handleSaveClient} onCancel={() => { setIsFormOpen(false); setEditingClient(null); }} />
          ) : (
            <>
              <ClientDetails client={selectedClient} />
              {selectedClient && (
                <div className="mt-6">
                  <Button onClick={() => { setEditingClient(selectedClient); setIsFormOpen(true); }} className="bg-gray-200 text-gray-800">Edit Client</Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClientsPage;
