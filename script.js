

"use strict";

// VICTORY UNIVERSITY
// THE ACADEMIC CHALLENGE

document.addEventListener("DOMContentLoaded", () => {
  const currentYear = new Date().getFullYear();
  const copyright = document.querySelector("footer small");

  if (copyright) {
    copyright.textContent =
      `© ${currentYear} Victory University. All rights reserved.`;
  }

  console.log("Victory University website is ready.");
});
