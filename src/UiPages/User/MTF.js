import React, { useEffect, useState } from 'react';
import { useUserprofileQuery } from '../../redux/Userprofile';

const MTF = () => {
  // Store the mobile number
  const [errorMessage, setErrorMessage] = useState('');
  const { data: profileDatas, error, isLoading } = useUserprofileQuery();
  const mobileNumber =
    profileDatas?.data?.clientDetails?.[0].mobileNumber || null;

  useEffect(() => {
    if (error) {
      alert('An error occurred while fetching the data!');
    } else if (!isLoading && mobileNumber) {
      console.log(mobileNumber);
    }
  }, [error, mobileNumber]);
  // Simulate fetchData function (can be replaced with actual implementation)
  const fetchData = async (url, body, method) => {
    try {
      const response = await fetch(url, { method });
      const data = await response.json();
      return data;
    } catch (error) {
      return { status: 'error', message: 'Failed to connect to server.' };
    }
  };

  const activateMTFLink = async () => {
    console.log('Activate MTF Started...');
    if (!mobileNumber) {
      alert('Mobile number is required');
      return;
    }

    try {
      let url = `https://kyc.adityatrading.in/activate-mtf?mobile_num=${mobileNumber}`;
      console.log(url);

      let response = await fetchData(url, {}, 'GET');

      if (response.status === 'success') {
        let docId = response.documentID;
        window.open(docId); // Open document ID in a new tab
      } else {
        setErrorMessage(
          response.message || 'Something went wrong while activating MTF.'
        );
        console.log('Sorry, something happened with activating MTF...');
      }
    } catch (e) {
      setErrorMessage('An error occurred while activating MTF.');
      console.log('Error:', e);
    }
  };

  return (
    <div>
      {mobileNumber ? (
        <p>
          Please Click the button to Activate MTF
          <a
            onClick={activateMTFLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Click here to Proceed
          </a>
        </p>
      ) : (
        <p>Mobile Number Not found</p>
      )}

      {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
    </div>
  );
};

export default MTF;
