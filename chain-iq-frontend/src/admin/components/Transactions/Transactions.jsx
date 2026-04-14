import React, { useState, useEffect, useContext } from 'react';
import { DataContext } from '../../App';

const Transactions = () => {
  const { transactionData, users } = useContext(DataContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const filteredTransactions = transactionData.filter(transaction => {
    const user = users.find(u => u.id === transaction.userId);
    const searchMatch = searchQuery === '' ||
      transaction.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (user && user.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
      transaction.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.status.toLowerCase().includes(searchQuery.toLowerCase());

    const typeMatch = typeFilter === 'all' || transaction.type.toLowerCase() === typeFilter;
    const statusMatch = statusFilter === 'all' || transaction.status.toLowerCase() === statusFilter;

    return searchMatch && typeMatch && statusMatch;
  });

  const totalPages = Math.ceil(filteredTransactions.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedTransactions = filteredTransactions.slice(startIndex, startIndex + rowsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div id="transactions-section" className="admin-section">
      <h2>📋 Transactions</h2>
      <div className="search-container">
        <input
          type="search"
          id="transaction-search"
          className="search-input"
          placeholder="🔍 Search transactions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select id="transaction-type-filter" className="search-dropdown" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="all">All Types</option>
          <option value="deposit">📥 Deposit</option>
          <option value="withdrawal">📤 Withdrawal</option>
          <option value="trade">🔄 Trade</option>
          <option value="transfer">→ Transfer</option>
        </select>
        <select id="transaction-status-filter" className="search-dropdown" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All Statuses</option>
          <option value="pending">⏳ Pending</option>
          <option value="completed">✅ Completed</option>
          <option value="failed">❌ Failed</option>
        </select>
      </div>
      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Client</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Currency</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody id="transactions-tbody">
            {paginatedTransactions.length === 0 ? (
              <tr><td colSpan="7" style={{ textAlign: 'center', padding: '32px', color: '#a3adc0' }}>No transactions found.</td></tr>
            ) : (
              paginatedTransactions.map(transaction => {
                const user = users.find(u => u.id === transaction.userId);
                return (
                  <tr key={transaction.id}>
                    <td><code style={{ fontSize: '0.8rem' }}>{transaction.id.substring(0, 8)}...</code></td>
                    <td><strong>{user ? user.name : 'N/A'}</strong></td>
                    <td>{
                      transaction.type === 'deposit' ? '📥 Deposit' :
                      transaction.type === 'withdrawal' ? '📤 Withdrawal' :
                      transaction.type === 'trade' ? '🔄 Trade' :
                      '→ Transfer'
                    }</td>
                    <td>${parseFloat(transaction.amount).toFixed(2)}</td>
                    <td>{transaction.currency}</td>
                    <td><span className={`status-badge status-${transaction.status.toLowerCase()}`}>
                      {transaction.status === 'completed' ? '✅' : transaction.status === 'pending' ? '⏳' : '❌'} {transaction.status}
                    </span></td>
                    <td style={{ fontSize: '0.85rem' }}>{new Date(transaction.date).toLocaleString()}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      <div className="pagination">
        <div style={{ color: '#a3adc0', fontSize: '0.85rem' }}>
          Showing {filteredTransactions.length > 0 ? startIndex + 1 : 0} to {Math.min(startIndex + rowsPerPage, filteredTransactions.length)} of {filteredTransactions.length} results
        </div>
        <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
          <button
            className="btn-small"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            style={{ background: currentPage === 1 ? '#1b2a45' : 'linear-gradient(135deg, #1b2a45 0%, #131f35 100%)', opacity: currentPage === 1 ? 0.5 : 1 }}
          >
            ← Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((i) => (
            <button
              key={i}
              className="btn-small"
              onClick={() => handlePageChange(i)}
              style={{ 
                background: i === currentPage ? '#f3ba2f' : '#1b2a45',
                color: i === currentPage ? '#0f1628' : '#c0c5ce',
                fontWeight: i === currentPage ? '700' : '600'
              }}
            >
              {i}
            </button>
          ))}
          <button
            className="btn-small"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
            style={{ background: currentPage >= totalPages ? '#1b2a45' : 'linear-gradient(135deg, #1b2a45 0%, #131f35 100%)', opacity: currentPage >= totalPages ? 0.5 : 1 }}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Transactions;
