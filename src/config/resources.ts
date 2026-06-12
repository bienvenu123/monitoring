import {
  School,
  Building2,
  DoorOpen,
  Cpu,
  HeartPulse,
  Wrench,
  Users,
  Shield,
  KeyRound,
  Bell,
  AlertTriangle,
  FileText,
  Zap,
  DollarSign,
  Calendar,
  Settings2,
  Activity,
  ClipboardList,
  Gauge,
  BarChart3,
  type LucideIcon,
} from 'lucide-react';

export type FieldType =
  | 'text'
  | 'number'
  | 'email'
  | 'password'
  | 'textarea'
  | 'boolean'
  | 'select'
  | 'date'
  | 'datetime'
  | 'time'
  | 'json';

export interface FieldConfig {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: { value: string; label: string }[];
  placeholder?: string;
  hideInTable?: boolean;
  hideInForm?: boolean;
  refResource?: string;
}

export interface FilterConfig {
  key: string;
  label: string;
  type: 'text' | 'select' | 'boolean';
  options?: { value: string; label: string }[];
}

export interface ResourceConfig {
  key: string;
  label: string;
  labelPlural: string;
  endpoint: string;
  icon: LucideIcon;
  group: string;
  fields: FieldConfig[];
  columns: string[];
  filters?: FilterConfig[];
}

const BOOL_OPTS = [
  { value: 'true', label: 'Yes' },
  { value: 'false', label: 'No' },
];

export const RESOURCE_GROUPS = [
  { key: 'infrastructure', label: 'Infrastructure' },
  { key: 'devices', label: 'Devices & IoT' },
  { key: 'monitoring', label: 'Monitoring & Logs' },
  { key: 'automation', label: 'Automation' },
  { key: 'energy', label: 'Energy' },
  { key: 'users', label: 'Users & Security' },
  { key: 'reports', label: 'Reports & Alerts' },
];

export const RESOURCES: ResourceConfig[] = [
  {
    key: 'schools',
    label: 'School',
    labelPlural: 'Schools',
    endpoint: '/api/schools',
    icon: School,
    group: 'infrastructure',
    columns: ['name', 'city', 'country', 'contact_email', 'is_active'],
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'country', label: 'Country', type: 'text' },
      { key: 'city', label: 'City', type: 'text' },
      { key: 'address', label: 'Address', type: 'textarea' },
      { key: 'contact_email', label: 'Contact Email', type: 'email' },
      { key: 'contact_phone', label: 'Contact Phone', type: 'text' },
      { key: 'timezone', label: 'Timezone', type: 'text' },
      { key: 'is_active', label: 'Active', type: 'boolean' },
    ],
  },
  {
    key: 'buildings',
    label: 'Building',
    labelPlural: 'Buildings',
    endpoint: '/api/buildings',
    icon: Building2,
    group: 'infrastructure',
    columns: ['name', 'school_id', 'floor_count', 'description'],
    filters: [{ key: 'school_id', label: 'School ID', type: 'text' }],
    fields: [
      { key: 'school_id', label: 'School', type: 'text', required: true, refResource: 'schools' },
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'floor_count', label: 'Floor Count', type: 'number', required: true },
      { key: 'description', label: 'Description', type: 'textarea' },
    ],
  },
  {
    key: 'classrooms',
    label: 'Classroom',
    labelPlural: 'Classrooms',
    endpoint: '/api/classrooms',
    icon: DoorOpen,
    group: 'infrastructure',
    columns: ['name', 'building_id', 'floor', 'capacity', 'room_type', 'is_active'],
    filters: [{ key: 'building_id', label: 'Building ID', type: 'text' }],
    fields: [
      { key: 'building_id', label: 'Building', type: 'text', required: true, refResource: 'buildings' },
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'floor', label: 'Floor', type: 'number', required: true },
      { key: 'capacity', label: 'Capacity', type: 'number', required: true },
      { key: 'room_type', label: 'Room Type', type: 'text' },
      { key: 'area_sqm', label: 'Area (sqm)', type: 'number' },
      { key: 'is_active', label: 'Active', type: 'boolean' },
    ],
  },
  {
    key: 'devices',
    label: 'Device',
    labelPlural: 'Devices',
    endpoint: '/api/devices',
    icon: Cpu,
    group: 'devices',
    columns: ['name', 'classroom_id', 'type', 'status', 'power_watts'],
    filters: [
      { key: 'classroom_id', label: 'Classroom ID', type: 'text' },
      {
        key: 'type',
        label: 'Type',
        type: 'select',
        options: [
          { value: 'light', label: 'Light' },
          { value: 'fan', label: 'Fan' },
          { value: 'ac', label: 'AC' },
          { value: 'sensor', label: 'Sensor' },
        ],
      },
      {
        key: 'status',
        label: 'Status',
        type: 'select',
        options: [
          { value: 'on', label: 'On' },
          { value: 'off', label: 'Off' },
          { value: 'error', label: 'Error' },
        ],
      },
    ],
    fields: [
      { key: 'classroom_id', label: 'Classroom', type: 'text', required: true, refResource: 'classrooms' },
      { key: 'name', label: 'Name', type: 'text', required: true },
      {
        key: 'type',
        label: 'Type',
        type: 'select',
        required: true,
        options: [
          { value: 'light', label: 'Light' },
          { value: 'fan', label: 'Fan' },
          { value: 'ac', label: 'AC' },
          { value: 'sensor', label: 'Sensor' },
        ],
      },
      { key: 'brand', label: 'Brand', type: 'text' },
      { key: 'model', label: 'Model', type: 'text' },
      { key: 'serial_number', label: 'Serial Number', type: 'text' },
      { key: 'power_watts', label: 'Power (Watts)', type: 'number', required: true },
      {
        key: 'status',
        label: 'Status',
        type: 'select',
        options: [
          { value: 'on', label: 'On' },
          { value: 'off', label: 'Off' },
          { value: 'error', label: 'Error' },
        ],
      },
      { key: 'installed_at', label: 'Installed At', type: 'datetime' },
    ],
  },
  {
    key: 'device-health-status',
    label: 'Device Health',
    labelPlural: 'Device Health Status',
    endpoint: '/api/device-health-status',
    icon: HeartPulse,
    group: 'devices',
    columns: ['device_id', 'is_online', 'battery_level', 'signal_strength', 'recorded_at'],
    filters: [
      { key: 'device_id', label: 'Device ID', type: 'text' },
      { key: 'is_online', label: 'Online', type: 'boolean', options: BOOL_OPTS },
    ],
    fields: [
      { key: 'device_id', label: 'Device', type: 'text', required: true, refResource: 'devices' },
      { key: 'last_ping', label: 'Last Ping', type: 'datetime', required: true },
      { key: 'signal_strength', label: 'Signal Strength', type: 'number' },
      { key: 'error_code', label: 'Error Code', type: 'text' },
      { key: 'error_message', label: 'Error Message', type: 'textarea' },
      { key: 'is_online', label: 'Online', type: 'boolean', required: true },
      { key: 'battery_level', label: 'Battery Level (%)', type: 'number' },
      { key: 'firmware_version', label: 'Firmware Version', type: 'text' },
      { key: 'recorded_at', label: 'Recorded At', type: 'datetime' },
    ],
  },
  {
    key: 'device-maintenance-logs',
    label: 'Maintenance Log',
    labelPlural: 'Maintenance Logs',
    endpoint: '/api/device-maintenance-logs',
    icon: Wrench,
    group: 'devices',
    columns: ['device_id', 'maintenance_type', 'performed_by', 'cost', 'performed_at'],
    filters: [
      { key: 'device_id', label: 'Device ID', type: 'text' },
      { key: 'performed_by', label: 'Performed By', type: 'text' },
      { key: 'maintenance_type', label: 'Type', type: 'text' },
    ],
    fields: [
      { key: 'device_id', label: 'Device', type: 'text', required: true, refResource: 'devices' },
      { key: 'performed_by', label: 'Performed By', type: 'text', required: true, refResource: 'users' },
      { key: 'maintenance_type', label: 'Maintenance Type', type: 'text', required: true },
      { key: 'description', label: 'Description', type: 'textarea', required: true },
      { key: 'cost', label: 'Cost', type: 'number' },
      { key: 'next_service_date', label: 'Next Service Date', type: 'date' },
      { key: 'performed_at', label: 'Performed At', type: 'datetime', required: true },
    ],
  },
  {
    key: 'occupancy-logs',
    label: 'Occupancy Log',
    labelPlural: 'Occupancy Logs',
    endpoint: '/api/occupancy-logs',
    icon: Users,
    group: 'monitoring',
    columns: ['classroom_id', 'student_count', 'detection_source', 'confidence_score', 'recorded_at'],
    filters: [
      { key: 'classroom_id', label: 'Classroom ID', type: 'text' },
      {
        key: 'detection_source',
        label: 'Source',
        type: 'select',
        options: [
          { value: 'camera', label: 'Camera' },
          { value: 'sensor', label: 'Sensor' },
          { value: 'manual', label: 'Manual' },
        ],
      },
    ],
    fields: [
      { key: 'classroom_id', label: 'Classroom', type: 'text', required: true, refResource: 'classrooms' },
      { key: 'student_count', label: 'Student Count', type: 'number', required: true },
      {
        key: 'detection_source',
        label: 'Detection Source',
        type: 'select',
        required: true,
        options: [
          { value: 'camera', label: 'Camera' },
          { value: 'sensor', label: 'Sensor' },
          { value: 'manual', label: 'Manual' },
        ],
      },
      { key: 'confidence_score', label: 'Confidence Score', type: 'number' },
      { key: 'snapshot_url', label: 'Snapshot URL', type: 'text' },
      { key: 'recorded_at', label: 'Recorded At', type: 'datetime' },
    ],
  },
  {
    key: 'energy-logs',
    label: 'Energy Log',
    labelPlural: 'Energy Logs',
    endpoint: '/api/energy-logs',
    icon: Zap,
    group: 'energy',
    columns: ['device_id', 'kwh_consumed', 'duration_minutes', 'cost_amount', 'recorded_at'],
    filters: [
      { key: 'device_id', label: 'Device ID', type: 'text' },
      { key: 'tariff_id', label: 'Tariff ID', type: 'text' },
    ],
    fields: [
      { key: 'device_id', label: 'Device', type: 'text', required: true, refResource: 'devices' },
      { key: 'kwh_consumed', label: 'kWh Consumed', type: 'number', required: true },
      { key: 'duration_minutes', label: 'Duration (minutes)', type: 'number', required: true },
      { key: 'cost_amount', label: 'Cost Amount', type: 'number' },
      { key: 'tariff_id', label: 'Tariff', type: 'text', refResource: 'energy-tariffs' },
      { key: 'recorded_at', label: 'Recorded At', type: 'datetime' },
    ],
  },
  {
    key: 'device-control-logs',
    label: 'Control Log',
    labelPlural: 'Device Control Logs',
    endpoint: '/api/device-control-logs',
    icon: Settings2,
    group: 'monitoring',
    columns: ['device_id', 'action', 'triggered_by', 'previous_status', 'new_status', 'executed_at'],
    filters: [
      { key: 'device_id', label: 'Device ID', type: 'text' },
      { key: 'action', label: 'Action', type: 'select', options: [
        { value: 'on', label: 'On' }, { value: 'off', label: 'Off' }, { value: 'adjust', label: 'Adjust' },
      ]},
      { key: 'triggered_by', label: 'Triggered By', type: 'select', options: [
        { value: 'rule', label: 'Rule' }, { value: 'manual', label: 'Manual' }, { value: 'schedule', label: 'Schedule' },
      ]},
    ],
    fields: [
      { key: 'device_id', label: 'Device', type: 'text', required: true, refResource: 'devices' },
      { key: 'rule_id', label: 'Rule', type: 'text', refResource: 'automation-rules' },
      {
        key: 'action',
        label: 'Action',
        type: 'select',
        required: true,
        options: [
          { value: 'on', label: 'On' },
          { value: 'off', label: 'Off' },
          { value: 'adjust', label: 'Adjust' },
        ],
      },
      {
        key: 'triggered_by',
        label: 'Triggered By',
        type: 'select',
        required: true,
        options: [
          { value: 'rule', label: 'Rule' },
          { value: 'manual', label: 'Manual' },
          { value: 'schedule', label: 'Schedule' },
        ],
      },
      { key: 'triggered_by_user', label: 'Triggered By User', type: 'text', refResource: 'users' },
      { key: 'previous_status', label: 'Previous Status', type: 'text', required: true },
      { key: 'new_status', label: 'New Status', type: 'text', required: true },
      { key: 'executed_at', label: 'Executed At', type: 'datetime' },
    ],
  },
  {
    key: 'audit-logs',
    label: 'Audit Log',
    labelPlural: 'Audit Logs',
    endpoint: '/api/audit-logs',
    icon: ClipboardList,
    group: 'users',
    columns: ['user_id', 'action', 'entity_type', 'entity_id', 'created_at'],
    filters: [
      { key: 'user_id', label: 'User ID', type: 'text' },
      { key: 'action', label: 'Action', type: 'text' },
      { key: 'entity_type', label: 'Entity Type', type: 'text' },
    ],
    fields: [
      { key: 'user_id', label: 'User', type: 'text', required: true, refResource: 'users' },
      { key: 'action', label: 'Action', type: 'text', required: true },
      { key: 'entity_type', label: 'Entity Type', type: 'text', required: true },
      { key: 'entity_id', label: 'Entity ID', type: 'text' },
      { key: 'old_value', label: 'Old Value', type: 'json' },
      { key: 'new_value', label: 'New Value', type: 'json' },
      { key: 'ip_address', label: 'IP Address', type: 'text' },
      { key: 'user_agent', label: 'User Agent', type: 'text' },
    ],
  },
  {
    key: 'occupancy-thresholds',
    label: 'Occupancy Threshold',
    labelPlural: 'Occupancy Thresholds',
    endpoint: '/api/occupancy-thresholds',
    icon: Gauge,
    group: 'automation',
    columns: ['classroom_id', 'label', 'min_count', 'max_count', 'priority', 'is_active'],
    filters: [
      { key: 'classroom_id', label: 'Classroom ID', type: 'text' },
      { key: 'is_active', label: 'Active', type: 'boolean', options: BOOL_OPTS },
    ],
    fields: [
      { key: 'classroom_id', label: 'Classroom', type: 'text', required: true, refResource: 'classrooms' },
      { key: 'label', label: 'Label', type: 'text', required: true },
      { key: 'min_count', label: 'Min Count', type: 'number', required: true },
      { key: 'max_count', label: 'Max Count', type: 'number', required: true },
      { key: 'priority', label: 'Priority', type: 'number', required: true },
      { key: 'is_active', label: 'Active', type: 'boolean' },
    ],
  },
  {
    key: 'automation-rules',
    label: 'Automation Rule',
    labelPlural: 'Automation Rules',
    endpoint: '/api/automation-rules',
    icon: Settings2,
    group: 'automation',
    columns: ['classroom_id', 'device_type', 'action', 'delay_seconds', 'is_active'],
    filters: [
      { key: 'classroom_id', label: 'Classroom ID', type: 'text' },
      { key: 'is_active', label: 'Active', type: 'boolean', options: BOOL_OPTS },
    ],
    fields: [
      { key: 'classroom_id', label: 'Classroom', type: 'text', required: true, refResource: 'classrooms' },
      { key: 'threshold_id', label: 'Threshold', type: 'text', required: true, refResource: 'occupancy-thresholds' },
      {
        key: 'device_type',
        label: 'Device Type',
        type: 'select',
        required: true,
        options: [
          { value: 'light', label: 'Light' },
          { value: 'fan', label: 'Fan' },
          { value: 'ac', label: 'AC' },
          { value: 'all', label: 'All' },
        ],
      },
      {
        key: 'action',
        label: 'Action',
        type: 'select',
        required: true,
        options: [
          { value: 'on', label: 'On' },
          { value: 'off', label: 'Off' },
          { value: 'adjust', label: 'Adjust' },
        ],
      },
      { key: 'adjust_value', label: 'Adjust Value', type: 'number' },
      { key: 'delay_seconds', label: 'Delay (seconds)', type: 'number', required: true },
      { key: 'is_active', label: 'Active', type: 'boolean' },
    ],
  },
  {
    key: 'energy-tariffs',
    label: 'Energy Tariff',
    labelPlural: 'Energy Tariffs',
    endpoint: '/api/energy-tariffs',
    icon: DollarSign,
    group: 'energy',
    columns: ['name', 'school_id', 'rate_per_kwh', 'currency', 'is_active'],
    filters: [
      { key: 'school_id', label: 'School ID', type: 'text' },
      { key: 'is_active', label: 'Active', type: 'boolean', options: BOOL_OPTS },
    ],
    fields: [
      { key: 'school_id', label: 'School', type: 'text', required: true, refResource: 'schools' },
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'rate_per_kwh', label: 'Rate per kWh', type: 'number', required: true },
      { key: 'currency', label: 'Currency', type: 'text', required: true },
      { key: 'valid_from', label: 'Valid From', type: 'date', required: true },
      { key: 'valid_to', label: 'Valid To', type: 'date' },
      { key: 'is_active', label: 'Active', type: 'boolean' },
    ],
  },
  {
    key: 'schedules',
    label: 'Schedule',
    labelPlural: 'Schedules',
    endpoint: '/api/schedules',
    icon: Calendar,
    group: 'automation',
    columns: ['title', 'classroom_id', 'day_of_week', 'start_time', 'end_time', 'is_active'],
    filters: [
      { key: 'classroom_id', label: 'Classroom ID', type: 'text' },
      { key: 'is_active', label: 'Active', type: 'boolean', options: BOOL_OPTS },
    ],
    fields: [
      { key: 'classroom_id', label: 'Classroom', type: 'text', required: true, refResource: 'classrooms' },
      { key: 'title', label: 'Title', type: 'text', required: true },
      { key: 'day_of_week', label: 'Day of Week (0-6)', type: 'number', required: true },
      { key: 'start_time', label: 'Start Time', type: 'time', required: true },
      { key: 'end_time', label: 'End Time', type: 'time', required: true },
      {
        key: 'recurrence',
        label: 'Recurrence',
        type: 'select',
        required: true,
        options: [
          { value: 'daily', label: 'Daily' },
          { value: 'weekly', label: 'Weekly' },
          { value: 'monthly', label: 'Monthly' },
        ],
      },
      { key: 'pre_condition_mins', label: 'Pre-condition (mins)', type: 'number', required: true },
      { key: 'is_active', label: 'Active', type: 'boolean' },
    ],
  },
  {
    key: 'users',
    label: 'User',
    labelPlural: 'Users',
    endpoint: '/api/users',
    icon: Users,
    group: 'users',
    columns: ['first_name', 'last_name', 'email', 'school_id', 'is_active'],
    filters: [
      { key: 'school_id', label: 'School ID', type: 'text' },
      { key: 'email', label: 'Email', type: 'text' },
      { key: 'is_active', label: 'Active', type: 'boolean', options: BOOL_OPTS },
    ],
    fields: [
      { key: 'school_id', label: 'School', type: 'text', required: true, refResource: 'schools' },
      { key: 'role_id', label: 'Role', type: 'text', required: true, refResource: 'roles' },
      { key: 'first_name', label: 'First Name', type: 'text', required: true },
      { key: 'last_name', label: 'Last Name', type: 'text', required: true },
      { key: 'email', label: 'Email', type: 'email', required: true },
      { key: 'password_hash', label: 'Password', type: 'password', required: true },
      { key: 'phone', label: 'Phone', type: 'text' },
      { key: 'avatar_url', label: 'Avatar URL', type: 'text' },
      { key: 'is_active', label: 'Active', type: 'boolean' },
      { key: 'last_login_at', label: 'Last Login', type: 'datetime', hideInForm: true },
    ],
  },
  {
    key: 'roles',
    label: 'Role',
    labelPlural: 'Roles',
    endpoint: '/api/roles',
    icon: Shield,
    group: 'users',
    columns: ['name', 'description', 'is_system_role'],
    filters: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'is_system_role', label: 'System Role', type: 'boolean', options: BOOL_OPTS },
    ],
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'permissions', label: 'Permissions (JSON)', type: 'json' },
      { key: 'is_system_role', label: 'System Role', type: 'boolean' },
    ],
  },
  {
    key: 'user-sessions',
    label: 'User Session',
    labelPlural: 'User Sessions',
    endpoint: '/api/user-sessions',
    icon: KeyRound,
    group: 'users',
    columns: ['user_id', 'ip_address', 'expires_at', 'revoked', 'created_at'],
    filters: [
      { key: 'user_id', label: 'User ID', type: 'text' },
      { key: 'revoked', label: 'Revoked', type: 'boolean', options: BOOL_OPTS },
    ],
    fields: [
      { key: 'user_id', label: 'User', type: 'text', required: true, refResource: 'users' },
      { key: 'token_hash', label: 'Token Hash', type: 'text', required: true },
      { key: 'ip_address', label: 'IP Address', type: 'text', required: true },
      { key: 'user_agent', label: 'User Agent', type: 'text' },
      { key: 'expires_at', label: 'Expires At', type: 'datetime', required: true },
      { key: 'revoked', label: 'Revoked', type: 'boolean' },
    ],
  },
  {
    key: 'notifications',
    label: 'Notification',
    labelPlural: 'Notifications',
    endpoint: '/api/notifications',
    icon: Bell,
    group: 'reports',
    columns: ['title', 'user_id', 'channel', 'is_read', 'sent_at'],
    filters: [
      { key: 'user_id', label: 'User ID', type: 'text' },
      { key: 'is_read', label: 'Read', type: 'boolean', options: BOOL_OPTS },
    ],
    fields: [
      { key: 'user_id', label: 'User', type: 'text', required: true, refResource: 'users' },
      { key: 'alert_id', label: 'Alert', type: 'text', refResource: 'alerts' },
      {
        key: 'channel',
        label: 'Channel',
        type: 'select',
        required: true,
        options: [
          { value: 'email', label: 'Email' },
          { value: 'sms', label: 'SMS' },
          { value: 'push', label: 'Push' },
        ],
      },
      { key: 'title', label: 'Title', type: 'text', required: true },
      { key: 'body', label: 'Body', type: 'textarea', required: true },
      { key: 'is_read', label: 'Read', type: 'boolean' },
      { key: 'sent_at', label: 'Sent At', type: 'datetime' },
      { key: 'read_at', label: 'Read At', type: 'datetime' },
    ],
  },
  {
    key: 'alerts',
    label: 'Alert',
    labelPlural: 'Alerts',
    endpoint: '/api/alerts',
    icon: AlertTriangle,
    group: 'reports',
    columns: ['type', 'severity', 'message', 'classroom_id', 'resolved'],
    filters: [
      { key: 'severity', label: 'Severity', type: 'select', options: [
        { value: 'low', label: 'Low' }, { value: 'medium', label: 'Medium' },
        { value: 'high', label: 'High' }, { value: 'critical', label: 'Critical' },
      ]},
      { key: 'resolved', label: 'Resolved', type: 'boolean', options: BOOL_OPTS },
    ],
    fields: [
      { key: 'classroom_id', label: 'Classroom', type: 'text', required: true, refResource: 'classrooms' },
      { key: 'device_id', label: 'Device', type: 'text', required: true, refResource: 'devices' },
      {
        key: 'type',
        label: 'Type',
        type: 'select',
        required: true,
        options: [
          { value: 'device_failure', label: 'Device Failure' },
          { value: 'high_usage', label: 'High Usage' },
          { value: 'offline', label: 'Offline' },
          { value: 'anomaly', label: 'Anomaly' },
        ],
      },
      {
        key: 'severity',
        label: 'Severity',
        type: 'select',
        required: true,
        options: [
          { value: 'low', label: 'Low' },
          { value: 'medium', label: 'Medium' },
          { value: 'high', label: 'High' },
          { value: 'critical', label: 'Critical' },
        ],
      },
      { key: 'message', label: 'Message', type: 'textarea', required: true },
      { key: 'resolved', label: 'Resolved', type: 'boolean' },
      { key: 'resolved_by', label: 'Resolved By', type: 'text', refResource: 'users' },
      { key: 'resolved_at', label: 'Resolved At', type: 'datetime' },
    ],
  },
  {
    key: 'reports',
    label: 'Report',
    labelPlural: 'Reports',
    endpoint: '/api/reports',
    icon: FileText,
    group: 'reports',
    columns: ['type', 'school_id', 'total_kwh', 'total_cost_saved', 'period_start', 'period_end'],
    filters: [
      { key: 'school_id', label: 'School ID', type: 'text' },
      {
        key: 'type',
        label: 'Type',
        type: 'select',
        options: [
          { value: 'daily', label: 'Daily' },
          { value: 'weekly', label: 'Weekly' },
          { value: 'monthly', label: 'Monthly' },
          { value: 'custom', label: 'Custom' },
        ],
      },
    ],
    fields: [
      { key: 'school_id', label: 'School', type: 'text', required: true, refResource: 'schools' },
      { key: 'generated_by', label: 'Generated By', type: 'text', required: true, refResource: 'users' },
      {
        key: 'type',
        label: 'Type',
        type: 'select',
        required: true,
        options: [
          { value: 'daily', label: 'Daily' },
          { value: 'weekly', label: 'Weekly' },
          { value: 'monthly', label: 'Monthly' },
          { value: 'custom', label: 'Custom' },
        ],
      },
      { key: 'period_start', label: 'Period Start', type: 'date', required: true },
      { key: 'period_end', label: 'Period End', type: 'date', required: true },
      { key: 'total_kwh', label: 'Total kWh', type: 'number', required: true },
      { key: 'total_cost_saved', label: 'Total Cost Saved', type: 'number', required: true },
      { key: 'file_url', label: 'File URL', type: 'text' },
    ],
  },
];

export const getResourceByKey = (key: string) =>
  RESOURCES.find((r) => r.key === key);

export const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: Activity },
  { key: 'analytics', label: 'Analytics', path: '/dashboard/analytics', icon: BarChart3 },
  ...RESOURCES.map((r) => ({
    key: r.key,
    label: r.labelPlural,
    path: `/dashboard/${r.key}`,
    icon: r.icon,
    group: r.group,
  })),
];
