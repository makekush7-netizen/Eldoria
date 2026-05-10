import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getPresignedUrl } from '../../api';
import GlassCard from '../ui/GlassCard';
import AuraButton from '../ui/AuraButton';

export default function UploadModal({ isOpen, onClose, onSuccess, folder = 'submissions', accept = '.pdf' }) {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);
  const inputRef = useRef();

  const handleFile = (f) => {
    setFile(f);
    setError(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setProgress(10);
    setError(null);
    try {
      // Step 1: Get pre-signed URL from Lambda
      const { upload_url, file_url } = await getPresignedUrl(file.name, file.type, folder);
      setProgress(30);

      // Step 2: PUT file directly to S3 (browser → S3, Lambda never sees the binary)
      await fetch(upload_url, {
        method: 'PUT',
        body: file,
        headers: { 'Content-Type': file.type },
      });
      setProgress(100);
      onSuccess?.(file_url);
      onClose?.();
    } catch (err) {
      setError('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-guild-dark/40 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && onClose?.()}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            <GlassCard className="w-full max-w-md mx-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-cinzel text-lg font-bold text-guild-dark">Upload File</h2>
                <button onClick={onClose} className="text-guild-light hover:text-guild-dark text-xl">✕</button>
              </div>

              {/* Drop zone */}
              <div
                className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-200 cursor-pointer
                  ${isDragging ? 'border-aura-lavender bg-aura-lavender/10' : 'border-aura-lavender/30 hover:border-aura-lavender/60 hover:bg-aura-lavender/5'}`}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
              >
                <input ref={inputRef} type="file" accept={accept} className="hidden" onChange={(e) => handleFile(e.target.files[0])} />
                <span className="text-4xl mb-3 block">{file ? '📄' : '☁️'}</span>
                {file ? (
                  <p className="font-dm text-sm font-medium text-guild-dark">{file.name}</p>
                ) : (
                  <>
                    <p className="font-dm text-sm font-medium text-guild-mid">Drop file here or click to browse</p>
                    <p className="text-xs text-guild-light mt-1">PDF files only</p>
                  </>
                )}
              </div>

              {/* Progress bar */}
              {uploading && (
                <div className="mt-4">
                  <div className="w-full h-2 bg-white/60 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-aura-lavender to-aura-mint rounded-full"
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <p className="text-xs text-guild-light mt-1 text-center font-dm">Uploading... {progress}%</p>
                </div>
              )}

              {error && <p className="text-aura-rose text-sm font-dm mt-3 text-center">{error}</p>}

              <div className="flex gap-3 mt-6">
                <AuraButton variant="ghost" onClick={onClose} className="flex-1">Cancel</AuraButton>
                <AuraButton onClick={handleUpload} disabled={!file || uploading} className="flex-1">
                  {uploading ? 'Uploading...' : 'Upload'}
                </AuraButton>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
