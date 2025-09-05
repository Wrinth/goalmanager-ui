import React, { useEffect, useState } from 'react';
import { PlusOutlined } from '@ant-design/icons';
import { Modal, Form, Input, InputNumber, Select, Button, Space, message, DatePicker } from 'antd';
import moment from 'moment';
import { categories, goalDescriptions, timeUnits } from '../../utils/constants';

const { Option } = Select;

const GoalModal = ({
                             visible,
                             onCancel,
                             onSubmit,
                             initialValues,
                             loading = false,
                             timeUnit = 'year' // 新增：时间单位参数，默认年
                         }) => {
    const [form] = Form.useForm();
    const [customInputVisible, setCustomInputVisible] = useState(false);
    const [customAction, setCustomAction] = useState('');
    const [customUnit, setCustomUnit] = useState('');
    const [selectVisible, setSelectVisible] = useState(true);

    // 获取时间单位文本
    const getTimeUnitText = () => timeUnits[timeUnit] || timeUnit;

    useEffect(() => {
        if (visible) {
            form.resetFields();
            setCustomInputVisible(false);
            setCustomAction('');
            setCustomUnit('');
            setSelectVisible(true);
            if (initialValues) {
                form.setFieldsValue({
                    ...initialValues
                });
            } else {
                form.setFieldsValue({
                    category: 'career'
                });
            }
        }
    }, [visible, initialValues, form, timeUnit]);

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            const targetValue = values.targetValue;

            // 处理日期范围
            const formattedValues = {
                ...values,
                timeUnit // 添加时间单位标识
            };

            // 处理描述文本
            if (values.description && values.description.includes('x')) {
                formattedValues.description = values.description.replace('x', targetValue);
            } else if (customInputVisible && customAction && customUnit) {
                formattedValues.description = `${customAction} ${targetValue} ${customUnit}`;
            }

            onSubmit(formattedValues);
        } catch (error) {
            message.error('请填写完整信息');
        }
    };

    const handleCustomInput = () => {
        setSelectVisible(false); // 隐藏下拉框
        setCustomInputVisible(true); // 显示自定义输入区域
    };

    const addCustomDescription = () => {
        if (!customAction || !customUnit) {
            message.error('请填写完整的行动描述和单位');
            return;
        }

        const targetValue = form.getFieldValue('targetValue') || 'x';
        const customDescription = `${customAction} ${targetValue} ${customUnit}`;
        form.setFieldsValue({ description: customDescription });
        setCustomInputVisible(false);
        setSelectVisible(true); // 重新显示下拉框
    };

    const cancelCustomInput = () => {
        setCustomInputVisible(false);
        setSelectVisible(true); // 重新显示下拉框
        setCustomAction('');
        setCustomUnit('');
    };

    const currentCategory = form.getFieldValue('category') || 'career';

    return (
        <Modal
            title={`${initialValues ? '编辑' : '新建'}${getTimeUnitText()}目标`}
            visible={visible}
            onCancel={onCancel}
            onOk={handleSubmit}
            confirmLoading={loading}
            okText="确认"
            cancelText="取消"
            width={700}
        >
            <Form form={form} layout="vertical">
                <Form.Item
                    name="category"
                    label="目标分类"
                    rules={[{ required: true, message: '请选择目标分类' }]}
                >
                    <Select placeholder="选择目标分类" disabled>
                        {Object.entries(categories).map(([key, label]) => (
                            <Option key={key} value={key}>
                                {label}
                            </Option>
                        ))}
                    </Select>
                </Form.Item>

                {selectVisible && (
                    <Form.Item
                        name="description"
                        label="目标描述"
                        rules={[{ required: true, message: '请选择或输入目标描述' }]}
                    >
                        <Select
                            placeholder="请选择目标描述或自定义输入"
                            showSearch
                            optionFilterProp="children"
                            dropdownRender={menu => (
                                <div>
                                    {menu}
                                    <div style={{ padding: '8px', borderTop: '1px solid #d9d9d9' }}>
                                        <Button
                                            type="link"
                                            icon={<PlusOutlined />}
                                            onClick={handleCustomInput}
                                            style={{ width: '100%', textAlign: 'left' }}
                                        >
                                            自定义输入...
                                        </Button>
                                    </div>
                                </div>
                            )}
                        >
                            {goalDescriptions[currentCategory]?.map((item) => (
                                <Option key={item.value} value={item.value}>
                                    {item.label.replace('x', '具体数值')}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>
                )}

                {customInputVisible && (
                    <div style={{
                        padding: '16px',
                        border: '1px solid #d9d9d9',
                        borderRadius: '6px',
                        marginBottom: '16px',
                        backgroundColor: '#fafafa'
                    }}>
                        <h4>自定义目标描述</h4>
                        <Space direction="vertical" style={{ width: '100%' }} size="middle">
                            <Input
                                placeholder="输入可量化的行动（如：瘦、存款达到、每周运动）"
                                value={customAction}
                                onChange={(e) => setCustomAction(e.target.value)}
                            />
                            <Input
                                placeholder="输入单位（如：斤、万、次、公斤、公里）"
                                value={customUnit}
                                onChange={(e) => setCustomUnit(e.target.value)}
                            />
                            <Space>
                                <Button
                                    type="primary"
                                    onClick={addCustomDescription}
                                    icon={<PlusOutlined />}
                                >
                                    确认添加
                                </Button>
                                <Button onClick={cancelCustomInput}>
                                    取消
                                </Button>
                            </Space>
                        </Space>
                    </div>
                )}

                <Form.Item
                    name="targetValue"
                    label="目标值"
                    rules={[{ required: true, message: '请输入目标值' }]}
                >
                    <InputNumber
                        placeholder="请输入量化的目标值"
                        min={0}
                        style={{ width: '100%' }}
                    />
                </Form.Item>

                <Form.Item
                    name={timeUnit}
                    label={`目标${getTimeUnitText()}`}
                    rules={[{ required: true, message: `请选择目标${getTimeUnitText()}` }]}
                >
                    <InputNumber
                        placeholder="请输入目标年份"
                        min={2020}
                        max={2030}
                        style={{ width: '100%' }}
                        disabled
                    />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default GoalModal;