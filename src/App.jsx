import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { Layer, Line, Stage } from "react-konva";
import lilacImage from "./assets/lilac.png";

import "./App.css";

function App() {
  const [hearts, setHearts] = useState([]);
  const [showThankYou, setShowThankYou] = useState(false);

  const signatureRef = useRef(null);
  const [signatureLines, setSignatureLines] = useState([]);
  const [isSigning, setIsSigning] = useState(false);

  // Add floating hearts
  const addHeart = (e) => {
    const x = e.clientX;
    const y = e.clientY;
    setHearts((prev) => [...prev, { x, y, id: Date.now() }]);
  };

  // Signature canvas events
  const handleSignStart = (e) => {
    setIsSigning(true);
    const pos = e.target.getStage().getPointerPosition();
    setSignatureLines((prev) => [...prev, { points: [pos.x, pos.y] }]);
  };

  const handleSignMove = (e) => {
    if (!isSigning) return;
    const stage = e.target.getStage();
    const point = stage.getPointerPosition();
    setSignatureLines((prev) => {
      const lastLine = prev[prev.length - 1];
      const newLastLine = {
        ...lastLine,
        points: [...lastLine.points, point.x, point.y],
      };
      return [...prev.slice(0, -1), newLastLine];
    });
  };

  const handleSignEnd = () => setIsSigning(false);

  const handleSubmitSignature = () => {
    // Trigger cool effect
    for (let i = 0; i < 15; i++) {
      setHearts((prev) => [
        ...prev,
        {
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          id: Date.now() + i,
        },
      ]);
    }
    setShowThankYou(true);
  };

  return (
    <div className="app" onClick={addHeart}>
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2 }}
        className="title"
      >
        Saskia Koperová
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 100 }}
        transition={{ duration: 2 }}
        className="subtitle"
      >
        will you be my valentine? 💜
      </motion.h2>

      {/* Signature area */}
      <AnimatePresence>
        {!showThankYou && (
          <motion.div
            className="signature-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            transition={{ duration: 0.6 }}
            onClick={(e) => e.stopPropagation()}
          >
            <p className="signature-label">Sign your name here:</p>

            <Stage
              width={400}
              height={150}
              className="signature-stage"
              ref={signatureRef}
              onMouseDown={handleSignStart}
              onMousemove={handleSignMove}
              onMouseup={handleSignEnd}
            >
              <Layer>
                {signatureLines.map((line, i) => (
                  <Line
                    key={i}
                    points={line.points}
                    stroke="#a87cff"
                    strokeWidth={3}
                    tension={0.5}
                    lineCap="round"
                    lineJoin="round"
                  />
                ))}
              </Layer>
            </Stage>

            <button className="submit-btn" onClick={handleSubmitSignature}>
              Submit Signature
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating hearts */}
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="heart"
          style={{ left: heart.x, top: heart.y }}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{
            y: -120,
            scale: 1.4,
            opacity: 1,
          }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 2.5,
            ease: "easeOut",
          }}
        >
          ❤️
        </motion.div>
      ))}

      {/* Thank you message */}
      {showThankYou && (
        <motion.div
          className="thank-you-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.img
            src={lilacImage}
            alt="Lilac"
            className="lilac-image"
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 0.6, opacity: 1 }}
            transition={{ duration: 1.2 }}
          />

          <motion.div
            className="thank-you-text"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            I knew it 😛 (PS: I love you 💜)
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export default App;
