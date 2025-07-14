// Configuration for the Waste Reduction System API
export const API_CONFIG = {
  // Use environment variable or default to localhost
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  timeout: 10000, // 10 seconds
  headers: {
    'Content-Type': 'application/json',
  },
};

// Helper function to construct API URLs
export function getApiUrl(path: string): string {
  return `${API_CONFIG.baseUrl}${path}`;
} 