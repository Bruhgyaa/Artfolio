import React from 'react';

const PortfolioTemplates = () => {
  return (
    <div className="px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <div className="flex flex-wrap justify-between gap-3 p-4"><p className="text-white tracking-light text-[32px] font-bold leading-tight min-w-72">Create your portfolio</p></div>
        <div className="pb-3">
          <div className="flex border-b border-[#473b54] px-4 gap-8">
            <a className="flex flex-col items-center justify-center border-b-[3px] border-b-white text-white pb-[13px] pt-4" href="#">
              <p className="text-white text-sm font-bold leading-normal tracking-[0.015em]">Templates</p>
            </a>
            <a className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-[#ab9db9] pb-[13px] pt-4" href="#">
              <p className="text-[#ab9db9] text-sm font-bold leading-normal tracking-[0.015em]">Projects</p>
            </a>
            <a className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-[#ab9db9] pb-[13px] pt-4" href="#">
              <p className="text-[#ab9db9] text-sm font-bold leading-normal tracking-[0.015em]">Settings</p>
            </a>
          </div>
        </div>
        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">Choose a template</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
          <div className="flex flex-col gap-3 pb-3">
            <div
              className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg"
              style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBqHxkjoWDbmRgA2oP3fm7-AAhZ6DUoJIbWQv1et-QaIIA10ElmxckHFlfKqLtcNxYy6O4KX89yAr1oPzBQW3CXH1WKcV7m_t77st96uHz0-mbn-o1_b4tN_0VGBcOSN3G4c5vjix8yQOh4vM3nRaejlaFucKtejj5jeKPMdJeQF4jwkBLzCDQ0ntLCTLydj1nZmjeTt5X9THXroiPlMunvX-cDu9jUujJhJRXu45wmDvHzwyK4SaqlNHiQ0SOUhl8rkvzxvVyDqNrA")'}}
            ></div>
            <p className="text-white text-base font-medium leading-normal">Minimalist</p>
          </div>
          <div className="flex flex-col gap-3 pb-3">
            <div
              className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg"
              style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCXlQyQhha7PuTN5q_QOkChM2-9-1CK9mUKVS692DUKSaO-yKSBwbcS9DLcp7A7a9MwhqTbGjz2fugnyC7E7iR5-ap9SmRdpKpUx-aMnztrt-DjrC1iUorcNucEQJqT3xMQLKWz4C90nfmOaNKOrNTTTRtrCXmf6vZOFYTjlaTk1bfMIZIsMBMSjJghTnAA7L-MLFxe2uf-8jkFpxg8AJ2IwsYiOuWwYpn5sunhno5xqIyxgnI9yHwFgav-pT0hJkbXeJ2otfpUZZwk")'}}
            ></div>
            <p className="text-white text-base font-medium leading-normal">Modern</p>
          </div>
          <div className="flex flex-col gap-3 pb-3">
            <div
              className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg"
              style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCEZ7OXdg2dZDQXHSi5g0ZuAPRzreOPnXpjUN2RhLP0uALK6UTMuB4lHyClFneAMcf8_tV3ehM3Z9whVWGYjIaZCxuV5Dlu5cH5LTgpGVAQOGGI7vMfWRxYwGzxyJ4W4AlbDA7E_NjkBpiK98YDB3H2xWRmwCAiC28bDp9P529-h2PPA_5j2TLOzyc25AA6yVYCCHi5bUNM2HMS-1UrIm39skUaoeLZPuA52gwQLnfYjdtwyACNTlcQWCXFBYGUoEhAcwHuJ8ONRLto")'}}
            ></div>
            <p className="text-white text-base font-medium leading-normal">Creative</p>
          </div>
        </div>
        <div className="flex px-4 py-3 justify-end">
          <button
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#8d2bee] text-white text-sm font-bold leading-normal tracking-[0.015em]"
          >
            <span className="truncate">Create Portfolio</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PortfolioTemplates;
