import React from 'react';

const Footer = () => {
  return (
    <footer className="flex justify-center">
      <div className="flex max-w-[960px] flex-1 flex-col">
        <footer className="flex flex-col gap-6 px-5 py-10 text-center @container">
          <div className="flex flex-wrap items-center justify-center gap-6 @[480px]:flex-row @[480px]:justify-around">
            <a className="text-[#ab9db9] text-base font-normal leading-normal min-w-40" href="#">About</a>
            <a className="text-[#ab9db9] text-base font-normal leading-normal min-w-40" href="#">Accessibility</a>
            <a className="text-[#ab9db9] text-base font-normal leading-normal min-w-40" href="#">User Agreement</a>
            <a className="text-[#ab9db9] text-base font-normal leading-normal min-w-40" href="#">Privacy Policy</a>
            <a className="text-[#ab9db9] text-base font-normal leading-normal min-w-40" href="#">Cookie Policy</a>
            <a className="text-[#ab9db9] text-base font-normal leading-normal min-w-40" href="#">Copyright Policy</a>
            <a className="text-[#ab9db9] text-base font-normal leading-normal min-w-40" href="#">Brand Policy</a>
            <a className="text-[#ab9db9] text-base font-normal leading-normal min-w-40" href="#">Guest Controls</a>
            <a className="text-[#ab9db9] text-base font-normal leading-normal min-w-40" href="#">Languages</a>
          </div>
          <p className="text-[#ab9db9] text-base font-normal leading-normal">@2024 ArtConnect. All rights reserved.</p>
        </footer>
      </div>
    </footer>
  );
};

export default Footer;
