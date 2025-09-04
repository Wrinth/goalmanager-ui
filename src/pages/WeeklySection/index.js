import React, { useState, useEffect } from 'react';
import { Card, List, Button, Empty, Spin, Tag, DatePicker } from 'antd';
import { PlusOutlined, CalendarOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { weeklyData, simulateApiCall, getCurrentWeek } from '../../utils/dataMock';
import GoalCard from '../../components/GoalCard';
// import ReviewModal from '../../components/ReviewModal';
import './style.css';

const WeeklySection = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedWeek, setSelectedWeek] = useState(getCurrentWeek());
  const [reviewVisible, setReviewVisible] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // 过滤对应周的数据
        const filteredData = weeklyData.filter(item =>
          item.week === selectedWeek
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
  }, [selectedWeek]);

  const handleReview = (goal) => {
    setSelectedGoal(goal);
    setReviewVisible(true);
  };

  const handleSaveReview = (reviewData) => {
    console.log('保存周度复盘:', reviewData);
    setReviewVisible(false);
  };

  const handleEdit = (goal) => {
    console.log('编辑周度目标:', goal);
  };

  const handleWeekChange = (date, dateString) => {
    setSelectedWeek(dateString);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="weekly-section">
      <div className="section-header">
        <h2>周度目标管理</h2>
        <div className="header-actions">
          <DatePicker
            picker="week"
            onChange={handleWeekChange}
            value={dayjs(selectedWeek)}
            style={{ marginRight: 16 }}
          />
          <Button type="primary" icon={<PlusOutlined />}>
            新建周度目标
          </Button>
        </div>
      </div>

      {data.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="暂无周度目标"
        >
          <Button type="primary">创建第一个周度目标</Button>
        </Empty>
      ) : (
        <div className="weekly-groups">
          <div className="week-group">
            <div className="week-header">
              <CalendarOutlined />
              <span className="week-title">第 {selectedWeek} 周</span>
              <Tag color="blue">{data.length} 个目标</Tag>
            </div>

            <List
              grid={{
                gutter: 16,
                xs: 1,
                sm: 1,
                md: 2,
                lg: 2,
                xl: 3,
              }}
              dataSource={data}
              renderItem={(item) => (
                <List.Item>
                  <GoalCard
                    goal={item}
                    onEdit={handleEdit}
                    onReview={handleReview}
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

export default WeeklySection;