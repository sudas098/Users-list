import { useState, useEffect } from 'react';
import { fetchUsers } from '../Services/api';

export const useUsers = (initialPage = 1) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    const loadUsers = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const data = await fetchUsers(currentPage, 5);
        setUsers(data.users);
        setTotalPages(data.totalPages);
      } catch (err) {
        setError(err.message || 'Failed to fetch users');
        setUsers([]);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, [currentPage]);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const refetch = () => {
    setCurrentPage(1);
  };

  return {
    users,
    loading,
    error,
    currentPage,
    totalPages,
    goToPage,
    refetch
  };
};