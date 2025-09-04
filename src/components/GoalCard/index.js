import React from 'react';
import { Card, Progress, Tag, Button, Space } from 'antd';
import { EditOutlined, EyeOutlined, CalendarOutlined } from '@ant-design/icons';
import './style.css';

const GoalCard = ({
  goal,
  onEdit,
  onReview,
  showActions = true
}) => {
  const {
    description,
    progress = 0,
    status,
    category,
    targetValue,
    createdAt
  } = goal;

  const statusColors = {
    'not_started': 'default',
    'in_progress': 'blue',
    'paused': 'orange',
    'completed': 'green',
    'abandoned': 'red'
  };

  const categoryNames = {
    'career': '职业发展',
    'finance': '财务目标',
    'learning': '学习成长',
    'health': '健康管理',
    'relationship': '人际关系',
    'other': '其他'
  };

  const statusTexts = {
    'not_started': '未开始',
    'in_progress': '进行中',
    'paused': '暂停',
    'completed': '已完成',
    'abandoned': '已放弃'
  };

  return (
    <Card className="goal-card">
      <div className="goal-header">
        <Space>
          <Tag color={statusColors[status]}>
            {statusTexts[status]}
          </Tag>
          <Tag color="cyan">
            {categoryNames[category]}
          </Tag>
        </Space>

        {showActions && (
          <Space>
            <Button
              icon={<EditOutlined />}
              size="small"
              onClick={() => onEdit(goal)}
            >
              编辑
            </Button>
            <Button
              icon={<EyeOutlined />}
              size="small"
              onClick={() => onReview(goal)}
            >
              复盘
            </Button>
          </Space>
        )}
      </div>

      <p className="goal-description">{description}</p>

      <div className="goal-progress">
        <Progress
          percent={progress}
          status={progress === 100 ? 'success' : 'active'}
          strokeColor={{
            '0%': '#108ee9',
            '100%': '#87d068',
          }}
        />
        <span className="progress-text">{progress}% 完成</span>
      </div>

      <div className="goal-footer">
        <Space>
          {targetValue && (
            <span className="target-value">
              目标值: {targetValue}
            </span>
          )}
          <span className="create-time">
            <CalendarOutlined />
            {new Date(createdAt).toLocaleDateString()}
          </span>
        </Space>
      </div>
    </Card>
  );
};

export default GoalCard;