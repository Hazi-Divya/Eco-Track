import { X } from "lucide-react";
import { useEffect } from "react";
import { cn } from "../lib/utils";

export default function Modal({ isOpen, onClose, title, children, className }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div 
        className={cn(
          "relative w-full max-w-md bg-card rounded-2xl shadow-2xl z-10 p-6 mx-4 animate-in fade-in zoom-in-95 duration-200", 
          className
        )}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-heading font-bold text-text-dark">{title}</h2>
          <button 
            onClick={onClose}
            className="p-2 -mr-2 text-text-light hover:text-text-dark hover:bg-gray-100 rounded-full transition-colors active:scale-95"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="overflow-y-auto max-h-[80vh]">
          {children}
        </div>
      </div>
    </div>
  );
}
