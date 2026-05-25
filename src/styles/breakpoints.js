// Breakpoints de responsividade — decisão ADR-001-decisao-stack.md
const breakpoints = {
  mobile: 375,   // Telas mobile (base)
  tablet: 768,   // Tablets e mobile landscape
  desktop: 1280, // Portal do médico e dashboard da operadora
};

// Helpers para media queries CSS-in-JS
const media = {
  mobile: `@media (max-width: ${breakpoints.tablet - 1}px)`,
  tablet: `@media (min-width: ${breakpoints.tablet}px) and (max-width: ${breakpoints.desktop - 1}px)`,
  desktop: `@media (min-width: ${breakpoints.desktop}px)`,
  tabletUp: `@media (min-width: ${breakpoints.tablet}px)`,
  desktopUp: `@media (min-width: ${breakpoints.desktop}px)`,
};

module.exports = { breakpoints, media };
