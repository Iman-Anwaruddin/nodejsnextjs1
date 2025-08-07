import React from 'react';

// const MyComponent = ({message}) => {
//   // return <h2>Hello from MyComponent!</h2>;
//   return <h2>{message}</h2>
// };

const MyComponent = ({children}) => {
  // return <h2>Hello from MyComponent!</h2>;
  return <h2>{children}</h2>
};

export default MyComponent;
