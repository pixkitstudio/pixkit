/**
 * PRIVACY SANITIZER & EVENT ALLOWLIST
 * Guarantees strict PII, path, project-name, and automatic web-fingerprint stripping.
 */

import type { AnalyticsEventName, AnalyticsEventPayload, AnalyticsPrimitive } from './types';

export const ALLOWED_ANALYTICS_EVENTS: ReadonlySet<AnalyticsEventName> = new Set<AnalyticsEventName>([
  'app_launched',
  'app_closed',
  'app_session_started',
  'app_session_ended',
  'app_updated',
  'project_created',
  'project_opened',
  'project_saved',
  'project_exported',
  'tool_opened',
  'tool_used',
  'feature_used',
  'settings_opened',
  'analytics_consent_changed',
]);

/**
 * Strips automatic browser/DOM/device properties that PostHog JS SDK attaches by default.
 */
export const POSTHOG_PROPERTY_DENYLIST: readonly string[] = [
  '$current_url',
  '$host',
  '$pathname',
  '$referrer',
  '$referring_domain',
  '$initial_current_url',
  '$initial_referrer',
  '$initial_referring_domain',
  '$raw_user_agent',
  '$title',
  '$screen_width',
  '$screen_height',
  '$viewport_width',
  '$viewport_height',
  '$device_id',
  '$window_id',
  '$session_entry_url',
  '$session_entry_host',
  '$session_entry_pathname',
  '$session_entry_referrer',
  '$session_entry_referring_domain',
  '$ip',
  '$el_text',
  '$elements',
  '$elements_chain',
  '$timezone',
  '$timezone_offset',
  '$browser_language',
  '$browser_language_prefix',
  '$browser',
  '$browser_version',
  '$device_type',
  '$os_version',
];

const POSTHOG_DENYLIST_SET: ReadonlySet<string> = new Set(POSTHOG_PROPERTY_DENYLIST);

/**
 * PostHog JS injects `token` and `distinct_id` into `CaptureResult.properties`
 * right before `before_send`. Stripping `token` would drop all network requests.
 */
const POSTHOG_REQUIRED_WIRE_KEYS: ReadonlySet<string> = new Set(['token', 'distinct_id']);

const DISALLOWED_KEY_PATTERN =
  /(?:^|_)(?:path|file|filename|filepath|dir|folder|email|user|username|account|ip|mac|serial|hostname|device|url|uri|host|text|content|input|key|title|prompt|canvas|image|pixel|buffer|token|secret|password|project_name|sprite_name)(?:$|_)/i;

const FILE_PATH_VALUE_PATTERN =
  /(?:[a-zA-Z]:\\|\\\\|\/Users\/|\/home\/|file:\/\/|\.(?:pxk|png|gif|apng|ase|aseprite|svg|gltf|obj|tmj|tmx|ldtk)\b)/i;

const EMAIL_VALUE_PATTERN = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;

const MAX_STRING_LENGTH = 64;
const MAX_STACK_LINES = 8;
const MAX_STACK_LENGTH = 900;

export function isAllowedAnalyticsEventName(eventName: string): eventName is AnalyticsEventName {
  return ALLOWED_ANALYTICS_EVENTS.has(eventName as AnalyticsEventName);
}

/**
 * Redacts local filesystem paths, local URLs, emails, project filenames, and quoted names
 * from diagnostic messages and stack traces before error tracking transmission.
 */
export function scrubSensitiveText(input: string, maxLength = 180): string {
  const collapsed = input.replace(/[\r\n\t]+/g, ' ').trim();
  if (!collapsed) return 'Unknown error';

  const scrubbed = collapsed
    .replace(/file:\/\/[^\s"'()<>]+/gi, '<path>')
    .replace(/[a-zA-Z]:\\[^\s"'()<>]+/g, '<path>')
    .replace(/\\\\[^\s"'()<>]+/g, '<path>')
    .replace(/\/(?:Users|home)\/[^\s"'()<>]+/gi, '<path>')
    .replace(/https?:\/\/(?:localhost|127\.0\.0\.1|tauri\.localhost)(?::\d+)?/gi, '<app>')
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '<email>')
    .replace(/[\w.-]+\.(?:pxk|png|gif|apng|ase|aseprite|svg|gltf|obj|tmj|tmx|ldtk|gpl|pal|hex)\b/gi, '<file>')
    .replace(/"[^"\n]{1,120}"/g, '"<redacted>"');

  return scrubbed.length > maxLength ? `${scrubbed.slice(0, Math.max(1, maxLength - 3))}...` : scrubbed;
}

export function sanitizeStackTrace(rawStack: string | undefined): string | undefined {
  if (!rawStack) return undefined;
  const lines = rawStack
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .slice(0, MAX_STACK_LINES)
    .map((line) => scrubSensitiveText(line, 140));

  if (lines.length === 0) return undefined;
  const joined = lines.join('\n');
  return joined.length > MAX_STACK_LENGTH ? joined.slice(0, MAX_STACK_LENGTH) : joined;
}

function isPlainRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

function sanitizeStackFrame(rawFrame: unknown): Record<string, unknown> | null {
  if (!isPlainRecord(rawFrame)) return null;
  const cleanFrame: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(rawFrame)) {
    if (k === 'context_line' || k === 'pre_context' || k === 'post_context' || k === 'vars') {
      continue;
    }
    if (typeof v === 'string') {
      cleanFrame[k] = scrubSensitiveText(v, 140);
    } else if (typeof v === 'number' || typeof v === 'boolean') {
      cleanFrame[k] = v;
    }
  }
  return cleanFrame;
}

export function sanitizeExceptionList(rawList: unknown): unknown {
  if (!Array.isArray(rawList)) return rawList;
  return rawList.slice(0, 4).map((entry) => {
    if (!isPlainRecord(entry)) return entry;
    const cleanEntry: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(entry)) {
      if (key === 'value' && typeof val === 'string') {
        cleanEntry[key] = scrubSensitiveText(val, 180);
      } else if (key === 'type' && typeof val === 'string') {
        cleanEntry[key] = scrubSensitiveText(val, 64);
      } else if (key === 'stacktrace' && isPlainRecord(val)) {
        const frames = Array.isArray(val['frames'])
          ? val['frames']
              .slice(-MAX_STACK_LINES)
              .map(sanitizeStackFrame)
              .filter((f): f is Record<string, unknown> => f !== null)
          : undefined;
        cleanEntry[key] = {
          ...val,
          ...(frames ? { frames } : {}),
        };
      } else {
        cleanEntry[key] = val;
      }
    }
    return cleanEntry;
  });
}

function sanitizeStringValue(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (FILE_PATH_VALUE_PATTERN.test(trimmed)) return null;
  if (EMAIL_VALUE_PATTERN.test(trimmed)) return null;
  return trimmed.length > MAX_STRING_LENGTH ? trimmed.slice(0, MAX_STRING_LENGTH) : trimmed;
}

function isPrimitive(value: unknown): value is AnalyticsPrimitive {
  return (
    typeof value === 'string' ||
    (typeof value === 'number' && Number.isFinite(value)) ||
    typeof value === 'boolean'
  );
}

export function sanitizeAnalyticsProperties(raw: object): AnalyticsEventPayload {
  const sanitized: AnalyticsEventPayload = {};

  for (const [key, value] of Object.entries(raw)) {
    if (!key || key.startsWith('$') || DISALLOWED_KEY_PATTERN.test(key)) {
      continue;
    }
    if (!isPrimitive(value)) {
      continue;
    }
    if (typeof value === 'string') {
      const safeStr = sanitizeStringValue(value);
      if (safeStr !== null) {
        sanitized[key] = safeStr;
      }
      continue;
    }
    sanitized[key] = value;
  }

  return sanitized;
}

export interface SanitizableCaptureResult<TProps extends Record<string, unknown> = Record<string, unknown>> {
  event: string;
  properties: TProps;
}

/**
 * PostHog `before_send` filter: final defense-in-depth gate before network dispatch.
 */
export function sanitizePostHogCaptureResult<T extends SanitizableCaptureResult>(
  result: T,
): T | null {
  const isException = result.event === '$exception';
  if (!isAllowedAnalyticsEventName(result.event) && !isException) {
    return null;
  }

  const nextProps: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(result.properties ?? {})) {
    if (POSTHOG_DENYLIST_SET.has(key)) {
      continue;
    }
    if (POSTHOG_REQUIRED_WIRE_KEYS.has(key)) {
      nextProps[key] = value;
      continue;
    }
    if (!key.startsWith('$') && DISALLOWED_KEY_PATTERN.test(key)) {
      continue;
    }
    if (isException && key === '$exception_list') {
      nextProps[key] = sanitizeExceptionList(value);
      continue;
    }
    if (typeof value === 'string') {
      if (FILE_PATH_VALUE_PATTERN.test(value) || EMAIL_VALUE_PATTERN.test(value)) {
        continue;
      }
    }
    nextProps[key] = value;
  }

  nextProps['$process_person_profile'] = false;

  return {
    ...result,
    properties: nextProps as T['properties'],
  };
}
