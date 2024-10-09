import React, { useEffect } from 'react';
import { useUserprofileQuery } from '../../redux/Userprofile';

const POA = () => {
  const { data: profileDatas, error, isLoading } = useUserprofileQuery();
  const Number = profileDatas?.data?.clientDetails?.[0].mobileNumber || null;

  useEffect(() => {
    if (error) {
      alert('An error occurred while fetching the data!');
    } else if (!isLoading && Number) {
      console.log(Number);
    }
  }, [error, Number]);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      {Number ? (
        <p>
          Please Click the button to Activate POA/DDPI
          <a
            href={`https://kyc.adityatrading.in/activate-poa?token=${Number}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Click here to Proceed
          </a>
        </p>
      ) : (
        <p>No mobile number found for the client.</p>
      )}
    </div>
  );
};

export default POA;
