
import React, { useState, useRef } from 'react';
import { ForensicMode, ScanState } from './types';
import ForensicHub from './components/ForensicHub';
import AgentTribunal from './components/AgentTribunal';
import DigitalDNAReport from './components/DigitalDNAReport';
import { performForensicAnalysis } from './services/geminiService';
import { Shield, Info, Github, Download, RefreshCw, Layers, Loader2, CheckCircle, Database } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

const App: React.FC = () => {
  const [state, setState] = useState<ScanState>({
    isScanning: false,
    progress: 0,
    mode: ForensicMode.VISUAL,
    input: null,
    report: null,
    debate: null,
  });

  const [isExporting, setIsExporting] = useState(false);
  const [isAnchoring, setIsAnchoring] = useState(false);
  const [anchorComplete, setAnchorComplete] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  const handleScan = async (mode: ForensicMode, input: string | File) => {
    setState(prev => ({ ...prev, isScanning: true, mode, input, report: null, debate: null }));
    setAnchorComplete(false);
    
    try {
      await new Promise(r => setTimeout(r, 2000));
      const { report, debate } = await performForensicAnalysis(mode, input);
      setState(prev => ({ ...prev, isScanning: false, report, debate }));
    } catch (error) {
      console.error("Forensic sweep failed:", error);
      setState(prev => ({ ...prev, isScanning: false }));
      alert("Verification server unavailable. Retrying forensic sweep...");
    }
  };

  const resetScanner = () => {
    setState({
      isScanning: false,
      progress: 0,
      mode: ForensicMode.VISUAL,
      input: null,
      report: null,
      debate: null,
    });
    setAnchorComplete(false);
  };

  const handleDownloadPDF = async () => {
    if (!reportRef.current) return;
    setIsExporting(true);

    try {
      // Capture the element as a high-quality canvas
      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        backgroundColor: '#020617',
        useCORS: true,
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width / 2, canvas.height / 2],
      });

      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 2, canvas.height / 2);
      pdf.save(`VFQ-Apex-Forensic-Report-${Date.now()}.pdf`);
    } catch (err) {
      console.error("PDF Export failed:", err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleAnchorBlockchain = async () => {
    setIsAnchoring(true);
    // Simulate high-tech hashing process
    await new Promise(r => setTimeout(r, 2500));
    setIsAnchoring(false);
    setAnchorComplete(true);
  };

  return (
    <div className="min-h-screen relative pb-24 overflow-x-hidden">
      {/* Export Overlay */}
      {isExporting && (
        <div className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-md flex flex-col items-center justify-center">
          <Loader2 className="w-12 h-12 text-cyan-400 animate-spin mb-4" />
          <h2 className="text-2xl font-black text-white uppercase tracking-widest">Sequencing DNA Report...</h2>
          <p className="text-slate-500 font-mono-tech mt-2">Encoding Forensic Evidence for PDF Export</p>
        </div>
      )}

      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/5 blur-[120px] rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      </div>

      {/* Persistent Navigation Bar */}
      <nav className="sticky top-0 z-50 obsidian-glass border-b border-white/5 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-cyan-600 rounded-xl flex items-center justify-center obsidian-glow">
            <Shield className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter text-white">
              VERIFACT QUANTUM <span className="text-cyan-500 font-medium">APEX</span>
            </h1>
            <div className="flex items-center gap-2">
               <span className="text-[10px] text-slate-500 font-mono-tech uppercase">Forensic Intel v3.4.0</span>
               <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors px-4 py-2">
            <Layers className="w-4 h-4" />
            Archives
          </button>
          <button className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all">
             Global Registry
          </button>
        </div>
      </nav>

      <main className="relative z-10 container mx-auto px-6 py-12">
        {!state.report ? (
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight">
              Evidence <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">X-Ray</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              In an era where seeing is no longer believing, VFQ verifies the digital and physical fingerprints of media using Obsidian Glass logic.
            </p>
            
            <ForensicHub onScan={handleScan} isScanning={state.isScanning} />
            
            <div className="mt-16 flex flex-wrap justify-center gap-12 opacity-40">
                <div className="flex items-center gap-3 grayscale hover:grayscale-0 transition-all">
                    <img src="https://picsum.photos/32/32?random=1" className="w-8 h-8 rounded-full" alt="AP" />
                    <span className="text-xs font-bold">Associated Press Verified</span>
                </div>
                <div className="flex items-center gap-3 grayscale hover:grayscale-0 transition-all">
                    <img src="https://picsum.photos/32/32?random=2" className="w-8 h-8 rounded-full" alt="Reuters" />
                    <span className="text-xs font-bold">Reuters Trace API</span>
                </div>
                <div className="flex items-center gap-3 grayscale hover:grayscale-0 transition-all">
                    <img src="https://picsum.photos/32/32?random=3" className="w-8 h-8 rounded-full" alt="Wayback" />
                    <span className="text-xs font-bold">Internet Archive Sync</span>
                </div>
            </div>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto">
            {/* Report Header/Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                   <button 
                     onClick={resetScanner}
                     className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-xs font-bold uppercase mb-4"
                   >
                     <RefreshCw className="w-4 h-4" />
                     New Analysis
                   </button>
                   <h2 className="text-4xl font-black">Forensic Summary</h2>
                   <p className="text-slate-500 font-mono-tech mt-2">
                     Source: {typeof state.input === 'string' ? state.input : 'Encrypted Upload'}
                   </p>
                </div>
                <div className="flex gap-4">
                  <button 
                    onClick={handleDownloadPDF}
                    disabled={isExporting}
                    className="flex-1 md:flex-none obsidian-glass hover:bg-white/10 disabled:opacity-50 px-6 py-3 rounded-2xl flex items-center justify-center gap-2 text-xs font-bold transition-all border-white/5"
                  >
                    {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4 text-cyan-400" />}
                    Export DNA PDF
                  </button>
                  <button 
                    onClick={handleAnchorBlockchain}
                    disabled={isAnchoring || anchorComplete}
                    className={`flex-1 md:flex-none px-6 py-3 rounded-2xl flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                      anchorComplete ? 'bg-emerald-600' : 'bg-cyan-600 hover:bg-cyan-500'
                    } disabled:opacity-80`}
                  >
                    {isAnchoring ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : anchorComplete ? (
                      <CheckCircle className="w-4 h-4" />
                    ) : (
                      <Database className="w-4 h-4" />
                    )}
                    {anchorComplete ? 'Anchored on Polkadot' : 'Anchor to Blockchain'}
                  </button>
                </div>
            </div>

            {/* Content Sections - Wrapped for Capture */}
            <div ref={reportRef} className="space-y-12 p-4 md:p-8 rounded-3xl bg-[#020617]">
              <section>
                 <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6 px-1 flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></div>
                   The Agentic Tribunal (Logic Panel)
                 </h3>
                 {state.debate && <AgentTribunal debate={state.debate} />}
              </section>

              <section>
                 <DigitalDNAReport report={state.report} />
              </section>

              {/* Watermark for PDF */}
              <div className="pt-8 border-t border-slate-800 text-center opacity-20 hidden pointer-events-none">
                 <p className="text-[10px] font-mono-tech tracking-tighter">VFQ-APEX-REPORT-AUTH-KEY:83892-X-99</p>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-auto py-12 border-t border-white/5">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-slate-600 text-xs gap-6">
          <div className="flex items-center gap-6">
             <a href="#" className="hover:text-white transition-colors">Privacy Encryption</a>
             <a href="#" className="hover:text-white transition-colors">Methodology</a>
             <a href="#" className="hover:text-white transition-colors">API Access</a>
          </div>
          <p className="font-mono-tech">© 2026 VERIFACT QUANTUM — APEX EDITION</p>
          <div className="flex items-center gap-4">
             <Github className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
             <Info className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
