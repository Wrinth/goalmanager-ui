import React from 'react';
import { Layout, Tabs } from 'antd';
import YearlySection from './pages/YearlySection';
import MonthlySection from './pages/MonthlySection';
import WeeklySection from './pages/WeeklySection';
import DailySection from './pages/DailySection';
import './App.css';
import './styles/global.css';
import './styles/antd-custom.css';

const { Header, Content } = Layout;
const { TabPane } = Tabs;

function App() {
  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <h1>目标管理系统</h1>
      </Header>
      <Content className="app-content">
        <Tabs defaultActiveKey="daily" size="large" className="main-tabs">
          <TabPane tab="年度目标" key="yearly">
            <YearlySection />
          </TabPane>
          <TabPane tab="月度目标" key="monthly">
            <MonthlySection />
          </TabPane>
          <TabPane tab="周度目标" key="weekly">
            <WeeklySection />
          </TabPane>
          <TabPane tab="当日目标" key="daily">
            <DailySection />
          </TabPane>
        </Tabs>
      </Content>
    </Layout>
  );
}

export default App;
