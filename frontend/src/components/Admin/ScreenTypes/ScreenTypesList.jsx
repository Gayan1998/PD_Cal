/**
 * Screen Types List Component
 * Purple Engineering - Pressure Drop Calculator
 */

import React, { useState, useEffect } from 'react';
import Card from '../../Common/Card';
import Button from '../../Common/Button';
import Table from '../../Common/Table';
import Loading from '../../Common/Loading';
import Modal from '../../Common/Modal';
import calculatorService from '../../../services/calculatorService';
import adminService from '../../../services/adminService';
import ScreenTypeForm from './ScreenTypeForm';

const ScreenTypesList = () => {
  const [screenTypes, setScreenTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingScreenType, setEditingScreenType] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await calculatorService.getScreenTypes();
      if (response.success) {
        setScreenTypes(response.data || []);
      }
    } catch (err) {
      setError('Failed to load screen types');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingScreenType(null);
    setIsModalOpen(true);
  };

  const handleEdit = (screenType) => {
    setEditingScreenType(screenType);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    try {
      console.log('Attempting to delete screen type with ID:', id);
      const result = await adminService.deleteScreenType(id);
      console.log('Delete result:', result);
      
      if (result.success) {
        setSuccess('Screen type deleted successfully');
        setDeleteConfirm(null);
        await loadData();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(result.message || 'Failed to delete screen type');
        setTimeout(() => setError(''), 5000);
      }
    } catch (err) {
      console.error('Delete error:', err);
      setError(err.message || 'Failed to delete screen type');
      setTimeout(() => setError(''), 5000);
    }
  };

  const handleFormSubmit = async (data) => {
    try {
      let result;
      
      if (editingScreenType) {
        result = await adminService.updateScreenType({ ...data, id: editingScreenType.id });
      } else {
        result = await adminService.createScreenType(data);
      }

      if (result.success) {
        setSuccess(result.message || `Screen type ${editingScreenType ? 'updated' : 'created'} successfully`);
        setIsModalOpen(false);
        setEditingScreenType(null);
        await loadData();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(result.message || `Failed to ${editingScreenType ? 'update' : 'create'} screen type`);
      }
    } catch (err) {
      setError(`Failed to ${editingScreenType ? 'update' : 'create'} screen type`);
      console.error(err);
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingScreenType(null);
  };

  const columns = [
    { key: 'name', header: 'Name' },
    { 
      key: 'mesh_number', 
      header: 'Mesh Number',
      render: (value) => `${value} mesh`
    },
    { 
      key: 'micron_rating', 
      header: 'Micron Rating',
      render: (value) => `${value}μm`
    },
    { 
      key: 'correction_factor', 
      header: 'Correction Factor (Cr)',
      render: (value) => parseFloat(value).toFixed(4)
    },
    { 
      key: 'display_order', 
      header: 'Display Order'
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (value, row) => (
        <div className="flex space-x-2">
          <Button variant="secondary" size="sm" onClick={() => handleEdit(row)}>
            Edit
          </Button>
          <Button variant="danger" size="sm" onClick={() => setDeleteConfirm(row)}>
            Delete
          </Button>
        </div>
      ),
    },
  ];

  if (loading) return <Loading />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Manage Screen Types</h1>
        <Button onClick={handleAdd}>+ Add New Screen Type</Button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          {success}
        </div>
      )}

      <Card>
        {screenTypes.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="text-lg mb-2">No screen types found</p>
            <p className="text-sm">Click "Add New Screen Type" to create your first screen type</p>
          </div>
        ) : (
          <Table data={screenTypes} columns={columns} />
        )}
      </Card>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title={editingScreenType ? 'Edit Screen Type' : 'Add New Screen Type'}
      >
        <ScreenTypeForm
          key={editingScreenType?.id || 'new'}
          screenType={editingScreenType}
          onSubmit={handleFormSubmit}
          onCancel={handleModalClose}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Confirm Delete"
      >
        <div className="space-y-4">
          <p>
            Are you sure you want to delete the screen type <strong>{deleteConfirm?.name}</strong>?
          </p>
          <p className="text-sm text-gray-600">This action cannot be undone.</p>
          <div className="flex justify-end space-x-2">
            <Button variant="secondary" onClick={() => setDeleteConfirm(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => handleDelete(deleteConfirm.id)}>
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ScreenTypesList;
