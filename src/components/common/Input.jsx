
import React from 'react';

const Input = ({ label, type = 'text', name, value, onChange, placeholder, ...props }) => {
    return (
        <div className="input-group">
            {label && <label htmlFor={name}>{label}</label>}
            <input
                type={type}
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="form-control"
                {...props}
            />
        </div>
    );
};

export default Input;
