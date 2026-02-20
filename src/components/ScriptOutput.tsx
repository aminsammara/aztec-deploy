import { useRef, useState } from 'react';

interface Props {
  script: string;
}

export function ScriptOutput({ script }: Props) {
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(script);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([script], { type: 'text/x-shellscript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'deploy-rollup.sh';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="border border-gray-800 rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-gray-900/50">
        <span className="text-sm font-medium text-gray-200">
          Generated Deploy Script
        </span>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="px-3 py-1.5 text-xs rounded bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
          <button
            onClick={handleDownload}
            className="px-3 py-1.5 text-xs rounded bg-gray-700 hover:bg-gray-600 text-gray-200 transition-colors"
          >
            Save .sh
          </button>
        </div>
      </div>
      <textarea
        ref={textareaRef}
        readOnly
        value={script}
        className="w-full h-96 bg-gray-950 text-green-400 font-mono text-xs p-4 resize-y border-t border-gray-800 focus:outline-none"
        spellCheck={false}
      />
    </div>
  );
}
