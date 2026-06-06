// Dynamic API URL configuration
export const getApiUrl = (): string => {
  if (typeof window !== 'undefined') {
    // Client-side: use environment variable
    return process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
  }
  // Server-side: use environment variable
  return process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
};

export const getFrontendUrl = (): string => {
  if (typeof window !== 'undefined') {
    return process.env.NEXT_PUBLIC_FRONTEND_URL || 'http://localhost:9002';
  }
  return process.env.NEXT_PUBLIC_FRONTEND_URL || 'http://localhost:9002';
};
