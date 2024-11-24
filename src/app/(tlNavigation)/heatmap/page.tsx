import DropDown from "@/components/buttons/DropDown";
import HeatmapData from "./components/heatmap/HeatmapData";
import FaqDropDowns from "./components/FaqDropDowns";

export default async function NFTs() {
  return (
    <>
      <section className="main-max">
        <h1 className="mb-6">Today's Crypto Heatmap</h1>
        <HeatmapData />
      </section>
      <section className="main-max mt-20">
        <h2 className="mb-4">What is a Heatmap?</h2>
        <p>
          A heat map is a graphical representation of data where values are
          expressed as colors.
        </p>
      </section>
      <div className="main-max my-6">
        <hr className="bg-outline-varient border-outline-varient"></hr>
      </div>
      <section className="main-max">
        <h2>Frequently asked questions(FAQ)</h2>
        <FaqDropDowns />
      </section>
    </>
  );
}
