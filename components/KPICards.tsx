
import React from 'react';
import { SummaryStats } from '../types';

interface Props {
  stats: SummaryStats;
}

const KPICards: React.FC<Props> = ({ stats }) => {
  const formatChange = (val: number, isPercent: boolean = true) => {
    const color = val >= 0 ? 'text-red-500' : 'text-green-500';
    const arrow = val >= 0 ? '↑' : '↓';
    return (
      <span className={`${color} font-medium`}>
        {val >= 0 ? `+${val.toFixed(2)}` : val.toFixed(2)}{isPercent ? '%' : ''} {arrow}
      </span>
    );
  };

  const formatNatural = (val: number, isPercent: boolean = true) => {
    return <span className="text-indigo-600 font-bold">{val.toFixed(2)}{isPercent ? '%' : ''}</span>;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 px-2 py-4 bg-white rounded-lg shadow-sm border border-gray-100">
      {/* Column 1: Counts */}
      <div className="flex flex-col space-y-4 border-r border-gray-100 px-4">
        <div className="flex justify-between items-center">
          <span className="text-gray-500 text-sm">自然周词词个数:</span>
          <span className="text-blue-600 font-bold">{stats.naturalWeekCount.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-500 text-sm">累计否词个数:</span>
          <span className="text-green-600 font-bold">{stats.cumulativeNegativeWords.toLocaleString()}</span>
        </div>
      </div>

      {/* Column 2: Rate Indicators (Enhanced with CVR) */}
      <div className="flex flex-col space-y-4 border-r border-gray-100 px-4">
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-gray-500 text-sm">Acos变动率: {formatChange(stats.acosChangeRate)}</span>
            <span className="text-gray-500 text-sm">自然周广告Acos: {formatNatural(stats.naturalAcos)}</span>
          </div>
          <div className="flex flex-col text-right">
            <span className="text-gray-500 text-sm">CVR变动率: {formatChange(stats.cvrChangeRate)}</span>
            <span className="text-gray-500 text-sm">自然周广告CVR: {formatNatural(stats.naturalCvr)}</span>
          </div>
        </div>
      </div>

      {/* Column 3: Volume Indicators */}
      <div className="flex flex-col space-y-4 px-4">
        <div className="flex justify-between items-center">
          <span className="text-gray-500 text-sm">广告销量变动:</span>
          {formatChange(stats.salesChange, false)}
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-500 text-sm">自然周广告总销量:</span>
          <span className="text-orange-600 font-bold">{stats.totalSales.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default KPICards;
