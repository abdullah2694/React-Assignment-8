import React, { useEffect, useState } from 'react';
import axios from 'axios';
import styles from './UserTable.module.css';
import { FaEdit, FaTrash } from 'react-icons/fa';

const API_URL = 'http://localhost:3001/users';

const UserTable = () => {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '',
    companyName: '', companyTitle: '', role: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(API_URL);
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({
      firstName: '', lastName: '', email: '', phone: '',
      address: '', city: '', state: '',
      companyName: '', companyTitle: '', role: ''
    });
    setIsEditing(false);
    setEditId(null);
  };

  const handleAdd = async () => {
    try {
      const newUser = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        image: "https://via.placeholder.com/64",
        address: {
          address: formData.address,
          city: formData.city,
          state: formData.state,
          country: "Pakistan"
        },
        company: {
          name: formData.companyName,
          title: formData.companyTitle
        },
        role: formData.role
      };
      await axios.post(API_URL, newUser);
      fetchUsers();
      resetForm();
    } catch (err) {
      console.error("Error adding user", err);
    }
  };

  const handleEdit = async () => {
    try {
      const updatedUser = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        image: "https://via.placeholder.com/64",
        address: {
          address: formData.address,
          city: formData.city,
          state: formData.state,
          country: "Pakistan"
        },
        company: {
          name: formData.companyName,
          title: formData.companyTitle
        },
        role: formData.role
      };
      await axios.put(`${API_URL}/${editId}`, updatedUser);
      fetchUsers();
      resetForm();
    } catch (err) {
      console.error("Error updating user", err);
    }
  };

  const handleEditClick = (user) => {
    setIsEditing(true);
    setEditId(user.id);
    setFormData({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      address: user.address.address,
      city: user.address.city,
      state: user.address.state,
      companyName: user.company.name,
      companyTitle: user.company.title,
      role: user.role
    });
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchUsers();
    } catch (err) {
      console.error("Error deleting user", err);
    }
  };

  return (
    <div className={styles.wrapper}>
      <h2>Manage <strong>Users</strong></h2>

      <div className={styles.form}>
        <input name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} />
        <input name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} />
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
        <input name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
        <input name="city" placeholder="City" value={formData.city} onChange={handleChange} />
        <input name="state" placeholder="State" value={formData.state} onChange={handleChange} />
        <input name="companyName" placeholder="Company Name" value={formData.companyName} onChange={handleChange} />
        <input name="companyTitle" placeholder="Company Title" value={formData.companyTitle} onChange={handleChange} />
        <input name="role" placeholder="Role" value={formData.role} onChange={handleChange} />
        {isEditing ? (
          <button onClick={handleEdit}>Update</button>
        ) : (
          <button onClick={handleAdd}>Add</button>
        )}
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Company</th>
            <th>Address</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td><img src={user.image} alt={user.firstName} width="50" /></td>
              <td>{user.firstName} {user.lastName}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.company?.name} - {user.company?.title}</td>
              <td>{user.address?.address}, {user.address?.city}, {user.address?.state}</td>
              <td>{user.role}</td>
              <td>
                <FaEdit className={styles.icon} onClick={() => handleEditClick(user)} />
                <FaTrash className={styles.icon} onClick={() => handleDelete(user.id)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
