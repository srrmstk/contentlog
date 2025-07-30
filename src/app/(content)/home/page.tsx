import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
};

const HomePage = () => {
  return <div className="flex-1">Content is here</div>;
};

export default HomePage;
