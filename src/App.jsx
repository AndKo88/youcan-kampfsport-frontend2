import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Admin from "@/pages/Admin";
import Export from "@/pages/Export"; // Importiere die Export-Seite
import Layout from "@/layout";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/export" element={<Export />} /> {/* Füge die Route für die Export-Seite hinzu */}
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;