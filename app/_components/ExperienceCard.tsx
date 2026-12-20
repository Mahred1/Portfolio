import React from "react";

type Props ={
  start:string,
  end: string,
  type: string,
  position: string,
  company: string,
  description: string
}

const ExperienceCard = ({start,end,type,position,company,description}:Props) => {
  return (
    <li className="border-border transition-colors ease-in bg-surface flex border-2 px-4 py-6 gap-4">
      <div className="font-mono text-xs pr-16 text-muted-foreground">
        <p>{start}</p>
        <p className="text-muted-foreground uppercase">- {end}</p>
      </div>

      <div className="border-border relative flex flex-col gap-3 border-l-2 px-5">
        {/* ring */}
        <div className="border-border bg-surface w-3.5 h-3.5 absolute border-2 top-4 -left-2"/>

        <div className="flex flex-col gap-0">
          <div className="flex items-center gap-1 font-mono text-muted-foreground uppercase">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide w-4 h-4 lucide-briefcase-icon lucide-briefcase"
            >
              <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              <rect width="20" height="14" x="2" y="6" rx="2" />
            </svg>
            <span className="text-sm">{type}</span>
          </div>
          <h2 className="font-inter text-base font-semibold">{position}</h2>
          <p className="text-accent text-sm font-medium">{company}</p>
        </div>
        <p className="text-muted-foreground text-sm">
          {description}
        </p>
      </div>
    </li>
  );
};

export default ExperienceCard;
