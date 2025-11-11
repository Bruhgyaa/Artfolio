import React from 'react';
import { Link } from 'react-router-dom';
import collaborations from '../data/collaborations';

const Collaborations = () => {
  return (
    <div className="px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <div className="px-4 py-3">
          <label className="flex flex-col min-w-40 h-12 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
              <div
                className="text-[#ab9db9] flex border-none bg-[#302839] items-center justify-center pl-4 rounded-l-lg border-r-0"
                data-icon="MagnifyingGlass"
                data-size="24px"
                data-weight="regular"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                  <path
                    d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"
                  ></path>
                </svg>
              </div>
              <input
                placeholder="Search"
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#302839] focus:border-none h-full placeholder:text-[#ab9db9] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
                defaultValue=""
              />
            </div>
          </label>
        </div>
        <div className="pb-3">
          <div className="flex border-b border-[#473b54] px-4 gap-8">
            <Link className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-[#ab9db9] pb-[13px] pt-4" to="#">
              <p className="text-[#ab9db9] text-sm font-bold leading-normal tracking-[0.015em]">People</p>
            </Link>
            <Link className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-[#ab9db9] pb-[13px] pt-4" to="#">
              <p className="text-[#ab9db9] text-sm font-bold leading-normal tracking-[0.015em]">Jobs</p>
            </Link>
            <Link className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-[#ab9db9] pb-[13px] pt-4" to="/gigs">
              <p className="text-sm font-bold leading-normal tracking-[0.015em]">Gigs</p>
            </Link>
            <Link className="flex flex-col items-center justify-center border-b-[3px] border-b-white text-white pb-[13px] pt-4" to="/collaborations">
              <p className="text-white text-sm font-bold leading-normal tracking-[0.015em]">Collaborations</p>
            </Link>
          </div>
        </div>
        <div className="flex gap-3 p-3 flex-wrap pr-4">
          <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#302839] pl-4 pr-4">
            <p className="text-white text-sm font-medium leading-normal">Skills</p>
          </div>
          <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#302839] pl-4 pr-4">
            <p className="text-white text-sm font-medium leading-normal">Location</p>
          </div>
          <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#302839] pl-4 pr-4">
            <p className="text-white text-sm font-medium leading-normal">Industry</p>
          </div>
          <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#302839] pl-4 pr-4">
            <p className="text-white text-sm font-medium leading-normal">Experience Level</p>
          </div>
          <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#302839] pl-4 pr-4">
            <p className="text-white text-sm font-medium leading-normal">Availability</p>
          </div>
        </div>
        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Collaboration Opportunities</h2>
        {collaborations.map((collaboration) => (
          <div key={collaboration.id} className="flex items-center gap-4 bg-[#141118] px-4 min-h-[72px] py-2">
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-14"
              style={{backgroundImage: `url("${collaboration.image}")`}}
            ></div>
            <div className="flex flex-col justify-center">
              <p className="text-white text-base font-medium leading-normal line-clamp-1">{collaboration.title}</p>
              <p className="text-[#ab9db9] text-sm font-normal leading-normal line-clamp-2">{collaboration.company}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Collaborations;
