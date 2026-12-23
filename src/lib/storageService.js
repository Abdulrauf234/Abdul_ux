import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage, isFirebaseConfigured, auth } from './firebase';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/svg+xml',
]);

const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB

export function validateImageFile(file) {
  if (!file) {
    return { valid: false, error: 'No file selected.' };
  }
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return {
      valid: false,
      error: 'Unsupported format. Please upload JPG, PNG, WebP, or SVG.',
    };
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      valid: false,
      error: 'File exceeds the 2 MB size limit. Please compress or resize it.',
    };
  }
  return { valid: true, error: null };
}

function sanitizeFileName(name) {
  return (name || 'upload')
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 64);
}

/**
 * Safely uploads an image to Firebase Storage (when configured & authenticated)
 * or encodes a validated preview data URL in Local Preview Mode.
 */
export async function uploadPortfolioImage(file, folder = 'projects') {
  const check = validateImageFile(file);
  if (!check.valid) {
    throw new Error(check.error);
  }

  if (isFirebaseConfigured) {
    if (!auth?.currentUser) {
      throw new Error('Authentication required to upload files.');
    }
    const safeFolder = folder.replace(/[^a-z0-9_-]/gi, '') || 'media';
    const cleanName = sanitizeFileName(file.name);
    const storagePath = `portfolio-media/${safeFolder}/${Date.now()}-${cleanName}`;
    const storageRef = ref(storage, storagePath);

    await uploadBytes(storageRef, file, {
      contentType: file.type,
      customMetadata: {
        uploadedBy: auth.currentUser.email || auth.currentUser.uid,
      },
    });

    return await getDownloadURL(storageRef);
  }

  // Local Preview Mode fallback
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read local image file.'));
    reader.readAsDataURL(file);
  });
}
