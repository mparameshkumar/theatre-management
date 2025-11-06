import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { 
  fetchStock, 
  updateStock, 
  createSale, 
  salesDaily, 
  salesMonthly, 
  salesWeekly, 
  fetchSalesHistory,
  getDailySales,
  fetchCanteens
} from '../lib/api';
import StockTable from '../components/StockTable';
import SalesForm from '../components/SalesForm';
import DailySalesTable from '../components/DailySalesTable';
import TheatreAlert from '../components/TheatreAlert';
import { Line, Bar } from 'react-chartjs-2';
import { Chart, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Tooltip, Legend, TimeScale } from 'chart.js';
import { Card, Tabs, message } from 'antd';

Chart.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Tooltip, Legend, TimeScale)

const SECTIONS = [
  { id: 'dashboard', name: 'Canteen Dashboard' },
  { id: 'daily-business', name: 'Daily Business' },
  { id: 'analytics', name: 'Analytics' }
]

export default function CanteenDashboard() {
  const { id } = useParams()
  const canteenId = Number(id)
  const [stock, setStock] = useState([])
  const [dailySales, setDailySales] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeSection, setActiveSection] = useState('stock');
  const [selectedShow, setSelectedShow] = useState('morning')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [salesHistory, setSalesHistory] = useState([])
  const [filterDate, setFilterDate] = useState('')
  const [canteens, setCanteens] = useState([])
  
  // Theatre alert state
  const [alert, setAlert] = useState({
    isOpen: false,
    title: '',
    message: '',
    type: 'info'
  })
  
  const showAlert = (title, message, type = 'info') => {
    setAlert({ isOpen: true, title, message, type })
  }
  
  const closeAlert = () => {
    setAlert({ ...alert, isOpen: false })
  }

  const loadSalesHistory = async (dateStr = '') => {
    try {
      console.log('Fetching sales history with params:', { canteenId, date: dateStr })
      let dateParam = ''
      if (dateStr) {
        const dateObj = new Date(dateStr)
        dateParam = dateObj.toISOString().split('T')[0]
      }

      const data = await fetchSalesHistory(canteenId, dateParam)
      console.log('Sales history data received:', data)

      const formattedData = Array.isArray(data)
        ? data.map(item => ({
            ...item,
            sale_date: item.sale_date ? new Date(item.sale_date).toISOString() : new Date().toISOString()
          }))
        : []

      console.log('Formatted sales history:', formattedData)
      setSalesHistory(formattedData)
      return formattedData
    } catch (error) {
      console.error('Error loading sales history:', error)
      console.error('Error details:', error.response?.data || error.message)
      setSalesHistory([])
      return []
    }
  }

  const loadAll = async () => {
    console.log('Loading all data...')
    setLoading(true)
    try {
      const stockData = await fetchStock(canteenId).catch(error => {
        console.error('Error fetching stock:', error)
        return []
      })
      setStock(Array.isArray(stockData) ? stockData : [])

      const [dailyData] = await Promise.all([
        salesDaily(canteenId).catch(error => {
          console.error('Error fetching daily sales:', error)
          return []
        })
      ])
      setDailySales(Array.isArray(dailyData) ? dailyData : [])
      await loadSalesHistory(filterDate)
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const loadCanteens = async () => {
      try {
        const data = await fetchCanteens();
        setCanteens(data);
      } catch (error) {
        console.error('Error loading canteens:', error);
      }
    };

    loadCanteens();
    loadAll();
  }, [canteenId])

  const handleSaleSubmit = async (saleData) => {
    try {
      setIsSubmitting(true);
      console.log('Submitting sale:', saleData);
      
      // Create the sale and wait for it to complete
      const result = await createSale(saleData);
      
      // If we get here, the sale was created successfully
      if (result) {
        console.log('Sale created, refreshing data...');
        // Refresh the data and wait for it to complete
        await loadAll();
        console.log('Data refreshed after sale');
        // Show success message with custom theatre alert
        showAlert(
          '🎭 Sale Recorded! 🎭',
          'The sale has been successfully recorded in the system!',
          'success'
        );
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error creating sale:', error);
      const errorMessage = error.response?.data?.detail || error.message || 'Failed to record sale';
      showAlert(
        '⚠️ Sale Failed',
        errorMessage,
        'error'
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const onEdit = async (item) => {
    const quantity = prompt(`Set quantity for ${item.item_name}`, item.quantity)
    if (quantity === null) return
    const price = prompt(`Set price for ${item.item_name}`, item.price)
    if (price === null) return
    await updateStock(item.item_id, { quantity: Number(quantity), price: Number(price) })
    await loadAll()
  }

  const dailyChart = useMemo(() => ({
    labels: dailySales.map(d => d.date),
    datasets: [{
      label: 'Quantity Sold',
      data: dailySales.map(d => d.quantity),
      backgroundColor: 'rgba(59, 130, 246, 0.6)',
      borderColor: 'rgba(59, 130, 246, 1)',
      borderWidth: 1
    }]
  }), [dailySales])

  // Add the updateStockHandler function
  const updateStockHandler = async (updatedItem) => {
    try {
      await updateStock(updatedItem.item_id, {
        price: updatedItem.price,
        quantity: updatedItem.quantity
      });
      // Refresh the stock data
      const stockData = await fetchStock(canteenId);
      setStock(Array.isArray(stockData) ? stockData : []);
    } catch (error) {
      console.error('Error updating stock:', error);
      throw error;
    }
  };

  const items = [
    {
      key: 'stock',
      label: '📦 Stock Availability',
      children: (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-red-900 to-red-800 border-4 border-yellow-500 rounded-xl shadow-2xl p-6">
            <h2 className="text-2xl font-bold text-yellow-300 mb-4 font-serif flex items-center gap-2">
              <span>🎬</span>
              <span>Current Stock</span>
            </h2>
            <StockTable 
              stock={stock} 
              onUpdate={updateStockHandler}
              loading={false}
            />
          </div>
        </div>
      ),
    },
    {
      key: 'dashboard',
      label: '📊 Dashboard',
      children: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-red-900 to-red-800 border-4 border-yellow-500 rounded-xl shadow-2xl p-6">
              <h3 className="text-lg font-semibold mb-2 text-yellow-300 flex items-center gap-2">
                <span>💰</span>
                <span>Today's Sales</span>
              </h3>
              <p className="text-4xl font-bold text-yellow-100">₹{dailySales.reduce((sum, item) => sum + (item.total || 0), 0).toFixed(2)}</p>
            </div>
            <div className="bg-gradient-to-br from-red-900 to-red-800 border-4 border-yellow-500 rounded-xl shadow-2xl p-6">
              <h3 className="text-lg font-semibold mb-2 text-yellow-300 flex items-center gap-2">
                <span>📦</span>
                <span>Total Items</span>
              </h3>
              <p className="text-4xl font-bold text-yellow-100">{stock.length}</p>
            </div>
            <div className="bg-gradient-to-br from-red-900 to-red-800 border-4 border-yellow-500 rounded-xl shadow-2xl p-6">
              <h3 className="text-lg font-semibold mb-2 text-yellow-300 flex items-center gap-2">
                <span>🎬</span>
                <span>Show Type</span>
              </h3>
              <p className="text-4xl font-bold text-yellow-100 capitalize">{selectedShow || 'Not Set'}</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'daily-business',
      label: '🎟️ Daily Business',
      children: (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-red-900 to-red-800 border-4 border-yellow-500 rounded-xl shadow-2xl p-6">
            <h2 className="text-2xl font-bold text-yellow-300 mb-4 font-serif flex items-center gap-2">
              <span>🎟️</span>
              <span>New Sale</span>
            </h2>
            <SalesForm 
              items={stock} 
              canteenId={canteenId}
              showType={selectedShow}
              onSubmit={handleSaleSubmit}
            />
          </div>
          <div className="bg-gradient-to-br from-red-900 to-red-800 border-4 border-yellow-500 rounded-xl shadow-2xl p-6">
            <DailySalesTable 
              canteenId={canteenId} 
              canteenName={canteens.find(c => c.canteen_id === canteenId)?.name || `canteen_${canteenId}`}
            />
          </div>
        </div>
      ),
    },
    {
      key: 'analytics',
      label: '📈 Analytics',
      children: (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-red-900 to-red-800 border-4 border-yellow-500 rounded-xl shadow-2xl p-6">
            <h2 className="text-3xl font-bold text-yellow-300 mb-6 font-serif flex items-center gap-3">
              <span>📈</span>
              <span>Sales Analytics</span>
            </h2>
            <p className="text-yellow-100 text-lg">Analytics dashboard coming soon...</p>
          </div>
        </div>
      ),
    },
  ];

  const onChange = (key) => {
    setActiveSection(key);
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen">
        {/* Theatre curtain loader */}
        <div className="relative">
          <div className="text-6xl mb-4 animate-bounce">🎭</div>
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-yellow-500 border-t-transparent"></div>
          <p className="text-yellow-300 mt-4 text-lg font-serif">Loading theatre...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Theatre Alert */}
      <TheatreAlert
        isOpen={alert.isOpen}
        onClose={closeAlert}
        title={alert.title}
        message={alert.message}
        type={alert.type}
      />
      
      {/* Theatre curtain header */}
      <header className="relative bg-gradient-to-r from-red-900 via-red-800 to-red-900 shadow-2xl border-b-4 border-yellow-500">
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500"></div>
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-yellow-300 font-serif tracking-wide flex items-center gap-3">
              <span className="text-4xl">🎭</span>
              {canteens.find(c => c.canteen_id === canteenId)?.name || `Canteen ${canteenId}`}
              <span className="text-4xl">🎭</span>
            </h1>
            <div className="flex gap-2">
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-spotlight"></div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-spotlight" style={{animationDelay: '0.5s'}}></div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-spotlight" style={{animationDelay: '1s'}}></div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500"></div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <Tabs
          activeKey={activeSection}
          items={items}
          onChange={onChange}
          className="mt-4 theatre-tabs"
        />
      </main>
    </div>
  )
}
