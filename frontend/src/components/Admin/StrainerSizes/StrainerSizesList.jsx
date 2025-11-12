/**
 * Strainer Sizes List Component
 * Purple Engineering - Pressure Drop Calculator
 */

import React, { useState, useEffect } from 'react';
import Card from '../../Common/Card';
import Button from '../../Common/Button';
import Table from '../../Common/Table';
import Loading from '../../Common/Loading';
import Modal from '../../Common/Modal';
import adminService from '../../../services/adminService';
import calculatorService from '../../../services/calculatorService';
import StrainerSizeForm from './StrainerSizeForm';

const StrainerSizesList = () => {
  const [strainerSizes, setStrainerSizes] = useState([]);
  const [strainers, setStrainers] = useState([]);
  const [strainerTypes, setStrainerTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSize, setEditingSize] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  
  // Filter states
  const [selectedStrainerFilter, setSelectedStrainerFilter] = useState('');
  const [selectedStrainerTypeFilter, setSelectedStrainerTypeFilter] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [sizesRes, strainersRes, typesRes] = await Promise.all([
        adminService.getAllStrainerSizes(),
        calculatorService.getAllStrainers(),
        calculatorService.getStrainerTypes()
      ]);

      if (sizesRes.success) {
        setStrainerSizes(sizesRes.data || []);
      }

      if (strainersRes.success) {
        setStrainers(strainersRes.data || []);
      }

      if (typesRes.success) {
        setStrainerTypes(typesRes.data || []);
      }
    } catch (err) {
      setError('Failed to load strainer sizes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingSize(null);
    setIsModalOpen(true);
  };

  const handleEdit = (size) => {
    setEditingSize(size);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    try {
      console.log('Attempting to delete strainer size with ID:', id);
      const result = await adminService.deleteStrainerSize(id);
      console.log('Delete result:', result);
      
      if (result.success) {
        setSuccess('Strainer size deleted successfully');
        setDeleteConfirm(null);
        loadData();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(result.message || 'Failed to delete strainer size');
        setTimeout(() => setError(''), 5000);
      }
    } catch (err) {
      console.error('Delete error:', err);
      setError(err.response?.data?.message || err.message || 'Failed to delete strainer size');
      setTimeout(() => setError(''), 5000);
    }
  };

  const handleFormSubmit = async (data) => {
    try {
      const result = editingSize
        ? await adminService.updateStrainerSize({ ...data, id: editingSize.id })
        : await adminService.createStrainerSize(data);

      if (result.success) {
        setSuccess(result.message || `Strainer size ${editingSize ? 'updated' : 'created'} successfully`);
        setIsModalOpen(false);
        setEditingSize(null); // Reset editing state
        loadData();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(result.message || `Failed to ${editingSize ? 'update' : 'create'} strainer size`);
      }
    } catch (err) {
      setError(`Failed to ${editingSize ? 'update' : 'create'} strainer size`);
      console.error(err);
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingSize(null); // Reset editing state when closing
  };

  // Filter data by selected strainer and strainer type
  const filteredData = strainerSizes.filter(size => {
    // Filter by strainer model if selected
    const matchesStrainer = selectedStrainerFilter === '' || 
                           size.strainer_id === parseInt(selectedStrainerFilter);
    
    // Filter by strainer type if selected
    let matchesType = true;
    if (selectedStrainerTypeFilter !== '') {
      const strainer = strainers.find(s => s.id === size.strainer_id);
      matchesType = strainer && strainer.strainer_type_id === parseInt(selectedStrainerTypeFilter);
    }
    
    return matchesStrainer && matchesType;
  });

  // Calculate pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, endIndex);

  // Reset to page 1 when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedStrainerFilter, selectedStrainerTypeFilter, itemsPerPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(parseInt(e.target.value));
  };

  const handleFilterChange = (e) => {
    setSelectedStrainerFilter(e.target.value);
  };

  const handleTypeFilterChange = (e) => {
    setSelectedStrainerTypeFilter(e.target.value);
  };

  const columns = [
    { key: 'strainer_model', header: 'Strainer Model' },
    { key: 'size', header: 'Size' },
    { 
      key: 'size_value', 
      header: 'Size Value',
      render: (value, row) => `${row.size_value} ${row.size_unit}`
    },
    { key: 'flow_coefficient', header: 'Flow Coefficient' },
    { key: 'max_flow_rate', header: 'Max Flow Rate' },
    { key: 'max_pressure', header: 'Max Pressure' },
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
        <h1 className="text-3xl font-bold text-gray-900">Manage Strainer Sizes</h1>
        <Button onClick={handleAdd}>+ Add New Size</Button>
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

      {/* Filter and Items Per Page Controls */}
      <div className="mb-4 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <label htmlFor="type-filter" className="text-sm font-medium text-gray-700">
            Filter by Type:
          </label>
          <select
            id="type-filter"
            value={selectedStrainerTypeFilter}
            onChange={handleTypeFilterChange}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="">All Types</option>
            {strainerTypes.map(type => (
              <option key={type.id} value={type.id}>
                {type.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="strainer-filter" className="text-sm font-medium text-gray-700">
            Filter by Strainer Model:
          </label>
          <select
            id="strainer-filter"
            value={selectedStrainerFilter}
            onChange={handleFilterChange}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="">All Models</option>
            {strainers.map(strainer => (
              <option key={strainer.id} value={strainer.id}>
                {strainer.model}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="items-per-page" className="text-sm font-medium text-gray-700">
            Items per page:
          </label>
          <select
            id="items-per-page"
            value={itemsPerPage}
            onChange={handleItemsPerPageChange}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>

        <div className="text-sm text-gray-600">
          Showing {filteredData.length > 0 ? startIndex + 1 : 0} to {Math.min(endIndex, filteredData.length)} of {filteredData.length} entries
          {(selectedStrainerFilter || selectedStrainerTypeFilter) && ` (filtered from ${strainerSizes.length} total)`}
        </div>
      </div>

      <Card>
        {filteredData.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="text-lg mb-2">
              {(selectedStrainerFilter || selectedStrainerTypeFilter) 
                ? 'No strainer sizes found matching the current filters' 
                : 'No strainer sizes found'}
            </p>
            <p className="text-sm">
              {(selectedStrainerFilter || selectedStrainerTypeFilter)
                ? 'Try adjusting your filters or clear them to see all strainer sizes' 
                : 'Click "Add New Size" to create your first strainer size'}
            </p>
          </div>
        ) : (
          <Table data={paginatedData} columns={columns} />
        )}
      </Card>

      {/* Pagination Controls */}
      {filteredData.length > 0 && totalPages > 1 && (
        <div className="mt-4 flex justify-center items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </Button>

          <div className="flex gap-1">
            {[...Array(totalPages)].map((_, index) => {
              const page = index + 1;
              // Show first page, last page, current page, and pages around current
              if (
                page === 1 ||
                page === totalPages ||
                (page >= currentPage - 1 && page <= currentPage + 1)
              ) {
                return (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`px-3 py-1 rounded ${
                      currentPage === page
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {page}
                  </button>
                );
              } else if (page === currentPage - 2 || page === currentPage + 2) {
                return <span key={page} className="px-2">...</span>;
              }
              return null;
            })}
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title={editingSize ? 'Edit Strainer Size' : 'Add New Strainer Size'}
      >
        <StrainerSizeForm
          key={editingSize?.id || 'new'}
          size={editingSize}
          strainers={strainers}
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
            Are you sure you want to delete the strainer size <strong>{deleteConfirm?.size}</strong>?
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

export default StrainerSizesList;
