
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import BrandInput from './components/BrandInput';
import BrandTable from './components/BrandTable';
import { BrandInfo } from './types';
import { fetchBrandInfo } from './services/geminiService';

declare var XLSX: any;

const App: React.FC = () => {
  const [brands, setBrands] = useState<BrandInfo[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [apiKeyDetected, setApiKeyDetected] = useState<boolean | null>(null);

  useEffect(() => {
    // Small check to see if environment variable is reachable
    // process.env.API_KEY is handled by the builder
    setApiKeyDetected(!!(typeof process !== 'undefined' && process.env && process.env.API_KEY));
  }, []);

  const processBrands = async (brandNames: string[]) => {
    setIsProcessing(true);
    
    const initialBrands: BrandInfo[] = brandNames.map((name, index) => ({
      id: `${Date.now()}-${index}`,
      name,
      website: '',
      email: '',
      phone: '',
      address: '',
      wholesaleUrl: '',
      mapPolicy: '',
      amazonPolicy: '',
      contactPerson: '',
      linkedinUrl: '',
      sources: [],
      status: 'pending'
    }));
    
    setBrands(initialBrands);

    for (let i = 0; i < initialBrands.length; i++) {
      const currentBrand = initialBrands[i];
      setBrands(prev => prev.map(b => b.id === currentBrand.id ? { ...b, status: 'processing' } : b));

      try {
        const result = await fetchBrandInfo(currentBrand.name);
        setBrands(prev => prev.map(b => 
          b.id === currentBrand.id ? { ...b, ...result, status: 'completed' } as BrandInfo : b
        ));
      } catch (error) {
        setBrands(prev => prev.map(b => 
          b.id === currentBrand.id ? { ...b, status: 'failed', error: String(error) } : b
        ));
      }
      await new Promise(r => setTimeout(r, 3000));
    }
    setIsProcessing(false);
  };

  const exportToExcel = () => {
    if (brands.length === 0) return;
    const exportData = brands.map(b => ({
      'Brand Name': b.name,
      'Official Website': b.website,
      'Wholesale URL': b.wholesaleUrl,
      'Email': b.email,
      'Phone': b.phone,
      'Contact Person': b.contactPerson,
      'LinkedIn': b.linkedinUrl,
      'MAP Policy': b.mapPolicy,
      'Amazon Stance': b.amazonPolicy,
      'Address': b.address
    }));
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Results");
    XLSX.writeFile(workbook, `Research_${new Date().toLocaleDateString()}.xlsx`);
  };

  const stats = {
    done: brands.filter(b => b.status === 'completed' || b.status === 'failed').length,
    total: brands.length
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header />
      
      <main className="max-w-[1400px] mx-auto px-6 py-10 flex-grow w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          <div className="lg:col-span-3 space-y-6">
            {/* API Status Badge */}
            <div className={`p-3 rounded-xl border flex items-center justify-between shadow-sm transition-all ${apiKeyDetected ? 'bg-emerald-50 border-emerald-100' : 'bg-amber-50 border-amber-100'}`}>
               <div className="flex items-center gap-2">
                 <div className={`w-2 h-2 rounded-full ${apiKeyDetected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
                 <span className={`text-[10px] font-bold uppercase tracking-wider ${apiKeyDetected ? 'text-emerald-700' : 'text-amber-700'}`}>
                   {apiKeyDetected ? 'API Key Active' : 'Key Missing in Replit'}
                 </span>
               </div>
               {!apiKeyDetected && (
                 <span className="text-[9px] font-medium text-amber-600">Check Padlock 🔒 Tool</span>
               )}
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-1">
               <BrandInput onStart={processBrands} isProcessing={isProcessing} />
            </div>
            
            {brands.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Research Goal</h4>
                    <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-100">Live Queue</span>
                  </div>
                  <div className="flex items-end justify-between mb-2">
                    <span className="text-2xl font-black text-slate-800">{stats.done}<span className="text-slate-300 mx-1">/</span>{stats.total}</span>
                    <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${isProcessing ? 'text-indigo-500 bg-indigo-50' : 'text-slate-400 bg-slate-50'}`}>
                      {isProcessing ? 'Working' : 'Ready'}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-indigo-600 h-full transition-all duration-700 ease-out" 
                      style={{ width: `${stats.total > 0 ? (stats.done / stats.total * 100) : 0}%` }}
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <button
                    onClick={exportToExcel}
                    disabled={brands.length === 0 || isProcessing}
                    className="w-full flex items-center justify-center px-4 py-3 rounded-xl text-white bg-slate-900 hover:bg-slate-800 font-bold shadow-lg transition-all active:scale-[0.98] disabled:opacity-30"
                  >
                    Download Excel
                  </button>
                  <button
                    onClick={() => setBrands([])}
                    disabled={isProcessing}
                    className="w-full py-2 text-[10px] font-black text-slate-400 hover:text-red-500 uppercase tracking-widest"
                  >
                    Clear Results
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-9">
            {brands.length > 0 ? (
              <BrandTable brands={brands} />
            ) : (
              <div className="bg-white rounded-3xl border-2 border-dashed border-slate-200 h-[500px] flex flex-col items-center justify-center p-12 text-center group">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Ready to Research</h3>
                <p className="text-slate-500 max-w-sm text-sm">
                  Add some brand names on the left. Gemini AI will scan the web for contact info and wholesale portals.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="py-8 text-center bg-white border-t border-slate-100">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Replit Research Terminal v1.2</p>
      </footer>
    </div>
  );
};

export default App;
