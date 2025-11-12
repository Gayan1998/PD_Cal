/**
 * Admin Dashboard Component
 * Purple Engineering - Pressure Drop Calculator
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from '../Common/Card';
import calculatorService from '../../services/calculatorService';
import adminService from '../../services/adminService';

const Dashboard = () => {
  const [stats, setStats] = useState({
    strainerTypes: 0,
    strainerSizes: 0,
    screenTypes: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [typesRes, sizesRes, screensRes] = await Promise.all([
        calculatorService.getStrainerTypes(),
        adminService.getAllStrainerSizes(),
        calculatorService.getScreenTypes(),
      ]);

      setStats({
        strainerTypes: typesRes.data?.length || 0,
        strainerSizes: sizesRes.data?.length || 0,
        screenTypes: screensRes.data?.length || 0,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const statCards = [
    {
      title: 'Strainer Types',
      value: stats.strainerTypes,
      icon: '🔧',
      color: 'purple',
      link: '/admin/strainer-types',
    },
    {
      title: 'Strainer Sizes',
      value: stats.strainerSizes,
      icon: '📏',
      color: 'green',
      link: '/admin/strainer-sizes',
    },
    {
      title: 'Screen Types',
      value: stats.screenTypes,
      icon: '🔍',
      color: 'blue',
      link: '/admin/settings',
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => (
          <Link key={stat.title} to={stat.link}>
            <Card hoverable className="text-center">
              <div className="text-4xl mb-3">{stat.icon}</div>
              <h3 className="text-gray-600 text-sm font-medium mb-2">{stat.title}</h3>
              <p className={`text-3xl font-bold text-${stat.color}-600`}>{stat.value}</p>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick Links */}
      <Card title="Quick Actions">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            to="/admin/strainer-types"
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-purple-600 hover:bg-purple-50 transition-all"
          >
            <h3 className="font-bold text-gray-900 mb-2">Manage Strainer Types</h3>
            <p className="text-sm text-gray-600">Add, edit, or delete strainer types</p>
          </Link>
          <Link
            to="/admin/strainer-sizes"
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-purple-600 hover:bg-purple-50 transition-all"
          >
            <h3 className="font-bold text-gray-900 mb-2">Manage Strainer Sizes</h3>
            <p className="text-sm text-gray-600">Add, edit, or delete strainer sizes</p>
          </Link>
          <Link
            to="/admin/settings"
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-purple-600 hover:bg-purple-50 transition-all"
          >
            <h3 className="font-bold text-gray-900 mb-2">System Settings</h3>
            <p className="text-sm text-gray-600">Configure calculator settings and thresholds</p>
          </Link>
          <Link
            to="/"
            className="p-4 border-2 border-gray-200 rounded-lg hover:border-purple-600 hover:bg-purple-50 transition-all"
          >
            <h3 className="font-bold text-gray-900 mb-2">View Calculator</h3>
            <p className="text-sm text-gray-600">Go to the public calculator interface</p>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
