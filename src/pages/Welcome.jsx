import React from 'react';
import { Link } from 'react-router-dom';

const Welcome = () => {
  return (
    <div className="px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <div className="@container">
          <div className="flex flex-col gap-6 px-4 py-10 @[480px]:gap-8 @[864px]:flex-row">
            <div
              className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg @[480px]:h-auto @[480px]:min-w-[400px] @[864px]:w-full"
              style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBF1YCB7b8C3sTfNrRIMi-OedUQPRD72WphoJQRTn2mDjUhTCO9f1lgikczQnyvE9pqmLnISuRzqjaYXk20zZ4Gg_yWRrOpcrpzzVBVnnVYAr3APkFaHjyAboD-04e-by-IdjHMeyfUNz1K4zSPlc3OH-F8V68djlfzGXkwwAXOOoZrSC8vJBigj-jvtY_xc4fBiT9DDEQVvQZdk65nYJKUxdG-stVJEbSdrclmUEDbqhGj4Nane48AMdYxDxEm3Y-UuNVL6rhQEQ7n")'}}
            ></div>
            <div className="flex flex-col gap-6 @[480px]:min-w-[400px] @[480px]:gap-8 @[864px]:justify-center">
              <div className="flex flex-col gap-2 text-left">
                <h1
                  className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em]"
                >
                  Welcome to ArtConnect
                </h1>
                <h2 className="text-white text-sm font-normal leading-normal @[480px]:text-base @[480px]:font-normal @[480px]:leading-normal">
                  Connect with artists, collaborate on projects, and showcase your portfolio. Join our community of creative professionals.
                </h2>
              </div>
              <div className="flex-wrap gap-3 flex">
                <Link
                  to="/profile"
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-[#8d2bee] text-white text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base @[480px]:font-bold @[480px]:leading-normal @[480px]:tracking-[0.015em]"
                >
                  <span className="truncate">Join Now</span>
                </Link>
                <Link
                  to="/profile"
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-[#302839] text-white text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base @[480px]:font-bold @[480px]:leading-normal @[480px]:tracking-[0.015em]"
                >
                  <span className="truncate">Sign In</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
