import React from 'react';

const SettingsNav = () => {
    return (
        <div className="flex flex-col gap-4">
        <div className="flex gap-3">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
            style={{backgroundImage: 'url("https://avatar.iran.liara.run/public")'}}
          ></div>
          <h1 className="text-[#111318] text-base font-medium leading-normal">Acme Co</h1>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3 px-3 py-2">
            <p className="text-[#111318] text-sm font-medium leading-normal">Dashboard</p>
          </div>
          <div className="flex items-center gap-3 px-3 py-2">
            <p className="text-[#111318] text-sm font-medium leading-normal">Proposals</p>
          </div>
          <div className="flex items-center gap-3 px-3 py-2">
            <p className="text-[#111318] text-sm font-medium leading-normal">Content Library</p>
          </div>
          <div className="flex items-center gap-3 px-3 py-2">
            <p className="text-[#111318] text-sm font-medium leading-normal">Clients</p>
          </div>
          <div className="flex items-center gap-3 px-3 py-2">
            <p className="text-[#111318] text-sm font-medium leading-normal">Reports</p>
          </div>
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#f0f2f4]">
            <p className="text-[#111318] text-sm font-medium leading-normal">Settings</p>
          </div>
        </div>
      </div>
    )
}

export default SettingsNav;
