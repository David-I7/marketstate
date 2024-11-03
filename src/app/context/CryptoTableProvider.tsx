import { createContext, ReactNode, useState } from "react";

type InitContextState = {
  handlePerPageChange: (newPerPage: 25 | 50 | 100) => void;
  perPage: 25 | 50 | 100;
};

const InitContext = {
  handlePerPageChange: (newPerPage: 25 | 50 | 100) => {},
  perPage: 100 as 100,
};

export const CryptoTableContext = createContext<InitContextState>(InitContext);

type CryptoTableProviderProps = {
  children: ReactNode;
  perPage: 25 | 50 | 100;
};

const useCryptoTableContext = (_perPage: 25 | 50 | 100) => {
  const [perPage, setPerPage] = useState<25 | 50 | 100>(_perPage);

  const handlePerPageChange = (newPerPage: 25 | 50 | 100) => {
    setPerPage(newPerPage);
  };

  return { perPage, handlePerPageChange };
};

const CryptoTableProvider = ({
  perPage,
  children,
}: CryptoTableProviderProps) => {
  return (
    <CryptoTableContext.Provider value={useCryptoTableContext(perPage)}>
      {children}
    </CryptoTableContext.Provider>
  );
};

export default CryptoTableProvider;
