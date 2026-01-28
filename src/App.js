import React, { useState, useEffect } from 'react';

function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, description: 'Salaire', amount: 3500, type: 'income', category: 'Salaire', date: '2024-01-15' },
    { id: 2, description: 'Loyer', amount: 800, type: 'expense', category: 'Logement', date: '2024-01-05' },
    { id: 3, description: 'Courses', amount: 150, type: 'expense', category: 'Alimentation', date: '2024-01-12' },
    { id: 4, description: 'Freelance', amount: 500, type: 'income', category: 'Revenus', date: '2024-01-10' },
    { id: 5, description: 'Netflix', amount: 15, type: 'expense', category: 'Loisirs', date: '2024-01-08' },
  ]);

  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    type: 'expense',
    category: 'Alimentation'
  });

  const [budget, setBudget] = useState(2000);

  const categories = {
    income: ['Salaire', 'Revenus', 'Investissement', 'Autre'],
    expense: ['Alimentation', 'Logement', 'Transport', 'Loisirs', 'Santé', 'Autre']
  };

  const categoryColors = {
    'Salaire': '#10b981',
    'Revenus': '#34d399',
    'Investissement': '#059669',
    'Alimentation': '#f59e0b',
    'Logement': '#3b82f6',
    'Transport': '#8b5cf6',
    'Loisirs': '#ec4899',
    'Santé': '#06b6d4',
    'Autre': '#6b7280'
  };

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const expenseByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const budgetUsed = (totalExpense / budget) * 100;
  const budgetStatus = budgetUsed < 70 ? 'safe' : budgetUsed < 90 ? 'warning' : 'danger';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.amount) return;

    const newTransaction = {
      id: Date.now(),
      ...formData,
      amount: parseFloat(formData.amount),
      date: new Date().toISOString().split('T')[0]
    };

    setTransactions([newTransaction, ...transactions]);
    setFormData({ description: '', amount: '', type: 'expense', category: 'Alimentation' });
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-TN', {
      style: 'currency',
      currency: 'TND'
    }).format(amount);
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short'
    });
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="logo">
          <div className="logo-icon">💰</div>
          <h1>BudgetPro</h1>
        </div>
        <p>Gérez vos finances personnelles en toute simplicité</p>
      </header>

      {/* Dashboard Cards */}
      <div className="dashboard">
        <div className="card">
          <div className="card-header">
            <span className="card-title">Solde Total</span>
            <div className="card-icon blue">💳</div>
          </div>
          <div className={`card-value ${balance >= 0 ? 'positive' : 'negative'}`}>
            {formatCurrency(balance)}
          </div>
          <p className="card-subtitle">Mis à jour aujourd'hui</p>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Revenus</span>
            <div className="card-icon green">📈</div>
          </div>
          <div className="card-value positive">{formatCurrency(totalIncome)}</div>
          <p className="card-subtitle">{transactions.filter(t => t.type === 'income').length} transactions</p>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Dépenses</span>
            <div className="card-icon red">📉</div>
          </div>
          <div className="card-value negative">{formatCurrency(totalExpense)}</div>
          <p className="card-subtitle">{transactions.filter(t => t.type === 'expense').length} transactions</p>
        </div>
      </div>

      {/* Budget Progress */}
      <div className="budget-section">
        <div className="budget-card">
          <div className="budget-header">
            <div>
              <h3 className="section-title">📊 Budget Mensuel</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
                {formatCurrency(totalExpense)} dépensé sur {formatCurrency(budget)}
              </p>
            </div>
            <span className="budget-amount" style={{ color: budgetStatus === 'safe' ? '#10b981' : budgetStatus === 'warning' ? '#f59e0b' : '#ef4444' }}>
              {Math.round(budgetUsed)}%
            </span>
          </div>
          <div className="progress-bar">
            <div 
              className={`progress-fill ${budgetStatus}`} 
              style={{ width: `${Math.min(budgetUsed, 100)}%` }}
            ></div>
          </div>
          <div className="budget-footer">
            <span>Restant: {formatCurrency(Math.max(budget - totalExpense, 0))}</span>
            <span>{budgetStatus === 'safe' ? '✅ En bonne voie' : budgetStatus === 'warning' ? '⚠️ Attention' : '🚨 Dépassé'}</span>
          </div>

          {/* Categories breakdown */}
          <div className="categories-grid">
            {Object.entries(expenseByCategory).map(([cat, amount]) => (
              <div key={cat} className="category-item">
                <div className="category-dot" style={{ backgroundColor: categoryColors[cat] }}></div>
                <div className="category-info">
                  <div className="category-name">{cat}</div>
                  <div className="category-amount">{formatCurrency(amount)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content" style={{ marginTop: '24px' }}>
        {/* Add Transaction Form */}
        <div className="section">
          <h3 className="section-title">➕ Nouvelle Transaction</h3>
          <form className="form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Description</label>
              <input
                type="text"
                placeholder="Ex: Courses supermarché"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Montant (TND)</label>
                <input
                  type="number"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ 
                    ...formData, 
                    type: e.target.value,
                    category: categories[e.target.value][0]
                  })}
                >
                  <option value="expense">Dépense</option>
                  <option value="income">Revenu</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Catégorie</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                {categories[formData.type].map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn btn-primary">
              <span>✓</span> Ajouter la transaction
            </button>
          </form>
        </div>

        {/* Transaction History */}
        <div className="section">
          <h3 className="section-title">📋 Historique</h3>
          <div className="transaction-list">
            {transactions.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">📭</div>
                <p>Aucune transaction</p>
                <p style={{ fontSize: '0.85rem', marginTop: '8px' }}>
                  Commencez par ajouter une transaction
                </p>
              </div>
            ) : (
              transactions.map((transaction) => (
                <div key={transaction.id} className="transaction-item">
                  <div className="transaction-info">
                    <div className={`transaction-icon ${transaction.type}`}>
                      {transaction.type === 'income' ? '💵' : '🛒'}
                    </div>
                    <div className="transaction-details">
                      <h4>{transaction.description}</h4>
                      <span>{transaction.category} • {formatDate(transaction.date)}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <span className={`transaction-amount ${transaction.type}`}>
                      {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                    </span>
                    <button 
                      className="delete-btn"
                      onClick={() => deleteTransaction(transaction.id)}
                      title="Supprimer"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '40px 20px', color: '#64748b', fontSize: '0.9rem' }}>
        <p>BudgetPro © 2024 - Application de gestion financière</p>
        <p style={{ marginTop: '8px' }}>Développé avec React.js et ❤️</p>
      </footer>
    </div>
  );
}

export default App;
