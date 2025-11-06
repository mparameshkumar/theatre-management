import React, { useState } from 'react';

export default function StockTable({ stock, onUpdate, loading = false }) {
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  const handleEdit = (item) => {
    setEditingId(item.item_id);
    setEditValues({
      price: Number(item.price || 0),
      quantity: Number(item.quantity || 0)
    });
  };

  const handleChange = (field, value) => {
    setEditValues(prev => ({
      ...prev,
      [field]: field === 'price' ? parseFloat(value) || 0 : parseInt(value, 10) || 0
    }));
  };

  const handleSave = async (item) => {
    if (editValues.price === undefined || editValues.quantity === undefined || 
        editValues.price < 0 || editValues.quantity < 0) {
      alert('Please enter valid values (price ≥ 0, quantity ≥ 0)');
      return;
    }

    setIsSaving(true);
    try {
      // Only send the fields that were actually edited
      const updateData = {
        ...(editValues.price !== undefined && { price: editValues.price }),
        ...(editValues.quantity !== undefined && { quantity: editValues.quantity })
      };
      
      await onUpdate({
        ...item,
        ...updateData
      });
      
      setEditingId(null);
      setEditValues({});
    } catch (error) {
      console.error('Error updating stock:', error);
      alert(`Failed to update item: ${error.message || 'Please try again.'}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditValues({});
  };

  if (loading && stock.length === 0) {
    return <div className="text-center py-4">Loading stock data...</div>;
  }

  if (stock.length === 0) {
    return <div className="text-center py-4 text-gray-500">No stock items found</div>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SL No</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item Name</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Price (₹)</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Qty</th>
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {stock.map((item, index) => (
            <tr key={item.item_id} className={item.quantity === 0 ? 'bg-red-50' : 'hover:bg-gray-50'}>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {index + 1}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900">
                  {item.item_name}
                  {item.quantity === 0 && (
                    <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                      Out of Stock
                    </span>
                  )}
                </div>
              </td>
              
              {/* Price Cell */}
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                {editingId === item.item_id ? (
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="w-24 px-2 py-1 border rounded text-right"
                    value={editValues.price}
                    onChange={(e) => handleChange('price', e.target.value)}
                  />
                ) : (
                  <span className="font-medium">₹{Number(item.price || 0).toFixed(2)}</span>
                )}
              </td>

              {/* Quantity Cell */}
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                {editingId === item.item_id ? (
                  <input
                    type="number"
                    min="0"
                    className="w-20 px-2 py-1 border rounded text-right"
                    value={editValues.quantity}
                    onChange={(e) => handleChange('quantity', e.target.value)}
                  />
                ) : (
                  <span className={`font-medium ${item.quantity === 0 ? 'text-red-600' : ''}`}>
                    {item.quantity}
                  </span>
                )}
              </td>

              {/* Actions Cell */}
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                {editingId === item.item_id ? (
                  <div className="space-x-2">
                    <button
                      onClick={() => handleSave(item)}
                      disabled={isSaving}
                      className="text-green-600 hover:text-green-900 disabled:opacity-50"
                    >
                      {isSaving ? 'Saving...' : 'Save'}
                    </button>
                    <button
                      onClick={handleCancel}
                      disabled={isSaving}
                      className="ml-2 text-gray-600 hover:text-gray-900 disabled:opacity-50"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => handleEdit(item)}
                    className="text-blue-600 hover:text-blue-900"
                  >
                    Edit
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
