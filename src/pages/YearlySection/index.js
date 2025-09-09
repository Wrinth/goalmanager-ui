import React, { useState, useEffect } from 'react';
import { Card, List, Button, Empty, Spin, Tag, Select, Space, Progress, Divider, message } from 'antd';
import { PlusOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { yearlyData, monthlyData, simulateApiCall, getCurrentYear } from '../../utils/dataMock';
import { categories, categoryColors, statusMap } from '../../utils/constants';
import GoalModal from '../../components/GoalModal';
import ReviewModal from '../../components/ReviewModal';
import './style.css';

const YearlySection = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalVisible, setModalVisible] = useState(false);
    const [modalLoading, setModalLoading] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedYear, setSelectedYear] = useState(getCurrentYear());
    const [reviewModalVisible, setReviewModalVisible] = useState(false);
    const [selectedGoal, setSelectedGoal] = useState(null);
    const [editingGoal, setEditingGoal] = useState(null); // 新增状态：当前正在编辑的目标

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const filteredData = yearlyData.filter(item => item.year === selectedYear);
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
    }, [selectedYear]);

    // 检查目标是否可编辑（当前或未来年份）
    const canEditGoal = (goalYear) => {
        return goalYear >= getCurrentYear();
    };

    // 获取与年目标相关的月目标
    const getRelatedMonthlyGoals = (yearlyGoalId) => {
        return monthlyData.filter(month =>
            month.relatedYearlyGoalId === yearlyGoalId
        );
    };

    const handleAddGoal = (category) => {
        setSelectedCategory(category);
        setModalVisible(true);
    };

    // 处理编辑目标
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
                    yearlyGoalId: `YG-${values.year}-${Date.now()}`,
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
            message.error('添加目标失败');
        } finally {
            setModalLoading(false);
        }
    };

    const handleModalCancel = () => {
        setModalVisible(false);
        setSelectedCategory(null);
        setEditingGoal(null);
    };

    // 处理查看复盘按钮点击
    const handleViewReview = (goal) => {
        setSelectedGoal(goal);
        setReviewModalVisible(true);
    };

    // 检查是否可添加目标（当前或未来年份）
    const canAddGoals = selectedYear >= getCurrentYear();

    // 生成年份选项（过去5年到未来5年）
    const yearOptions = [];
    const currentYear = new Date().getFullYear();
    for (let i = currentYear - 5; i <= currentYear + 5; i++) {
        yearOptions.push({ value: i, label: `${i}年` });
    }

    return (
        <div className="yearly-section">
            <div className="section-header">
                <h2>年度目标管理</h2>
                <div className="header-actions">
                    <Select
                        value={selectedYear}
                        onChange={setSelectedYear}
                        options={yearOptions}
                        style={{ width: 120 }}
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
                                                            {canEditGoal(item.year) && (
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
                                                    : `${selectedYear}年度${label}目标已关闭添加`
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
                timeUnit="year" // 指定时间单位
                initialValues={editingGoal || {
                    category: selectedCategory,
                    year: selectedYear
                }}
                isEditing={!!editingGoal}
            />

            <ReviewModal
                visible={reviewModalVisible}
                onCancel={() => setReviewModalVisible(false)}
                goal={selectedGoal}
                // 传入相关月目标数据
                relatedGoals={selectedGoal ? getRelatedMonthlyGoals(selectedGoal.yearlyGoalId) : []}
            />
        </div>
    );
};

export default YearlySection;