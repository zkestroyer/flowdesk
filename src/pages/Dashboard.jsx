import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useTasks } from '../context/TaskContext';
import { CheckCircle2, Clock, TrendingUp, Calendar, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';

// 3D Tilt Bento Card Component
const BentoCard = ({ children, className = "" }) => {
  const ref = useRef(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`bento-cell ${className}`}
    >
      {/* Subtle glare effect */}
      <motion.div 
        className="absolute inset-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, transparent 60%)"
        }}
      />
      <div style={{ transform: "translateZ(30px)" }} className="h-full flex flex-col relative z-20">
        {children}
      </div>
    </motion.div>
  );
};

const CustomProgress = ({ percentage }) => {
  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
        <circle 
          cx="50" cy="50" r="40" 
          fill="none" 
          stroke="currentColor" 
          className="text-neutral-100 dark:text-neutral-800" 
          strokeWidth="6" 
        />
        <motion.circle 
          cx="50" cy="50" r="40" 
          fill="none" 
          stroke="#FF4F00" 
          strokeWidth="8"
          strokeLinecap="round"
          initial={{ strokeDasharray: "0 251.2" }}
          animate={{ strokeDasharray: `${(percentage / 100) * 251.2} 251.2` }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <motion.span 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, type: "spring" }}
          className="text-5xl font-extrabold tracking-tighter"
        >
          {percentage}
        </motion.span>
        <span className="text-sm font-medium text-neutral-400">%</span>
      </div>
    </div>
  );
};

export default function Dashboard() {
  const { state } = useTasks();
  const tasks = state.tasks || [];
  
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const inProgressTasks = tasks.filter(t => t.status === 'In Progress').length;
  const totalTasks = tasks.length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const recentTasks = [...tasks].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 4);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      className="max-w-7xl mx-auto flex flex-col space-y-8 pb-12 perspective-[1000px]"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-end mb-4">
        <div>
          <h2 className="text-5xl font-bold tracking-tighter text-black dark:text-white mb-2">Dashboard</h2>
          <p className="text-neutral-400 font-medium text-lg">Here's your productivity state today.</p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-3 text-sm font-semibold text-neutral-500 dark:text-neutral-400 px-4 py-2 bg-neutral-100 dark:bg-neutral-900 rounded-full">
          <Calendar className="w-4 h-4 text-primary" />
          <span>{format(new Date(), 'EEEE, MMMM do')}</span>
        </div>
      </motion.div>

      {/* Bento Grid layout */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-6">
        
        {/* Giant Hero Cell */}
        <div className="md:col-span-4 lg:col-span-4 h-[400px]">
          <BentoCard className="p-10 bg-gradient-to-br from-neutral-900 to-black text-white dark:from-neutral-900 dark:to-black">
            <div className="flex flex-col h-full justify-between">
              <div>
                <h3 className="text-xl font-medium text-neutral-400 mb-1">Total Completion</h3>
                <p className="text-neutral-500 font-medium max-w-sm">
                  You have cleared {completedTasks} out of {totalTasks} tasks. Keep up the momentum.
                </p>
              </div>
              <div className="self-end mt-auto">
                <CustomProgress percentage={completionRate} />
              </div>
            </div>
          </BentoCard>
        </div>

        {/* Small Stat Cells */}
        <div className="md:col-span-2 lg:col-span-2 grid grid-rows-2 gap-6 h-[400px]">
          <BentoCard className="p-8 flex flex-col justify-center">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-3 rounded-full bg-neutral-100 dark:bg-neutral-800 text-primary">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <span className="font-semibold text-neutral-500">Completed</span>
            </div>
            <span className="text-6xl font-black tracking-tighter">{completedTasks}</span>
          </BentoCard>

          <BentoCard className="p-8 flex flex-col justify-center">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-3 rounded-full bg-neutral-100 dark:bg-neutral-800 text-amber-500">
                <Clock className="w-6 h-6" />
              </div>
              <span className="font-semibold text-neutral-500">In Progress</span>
            </div>
            <span className="text-6xl font-black tracking-tighter">{inProgressTasks}</span>
          </BentoCard>
        </div>

        {/* Recent Activity Cell */}
        <div className="md:col-span-4 lg:col-span-3 min-h-[300px]">
          <BentoCard className="p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold tracking-tight">Recent Activity</h3>
              <button className="flex items-center space-x-1 text-sm font-bold text-primary hover:text-primaryHover transition-colors">
                <span>View All</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-4">
              {recentTasks.length > 0 ? (
                recentTasks.map((task, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + (i * 0.1) }}
                    key={task.id} 
                    className="group flex items-center justify-between p-4 rounded-2xl bento-interactive border border-transparent dark:border-neutral-800/50"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-3 h-3 rounded-full ${task.priority === 'High' ? 'bg-red-500' : task.priority === 'Medium' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                      <div>
                        <p className="text-base font-semibold">{task.title}</p>
                        <p className="text-sm font-medium text-neutral-400">{task.category}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-neutral-200 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300">
                      {task.status}
                    </span>
                  </motion.div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-40 text-center">
                  <p className="text-neutral-400 font-medium mb-4">No recent tasks. Start building!</p>
                  <button onClick={() => window.location.href = '/tasks'} className="btn-primary py-2 px-4 text-sm">
                    Create Task
                  </button>
                </div>
              )}
            </div>
          </BentoCard>
        </div>

        {/* Quick Action Cell */}
        <div className="md:col-span-4 lg:col-span-3 min-h-[300px]">
          <BentoCard className="p-8 bg-primary text-white flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-bold tracking-tight mb-2">Create new task</h3>
              <p className="text-white/80 font-medium">Keep your workflow moving forward.</p>
            </div>
            <button 
              onClick={() => window.location.href = '/tasks'} 
              className="mt-8 bg-white text-primary font-bold text-lg py-4 rounded-bento-sm hover:scale-[0.98] transition-transform shadow-lg shadow-black/10 flex items-center justify-center space-x-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Get Started</span>
            </button>
          </BentoCard>
        </div>

      </motion.div>
    </motion.div>
  );
}
