import React, { useState, useEffect } from 'react';
import { Package, Plus, Edit, X } from 'lucide-react';
import InputField from './InputField';
import { inventoryAPI } from '../Servises/api';

function InventoryManagements() {
  const [inventory, setInventory] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    stock: 0,
    unitPrice: 0.0,
    batch: '',
    expiryDate: '',
  });

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    setLoading(true);
    try {
      const response = await inventoryAPI.getAll();
      setInventory(response.data);
    } catch (error) {
      console.error('Error fetching inventory:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData(item);
    } else {
      setEditingItem(null);
      setFormData({ name: '', stock: 0, unitPrice: 0.0, batch: '', expiryDate: '' });
    }
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]:
        id === 'stock'
          ? parseInt(value) || 0
          : id === 'unitPrice'
            ? parseFloat(value) || 0.0
            : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await inventoryAPI.create(formData);
      await fetchInventory();
      setFormData({ name: '', stock: 0, unitPrice: '', batch: '', expiryDate: '' });
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error creating item:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await inventoryAPI.delete(id);
      await fetchInventory();
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg h-full">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <Package className="w-6 h-6 mr-2 text-blue-600" /> Inventory Management
      </h2>

      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-200 shadow-md"
        >
          <Plus className="w-5 h-5 mr-2" /> Add New Stock
        </button>
        <p className="text-gray-600 font-medium">Total Items: {inventory.length}</p>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-inner">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-blue-50">
              <tr>
                {['ID', 'Name', 'Stock', 'Unit Price', 'Batch', 'Expiry Date', 'Actions'].map(
                  (header) => (
                    <th
                      key={header}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      {header}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {inventory.map((item) => (
                <tr
                  key={item.id}
                  className={item.stock < 50 ? 'bg-yellow-50 hover:bg-yellow-100' : 'hover:bg-gray-50'}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-500">{item.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.name}</td>
                  <td
                    className={`px-6 py-4 whitespace-nowrap text-sm font-bold ${item.stock < 50 ? 'text-red-600' : 'text-green-600'
                      }`}
                  >
                    {item.stock}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    LKR {item.unitPrice.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.batch}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.expiryDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleOpenModal(item)}
                      className="text-blue-600 hover:text-blue-900 mr-3 p-1 rounded-full hover:bg-blue-100 transition"
                      title="Edit Item"
                    >
                      <Edit className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-red-600 hover:text-red-900 p-1 rounded-full hover:bg-red-100 transition"
                      title="Delete Item"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6">
            <h3 className="text-xl font-bold mb-4 border-b pb-2 text-gray-800">
              {editingItem ? 'Edit Inventory Item' : 'Add New Inventory Item'}
            </h3>
            <form onSubmit={handleSubmit}>
              <InputField id="name" label="Medicine Name" value={formData.name} onChange={handleChange} required />
              <InputField id="stock" label="Current Stock Quantity" type="number" value={formData.stock} onChange={handleChange} required step="1" />
              <InputField id="unitPrice" label="Unit Price (LKR)" type="number" value={formData.unitPrice} onChange={handleChange} required step="0.01" />
              <InputField id="batch" label="Batch Number" value={formData.batch} onChange={handleChange} />
              <InputField id="expiryDate" label="Expiry Date" type="date" value={formData.expiryDate} onChange={handleChange} required />
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-gray-600 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition shadow-md"
                >
                  {editingItem ? 'Save Changes' : 'Add Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default InventoryManagements;
