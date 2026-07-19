import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useTasks } from '../context/TaskContext';

export default function Analytics() {
  const { state } = useTasks();
  const tasks = state.tasks || [];

  const categoryData = state.categories.map(category => {
    return {
      name: category,
      value: tasks.filter(t => t.category === category).length
    };
  }).filter(c => c.value > 0);

  const statusData = [
    { name: 'Todo', value: tasks.filter(t => t.status === 'Todo').length },
    { name: 'In Progress', value: tasks.filter(t => t.status === 'In Progress').length },
    { name: 'Review', value: tasks.filter(t => t.status === 'Review').length },
    { name: 'Completed', value: tasks.filter(t => t.status === 'Completed').length },
  ];

  // Neon Electric Bento Colors
  const COLORS = ['#FF4F00', '#101010', '#888888', '#CCCCCC', '#E5E5E5'];
  const STATUS_COLORS = { 'Todo': '#888888', 'In Progress': '#FF4F00', 'Review': '#101010', 'Completed': '#222222' };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, type: "spring" }}
      className="max-w-[1600px] mx-auto space-y-8"
    >
      <div className="mb-8">
        <h2 className="text-5xl font-bold tracking-tighter mb-2">Analytics</h2>
        <p className="text-neutral-400 font-medium text-lg">Measure your productivity over time.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bento-cell p-8 h-[450px] flex flex-col">
          <h3 className="text-2xl font-bold tracking-tight mb-8">Category Breakdown</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                  labelLine={false}
                  label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: '1px solid rgba(0,0,0,0.1)', boxShadow: '0 8px 30px rgba(0,0,0,0.12)'}}
                  itemStyle={{color: '#000', fontWeight: 'bold'}}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bento-cell p-8 h-[450px] flex flex-col">
          <h3 className="text-2xl font-bold tracking-tight mb-8">Status Distribution</h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={statusData}
                margin={{ top: 20, right: 30, left: -20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#888" tick={{fontSize: 12, fontWeight: 600}} axisLine={false} tickLine={false} dy={10} />
                <YAxis stroke="#888" tick={{fontSize: 12, fontWeight: 600}} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: 'rgba(0,0,0,0.02)'}}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 8px 30px rgba(0,0,0,0.12)'}}
                  itemStyle={{fontWeight: 'bold', color: '#000'}}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={60}>
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.name]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
