import React, { useEffect, useState } from "react";

type SnackBarProps = {
  onClose: () => void;
  message: string;
};

const SnackBar = ({ message, onClose }: SnackBarProps) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 8000);

    return () => clearTimeout(timer); // Cleanup if the component unmounts
  }, [onClose]);
  return (
    <div className="fixed rounded-lg h-12 flex items-cnter">{message}</div>
  );
};

export default SnackBar;
