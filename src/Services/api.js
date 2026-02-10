const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const fetchUsers = async (page = 1, limit = 5) => {
  const response = await fetch(`${API_BASE_URL}/users`);
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  const allUsers = await response.json();
  
  // Manual pagination (JSONPlaceholder doesn't support query params)
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedUsers = allUsers.slice(startIndex, endIndex);
  
  return {
    users: paginatedUsers,
    totalPages: Math.ceil(allUsers.length / limit),
    totalUsers: allUsers.length
  };
};