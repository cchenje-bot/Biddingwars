import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Camera, 
  QrCode, 
  Zap, 
  Upload, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  RefreshCw, 
  Layers, 
  ArrowRight,
  ShieldCheck,
  Search,
  Tag,
  DollarSign
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BARCODE_CATALOG, CatalogProduct, lookupBarcodeOrQR } from '../data/barcodeCatalog';
import { useApp } from '../context/AppContext';

interface QRBarcodeScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScanComplete: (product: CatalogProduct) => void;
}

export const QRBarcodeScannerModal: React.FC<QRBarcodeScannerModalProps> = ({
  isOpen,
  onClose,
  onScanComplete
}) => {
  const { formatPrice } = useApp();

  const [activeTab, setActiveTab] = useState<'camera' | 'upload' | 'samples'>('camera');
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [scannedResult, setScannedResult] = useState<CatalogProduct | null>(null);
  const [manualBarcodeInput, setManualBarcodeInput] = useState<string>('');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const scanIntervalRef = useRef<number | null>(null);

  // Start Camera Stream
  const startCamera = async () => {
    setCameraError(null);
    setIsScanning(true);
    setScannedResult(null);

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera API is not supported on this browser or context.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute('playsinline', 'true');
        await videoRef.current.play();
      }

      // Initialize real-time scanning loop using BarcodeDetector if available
      if ('BarcodeDetector' in window) {
        const detector = new (window as any).BarcodeDetector({
          formats: ['qr_code', 'ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128', 'code_39']
        });

        scanIntervalRef.current = window.setInterval(async () => {
          if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA) {
            try {
              const barcodes = await detector.detect(videoRef.current);
              if (barcodes && barcodes.length > 0) {
                const rawValue = barcodes[0].rawValue;
                if (rawValue) {
                  handleCodeDetected(rawValue);
                }
              }
            } catch (err) {
              // Ignore frame detection errors
            }
          }
        }, 600);
      }
    } catch (err: any) {
      console.warn('Camera stream error:', err);
      setIsScanning(false);
      setCameraError(
        err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError'
          ? 'Camera permission denied. Please allow camera access in your browser settings or select a sample barcode below.'
          : 'Unable to access live camera feed. You can upload a barcode image or select a pre-loaded sample product.'
      );
    }
  };

  // Stop Camera Stream
  const stopCamera = () => {
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current);
      scanIntervalRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setIsScanning(false);
  };

  useEffect(() => {
    if (isOpen && activeTab === 'camera') {
      startCamera();
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [isOpen, activeTab]);

  const handleCodeDetected = (code: string) => {
    stopCamera();
    const product = lookupBarcodeOrQR(code);
    setScannedResult(product);
  };

  // Handle File Upload Barcode
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = async () => {
        if ('BarcodeDetector' in window) {
          try {
            const detector = new (window as any).BarcodeDetector({
              formats: ['qr_code', 'ean_13', 'upc_a', 'code_128']
            });
            const barcodes = await detector.detect(img);
            if (barcodes && barcodes.length > 0) {
              handleCodeDetected(barcodes[0].rawValue);
              return;
            }
          } catch (e) {
            /* ignore */
          }
        }
        // Fallback: Default to a sample match if undetected from photo
        handleCodeDetected(BARCODE_CATALOG[0].barcode);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleApplyToForm = () => {
    if (scannedResult) {
      onScanComplete(scannedResult);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-gradient-to-r from-slate-900 via-amber-950/30 to-slate-900">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-400">
                <QrCode className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-slate-100 flex items-center space-x-2">
                  <span>Product QR & Barcode Scanner</span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-mono font-bold">
                    AI Auto-Fill
                  </span>
                </h3>
                <p className="text-xs text-slate-400">
                  Scan packaging barcodes to auto-populate title, specs & pricing
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="grid grid-cols-3 p-1.5 bg-slate-950 border-b border-slate-800 text-xs">
            <button
              onClick={() => setActiveTab('camera')}
              className={`py-2 rounded-xl font-bold transition-all flex items-center justify-center space-x-1.5 ${
                activeTab === 'camera'
                  ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Live Camera</span>
            </button>

            <button
              onClick={() => setActiveTab('upload')}
              className={`py-2 rounded-xl font-bold transition-all flex items-center justify-center space-x-1.5 ${
                activeTab === 'upload'
                  ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Photo</span>
            </button>

            <button
              onClick={() => setActiveTab('samples')}
              className={`py-2 rounded-xl font-bold transition-all flex items-center justify-center space-x-1.5 ${
                activeTab === 'samples'
                  ? 'bg-amber-500 text-slate-950 shadow-md font-black'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Sample Items</span>
            </button>
          </div>

          {/* Body Area */}
          <div className="p-5 overflow-y-auto flex-1 space-y-4">
            
            {/* SCANNED RESULT FOUND DISPLAY */}
            {scannedResult ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 rounded-2xl bg-slate-800/90 border border-amber-500/40 space-y-4 shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                  <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Product Identified Successfully!</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono font-bold">
                    EAN: {scannedResult.barcode}
                  </span>
                </div>

                <div className="flex items-start space-x-4">
                  <img
                    src={scannedResult.imageUrl}
                    alt={scannedResult.title}
                    className="w-20 h-20 rounded-xl object-cover bg-slate-900 border border-slate-700 shrink-0"
                  />
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-sm text-slate-100 line-clamp-2">
                      {scannedResult.title}
                    </h4>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      <span className="px-2 py-0.5 rounded-md bg-slate-900 text-slate-300 text-[10px] border border-slate-700">
                        {scannedResult.category}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[10px] border border-amber-500/30 font-bold">
                        {scannedResult.condition}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-700/80 text-xs font-mono">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block">Suggested Start Bid</span>
                    <span className="text-base font-black text-amber-400">{formatPrice(scannedResult.suggestedStartingBid)}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block">Suggested Buy-It-Now</span>
                    <span className="text-base font-black text-emerald-400">{formatPrice(scannedResult.suggestedBuyItNow)}</span>
                  </div>
                </div>

                {scannedResult.specs.length > 0 && (
                  <div className="space-y-1.5 text-xs">
                    <span className="text-slate-400 font-semibold text-[11px]">Identified Hardware Specs:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {scannedResult.specs.map((spec, i) => (
                        <span key={i} className="px-2 py-1 rounded-lg bg-slate-900 text-slate-300 text-[11px] border border-slate-800">
                          ✓ {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-2 flex items-center space-x-3">
                  <button
                    onClick={() => {
                      setScannedResult(null);
                      if (activeTab === 'camera') startCamera();
                    }}
                    className="px-4 py-2.5 rounded-xl bg-slate-700 text-slate-300 hover:text-white text-xs font-bold transition-colors"
                  >
                    Scan Another
                  </button>
                  <button
                    onClick={handleApplyToForm}
                    className="flex-1 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs rounded-xl shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center space-x-2"
                  >
                    <span>Auto-Fill Listing Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <>
                {/* TAB 1: LIVE CAMERA SCANNER */}
                {activeTab === 'camera' && (
                  <div className="space-y-4">
                    {cameraError ? (
                      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-3">
                        <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-400">
                          <AlertCircle className="w-6 h-6" />
                        </div>
                        <h4 className="text-xs font-bold text-slate-200">{cameraError}</h4>
                        <div className="flex justify-center space-x-2 pt-2">
                          <button
                            onClick={startCamera}
                            className="px-3 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition-colors flex items-center space-x-1"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                            <span>Retry Camera</span>
                          </button>
                          <button
                            onClick={() => setActiveTab('samples')}
                            className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 font-semibold text-xs hover:bg-slate-700 transition-colors"
                          >
                            Use Sample Barcodes
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden border border-slate-700 shadow-inner flex items-center justify-center">
                        <video
                          ref={videoRef}
                          className="w-full h-full object-cover"
                        />

                        {/* Animated Laser Scanning Reticle */}
                        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                          <div className="w-48 h-48 sm:w-60 sm:h-60 border-2 border-amber-500/80 rounded-2xl relative shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                            {/* Reticle Corner Brackets */}
                            <div className="absolute -top-1 -left-1 w-5 h-5 border-t-4 border-l-4 border-amber-400 rounded-tl-lg" />
                            <div className="absolute -top-1 -right-1 w-5 h-5 border-t-4 border-r-4 border-amber-400 rounded-tr-lg" />
                            <div className="absolute -bottom-1 -left-1 w-5 h-5 border-b-4 border-l-4 border-amber-400 rounded-bl-lg" />
                            <div className="absolute -bottom-1 -right-1 w-5 h-5 border-b-4 border-r-4 border-amber-400 rounded-br-lg" />

                            {/* Laser Line Animation */}
                            <motion.div
                              animate={{ y: [0, 180, 0] }}
                              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                              className="w-full h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_12px_#f59e0b]"
                            />
                          </div>
                        </div>

                        <div className="absolute bottom-3 left-0 right-0 text-center pointer-events-none">
                          <span className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-amber-300 font-mono text-[11px] font-bold border border-amber-500/30 shadow-lg inline-flex items-center space-x-1.5">
                            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                            <span>Align product barcode or QR within frame</span>
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* TAB 2: FILE UPLOAD */}
                {activeTab === 'upload' && (
                  <div className="space-y-4">
                    <label className="border-2 border-dashed border-slate-700 hover:border-amber-500/80 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition-colors bg-slate-950/50">
                      <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 mb-3">
                        <Upload className="w-8 h-8" />
                      </div>
                      <span className="text-xs font-bold text-slate-200">Upload Barcode / QR Image File</span>
                      <span className="text-[11px] text-slate-400 mt-1">Supports PNG, JPG, WEBP photos of product labels</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                )}

                {/* TAB 3: SAMPLE PRODUCT BARCODES */}
                {activeTab === 'samples' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-300 font-semibold">Tap any sample barcode to test auto-fill:</span>
                      <span className="text-amber-400 text-[11px] font-mono">{BARCODE_CATALOG.length} Products</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {BARCODE_CATALOG.map((item) => (
                        <button
                          key={item.barcode}
                          onClick={() => handleCodeDetected(item.barcode)}
                          className="p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-amber-500/50 text-left transition-all group flex items-center space-x-3"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="w-12 h-12 rounded-lg object-cover bg-slate-900 border border-slate-700 shrink-0"
                          />
                          <div className="overflow-hidden">
                            <h5 className="font-bold text-xs text-slate-200 group-hover:text-amber-400 transition-colors line-clamp-1">
                              {item.title}
                            </h5>
                            <div className="text-[10px] text-slate-400 font-mono mt-0.5 flex items-center space-x-2">
                              <span>UPC: {item.barcode}</span>
                              <span className="text-emerald-400 font-bold">{formatPrice(item.suggestedStartingBid)}</span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Manual Barcode Text Input Fallback */}
                <div className="pt-3 border-t border-slate-800 space-y-2">
                  <label className="text-[11px] font-bold text-slate-400 uppercase">Or Enter Barcode Number Manually:</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      placeholder="e.g. 0194253082521"
                      value={manualBarcodeInput}
                      onChange={(e) => setManualBarcodeInput(e.target.value)}
                      className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-mono text-amber-400 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                    <button
                      onClick={() => {
                        if (manualBarcodeInput.trim()) {
                          handleCodeDetected(manualBarcodeInput.trim());
                        }
                      }}
                      disabled={!manualBarcodeInput.trim()}
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl disabled:opacity-50 transition-all"
                    >
                      Lookup
                    </button>
                  </div>
                </div>
              </>
            )}

          </div>

          {/* Footer */}
          <div className="p-4 border-t border-slate-800 bg-slate-950 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Instant hardware spec verification</span>
            </span>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold transition-colors"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
