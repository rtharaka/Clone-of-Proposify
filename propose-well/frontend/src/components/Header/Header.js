import React from 'react';
import Logo from './assets/Logo';

const Header = () => {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#f0f2f4] px-10 py-3">
      <div className="flex items-center gap-8">
        <Logo />
        <div className="flex items-center gap-9">
          <a className="text-[#111318] text-sm font-medium leading-normal" href="#">Dashboard</a>
          <a className="text-[#111318] text-sm font-medium leading-normal" href="#">Proposals</a>
          <a className="text-[#111318] text-sm font-medium leading-normal" href="#">Clients</a>
          <a className="text-[#111318] text-sm font-medium leading-normal" href="#">Templates</a>
          <a className="text-[#111318] text-sm font-medium leading-normal" href="#">Content Library</a>
          <a className="text-[#111318] text-sm font-medium leading-normal" href="#">Reports</a>
        </div>
      </div>
      <div className="flex flex-1 justify-end gap-8">
        <label className="flex flex-col min-w-40 !h-10 max-w-64">
          <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
            <div
              className="text-[#616f89] flex border-none bg-[#f0f2f4] items-center justify-center pl-4 rounded-l-lg border-r-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                <path
                  d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"
                ></path>
              </svg>
            </div>
            <input
              placeholder="Search"
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111318] focus:outline-0 focus:ring-0 border-none bg-[#f0f2f4] focus:border-none h-full placeholder:text-[#616f89] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
              value=""
            />
          </div>
        </label>
        <button
          className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-[#f0f2f4] text-[#111318] gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5"
        >
          <div className="text-[#111318]">
            <svg xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" fill="currentColor" viewBox="0 0 256 256">
              <path
                d="M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z"
              ></path>
            </svg>
          </div>
        </button>
        <div
          className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
          style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDkA64mHbEoKtkZqqNljnJzNzS_1KK1DcuwDdeDaPGSCo2IV4Y6UQ_dy30jiH-b2MbtBoi8E9gUnkzPbTlZaKrW_T6ZtnBl8uDaiq6Jp6ppnWU9VcERGJG-B3EyoHLAHt8Uu1rik7fjK8UW6yILCQJLb9PSIpK2FQ-ns-dBXREPxml05NpgRfWDYccf8egdgdHHekf-jn_ge7LZx7bC6g9kT9CcBF3s0Ir1JUKZCQMR8pR3MmcK0KIKj0hza5GmX9iVDcdhYCzEGf-6")'}}
        ></div>
      </div>
    </header>
  );
};

export default Header;
