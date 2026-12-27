import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, X, AlertTriangle } from 'lucide-react';

interface ConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    type?: 'danger' | 'warning';
}

export default function ConfirmationModal({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    confirmText = 'Delete All',
    cancelText = 'Cancel',
    type = 'danger'
}: ConfirmationModalProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-ink/25 backdrop-blur-[2px] z-[100] cursor-pointer"
                    />

                    {/* Modal Wrapper */}
                    <div className="fixed inset-0 flex items-center justify-center z-[110] p-4 pointer-events-none">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 30 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 30 }}
                            transition={{ 
                                type: 'spring', 
                                damping: 25, 
                                stiffness: 400,
                                mass: 0.8
                            }}
                            className="bg-white border border-line w-full max-w-[380px] rounded-xl shadow-xl overflow-hidden pointer-events-auto relative"
                        >
                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors cursor-pointer"
                            >
                                <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                            </button>

                            {/* Content */}
                            <div className="px-8 pt-10 pb-8 flex flex-col items-center">
                                {/* Icon Container */}
                                <div className={`mb-6 relative`}>
                                    <div className={`w-20 h-20 rounded-2xl flex items-center justify-center border-2 border-dashed ${
                                        type === 'danger' ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'
                                    }`}>
                                        {type === 'danger' ? (
                                            <Trash2 className="w-8 h-8 text-red-600" />
                                        ) : (
                                            <AlertTriangle className="w-8 h-8 text-amber-600" />
                                        )}
                                    </div>
                                </div>

                                <h3 className="text-xl font-semibold text-ink mb-2 tracking-tight text-center">
                                    {title}
                                </h3>
                                <p className="text-slate-600 text-sm leading-relaxed text-center mb-8 px-2">
                                    {message}
                                </p>

                                {/* Buttons Container */}
                                <div className="flex flex-col w-full gap-3">
                                    <button
                                        onClick={() => {
                                            onConfirm();
                                            onClose();
                                        }}
                                        className={`w-full py-4 rounded-2xl font-bold text-sm transition-all shadow-xl active:scale-[0.98] cursor-pointer ${
                                            type === 'danger' 
                                            ? 'bg-red-700 hover:bg-red-800 text-white shadow-none' 
                                            : 'bg-amber-700 hover:bg-amber-800 text-white shadow-none'
                                        }`}
                                    >
                                        {confirmText}
                                    </button>
                                    <button
                                        onClick={onClose}
                                        className="w-full py-3 rounded-lg bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors border border-line cursor-pointer"
                                    >
                                        {cancelText}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
