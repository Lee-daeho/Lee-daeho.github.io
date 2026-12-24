(() => {
  const list = document.getElementById("news-list");
  const toggle = document.querySelector('[aria-controls="news-list"]');
  const extraRows = Array.from(list.rows).slice(Number(toggle.dataset.initialLimit));

  function setExpanded(button, expanded, label) {
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = label + (expanded ? " less" : " more");
    if (!expanded && button.getBoundingClientRect().top < 0) {
      button.scrollIntoView({ block: "center" });
    }
  }

  if (extraRows.length) {
    extraRows.forEach((row) => (row.hidden = true));
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "false";
      extraRows.forEach((row) => (row.hidden = !expanded));
      setExpanded(toggle, expanded, "Show");
    });
  }

  // Recheck wrapping when the viewport changes or a hidden row becomes visible.
  const observer = new ResizeObserver((entries) => {
    for (const { target } of entries) {
      if (target.classList.contains("is-collapsed")) {
        target.nextElementSibling.hidden = target.scrollHeight <= target.clientHeight;
      }
    }
  });

  list.querySelectorAll(".news-preview").forEach((preview) => {
    const button = preview.nextElementSibling;
    preview.classList.add("is-collapsed");
    observer.observe(preview);
    button.addEventListener("click", () => {
      const collapsed = preview.classList.toggle("is-collapsed");
      setExpanded(button, !collapsed, "Read");
    });
  });
})();
