import CryptoTableState from "./CryptoTableState";

const CryptoCurrencies = async () => {
  return (
    <section className="mt-6">
      <h2 className="off-screen">CryptoCurrencies</h2>
      <CryptoTableState />
    </section>
  );
};

export default CryptoCurrencies;
