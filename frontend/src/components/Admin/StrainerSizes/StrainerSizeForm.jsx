/**
 * Strainer Size Form Component
 * Purple Engineering - Pressure Drop Calculator
 */

import React, { useState, useEffect } from 'react';
import Input from '../../Common/Input';
import Select from '../../Common/Select';
import SearchableSelect from '../../Common/SearchableSelect';
import Button from '../../Common/Button';

const StrainerSizeForm = ({ size, strainers, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    strainer_id: '',
    size: '',
    size_value: '',
    size_unit: 'inches',
    flow_coefficient: '',
    max_flow_rate: '',
    max_pressure: '',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (size) {
      const formValues = {
        strainer_id: String(size.strainer_id || ''),
        size: size.size || '',
        size_value: size.size_value || '',
        size_unit: size.size_unit || 'inches',
        flow_coefficient: size.flow_coefficient || '',
        max_flow_rate: size.max_flow_rate || '',
        max_pressure: size.max_pressure || '',
      };
      setFormData(formValues);
    } else {
      // Reset form when size is null (adding new)
      setFormData({
        strainer_id: '',
        size: '',
        size_value: '',
        size_unit: 'inches',
        flow_coefficient: '',
        max_flow_rate: '',
        max_pressure: '',
      });
    }
    // Clear errors when form is reset
    setErrors({});
  }, [size]);

  const validate = () => {
    const newErrors = {};

    if (!formData.strainer_id) {
      newErrors.strainer_id = 'Strainer model is required';
    }

    if (!formData.size.trim()) {
      newErrors.size = 'Size is required';
    }

    if (!formData.size_value || formData.size_value <= 0) {
      newErrors.size_value = 'Size value must be greater than 0';
    }

    if (!formData.size_unit) {
      newErrors.size_unit = 'Size unit is required';
    }

    if (!formData.flow_coefficient || formData.flow_coefficient <= 0) {
      newErrors.flow_coefficient = 'Flow coefficient must be greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Convert numeric fields to proper types
      const submitData = {
        ...formData,
        size_value: parseFloat(formData.size_value),
        flow_coefficient: parseFloat(formData.flow_coefficient),
        max_flow_rate: formData.max_flow_rate ? parseFloat(formData.max_flow_rate) : null,
        max_pressure: formData.max_pressure ? parseFloat(formData.max_pressure) : null,
      };
      onSubmit(submitData);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const strainerOptions = strainers.map(strainer => ({
    value: String(strainer.id),
    label: strainer.model
  }));

  const unitOptions = [
    { value: 'inches', label: 'Inches' },
    { value: 'mm', label: 'Millimeters' },
    { value: 'cm', label: 'Centimeters' },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <SearchableSelect
        label="Strainer Model"
        name="strainer_id"
        value={formData.strainer_id}
        onChange={handleChange}
        options={strainerOptions}
        placeholder="Search or select strainer model..."
        error={errors.strainer_id}
        required
      />

      <Input
        label="Size Name"
        name="size"
        value={formData.size}
        onChange={handleChange}
        placeholder="e.g., 2 inch, 50mm"
        error={errors.size}
        required
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Size Value"
          name="size_value"
          type="number"
          step="0.01"
          value={formData.size_value}
          onChange={handleChange}
          placeholder="e.g., 2, 50"
          error={errors.size_value}
          required
        />

        <Select
          label="Size Unit"
          name="size_unit"
          value={formData.size_unit}
          onChange={handleChange}
          options={unitOptions}
          error={errors.size_unit}
          required
        />
      </div>

      <Input
        label="Flow Coefficient"
        name="flow_coefficient"
        type="number"
        step="0.01"
        value={formData.flow_coefficient}
        onChange={handleChange}
        placeholder="e.g., 1.5"
        error={errors.flow_coefficient}
        required
      />

      <Input
        label="Max Flow Rate (optional)"
        name="max_flow_rate"
        type="number"
        step="0.01"
        value={formData.max_flow_rate}
        onChange={handleChange}
        placeholder="e.g., 1000"
        error={errors.max_flow_rate}
      />

      <Input
        label="Max Pressure (optional)"
        name="max_pressure"
        type="number"
        step="0.01"
        value={formData.max_pressure}
        onChange={handleChange}
        placeholder="e.g., 150"
        error={errors.max_pressure}
      />

      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{size ? 'Update' : 'Create'} Size</Button>
      </div>
    </form>
  );
};

export default StrainerSizeForm;
