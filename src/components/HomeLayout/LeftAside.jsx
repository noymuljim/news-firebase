import React, { Suspense } from 'react';
import Category from '../categories/Category';

const LeftAside = () => {
  return (
    <div>
      <Suspense fallback={<span className="loading loading-infinity loading-lg"></span>
      }>
        <Category></Category>
      </Suspense>
    </div>
  );
};

export default LeftAside;