
import React from 'react';

const InfoBanner: React.FC = () => {
  return (
    <div className="bg-blue-50 border border-blue-100 p-4 rounded-md mb-6 text-sm text-gray-700">
      <div className="mb-2">
        <span className="font-bold text-blue-700">广告活动范围：</span>
        展示所有托管过的广告组信息数据。
      </div>
      <div className="mb-2">
        <span className="font-bold text-blue-700">更新频率：</span>
        每日更新（即: <span className="text-red-500 font-medium">T-1</span>）
      </div>
      <div>
        <span className="font-bold text-blue-700">数据窗口说明：</span>
        <ul className="list-disc list-inside ml-2 mt-1 space-y-1">
          <li>
            <span className="font-semibold">KPI 看板 (页面上方 8 项数据)：</span> 固定以 <span className="font-bold underline text-blue-600">自然周</span> 为维度统计，不受下方筛选器影响。
            <ul className="list-none ml-4 text-xs text-gray-500 mt-1">
              <li>• 效果指标 (Acos 变动率、<span className="text-blue-800 font-bold">CVR 变动率</span>、销量变动)：对比数据为上个自然周与上上个自然周。</li>
              <li>• 绝对数指标 (自然周 Acos、<span className="text-blue-800 font-bold">自然周 CVR</span>、总销量等)：统计周期固定为上个自然周。</li>
            </ul>
          </li>
          <li>
            <span className="font-semibold">数据表格 (页面下方详情)：</span> 基于筛选器选择的 <span className="font-bold underline text-blue-600">自定义时间范围</span> 展示。
            <ul className="list-none ml-4 text-xs text-gray-500 mt-1">
              <li>• 表格中的“变动率”计算逻辑：所选时间段数据 vs 所选时间段的前等长周期。</li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default InfoBanner;
