// src/components/ForButton.tsx

import React from 'react';
import LinkGoogleButton from '../components/LinkGoogleButton';

export default function ForButton() {
  return (
    <div style={{ padding: '2rem' }}>
      <h2>כפתור קישור לחשבון Google (קומפוננטת דמה)</h2>
      <LinkGoogleButton />
    </div>
  );
}
