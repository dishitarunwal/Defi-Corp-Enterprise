import React, { useEffect, useState } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { formatCurrency, formatPercentage } from '../utils/calculations';

// Note: Replace with actual corporate ID from auth context or props
const CORPORATE_ID = 'corp_123'; 

interface AnalyticsData {
  liquidity: {
    total_treasury: number;
    deployed_capital: number;
    available_liquidity: number;
  };
  expected_yield: number;
  risk_distribution: {
    grade: string;
    count: number;
    amount: number;
  }[];
}

interface AnalyticsDashboardProps {
  data: AnalyticsData;
}

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ data }) => {

  if (!data || !data.liquidity) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Format data for charts
  const liquidityChartData = [
    { name: 'Deployed Capital', value: data.liquidity.deployed_capital },
    { name: 'Available Liquidity', value: data.liquidity.available_liquidity }
  ];

  const riskColors = {
    'A': '#10B981', // Emerald
    'B': '#3B82F6', // Blue
    'C': '#F59E0B', // Amber
    'D': '#EF4444'  // Red
  };

  return (
    <div className="space-y-8">
      {/* Key Metrics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm shadow-blue-100/50">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Treasury</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{formatCurrency(data.liquidity.total_treasury)}</p>
        </div>
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-6 text-white shadow-md shadow-blue-500/20">
          <p className="text-sm font-medium text-blue-100 uppercase tracking-wider">Expected Yield</p>
          <p className="text-3xl font-bold mt-2">{data.expected_yield}% APY</p>
          <div className="mt-2 text-sm text-blue-200">Weighted average based on active loans</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm shadow-emerald-100/50">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Active Loans</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {data.risk_distribution.reduce((acc, curr) => acc + curr.count, 0)}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Liquidity Bar Chart */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
            <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center mr-3">📊</span>
            Liquidity vs Deployed Capital
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={liquidityChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis tickFormatter={(val) => `$${val / 1000}k`} axisLine={false} tickLine={false} />
              <Tooltip 
                formatter={(value: number) => formatCurrency(value)}
                cursor={{ fill: '#F3F4F6' }}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {
                  liquidityChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#3B82F6' : '#10B981'} />
                  ))
                }
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Distribution Donut Chart */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
            <span className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center mr-3">🎯</span>
            Risk Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data.risk_distribution.filter(d => d.amount > 0)}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={110}
                paddingAngle={5}
                dataKey="amount"
                nameKey="grade"
              >
                {data.risk_distribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={riskColors[entry.grade as keyof typeof riskColors] || '#9CA3AF'} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value: number, name: string) => [formatCurrency(value), `Grade ${name}`]}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36} 
                formatter={(value) => <span className="font-medium text-gray-700">Grade {value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
