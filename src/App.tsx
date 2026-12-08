import { useState } from "react";
import Home from "./pages/Home";
import UserForm from "./pages/UserForm";
import VendorForm from "./pages/VendorForm";
import CrmDashboard, { type CrmSection } from "./pages/CrmDashboard";

export type Page =
  | "home"
  | "user-form"
  | "vendor-form"
  | "orders"
  | "inventory"
  | "pipeline"
  | "messages";

export default function App() {
  const [page, setPage] = useState<Page>("home");

  const navigate = (p: Page) => setPage(p);

  if (page === "user-form") return <UserForm onBack={() => navigate("home")} />;
  if (page === "vendor-form") return <VendorForm onBack={() => navigate("home")} />;
  if (["orders", "inventory", "pipeline", "messages"].includes(page)) {
    return (
      <CrmDashboard
        initialSection={page as CrmSection}
        onBack={() => navigate("home")}
      />
    );
  }
  return <Home onNavigate={navigate} />;
}
