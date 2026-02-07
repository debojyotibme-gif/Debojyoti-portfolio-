
import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  id?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, id }) => {
  return (
    <div id={id} className="mb-12">
      <h2 className="text-3xl md:text-4xl font-outfit font-bold mb-4 text-white tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-zinc-400 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="h-1 w-20 bg-zinc-800 mt-6 rounded-full overflow-hidden">
        <div className="h-full w-1/2 bg-white rounded-full"></div>
      </div>
    </div>
  );
};
