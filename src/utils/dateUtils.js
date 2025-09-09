// 工具函数：获取日期所在周的范围（周一到周日）
export const getWeekRange = (dateString) => {
    const date = new Date(dateString);
    const dayOfWeek = date.getDay(); // 0（周日）到6（周六）

    // 计算周一（如果当前是周日，则向前推6天；否则推到本周一）
    const monday = new Date(date);
    const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    monday.setDate(date.getDate() + diffToMonday);
    monday.setHours(0, 0, 0, 0);

    // 计算周日
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    sunday.setHours(23, 59, 59, 999);

    return { start: monday, end: sunday };
};

// 工具函数：获取日期所在月份的第一天和最后一天
export const getMonthRange = (dateString) => {
    const date = new Date(dateString);
    const start = new Date(date.getFullYear(), date.getMonth(), 1);
    const end = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    end.setHours(23, 59, 59, 999);

    return { start, end };
};

// 工具函数：获取日期所在年份的第一天和最后一天
export const getYearRange = (year) => {
    const start = new Date(year, 0, 1); // 1月1日
    const end = new Date(year, 11, 31); // 12月31日
    end.setHours(23, 59, 59, 999);

    return { start, end };
};