import { useState } from 'react';
import type { FieldConfig, ResourceConfig } from '../../config/resources';
import { RefSelect } from '../ui/RefSelect';

interface ResourceFormProps {
  config: ResourceConfig;
  initialData?: Record<string, unknown>;
  onSubmit: (data: Record<string, unknown>) => Promise<void>;
  onCancel: () => void;
  isEdit?: boolean;
}

function toInputValue(value: unknown, type: string): string {
  if (value === null || value === undefined) return '';
  if (type === 'boolean') return value ? 'true' : 'false';
  if (type === 'json') return typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value);
  if (type === 'datetime' && value) {
    const d = new Date(String(value));
    if (!isNaN(d.getTime())) return d.toISOString().slice(0, 16);
  }
  if (type === 'date' && value) return String(value).slice(0, 10);
  if (type === 'time' && value) return String(value).slice(0, 5);
  return String(value);
}

function parseValue(raw: string, field: FieldConfig): unknown {
  if (field.type === 'boolean') return raw === 'true';
  if (field.type === 'number') return raw === '' ? undefined : Number(raw);
  if (field.type === 'json') {
    if (!raw.trim()) return {};
    return JSON.parse(raw);
  }
  if (field.type === 'datetime' && raw) return new Date(raw).toISOString();
  if (field.type === 'date' && raw) return new Date(raw).toISOString();
  return raw || undefined;
}

export function ResourceForm({
  config,
  initialData = {},
  onSubmit,
  onCancel,
  isEdit,
}: ResourceFormProps) {
  const fields = config.fields.filter((f) => !f.hideInForm);
  const [formData, setFormData] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      fields.map((f) => [f.key, toInputValue(initialData[f.key], f.type)])
    )
  );
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    fields.forEach((f) => {
      if (f.required && !formData[f.key]?.trim() && f.type !== 'boolean') {
        newErrors[f.key] = `${f.label} is required`;
      }
    });
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const payload: Record<string, unknown> = {};
      fields.forEach((f) => {
        if (isEdit && f.type === 'password' && !formData[f.key]) return;
        const val = parseValue(formData[f.key] ?? '', f);
        if (val !== undefined) payload[f.key] = val;
      });
      await onSubmit(payload);
    } catch (err) {
      if (err instanceof SyntaxError) {
        setErrors({ permissions: 'Invalid JSON format' });
      } else if (err instanceof Error) {
        setErrors({ _form: err.message });
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white';

  const renderField = (field: FieldConfig) => {
    if (field.type === 'textarea' || field.type === 'json') {
      return (
        <textarea
          value={formData[field.key] ?? ''}
          onChange={(e) => handleChange(field.key, e.target.value)}
          rows={field.type === 'json' ? 4 : 3}
          placeholder={field.placeholder}
          className={inputClass}
        />
      );
    }

    if (field.type === 'boolean') {
      return (
        <select
          value={formData[field.key] ?? 'true'}
          onChange={(e) => handleChange(field.key, e.target.value)}
          className={inputClass}
        >
          <option value="true">Yes</option>
          <option value="false">No</option>
        </select>
      );
    }

    if (field.type === 'select' && field.options) {
      return (
        <select
          value={formData[field.key] ?? ''}
          onChange={(e) => handleChange(field.key, e.target.value)}
          className={inputClass}
        >
          <option value="">Select...</option>
          {field.options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      );
    }

    if (field.refResource) {
      return (
        <RefSelect
          refResource={field.refResource}
          value={formData[field.key] ?? ''}
          onChange={(v) => handleChange(field.key, v)}
          required={field.required}
          className={inputClass}
        />
      );
    }

    const inputType =
      field.type === 'password'
        ? 'password'
        : field.type === 'email'
          ? 'email'
          : field.type === 'number'
            ? 'number'
            : field.type === 'date'
              ? 'date'
              : field.type === 'datetime'
                ? 'datetime-local'
                : field.type === 'time'
                  ? 'time'
                  : 'text';

    return (
      <input
        type={inputType}
        value={formData[field.key] ?? ''}
        onChange={(e) => handleChange(field.key, e.target.value)}
        placeholder={field.placeholder ?? ''}
        className={inputClass}
      />
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errors._form && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
          {errors._form}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div
            key={field.key}
            className={field.type === 'textarea' || field.type === 'json' ? 'sm:col-span-2' : ''}
          >
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
              {field.label}
              {field.required && <span className="ml-1 text-red-500">*</span>}
            </label>
            {renderField(field)}
            {errors[field.key] && (
              <p className="mt-1 text-xs text-red-500">{errors[field.key]}</p>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-end gap-3 border-t border-slate-200 pt-4 dark:border-slate-700">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? 'Saving...' : isEdit ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  );
}
