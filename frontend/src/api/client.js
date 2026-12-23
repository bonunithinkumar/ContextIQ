const API_BASE = '/api';

/**
 * Upload documents to the backend.
 * @param {File[]} files - Array of File objects
 * @returns {Promise<{message: string, documents_indexed: number}>}
 */
export async function uploadDocuments(files) {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append('files', file);
  });

  try {
    const res = await fetch(`${API_BASE}/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || `Upload failed (${res.status})`);
    }

    return await res.json();
  } catch (err) {
    return { error: err.message || 'Upload failed' };
  }
}

/**
 * Fetch the list of indexed documents.
 * @returns {Promise<{documents: string[]}>}
 */
export async function fetchDocuments() {
  try {
    const res = await fetch(`${API_BASE}/documents`);

    if (!res.ok) {
      throw new Error(`Failed to fetch documents (${res.status})`);
    }

    return await res.json();
  } catch (err) {
    return { error: err.message, documents: [] };
  }
}

/**
 * Send a chat message and get an AI response.
 * @param {string} query - The user's question
 * @returns {Promise<{answer: string, context: object[], processing_time: number}>}
 */
export async function sendChatMessage(query) {
  try {
    const res = await fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || `Chat request failed (${res.status})`);
    }

    return await res.json();
  } catch (err) {
    return { error: err.message || 'Chat request failed' };
  }
}
