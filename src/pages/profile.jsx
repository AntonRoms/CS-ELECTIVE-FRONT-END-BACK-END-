import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import DateOfBirthPicker from './DateOfBirthPicker.jsx';

function Profile() {
    const navigate = useNavigate();
    const [dateTime, setDateTime] = useState(new Date());

    useEffect(() => {
        const fetchUserProfile = async () => {
        const userId = localStorage.getItem("userId");
        if (!userId) return;
    
    try {
        const response = await axios.post("http://localhost/api/users/profile.php", {
            user_id: userId
        });

        if (response.data.success) {
            const userData = response.data.data;
            // This fills all your form inputs at once!
            setFormData({
                firstName: userData.first_name || '',
                lastName: userData.last_name || '',
                gender: userData.gender || '',
                address: userData.address || '',
                email: userData.email || '',
                phone: userData.phone || '',
                dob: userData.dob || ''
            });
        }
            } catch (err) {
        console.error("Error fetching profile:", err);
        }
    };
    fetchUserProfile();
    }, []); 

    useEffect(() => {
        const timer = setInterval(() => setDateTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatDate = (date) => {
        const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
        return date.toLocaleDateString('en-US', options).replace(/,/g, '');
    };

    const formatTime = (date) => {
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
    };

    const handleLogout = async () => {
        try {
            await axios.get('http://localhost/api/auth/logout.php');
            localStorage.clear();
            window.location.href = '/';
        } catch (err) {
            console.error('Logout failed:', err);
            alert("Logout failed. Please try again.");
        }
    };

    const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    gender: '',
    address: '',
    email: '',
    phone: '',
    dob: ''
    });

    const validateForm = () => {
    if (!formData.email.includes('@')) {
        alert("Please enter a valid email address.");
        return false;
    }
    if (formData.firstName.trim() === "" || formData.lastName.trim() === "") {
        alert("First and Last name are required.");
        return false;
    }
    return true;
    };
    
    const handleSubmit = async (e) => {
        console.log("Current Form Data:", formData);
    e.preventDefault(); // Prevents page refresh

    if (!validateForm()) return;

    try {
        const userId = localStorage.getItem("userId");
        console.log("LocalStorage 'userId' value:", userId);
        if (!userId) {
            console.warn("CRITICAL: userId is null. The backend will reject this.");
        }   
        const response = await axios.post("http://localhost/api/users/update_profile.php", {
            ...formData, // Sends all fields at once
            user_id: userId
        });

        if (response.data.success) {
            alert("Profile updated successfully!");
        } else {
            alert("Update failed: " + response.data.message);
        }
    } catch (err) {
        console.error("Submission error:", err);
        alert("Something went wrong. Please check your connection.");
    }
    };

    const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
        ...prev,
        [id]: value
    }));
    };

    const handleHome = async () => {
        navigate ("/home");
    }
    return (
        <>
            <div className="welcome-container">
                <header className="main-header">
                    <div className="header-left">
                        <img src="/images/logo.png" alt="Logo" className="header-logo" />
                        <h1 className="header-title">Dorm Dash</h1>
                    </div>

                    <div className="header-middle2">
                        <span className="date-display">{formatDate(dateTime)}</span>
                        <span className="time-display">{formatTime(dateTime)}</span>
                    </div>

                    <div className="header-right">
                        <button className="profile-section" onClick={handleHome}>
                            <div className="prof-pic-container">
                                <img src="/images/prof_pic.png" alt="Profile" className="prof-pic" />
                            </div>
                            <span className="profile-label"> {formData.username} </span>
                        </button>
                    </div>
                </header>

                <main className="bodyProfile">
                    <div className='details'>
                        <div className='pic'>
                            <img src="/images/prof_pic.png" alt="Profile" className="prof-pic2" />
                        </div>
                        <div className="forms">
                            <form className="form-grid">
                            <div className="field">
                                <label htmlFor="firstName">First Name</label>
                                <input type="text" id="firstName" autoComplete="given-name" value={formData.firstName} onChange={handleInputChange} />
                            </div>
                            <div className="field">
                                <label htmlFor="lastName">Last Name</label>
                                <input type="text" id="lastName" autoComplete="family-name" value={formData.lastName} onChange={handleInputChange}/>
                            </div>
                            <div className="field">
                                <label htmlFor="gender">Gender</label>
                                <input type="text" id="gender" autoComplete="sex" value={formData.gender} onChange={handleInputChange}/>
                            </div>
                            <div className="field">
                                <label htmlFor="address">Address</label>
                                <input type="text" id="address" autoComplete="address" value={formData.address} onChange={handleInputChange}/>
                            </div>
                            <fieldset className="form-group">
                                <legend>Date of Birth</legend>
                                <DateOfBirthPicker 
                                    initialDate={formData.dob} 
                                    onDateChange={(formattedDate) => setFormData({...formData, dob: formattedDate})}/>
                            </fieldset>
                            </form>
                        </div>
                            <form className="bottomform">
                                <div>
                                    <label htmlFor="email">Email</label>
                                    <input type="email" id="email" autoComplete="email" value={formData.email} onChange={handleInputChange}/>
                                </div>
                                <div>
                                    <label htmlFor="phone">Phone Number</label>
                                    <input type="tel" id="phone" autoComplete="tel" value={formData.phone} onChange={handleInputChange}/>
                                </div>
                            </form>
                            <div className="actions">
                                <button className='save-btn' onClick={handleSubmit}>Save Changes</button>
                                <button className='logout-btn' onClick={handleLogout}>Log-out</button>
                            </div>
                    </div>
                </main>
            </div>
        </>
    );
}

export default Profile;