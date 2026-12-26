const THEME_STORAGE_KEY = "ntte-theme";
const THEME_MODES = ["auto", "light", "dark"];
const THEME_META = {
  auto: { icon: "circle-half-stroke", label: "Theme: Auto (follows OS)" },
  light: { icon: "sun", label: "Theme: Light" },
  dark: { icon: "moon", label: "Theme: Dark" },
};

class NtteThemeToggle extends HTMLElement {
  connectedCallback() {
    this.render();
    this.addEventListener("click", this.handleClick);
  }

  disconnectedCallback() {
    this.removeEventListener("click", this.handleClick);
  }

  get mode() {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return THEME_MODES.includes(saved) ? saved : "auto";
  }

  handleClick = () => {
    const nextIndex = (THEME_MODES.indexOf(this.mode) + 1) % THEME_MODES.length;
    const nextMode = THEME_MODES[nextIndex];
    localStorage.setItem(THEME_STORAGE_KEY, nextMode);
    if (typeof window.__ntteApplyTheme === "function") {
      window.__ntteApplyTheme(nextMode);
    }
    this.render();
  };

  render() {
    const meta = THEME_META[this.mode];
    this.innerHTML = `
      <wa-button appearance="plain" size="small" aria-label="${meta.label}" title="${meta.label}">
        <wa-icon name="${meta.icon}" label="${meta.label}"></wa-icon>
      </wa-button>
    `;
  }
}

customElements.define("ntte-theme-toggle", NtteThemeToggle);

// Non-blocking toast notifications for HTMX errors
function showToast(message, variant = "danger") {
  const region = document.getElementById("toast-region");
  if (!region) {
    return;
  }

  const callout = document.createElement("wa-callout");
  callout.setAttribute("variant", variant);
  callout.setAttribute("size", "small");

  const icon = document.createElement("wa-icon");
  icon.setAttribute("slot", "icon");
  icon.setAttribute("name", variant === "danger" ? "triangle-exclamation" : "circle-info");

  const text = document.createElement("span");
  text.textContent = message || "Something went wrong. Please try again.";

  callout.append(icon, text);
  region.append(callout);

  setTimeout(() => {
    callout.remove();
  }, 6000);
}

document.addEventListener("htmx:responseError", (evt) => {
  const detail = evt.detail?.xhr?.statusText || "Request failed";
  showToast(`Error: ${detail}`);
});

// Dialog & drawer triggers
document.addEventListener("click", (evt) => {
  const openDialogBtn = evt.target.closest("[data-open-dialog]");
  if (openDialogBtn) {
    const dialog = document.getElementById(openDialogBtn.dataset.openDialog);
    if (dialog) {
      dialog.open = true;
    }
    return;
  }

  const openDrawerBtn = evt.target.closest("[data-open-drawer]");
  if (openDrawerBtn) {
    const drawer = document.getElementById(openDrawerBtn.dataset.openDrawer);
    if (drawer) {
      drawer.open = true;
    }
  }
});

// Open the Edit Message dialog once HTMX loads the form fragment
const editDialog = document.getElementById("editMessageDialog");
if (editDialog) {
  editDialog.addEventListener("htmx:afterSwap", () => {
    editDialog.open = true;
  });
}
