import React from 'react';

const PortfolioEditor = () => {
  return (
    <div className="px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <div className="flex flex-wrap justify-between gap-3 p-4">
          <p className="text-white tracking-light text-[32px] font-bold leading-tight min-w-72">Portfolio Editor</p>
          <p className="text-[#ab9db9] text-sm font-normal leading-normal">
            Customize your portfolio by adding sections, uploading content, and arranging the layout to showcase your best work.
          </p>
        </div>
        <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Add New Section</h3>
        <div className="pb-3">
          <div className="flex border-b border-[#473b54] px-4 gap-8">
            <a className="flex flex-col items-center justify-center border-b-[3px] border-b-white text-white pb-[13px] pt-4" href="#">
              <p className="text-white text-sm font-bold leading-normal tracking-[0.015em]">Gallery</p>
            </a>
            <a className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-[#ab9db9] pb-[13px] pt-4" href="#">
              <p className="text-[#ab9db9] text-sm font-bold leading-normal tracking-[0.015em]">About Me</p>
            </a>
            <a className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-[#ab9db9] pb-[13px] pt-4" href="#">
              <p className="text-[#ab9db9] text-sm font-bold leading-normal tracking-[0.015em]">Contact</p>
            </a>
            <a className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-[#ab9db9] pb-[13px] pt-4" href="#">
              <p className="text-[#ab9db9] text-sm font-bold leading-normal tracking-[0.015em]">Projects</p>
            </a>
          </div>
        </div>
        <div className="flex flex-col p-4">
          <div className="flex flex-col items-center gap-6 rounded-lg border-2 border-dashed border-[#473b54] px-6 py-14">
            <div className="flex max-w-[480px] flex-col items-center gap-2">
              <p className="text-white text-lg font-bold leading-tight tracking-[-0.015em] max-w-[480px] text-center">Drag and drop or browse to upload</p>
              <p className="text-white text-sm font-normal leading-normal max-w-[480px] text-center">
                Add images, videos, or 3D models to your gallery. Organize them to create a visually appealing showcase of your work.
              </p>
            </div>
            <button
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#302839] text-white text-sm font-bold leading-normal tracking-[0.015em]"
            >
              <span className="truncate">Browse Files</span>
            </button>
          </div>
        </div>
        <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Layout Options</h3>
        <div className="flex flex-wrap gap-3 p-4">
          <label
            className="text-sm font-medium leading-normal flex items-center justify-center rounded-lg border border-[#473b54] px-4 h-11 text-white has-[:checked]:border-[3px] has-[:checked]:px-3.5 has-[:checked]:border-[#8d2bee] relative cursor-pointer"
          >
            Grid
            <input type="radio" className="invisible absolute" name="layout" />
          </label>
          <label
            className="text-sm font-medium leading-normal flex items-center justify-center rounded-lg border border-[#473b54] px-4 h-11 text-white has-[:checked]:border-[3px] has-[:checked]:px-3.5 has-[:checked]:border-[#8d2bee] relative cursor-pointer"
          >
            Masonry
            <input type="radio" className="invisible absolute" name="layout" />
          </label>
          <label
            className="text-sm font-medium leading-normal flex items-center justify-center rounded-lg border border-[#473b54] px-4 h-11 text-white has-[:checked]:border-[3px] has-[:checked]:px-3.5 has-[:checked]:border-[#8d2bee] relative cursor-pointer"
          >
            Carousel
            <input type="radio" className="invisible absolute" name="layout" />
          </label>
        </div>
        <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Customize Section</h3>
        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-white text-base font-medium leading-normal pb-2">Section Title</p>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#473b54] bg-[#211c27] focus:border-[#473b54] h-14 placeholder:text-[#ab9db9] p-[15px] text-base font-normal leading-normal"
              defaultValue=""
            />
          </label>
        </div>
        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className="text-white text-base font-medium leading-normal pb-2">Section Description</p>
            <textarea
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border border-[#473b54] bg-[#211c27] focus:border-[#473b54] min-h-36 placeholder:text-[#ab9db9] p-[15px] text-base font-normal leading-normal"
            ></textarea>
          </label>
        </div>
        <div className="flex px-4 py-3 justify-end">
          <button
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#8d2bee] text-white text-sm font-bold leading-normal tracking-[0.015em]"
          >
            <span className="truncate">Save Changes</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PortfolioEditor;
