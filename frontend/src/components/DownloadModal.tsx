import React, { useState } from 'react';
import { Download, X, Terminal, CheckCircle2, Copy, FileText } from 'lucide-react';
import { generateProjectZip } from '../utils/sourceBundle';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({ isOpen, onClose }) => {
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);

  if (!isOpen) return null;

  const handleDownloadZip = async () => {
    try {
      setDownloading(true);
      const blob = await generateProjectZip();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'satellite-deforestation-landing.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setDownloadSuccess(true);
    } catch (err) {
      console.error('Failed to generate project archive:', err);
    } finally {
      setDownloading(false);
    }
  };

  const copyCommands = () => {
    navigator.clipboard.writeText('npm install\nnpm run dev');
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-[#080F0B]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full bg-[#101A13] border border-[#2B382E] rounded-sm p-6 sm:p-8 space-y-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#2B382E] pb-4">
          <div className="space-y-1">
            <span className="text-[11px] font-mono text-[#B6F36B] uppercase tracking-wider">
              SELF-HOSTING & LOCAL DEPLOYMENT
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#F4F4EA] font-normal">
              Download Project Source Code
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#A0ABA0] hover:text-[#F4F4EA] border border-[#2B382E] rounded-sm transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Action Button */}
        <div className="p-5 bg-[#162119] border border-[#2B382E] rounded-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-sm font-medium text-[#F4F4EA]">
              Source Archive (.ZIP)
            </div>
            <div className="text-xs text-[#A0ABA0] mt-0.5">
              Includes full React + Vite codebase, data configs, and documentation.
            </div>
          </div>
          <button
            onClick={handleDownloadZip}
            disabled={downloading}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#080F0B] bg-[#B6F36B] hover:bg-[#D1FF99] rounded-sm transition-all whitespace-nowrap cursor-pointer shadow-sm"
          >
            {downloading ? (
              <span>Packaging ZIP...</span>
            ) : downloadSuccess ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Downloaded!</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Download .ZIP</span>
              </>
            )}
          </button>
        </div>

        {/* Quick Setup Instructions */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-[#A0ABA0]">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-[#B6F36B]" />
              <span>TERMINAL RUN COMMANDS</span>
            </span>
            <button
              onClick={copyCommands}
              className="text-[#B6F36B] hover:text-[#D1FF99] flex items-center gap-1 cursor-pointer"
            >
              <Copy className="w-3 h-3" />
              <span>{copiedCmd ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
          <pre className="p-3.5 bg-[#080F0B] border border-[#2B382E] text-xs font-mono text-[#F4F4EA] rounded-sm overflow-x-auto">
            <code>
              {`# 1. Unzip and install dependencies\nnpm install\n\n# 2. Run local development server\nnpm run dev\n\n# 3. Build for production self-hosting\nnpm run build`}
            </code>
          </pre>
        </div>

        {/* Editing Guide */}
        <div className="p-4 bg-[#080F0B] border border-[#2B382E] rounded-sm text-xs text-[#A0ABA0] space-y-2">
          <div className="flex items-center gap-1.5 text-[#F4F4EA] font-medium">
            <FileText className="w-3.5 h-3.5 text-[#B6F36B]" />
            <span>How to customize text & team data:</span>
          </div>
          <ul className="list-disc pl-5 space-y-1 text-[#A0ABA0]">
            <li>Edit <code className="text-[#B6F36B]">src/data/siteContent.ts</code> to update member names, roles, or study coordinates.</li>
            <li>Replace photos or satellite assets in <code className="text-[#B6F36B]">src/assets/images/</code>.</li>
            <li>No database or API keys required — completely static and lightweight.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
