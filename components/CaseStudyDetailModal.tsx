"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface CaseStudyDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  study?: any;
}

export const CaseStudyDetailModal = ({
  isOpen,
  onClose,
  study,
}: CaseStudyDetailModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0F0F1A] border border-[rgba(255,255,255,0.06)] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 relative"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-[#161625] rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-[#8888AA]" />
            </button>

            {study ? (
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-white">{study.name}</h2>
                <p className="text-[#8888AA] text-lg">{study.description}</p>
                {/* Add detailed case study content here */}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-[#8888AA]">Case study details coming soon</p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
