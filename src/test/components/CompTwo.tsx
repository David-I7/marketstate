import React from "react";

const CompTwo = React.memo(() => {
  return <div>Am I remdered on the client only ? {window.innerWidth}</div>;
});

export default CompTwo;
