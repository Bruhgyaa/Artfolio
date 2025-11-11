import React from 'react';
import { Link } from 'react-router-dom';

const Portfolio = () => {
  return (
    <div className="flex flex-col px-4 py-6">
      <div className="flex flex-col items-center gap-6">
        <div
          className="bg-center bg-no-repeat aspect-video bg-cover rounded-xl w-full max-w-[360px]"
          style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCmo93gBUsQhGbhto4F4-qvNl4PVVU25-2IMrJgGE2rn4Ky5otMy6wF3yOkID56Pdp86F0WD5pde-dKNM4WBhne4iU8jJguoND9CNOIbjkJmwjajvp6GZasHeWITvxoI5d--OSilhmo1kM3eYwWtT4WF141OhabsQKsk9ouFbFB-VRaNB-_05Vm_CANCGdKsabhnG7VD-5MKIhjsWYBrppZbiIKePkYKmL9RNsnkkmR87Wy0wZuzOqvy5idj9u9PZ0XWeajwsJp9LKg")'}}
        ></div>
        <div className="flex max-w-[480px] flex-col items-center gap-2">
          <p className="text-white text-lg font-bold leading-tight tracking-[-0.015em] max-w-[480px] text-center">Create Your Portfolio</p>
          <p className="text-white text-sm font-normal leading-normal max-w-[480px] text-center">
            Showcase your best work and attract new opportunities. Choose a template or start from scratch.
          </p>
        </div>
        <Link
          to="/create-portfolio"
          className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-[#302839] text-white text-sm font-bold leading-normal tracking-[0.015em]"
        >
          <span className="truncate">Start Building</span>
        </Link>
      </div>
    </div>
  );
};

export default Portfolio;
