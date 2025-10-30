import React from 'react';
import type { DocumentType } from '../api/documentService';

interface DocumentsTableProps {
  data: DocumentType[];
  loading: boolean;
}

const DocumentsTable: React.FC<DocumentsTableProps> = ({ data, loading }) => {
  if (loading) return <div className="text-center py-8">Loading...</div>;
  if (!data || data.length === 0) return <div className="text-center py-8 text-gray-500">No documents found.</div>;

  return (
    <div className="overflow-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Title</th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Tags</th>
            <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">Amount</th>
            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Created At</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map(doc => (
            <tr key={doc._id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{doc.title}</td>
              <td className="px-6 py-4">
                <div className="flex flex-wrap gap-2">
                  {(doc.tags || []).map((tag, idx) => (
                    <span 
                      key={idx}
                      className="inline-block px-3 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-gray-900">
                {doc.amount > 0 ? `$${doc.amount.toLocaleString()}` : '-'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900">
                  {new Date(doc.createdAt).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </div>
                <div className="text-xs text-gray-500">
                  {new Date(doc.createdAt).toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit', 
                    hour12: true 
                  })}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DocumentsTable;