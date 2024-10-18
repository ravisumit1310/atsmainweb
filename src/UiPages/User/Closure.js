import React, { useEffect } from 'react';
import { useState } from 'react';
import { useAccountClosureMutation } from '../../redux/Closure';
import CryptoJS from 'crypto-js';

// const encryptMobileNumber = (plainText) => {
//   const key = CryptoJS.enc.Base64.parse("AbpJFT-1sQro5Ibc_REHSDHDWpjomjbtON1K4rE71RI=");//("AbpJFT-1sQro5Ibc_REHSDHDWpjomjbtON1K4rE71RI="); 
//   const encrypted = CryptoJS.AES.encrypt(plainText, key, {
//     mode: CryptoJS.mode.ECB,
//     padding: CryptoJS.pad.Pkcs7
//   }).toString();

//   return encrypted;
// };

const base64ToArrayBuffer = (base64) => {
  base64 = base64.replace(/-/g, '+').replace(/_/g, '/');

  while (base64.length % 4 !== 0) {
    base64 += '=';
  }

  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
};

// Encrypt using WebCrypto's AES-GCM
const encryptMobileNumber = async (plainText) => {
  const base64Key = "AbpJFT-1sQro5Ibc_REHSDHDWpjomjbtON1K4rE71RI=";
  const keyData = base64ToArrayBuffer(base64Key);

  // Import the key for AES-GCM encryption
  const cryptoKey = await window.crypto.subtle.importKey(
    "raw",
    keyData,
    { name: "AES-GCM" },
    false,
    ["encrypt"]
  );

  const iv = window.crypto.getRandomValues(new Uint8Array(12));

  // Encrypt the plaintext
  const encoder = new TextEncoder();
  const encrypted = await window.crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv: iv
    },
    cryptoKey,
    encoder.encode(plainText)
  );

  // Convert the encrypted result and IV to a base64 string
  const encryptedArray = new Uint8Array(encrypted);
  const ivAndCiphertext = new Uint8Array(iv.length + encryptedArray.length);
  ivAndCiphertext.set(iv);
  ivAndCiphertext.set(encryptedArray, iv.length);

  return btoa(String.fromCharCode(...ivAndCiphertext));
};

const Closure = ({ mobileNumber }) => {
  const [remarks, setRemarks] = useState('');
  const [accountClosure] = useAccountClosureMutation();

  const [encryptedMobileNumber, setEncryptedMobileNumber] = useState('');

  useEffect(() => {
    const encryptNumber = async () => {
      const encrypted = await encryptMobileNumber(mobileNumber.toString());
      setEncryptedMobileNumber(encrypted);
    };
    encryptNumber();
  }, [mobileNumber]);

  //const encryptedMobileNumber = encryptMobileNumber(mobileNumber);
  //const encryptedMobileNumber = encryptMobileNumber(mobileNumber.toString());

  console.log("mobile no in the closure page -- ", mobileNumber);

  const handleSubmit = async () => {
    console.log("Remarks:", remarks);
    console.log("Encrypted Mobile Number:", encryptedMobileNumber);

    try {
      const result = await accountClosure({  remarks, mobileNumber: encryptedMobileNumber });
      if (result.data === "success") {
        window.location.href = result.data.redirectUrl;
      } else {
        console.log("Result data we got while closing - ", result);
        console.error(result.data.message || "An error occurred");
      }
    } catch (err) {
      console.error('An error occurred:', err);
    }
  };

  // const handleSubmit = async () => {
  //   try {
  //     const response = await accountClosure({ remarks });
  //     console.log('Response:', response);
  //     console.log('body we are sending --- ', { remarks, encryptedMobileNumber });

  //   } catch (error) {
  //     console.error('Error closing account:', error);
  //   }
  // };

  return (
    <div
      style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '0.5rem',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        width: '100%',
        maxWidth: '768px',
        margin: '0 auto',
      }}
    >
      <h1
        style={{
          fontSize: '1.125rem',
          fontWeight: '600',
          marginBottom: '1rem',
        }}
      >
        Account closure is irreversible and permanent. Please{' '}
        <span style={{ color: '#34a853' }}>read</span> this before proceeding
      </h1>
      <ul style={{ marginBottom: '1rem', listStyleType: 'none', padding: 0 }}>
        <li
          style={{
            padding: '0.75rem',
            border: '1px solid #e2e8f0',
            borderRadius: '0.375rem',
            marginBottom: '0.5rem',
          }}
        >
          * Please make sure you have zero holdings in your Demat account. You can either sell off your holdings or transfer them to a different Demat account.
        </li>
        <li
          style={{
            padding: '0.75rem',
            border: '1px solid #e2e8f0',
            borderRadius: '0.375rem',
            marginBottom: '0.5rem',
          }}
        >
          * Any remaining funds will be credited to your primary linked Bank account.
        </li>
        <li
          style={{
            padding: '0.75rem',
            border: '1px solid #e2e8f0',
            borderRadius: '0.375rem',
            marginBottom: '0.5rem',
          }}
        >
          * Any debit funds need to clear before closing the account.
        </li>
        <li
          style={{
            padding: '0.75rem',
            border: '1px solid #e2e8f0',
            borderRadius: '0.375rem',
            marginBottom: '0.5rem',
          }}
        >
          * Client needs to mention the remarks of account closing.
        </li>
      </ul>
      <textarea
        style={{
          width: '100%',
          padding: '0.75rem',
          border: '1px solid #e2e8f0',
          borderRadius: '0.375rem',
          marginBottom: '1rem',
          //value: {},
        }}
        rows="4"
        placeholder="Why are you closing your account?"
        value={remarks}
        onChange={(e) => setRemarks(e.target.value)}
      />
      <button
        style={{
          backgroundColor: '#ef4444',
          color: 'white',
          padding: '0.5rem 1rem',
          borderRadius: '0.375rem',
          cursor: 'pointer',
        }}
        onClick={handleSubmit}
      >
        Deactivate
      </button>
    </div>
  );
};

export default Closure;
