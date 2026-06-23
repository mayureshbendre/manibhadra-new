import { motion } from "framer-motion";

const container = {
  hidden: { transition: { staggerChildren: 0.04 } },
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};
const word = {
  hidden: { y: "110%", opacity: 0, rotate: 4 },
  show: { y: "0%", opacity: 1, rotate: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

/**
 * Reveals a string word-by-word on scroll into view.
 * Use as <RevealText as="h2" className="...">Some text<em>more</em></RevealText>
 * Children must be a single string OR an array of strings/<em>...</em> nodes.
 */
export default function RevealText({ children, as: As = "h2", className = "", delay = 0 }) {
  const flatten = (nodes) => {
    const arr = Array.isArray(nodes) ? nodes : [nodes];
    return arr.flatMap((n, i) => {
      if (typeof n === "string") {
        return n.split(/(\s+)/).filter(Boolean).map((w, j) => ({ text: w, key: `${i}-${j}`, em: false }));
      }
      if (n && n.props && typeof n.props.children === "string") {
        return n.props.children.split(/(\s+)/).filter(Boolean).map((w, j) => ({ text: w, key: `e${i}-${j}`, em: true }));
      }
      return [];
    });
  };
  const tokens = flatten(children);

  return (
    <As className={className}>
      <motion.span
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        transition={{ delayChildren: delay }}
        className="inline-block"
      >
        {tokens.map((t) =>
          t.text.match(/^\s+$/) ? (
            <span key={t.key}>{t.text}</span>
          ) : (
            <span key={t.key} className="inline-block overflow-hidden align-baseline">
              <motion.span
                variants={word}
                className={`inline-block ${t.em ? "not-italic text-gold-gradient" : ""}`}
              >
                {t.text}
              </motion.span>
            </span>
          )
        )}
      </motion.span>
    </As>
  );
}
