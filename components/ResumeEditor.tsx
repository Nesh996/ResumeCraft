import React, { useRef, useState } from 'react';
import { ResumeData, Experience, Education, Project, Skill } from '../types';
import { Plus, Trash2, Wand2, Briefcase, GraduationCap, Code, User, Rocket, Image as ImageIcon, X, RefreshCw, Sparkles, Target, Hash } from 'lucide-react';

interface ResumeEditorProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
  onImprove: (text: string, context: string, field: string, id?: string) => void;
  isGenerating: boolean;
}

type Tab = 'Personal' | 'Experience' | 'Education' | 'Projects' | 'Skills';

export const ResumeEditor: React.FC<ResumeEditorProps> = ({ data, onChange, onImprove, isGenerating }) => {
  const [activeTab, setActiveTab] = useState<Tab>('Experience');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (field: keyof ResumeData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange({ ...data, profilePicture: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    onChange({ ...data, profilePicture: undefined });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Helper to update array items
  const updateItem = <K extends 'experience' | 'education' | 'projects' | 'skills'>(
    listName: K, 
    id: string, 
    field: keyof ResumeData[K][number], 
    value: any
  ) => {
    const list = data[listName] as any[];
    const updated = list.map(item => item.id === id ? { ...item, [field]: value } : item);
    onChange({ ...data, [listName]: updated });
  };

  const removeItem = <T extends { id: string }>(
    list: T[], 
    id: string, 
    listName: keyof ResumeData
  ) => {
    const updated = list.filter(item => item.id !== id);
    onChange({ ...data, [listName]: updated });
  };

  const addItem = (listName: keyof ResumeData, newItem: any) => {
    onChange({ ...data, [listName]: [...(data[listName] as any[]), newItem] });
  };

  // --- Tab Content Renderers ---

  const renderPersonal = () => (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row gap-6 items-start">
        <div className="flex-shrink-0 flex flex-col items-center">
           <div className="w-32 h-32 rounded-full bg-stone-100 border-2 border-dashed border-stone-300 flex items-center justify-center overflow-hidden relative group">
              {data.profilePicture ? (
                <>
                  <img src={data.profilePicture} alt="Profile" className="w-full h-full object-cover" />
                  <button 
                    onClick={removeImage}
                    className="absolute inset-0 bg-black/50 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                  >
                    <X size={24} />
                  </button>
                </>
              ) : (
                <ImageIcon className="text-stone-400" size={40} />
              )}
           </div>
           <button 
             onClick={() => fileInputRef.current?.click()}
             className="mt-3 text-xs text-orange-600 font-semibold hover:text-orange-700"
           >
             {data.profilePicture ? 'Change Photo' : 'Upload Photo'}
           </button>
           <input 
             type="file" 
             ref={fileInputRef}
             className="hidden" 
             accept="image/*"
             onChange={handleImageUpload} 
           />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow w-full">
          <div>
            <label className="input-label">Full Name</label>
            <input type="text" className="input-field" value={data.fullName} onChange={(e) => handleInputChange('fullName', e.target.value)} />
          </div>
          <div>
            <label className="input-label">Email Address</label>
            <input type="email" className="input-field" value={data.email} onChange={(e) => handleInputChange('email', e.target.value)} />
          </div>
          <div>
            <label className="input-label">Phone Number</label>
            <input type="text" className="input-field" value={data.phone} onChange={(e) => handleInputChange('phone', e.target.value)} />
          </div>
          <div>
            <label className="input-label">Location</label>
            <input type="text" className="input-field" value={data.location} onChange={(e) => handleInputChange('location', e.target.value)} />
          </div>
          <div>
            <label className="input-label">LinkedIn URL</label>
            <input type="text" className="input-field" value={data.linkedin} onChange={(e) => handleInputChange('linkedin', e.target.value)} />
          </div>
          <div>
            <label className="input-label">Portfolio / Website</label>
            <input type="text" className="input-field" value={data.website} onChange={(e) => handleInputChange('website', e.target.value)} />
          </div>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="input-label mb-0">Professional Summary</label>
          <div className="flex gap-2">
             <button 
              onClick={() => onImprove(data.summary, "Professional Summary", "summary")}
              disabled={isGenerating}
              className="action-btn-secondary"
            >
              <Wand2 size={12} /> Auto-Write
            </button>
          </div>
        </div>
        <textarea
          className="input-field min-h-[120px]"
          value={data.summary}
          onChange={(e) => handleInputChange('summary', e.target.value)}
          placeholder="Briefly describe your professional background and key achievements..."
        />
      </div>
    </div>
  );

  const renderExperience = () => (
    <div className="space-y-6 animate-in fade-in duration-300">
      {data.experience.map((exp) => (
        <div key={exp.id} className="p-5 bg-white rounded-lg border border-stone-200 shadow-sm relative group hover:border-orange-200 transition-colors">
          <button
            onClick={() => removeItem(data.experience, exp.id, 'experience')}
            className="absolute top-4 right-4 text-stone-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
            title="Remove Position"
          >
            <Trash2 size={18} />
          </button>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
               <label className="input-label">Role / Title</label>
               <input
                type="text"
                className="input-field font-medium"
                value={exp.role}
                onChange={(e) => updateItem('experience', exp.id, 'role', e.target.value)}
              />
            </div>
            <div>
               <label className="input-label">Company</label>
               <input
                type="text"
                className="input-field"
                value={exp.company}
                onChange={(e) => updateItem('experience', exp.id, 'company', e.target.value)}
              />
            </div>
            <div>
               <label className="input-label">Start Date</label>
               <input
                type="text"
                className="input-field"
                placeholder="MM/YYYY"
                value={exp.startDate}
                onChange={(e) => updateItem('experience', exp.id, 'startDate', e.target.value)}
              />
            </div>
            <div>
              <label className="input-label">End Date</label>
               <div className="flex items-center gap-3">
                 <input
                  type="text"
                  className="input-field disabled:bg-stone-50 disabled:text-stone-400"
                  placeholder="MM/YYYY"
                  value={exp.endDate}
                  disabled={exp.current}
                  onChange={(e) => updateItem('experience', exp.id, 'endDate', e.target.value)}
                />
                 <label className="flex items-center gap-2 text-sm text-stone-600 cursor-pointer whitespace-nowrap">
                  <input
                    type="checkbox"
                    checked={exp.current}
                    onChange={(e) => updateItem('experience', exp.id, 'current', e.target.checked)}
                    className="rounded text-orange-600 focus:ring-orange-500"
                  />
                  Current
                </label>
               </div>
            </div>
          </div>
          
          <div>
             <label className="input-label">Description</label>
             <textarea
                className="input-field min-h-[120px] mb-2"
                placeholder="• Achievements and responsibilities..."
                value={exp.description}
                onChange={(e) => updateItem('experience', exp.id, 'description', e.target.value)}
              />
              <div className="flex gap-3">
                 <button 
                   onClick={() => {/* Mock Refresh functionality for now */}}
                   className="action-btn-text"
                   title="Revert or Refresh"
                 >
                   <RefreshCw size={14} /> Learn from Edits
                 </button>
                 <button 
                   onClick={() => onImprove(exp.description, `Job Description for ${exp.role} at ${exp.company}`, "experience", exp.id)}
                   disabled={isGenerating}
                   className="action-btn-text text-orange-600 hover:text-orange-700"
                 >
                   <Sparkles size={14} /> Improve with AI
                 </button>
              </div>
          </div>
        </div>
      ))}
      <button
        onClick={() => addItem('experience', { id: Date.now().toString(), role: '', company: '', startDate: '', endDate: '', current: false, description: '' })}
        className="w-full py-3 border-2 border-dashed border-stone-300 rounded-lg text-stone-500 hover:border-orange-500 hover:text-orange-600 hover:bg-orange-50/50 transition-all flex items-center justify-center gap-2 font-medium"
      >
        <Plus size={18} /> Add Position
      </button>
    </div>
  );

  const renderEducation = () => (
    <div className="space-y-4 animate-in fade-in duration-300">
      {data.education.map((edu) => (
        <div key={edu.id} className="p-4 bg-white rounded-lg border border-stone-200 shadow-sm relative group">
           <button
            onClick={() => removeItem(data.education, edu.id, 'education')}
            className="absolute top-4 right-4 text-stone-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Trash2 size={18} />
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
                <label className="input-label">Degree / Major</label>
                <input
                  type="text"
                  className="input-field"
                  value={edu.degree}
                  onChange={(e) => updateItem('education', edu.id, 'degree', e.target.value)}
                />
             </div>
             <div>
                <label className="input-label">School / University</label>
                <input
                  type="text"
                  className="input-field"
                  value={edu.school}
                  onChange={(e) => updateItem('education', edu.id, 'school', e.target.value)}
                />
             </div>
             <div>
                <label className="input-label">Graduation Year</label>
                <input
                  type="text"
                  className="input-field"
                  value={edu.year}
                  onChange={(e) => updateItem('education', edu.id, 'year', e.target.value)}
                />
             </div>
          </div>
        </div>
      ))}
      <button
        onClick={() => addItem('education', { id: Date.now().toString(), degree: '', school: '', year: '' })}
        className="w-full py-3 border-2 border-dashed border-stone-300 rounded-lg text-stone-500 hover:border-orange-500 hover:text-orange-600 hover:bg-orange-50/50 transition-all flex items-center justify-center gap-2 font-medium"
      >
        <Plus size={18} /> Add Education
      </button>
    </div>
  );

  const renderProjects = () => (
     <div className="space-y-6 animate-in fade-in duration-300">
      {data.projects.map((proj) => (
        <div key={proj.id} className="p-5 bg-white rounded-lg border border-stone-200 shadow-sm relative group">
          <button
            onClick={() => removeItem(data.projects, proj.id, 'projects')}
            className="absolute top-4 right-4 text-stone-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Trash2 size={18} />
          </button>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
               <label className="input-label">Project Name</label>
               <input
                type="text"
                className="input-field font-medium"
                value={proj.name}
                onChange={(e) => updateItem('projects', proj.id, 'name', e.target.value)}
              />
            </div>
            <div>
               <label className="input-label">Link URL</label>
               <input
                type="text"
                className="input-field"
                placeholder="https://..."
                value={proj.link}
                onChange={(e) => updateItem('projects', proj.id, 'link', e.target.value)}
              />
            </div>
          </div>
          
          <div>
             <label className="input-label">Description</label>
             <textarea
                className="input-field min-h-[100px] mb-2"
                value={proj.description}
                onChange={(e) => updateItem('projects', proj.id, 'description', e.target.value)}
              />
              <div className="flex gap-3">
                 <button 
                   onClick={() => onImprove(proj.description, `Project Description for ${proj.name}`, "projects", proj.id)}
                   disabled={isGenerating}
                   className="action-btn-text text-orange-600 hover:text-orange-700"
                 >
                   <Sparkles size={14} /> Improve with AI
                 </button>
              </div>
          </div>
        </div>
      ))}
      <button
        onClick={() => addItem('projects', { id: Date.now().toString(), name: '', description: '', link: '' })}
        className="w-full py-3 border-2 border-dashed border-stone-300 rounded-lg text-stone-500 hover:border-orange-500 hover:text-orange-600 hover:bg-orange-50/50 transition-all flex items-center justify-center gap-2 font-medium"
      >
        <Plus size={18} /> Add Project
      </button>
    </div>
  );

  const renderSkills = () => (
    <div className="animate-in fade-in duration-300">
       <div className="bg-white p-6 rounded-lg border border-stone-200 shadow-sm">
          <label className="input-label mb-4 block">Skills List</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {data.skills.map((skill) => (
              <div key={skill.id} className="flex gap-2 items-center group">
                <div className="flex-grow relative">
                  <input
                    type="text"
                    className="input-field"
                    value={skill.name}
                    onChange={(e) => updateItem('skills', skill.id, 'name', e.target.value)}
                  />
                </div>
                 <button
                  onClick={() => removeItem(data.skills, skill.id, 'skills')}
                  className="text-stone-300 hover:text-red-500 p-2 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={() => addItem('skills', { id: Date.now().toString(), name: '', level: 3 })}
            className="mt-6 w-full py-3 border-2 border-dashed border-stone-300 rounded-lg text-stone-500 hover:border-orange-500 hover:text-orange-600 hover:bg-orange-50/50 transition-all flex items-center justify-center gap-2 font-medium"
          >
            <Plus size={18} /> Add Skill
          </button>
       </div>
    </div>
  );

  // --- Render Tabs ---
  const tabs: { id: Tab; icon: any; label: string }[] = [
    { id: 'Personal', icon: User, label: 'Personal' },
    { id: 'Experience', icon: Briefcase, label: 'Experience' },
    { id: 'Education', icon: GraduationCap, label: 'Education' },
    { id: 'Projects', icon: Rocket, label: 'Projects' },
    { id: 'Skills', icon: Code, label: 'Skills' },
  ];

  return (
    <div className="h-full flex flex-col">
      
      {/* Top Section: Global Context Inputs */}
      <div className="bg-white p-6 border-b border-stone-200 flex-shrink-0">
        <div className="space-y-4">
           {/* Target Role */}
           <div>
              <label className="flex items-center gap-2 text-xs font-bold text-orange-800 uppercase tracking-wider mb-1.5">
                <Target size={12} /> Target Role / Job Title
              </label>
              <input 
                type="text" 
                className="w-full bg-orange-50/50 border border-orange-100 text-stone-800 text-sm rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all placeholder:text-stone-400"
                placeholder="e.g. Senior React Developer"
                value={data.targetRole || ''}
                onChange={(e) => handleInputChange('targetRole', e.target.value)}
              />
           </div>
           
           {/* Industry Keywords */}
           <div>
              <label className="flex items-center gap-2 text-xs font-bold text-orange-800 uppercase tracking-wider mb-1.5">
                <Hash size={12} /> Industry Keywords / Jargon (Optional)
              </label>
              <input 
                type="text" 
                className="w-full bg-orange-50/50 border border-orange-100 text-stone-800 text-sm rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all placeholder:text-stone-400"
                placeholder="e.g. Microservices, AWS, CI/CD, Agile (Guides AI output)"
                value={data.industryKeywords || ''}
                onChange={(e) => handleInputChange('industryKeywords', e.target.value)}
              />
           </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-stone-200 bg-white px-2 overflow-x-auto no-scrollbar flex-shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-4 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'border-orange-500 text-orange-600'
                : 'border-transparent text-stone-500 hover:text-stone-700 hover:border-stone-200'
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Form Content */}
      <div className="flex-grow overflow-y-auto p-6 bg-white custom-scrollbar">
        {activeTab === 'Personal' && renderPersonal()}
        {activeTab === 'Experience' && renderExperience()}
        {activeTab === 'Education' && renderEducation()}
        {activeTab === 'Projects' && renderProjects()}
        {activeTab === 'Skills' && renderSkills()}
      </div>

      {/* Styles Injection */}
      <style>{`
        .input-label {
          display: block;
          font-size: 0.75rem;
          font-weight: 600;
          color: #78716c;
          margin-bottom: 0.35rem;
        }
        .input-field {
          width: 100%;
          padding: 0.6rem 0.75rem;
          border: 1px solid #e7e5e4;
          border-radius: 0.375rem;
          background-color: #ffffff;
          color: #1c1917;
          font-size: 0.9rem;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .input-field:focus {
          border-color: #f97316;
          box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.1);
        }
        .input-field::placeholder {
          color: #d6d3d1;
        }
        .action-btn-secondary {
          font-size: 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          color: #ea580c;
          background: #fff7ed;
          padding: 0.25rem 0.5rem;
          border-radius: 0.25rem;
          font-weight: 500;
          border: 1px solid #ffedd5;
          transition: all 0.2s;
        }
        .action-btn-secondary:hover:not(:disabled) {
          background: #ffedd5;
          border-color: #fed7aa;
        }
        .action-btn-text {
          font-size: 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.35rem;
          color: #78716c;
          font-weight: 500;
          transition: color 0.2s;
        }
        .action-btn-text:hover {
          color: #44403c;
        }
      `}</style>
    </div>
  );
};