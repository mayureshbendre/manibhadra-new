import React from "react";
import { useTheme } from "@/lib/theme";

// Each theme is a complete brand voice — copy, kickers, taglines.
// Tokens like { g: "word" } become gold-gradient italics inside RevealText.
export const THEME_COPY = {
  onyx: {
    tagline: "Building Trust in Stone",
    heroKicker: "Luxury Stone Atelier · Est. 2008",
    heroTitle: ["Building ", { g: "trust" }, " in ", { g: "stone" }, "."],
    heroSub: "Premium granite, marble, onyx, tiles & luxury surface solutions — curated for India's most discerning architects, designers & homes.",

    showcaseKicker: "The Collection",
    showcaseTitle: ["Surfaces that ", { g: "define" }, " a space."],
    showcaseSub: "Four signature categories. Curated globally. Engineered with the precision of a master craftsman, presented with the silence of a private gallery.",

    whyKicker: "Why Manibhadra",
    whyTitle: ["A standard that ", { g: "elevates" }, " every project."],

    galleryKicker: "Gallery Wall",
    galleryTitle: ["Walk through the ", { g: "atelier" }, "."],

    visualizerKicker: "Stone Visualizer",
    visualizerTitle: ["Compare textures, ", { g: "live" }, "."],
    visualizerSub: "Drag the divider to compare two surfaces side-by-side.",

    storyKicker: "Our Story",
    storyTitle: ["From quarry stone ", { g: "to luxury surface" }, "."],
    storyBody: "Manibhadra Stone began with a single yard and a singular promise — that every slab leaving our doors must earn the trust of the architect, the designer, the homeowner.",
    storyBadge: "Three generations of stone craftsmanship.",

    testKicker: "Voices",
    testTitle: ["Trusted by India's ", { g: "finest studios" }, "."],

    inquiryKicker: "Begin a Project",
    inquiryTitle: ["Let's build something ", { g: "extraordinary" }, "."],
    inquirySub: "Share your project details and our luxury stone consultant will respond within 24 hours with curated recommendations.",
  },

  ivory: {
    tagline: "Sculpted in Light",
    heroKicker: "Atelier of Light · Heritage 2008",
    heroTitle: ["Sculpted ", { g: "in light" }, "."],
    heroSub: "Hand-finished marble, gallery-grade onyx and architectural surfaces — soft to the eye, exacting in standard.",

    showcaseKicker: "The Collections",
    showcaseTitle: ["Materials with ", { g: "a soul" }, "."],
    showcaseSub: "Four collections shaped by patience, refined by craft. Every veil of stone, an inheritance offered to the modern home.",

    whyKicker: "Our Promise",
    whyTitle: ["Quiet ", { g: "excellence" }, ", by design."],

    galleryKicker: "Light Archive",
    galleryTitle: ["An ", { g: "archive of light" }, "."],

    visualizerKicker: "Surface Study",
    visualizerTitle: ["Compare grains, ", { g: "gently" }, "."],
    visualizerSub: "Slide between two surfaces to study how light dances across each finish.",

    storyKicker: "House History",
    storyTitle: ["From hand ", { g: "to home" }, "."],
    storyBody: "Manibhadra began in a quiet stone yard — patient hands, attentive eyes, and an unshakable belief that material is the original architecture.",
    storyBadge: "A house of patient craftsmanship.",

    testKicker: "Letters",
    testTitle: ["Held dear by India's ", { g: "design houses" }, "."],

    inquiryKicker: "Begin a Conversation",
    inquiryTitle: ["Let's compose something ", { g: "timeless" }, "."],
    inquirySub: "Tell us a little about the room, the light, the feeling. Our consultant will respond within a day with quiet, considered recommendations.",
  },

  emerald: {
    tagline: "Forged in Time",
    heroKicker: "Heritage Stone House · Since 2008",
    heroTitle: ["Forged ", { g: "in time" }, "."],
    heroSub: "Century-old quarries, master craftsmen, and a single promise — stone worthy of the spaces that matter most.",

    showcaseKicker: "Heritage Collections",
    showcaseTitle: ["Surfaces with ", { g: "provenance" }, "."],
    showcaseSub: "Four heritage collections. Every slab carries the long, deep memory of the earth that bore it — and the hand that worked it.",

    whyKicker: "Our Word",
    whyTitle: ["Trust, ", { g: "earned in stone" }, "."],

    galleryKicker: "House Archive",
    galleryTitle: ["Curated ", { g: "by hand" }, "."],

    visualizerKicker: "Provenance Study",
    visualizerTitle: ["Compare provenance, ", { g: "slowly" }, "."],
    visualizerSub: "Two surfaces. One slow drag. Discover how each was shaped by its quarry.",

    storyKicker: "Lineage",
    storyTitle: ["Three generations, ", { g: "one craft" }, "."],
    storyBody: "Manibhadra is a stone house — built slowly, honoured patiently. Three generations of stone-keepers, every block a conversation with the earth.",
    storyBadge: "A lineage of stone-keepers.",

    testKicker: "Patrons",
    testTitle: ["Chosen by India's ", { g: "great houses" }, "."],

    inquiryKicker: "Begin a Legacy",
    inquiryTitle: ["Let's begin a ", { g: "legacy" }, "."],
    inquirySub: "A serious project deserves a serious response. Share what you're building — our principal consultant will be in touch within 24 hours.",
  },
};

export const useThemeCopy = () => {
  const { theme } = useTheme();
  return THEME_COPY[theme] || THEME_COPY.onyx;
};

// Render an array of {string | {g: word}} to React nodes for RevealText.
export const renderTitle = (parts) =>
  parts.map((p, i) => (typeof p === "string" ? p : <em key={`g-${i}`}>{p.g}</em>));
