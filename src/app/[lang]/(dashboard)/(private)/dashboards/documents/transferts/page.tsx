import React, { useState, useEffect } from 'react'

import { Plus, Search, Eye, Check, X, Download, Copy, Printer } from 'lucide-react'

const TransferManagementSystem = () => {
  const [activeTab, setActiveTab] = useState('new')
  const [transfers, setTransfers] = useState([])
  const [currentTransferArticles, setCurrentTransferArticles] = useState([])
  const [transferCounter, setTransferCounter] = useState(1)
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [selectedTransfer, setSelectedTransfer] = useState(null)

  // Form state
  const [formData, setFormData] = useState({
    docNumber: '',
    transferDate: '',
    sourceDepot: '',
    destDepot: '',
    transferReason: '',
    articleRef: '',
    articleDesignation: '',
    quantity: '',
    unitPrice: '',
    totalPrice: ''
  })

  // Mock data
  const depots = [
    { value: 'depot-principal', label: 'Dépôt Principal' },
    { value: 'depot-nord', label: 'Dépôt Nord' },
    { value: 'depot-sud', label: 'Dépôt Sud' },
    { value: 'depot-est', label: 'Dépôt Est' },
    { value: 'depot-ouest', label: 'Dépôt Ouest' }
  ]

  const articles = {
    ART00001: { ref: 'ART00001', designation: 'Produit Standard', price: 10.5 },
    ART00002: { ref: 'ART00002', designation: 'Produit A', price: 15.5 },
    ART00003: { ref: 'ART00003', designation: 'Produit B', price: 25.75 },
    ART00004: { ref: 'ART00004', designation: 'Produit C', price: 12.3 }
  }

  // Initialize form with document number and current date
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      docNumber: `BS${String(transferCounter).padStart(6, '0')}`,
      transferDate: new Date().toISOString().split('T')[0]
    }))
  }, [transferCounter])

  // Auto-fill article details and calculate total when article or quantity changes
  useEffect(() => {
    if (formData.articleRef && articles[formData.articleRef]) {
      const article = articles[formData.articleRef]

      setFormData(prev => ({
        ...prev,
        articleDesignation: article.designation,
        unitPrice: article.price.toString()
      }))
    }
  }, [formData.articleRef])

  // Calculate total when quantity or unit price changes
  useEffect(() => {
    const quantity = parseFloat(formData.quantity) || 0
    const unitPrice = parseFloat(formData.unitPrice) || 0
    const total = quantity * unitPrice

    setFormData(prev => ({
      ...prev,
      totalPrice: total > 0 ? total.toFixed(3) : ''
    }))
  }, [formData.quantity, formData.unitPrice])

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const addArticle = () => {
    // Validation
    if (!formData.articleRef) {
      alert('Veuillez sélectionner un article.')

      return
    }

    if (!formData.quantity || parseFloat(formData.quantity) <= 0) {
      alert('Veuillez saisir une quantité valide.')

      return
    }

    const quantity = parseFloat(formData.quantity)
    const unitPrice = parseFloat(formData.unitPrice) || 0

    // Check if article already exists in the list
    const existingIndex = currentTransferArticles.findIndex(article => article.ref === formData.articleRef)

    if (existingIndex !== -1) {
      // Update existing article quantity
      const updatedArticles = [...currentTransferArticles]

      updatedArticles[existingIndex].quantity += quantity
      updatedArticles[existingIndex].total =
        updatedArticles[existingIndex].quantity * updatedArticles[existingIndex].unitPrice
      setCurrentTransferArticles(updatedArticles)
    } else {
      // Add new article
      const newArticle = {
        ref: formData.articleRef,
        designation: formData.articleDesignation,
        quantity: quantity,
        unitPrice: unitPrice,
        total: quantity * unitPrice
      }

      setCurrentTransferArticles(prev => [...prev, newArticle])
    }

    // Clear article form fields
    setFormData(prev => ({
      ...prev,
      articleRef: '',
      articleDesignation: '',
      quantity: '',
      unitPrice: '',
      totalPrice: ''
    }))
  }

  const removeArticle = index => {
    setCurrentTransferArticles(prev => prev.filter((_, i) => i !== index))
  }

  const saveTransfer = () => {
    // Validation
    if (!formData.transferDate) {
      alert('Veuillez sélectionner une date.')

      return
    }

    if (!formData.sourceDepot) {
      alert('Veuillez sélectionner un dépôt source.')

      return
    }

    if (!formData.destDepot) {
      alert('Veuillez sélectionner un dépôt destination.')

      return
    }

    if (formData.sourceDepot === formData.destDepot) {
      alert('Le dépôt source et le dépôt destination doivent être différents.')

      return
    }

    if (currentTransferArticles.length === 0) {
      alert('Veuillez ajouter au moins un article.')

      return
    }

    const transfer = {
      id: Date.now(),
      docNumber: formData.docNumber,
      date: formData.transferDate,
      sourceDepot: formData.sourceDepot,
      destDepot: formData.destDepot,
      reason: formData.transferReason,
      articles: [...currentTransferArticles],
      totalTTC: currentTransferArticles.reduce((sum, article) => sum + article.total, 0),
      status: 'en-cours',
      createdAt: new Date().toISOString()
    }

    setTransfers(prev => [...prev, transfer])
    alert('Transfert enregistré avec succès!')
    clearForm()
  }

  const clearForm = () => {
    const nextCounter = transferCounter + 1

    setFormData({
      docNumber: `BS${String(nextCounter).padStart(6, '0')}`,
      transferDate: new Date().toISOString().split('T')[0],
      sourceDepot: '',
      destDepot: '',
      transferReason: '',
      articleRef: '',
      articleDesignation: '',
      quantity: '',
      unitPrice: '',
      totalPrice: ''
    })
    setCurrentTransferArticles([])
    setTransferCounter(nextCounter)
  }

  const updateTransferStatus = (transferId, status) => {
    setTransfers(prev => prev.map(transfer => (transfer.id === transferId ? { ...transfer, status } : transfer)))
  }

  const viewTransfer = transfer => {
    setSelectedTransfer(transfer)
    setShowModal(true)
  }

  const getDepotName = depotKey => {
    const depot = depots.find(d => d.value === depotKey)

    return depot ? depot.label : depotKey
  }

  const getStatusBadge = status => {
    const statusConfig = {
      'en-cours': { label: 'En Cours', className: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
      transfere: { label: 'Transféré', className: 'bg-green-100 text-green-800 border-green-200' },
      annule: { label: 'Annulé', className: 'bg-red-100 text-red-800 border-red-200' }
    }

    const config = statusConfig[status] || statusConfig['en-cours']

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${config.className}`}>{config.label}</span>
    )
  }

  const filteredTransfers = transfers.filter(
    transfer =>
      transfer.docNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      getDepotName(transfer.sourceDepot).toLowerCase().includes(searchTerm.toLowerCase()) ||
      getDepotName(transfer.destDepot).toLowerCase().includes(searchTerm.toLowerCase())
  )

  const statistics = {
    totalArticles: currentTransferArticles.length,
    totalQuantity: currentTransferArticles.reduce((sum, article) => sum + article.quantity, 0),
    totalTTC: currentTransferArticles.reduce((sum, article) => sum + article.total, 0),
    todayTransfers: transfers.filter(t => t.date === new Date().toISOString().split('T')[0]).length,
    monthTransfers: transfers.filter(t => {
      const transferDate = new Date(t.date)
      const now = new Date()

      return transferDate.getMonth() === now.getMonth() && transferDate.getFullYear() === now.getFullYear()
    }).length,
    pendingTransfers: transfers.filter(t => t.status === 'en-cours').length
  }

  return (
    <div className='min-h-screen bg-gray-50 p-6'>
      {/* Header */}
      <div className='bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg mb-6 shadow-lg'>
        <h1 className='text-2xl font-bold mb-2'>📦 Système de Bon de Sortie</h1>
        <p className='opacity-90'>Gestion des transferts entre dépôts</p>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-4 gap-6'>
        {/* Main Content */}
        <div className='lg:col-span-3'>
          <div className='bg-white rounded-lg shadow-sm p-6'>
            {/* Tab Navigation */}
            <div className='flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg'>
              <button
                onClick={() => setActiveTab('new')}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'new' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Plus className='w-4 h-4 inline mr-2' />
                Nouveau Transfert
              </button>
              <button
                onClick={() => setActiveTab('list')}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'list' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                📋 Liste des Transferts
              </button>
            </div>

            {/* New Transfer Form */}
            {activeTab === 'new' && (
              <div>
                <h3 className='text-lg font-semibold text-gray-900 mb-6'>🆕 Nouveau Bon de Sortie</h3>

                {/* Document Info */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-6'>
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>N° Document</label>
                    <input
                      type='text'
                      value={formData.docNumber}
                      readOnly
                      className='w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50'
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>Date *</label>
                    <input
                      type='date'
                      value={formData.transferDate}
                      onChange={e => handleInputChange('transferDate', e.target.value)}
                      className='w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                    />
                  </div>
                </div>

                {/* Depot Selection */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-6'>
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>Dépôt Source *</label>
                    <select
                      value={formData.sourceDepot}
                      onChange={e => handleInputChange('sourceDepot', e.target.value)}
                      className='w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                    >
                      <option value=''>Sélectionner dépôt source</option>
                      {depots.map(depot => (
                        <option key={depot.value} value={depot.value}>
                          {depot.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>Dépôt Destination *</label>
                    <select
                      value={formData.destDepot}
                      onChange={e => handleInputChange('destDepot', e.target.value)}
                      className='w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                    >
                      <option value=''>Sélectionner dépôt destination</option>
                      {depots.map(depot => (
                        <option key={depot.value} value={depot.value}>
                          {depot.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Transfer Reason */}
                <div className='mb-6'>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>Motif du Transfert</label>
                  <textarea
                    value={formData.transferReason}
                    onChange={e => handleInputChange('transferReason', e.target.value)}
                    rows='2'
                    placeholder='Saisir le motif du transfert...'
                    className='w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                  />
                </div>

                {/* Article Selection */}
                <h4 className='text-md font-semibold text-gray-900 mb-4'>📦 Articles à Transférer</h4>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'>
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>Référence Article</label>
                    <select
                      value={formData.articleRef}
                      onChange={e => handleInputChange('articleRef', e.target.value)}
                      className='w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                    >
                      <option value=''>Sélectionner un article</option>
                      {Object.values(articles).map(article => (
                        <option key={article.ref} value={article.ref}>
                          {article.ref} - {article.designation}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>Désignation</label>
                    <input
                      type='text'
                      value={formData.articleDesignation}
                      readOnly
                      className='w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50'
                    />
                  </div>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-4'>
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>Quantité</label>
                    <input
                      type='number'
                      value={formData.quantity}
                      onChange={e => handleInputChange('quantity', e.target.value)}
                      min='1'
                      step='1'
                      className='w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>Prix Unitaire</label>
                    <input
                      type='number'
                      value={formData.unitPrice}
                      onChange={e => handleInputChange('unitPrice', e.target.value)}
                      step='0.001'
                      min='0'
                      className='w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>Total</label>
                    <input
                      type='text'
                      value={formData.totalPrice}
                      readOnly
                      className='w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50'
                    />
                  </div>
                </div>

                <button
                  onClick={addArticle}
                  className='mb-6 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors'
                >
                  <Plus className='w-4 h-4 inline mr-2' />
                  Ajouter Article
                </button>

                {/* Articles Table */}
                {currentTransferArticles.length > 0 && (
                  <div className='mb-6 overflow-x-auto'>
                    <table className='w-full border border-gray-200 rounded-lg'>
                      <thead className='bg-gray-50'>
                        <tr>
                          <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Réf</th>
                          <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase'>
                            Désignation
                          </th>
                          <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Qté</th>
                          <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Prix U.</th>
                          <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Total</th>
                          <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Actions</th>
                        </tr>
                      </thead>
                      <tbody className='bg-white divide-y divide-gray-200'>
                        {currentTransferArticles.map((article, index) => (
                          <tr key={index} className='hover:bg-gray-50'>
                            <td className='px-4 py-3 text-sm'>{article.ref}</td>
                            <td className='px-4 py-3 text-sm'>{article.designation}</td>
                            <td className='px-4 py-3 text-sm'>{article.quantity}</td>
                            <td className='px-4 py-3 text-sm'>{article.unitPrice.toFixed(3)}</td>
                            <td className='px-4 py-3 text-sm'>{article.total.toFixed(3)}</td>
                            <td className='px-4 py-3 text-sm'>
                              <button
                                onClick={() => removeArticle(index)}
                                className='text-red-600 hover:text-red-800'
                                title='Supprimer'
                              >
                                <X className='w-4 h-4' />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Form Actions */}
                <div className='flex justify-end space-x-4'>
                  <button
                    onClick={clearForm}
                    className='px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors'
                  >
                    🔄 Nouveau
                  </button>
                  <button
                    onClick={saveTransfer}
                    className='px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors'
                  >
                    💾 Enregistrer Transfert
                  </button>
                </div>
              </div>
            )}

            {/* Transfer List */}
            {activeTab === 'list' && (
              <div>
                <h3 className='text-lg font-semibold text-gray-900 mb-6'>📋 Liste des Transferts</h3>

                {/* Search */}
                <div className='relative mb-6'>
                  <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4' />
                  <input
                    type='text'
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    placeholder='Rechercher un transfert...'
                    className='w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                  />
                </div>

                {/* Transfers Table */}
                <div className='overflow-x-auto'>
                  <table className='w-full border border-gray-200 rounded-lg'>
                    <thead className='bg-gray-50'>
                      <tr>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase'>N° Document</th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Date</th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Source</th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Destination</th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Total</th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Statut</th>
                        <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Actions</th>
                      </tr>
                    </thead>
                    <tbody className='bg-white divide-y divide-gray-200'>
                      {filteredTransfers.map(transfer => (
                        <tr key={transfer.id} className='hover:bg-gray-50'>
                          <td className='px-4 py-3 text-sm font-medium'>{transfer.docNumber}</td>
                          <td className='px-4 py-3 text-sm'>{new Date(transfer.date).toLocaleDateString('fr-FR')}</td>
                          <td className='px-4 py-3 text-sm'>{getDepotName(transfer.sourceDepot)}</td>
                          <td className='px-4 py-3 text-sm'>{getDepotName(transfer.destDepot)}</td>
                          <td className='px-4 py-3 text-sm'>{transfer.totalTTC.toFixed(3)} DT</td>
                          <td className='px-4 py-3 text-sm'>{getStatusBadge(transfer.status)}</td>
                          <td className='px-4 py-3 text-sm'>
                            <div className='flex space-x-2'>
                              <button
                                onClick={() => viewTransfer(transfer)}
                                className='text-blue-600 hover:text-blue-800'
                                title='Voir'
                              >
                                <Eye className='w-4 h-4' />
                              </button>
                              {transfer.status === 'en-cours' && (
                                <>
                                  <button
                                    onClick={() => updateTransferStatus(transfer.id, 'transfere')}
                                    className='text-green-600 hover:text-green-800'
                                    title='Marquer comme transféré'
                                  >
                                    <Check className='w-4 h-4' />
                                  </button>
                                  <button
                                    onClick={() => updateTransferStatus(transfer.id, 'annule')}
                                    className='text-red-600 hover:text-red-800'
                                    title='Annuler'
                                  >
                                    <X className='w-4 h-4' />
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {filteredTransfers.length === 0 && (
                  <div className='text-center py-8 text-gray-500'>
                    {transfers.length === 0 ? 'Aucun transfert enregistré' : 'Aucun transfert trouvé'}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className='space-y-6'>
          {/* Summary Card */}
          <div className='bg-white rounded-lg shadow-sm p-6'>
            <h4 className='text-lg font-semibold text-gray-900 mb-4'>📊 Résumé</h4>
            <div className='space-y-3'>
              <div className='flex justify-between'>
                <span className='text-sm text-gray-600'>Total Articles:</span>
                <span className='text-sm font-medium'>{statistics.totalArticles}</span>
              </div>
              <div className='flex justify-between'>
                <span className='text-sm text-gray-600'>Total Quantité:</span>
                <span className='text-sm font-medium'>{statistics.totalQuantity}</span>
              </div>
              <div className='flex justify-between border-t pt-3'>
                <span className='text-sm font-medium'>Total TTC:</span>
                <span className='text-sm font-bold text-blue-600'>{statistics.totalTTC.toFixed(3)} DT</span>
              </div>
            </div>
          </div>

          {/* Statistics Card */}
          <div className='bg-white rounded-lg shadow-sm p-6'>
            <h4 className='text-lg font-semibold text-gray-900 mb-4'>📈 Statistiques</h4>
            <div className='space-y-3'>
              <div className='flex justify-between'>
                <span className='text-sm text-gray-600'>Transferts du jour:</span>
                <span className='text-sm font-medium'>{statistics.todayTransfers}</span>
              </div>
              <div className='flex justify-between'>
                <span className='text-sm text-gray-600'>Transferts du mois:</span>
                <span className='text-sm font-medium'>{statistics.monthTransfers}</span>
              </div>
              <div className='flex justify-between'>
                <span className='text-sm text-gray-600'>En cours:</span>
                <span className='text-sm font-medium text-orange-600'>{statistics.pendingTransfers}</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className='bg-white rounded-lg shadow-sm p-6'>
            <h4 className='text-lg font-semibold text-gray-900 mb-4'>🎯 Actions Rapides</h4>
            <div className='space-y-3'>
              <button className='w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm'>
                <Copy className='w-4 h-4 inline mr-2' />
                Dupliquer Dernier
              </button>
              <button className='w-full px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors text-sm'>
                <Download className='w-4 h-4 inline mr-2' />
                Exporter CSV
              </button>
              <button className='w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm'>
                <Printer className='w-4 h-4 inline mr-2' />
                Imprimer
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && selectedTransfer && (
        <div className='fixed inset-0 z-50 overflow-y-auto'>
          <div className='flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0'>
            <div
              className='fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75'
              onClick={() => setShowModal(false)}
            ></div>

            <div className='inline-block overflow-hidden text-left align-bottom transition-all transform bg-white rounded-lg shadow-xl sm:my-8 sm:align-middle sm:max-w-lg sm:w-full'>
              <div className='px-4 pt-5 pb-4 bg-white sm:p-6 sm:pb-4'>
                <div className='flex justify-between items-center mb-4'>
                  <h3 className='text-lg font-medium text-gray-900'>Détails - {selectedTransfer.docNumber}</h3>
                  <button onClick={() => setShowModal(false)} className='text-gray-400 hover:text-gray-600'>
                    <X className='w-6 h-6' />
                  </button>
                </div>

                <div className='space-y-4'>
                  <div className='grid grid-cols-2 gap-4 text-sm'>
                    <div>
                      <span className='font-medium text-gray-700'>Document:</span>
                      <p className='text-gray-900'>{selectedTransfer.docNumber}</p>
                    </div>
                    <div>
                      <span className='font-medium text-gray-700'>Date:</span>
                      <p className='text-gray-900'>{new Date(selectedTransfer.date).toLocaleDateString('fr-FR')}</p>
                    </div>
                    <div>
                      <span className='font-medium text-gray-700'>Source:</span>
                      <p className='text-gray-900'>{getDepotName(selectedTransfer.sourceDepot)}</p>
                    </div>
                    <div>
                      <span className='font-medium text-gray-700'>Destination:</span>
                      <p className='text-gray-900'>{getDepotName(selectedTransfer.destDepot)}</p>
                    </div>
                  </div>

                  {selectedTransfer.reason && (
                    <div>
                      <span className='font-medium text-gray-700 text-sm'>Motif:</span>
                      <p className='text-gray-900 text-sm'>{selectedTransfer.reason}</p>
                    </div>
                  )}

                  <div>
                    <h4 className='font-medium text-gray-700 mb-2'>Articles:</h4>
                    <div className='overflow-x-auto'>
                      <table className='w-full text-sm border border-gray-200 rounded'>
                        <thead className='bg-gray-50'>
                          <tr>
                            <th className='px-3 py-2 text-left'>Réf</th>
                            <th className='px-3 py-2 text-left'>Désignation</th>
                            <th className='px-3 py-2 text-left'>Qté</th>
                            <th className='px-3 py-2 text-left'>Prix U.</th>
                            <th className='px-3 py-2 text-left'>Total</th>
                          </tr>
                        </thead>
                        <tbody className='divide-y divide-gray-200'>
                          {selectedTransfer.articles.map((article, index) => (
                            <tr key={index}>
                              <td className='px-3 py-2'>{article.ref}</td>
                              <td className='px-3 py-2'>{article.designation}</td>
                              <td className='px-3 py-2'>{article.quantity}</td>
                              <td className='px-3 py-2'>{article.unitPrice.toFixed(3)}</td>
                              <td className='px-3 py-2'>{article.total.toFixed(3)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className='border-t pt-4'>
                    <div className='flex justify-between items-center'>
                      <span className='font-medium text-gray-700'>Total TTC:</span>
                      <span className='font-bold text-lg text-blue-600'>{selectedTransfer.totalTTC.toFixed(3)} DT</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className='px-4 py-3 bg-gray-50 sm:px-6 sm:flex sm:flex-row-reverse'>
                <button
                  onClick={() => setShowModal(false)}
                  className='w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm'
                >
                  Fermer
                </button>
                <button className='mt-3 w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:w-auto sm:text-sm'>
                  <Printer className='w-4 h-4 mr-2' />
                  Imprimer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TransferManagementSystem
