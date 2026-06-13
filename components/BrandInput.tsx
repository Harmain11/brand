
import React, { useState } from 'react';

declare var XLSX: any;

interface BrandInputProps {
  onStart: (brands: string[]) => void;
  isProcessing: boolean;
}

const BrandInput: React.FC<BrandInputProps> = ({ onStart, isProcessing }) => {
  const [inputText, setInputText] = useState('');

  const handleProcess = () => {
    const brands = inputText.split('\n').map(b => b.trim()).filter(b => b.length > 0);
    if (brands.length > 0) onStart(brands);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    const isExcel = file.name.endsWith('.xlsx') || file.name.endsWith('.xls');

    reader.onload = (event) => {
      const content = event.target?.result;
      if (isExcel) {
        try {
          const workbook = XLSX.read(content, { type: 'array' });
          const worksheet = workbook.Sheets[workbook.SheetNames[0]];
          const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
          const extracted = jsonData.map((row: any[]) => row[0]).filter((v: any) => v && String(v).trim() !== '');
          setInputText(extracted.join('\n'));
        } catch (err) { alert("Excel parse error."); }
      } else {
        setInputText(content as string);
      }
    };
    isExcel ? reader.readAsArrayBuffer(file) : reader.readAsText(file);
  };

  return (
    <div className="p-6 space-y-5">
      <div>
        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Target Brand List</label>
        <textarea
          rows={8}
          className="block w-full rounded-xl border-slate-200 bg-slate-50/50 shadow-inner focus:border-indigo-500 focus:ring-indigo-500 text-sm p-4 border transition-all resize-none outline-none font-medium text-slate-700"
          placeholder="One brand per line..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          disabled={isProcessing}
        />
      </div>
      
      <div className="space-y-3">
        <label className="flex items-center justify-center w-full px-4 py-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl cursor-pointer transition-colors group">
          <svg className="w-4 h-4 mr-2 text-slate-400 group-hover:text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"/></svg>
          <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">Import Excel / CSV</span>
          <input type="file" className="hidden" accept=".txt,.csv,.xlsx,.xls" onChange={handleFileUpload} />
        </label>

        <button
          onClick={handleProcess}
          disabled={isProcessing || !inputText.trim()}
          className={`w-full flex items-center justify-center px-4 py-4 rounded-xl text-white font-black uppercase tracking-widest text-[11px] shadow-xl transition-all ${
            isProcessing || !inputText.trim() ? 'bg-slate-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95'
          }`}
        >
          {isProcessing ? 'Processing Queue...' : 'Execute Research'}
        </button>
      </div>
    </div>
  );
};

export default BrandInput;
