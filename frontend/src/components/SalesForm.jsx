import React, { useState, useEffect } from 'react';

export default function SalesForm({ items = [], canteenId, showType: initialShowType = 'morning', onSubmit, onShowChange }) {
  const [itemId, setItemId] = useState('');
  const [qty, setQty] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showType, setShowType] = useState(initialShowType);

  const showTypes = [
    { value: 'morning', label: 'Morning Show' },
    { value: 'matinee', label: 'Matinee' },
    { value: 'first_show', label: 'First Show' },
    { value: 'second_show', label: 'Second Show' },
    { value: 'special', label: 'Special Show' }
  ];

  const handleShowTypeChange = (e) => {
    const newShowType = e.target.value;
    setShowType(newShowType);
    if (onShowChange) {
      onShowChange(newShowType);
    }
  };

  // Set initial item ID when items change
  useEffect(() => {
    if (items.length > 0 && !itemId) {
      setItemId(String(items[0]?.item_id || ''));
    }
  }, [items]);

  const submit = async (e) => {
    e.preventDefault();
    if (!itemId || qty <= 0 || isSubmitting) return;
    
    const selectedItem = items.find(item => String(item.item_id) === itemId);
    if (!selectedItem) return;
    
    setIsSubmitting(true);
    
    try {
      const saleData = {
        canteen_id: Number(canteenId),
        show_type: showType,
        items: [{
          item_id: Number(itemId),
          quantity_sold: Number(qty),
          price: Number(selectedItem.price) || 0
        }]
      };
      
      const success = await onSubmit(saleData);
      if (success) {
        // Only reset the form if the submission was successful
        setQty(1);
        // Reset to first item
        if (items.length > 0) {
          setItemId(String(items[0]?.item_id || ''));
        }
      }
    } catch (error) {
      console.error('Sale submission failed:', error);
      // The error is already handled by the parent component
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return <div className="p-4 text-yellow-300">No items available for sale</div>;
  }

  return (
    <form onSubmit={submit} className="w-full max-w-3xl">
      <div className="mb-4">
        <label className="block text-sm font-bold text-yellow-300 mb-2">
          🎬 Show Type
        </label>
        <select
          value={showType}
          onChange={handleShowTypeChange}
          className="w-full border-2 border-yellow-500 rounded-lg p-3 mb-4 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
          disabled={isSubmitting}
        >
          {showTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 items-end">
        <div className="flex-1">
          <label className="block text-sm font-bold text-yellow-300 mb-2">
            🎟️ Item
          </label>
          <select
            value={itemId}
            onChange={(e) => setItemId(e.target.value)}
            className="w-full border-2 border-yellow-500 rounded-lg p-3 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
            disabled={isSubmitting}
            required
          >
            {items.map((item) => (
              <option key={item.item_id} value={String(item.item_id)}>
                {item.item_name} (₹{item.price})
              </option>
            ))}
          </select>
        </div>
        
        <div className="w-24">
          <label className="block text-sm font-bold text-yellow-300 mb-2">
            📦 Qty
          </label>
          <input
            type="number"
            min="1"
            value={qty}
            onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-full border-2 border-yellow-500 rounded-lg p-3 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
            disabled={isSubmitting}
            required
          />
        </div>
        
        <div className="w-full sm:w-auto">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`theatre-button w-full px-6 py-3 rounded-lg font-bold text-lg shadow-lg transition-all duration-300 ${
              isSubmitting 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-gradient-to-r from-red-600 via-red-700 to-red-800 hover:from-red-700 hover:via-red-800 hover:to-red-900 text-yellow-300 border-2 border-yellow-500'
            }`}
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                <span>Processing...</span>
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <span>🎟️</span>
                <span>Add Sale</span>
                <span>🎟️</span>
              </span>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
