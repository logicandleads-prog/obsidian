import { Routes, Route } from "react-router-dom";
import { PATHS } from "../routes/paths";
import { MainHeader } from "../public/navigation/MainHeader";

import { Home } from "../public/Home";
import { About } from "../public/About";
import { Pricing } from "../public/Pricing";
import { Contact } from "../public/Contact";

export const MainLayout = () => {
  return (
    <>
      <MainHeader />

      <main className="pt-24">
        <Routes>
          <Route path={PATHS.HOME} element={<Home />} />
          <Route path={PATHS.ABOUT} element={<About />} />
          <Route path={PATHS.PRICING} element={<Pricing />} />
          <Route path={PATHS.CONTACT} element={<Contact />} />
        </Routes>
      </main>
    </>
  );
};
