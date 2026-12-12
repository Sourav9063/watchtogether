import LiveClientComponent from "./LiveClientComponent";
import { Suspense } from "react";

import StreamNavigation from "@/components/stream/StreamNavigation";

export const metadata = {
  robots: { index: false, follow: false },
};

const LivePage = () => {
  return (
    <>
      <StreamNavigation />
      <Suspense fallback={<div>Loading...</div>}>
        <LiveClientComponent />
      </Suspense>
    </>
  );
};

export default LivePage;
