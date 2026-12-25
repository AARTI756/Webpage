import {
  Radar,
  BookOpen,
  FileText,
  Globe,
  QrCode,
  ShieldAlert,
  FileCheck2,
  Lock,
  Terminal,
  Images,
} from 'lucide-react';
import { ProjectItem } from '../data/projects';

interface ProjectPreviewProps {
  project: ProjectItem;
  aspect?: 'video' | 'compact';
}

export function ProjectPreview({ project, aspect = 'video' }: ProjectPreviewProps) {
  const aspectClass = aspect === 'video' ? 'aspect-video' : 'aspect-[16/10]';

  if (project.screenshots.length > 0) {
    const primary = project.screenshots[0];
    return (
      <div
        className={`relative ${aspectClass} w-full rounded-xl bg-slate-100 border border-slate-200 overflow-hidden`}
      >
        <img
          src={primary.src}
          alt={primary.caption || project.name}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
        {project.screenshots.length > 1 && (
          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium bg-white/95 text-slate-700 border border-slate-200 shadow-xs">
            <Images className="w-3 h-3 text-blue-600" />
            {project.screenshots.length}
          </span>
        )}
      </div>
    );
  }

  const renderFallbackCard = () => {
    switch (project.previewType) {
      case 'wpis':
        return (
          <div className="w-full h-full p-5 flex flex-col justify-between bg-slate-50">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                <Radar className="w-3.5 h-3.5" /> YOLOv11 + BirdNET
              </span>
              <span className="text-[11px] font-mono text-slate-500">Azure Container Apps</span>
            </div>
            <div className="grid grid-cols-3 gap-2.5 my-2">
              <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                <div className="text-[10px] text-slate-500">Vision</div>
                <div className="text-xs font-bold text-slate-800 mt-0.5">OpenCV</div>
              </div>
              <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                <div className="text-[10px] text-slate-500">Audio</div>
                <div className="text-xs font-bold text-slate-800 mt-0.5">Librosa</div>
              </div>
              <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                <div className="text-[10px] text-slate-500">API</div>
                <div className="text-xs font-bold text-blue-600 mt-0.5">FastAPI</div>
              </div>
            </div>
            <div className="text-[11px] font-mono text-slate-500">
              React.js &bull; FastAPI &bull; PostgreSQL &bull; Docker
            </div>
          </div>
        );

      case 'authlab':
        return (
          <div className="w-full h-full p-4 flex items-center justify-between gap-3 bg-slate-50">
            <div className="p-3 rounded-xl bg-white border border-slate-200">
              <ShieldAlert className="w-8 h-8 text-violet-600" />
            </div>
            <div className="flex-1 space-y-1 text-xs font-mono">
              <div className="text-slate-800 font-semibold">El Banco Bank PBL</div>
              <div className="text-slate-500">PCI DSS &bull; NIST 800-63B</div>
              <div className="text-slate-500">Lockout &amp; MFA Audit</div>
            </div>
          </div>
        );

      case 'olms':
        return (
          <div className="w-full h-full p-4 flex items-center justify-between gap-3 bg-slate-50">
            <div className="p-3 rounded-xl bg-white border border-slate-200">
              <FileCheck2 className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex-1 space-y-1 text-xs font-mono">
              <div className="text-slate-800 font-semibold">HR Workflow Engine</div>
              <div className="text-slate-500">Next.js + Prisma</div>
              <div className="text-slate-500">Role-Based Approvals</div>
            </div>
          </div>
        );

      case 'bookcore':
        return (
          <div className="w-full h-full p-4 flex items-center justify-between gap-3 bg-slate-50">
            <div className="p-3 rounded-xl bg-white border border-slate-200">
              <BookOpen className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex-1 space-y-1 text-xs font-mono">
              <div className="text-slate-800 font-semibold">Cloud Library</div>
              <div className="text-slate-500">Firestore &bull; Chart.js</div>
            </div>
          </div>
        );

      case 'artdocai':
        return (
          <div className="w-full h-full p-4 flex items-center justify-between gap-3 bg-slate-50">
            <div className="p-3 rounded-xl bg-white border border-slate-200">
              <FileText className="w-8 h-8 text-violet-600" />
            </div>
            <div className="flex-1 space-y-1 text-xs font-mono">
              <div className="text-slate-800 font-semibold">Gemini AI Suite</div>
              <div className="text-slate-500">5 Document Tools</div>
            </div>
          </div>
        );

      case 'exportpilot':
        return (
          <div className="w-full h-full p-4 flex items-center justify-between gap-3 bg-slate-50">
            <div className="p-3 rounded-xl bg-white border border-slate-200">
              <Globe className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex-1 space-y-1 text-xs font-mono">
              <div className="text-slate-800 font-semibold">Export CRM</div>
              <div className="text-slate-500">Multi-API &bull; SMTP</div>
            </div>
          </div>
        );

      case 'smartqr':
        return (
          <div className="w-full h-full p-4 flex items-center justify-between gap-3 bg-slate-50">
            <div className="p-3 rounded-xl bg-white border border-slate-200">
              <QrCode className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex-1 space-y-1 text-xs font-mono">
              <div className="text-slate-800 font-semibold">OpenCV + YOLOv8</div>
              <div className="text-slate-500">Phishing URL Check</div>
            </div>
          </div>
        );

      case 'securehire':
        return (
          <div className="w-full h-full p-4 flex items-center justify-between gap-3 bg-slate-50">
            <div className="p-3 rounded-xl bg-white border border-slate-200">
              <Lock className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex-1 space-y-1 text-xs font-mono">
              <div className="text-slate-800 font-semibold">OWASP Hardened</div>
              <div className="text-slate-500">JWT + RBAC Portal</div>
            </div>
          </div>
        );

      default:
        return (
          <div className="w-full h-full p-4 flex items-center justify-between gap-3 bg-slate-50">
            <div className="p-3 rounded-xl bg-white border border-slate-200">
              <Terminal className="w-7 h-7 text-blue-600" />
            </div>
            <div className="flex-1 space-y-1 text-xs font-mono">
              <div className="text-slate-800 font-semibold truncate">{project.category}</div>
              <div className="text-slate-500 truncate">
                {project.technologies.slice(0, 3).join(' • ')}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className={`relative ${aspectClass} w-full rounded-xl bg-slate-50 border border-slate-200 overflow-hidden`}
    >
      {renderFallbackCard()}
    </div>
  );
}
