// 计算进度工具函数
export const calculateProgress = (current, target) => {
    if (target === 0) return 0;
    return Math.min(100, Math.round((current / target) * 100));
  };
  
  // 级联更新进度（从日目标更新到年目标）
  export const cascadeUpdateProgress = (data, updatedItem, level) => {
    const updatedData = { ...data };
    
    switch (level) {
      case 'daily':
        // 更新周进度
        if (updatedItem.relatedWeeklyPlanId) {
          const weeklyPlan = updatedData.weeklyPlans.find(
            w => w.id === updatedItem.relatedWeeklyPlanId
          );
          if (weeklyPlan) {
            const relatedDailies = updatedData.dailyPlans.filter(
              d => d.relatedWeeklyPlanId === weeklyPlan.id
            );
            weeklyPlan.progress = calculateAverageProgress(relatedDailies);
          }
        }
        break;
      // 其他级别的更新逻辑...
    }
    
    return updatedData;
  };
  
  // 计算平均进度
  const calculateAverageProgress = (items) => {
    if (items.length === 0) return 0;
    const total = items.reduce((sum, item) => sum + item.progress, 0);
    return Math.round(total / items.length);
  };