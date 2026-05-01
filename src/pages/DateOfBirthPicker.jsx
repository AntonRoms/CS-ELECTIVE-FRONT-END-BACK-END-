import React, { useState, useEffect } from 'react';

const DateOfBirthPicker = ({ initialDate, onDateChange }) => {
    // Initialize with empty strings
    const [dob, setDob] = useState({ month: '', day: '', year: '' });

    // NEW: Sync the state when initialDate changes (when data loads from API)
    useEffect(() => {
        if (initialDate) {
            const [year, month, day] = initialDate.split('-');
            setDob({ 
                year, 
                month: parseInt(month).toString(), // Convert '12' to '12'
                day: parseInt(day).toString() 
            });
        }
    }, [initialDate]);

    // ... your existing arrays (years, months, days) ...
    const years = Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i);
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const days = Array.from({ length: 31 }, (_, i) => i + 1);

    const handleChange = (e) => {
        const { name, value } = e.target;
        const newDob = { ...dob, [name]: value };
        setDob(newDob);
        
        if (newDob.month && newDob.day && newDob.year) {
            const formattedMonth = newDob.month.toString().padStart(2, '0');
            const formattedDay = newDob.day.toString().padStart(2, '0');
            const formattedDate = `${newDob.year}-${formattedMonth}-${formattedDay}`;
            onDateChange(formattedDate);
        }
    };

    return (
        <div className="dob-container">
            <select name="year" value={dob.year} onChange={handleChange}>
                <option value="">Year</option>
                {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>

            <select name="month" value={dob.month} onChange={handleChange}>
                <option value="">Month</option>
                {months.map((m, i) => <option key={i + 1} value={i + 1}>{m}</option>)}
            </select>

            <select name="day" value={dob.day} onChange={handleChange}>
                <option value="">Day</option>
                {days.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
        </div>
    );
};

export default DateOfBirthPicker;