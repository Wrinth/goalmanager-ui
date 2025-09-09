import React, { useState, useEffect } from 'react';
import { Card, List, Button, Empty, Spin, Tag, DatePicker, Space, Divider, Progress, message } from 'antd';
import { PlusOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { categories, categoryColors, statusMap } from '../../utils/constants';
import { monthlyData, weeklyData, dailyData, simulateApiCall, getCurrentWeek } from '../../utils/dataMock';
import { getMonthRange } from '../../utils/dateUtils';
import GoalModal from '../../components/GoalModal';
import ReviewModal from '../../components/ReviewModal';
import './style.css';

const WeeklySection = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalVisible, setModalVisible] = useState(false);
    const [modalLoading, setModalLoading] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedWeek, setSelectedWeek] = useState(getCurrentWeek());
    const [reviewModalVisible, setReviewModalVisible] = useState(false);
    const [selectedGoal, setSelectedGoal] = useState(null);
    const [editingGoal, setEditingGoal] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                // 过滤对应周的数据
                const filteredData = weeklyData.filter(item =>
                    dayjs(item.week).isSame(dayjs(selectedWeek), 'week')
                );
                const result = await simulateApiCall(filteredData);
                setData(result);
            } catch (error) {
                console.error('数据加载失败', error);
                message.error('数据加载失败');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [selectedWeek]);

    // 检查目标是否可编辑（当前或未来周）
    const canEditGoal = (goalWeek) => {
        return dayjs(goalWeek).isSame(dayjs(), 'week') || dayjs(goalWeek).isAfter(dayjs(), 'week');
    };

    // 获取与周目标相关的日目标
    const getRelatedDailyGoalsByWeeklyPlanId = (weeklyPlanId) => {
        return dailyData.filter(day =>
            day.relatedWeeklyPlanId === weeklyPlanId
        );
    };

    // 根据周计划日期获取关联的月计划
    const getRelatedMonthlyGoalsByWeeklyPlanDate = (weeklyDate) => {
        const weeklyDateObj = new Date(weeklyDate);
        const monthRange = getMonthRange(weeklyDate);

        return monthlyData.filter(month => {
            const monthDate = new Date(month.month);
            return monthDate >= monthRange.start && monthDate <= monthRange.end;
        });
    };

    // 检查是否可添加目标（当前或未来周）
    const canAddGoals = dayjs(selectedWeek).isSame(dayjs(), 'week') || dayjs(selectedWeek).isAfter(dayjs(), 'week');

    const handleAddGoal = (category) => {
        setSelectedCategory(category);
        setModalVisible(true);
    };

    const handleEditGoal = (goal) => {
        setSelectedCategory(goal.category);
        setEditingGoal(goal);
        setModalVisible(true);
    };

    const handleModalSubmit = async (values) => {
        setModalLoading(true);
        try {
            // 模拟API调用
            await simulateApiCall(null, 1000);

            if (editingGoal) {
                // 编辑现有目标
                setData(prev => prev.map(item =>
                    item.id === editingGoal.id ? { ...item, ...values } : item
                ));
                message.success('目标更新成功');
            } else {
                // 添加新目标
                const newGoal = {
                    id: Date.now(),
                    weeklyPlanId: `WP-${dayjs(values.week).format('YYYYMMDD')}-${Date.now()}`,
                    userId: "user-001",
                    ...values,
                    progress: 0,
                    status: 'not_started',
                    createdAt: new Date().toISOString().split('T')[0]
                };

                setData(prev => [...prev, newGoal]);
                message.success('目标添加成功');
            }

            setModalVisible(false);
            setEditingGoal(null);
        } catch (error) {
            message.error('操作目标失败');
        } finally {
            setModalLoading(false);
        }
    };

    const handleModalCancel = () => {
        setModalVisible(false);
        setSelectedCategory(null);
        setEditingGoal(null);
    };

    const handleViewReview = (goal) => {
        setSelectedGoal(goal);
        setReviewModalVisible(true);
    };

    const handleWeekChange = (date) => {
        setSelectedWeek(dayjs(date).startOf('week').format('YYYY-MM-DD'));
    };

    // 格式化周显示
    const formatWeek = (dateString) => {
        const start = dayjs(dateString).startOf('week').format('MM/DD');
        const end = dayjs(dateString).endOf('week').format('MM/DD');
        return `${start} - ${end}`;
    };

    return (
        <div className="weekly-section">
            <div className="section-header">
                <h2>周度目标管理</h2>
                <div className="header-actions">
                    <DatePicker
                        picker="week"
                        onChange={handleWeekChange}
                        value={dayjs(selectedWeek)}
                        format={(value) => `第${dayjs(value).week()}周 (${formatWeek(selectedWeek)})`}
                        style={{ width: 220 }}
                    />
                </div>
            </div>

            {loading ? (
                <div className="loading-container">
                    <Spin size="large" />
                </div>
            ) : (
                // 按类别分组展示
                <div className="categories-container">
                    {Object.entries(categories).map(([key, label]) => {
                        const categoryData = data.filter(item => item.category === key);
                        const categoryCount = categoryData.length;

                        return (
                            <div key={key} className="category-section">
                                <Divider orientation="left" orientationMargin={0}>
                                    <Space>
                                        <Tag color={categoryColors[key]}>{label}</Tag>
                                        <span className="category-count">({categoryCount})</span>
                                        {canAddGoals && (
                                            <Button
                                                type="dashed"
                                                size="small"
                                                icon={<PlusOutlined />}
                                                onClick={() => handleAddGoal(key)}
                                            >
                                                添加目标
                                            </Button>
                                        )}
                                    </Space>
                                </Divider>

                                {categoryData.length > 0 ? (
                                    <List
                                        dataSource={categoryData}
                                        renderItem={item => (
                                            <List.Item>
                                                <Card className="goal-card">
                                                    <div className="goal-header">
                                                        <Space>
                                                            {canEditGoal(item.week) && (
                                                                <Button
                                                                    icon={<EditOutlined />}
                                                                    size="small"
                                                                    onClick={() => handleEditGoal(item)}
                                                                >
                                                                    编辑
                                                                </Button>
                                                            )}
                                                            <Button
                                                                icon={<EyeOutlined />}
                                                                size="small"
                                                                onClick={() => handleViewReview(item)}
                                                            >
                                                                查看复盘
                                                            </Button>
                                                        </Space>
                                                    </div>

                                                    <p className="goal-description">{item.description}</p>

                                                    {item.descriptionDetail && (
                                                        <div className="goal-detail">
                                                            <Divider style={{ margin: '8px 0' }} />
                                                            <p className="detail-content">{item.descriptionDetail}</p>
                                                        </div>
                                                    )}

                                                    <div className="progress-section">
                                                        <Progress
                                                            percent={item.progress}
                                                            status={
                                                                item.status === 'completed' ? 'success' :
                                                                    item.status === 'abandoned' ? 'exception' : 'active'
                                                            }
                                                            strokeColor={statusMap[item.status].color}
                                                        />
                                                        <span className="progress-text">{item.progress}% 完成</span>
                                                    </div>

                                                    <div className="goal-footer">
                                                        <span>目标值: {item.targetValue}</span>
                                                        <Tag color={statusMap[item.status].color}>
                                                            {statusMap[item.status].text}
                                                        </Tag>
                                                    </div>
                                                </Card>
                                            </List.Item>
                                        )}
                                    />
                                ) : (
                                    <div className="empty-category">
                                        <Empty
                                            image={Empty.PRESENTED_IMAGE_SIMPLE}
                                            description={
                                                canAddGoals
                                                    ? `暂无${label}目标，请添加`
                                                    : `${formatWeek(selectedWeek)}周${label}目标已关闭添加`
                                            }
                                        >
                                            {canAddGoals && (
                                                <Button
                                                    type="primary"
                                                    icon={<PlusOutlined />}
                                                    onClick={() => handleAddGoal(key)}
                                                >
                                                    添加{label}目标
                                                </Button>
                                            )}
                                        </Empty>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            <GoalModal
                visible={modalVisible}
                onCancel={handleModalCancel}
                onSubmit={handleModalSubmit}
                loading={modalLoading}
                timeUnit="week"
                parentGoals={getRelatedMonthlyGoalsByWeeklyPlanDate(selectedWeek)}
                initialValues={editingGoal || {
                    category: selectedCategory,
                    week: selectedWeek
                }}
                isEditing={!!editingGoal}
            />

            <ReviewModal
                visible={reviewModalVisible}
                onCancel={() => setReviewModalVisible(false)}
                goal={selectedGoal}
                // 传入相关日目标数据
                relatedGoals={selectedGoal ? getRelatedDailyGoalsByWeeklyPlanId(selectedGoal.weeklyPlanId) : []}
            />
        </div>
    );
};

export default WeeklySection;