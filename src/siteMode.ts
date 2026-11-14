// Corporate (career-only) is the default — at the root domain and at /hire.
// Visiting /all shows the full site — consulting, travel, and money coaching too.
// Visiting /partner shows the consulting page only, with no link back to the career page
// (just a resume download), for sharing with prospective freelance/consulting clients.
const path = window.location.pathname;
export const isPartnerSite = path.startsWith("/partner");
export const isCorporateSite = !path.startsWith("/all") && !isPartnerSite;
