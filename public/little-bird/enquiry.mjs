export async function sendEnquiry(fields) {
  const endpoint = '/enquiry-received/';
  const schema = await fetch('/enquiry-forms.html', { cache: 'no-store', signal: AbortSignal.timeout(10000) });
  const parser = new DOMParser();
  const document = parser.parseFromString(await schema.text(), 'text/html');
  if (!schema.ok || !document.querySelector('input[name="form-name"][value="tf-enquiry"]')) {
    throw new Error('Form capture is unavailable.');
  }
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ ...fields, 'form-name': 'tf-enquiry' }),
    signal: AbortSignal.timeout(16000),
  });
  const receipt = parser.parseFromString(await response.text(), 'text/html');
  if (!response.ok || !receipt.querySelector('meta[name="tf-form-receipt"]')) throw new Error('Receipt unavailable.');
}
