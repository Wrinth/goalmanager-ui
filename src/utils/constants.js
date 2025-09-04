export const categories = {
    career: '职业发展',
    finance: '财务目标',
    learning: '学习成长',
    health: '健康管理',
    relationship: '人际关系'
};

export const categoryColors = {
    career: 'blue',
    finance: 'green',
    learning: 'orange',
    health: 'red',
    relationship: 'purple',
    other: 'default'
};

// 新增目标描述选项
export const goalDescriptions = {
    career: [
        { value: '获得 x 次晋升', label: '获得 x 次晋升（次）' },
        { value: '完成 x 个项目', label: '完成 x 个项目（个）' },
        { value: '薪资增长 x%', label: '薪资增长 x%（百分比）' },
        { value: '获得 x 个专业认证', label: '获得 x 个专业认证（个）' },
        { value: '领导 x 人团队', label: '领导 x 人团队（人）' }
    ],
    finance: [
        { value: '存款达到 x 万', label: '存款达到 x 万（万元）' },
        { value: '年收入达到 x 万', label: '年收入达到 x 万（万元）' },
        { value: '投资收益达到 x%', label: '投资收益达到 x%（百分比）' },
        { value: '债务减少 x 万', label: '债务减少 x 万（万元）' },
        { value: '建立 x 个月应急基金', label: '建立 x 个月应急基金（月）' }
    ],
    learning: [
        { value: '深度阅读 x 本书', label: '深度阅读 x 本书（本）' },
        { value: '完成 x 门在线课程', label: '完成 x 门在线课程（门）' },
        { value: '学习 x 项新技能', label: '学习 x 项新技能（项）' },
        { value: '参加 x 次行业会议', label: '参加 x 次行业会议（次）' },
        { value: '掌握 x 门外语至B1水平', label: '掌握 x 门外语至B1水平（门）' }
    ],
    health: [
        { value: '每周运动 x 次', label: '每周运动 x 次（次/周）' },
        { value: '减重 x 公斤', label: '减重 x 公斤（公斤）' },
        { value: '跑步累计 x 公里', label: '跑步累计 x 公里（公里）' },
        { value: '体脂率降至 x%', label: '体脂率降至 x%（百分比）' },
        { value: '每日冥想 x 分钟', label: '每日冥想 x 分钟（分钟）' }
    ],
    relationship: [
        { value: '认识 x 位新朋友', label: '认识 x 位新朋友（位）' },
        { value: '组织 x 次家庭聚会', label: '组织 x 次家庭聚会（次）' },
        { value: '与 x 位重要的人深度交流', label: '与 x 位重要的人深度交流（位）' },
        { value: '参加 x 次社交活动', label: '参加 x 次社交活动（次）' },
        { value: '建立 x 个优质人脉关系', label: '建立 x 个优质人脉关系（个）' }
    ]
};

export const statusMap = {
    not_started: { text: '未开始', color: '#d9d9d9' },
    in_progress: { text: '进行中', color: '#1890ff' },
    paused: { text: '暂停中', color: '#faad14' },
    completed: { text: '已完成', color: '#52c41a' },
    abandoned: { text: '已放弃', color: '#f5222d' }
};

// 添加时间单位映射
export const timeUnits = {
    year: '年份',
    month: '月',
    week: '周',
    day: '日'
};