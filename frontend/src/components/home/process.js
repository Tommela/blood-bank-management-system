import axios from 'axios';

export const process = async (formData, setLoading, navigate) => {
    for (let [key, value] of formData.entries()) {
      console.log(key, value);}
    try {
      setLoading(true);
      await axios.post("http://localhost:5000/appointments", formData);
      setLoading(false);
      navigate("/");
    } catch (e) {
      console.error("Error creating appointment:", e);
      setLoading(false);
    }
  };