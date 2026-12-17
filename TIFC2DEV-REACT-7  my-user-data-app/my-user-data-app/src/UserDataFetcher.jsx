import { useState, useEffect } from 'react';
const mockupUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '123-456-7890' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '987-654-3210' },
    { id: 3, name: 'Alice Johnson', email: 'alice@example.com', phone: '555-555-5555' }
  ];

  function UserDataFetcher({ userId }) {
    const [userData, setUserData] = useState(null);
  
    useEffect(() => {
      const fetchUserData = () => {
        console.log('fetch new user ' + userId);
        const user = mockupUsers.find(user => user.id === userId);
        setUserData(user);
      };
  
      fetchUserData();
  
      // Cleanup function
      return () => {
        console.log('cleanup function');
        setUserData(null); // Reset user data when component unmounts
      };
    }, [userId]); // Dependency array with 'userId'
  
    return (
      <div>
        {userData ? (
          <>
            <h2>User Details</h2>
            <p>Name: {userData.name}</p>
            <p>Email: {userData.email}</p>
            <p>Phone: {userData.phone}</p>
          </>
        ) : (
          <p>Loading user data...</p>
       )}
      </div>
    );
  }

  export default UserDataFetcher;
  