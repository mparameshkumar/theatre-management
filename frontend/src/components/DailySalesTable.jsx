import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { Table, Button, DatePicker, Space, Card, Typography, Select } from 'antd';
import { DownloadOutlined } from '@ant-design/icons';
import { getDailySales } from '../lib/api';

const { Title } = Typography;

const DailySalesTable = ({ canteenId, canteenName = 'canteen' }) => {
  const [loading, setLoading] = useState(true);
  const [salesData, setSalesData] = useState([]);
  const [selectedDate, setSelectedDate] = useState(dayjs().startOf('day'));
  const [selectedShowType, setSelectedShowType] = useState('all');
  const [totalSales, setTotalSales] = useState(0);

  const columns = [
    {
      title: 'SL. No',
      dataIndex: 'sl_no',
      key: 'sl_no',
      width: 80,
    },
    {
      title: 'Item Name',
      dataIndex: 'item_name',
      key: 'item_name',
    },
    {
      title: 'Price (₹)',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `₹${price.toFixed(2)}`,
      align: 'right',
    },
    {
      title: 'Qty Sold',
      dataIndex: 'quantity_sold',
      key: 'quantity_sold',
      align: 'center',
    },
    {
      title: 'Total (₹)',
      dataIndex: 'total_cost',
      key: 'total_cost',
      render: (total) => `₹${total.toFixed(2)}`,
      align: 'right',
    },
    {
      title: 'Show Type',
      dataIndex: 'show_type',
      key: 'show_type',
      render: (type) => type || 'N/A',
    },
  ];

  const showTypes = [
    { value: 'all', label: 'All Shows' },
    { value: 'morning', label: 'Morning Show' },
    { value: 'matinee', label: 'Matinee' },
    { value: 'first_show', label: 'First Show' },
    { value: 'second_show', label: 'Second Show' },
    { value: 'special', label: 'Special Show' }
  ];

  const fetchDailySales = async (date, showType = 'all') => {
    try {
      setLoading(true);
      const formattedDate = date.format('YYYY-MM-DD');
      const data = await getDailySales(canteenId, formattedDate, showType);
      setSalesData(data);
      
      // Calculate total sales
      const total = data.reduce((sum, item) => sum + (item.total_cost || 0), 0);
      setTotalSales(total);
    } catch (error) {
      console.error('Error fetching daily sales:', error);
    } finally {
      setLoading(false);
    }
  };

  // Update the data when date or show type changes
  useEffect(() => {
    if (canteenId) {
      fetchDailySales(selectedDate, selectedShowType);
    }
  }, [canteenId, selectedDate, selectedShowType]);

  const handleDateChange = (date) => {
    setSelectedDate(date || dayjs());
  };

  const handleShowTypeChange = (value) => {
    setSelectedShowType(value);
    // No need to call fetchDailySales here as the useEffect will handle it
  };

  // Filter sales data based on selected show type
  const filteredData = selectedShowType === 'all' 
    ? salesData 
    : salesData.filter(item => item.show_type === selectedShowType);

  // Calculate filtered total
  const filteredTotal = filteredData.reduce((sum, item) => sum + (item.total_cost || 0), 0);

  // Function to convert data to CSV and download
  const downloadCSV = () => {
    if (filteredData.length === 0) {
      message.warning('No data to download');
      return;
    }

    // Define CSV headers
    const headers = ['SL No', 'Item Name', 'Price', 'Qty Sold', 'Total', 'Show Type'];
    
    // Convert data to CSV rows
    const csvRows = [
      headers.join(','),
      ...filteredData.map(item => 
        [
          `"${item.sl_no || ''}"`,
          `"${item.item_name || ''}"`,
          `"${Number(item.price || 0).toFixed(2)}"`,
          `"${item.quantity_sold || 0}"`,
          `"${Number(item.total_cost || 0).toFixed(2)}"`,
          `"${item.show_type || ''}"`
        ].join(',')
      )
    ];

    // Create CSV content
    const csvContent = csvRows.join('\n');
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const formattedCanteenName = canteenName.toLowerCase().replace(/\s+/g, '_');
    link.setAttribute('download', `${formattedCanteenName}_${selectedDate.format('YYYY-MM-DD')}_${selectedShowType || 'all'}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Card 
      title={
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Title level={4} style={{ margin: 0 }}>
            Daily Sales - {selectedDate.format('MMMM D, YYYY')}
          </Title>
          <Space>
            <DatePicker 
              value={selectedDate}
              onChange={handleDateChange}
              format="DD/MM/YYYY"
              allowClear={false}
              style={{ width: '150px' }}
              getPopupContainer={trigger => trigger.parentElement}
            />
            <Select
              value={selectedShowType}
              onChange={handleShowTypeChange}
              style={{ width: 180 }}
              options={showTypes}
              dropdownMatchSelectWidth={false}
              dropdownStyle={{ minWidth: 200 }}
              popupClassName="sales-filter-dropdown"
              getPopupContainer={trigger => document.body}
            />
            <Button 
              type="primary" 
              onClick={() => fetchDailySales(selectedDate, selectedShowType)}
              loading={loading}
              style={{ marginRight: 8 }}
            >
              Refresh
            </Button>
            <Button 
              type="default"
              icon={<DownloadOutlined />}
              onClick={downloadCSV}
              disabled={filteredData.length === 0}
            >
              Download Sales Data
            </Button>
          </Space>
        </div>
      }
      style={{ marginBottom: 24 }}
    >
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          {selectedShowType !== 'all' && (
            <span style={{ fontSize: '0.9em', color: '#666' }}>
              Showing: {showTypes.find(st => st.value === selectedShowType)?.label}
            </span>
          )}
        </div>
        <div>
          <strong>Total Sales: </strong>
          <span style={{ fontSize: '1.2em', fontWeight: 'bold', marginLeft: 8 }}>
            ₹{filteredTotal.toFixed(2)}
          </span>
          {selectedShowType !== 'all' && (
            <span style={{ fontSize: '0.9em', color: '#666', marginLeft: 16 }}>
              (Filtered from ₹{totalSales.toFixed(2)})
            </span>
          )}
        </div>
      </div>
      
      <Table
        columns={columns}
        dataSource={filteredData}
        rowKey="sl_no"
        loading={loading}
        pagination={false}
        bordered
        size="middle"
        style={{ marginTop: 16 }}
      />
    </Card>
  );
};

export default DailySalesTable;
