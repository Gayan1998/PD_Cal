/**
 * Strainers List Component
 * Purple Engineering - Pressure Drop Calculator
 * Manages strainer models within each strainer type
 */

import React, { useState, useEffect } from 'react';
import Card from '../../Common/Card';
import Button from '../../Common/Button';
import Table from '../../Common/Table';
import Loading from '../../Common/Loading';
import Modal from '../../Common/Modal';
import calculatorService from '../../../services/calculatorService';
import adminService from '../../../services/adminService';
import StrainerForm from './StrainerForm';

const StrainersList = () => {
  const [strainers, setStrainers] = useState([]);
  const [strainerTypes, setStrainerTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStrainer, setEditingStrainer] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  
  // Filter states
  const [selectedStrainerTypeFilter, setSelectedStrainerTypeFilter] = useState('');
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [strainersRes, typesRes] = await Promise.all([
        calculatorService.getAllStrainers(),
        calculatorService.getStrainerTypes()
      ]);

      if (strainersRes.success) {
        setStrainers(strainersRes.data || []);
      }

      if (typesRes.success) {
        setStrainerTypes(typesRes.data || []);
      }
    } catch (err) {
      setError('Failed to load strainers');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingStrainer(null);
    setIsModalOpen(true);
  };

  const handleEdit = (strainer) => {
    setEditingStrainer(strainer);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    try {
      console.log('Attempting to delete strainer with ID:', id);
      const result = await adminService.deleteStrainer(id);
      console.log('Delete result:', result);
      
      if (result.success) {
        setSuccess('Strainer deleted successfully');
        setDeleteConfirm(null);
        loadData();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(result.message || 'Failed to delete strainer');
        setTimeout(() => setError(''), 5000);
      }
    } catch (err) {
      console.error('Delete error:', err);
      setError(err.message || 'Failed to delete strainer');
      setTimeout(() => setError(''), 5000);
    }
  };

  const handleFormSubmit = async (data) => {
    try {
      const result = editingStrainer
        ? await adminService.updateStrainer({ ...data, id: editingStrainer.id })
        : await adminService.createStrainer(data);

      if (result.success) {
        setSuccess(result.message || `Strainer ${editingStrainer ? 'updated' : 'created'} successfully`);
        setIsModalOpen(false);
        setEditingStrainer(null);
        loadData();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(result.message || `Failed to ${editingStrainer ? 'update' : 'create'} strainer`);
      }
    } catch (err) {
      setError(`Failed to ${editingStrainer ? 'update' : 'create'} strainer`);
      console.error(err);
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingStrainer(null);
  };

  // Filter data by strainer type and search text
  const filteredData = strainers.filter(strainer => {
    const matchesType = selectedStrainerTypeFilter === '' || 
                       strainer.strainer_type_id === parseInt(selectedStrainerTypeFilter);
    
    const matchesSearch = searchText === '' || 
                         strainer.model.toLowerCase().includes(searchText.toLowerCase()) ||
                         (strainer.manufacturer && strainer.manufacturer.toLowerCase().includes(searchText.toLowerCase())) ||
                         (strainer.description && strainer.description.toLowerCase().includes(searchText.toLowerCase()));
    
    return matchesType && matchesSearch;
  });

  // Calculate pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, endIndex);

  // Reset to page 1 when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedStrainerTypeFilter, searchText, itemsPerPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(parseInt(e.target.value));
  };

  const handleTypeFilterChange = (e) => {
    setSelectedStrainerTypeFilter(e.target.value);
  };

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
  };

  const columns = [
    { key: 'type_name', header: 'Strainer Type' },
    { key: 'model', header: 'Model' },
    { key: 'description', header: 'Description' },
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
        <h1 className="text-3xl font-bold text-gray-900">Manage Strainer Models</h1>
        <Button onClick={handleAdd}>+ Add New Strainer</Button>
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
          <label htmlFor="search-filter" className="text-sm font-medium text-gray-700">
            Search:
          </label>
          <input
            id="search-filter"
            type="text"
            value={searchText}
            onChange={handleSearchChange}
            placeholder="Search by model, manufacturer, description..."
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 w-64"
          />
        </div>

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
          {(selectedStrainerTypeFilter || searchText) && ` (filtered from ${strainers.length} total)`}
        </div>
      </div>

      <Card>
        {filteredData.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="text-lg mb-2">
              {(selectedStrainerTypeFilter || searchText) ? 'No strainers found matching the current filters' : 'No strainers found'}
            </p>
            <p className="text-sm">
              {(selectedStrainerTypeFilter || searchText) 
                ? 'Try adjusting your filters or clear them to see all strainers' 
                : 'Click "Add New Strainer" to create your first strainer model'}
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
                (page >= currentPage - 2 && page <= currentPage + 2)
              ) {
                return (
                  <Button
                    key={page}
                    variant={currentPage === page ? "primary" : "secondary"}
                    size="sm"
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </Button>
                );
              } else if (page === currentPage - 3 || page === currentPage + 3) {
                return (
                  <span key={page} className="px-2 py-1 text-gray-500">
                    ...
                  </span>
                );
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
        title={editingStrainer ? 'Edit Strainer Model' : 'Add New Strainer Model'}
      >
        <StrainerForm
          key={editingStrainer?.id || 'new'}
          strainer={editingStrainer}
          strainerTypes={strainerTypes}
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
            Are you sure you want to delete the strainer model <strong>{deleteConfirm?.model}</strong>?
          </p>
          <p className="text-sm text-red-600 font-semibold">
            Warning: This will also delete all associated strainer sizes!
          </p>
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

export default StrainersList;
