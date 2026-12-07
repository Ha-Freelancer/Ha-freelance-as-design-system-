import { useEffect } from "react";
import { Outlet, useRouterState } from "@tanstack/react-router";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";

export function SiteFrame() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <>
      <Header />
      <main id="content" key={pathname} className="page-enter min-h-[70vh]">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
