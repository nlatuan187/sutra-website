import React from 'react';
import { Image as ImageIcon, Layout } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PlaceholderProps {
  type: 'logo' | 'ui';
  label?: string;
  className?: string;
  width?: number | string;
  height?: number | string;
}

export function Placeholder({ type, label, className, width, height }: PlaceholderProps) {
  if (type === 'logo') {
    return (
      <div 
        className={cn(
          "flex items-center justify-center bg-white/5 border border-dashed border-white/20 rounded px-4 py-2 text-xs font-medium text-white/40 select-none",
          className
        )}
        style={{ width, height }}
      >
        {label || "LOGO"}
      </div>
    );
  }

  return (
    <div 
      className={cn(
        "relative overflow-hidden bg-slate-800/50 border border-white/10 rounded-xl flex flex-col items-center justify-center p-8 text-center group",
        className
      )}
      style={{ width, height }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Icon */}
      <div className="relative z-10 mb-4 p-4 bg-white/5 rounded-full ring-1 ring-white/10 shadow-lg backdrop-blur-sm">
        {label?.toLowerCase().includes('ui') ? (
          <Layout className="w-8 h-8 text-white/40" />
        ) : (
          <ImageIcon className="w-8 h-8 text-white/40" />
        )}
      </div>
      
      {/* Label */}
      <div className="relative z-10">
        <p className="text-sm font-medium text-white/60 uppercase tracking-wider">
          {label || "UI Placeholder"}
        </p>
        <p className="text-xs text-white/30 mt-1">
          Asset to be provided
        </p>
      </div>
    </div>
  );
}
