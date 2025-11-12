import React from 'react';

const DashboardPage = () => {
  return (
    <div className="px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <div className="flex flex-wrap justify-between gap-3 p-4">
          <p className="text-[#111318] tracking-light text-[32px] font-bold leading-tight min-w-72">Dashboard</p>
          <button
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-4 bg-[#f0f2f4] text-[#111318] text-sm font-medium leading-normal"
          >
            <span className="truncate">New Proposal</span>
          </button>
        </div>
        <div className="flex flex-wrap gap-4 p-4">
          <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 border border-[#dbdfe6]">
            <p className="text-[#111318] text-base font-medium leading-normal">Proposal Status</p>
            <p className="text-[#111318] tracking-light text-2xl font-bold leading-tight">Draft</p>
          </div>
          <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 border border-[#dbdfe6]">
            <p className="text-[#111318] text-base font-medium leading-normal">Value of Proposals</p>
            <p className="text-[#111318] tracking-light text-2xl font-bold leading-tight">$25,000</p>
          </div>
          <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 border border-[#dbdfe6]">
            <p className="text-[#111318] text-base font-medium leading-normal">Recent Activity</p>
            <p className="text-[#111318] tracking-light text-2xl font-bold leading-tight">2 days ago</p>
          </div>
        </div>
        <h2 className="text-[#111318] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Quick Actions</h2>
        <div className="flex justify-stretch">
          <div className="flex flex-1 gap-3 flex-wrap px-4 py-3 justify-start">
            <button
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#135bec] text-white text-sm font-bold leading-normal tracking-[0.015em]"
            >
              <span className="truncate">Create New Proposal</span>
            </button>
            <button
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#f0f2f4] text-[#111318] text-sm font-bold leading-normal tracking-[0.015em]"
            >
              <span className="truncate">View Templates</span>
            </button>
          </div>
        </div>
        <h2 className="text-[#111318] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Recent Proposals</h2>
        <div className="px-4 py-3 @container">
              <div className="flex overflow-hidden rounded-lg border border-[#dbdfe6] bg-white">
                <table className="flex-1">
                  <thead>
                    <tr className="bg-white">
                      <th className="table-4d10f88c-7170-4f7c-9e42-005a25f6b7bf-column-120 px-4 py-3 text-left text-[#111318] w-[400px] text-sm font-medium leading-normal">
                        Proposal Name
                      </th>
                      <th className="table-4d10f88c-7170-4f7c-9e42-005a25f6b7bf-column-240 px-4 py-3 text-left text-[#111318] w-[400px] text-sm font-medium leading-normal">Client</th>
                      <th className="table-4d10f88c-7170-4f7c-9e42-005a25f6b7bf-column-360 px-4 py-3 text-left text-[#111318] w-60 text-sm font-medium leading-normal">Status</th>
                      <th className="table-4d10f88c-7170-4f7c-9e42-005a25f6b7bf-column-480 px-4 py-3 text-left text-[#111318] w-[400px] text-sm font-medium leading-normal">Value</th>
                      <th className="table-4d10f88c-7170-4f7c-9e42-005a25f6b7bf-column-600 px-4 py-3 text-left text-[#111318] w-[400px] text-sm font-medium leading-normal">
                        Date Created
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-t-[#dbdfe6]">
                      <td className="table-4d10f88c-7170-4f7c-9e42-005a25f6b7bf-column-120 h-[72px] px-4 py-2 w-[400px] text-[#111318] text-sm font-normal leading-normal">
                        Proposal for Marketing Services
                      </td>
                      <td className="table-4d10f88c-7170-4f7c-9e42-005a25f6b7bf-column-240 h-[72px] px-4 py-2 w-[400px] text-[#616f89] text-sm font-normal leading-normal">
                        Acme Corp
                      </td>
                      <td className="table-4d10f88c-7170-4f7c-9e42-005a25f6b7bf-column-360 h-[72px] px-4 py-2 w-60 text-sm font-normal leading-normal">
                        <button
                          className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-4 bg-[#f0f2f4] text-[#111318] text-sm font-medium leading-normal w-full"
                        >
                          <span className="truncate">Draft</span>
                        </button>
                      </td>
                      <td className="table-4d10f88c-7170-4f7c-9e42-005a25f6b7bf-column-480 h-[72px] px-4 py-2 w-[400px] text-[#616f89] text-sm font-normal leading-normal">$10,000</td>
                      <td className="table-4d10f88c-7170-4f7c-9e42-005a25f6b7bf-column-600 h-[72px] px-4 py-2 w-[400px] text-[#616f89] text-sm font-normal leading-normal">
                        2023-08-15
                      </td>
                    </tr>
                    </tbody>
                    </table>
                    </div>
                    </div>
      </div>
    </div>
  );
};

export default DashboardPage;
