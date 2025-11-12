import React, { useState, useEffect } from 'react';
import Header from '../../components/Header/Header';
import Button from '../../components/Button';

const DashboardPage = () => {
  const [proposals, setProposals] = useState([]);

  useEffect(() => {
    console.log('Fetching proposals...');
    const fetchProposals = async () => {
      const mockProposals = [
        { id: 1, name: 'Proposal for Marketing Services', client: 'Acme Corp', status: 'Draft', value: '$10,000', created: '2023-08-15' },
        { id: 2, name: 'Software Development Proposal', client: 'Tech Solutions Inc.', status: 'Sent', value: '$15,000', created: '2023-08-10' },
      ];
      console.log('Proposals fetched:', mockProposals);
      setProposals(mockProposals);
    };

    fetchProposals();
  }, []);

  console.log('Rendering DashboardPage with proposals:', proposals);

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <div className="px-40 flex flex-1 justify-center py-5">
        <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
          <div className="flex flex-wrap justify-between gap-3 p-4">
            <p className="text-[#111318] tracking-light text-[32px] font-bold leading-tight min-w-72">Dashboard</p>
            <Button className="bg-[#f0f2f4] text-[#111318]">New Proposal</Button>
          </div>
          <div className="flex flex-wrap gap-4 p-4">
            <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 border border-[#dbdfe6]">
              <p className="text-[#111318]">Proposal Status</p>
              <p className="text-[#111318] text-2xl font-bold">Draft</p>
            </div>
            <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 border border-[#dbdfe6]">
              <p className="text-[#111318]">Value of Proposals</p>
              <p className="text-[#111318] text-2xl font-bold">$25,000</p>
            </div>
            <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 border border-[#dbdfe6]">
              <p className="text-[#111318]">Recent Activity</p>
              <p className="text-[#111318] text-2xl font-bold">2 days ago</p>
            </div>
          </div>
          <h2 className="text-[#111318] text-2xl font-bold px-4 pt-5 pb-3">Recent Proposals</h2>
          <div className="px-4 py-3">
            <div className="flex overflow-hidden rounded-lg border border-[#dbdfe6]">
              <table className="flex-1">
                <thead>
                  <tr className="bg-white">
                    <th className="px-4 py-3 text-left">Proposal Name</th>
                    <th className="px-4 py-3 text-left">Client</th>
                    <th className="px-4 py-3 text-left">Status</th>
                    <th className="px-4 py-3 text-left">Value</th>
                    <th className="px-4 py-3 text-left">Date Created</th>
                  </tr>
                </thead>
                <tbody>
                  {proposals.map(proposal => (
                    <tr key={proposal.id} className="border-t">
                      <td className="px-4 py-2">{proposal.name}</td>
                      <td className="px-4 py-2">{proposal.client}</td>
                      <td className="px-4 py-2">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          proposal.status === 'Draft' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                        }`}>
                          {proposal.status}
                        </span>
                      </td>
                      <td className="px-4 py-2">{proposal.value}</td>
                      <td className="px-4 py-2">{proposal.created}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
