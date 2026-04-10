import { PistonExecuteResponse } from '@/types';

export async function executeCode(
  language: string,
  code: string,
  stdin: string = ''
): Promise<PistonExecuteResponse> {
  // Execute through same-origin Next API route to avoid browser CORS issues
  // when Piston is hosted locally on a different port.
  const response = await fetch(`/api/code-execute`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      language,
      stdin,
      code,
    }),
  });

  if (!response.ok) {
    let detail = '';
    try {
      const txt = await response.text();
      detail = txt ? ` - ${txt}` : '';
    } catch {
      // ignore
    }
    throw new Error(`Piston execution failed: ${response.status} ${response.statusText}${detail}`);
  }

  return response.json();
}

export function getSupportedLanguages() {
  // Generic fallback list for UI; backend route enforces actual runtime availability.
  return ['python', 'javascript', 'typescript', 'java', 'cpp', 'c'];
}
