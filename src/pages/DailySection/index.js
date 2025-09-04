import React, { useState, useEffect } from 'react';
import { Card, List, Button, Empty, Spin, DatePicker, Tag } from 'antd';
import { PlusOutlined, CalendarOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { dailyData, simulateApiCall, getCurrentDate } from '../../utils/dataMock';
import GoalCard from '../../components/GoalCard';
// import ReviewModal from '../../components/ReviewModal';
import './style.css';

const DailySection = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(getCurrentDate());
  const [reviewVisible, setReviewVisible] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // 过滤对应日期的数据
        const filteredData = dailyData.filter(item => 
          item.date === selectedDate
        );
        const result = await simulateApiCall(filteredData);
        setData(result);
      } catch (error) {
        console.error('数据加载失败', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedDate]);

  const handleReview = (goal) => {
    setSelectedGoal(goal);
    setReviewVisible(true);
  };

  const handleSaveReview = (reviewData) => {
    console.log('保存当日复盘:', reviewData);
    setReviewVisible(false);
  };

  const handleEdit = (goal) => {
    console.log('编辑当日目标:', goal);
  };

  const handleDateChange = (date, dateString) => {
    setSelectedDate(dateString);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="daily-section">
      <div className="section-header">
        <h2>当日目标管理</h2>
        <div className="header-actions">
          <DatePicker
            value={dayjs(selectedDate)}
            onChange={handleDateChange}
            style={{ marginRight: 16 }}
          />
          <Button type="primary" icon={<PlusOutlined />}>
            新建当日目标
          </Button>
        </div>
      </div>

      {data.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="暂无当日目标"
        >
          <Button type="primary">创建第一个当日目标</Button>
        </Empty>
      ) : (
        <div className="daily-groups">
          <div className="day-group">
            <div className="day-header">
              <CalendarOutlined />
              <span className="day-title">{selectedDate}</span>
              <Tag color="blue">{data.length} 个目标</Tag>
            </div>
            
            <List
              grid={{
                gutter: 16,
                xs: 1,
                sm: 1,
                md: 2,
                lg: 3,
              }}
              dataSource={data}
              renderItem={(item) => (
                <List.Item>
                  <GoalCard
                    goal={item}
                    onEdit={handleEdit}
                    onReview={handleReview}
                    showActions={item.status !== 'completed'}
                  />
                </List.Item>
              )}
            />
          </div>
        </div>
      )}

      {/*<ReviewModal*/}
      {/*  visible={reviewVisible}*/}
      {/*  onCancel={() => setReviewVisible(false)}*/}
      {/*  onSave={handleSaveReview}*/}
      {/*  goal={selectedGoal}*/}
      {/*/>*/}
    </div>
  );
};

export default DailySection;