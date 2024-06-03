import axios from 'axios';
import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom';

const Process = () => {
    const location = useLocation();
    const formDataObj = location.state?.formData;

    useEffect(() => {
        if (formDataObj) {
            const formData = new FormData();
            for (const key in formDataObj) {
              formData.append(key, formDataObj[key]);
            }
            const submitFormData = async () => {
                try {
                  await axios.post("http://localhost:5000/appointments", formData);
                } catch (error) {
                  console.error('Error submitting form data:', error);
                }
              };
              submitFormData();
        }
    }, [formDataObj]);

  return (
    <div>Booking Sucess</div>
  )
}

export default Process