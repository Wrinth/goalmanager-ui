// 拆分后的模拟数据结构
export const yearlyData = [
    {
        id: 1,
        yearlyGoalId: "YG-2024-001",
        userId: "user-001",
        year: 2024,
        category: 'career',
        description: '完成技术提升并通过晋升评审，掌握3项新技术',
        descriptionDetail: '重点学习React 18新特性、Node.js性能优化和分布式系统设计',
        targetValue: 1,
        progress: 40,
        status: 'in_progress',
        createdAt: '2024-01-01'
    },
    {
        id: 2,
        yearlyGoalId: "YG-2024-002",
        userId: "user-001",
        year: 2024,
        category: 'learning',
        description: '完成React、Node.js和数据库的系统学习',
        descriptionDetail: '通过Udemy课程和实际项目实践掌握核心概念',
        targetValue: 3,
        progress: 100,
        status: 'completed',
        createdAt: '2024-01-15'
    },
    {
        id: 3,
        yearlyGoalId: "YG-2024-003",
        userId: "user-001",
        year: 2024,
        category: 'health',
        description: '通过规律运动和健康饮食达成减重目标',
        targetValue: 10,
        progress: 60,
        status: 'in_progress',
        createdAt: '2024-02-01'
    }
];

export const monthlyData = [
    {
        id: 1,
        monthlyPlanId: "MP-202409-001",
        userId: "user-001",
        relatedYearlyGoalId: "YG-2024-001",
        month: '2024-09-01',
        category: 'career',
        description: '编写5篇技术文档和案例研究',
        descriptionDetail: '包括React最佳实践2篇、Node.js调试技巧1篇、数据库优化2篇',
        targetValue: 5,
        progress: 60,
        status: 'in_progress',
        createdAt: '2024-09-01'
    },
    {
        id: 2,
        monthlyPlanId: "MP-202410-001",
        userId: "user-001",
        relatedYearlyGoalId: "YG-2024-001",
        month: '2024-10-01',
        category: 'career',
        description: '完成3次内部技术分享和1次外部会议演讲',
        descriptionDetail: '主题包括React性能优化、微服务架构设计、WebAssembly应用',
        targetValue: 4,
        progress: 0,
        status: 'not_started',
        createdAt: '2024-09-15'
    },
    {
        id: 3,
        monthlyPlanId: "MP-202403-001",
        userId: "user-001",
        relatedYearlyGoalId: "YG-2024-002",
        month: '2024-03-01',
        category: 'learning',
        description: '掌握React高级特性和生态工具',
        targetValue: 1,
        progress: 100,
        status: 'completed',
        createdAt: '2024-03-01'
    },
    {
        id: 4,
        monthlyPlanId: "MP-202405-001",
        userId: "user-001",
        relatedYearlyGoalId: "YG-2024-002",
        month: '2024-05-01',
        category: 'learning',
        description: '学习Express、MongoDB和API设计',
        targetValue: 1,
        progress: 100,
        status: 'completed',
        createdAt: '2024-05-01'
    },
    {
        id: 5,
        monthlyPlanId: "MP-202409-002",
        userId: "user-001",
        relatedYearlyGoalId: "YG-2024-003",
        month: '2024-09-01',
        category: 'health',
        description: '执行健康饮食计划，控制每日热量摄入',
        targetValue: 30,
        progress: 70,
        status: 'in_progress',
        createdAt: '2024-09-01'
    },
    {
        id: 6,
        monthlyPlanId: "MP-202401-001",
        userId: "user-001",
        relatedYearlyGoalId: "YG-2024-001",
        month: '2024-01-01',
        category: 'career',
        description: '学习React基础知识',
        targetValue: 1,
        progress: 100,
        status: 'completed',
        createdAt: '2024-01-01'
    },
    {
        id: 7,
        monthlyPlanId: "MP-202402-001",
        userId: "user-001",
        relatedYearlyGoalId: "YG-2024-001",
        month: '2024-02-01',
        category: 'career',
        description: '掌握React状态管理和Hooks',
        targetValue: 1,
        progress: 100,
        status: 'completed',
        createdAt: '2024-02-01'
    },
    {
        id: 8,
        monthlyPlanId: "MP-202406-001",
        userId: "user-001",
        relatedYearlyGoalId: "YG-2024-001",
        month: '2024-06-01',
        category: 'career',
        description: '研究React性能优化',
        targetValue: 1,
        progress: 100,
        status: 'completed',
        createdAt: '2024-06-01'
    },
    {
        id: 9,
        monthlyPlanId: "MP-202407-001",
        userId: "user-001",
        relatedYearlyGoalId: "YG-2024-003",
        month: '2024-07-01',
        category: 'health',
        description: '建立每周运动计划',
        targetValue: 12,
        progress: 100,
        status: 'completed',
        createdAt: '2024-07-01'
    },
    {
        id: 10,
        monthlyPlanId: "MP-202408-001",
        userId: "user-001",
        relatedYearlyGoalId: "YG-2024-003",
        month: '2024-08-01',
        category: 'health',
        description: '调整饮食结构',
        targetValue: 31,
        progress: 95,
        status: 'in_progress',
        createdAt: '2024-08-01'
    }
];

export const weeklyData = [
    {
        id: 1,
        weeklyPlanId: "WP-202436-001",
        userId: "user-001",
        relatedMonthlyPlanId: "MP-202409-001",
        week: '2024-09-02',
        category: 'career',
        description: '编写React高级组件开发文档',
        descriptionDetail: '重点覆盖自定义Hooks、复合组件模式和渲染优化技巧',
        targetValue: 1,
        progress: 80,
        status: 'in_progress',
        createdAt: '2024-09-02'
    },
    {
        id: 2,
        weeklyPlanId: "WP-202437-001",
        userId: "user-001",
        relatedMonthlyPlanId: "MP-202409-001",
        week: '2024-09-09',
        category: 'career',
        description: '总结Node.js性能优化和最佳实践',
        descriptionDetail: '包含事件循环优化、内存泄漏排查和集群部署方案',
        targetValue: 1,
        progress: 40,
        status: 'in_progress',
        createdAt: '2024-09-08'
    },
    {
        id: 3,
        weeklyPlanId: "WP-202436-002",
        userId: "user-001",
        relatedMonthlyPlanId: "MP-202409-002",
        week: '2024-09-02',
        category: 'health',
        description: '严格执行饮食计划，记录每日摄入',
        targetValue: 7,
        progress: 85,
        status: 'in_progress',
        createdAt: '2024-09-01'
    }
];

export const dailyData = [
    {
        id: 1,
        dailyPlanId: "DP-20240903-001",
        userId: "user-001",
        relatedWeeklyPlanId: "WP-202436-001",
        date: '2024-09-03',
        category: 'career',
        description: '掌握useEffect和useContext高级用法',
        descriptionDetail: '研究useEffect的清理函数和依赖数组优化，useContext结合useReducer使用',
        targetValue: 1,
        progress: 100,
        status: 'completed',
        createdAt: '2024-09-03'
    },
    {
        id: 2,
        dailyPlanId: "DP-20240904-001",
        userId: "user-001",
        relatedWeeklyPlanId: "WP-202436-001",
        date: '2024-09-04',
        category: 'career',
        description: '总结自定义Hook的最佳实践和案例',
        descriptionDetail: '创建useFetch、useLocalStorage和useFormValidator等实用Hook',
        targetValue: 1,
        progress: 100,
        status: 'completed',
        createdAt: '2024-09-04'
    },
    {
        id: 3,
        dailyPlanId: "DP-20240905-001",
        userId: "user-001",
        relatedWeeklyPlanId: "WP-202436-001",
        date: '2024-09-05',
        category: 'career',
        description: '研究React组件性能优化方法',
        targetValue: 1,
        progress: 60,
        status: 'in_progress',
        createdAt: '2024-09-05'
    },
    {
        id: 4,
        dailyPlanId: "DP-20240903-002",
        userId: "user-001",
        relatedWeeklyPlanId: "WP-202436-002",
        date: '2024-09-03',
        category: 'health',
        description: '每日碳水控制在100g以内',
        targetValue: 1,
        progress: 100,
        status: 'completed',
        createdAt: '2024-09-03'
    },
    {
        id: 5,
        dailyPlanId: "DP-20240904-002",
        userId: "user-001",
        relatedWeeklyPlanId: "WP-202436-002",
        date: '2024-09-04',
        category: 'health',
        description: '确保每日蛋白质摄入达到体重1.6g/kg',
        targetValue: 1,
        progress: 100,
        status: 'completed',
        createdAt: '2024-09-04'
    },
    {
        id: 6,
        dailyPlanId: "DP-20240905-002",
        userId: "user-001",
        relatedWeeklyPlanId: "WP-202436-002",
        date: '2024-09-05',
        category: 'health',
        description: '完全避免添加糖和加工食品',
        targetValue: 1,
        progress: 75,
        status: 'in_progress',
        createdAt: '2024-09-05'
    }
];

// 模拟API请求延迟
export const simulateApiCall = (data, delay = 500) => {
    return new Promise(resolve => {
        setTimeout(() => resolve(data), delay);
    });
};

// 辅助函数：获取当前日期（YYYY-MM-DD）
export const getCurrentDate = () => {
    const now = new Date();
    return now.toISOString().split('T')[0];
};

// 辅助函数：获取当前年份
export const getCurrentYear = () => {
    return new Date().getFullYear();
};

// 辅助函数：获取当前月份（YYYY-MM）
export const getCurrentMonth = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
};

// 辅助函数：获取当前周（周一日期）
export const getCurrentWeek = () => {
    const now = new Date();
    const day = now.getDay();
    const diff = now.getDate() - day + (day === 0 ? -6 : 1); // 获取本周周一日期
    const monday = new Date(now.setDate(diff));
    return monday.toISOString().split('T')[0];
};