import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button } from 'antd';
import { UserOutlined, LockOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useMessage } from '../../contexts/MessageContext';
import { signup, login } from '../../api/goalmanager.js'; // 导入API方法
import './style.css';

const LoginPage = ({ onLogin }) => {
    const navigate = useNavigate();
    const [isRegistering, setIsRegistering] = useState(false);
    const [loading, setLoading] = useState(false);
    const { addMessage } = useMessage();

    const handleBack = () => {
        // 直接在组件内部导航
        navigate('/welcome');
    };

    const onFinish = async (values) => {
        setLoading(true);
        try {
            if (isRegistering) {
                // 调用注册API
                const userData = await signup({
                    email: values.email,
                    password: values.password,
                    username: values.username,
                    // 以下是可选的用户属性（实际项目中应由表单收集）
                    interests: [],
                    hobbies: [],
                    strengths: []
                });
                addMessage('注册成功!', 'success');
                onLogin(userData);
            } else {
                // 调用登录API
                const userData = await login({
                    email: values.email,
                    password: values.password
                });
                addMessage('登录成功!', 'success');
                onLogin(userData);
            }
        } catch (error) {
            let errorMessage = error || '请求失败，请重试';

            addMessage(`${isRegistering ? '注册' : '登录'}失败: ${errorMessage}`, 'error', 5000);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-header">
                <Button
                    type="text"
                    icon={<ArrowLeftOutlined />}
                    onClick={handleBack}
                    className="back-button"
                >
                    返回首页
                </Button>
                <div className="logo-container">
                    <div className="logo-circle">
                        <span className="logo-text">GM</span>
                    </div>
                    <h1 className="app-title">Goal Manager</h1>
                </div>
            </div>

            <Form
                name="login_form"
                initialValues={{ remember: true }}
                onFinish={onFinish}
                className="login-form"
            >
                <h2>{isRegistering ? '用户注册' : '用户登录'}</h2>

                {isRegistering && (
                    <Form.Item
                        name="username"
                        rules={[{ required: true, message: '请输入用户名!' }]}
                    >
                        <Input
                            prefix={<UserOutlined className="input-icon" />}
                            placeholder="用户名"
                            className="custom-input"
                        />
                    </Form.Item>
                )}

                <Form.Item
                    name="email"
                    rules={[
                        { required: true, message: '请输入邮箱!' },
                        { type: 'email', message: '邮箱格式不正确' }
                    ]}
                >
                    <Input
                        prefix={<UserOutlined className="input-icon" />}
                        placeholder="邮箱"
                        className="custom-input"
                    />
                </Form.Item>

                <Form.Item
                    name="password"
                    rules={[{ required: true, message: '请输入密码!' }]}
                >
                    <Input.Password
                        prefix={<LockOutlined className="input-icon" />}
                        placeholder="密码"
                        className="custom-input"
                    />
                </Form.Item>

                {isRegistering && (
                    <Form.Item
                        name="confirm"
                        dependencies={['password']}
                        rules={[
                            { required: true, message: '请确认密码!' },
                            ({ getFieldValue }) => ({
                                validator(_, value) {
                                    if (!value || getFieldValue('password') === value) {
                                        return Promise.resolve();
                                    }
                                    return Promise.reject(new Error('两次输入密码不一致!'));
                                },
                            }),
                        ]}
                    >
                        <Input.Password
                            prefix={<LockOutlined className="input-icon" />}
                            placeholder="确认密码"
                            className="custom-input"
                        />
                    </Form.Item>
                )}

                <Form.Item>
                    <Button
                        type="primary"
                        htmlType="submit"
                        block
                        className="submit-button"
                        loading={loading} // 添加加载状态
                    >
                        {isRegistering ? '注册' : '登录'}
                    </Button>
                    <Button
                        type="link"
                        onClick={() => setIsRegistering(!isRegistering)}
                        className="toggle-button"
                    >
                        {isRegistering ? '已有账号? 去登录' : '没有账号? 立即注册'}
                    </Button>
                </Form.Item>
            </Form>
        </div>
    );
};

export default LoginPage;