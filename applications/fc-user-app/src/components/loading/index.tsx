import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./LoadingPage.scss";

type LoadingPageProps = {
  show: boolean;
};

const LoadingPage: React.FC<LoadingPageProps> = ({ show }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="loading-page"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.1 }}
        >
          <div className="spinner" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingPage;
