import React, { useState } from 'react';
import users from '../data/users';
import ProjectList from '../components/ProjectList';

const UserProfileWithPortfolio = () => {
  const user = users[0];
  const [activeTab, setActiveTab] = useState('Portfolio');

  return (
    <div className="gap-1 px-6 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col w-80">
        <div className="flex p-4 @container">
          <div className="flex w-full flex-col gap-4 items-center">
            <div className="flex gap-4 flex-col items-center">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full min-h-32 w-32"
                style={{backgroundImage: `url("${user.avatar}")`}}
              ></div>
              <div className="flex flex-col items-center justify-center justify-center">
                <p className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] text-center">{user.name}</p>
                <p className="text-[#ab9db9] text-base font-normal leading-normal text-center">{user.title}</p>
                <p className="text-[#ab9db9] text-base font-normal leading-normal text-center">{user.location}</p>
              </div>
            </div>
            <button
              className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-[#302839] text-white text-sm font-bold leading-normal tracking-[0.015em] w-full max-w-[480px] @[480px]:w-auto"
            >
              <span className="truncate">Connect</span>
            </button>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 px-4 py-3">
          <div className="flex min-w-[111px] flex-1 basis-[fit-content] flex-col gap-2 rounded-lg border border-[#473b54] p-3 items-center text-center">
            <p className="text-white tracking-light text-2xl font-bold leading-tight">{user.connections}</p>
            <div className="flex items-center gap-2"><p className="text-[#ab9db9] text-sm font-normal leading-normal">Connections</p></div>
          </div>
          <div className="flex min-w-[111px] flex-1 basis-[fit-content] flex-col gap-2 rounded-lg border border-[#473b54] p-3 items-center text-center">
            <p className="text-white tracking-light text-2xl font-bold leading-tight">{user.projects}</p>
            <div className="flex items-center gap-2"><p className="text-[#ab9db9] text-sm font-normal leading-normal">Projects</p></div>
          </div>
        </div>
        <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">About</h3>
        <p className="text-white text-base font-normal leading-normal pb-3 pt-1 px-4">
          {user.about}
        </p>
      </div>
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <div className="pb-3">
          <div className="flex border-b border-[#473b54] px-4 gap-8">
            <a className={`flex flex-col items-center justify-center border-b-[3px] ${activeTab === 'Posts' ? 'border-b-white text-white' : 'border-b-transparent text-[#ab9db9]'} pb-[13px] pt-4`} href="#" onClick={() => setActiveTab('Posts')}>
              <p className="text-sm font-bold leading-normal tracking-[0.015em]">Posts</p>
            </a>
            <a className={`flex flex-col items-center justify-center border-b-[3px] ${activeTab === 'About' ? 'border-b-white text-white' : 'border-b-transparent text-[#ab9db9]'} pb-[13px] pt-4`} href="#" onClick={() => setActiveTab('About')}>
              <p className="text-sm font-bold leading-normal tracking-[0.015em]">About</p>
            </a>
            <a className={`flex flex-col items-center justify-center border-b-[3px] ${activeTab === 'Projects' ? 'border-b-white text-white' : 'border-b-transparent text-[#ab9db9]'} pb-[13px] pt-4`} href="#" onClick={() => setActiveTab('Projects')}>
              <p className="text-sm font-bold leading-normal tracking-[0.015em]">Projects</p>
            </a>
            <a className={`flex flex-col items-center justify-center border-b-[3px] ${activeTab === 'Activity' ? 'border-b-white text-white' : 'border-b-transparent text-[#ab9db9]'} pb-[13px] pt-4`} href="#" onClick={() => setActiveTab('Activity')}>
              <p className="text-sm font-bold leading-normal tracking-[0.015em]">Activity</p>
            </a>
            <a className={`flex flex-col items-center justify-center border-b-[3px] ${activeTab === 'Portfolio' ? 'border-b-white text-white' : 'border-b-transparent text-[#ab9db9]'} pb-[13px] pt-4`} href="#" onClick={() => setActiveTab('Portfolio')}>
              <p className="text-sm font-bold leading-normal tracking-[0.015em]">Portfolio</p>
            </a>
          </div>
        </div>
        {activeTab === 'Portfolio' && <ProjectList projects={user.portfolio} />}
      </div>
    </div>
  );
};

export default UserProfileWithPortfolio;
