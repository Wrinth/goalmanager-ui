import React, { useState } from 'react';
import { Modal, Form, Input, Rate, Button, message, List, Tag, Progress } from 'antd';
import { SaveOutlined, CloseOutlined } from '@ant-design/icons';
import './style.css';

const { TextArea } = Input;

const ReviewModal = ({
                         visible,
                         onCancel,
                         onSave,
                         goal,
                         relatedGoals = [], // 新增月目标数据
                         loading = false
}) => {
  const [form] = Form.useForm();
  const [rating, setRating] = useState(5);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const reviewData = {
        ...values,
        rating,
        goalId: goal.id,
        reviewedAt: new Date().toISOString()
      };

      onSave(reviewData);
      form.resetFields();
      setRating(5);
    } catch (error) {
      message.error('请填写完整信息');
    }
  };

  const handleCancel = () => {
    form.resetFields();
    setRating(5);
    onCancel();
  };

  return (
    <Modal
      open={visible}
      onCancel={handleCancel}
      footer={[
        <Button key="cancel" onClick={handleCancel} icon={<CloseOutlined />}>
          取消
        </Button>,
        <Button
          key="submit"
          type="primary"
          loading={loading}
          onClick={handleSubmit}
          icon={<SaveOutlined />}
        >
          保存复盘
        </Button>
      ]}
      width={800}
      className="review-modal"
    >
        <div className="related-goals-section">
            <h3>相关计划</h3>
            <List
                dataSource={relatedGoals}
                renderItem={item => (
                    <List.Item>
                        <div className="monthly-goal-item">
                            <div className="goal-info">
                                <span className="goal-description">{item.description}</span>
                                <Tag color={item.status === 'completed' ? 'green' : 'blue'}>
                                    {item.status === 'completed' ? '已完成' : '进行中'}
                                </Tag>
                            </div>
                            {item.progress != null &&
                                <Progress
                                    percent={item.progress}
                                    status={item.progress === 100 ? 'success' : 'active'}
                                    size="small"
                                />
                            }
                        </div>
                    </List.Item>
                )}
                locale={{ emptyText: '暂无相关计划' }}
            />
        </div>
      <Form
        form={form}
        layout="vertical"
        initialValues={{ result: '' }}
      >
        <Form.Item
          label="完成成果"
          name="result"
          rules={[{ required: true, message: '请填写完成成果' }]}
        >
          <TextArea
            rows={4}
            placeholder="请描述本次目标的完成情况和具体成果..."
            maxLength={500}
            showCount
          />
        </Form.Item>

        <Form.Item label="评分" required>
          <Rate
            value={rating}
            onChange={setRating}
            tooltips={['很差', '较差', '一般', '良好', '优秀']}
          />
          <span className="rating-text">{rating} 分</span>
        </Form.Item>

        <Form.Item
          label="总结与反思"
          name="summary"
        >
          <TextArea
            rows={3}
            placeholder="本次完成过程中的收获、经验和改进建议..."
            maxLength={300}
            showCount
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ReviewModal;