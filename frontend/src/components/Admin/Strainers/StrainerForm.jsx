/**
 * Strainer Form Component
 * Purple Engineering - Pressure Drop Calculator
 */

import React, { useState, useEffect } from 'react';
import Input from '../../Common/Input';
import Select from '../../Common/Select';
import Button from '../../Common/Button';

const StrainerForm = ({ strainer, strainerTypes, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    strainer_type_id: '',
    model: '',
    description: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (strainer) {
      setFormData({
        strainer_type_id: strainer.strainer_type_id || '',
        model: strainer.model || '',
        description: strainer.description || ''
      });
    }
  }, [strainer]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.strainer_type_id) {
      newErrors.strainer_type_id = 'Strainer type is required';
    }

    if (!formData.model.trim()) {
      newErrors.model = 'Model is required';
    }

    // Description is optional, no validation needed

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Select
        label="Strainer Type"
        name="strainer_type_id"
        value={formData.strainer_type_id}
        onChange={handleChange}
        options={strainerTypes.map(type => ({
          value: type.id,
          label: type.name
        }))}
        placeholder="Select strainer type"
        required
        error={errors.strainer_type_id}
      />

      <Input
        label="Model"
        type="text"
        name="model"
        value={formData.model}
        onChange={handleChange}
        placeholder="e.g., Y-100, Basket-200"
        required
        error={errors.model}
      />

      <div>
        <label className="label">
          Description
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter detailed description (optional)"
          rows="3"
          className="input-field"
        />
        {errors.description && (
          <p className="text-red-500 text-xs mt-1">{errors.description}</p>
        )}
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {strainer ? 'Update' : 'Create'}
        </Button>
      </div>
    </form>
  );
};

export default StrainerForm;
