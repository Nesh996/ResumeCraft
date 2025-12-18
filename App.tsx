import React, { useState, useEffect, useRef } from 'react';
import { ResumeData, TemplateType, LoadingState } from './types';
import { ResumeEditor } from './components/ResumeEditor';
import { ResumePreview } from './components/ResumePreview';
import { JobMatcher } from './components/JobMatcher';
import { improveText, analyzeResume, generateSummary } from './services/geminiService';
import { Download, LayoutTemplate, Sparkles, Printer, FileText, FileCode, FileType, ChevronDown, HelpCircle, BookOpen } from 'lucide-react';

const INITIAL_DATA: ResumeData = {
  targetRole: 'Senior Frontend Developer',
  industryKeywords: 'Microservices, AWS, CI/CD, Agile',
  fullName: 'Alex Johnson',
  email: 'alex.johnson@example.com',
  phone: '+1 (555) 123-4567',
  location: 'San Francisco, CA',
  linkedin: 'linkedin.com/in/alexj',
  website: 'alexj.dev',
  summary: 'Results-driven software engineer with 5+ years of experience in full-stack development. Proven track record of delivering scalable web applications and optimizing system performance.',
  experience: [
    {
      id: '1',
      role: 'Senior Frontend Developer',
      company: 'Tech Solutions Inc.',
      startDate: '01/2021',
      endDate: 'Present',
      current: true,
      description: 'Architected and executed the re-platforming of a monolithic frontend to React 18, accelerating page load by 40%.\nChampioned engineering best practices through comprehensive peer code reviews and targeted mentorship for junior developers.'
    }
  ],
  education: [
    {
      id: '1',
      degree: 'B.S. Computer Science',
      school: 'University of California',
      year: '2019'
    }
  ],
  skills: [
    { id: '1', name: 'React', level: 5 },
    { id: '2', name: 'TypeScript', level: 4 },
    { id: '3', name: 'Node.js', level: 4 },
    { id: '4', name: 'Tailwind CSS', level: 4 }
  ],
  projects: [
    {
      id: '1',
      name: 'E-commerce Platform',
      description: 'Built a full-stack e-commerce platform using Next.js and Stripe integration.',
      link: 'github.com/alexj/shop'
    }
  ]
};

const App: React.FC = () => {
  const [resumeData, setResumeData] = useState<ResumeData>(() => {
    const saved = localStorage.getItem('resumeData');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });
  
  const [activeTemplate, setActiveTemplate] = useState<TemplateType>(TemplateType.MODERN);
  const [showMatcher, setShowMatcher] = useState(false);
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  const [loading, setLoading] = useState<LoadingState>({
    isGenerating: false,
    isAnalyzing: false,
    message: ''
  });

  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem('resumeData', JSON.stringify(resumeData));
  }, [resumeData]);

  const handleImproveText = async (text: string, context: string, field: string, id?: string) => {
    if (!text) return;
    setLoading({ ...loading, isGenerating: true, message: 'Improving text...' });
    
    let improved = "";
    // Pass target role and keywords for better context
    const fullContext = `${context}. Target Role: ${resumeData.targetRole || 'Not specified'}. Industry Keywords: ${resumeData.industryKeywords || 'None'}.`;

    if (field === 'summary' && text.length < 20) {
       improved = await generateSummary(resumeData);
    } else {
       improved = await improveText(text, fullContext);
    }
    
    if (field === 'experience' && id) {
      const updatedExp = resumeData.experience.map(e => e.id === id ? { ...e, description: improved } : e);
      setResumeData({ ...resumeData, experience: updatedExp });
    } else if (field === 'projects' && id) {
      const updatedProj = resumeData.projects.map(p => p.id === id ? { ...p, description: improved } : p);
      setResumeData({ ...resumeData, projects: updatedProj });
    } else if (field === 'summary') {
      setResumeData({ ...resumeData, summary: improved });
    }
    
    setLoading({ ...loading, isGenerating: false, message: '' });
  };

  const handleAnalyzeJob = async (jobDesc: string) => {
    setLoading({ ...loading, isAnalyzing: true, message: 'Analyzing match...' });
    const resumeText = `
      Name: ${resumeData.fullName}
      Target Role: ${resumeData.targetRole}
      Summary: ${resumeData.summary}
      Experience: ${resumeData.experience.map(e => `${e.role} at ${e.company}: ${e.description}`).join('\n')}
      Projects: ${resumeData.projects.map(p => `${p.name}: ${p.description}`).join('\n')}
      Skills: ${resumeData.skills.map(s => s.name).join(', ')}
      Education: ${resumeData.education.map(e => `${e.degree} from ${e.school}`).join(', ')}
    `;
    
    const result = await analyzeResume(resumeText, jobDesc);
    setLoading({ ...loading, isAnalyzing: false, message: '' });
    return result;
  };

  const handleDownloadPDF = () => {
    setShowDownloadMenu(false);
    window.print();
  };

  const handleDownloadHTML = () => {
    setShowDownloadMenu(false);
    if (!previewRef.current) return;

    const content = previewRef.current.innerHTML;
    const fullHtml = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>${resumeData.fullName} - Resume</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <style>
          body { margin: 0; padding: 0; }
          .resume-preview-container { margin: 0 auto; box-shadow: none; }
        </style>
      </head>
      <body>
        ${content}
      </body>
      </html>
    `;
    
    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resumeData.fullName.replace(/\s+/g, '_')}_Resume.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadWord = () => {
    setShowDownloadMenu(false);
    if (!previewRef.current) return;

    // Word is tricky with CSS. This is a best-effort HTML-to-Doc export.
    const content = previewRef.current.innerHTML;
    const preHtml = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>${resumeData.fullName} Resume</title></head><body>`;
    const postHtml = "</body></html>";
    const html = preHtml + content + postHtml;

    const blob = new Blob(['\ufeff', html], {
        type: 'application/msword'
    });
    
    const url = 'data:application/vnd.ms-word;charset=utf-8,' + encodeURIComponent(html);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resumeData.fullName.replace(/\s+/g, '_')}_Resume.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col font-sans text-stone-900">
      
      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-50 no-print shadow-sm">
        <div className="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Left: Brand */}
          <div className="flex items-center gap-3 w-1/4">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center text-white shadow-md">
              <LayoutTemplate size={18} />
            </div>
            <span className="font-bold text-xl tracking-tight text-stone-800">ResumeCraft</span>
          </div>
          
          {/* Center: Template Selector */}
          <div className="flex-1 flex justify-center">
             <div className="hidden md:flex items-center bg-stone-100 rounded-lg p-1">
                {Object.values(TemplateType).map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveTemplate(t)}
                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                      activeTemplate === t 
                        ? 'bg-white text-orange-600 shadow-sm' 
                        : 'text-stone-500 hover:text-stone-700'
                    }`}
                  >
                    {t}
                  </button>
                ))}
             </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3 w-1/4 justify-end">
            <button 
              onClick={() => setShowMatcher(!showMatcher)}
              className="flex items-center gap-2 text-stone-600 hover:text-stone-900 px-2 py-1.5 rounded-md hover:bg-stone-50 text-sm font-medium transition-colors"
            >
              <Sparkles size={16} />
              <span className="hidden lg:inline">ATS Check</span>
            </button>
            
            <button 
              className="flex items-center gap-2 text-stone-600 hover:text-stone-900 px-2 py-1.5 rounded-md hover:bg-stone-50 text-sm font-medium transition-colors"
            >
              <BookOpen size={16} />
              <span className="hidden lg:inline">Docs</span>
            </button>

            {/* Download Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowDownloadMenu(!showDownloadMenu)}
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-all shadow-sm active:scale-95"
              >
                <Download size={18} />
                <span className="hidden sm:inline">Export</span>
                <ChevronDown size={14} />
              </button>
              
              {showDownloadMenu && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowDownloadMenu(false)}></div>
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-stone-100 z-20 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                    <button onClick={handleDownloadPDF} className="w-full text-left px-4 py-3 text-sm text-stone-700 hover:bg-stone-50 flex items-center gap-3">
                      <Printer size={16} className="text-stone-400" />
                      <div>
                        <div className="font-medium text-stone-800">PDF Document</div>
                        <div className="text-xs text-stone-400">Print or Save as PDF</div>
                      </div>
                    </button>
                    <div className="h-px bg-stone-100"></div>
                    <button onClick={handleDownloadWord} className="w-full text-left px-4 py-3 text-sm text-stone-700 hover:bg-stone-50 flex items-center gap-3">
                      <FileType size={16} className="text-blue-500" />
                      <div>
                         <div className="font-medium text-stone-800">Word Document</div>
                         <div className="text-xs text-stone-400">Editable .doc format</div>
                      </div>
                    </button>
                     <div className="h-px bg-stone-100"></div>
                    <button onClick={handleDownloadHTML} className="w-full text-left px-4 py-3 text-sm text-stone-700 hover:bg-stone-50 flex items-center gap-3">
                      <FileCode size={16} className="text-green-500" />
                      <div>
                        <div className="font-medium text-stone-800">HTML File</div>
                        <div className="text-xs text-stone-400">Web friendly format</div>
                      </div>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full max-w-[1920px] mx-auto flex flex-col lg:flex-row h-[calc(100vh-64px)] overflow-hidden">
        
        {/* Editor (Left Side) */}
        <div className={`w-full lg:w-[45%] bg-white border-r border-stone-200 flex flex-col no-print ${showMatcher ? 'hidden lg:flex' : ''}`}>
           <ResumeEditor 
             data={resumeData} 
             onChange={setResumeData} 
             onImprove={handleImproveText}
             isGenerating={loading.isGenerating}
           />
        </div>

        {/* Job Matcher Overlay */}
        {showMatcher && (
          <div className="fixed inset-0 lg:static lg:inset-auto z-40 lg:z-auto bg-black/50 lg:bg-transparent flex items-center justify-center lg:flex lg:w-[45%] no-print p-4 lg:p-0">
             <div className="w-full max-w-lg lg:max-w-none h-full bg-white relative shadow-2xl lg:shadow-none">
                <button 
                  onClick={() => setShowMatcher(false)} 
                  className="lg:hidden absolute top-2 right-2 p-2 bg-stone-100 rounded-full"
                >
                  <ChevronDown />
                </button>
                <JobMatcher 
                  onAnalyze={handleAnalyzeJob} 
                  isAnalyzing={loading.isAnalyzing}
                  onClose={() => setShowMatcher(false)}
                />
             </div>
          </div>
        )}

        {/* Preview (Right Side) */}
        <div className={`w-full lg:flex-1 bg-stone-100/50 p-8 overflow-y-auto flex justify-center ${showMatcher ? 'hidden' : 'block'}`}>
           <div className="w-full max-w-[850px] shadow-2xl print:shadow-none">
              <ResumePreview 
                forwardedRef={previewRef}
                data={resumeData} 
                template={activeTemplate} 
              />
           </div>
        </div>
      </main>

      {/* Loading Overlay */}
      {(loading.isGenerating) && (
        <div className="fixed inset-0 bg-white/50 backdrop-blur-sm z-[60] flex items-center justify-center no-print">
          <div className="bg-white p-6 rounded-2xl shadow-xl border border-stone-200 flex flex-col items-center animate-in fade-in zoom-in duration-200">
            <div className="animate-spin h-8 w-8 border-4 border-orange-500 border-t-transparent rounded-full mb-3"></div>
            <p className="text-stone-800 font-medium text-sm">{loading.message}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;