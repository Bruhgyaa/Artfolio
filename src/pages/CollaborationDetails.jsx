import React from 'react';
import { Link } from 'react-router-dom';
import collaborationDetails from '../data/collaborationDetails';

const CollaborationDetails = () => {
  const collaboration = collaborationDetails[0];

  return (
    <div className="px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <div className="flex flex-wrap gap-2 p-4">
          <Link className="text-[#ab9db9] text-base font-medium leading-normal" to="/collaborations">Back to Collaborations</Link>
          <span className="text-[#ab9db9] text-base font-medium leading-normal">/</span>
          <span className="text-white text-base font-medium leading-normal">Collaboration Details</span>
        </div>
        <h2 className="text-white tracking-light text-[28px] font-bold leading-tight px-4 text-left pb-3 pt-5">{collaboration.title}</h2>
        <p className="text-white text-base font-normal leading-normal pb-3 pt-1 px-4">
          {collaboration.description}
        </p>
        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Project Details</h2>
        <div className="p-4 grid grid-cols-[20%_1fr] gap-x-6">
          <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#473b54] py-5">
            <p className="text-[#ab9db9] text-sm font-normal leading-normal">Project Title</p>
            <p className="text-white text-sm font-normal leading-normal">{collaboration.projectTitle}</p>
          </div>
          <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#473b54] py-5">
            <p className="text-[#ab9db9] text-sm font-normal leading-normal">Project Description</p>
            <p className="text-white text-sm font-normal leading-normal">{collaboration.projectDescription}</p>
          </div>
          <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#473b54] py-5">
            <p className="text-[#ab9db9] text-sm font-normal leading-normal">Goals</p>
            <p className="text-white text-sm font-normal leading-normal">{collaboration.goals}</p>
          </div>
          <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#473b54] py-5">
            <p className="text-[#ab9db9] text-sm font-normal leading-normal">Required Skills</p>
            <p className="text-white text-sm font-normal leading-normal">{collaboration.requiredSkills}</p>
          </div>
          <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#473b54] py-5">
            <p className="text-[#ab9db9] text-sm font-normal leading-normal">Timeline</p>
            <p className="text-white text-sm font-normal leading-normal">{collaboration.timeline}</p>
          </div>
          <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#473b54] py-5">
            <p className="text-[#ab9db9] text-sm font-normal leading-normal">Expected Outcomes</p>
            <p className="text-white text-sm font-normal leading-normal">{collaboration.expectedOutcomes}</p>
          </div>
        </div>
        <div className="flex justify-stretch">
          <div className="flex flex-1 gap-3 flex-wrap px-4 py-3 justify-end">
            <button
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#8d2bee] text-white text-sm font-bold leading-normal tracking-[0.015em]"
            >
              <span className="truncate">Propose Collaboration</span>
            </button>
            <button
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#302839] text-white text-sm font-bold leading-normal tracking-[0.015em]"
            >
              <span className="truncate">Express Interest</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollaborationDetails;
