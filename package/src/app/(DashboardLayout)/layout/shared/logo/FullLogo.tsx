"use client";

import Image from "next/image";

const FullLogo = () => {
  return (
    <>
      {/* Dark Logo */}
      <h1 className="text-2xl font-bold text-primary">Saloonix App</h1>
      {/* <Image
        src="/images/logos/dark-logo.svg"
        alt="logo"
        width={204}
        height={36}
        className="block dark:hidden rtl:scale-x-[-1]"
      /> */}
      {/* Light Logo */}
      {/* <Image
        src="/images/logos/light-logo.svg"
        alt="logo"
        width={204}
        height={36}
        className="hidden dark:block rtl:scale-x-[-1]"
      /> */}
    </>
  );
};

export default FullLogo;
