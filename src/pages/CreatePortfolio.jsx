import React from 'react';
import { Link } from 'react-router-dom';

const CreatePortfolio = () => {
  return (
    <div className="px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col w-[512px] max-w-[512px] py-5 max-w-[960px] flex-1">
        <h2 className="text-white tracking-light text-[28px] font-bold leading-tight px-4 text-center pb-3 pt-5">Create your portfolio</h2>
        <p className="text-white text-base font-normal leading-normal pb-3 pt-1 px-4 text-center">Showcase your best work and get discovered by clients and collaborators.</p>
        <div className="flex justify-center">
          <div className="flex flex-1 gap-3 max-w-[480px] flex-col items-stretch px-4 py-3">
            <Link
              to="/portfolio-editor"
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#8d2bee] text-white text-base font-bold leading-normal tracking-[0.015em] w-full"
            >
              <span className="truncate">Start from Scratch</span>
            </Link>
            <Link
              to="/portfolio-templates"
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#302839] text-white text-base font-bold leading-normal tracking-[0.015em] w-full"
            >
              <span className="truncate">Choose a Template</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePortfolio;
