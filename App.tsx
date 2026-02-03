
import React, { useState, useMemo } from 'react';
import InfoBanner from './components/InfoBanner';
import KPICards from './components/KPICards';
import DataTable from './components/DataTable';
import MultiSelectDropdown from './components/MultiSelectDropdown';
import StatusDropdown from './components/StatusDropdown';
import { mockCampaigns, mockSummary } from './mockData';

const App: React.FC = () => {
  // Filter States
  const [selectedCampaigns, setSelectedCampaigns] = useState<string[]>([]);
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);
  const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);
  const [selectedOwners, setSelectedOwners] = useState<string[]>([]);
  const [status, setStatus] = useState<string>('托管状态');
  const [startDate, setStartDate] = useState('2026-01-19');
  const [endDate, setEndDate] = useState('2026-01-25');

  // Derive Options from Data
  const options = useMemo(() => {
    return {
      campaigns: Array.from(new Set(mockCampaigns.map(c => c.campaignName))).sort(),
      groups: Array.from(new Set(mockCampaigns.map(c => c.groupName))).sort(),
      departments: Array.from(new Set(mockCampaigns.map(c => c.department))).sort(),
      owners: Array.from(new Set(mockCampaigns.map(c => c.marketingOwner))).sort()
    };
  }, []);

  const filteredData = useMemo(() => {
    return mockCampaigns.filter(c => {
      const matchesCampaign = selectedCampaigns.length === 0 || selectedCampaigns.includes(c.campaignName);
      const matchesGroup = selectedGroups.length === 0 || selectedGroups.includes(c.groupName);
      const matchesDepartment = selectedDepartments.length === 0 || selectedDepartments.includes(c.department);
      const matchesOwner = selectedOwners.length === 0 || selectedOwners.includes(c.marketingOwner);
      const matchesStatus = status === '托管状态' || 
                           (status === '已开启' && c.status === 'enabled') ||
                           (status === '已关闭' && c.status === 'disabled') ||
                           (status === '未开启' && c.status === 'unopened');
      
      return matchesCampaign && matchesGroup && matchesDepartment && matchesOwner && matchesStatus;
    });
  }, [selectedCampaigns, selectedGroups, selectedDepartments, selectedOwners, status]);

  const resetFilters = () => {
    setSelectedCampaigns([]);
    setSelectedGroups([]);
    setSelectedDepartments([]);
    setSelectedOwners([]);
    setStatus('托管状态');
    setStartDate('2026-01-19');
    setEndDate('2026-01-25');
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-[1600px] mx-auto">
        {/* Header / Banner */}
        <InfoBanner />

        {/* Summary Statistics */}
        <KPICards stats={mockSummary} />

        {/* Integrated Filter Section based on Image Prototypes */}
        <div className="bg-white p-6 rounded shadow-sm border border-gray-100 mb-6">
          {/* Row 1: Search Specific Names */}
          <div className="flex gap-4 mb-4">
            <div className="flex-1">
              <MultiSelectDropdown 
                placeholder="请输入广告名称搜索（多选）"
                options={options.campaigns}
                selectedValues={selectedCampaigns}
                onChange={setSelectedCampaigns}
              />
            </div>
            <div className="flex-1">
              <MultiSelectDropdown 
                placeholder="请输入广告组名称搜索（多选）"
                options={options.groups}
                selectedValues={selectedGroups}
                onChange={setSelectedGroups}
              />
            </div>
          </div>

          {/* Row 2: Categorical & Owner Filters */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="w-[180px]">
              <StatusDropdown 
                value={status}
                onChange={setStatus}
              />
            </div>

            <div className="flex-1 min-w-[200px]">
              <MultiSelectDropdown 
                placeholder="请选择营销部门（多选）"
                options={options.departments}
                selectedValues={selectedDepartments}
                onChange={setSelectedDepartments}
              />
            </div>

            <div className="flex-1 min-w-[200px]">
              <MultiSelectDropdown 
                placeholder="请选择营销负责人（多选）"
                options={options.owners}
                selectedValues={selectedOwners}
                onChange={setSelectedOwners}
              />
            </div>

            {/* Date Range Picker - Styled to match inputs */}
            <div className="flex items-center space-x-2 border border-gray-200 rounded px-3 h-[40px] bg-white text-sm focus-within:ring-1 focus-within:ring-blue-500 transition-all">
               <input 
                 type="date" 
                 value={startDate} 
                 onChange={(e) => setStartDate(e.target.value)}
                 className="outline-none bg-transparent cursor-pointer text-gray-500" 
               />
               <span className="text-gray-300">至</span>
               <input 
                 type="date" 
                 value={endDate} 
                 onChange={(e) => setEndDate(e.target.value)}
                 className="outline-none bg-transparent cursor-pointer text-gray-500" 
               />
            </div>

            <div className="flex gap-2">
              <button className="bg-blue-600 hover:bg-blue-700 text-white w-10 h-10 flex items-center justify-center rounded shadow-sm transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button 
                onClick={resetFilters}
                className="w-10 h-10 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50 transition-colors"
              >
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Data Table Container */}
        <div className="relative">
          <div className="flex items-center space-x-2 mb-3 text-[11px] text-gray-500 font-medium">
             <span className="bg-blue-600 text-white px-3 py-1 rounded shadow-sm">报告自然周: 2026-05</span>
             <span className="text-gray-400">|</span>
             <span>筛选结果: {filteredData.length} 条</span>
          </div>
          <DataTable data={filteredData} />
        </div>
      </div>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { height: 6px; width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #f9fafb; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e5e7eb; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #d1d5db; }
      `}</style>
    </div>
  );
};

export default App;
