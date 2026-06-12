import { useCallback, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, RefreshCw, Filter } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../api/client';
import type { ResourceConfig } from '../../config/resources';
import { ViewBar } from '../layout/ViewBar';
import { Modal } from '../ui/Modal';
import { ResourceForm } from './ResourceForm';
import { Badge, statusBadge } from '../ui/Badge';

interface ResourcePageProps {
  config: ResourceConfig;
}

type RecordType = Record<string, unknown> & { id: string };

function formatCell(value: unknown): string {
  if (value === null || value === undefined) return '-';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (typeof value === 'object') return JSON.stringify(value);
  const str = String(value);
  if (str.length > 40) return str.slice(0, 40) + '...';
  return str;
}

export function ResourcePage({ config }: ResourcePageProps) {
  const [data, setData] = useState<RecordType[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [showFilters, setShowFilters] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<RecordType | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<RecordType | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const activeFilters = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== '')
      );
      const result = await api.getAll<RecordType>(config.endpoint, activeFilters);
      setData(result);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [config.endpoint, filters]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleCreate = async (payload: Record<string, unknown>) => {
    try {
      await api.create(config.endpoint, payload);
      toast.success(`${config.label} created successfully`);
      setModalOpen(false);
      fetchData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Create failed');
      throw err;
    }
  };

  const handleUpdate = async (payload: Record<string, unknown>) => {
    if (!editingItem) return;
    try {
      await api.update(config.endpoint, editingItem.id, payload);
      toast.success(`${config.label} updated successfully`);
      setEditingItem(null);
      fetchData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Update failed');
      throw err;
    }
  };

  const handleDelete = async () => {
    if (!deleteConfirm) return;
    try {
      await api.delete(config.endpoint, deleteConfirm.id);
      toast.success(`${config.label} deleted successfully`);
      setDeleteConfirm(null);
      fetchData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  const columns = config.columns;

  return (
    <div>
      <ViewBar
        title={config.labelPlural}
        subtitle={`Manage all ${config.labelPlural.toLowerCase()} in the system`}
        breadcrumbs={[{ label: config.labelPlural }]}
        actions={
          <>
            {config.filters && config.filters.length > 0 && (
              <button
                onClick={() => setShowFilters((s) => !s)}
                className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <Filter className="h-4 w-4" />
                Filters
              </button>
            )}
            <button
              onClick={fetchData}
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              onClick={() => setModalOpen(true)}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              Add {config.label}
            </button>
          </>
        }
      />

      {showFilters && config.filters && (
        <div className="mb-4 flex flex-wrap gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800/50">
          {config.filters.map((f) => (
            <div key={f.key}>
              <label className="mb-1 block text-xs font-medium text-slate-500">{f.label}</label>
              {f.type === 'select' && f.options ? (
                <select
                  value={filters[f.key] ?? ''}
                  onChange={(e) => setFilters((prev) => ({ ...prev, [f.key]: e.target.value }))}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                >
                  <option value="">All</option>
                  {f.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              ) : f.type === 'boolean' && f.options ? (
                <select
                  value={filters[f.key] ?? ''}
                  onChange={(e) => setFilters((prev) => ({ ...prev, [f.key]: e.target.value }))}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                >
                  <option value="">All</option>
                  {f.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={filters[f.key] ?? ''}
                  onChange={(e) => setFilters((prev) => ({ ...prev, [f.key]: e.target.value }))}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                  placeholder={f.label}
                />
              )}
            </div>
          ))}
          <div className="flex items-end">
            <button
              onClick={fetchData}
              className="rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Apply
            </button>
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800/50">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                {columns.map((col) => {
                  const field = config.fields.find((f) => f.key === col);
                  return (
                    <th
                      key={col}
                      className="whitespace-nowrap px-4 py-3 font-semibold text-slate-600 dark:text-slate-300"
                    >
                      {field?.label ?? col.replace(/_/g, ' ')}
                    </th>
                  );
                })}
                <th className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={columns.length + 1} className="px-4 py-12 text-center text-slate-500">
                    <RefreshCw className="mx-auto mb-2 h-6 w-6 animate-spin" />
                    Loading...
                  </td>
                </tr>
              ) : data.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + 1} className="px-4 py-12 text-center text-slate-500">
                    No {config.labelPlural.toLowerCase()} found. Create your first one!
                  </td>
                </tr>
              ) : (
                data.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-slate-100 transition-colors hover:bg-slate-50 dark:border-slate-700/50 dark:hover:bg-slate-800/80"
                  >
                    {columns.map((col) => {
                      const val = row[col];
                      const badgeCols = ['status', 'type', 'severity', 'is_active', 'is_online', 'resolved', 'revoked', 'is_read'];
                      if (badgeCols.includes(col) && val !== undefined) {
                        const { variant, label } = statusBadge(val);
                        return (
                          <td key={col} className="px-4 py-3">
                            <Badge variant={variant}>{label}</Badge>
                          </td>
                        );
                      }
                      return (
                        <td key={col} className="whitespace-nowrap px-4 py-3 text-slate-700 dark:text-slate-300">
                          {formatCell(val)}
                        </td>
                      );
                    })}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setEditingItem(row)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-900/20 dark:hover:text-indigo-400"
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(row)}
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {!loading && data.length > 0 && (
          <div className="border-t border-slate-200 px-4 py-3 text-xs text-slate-500 dark:border-slate-700">
            Showing {data.length} {config.labelPlural.toLowerCase()}
          </div>
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={`Create ${config.label}`}
      >
        <ResourceForm
          config={config}
          onSubmit={handleCreate}
          onCancel={() => setModalOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={!!editingItem}
        onClose={() => setEditingItem(null)}
        title={`Edit ${config.label}`}
      >
        {editingItem && (
          <ResourceForm
            config={config}
            initialData={editingItem}
            onSubmit={handleUpdate}
            onCancel={() => setEditingItem(null)}
            isEdit
          />
        )}
      </Modal>

      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Confirm Delete"
        size="sm"
      >
        <p className="mb-6 text-slate-600 dark:text-slate-400">
          Are you sure you want to delete this {config.label.toLowerCase()}? This action cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={() => setDeleteConfirm(null)}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-600 dark:text-slate-300"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            className="rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
}
