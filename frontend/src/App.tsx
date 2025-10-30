import React from 'react';
import DocumentsPage from '../src/pages/DocumentPage';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-1 text-gray-900">Documents</h1>
        <p className="text-base text-gray-600 mb-6">Manage and search your document library</p>
        <DocumentsPage />
      </div>
    </div>
  );
};

export default App;