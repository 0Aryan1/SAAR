import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Navbar, Footer, CursorDot } from "./components/layout";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import Product from "./pages/Product";
import Quiz from "./pages/Quiz";
import Archive from "./pages/Archive";
import Discovery from "./pages/Discovery";
import Cart from "./pages/Cart";
import About from "./pages/About";
export default function App() {
  const loc = useLocation(),
    reduce = useReducedMotion();
  return (
    <>
      <Navbar />
      <CursorDot />
      <AnimatePresence mode="wait">
        <motion.div
          key={loc.pathname}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? {} : { opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <Routes location={loc}>
            <Route path="/" element={<Home />} />
            <Route path="/collections/:slug" element={<Collection />} />
            <Route path="/product/:slug" element={<Product />} />
            <Route path="/discovery-kit" element={<Discovery />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/archive" element={<Archive />} />
            <Route path="/about" element={<About />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="*" element={<Home />} />
          </Routes>
          <Footer />
        </motion.div>
      </AnimatePresence>
    </>
  );
}
