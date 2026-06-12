import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { getResourceByKey } from '../config/resources';

export interface RefOption {
  value: string;
  label: string;
}

function getLabel(item: Record<string, unknown>): string {
  if (item.name) return String(item.name);
  if (item.title) return String(item.title);
  if (item.email) return String(item.email);
  if (item.first_name || item.last_name)
    return `${item.first_name ?? ''} ${item.last_name ?? ''}`.trim();
  if (item.message) return String(item.message).slice(0, 50);
  if (item.label) return String(item.label);
  return String(item.id ?? '');
}

export function useRefOptions(refResource?: string) {
  const [options, setOptions] = useState<RefOption[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!refResource) return;
    const resource = getResourceByKey(refResource);
    if (!resource) return;

    setLoading(true);
    api
      .getAll<Record<string, unknown>>(resource.endpoint)
      .then((items) =>
        setOptions(
          items.map((item) => ({
            value: String(item.id),
            label: getLabel(item),
          }))
        )
      )
      .catch(() => setOptions([]))
      .finally(() => setLoading(false));
  }, [refResource]);

  return { options, loading };
}
