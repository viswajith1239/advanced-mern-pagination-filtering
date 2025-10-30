import React, { useEffect, useState } from 'react';
import { fetchDocuments, type DocumentType, type FetchDocumentsParams } from '../api/documentService';
import FilterBar from '../components/FilterBar';
import DocumentsTable from '../components/DocumentsTable';
import Pagination from '../components/Pageinition';
import { exportToCsv } from '../utils/csvExport';

const defaultLimit = 10;

const DocumentsPage: React.FC = () => {
  const [filters, setFilters] = useState<FetchDocumentsParams>({
    search: '',
    startDate: '',
    endDate: '',
    tags: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
    page: 1,
    limit: defaultLimit
  });

  const [data, setData] = useState<DocumentType[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  const load = async () => {
    setLoading(true);
    try {
      const resp = await fetchDocuments(filters);
      setData(resp.data || []);
      setTotal(resp.total || 0);
    } catch (err) {
      console.error(err);
      setData([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  
  }, [filters.page, filters.limit, filters.sortBy, filters.sortOrder]);

  useEffect(() => {
    const id = setTimeout(() => {
      setFilters(f => ({ ...f, page: 1 }));
      load();
    }, 400);
    return () => clearTimeout(id);
 
  }, [filters.search, filters.startDate, filters.endDate, filters.tags]);

  const onFilterChange = (partial: Partial<FetchDocumentsParams>) => {
    setFilters(f => ({ ...f, ...partial }));
  };

  const onPageChange = (newPage: number) => {
    setFilters(f => ({ ...f, page: newPage }));
  };

  const onExportCSV = () => {
    const csvData = data.map(d => ({
      title: d.title,
      tags: (d.tags || []).join(','),
      amount: d.amount,
      createdAt: new Date(d.createdAt).toISOString()
    }));
    exportToCsv(csvData, 'documents.csv');
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <FilterBar filters={filters} onChange={onFilterChange} onExportCSV={onExportCSV} />
      <DocumentsTable data={data} loading={loading} />
      <Pagination total={total} page={filters.page || 1} limit={filters.limit || 10} onPageChange={onPageChange} />
    </div>
  );
};

export default DocumentsPage;