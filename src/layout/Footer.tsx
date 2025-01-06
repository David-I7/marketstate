import React from "react";
import FullLogo from "@/components/logo/FullLogo";

const Footer = () => {
  return (
    <footer className="md:ml-20 bg-inverse-surface text-inverse-on-surface-varient flex flex-col px-3 md:px-0 mt-48 relative">
      <div className="mx-auto py-3 md:px-6 [@media(min-width:1416px)]:px-0 max-w-[1280px]">
        <div className="mb-12 [@media(min-width:340px)]:flex-row [@media(min-width:340px)]:items-center [@media(min-width:340px)]:gap-2 flex-col flex">
          <FullLogo nameColor="text-inverse-on-surface" />
          <p className="font-body-s text-inverse-on-surface-varient">
            ⚡powered by{" "}
            <a
              target="_blank"
              href="https://www.coingecko.com/"
              className="underline text-inverse-primary font-body-m"
            >
              CoinGecko
            </a>
          </p>
        </div>

        <div className="flex flex-col gap-6 md:flex-row pb-10">
          <section>
            <h3 className="text-inverse-on-surface pb-2">Our Mission</h3>
            <p className="font-body-s text-inverse-on-surface-varient">
              At MarketState, our mission is to empower individuals by providing
              accurate and up-to-date information on the cryptocurrency market.
              We display real-time cryptocurrency market capitalization, trends,
              and in-depth analysis, offering a clear and reliable picture of
              the ever-evolving crypto world.
            </p>
          </section>
          <section>
            <h3 className="text-inverse-on-surface pb-2">Our Goal</h3>
            <p className="font-body-s text-inverse-on-surface-varient">
              Our goal is to educate users—from beginners to seasoned
              investors—about the digital currency landscape through accessible
              tools, expert insights, and educational resources. With
              transparency and trust at the core, we strive to be your go-to
              platform for navigating the complexities of cryptocurrency.
            </p>
          </section>
        </div>

        <p className="font-body-xs text-on-surface-body-varient-low">
          &copy; 2024 MarketState. All rights reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
