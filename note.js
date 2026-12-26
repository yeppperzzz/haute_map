const noteHTML = `
  <details class="community-note">
    <summary>The fine print:</summary>
    <p>The only constant in retail is musical chairs. Like a bad ex lover, stores are always ghosting you, vanishing in the middle of the night, and popping up two blocks over when you least expect it. Consider this a quarterly field report rather than a live stock ticker. If a boutique evaporated overnight to make room for another pilates studio, drop us a line. Otherwise, take it as part of the neighborhood's charm and keep walking.</p>
  </details>
`;

document.addEventListener("DOMContentLoaded", () => {
  const notePlaceholder = document.getElementById("note-placeholder");
  if (notePlaceholder) {
    notePlaceholder.innerHTML = noteHTML;
  }
});