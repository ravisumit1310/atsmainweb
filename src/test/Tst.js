import React, { useState } from 'react';

// Function to get CSRF token from the meta tag
const getCsrfToken = () => {
  const metaTag = document.querySelector('meta[name="csrf-token"]');
  return metaTag ? metaTag.getAttribute('content') : '';
};

// Function to send POST request with CSRF token
const postData = async (url, body) => {
  const csrfToken = getCsrfToken(); // Extract the CSRF token

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': csrfToken, // Include the CSRF token
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      // If response is not ok, log the status and status text
      const text = await response.text();
      console.error(`HTTP Error: ${response.status} ${response.statusText}`);
      console.error('Response text:', text);
      return { status: 'error', error: `HTTP Error: ${response.status}` };
    }

    // Assuming the response is JSON
    return await response.json();
  } catch (error) {
    console.error('Error posting data:', error);
    return { status: 'error', error: error.message };
  }
};

const MyComponent = () => {
  const [data, setData] = useState(null);

  const handleSubmit = async () => {
    // Correct the body to be an object
    const body = { phone_number: '8553853339' };
    const url = 'https://adityatrading.in/api/generate-OTP/';
    const response = await postData(url, body);
    setData(response);
  };

  return (
    <div>
      <button onClick={handleSubmit}>Submit</button>
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
};

export default MyComponent;
