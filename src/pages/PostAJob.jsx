import React from 'react';

const PostAJob = () => {
  return (
    <div className="px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <div className="flex flex-wrap justify-between gap-3 p-4">
          <div className="flex min-w-72 flex-col gap-3">
            <p className="text-white tracking-light text-[32px] font-bold leading-tight">Post a job</p>
            <p className="text-[#ab9db9] text-sm font-normal leading-normal">Reach millions of artists and find the perfect fit for your project.</p>
          </div>
        </div>
        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-white text-base font-medium leading-normal pb-2">Job Title</p>
            <input
              placeholder="e.g., Graphic Designer, Illustrator"
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#302839] focus:border-none h-14 placeholder:text-[#ab9db9] p-4 text-base font-normal leading-normal"
              defaultValue=""
            />
          </label>
        </div>
        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-white text-base font-medium leading-normal pb-2">Job Type</p>
            <select
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#302839] focus:border-none h-14 bg-[image:--select-button-svg] placeholder:text-[#ab9db9] p-4 text-base font-normal leading-normal"
            >
              <option value="one"></option>
              <option value="two">two</option>
              <option value="three">three</option>
            </select>
          </label>
        </div>
        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-white text-base font-medium leading-normal pb-2">Experience Level</p>
            <select
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#302839] focus:border-none h-14 bg-[image:--select-button-svg] placeholder:text-[#ab9db9] p-4 text-base font-normal leading-normal"
            >
              <option value="one"></option>
              <option value="two">two</option>
              <option value="three">three</option>
            </select>
          </label>
        </div>
        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-white text-base font-medium leading-normal pb-2">Location</p>
            <input
              placeholder="e.g., Remote, New York, London"
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#302839] focus:border-none h-14 placeholder:text-[#ab9db9] p-4 text-base font-normal leading-normal"
              defaultValue=""
            />
          </label>
        </div>
        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-white text-base font-medium leading-normal pb-2">Job Description</p>
            <textarea
              placeholder="Describe the job responsibilities, requirements, and company culture"
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#302839] focus:border-none min-h-36 placeholder:text-[#ab9db9] p-4 text-base font-normal leading-normal"
            ></textarea>
          </label>
        </div>
        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-white text-base font-medium leading-normal pb-2">Budget</p>
            <input
              placeholder="e.g., $500 - $1000, Hourly rate"
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#302839] focus:border-none h-14 placeholder:text-[#ab9db9] p-4 text-base font-normal leading-normal"
              defaultValue=""
            />
          </label>
        </div>
        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-white text-base font-medium leading-normal pb-2">Contact Email</p>
            <input
              placeholder="Your email address for applicants"
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#302839] focus:border-none h-14 placeholder:text-[#ab9db9] p-4 text-base font-normal leading-normal"
              defaultValue=""
            />
          </label>
        </div>
        <div className="flex px-4 py-3 justify-end">
          <button
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#8d2bee] text-white text-sm font-bold leading-normal tracking-[0.015em]"
          >
            <span className="truncate">Post Job</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostAJob;
