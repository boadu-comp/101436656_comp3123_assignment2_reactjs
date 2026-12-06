const configuredBackendUrl = import.meta.env.VITE_BACKEND_URL;

export const BACKEND_URL = (
  configuredBackendUrl || 'http://localhost:3000'
).replace(/\/+$/, '');

export const API_BASE_URL = `${BACKEND_URL}/api/v1`;

export function getProfilePictureUrl(picturePath) {
  if (
    typeof picturePath !== 'string' ||
    !picturePath.trim()
  ) {
    return null;
  }

  // Cloudinary HTTPS URL.
  if (picturePath.startsWith('https://')) {
    return picturePath;
  }

  // Legacy images hosted by the Express backend.
  if (picturePath.startsWith('/uploads/employee-profiles/')) {
    return `${BACKEND_URL}${picturePath}`;
  }

  return null;
}
