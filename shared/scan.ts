export type ScanSeverity = 'high' | 'medium' | 'low' | 'info';
export type ScanFindingStatus = 'pass' | 'warn' | 'fail';

export interface ScanFinding {
  id: string;
  title: string;
  severity: ScanSeverity;
  status: ScanFindingStatus;
  detail: string;
}

export interface ScanResult {
  target: string;
  finalStatus: number;
  score: number;
  grade: 'A' | 'B' | 'C' | 'D';
  findings: ScanFinding[];
  checkedAt: string;
}

export interface ScanApiResponse {
  success: boolean;
  ok?: boolean;
  message: string;
  result?: ScanResult;
}

export const SCAN_URL_MAX_LENGTH = 300;

/**
 * 사용자 입력을 점검 가능한 절대 URL로 정규화합니다.
 * 호스트 허용 여부(SSRF 방어)는 Worker 측에서 한 번 더 검증합니다.
 */
export function normalizeScanTarget(
  raw: unknown,
): { ok: true; url: string } | { ok: false; message: string } {
  if (typeof raw !== 'string') {
    return { ok: false, message: '점검할 URL을 문자열로 입력해 주세요.' };
  }

  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, message: '점검할 도메인 또는 URL을 입력해 주세요.' };
  }
  if (trimmed.length > SCAN_URL_MAX_LENGTH) {
    return {
      ok: false,
      message: `URL은 ${SCAN_URL_MAX_LENGTH}자 이내로 입력해 주세요.`,
    };
  }

  const withProtocol = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(withProtocol);
  } catch {
    return { ok: false, message: '올바른 도메인 또는 URL 형식이 아닙니다.' };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { ok: false, message: 'http 또는 https URL만 점검할 수 있습니다.' };
  }
  if (parsed.username || parsed.password) {
    return { ok: false, message: '사용자 정보가 포함된 URL은 점검할 수 없습니다.' };
  }
  if (!parsed.hostname.includes('.') && !parsed.hostname.includes(':')) {
    return { ok: false, message: '공개 도메인 형식의 주소를 입력해 주세요.' };
  }

  parsed.hash = '';
  return { ok: true, url: parsed.toString() };
}
