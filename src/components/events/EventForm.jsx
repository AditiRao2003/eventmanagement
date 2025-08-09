import React, { useState, useEffect } from 'react';
import Input from '../common/Input';
import Select from '../common/Select';
import ToggleSwitch from '../common/ToggleSwitch';
import Button from '../common/Button';
import { eventTypes } from '../../utils/constants';

const EventForm = ({ initialData = {}, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    type: 'Workshop',
    status: 'Active',
    banner: null
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData.id) {
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        date: initialData.date ? new Date(initialData.date).toISOString().slice(0, 16) : '',
        type: initialData.type || 'Workshop',
        status: initialData.status || 'Active',
        banner: initialData.banner || null
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          banner: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleToggle = (e) => {
    setFormData({
      ...formData,
      status: e.target.checked ? 'Active' : 'Cancelled'
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.date) newErrors.date = 'Date is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    const eventToSubmit = {
      ...formData,
      date: new Date(formData.date).toISOString()
    };
    
    onSubmit(eventToSubmit);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Event Title"
        name="title"
        value={formData.title}
        onChange={handleChange}
        error={errors.title}
      />
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded-md min-h-[150px] ${
            errors.description ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-600">{errors.description}</p>
        )}
      </div>
      
      <Input
        label="Date and Time"
        type="datetime-local"
        name="date"
        value={formData.date}
        onChange={handleChange}
        error={errors.date}
      />
      
      <Select
        label="Event Type"
        name="type"
        value={formData.type}
        onChange={handleChange}
        options={eventTypes}
      />
      
      <ToggleSwitch
        label="Active Event"
        name="status"
        checked={formData.status === 'Active'}
        onChange={handleToggle}
      />
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Banner Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />
        {formData.banner && (
          <div className="mt-2">
            <img 
              src={formData.banner} 
              alt="Preview" 
              className="h-32 object-cover rounded-md"
            />
          </div>
        )}
      </div>
      
      <div className="flex space-x-3">
        <Button type="submit" variant="primary">
          {initialData.id ? 'Update Event' : 'Create Event'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default EventForm;