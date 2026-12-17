import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import UserDataFetcher from './UserDataFetcher';

export default function App() {

  const mockupUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '123-456-7890' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '987-654-3210' },
    { id: 3, name: 'Alice Johnson', email: 'alice@example.com', phone: '555-555-5555' }
  ];
  
  const [selectedUser, setSelectedUser] = useState(1);

  return (
    <div>
      <h1>User Data Fetcher</h1>
      <label>
        Select User:
        <select value={selectedUser} onChange={(e) => setSelectedUser(parseInt(e.target.value))}>
          {mockupUsers.map(user => (
           <option key={user.id} value={user.id}>{user.name}</option>
          ))}
        </select>
      </label>
      <UserDataFetcher userId={selectedUser} />
    </div>
  );
}

