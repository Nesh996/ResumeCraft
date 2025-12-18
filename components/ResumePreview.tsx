import React from 'react';
import { ResumeData, TemplateType } from '../types';
import { Mail, Phone, MapPin, Globe, Linkedin, ExternalLink } from 'lucide-react';

interface ResumePreviewProps {
  data: ResumeData;
  template: TemplateType;
  forwardedRef: React.RefObject<HTMLDivElement>;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data, template, forwardedRef }) => {
  
  // -- Modern Template (Warm Earthy Theme) --
  const renderModern = () => (
    <div className="w-full h-full bg-white text-stone-800 grid grid-cols-[32%_68%] min-h-[1056px]">
      {/* Sidebar - Warm Dark Taupe */}
      <div className="bg-[#302b28] text-[#f5f5f4] p-8 flex flex-col gap-6">
        <div className="text-center mb-6">
           {/* Avatar - Only render if picture exists to make it truly optional */}
           {data.profilePicture && (
             <div className="w-36 h-36 mx-auto mb-6 rounded-full overflow-hidden border-4 border-[#57534e] bg-[#44403c] flex items-center justify-center shadow-lg">
               <img src={data.profilePicture} alt="Profile" className="w-full h-full object-cover" />
             </div>
           )}
           
           <h2 className="text-2xl font-bold break-words text-[#fff7ed] tracking-wide uppercase leading-tight mb-2">{data.fullName}</h2>
           {data.targetRole && <p className="text-[#fdba74] font-semibold text-sm uppercase tracking-wider">{data.targetRole}</p>}
        </div>

        <div className="space-y-4 text-sm text-[#d6d3d1]">
          <h3 className="text-[#fed7aa] font-bold uppercase tracking-widest text-xs mb-2">Contact</h3>
          {data.email && <div className="flex items-center gap-3"><Mail size={14} className="text-[#f97316] flex-shrink-0" /> <span className="break-all">{data.email}</span></div>}
          {data.phone && <div className="flex items-center gap-3"><Phone size={14} className="text-[#f97316] flex-shrink-0" /> {data.phone}</div>}
          {data.location && <div className="flex items-center gap-3"><MapPin size={14} className="text-[#f97316] flex-shrink-0" /> {data.location}</div>}
          {data.website && <div className="flex items-center gap-3"><Globe size={14} className="text-[#f97316] flex-shrink-0" /> <span className="break-all">{data.website}</span></div>}
          {data.linkedin && <div className="flex items-center gap-3"><Linkedin size={14} className="text-[#f97316] flex-shrink-0" /> <span className="break-all">{data.linkedin.replace(/^https?:\/\//, '')}</span></div>}
        </div>

        <div className="mt-4">
          <h3 className="text-[#fed7aa] font-bold uppercase tracking-widest text-xs border-b border-[#57534e] pb-2 mb-4">Education</h3>
          <div className="space-y-4">
            {data.education.map(edu => (
              <div key={edu.id}>
                <div className="font-bold text-white leading-tight">{edu.degree}</div>
                <div className="text-[#fdba74] text-sm mt-1">{edu.school}</div>
                <div className="text-[#a8a29e] text-xs mt-0.5">{edu.year}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <h3 className="text-[#fed7aa] font-bold uppercase tracking-widest text-xs border-b border-[#57534e] pb-2 mb-4">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {data.skills.map(skill => (
              <span key={skill.id} className="bg-[#44403c] px-2.5 py-1 rounded text-xs text-[#e7e5e4] border border-[#57534e]">
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-10 bg-white">
        {data.summary && (
          <div className="mb-10">
             <h3 className="text-[#9a3412] font-bold uppercase tracking-widest text-sm border-b-2 border-[#ffedd5] pb-2 mb-4">Profile</h3>
             <p className="text-sm leading-7 text-[#57534e] text-justify">{data.summary}</p>
          </div>
        )}

        <div className="mb-10">
          <h3 className="text-[#9a3412] font-bold uppercase tracking-widest text-sm border-b-2 border-[#ffedd5] pb-2 mb-6">Experience</h3>
          <div className="space-y-8">
            {data.experience.map(exp => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-bold text-[#292524] text-lg">{exp.role}</h4>
                  <span className="text-xs font-semibold text-[#78716c] bg-[#f5f5f4] px-2 py-1 rounded border border-[#e7e5e4]">
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <div className="text-[#ea580c] font-medium text-sm mb-3">{exp.company}</div>
                <p className="text-sm text-[#57534e] leading-relaxed whitespace-pre-line">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>

        {data.projects.length > 0 && (
          <div>
            <h3 className="text-[#9a3412] font-bold uppercase tracking-widest text-sm border-b-2 border-[#ffedd5] pb-2 mb-6">Projects</h3>
            <div className="space-y-6">
              {data.projects.map(proj => (
                <div key={proj.id}>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold text-[#292524] text-base">{proj.name}</h4>
                    {proj.link && (
                      <a href={proj.link} target="_blank" rel="noreferrer" className="text-[#ea580c] hover:text-[#c2410c] transition-colors">
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                  <p className="text-sm text-[#57534e] leading-relaxed">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // -- Classic Template (Warm Classic Theme) --
  const renderClassic = () => (
    <div className="w-full h-full bg-white text-[#292524] p-12 max-w-[850px] mx-auto min-h-[1056px]">
      <header className="text-center border-b-4 border-double border-[#78350f] pb-6 mb-8">
        <h1 className="text-4xl font-serif font-bold mb-3 tracking-wide text-[#431407]">{data.fullName.toUpperCase()}</h1>
        {data.targetRole && <p className="text-lg font-serif italic text-[#9a3412] mb-2">{data.targetRole}</p>}
        <div className="flex flex-wrap justify-center gap-4 text-sm text-[#57534e] font-serif">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>• {data.phone}</span>}
          {data.location && <span>• {data.location}</span>}
          {data.linkedin && <span>• {data.linkedin}</span>}
        </div>
      </header>

      {data.summary && (
        <section className="mb-8">
          <h2 className="text-lg font-serif font-bold border-b border-[#fdba74] mb-4 uppercase text-[#7c2d12]">Professional Summary</h2>
          <p className="text-sm leading-relaxed font-serif text-justify text-[#44403c]">{data.summary}</p>
        </section>
      )}

      <section className="mb-8">
        <h2 className="text-lg font-serif font-bold border-b border-[#fdba74] mb-4 uppercase text-[#7c2d12]">Experience</h2>
        <div className="space-y-6">
          {data.experience.map(exp => (
            <div key={exp.id}>
              <div className="flex justify-between font-bold font-serif text-base">
                <span className="text-[#292524]">{exp.company}</span>
                <span className="text-[#78716c] text-sm">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
              </div>
              <div className="italic font-serif text-sm mb-2 text-[#c2410c]">{exp.role}</div>
              <p className="text-sm font-serif leading-relaxed text-justify text-[#44403c]">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      {data.projects.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-serif font-bold border-b border-[#fdba74] mb-4 uppercase text-[#7c2d12]">Key Projects</h2>
          <div className="space-y-4">
             {data.projects.map(proj => (
               <div key={proj.id}>
                 <div className="font-serif font-bold text-sm flex items-center gap-2 text-[#292524]">
                   {proj.name}
                   {proj.link && <span className="text-xs font-normal text-[#a8a29e] italic">({proj.link})</span>}
                 </div>
                 <p className="text-sm font-serif leading-relaxed text-[#44403c]">{proj.description}</p>
               </div>
             ))}
          </div>
        </section>
      )}

      <section className="mb-8">
        <h2 className="text-lg font-serif font-bold border-b border-[#fdba74] mb-4 uppercase text-[#7c2d12]">Education</h2>
        <div className="space-y-3">
          {data.education.map(edu => (
            <div key={edu.id} className="flex justify-between font-serif text-sm">
              <div>
                <span className="font-bold text-[#292524]">{edu.school}</span>, <span className="italic text-[#57534e]">{edu.degree}</span>
              </div>
              <span className="text-[#78716c]">{edu.year}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-serif font-bold border-b border-[#fdba74] mb-4 uppercase text-[#7c2d12]">Skills</h2>
        <p className="text-sm font-serif leading-relaxed text-[#44403c]">
          {data.skills.map(s => s.name).join(' • ')}
        </p>
      </section>
    </div>
  );

  // -- Minimal Template (Earthy Minimal Theme) --
  const renderMinimal = () => (
    <div className="w-full h-full bg-white text-[#44403c] p-12 min-h-[1056px]">
      <header className="mb-12 border-l-4 border-[#ea580c] pl-6">
        <h1 className="text-5xl font-light tracking-tight text-[#292524] mb-2">{data.fullName}</h1>
        {data.targetRole && <div className="text-xl text-[#a8a29e] font-light mb-4">{data.targetRole}</div>}
        <div className="text-sm text-[#78716c] flex flex-wrap gap-6">
          {data.email && <div>{data.email}</div>}
          {data.phone && <div>{data.phone}</div>}
          {data.location && <div>{data.location}</div>}
        </div>
      </header>

      <div className="grid grid-cols-[1fr_200px] gap-12">
        <div>
          {data.summary && (
            <section className="mb-10">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea580c] mb-4">Profile</h3>
              <p className="text-base text-[#57534e] leading-7">{data.summary}</p>
            </section>
          )}

          <section className="mb-10">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea580c] mb-6">Experience</h3>
            <div className="space-y-10">
              {data.experience.map(exp => (
                <div key={exp.id} className="relative pl-6 border-l border-[#e7e5e4]">
                  <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#fb923c]"></div>
                  <h4 className="font-medium text-[#292524] text-lg">{exp.role}</h4>
                  <div className="text-[#a8a29e] text-sm mb-3">{exp.company}</div>
                  <p className="text-sm text-[#57534e] leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          {data.projects.length > 0 && (
             <section className="mb-10">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea580c] mb-6">Projects</h3>
              <div className="space-y-6">
                {data.projects.map(proj => (
                  <div key={proj.id}>
                    <h4 className="font-medium text-[#292524]">{proj.name}</h4>
                    {proj.link && <div className="text-xs text-[#f97316] mb-1 truncate">{proj.link}</div>}
                    <p className="text-sm text-[#57534e] leading-relaxed">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="space-y-10">
          <section>
             <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea580c] mb-4">Contact</h3>
             <div className="text-sm text-[#78716c] space-y-2">
                {data.linkedin && <div className="break-all">{data.linkedin.replace('https://','')}</div>}
                {data.website && <div className="break-all">{data.website}</div>}
             </div>
          </section>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea580c] mb-4">Education</h3>
            <div className="space-y-4">
              {data.education.map(edu => (
                <div key={edu.id}>
                  <div className="font-medium text-[#292524] text-sm">{edu.degree}</div>
                  <div className="text-[#78716c] text-xs">{edu.school}</div>
                  <div className="text-[#a8a29e] text-xs mt-1">{edu.year}</div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#ea580c] mb-4">Skills</h3>
            <ul className="space-y-2">
              {data.skills.map(skill => (
                <li key={skill.id} className="text-sm text-[#57534e] border-b border-[#f5f5f4] pb-1">
                  {skill.name}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );

  const getTemplate = () => {
    switch (template) {
      case TemplateType.CLASSIC: return renderClassic();
      case TemplateType.MINIMAL: return renderMinimal();
      default: return renderModern();
    }
  };

  return (
    <div ref={forwardedRef} className="resume-preview-container bg-white shadow-xl mx-auto w-full max-w-[816px] overflow-hidden print:shadow-none print:w-full print:max-w-none">
       {getTemplate()}
    </div>
  );
};