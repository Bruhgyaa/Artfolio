import React from 'react';
import { Link } from 'react-router-dom';
import jobs from '../data/jobs';

const JobDetails = () => {
  const job = jobs[0];

  return (
    <div className="px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <div className="flex flex-wrap gap-2 p-4">
          <Link className="text-[#ab9db9] text-base font-medium leading-normal" to="/gigs">Jobs</Link>
          <span className="text-[#ab9db9] text-base font-medium leading-normal">/</span>
          <span className="text-white text-base font-medium leading-normal">{job.title}</span>
        </div>
        <div className="flex flex-wrap justify-between gap-3 p-4">
          <div className="flex min-w-72 flex-col gap-3">
            <p className="text-white tracking-light text-[32px] font-bold leading-tight">{job.title}</p>
            <p className="text-[#ab9db9] text-sm font-normal leading-normal">{job.company} · {job.location}</p>
          </div>
        </div>
        <div className="pb-3">
          <div className="flex border-b border-[#473b54] px-4 gap-8">
            <a className="flex flex-col items-center justify-center border-b-[3px] border-b-white text-white pb-[13px] pt-4" href="#">
              <p className="text-white text-sm font-bold leading-normal tracking-[0.015em]">About</p>
            </a>
            <a className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-[#ab9db9] pb-[13px] pt-4" href="#">
              <p className="text-[#ab9db9] text-sm font-bold leading-normal tracking-[0.015em]">People</p>
            </a>
          </div>
        </div>
        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">About the job</h2>
        <p className="text-white text-base font-normal leading-normal pb-3 pt-1 px-4">
          {job.description}
        </p>
        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Responsibilities</h2>
        <div className="px-4">
          {job.responsibilities.map((responsibility, index) => (
            <label key={index} className="flex gap-x-3 py-3 flex-row">
              <input
                type="checkbox"
                className="h-5 w-5 rounded border-[#473b54] border-2 bg-transparent text-[#8d2bee] checked:bg-[#8d2bee] checked:border-[#8d2bee] checked:bg-[image:--checkbox-tick-svg] focus:ring-0 focus:ring-offset-0 focus:border-[#473b54] focus:outline-none"
              />
              <p className="text-white text-base font-normal leading-normal">
                {responsibility}
              </p>
            </label>
          ))}
        </div>
        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Requirements</h2>
        <div className="px-4">
          {job.requirements.map((requirement, index) => (
            <label key={index} className="flex gap-x-3 py-3 flex-row">
              <input
                type="checkbox"
                className="h-5 w-5 rounded border-[#473b54] border-2 bg-transparent text-[#8d2bee] checked:bg-[#8d2bee] checked:border-[#8d2bee] checked:bg-[image:--checkbox-tick-svg] focus:ring-0 focus:ring-offset-0 focus:border-[#473b54] focus:outline-none"
              />
              <p className="text-white text-base font-normal leading-normal">
                {requirement}
              </p>
            </label>
          ))}
        </div>
        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Benefits</h2>
        <div className="px-4">
          {job.benefits.map((benefit, index) => (
            <label key={index} className="flex gap-x-3 py-3 flex-row">
              <input
                type="checkbox"
                className="h-5 w-5 rounded border-[#473b54] border-2 bg-transparent text-[#8d2bee] checked:bg-[#8d2bee] checked:border-[#8d2bee] checked:bg-[image:--checkbox-tick-svg] focus:ring-0 focus:ring-offset-0 focus:border-[#473b54] focus:outline-none"
              />
              <p className="text-white text-base font-normal leading-normal">{benefit}</p>
            </label>
          ))}
        </div>
        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">About the company</h2>
        <p className="text-white text-base font-normal leading-normal pb-3 pt-1 px-4">
          {job.about}
        </p>
        <div className="flex px-4 py-3 justify-end">
          <button
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#8d2bee] text-white text-base font-bold leading-normal tracking-[0.015em]"
          >
            <span className="truncate">Apply</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
