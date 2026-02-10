import { useUsers } from '../Hooks/useUsers';
import UserCard from './UserCard';
import Pagination from './Pagination';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

const UserList = () => {
  const { 
    users, 
    loading, 
    error, 
    currentPage, 
    totalPages, 
    goToPage,
    refetch 
  } = useUsers(1);

  // Loading state
  if (loading) {
    return <LoadingSpinner />;
  }

  // Error state
  if (error) {
    return <ErrorMessage message={error} onRetry={refetch} />;
  }

  // Empty state
  if (users.length === 0) {
    return (
      <div className="empty-state">
        <p>No users found.</p>
      </div>
    );
  }

  // Success state
  return (
    <div className="user-list-container">
      <h2>Users Directory</h2>
      
      <div className="users-grid">
        {users.map(user => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
      
      <Pagination 
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
      />
    </div>
  );
};

export default UserList;