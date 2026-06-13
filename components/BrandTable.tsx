
import React from 'react';
import { BrandInfo } from '../types';

interface BrandTableProps {
  brands: BrandInfo[];
}

const BrandTable: React.FC<BrandTableProps> = ({ brands }) => {
  if (brands.length === 0) return null;

  const renderValue = (val: string, isLink: boolean = false) => {
    const isMissing = val.toLowerCase().includes('unable to find');
    if (isMissing) {
      return <span className="text-gray-400 italic text-[11px] leading-tight block">Not found</span>;
    }
    if (isLink) {
      const href = val.startsWith('http') ? val : `https://${val}`;
      return (
        <a 
          href={href} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-indigo-600 hover:text-indigo-800 font-bold hover:underline break-all inline-flex items-center gap-1 group"
        >
          {val.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
          <svg className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      );
    }
    return <span className="text-slate-700 font-medium">{val}</span>;
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden mt-8">
      <div className="px-8 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Intelligence Report</h3>
          <p className="text-xs text-slate-500 mt-0.5">Automated wholesale & Amazon policy analysis</p>
        </div>
        <div className="flex items-center space-x-3 text-xs font-bold text-slate-400">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500"></span> Verified
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-slate-300"></span> Missing
          </span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 border-collapse">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest">Brand Name</th>
              <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest">Official Website</th>
              <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest">Wholesale Portal</th>
              <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest">Policies</th>
              <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest">Contacts</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-100">
            {brands.map((brand) => (
              <tr key={brand.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-6 align-top">
                  <div className="flex items-start flex-col gap-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-900">{brand.name}</span>
                      {brand.status === 'processing' && (
                        <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                      )}
                    </div>
                    <div className="text-[10px] text-slate-400 font-medium">
                      {brand.address.includes('Unable') ? 'Location TBD' : brand.address}
                    </div>
                    {/* Display search grounding sources as required by guidelines */}
                    {brand.sources && brand.sources.length > 0 && (
                      <div className="mt-3">
                        <span className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Grounding Sources</span>
                        <div className="flex flex-wrap gap-1">
                          {brand.sources.slice(0, 3).map((source, idx) => (
                            <a 
                              key={idx}
                              href={source}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[9px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded hover:bg-slate-200 transition-colors truncate max-w-[80px]"
                              title={source}
                            >
                              Source {idx + 1}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-6 align-top">
                  <div className="text-xs">
                    {renderValue(brand.website, !brand.website.toLowerCase().includes('unable'))}
                  </div>
                </td>
                <td className="px-6 py-6 align-top">
                  <div className="space-y-3">
                    <div>
                      <span className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Application URL</span>
                      <div className="text-xs">{renderValue(brand.wholesaleUrl, !brand.wholesaleUrl.toLowerCase().includes('unable'))}</div>
                    </div>
                    <div>
                      <span className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Decision Maker</span>
                      <div className="text-xs flex flex-col gap-1">
                        {renderValue(brand.contactPerson)}
                        {!brand.linkedinUrl.toLowerCase().includes('unable') && (
                          <a 
                            href={brand.linkedinUrl.startsWith('http') ? brand.linkedinUrl : `https://${brand.linkedinUrl}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-[10px] text-blue-600 hover:text-blue-800 font-bold"
                          >
                            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                            LinkedIn Profile ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-6 align-top min-w-[200px]">
                  <div className="space-y-4">
                    <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                      <span className="block text-[9px] font-bold text-slate-400 uppercase mb-1">MAP Pricing</span>
                      <div className="text-xs text-slate-600 leading-relaxed italic line-clamp-2 hover:line-clamp-none transition-all">{renderValue(brand.mapPolicy)}</div>
                    </div>
                    <div className="bg-indigo-50/50 p-2 rounded-lg border border-indigo-100/50">
                      <span className="block text-[9px] font-bold text-indigo-400 uppercase mb-1">Amazon Stance</span>
                      <div className="text-xs text-indigo-900/80 leading-relaxed font-medium line-clamp-2 hover:line-clamp-none transition-all">{renderValue(brand.amazonPolicy)}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-6 align-top">
                  <div className="space-y-3">
                    <div>
                      <span className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Primary Email</span>
                      <div className="text-xs">
                        {brand.email.toLowerCase().includes('unable') ? (
                          renderValue(brand.email)
                        ) : (
                          <a href={`mailto:${brand.email}`} className="text-indigo-600 hover:underline font-bold truncate block max-w-[150px]">
                            {brand.email}
                          </a>
                        )}
                      </div>
                    </div>
                    <div>
                      <span className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Phone Line</span>
                      <div className="text-xs font-mono text-slate-600">{renderValue(brand.phone)}</div>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BrandTable;
