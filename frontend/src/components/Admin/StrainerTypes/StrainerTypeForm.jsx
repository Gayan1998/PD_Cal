/**
 * Strainer Type Form Component
 * Purple Engineering - Pressure Drop Calculator
 */

import React, { useState, useEffect } from 'react';
import Input from '../../Common/Input';
import Button from '../../Common/Button';
import adminService from '../../../services/adminService';

const StrainerTypeForm = ({ strainerType, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image_url: '',
    display_order: '0',
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (strainerType) {
      setFormData({
        name: strainerType.name || '',
        description: strainerType.description || '',
        image_url: strainerType.image_url || '',
        display_order: strainerType.display_order || '0',
      });
    }
  }, [strainerType]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSaving(true);
    try {
      if (strainerType) {
        await adminService.updateStrainerType({ ...formData, id: strainerType.id });
      } else {
        await adminService.createStrainerType(formData);
      }
      onSave();
    } catch (error) {
      console.error('Error saving strainer type:', error);
      alert('Error saving strainer type');
    }
    setSaving(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        required
        placeholder="e.g., Y-Strainer"
      />

      <Input
        label="Description"
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Brief description of this strainer type"
      />

      <Input
        label="Image URL (Optional)"
        name="image_url"
        value={formData.image_url}
        onChange={handleChange}
        placeholder="https://example.com/image.jpg"
      />

      <Input
        label="Display Order"
        type="number"
        name="display_order"
        value={formData.display_order}
        onChange={handleChange}
        placeholder="0"
      />

      <div className="flex justify-end space-x-4 mt-6">
        <Button variant="secondary" onClick={onCancel} type="button">
          Cancel
        </Button>
        <Button type="submit" loading={saving}>
          {strainerType ? 'Update' : 'Create'}
        </Button>
      </div>
    </form>
  );
};

export default StrainerTypeForm;
