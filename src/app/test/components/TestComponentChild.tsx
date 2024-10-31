import React, { useEffect } from "react";

const TestComponentChild = React.memo(function ({
  user,
}: {
  user: { id: string; name: string };
}) {
  useEffect(() => {
    console.log("Component mounted");
    return () => console.log("Component unmounted");
  }, []);

  return (
    <li>
      id:{user.id} name: {user.name}
    </li>
  );
});

export default TestComponentChild;
