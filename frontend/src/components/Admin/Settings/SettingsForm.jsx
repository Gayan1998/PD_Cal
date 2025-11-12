/**
 * Settings Component
 * Purple Engineering - Pressure Drop Calculator
 */

import React, { useState, useEffect } from 'react';
import Card from '../../Common/Card';
import Input from '../../Common/Input';
import Button from '../../Common/Button';
import Loading from '../../Common/Loading';
import adminService from '../../../services/adminService';

const SettingsForm = () => {
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    setLoading(true);
    try {
      const response = await adminService.getAllSettings();
      if (response.success) {
        const settingsObj = {};
        response.data.forEach(setting => {
          settingsObj[setting.setting_key] = setting.setting_value;
        });
        setSettings(settingsObj);
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
    setLoading(false);
  };

  const handleChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      // Update each setting
      await Promise.all(
        Object.entries(settings).map(([key, value]) =>
          adminService.updateSetting(key, value)
        )
      );
      alert('Settings updated successfully');
    } catch (error) {
      console.error('Error updating settings:', error);
      alert('Error updating settings');
    }

    setSaving(false);
  };

  if (loading) {
    return <Loading text="Loading settings..." />;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Settings</h1>

      <Card title="Calculator Settings">
        <form onSubmit={handleSubmit}>
          <Input
            label="Critical Threshold (PSI)"
            type="number"
            name="critical_threshold"
            value={settings.critical_threshold || ''}
            onChange={(e) => handleChange('critical_threshold', e.target.value)}
            step="0.1"
            placeholder="25"
          />
          <p className="text-sm text-gray-600 mb-4">
            Pressure drops above this value will trigger a warning message
          </p>

          <Input
            label="Default Specific Gravity"
            type="number"
            name="default_specific_gravity"
            value={settings.default_specific_gravity || ''}
            onChange={(e) => handleChange('default_specific_gravity', e.target.value)}
            step="0.0001"
            placeholder="1.0"
          />
          <p className="text-sm text-gray-600 mb-4">
            Default specific gravity for water
          </p>

          <Input
            label="Company Name"
            name="company_name"
            value={settings.company_name || ''}
            onChange={(e) => handleChange('company_name', e.target.value)}
            placeholder="Purple Engineering"
          />

          <Input
            label="Company Tagline"
            name="company_tagline"
            value={settings.company_tagline || ''}
            onChange={(e) => handleChange('company_tagline', e.target.value)}
            placeholder="Excellence in Filtration Solutions"
          />

          <div className="flex justify-end mt-6">
            <Button type="submit" loading={saving}>
              Save Settings
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default SettingsForm;
