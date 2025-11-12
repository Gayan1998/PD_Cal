/**
 * Strainer Types List Component
 * Purple Engineering - Pressure Drop Calculator
 */

import React, { useState, useEffect } from 'react';
import Card from '../../Common/Card';
import Button from '../../Common/Button';
import Table from '../../Common/Table';
import Modal from '../../Common/Modal';
import Loading from '../../Common/Loading';
import StrainerTypeForm from './StrainerTypeForm';
import calculatorService from '../../../services/calculatorService';
import adminService from '../../../services/adminService';

const StrainerTypesList = () => {
  const [strainerTypes, setStrainerTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingType, setEditingType] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    loadStrainerTypes();
  }, []);

  const loadStrainerTypes = async () => {
    setLoading(true);
    try {
      const response = await calculatorService.getStrainerTypes();
      if (response.success) {
        setStrainerTypes(response.data);
      }
    } catch (error) {
      console.error('Error loading strainer types:', error);
    }
    setLoading(false);
  };

  const handleAdd = () => {
    setEditingType(null);
    setShowModal(true);
  };

  const handleEdit = (type) => {
    setEditingType(type);
    setShowModal(true);
  };

  const handleDelete = async (type) => {
    if (window.confirm(`Are you sure you want to delete "${type.name}"? This will also delete all associated strainers and sizes.`)) {
      try {
        await adminService.deleteStrainerType(type.id);
        loadStrainerTypes();
        alert('Strainer type deleted successfully');
      } catch (error) {
        console.error('Error deleting strainer type:', error);
        alert('Error deleting strainer type');
      }
    }
  };

  const handleSave = async () => {
    setShowModal(false);
    await loadStrainerTypes();
  };

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'description', label: 'Description' },
    { key: 'display_order', label: 'Display Order' },
  ];

  if (loading) {
    return <Loading text="Loading strainer types..." />;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Strainer Types</h1>
        <Button onClick={handleAdd}>+ Add New Type</Button>
      </div>

      <Card>
        <Table
          columns={columns}
          data={strainerTypes}
          onEdit={handleEdit}
          onDelete={handleDelete}
          emptyMessage="No strainer types found. Add one to get started."
        />
      </Card>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingType ? 'Edit Strainer Type' : 'Add New Strainer Type'}
      >
        <StrainerTypeForm
          strainerType={editingType}
          onSave={handleSave}
          onCancel={() => setShowModal(false)}
        />
      </Modal>
    </div>
  );
};

export default StrainerTypesList;
