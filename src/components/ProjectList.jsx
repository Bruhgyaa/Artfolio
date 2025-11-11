import React from 'react';

const ProjectList = ({ projects }) => {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
      {projects.map((project) => (
        <div key={project.id} className="flex flex-col gap-3 pb-3">
          <div
            className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl"
            style={{backgroundImage: `url("${project.image}")`}}
          ></div>
          <div>
            <p className="text-white text-base font-medium leading-normal">{project.title}</p>
            <p className="text-[#ab9db9] text-sm font-normal leading-normal">{project.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectList;
