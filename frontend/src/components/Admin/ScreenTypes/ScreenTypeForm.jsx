/**
 * Screen Type Form Component
 * Purple Engineering - Pressure Drop Calculator
 */

import React, { useState, useEffect } from 'react';
import Input from '../../Common/Input';
import Button from '../../Common/Button';

const ScreenTypeForm = ({ screenType, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    mesh_number: '',
    micron_rating: '',
    correction_factor: '',
    description: '',
    display_order: '0'
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (screenType) {
      setFormData({
        name: screenType.name || '',
        mesh_number: screenType.mesh_number || '',
        micron_rating: screenType.micron_rating || '',
        correction_factor: screenType.correction_factor || '',
        description: screenType.description || '',
        display_order: screenType.display_order || '0'
      });
    }
  }, [screenType]);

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

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.mesh_number || formData.mesh_number <= 0) {
      newErrors.mesh_number = 'Valid mesh number is required';
    }

    if (!formData.micron_rating || formData.micron_rating <= 0) {
      newErrors.micron_rating = 'Valid micron rating is required';
    }

    if (!formData.correction_factor || formData.correction_factor <= 0) {
      newErrors.correction_factor = 'Valid correction factor is required';
    }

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
      <Input
        label="Name"
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="e.g., Fine Mesh, Coarse Mesh"
        required
        error={errors.name}
      />

      <Input
        label="Mesh Number"
        type="number"
        name="mesh_number"
        value={formData.mesh_number}
        onChange={handleChange}
        placeholder="e.g., 40, 60, 100"
        required
        error={errors.mesh_number}
      />

      <Input
        label="Micron Rating (μm)"
        type="number"
        name="micron_rating"
        value={formData.micron_rating}
        onChange={handleChange}
        placeholder="e.g., 250, 420, 840"
        required
        error={errors.micron_rating}
      />

      <Input
        label="Correction Factor (Cr)"
        type="number"
        name="correction_factor"
        value={formData.correction_factor}
        onChange={handleChange}
        placeholder="e.g., 1.0000, 1.5000"
        step="0.0001"
        required
        error={errors.correction_factor}
      />

      <Input
        label="Display Order"
        type="number"
        name="display_order"
        value={formData.display_order}
        onChange={handleChange}
        placeholder="0"
        helperText="Lower numbers appear first in lists"
      />

      <div>
        <label className="label">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Optional description"
          rows="3"
          className="input-field"
        />
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {screenType ? 'Update' : 'Create'}
        </Button>
      </div>
    </form>
  );
};

export default ScreenTypeForm;
