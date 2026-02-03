
import React from 'react';
import { CampaignData } from '../types';

interface Props {
  data: CampaignData[];
}

const DataTable: React.FC<Props> = ({ data }) => {
  const renderChange = (val: number, isRate: boolean = true) => {
    if (val === 0) return <span className="text-gray-400">0</span>;
    const isPositive = val > 0;
    const color = isPositive ? 'text-red-500' : 'text-green-500';
    const arrow = isPositive ? '↑' : '↓';
    const displayVal = Math.abs(val).toFixed(2);
    return (
      <div className={`flex items-center justify-end ${color} whitespace-nowrap`}>
        <span className="mr-1">{arrow}</span>
        <span>{displayVal}{isRate ? '%' : ''}</span>
      </div>
    );
  };

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow-sm border border-gray-200">
      <table className="min-w-full text-xs text-left">
        <thead className="bg-gray-50 text-gray-500 font-medium tracking-wider border-b border-gray-200">
          <tr>
            <th className="px-3 py-3 w-12 text-center sticky left-0 bg-gray-50 z-10">序号</th>
            <th className="px-3 py-3 min-w-[180px] sticky left-12 bg-gray-50 z-10 shadow-[2px_0_5px_rgba(0,0,0,0.05)]">广告活动名称</th>
            <th className="px-3 py-3 min-w-[180px]">广告组名称</th>
            <th className="px-3 py-3">托管状态</th>
            <th className="px-3 py-3">营销部门</th>
            <th className="px-3 py-3">营销负责人</th>
            <th className="px-3 py-3 min-w-[160px]">自定义时间范围</th>
            <th className="px-3 py-3 whitespace-nowrap">报告自然周</th>
            <th className="px-3 py-3 text-center">否词</th>
            
            <th className="px-3 py-3 text-right">Acos</th>
            <th className="px-3 py-3 text-right">Acos变动率</th>

            <th className="px-3 py-3 text-right">CPC</th>
            <th className="px-3 py-3 text-right">CPC变动率</th>
            
            <th className="px-3 py-3 text-right">CTR</th>
            <th className="px-3 py-3 text-right">CTR变动率</th>
            
            <th className="px-3 py-3 text-right bg-blue-50/50">CVR</th>
            <th className="px-3 py-3 text-right bg-blue-50/50">CVR变动率</th>
            
            <th className="px-3 py-3 text-right">广告花费</th>
            <th className="px-3 py-3 text-right">广告花费变动</th>

            <th className="px-3 py-3 text-right">展现量</th>
            <th className="px-3 py-3 text-right">展现量变动率</th>

            <th className="px-3 py-3 text-right">点击量</th>
            <th className="px-3 py-3 text-right">点击量变动率</th>
            
            <th className="px-3 py-3 text-right">广告销量</th>
            <th className="px-3 py-3 text-right">广告销量变动</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {data.map((row) => (
            <tr key={row.id} className="hover:bg-gray-50 transition-colors group">
              <td className="px-3 py-4 text-center text-gray-400 sticky left-0 bg-white group-hover:bg-gray-50">{row.id}</td>
              <td className="px-3 py-4 font-medium text-blue-600 truncate max-w-[180px] sticky left-12 bg-white group-hover:bg-gray-50 shadow-[2px_0_5px_rgba(0,0,0,0.05)]" title={row.campaignName}>
                {row.campaignName}
              </td>
              <td className="px-3 py-4 text-gray-600 truncate max-w-[180px]" title={row.groupName}>
                {row.groupName}
              </td>
              <td className="px-3 py-4">
                <span className={`font-medium ${
                  row.status === 'enabled' ? 'text-green-500' : 
                  row.status === 'disabled' ? 'text-red-500' : 'text-gray-500'
                }`}>
                  {row.status === 'enabled' ? '已开启' : row.status === 'disabled' ? '已关闭' : '未开启'}
                </span>
              </td>
              <td className="px-3 py-4 text-gray-500 truncate max-w-[150px]" title={row.department}>
                {row.department}
              </td>
              <td className="px-3 py-4 text-gray-700">{row.marketingOwner}</td>
              <td className="px-3 py-4 text-gray-500 whitespace-nowrap">{row.reportScope}</td>
              <td className="px-3 py-4 text-gray-500 whitespace-nowrap">{row.reportPeriod}</td>
              <td className="px-3 py-4 text-center text-gray-500">{row.negativeKeywords}</td>
              
              <td className="px-3 py-4 text-right font-medium">{row.acos.toFixed(2)}%</td>
              <td className="px-3 py-4 text-right">{renderChange(row.acosChange)}</td>

              <td className="px-3 py-4 text-right font-medium">{row.cpc.toFixed(2)}</td>
              <td className="px-3 py-4 text-right">{renderChange(row.cpcChange)}</td>
              
              <td className="px-3 py-4 text-right font-medium">{row.ctr.toFixed(2)}%</td>
              <td className="px-3 py-4 text-right">{renderChange(row.ctrChange)}</td>
              
              <td className="px-3 py-4 text-right font-bold bg-blue-50/20">{row.cvr.toFixed(2)}%</td>
              <td className="px-3 py-4 text-right bg-blue-50/20">{renderChange(row.cvrChange)}</td>
              
              <td className="px-3 py-4 text-right font-medium">{row.spend.toFixed(2)}</td>
              <td className="px-3 py-4 text-right">{renderChange(row.spendChange, false)}</td>

              <td className="px-3 py-4 text-right font-medium">{Math.floor(row.impressions).toLocaleString()}</td>
              <td className="px-3 py-4 text-right">{renderChange(row.impressionsChange)}</td>

              <td className="px-3 py-4 text-right font-medium">{Math.floor(row.clicks).toLocaleString()}</td>
              <td className="px-3 py-4 text-right">{renderChange(row.clicksChange)}</td>
              
              <td className="px-3 py-4 text-right font-medium">{row.sales.toLocaleString()}</td>
              <td className="px-3 py-4 text-right">{renderChange(row.salesChange, false)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <div className="px-4 py-3 flex items-center justify-between border-t border-gray-200 bg-white">
        <div className="flex-1 flex justify-between sm:hidden">
          <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">Previous</button>
          <button className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">Next</button>
        </div>
        <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-gray-700">
              共 <span className="font-medium">{data.length}</span> 条数据
            </p>
          </div>
          <div>
            <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
              <button className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">&lt;</button>
              <button className="bg-blue-50 border-blue-500 text-blue-600 relative inline-flex items-center px-4 py-2 border text-sm font-medium">1</button>
              <button className="bg-white border-gray-300 text-gray-500 hover:bg-gray-50 relative inline-flex items-center px-4 py-2 border text-sm font-medium">2</button>
              <button className="bg-white border-gray-300 text-gray-500 hover:bg-gray-50 relative inline-flex items-center px-4 py-2 border text-sm font-medium">3</button>
              <button className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">&gt;</button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
