import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import type { Project } from '@/lib/api';
import { publicMediaUrl } from '@/lib/mediaUrl';

export default function ProjectCard({
  project,
  onClick,
}: {
  project: Project;
  onClick?: () => void;
}) {
  const imgSrc = publicMediaUrl(project.cover_image);

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col md:flex-row ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      <div className="relative md:w-80 lg:w-96 flex-shrink-0 h-60 md:h-auto bg-soft-gray overflow-hidden">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-200 text-6xl font-serif">P</div>
        )}
      </div>

      <div className="flex-grow p-6 md:p-8 flex flex-col justify-between">
        <div>
          <h3 className="text-2xl font-extrabold text-slate-800 font-serif mb-3">{project.title}</h3>
          {project.description && (
            <p className="text-gray-600 text-sm leading-relaxed mb-4 whitespace-pre-line">{project.description}</p>
          )}

          {project.activities && project.activities.length > 0 && (
            <ul className="mb-5 space-y-1.5">
              {project.activities.map((act, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                  {act}
                </li>
              ))}
            </ul>
          )}

          {project.location && (
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <MapPin size={15} className="text-primary flex-shrink-0" />
              <span>{project.location}</span>
            </div>
          )}
        </div>

        <div className="space-y-3">
          {(project.booking_info || project.booking_phone) && (
            <div className="bg-soft-gray rounded-2xl p-4 border border-gray-100">
              {project.booking_info && (
                <p className="text-sm text-slate-700 font-medium mb-1">{project.booking_info}</p>
              )}
              {project.booking_phone && (
                <div className="flex items-center gap-2 text-sm text-primary font-bold">
                  <Phone size={14} />
                  <a href={`tel:${project.booking_phone.replace(/\s/g, '')}`} className="hover:underline">
                    {project.booking_phone}
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
