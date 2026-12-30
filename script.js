const CONFIG = {
    profile: {
        name: "Carlos Borrega",
        initials: "CB",
        avatarUrl: "profile.jpg",
        bio: "Welcome to my page. Explore my work & connect below",
        footerText: "carlosborrega.com",
        shareUrl: window.location.href
    },

    tabs: [
        {
            id: "cs",
            label: "Computer Science",
            shortLabel: "CS",
            icon: "fa-solid fa-code",
            links: [
                {
                    label: "CS Portfolio",
                    url: "https://borrega.dev",
                    icon: "fa-solid fa-terminal",
                    external: true
                },
                {
                    label: "LinkedIn",
                    url: "https://linkedin.com/in/carlosborrega",
                    icon: "fa-brands fa-linkedin-in",
                    external: true
                },
                {
                    label: "GitHub",
                    url: "https://github.com/borregadev",
                    icon: "fa-brands fa-github",
                    external: true
                }
            ]
        },
        {
            id: "retail",
            label: "Retail",
            shortLabel: "Retail",
            icon: "fa-solid fa-store",
            links: [
                {
                    label: "VM Portfolio",
                    url: "https://carlosvm.vercel.app/",
                    icon: "fa-solid fa-store",
                    external: true
                }
            ]
        },
        {
            id: "projects",
            label: "Projects",
            shortLabel: "Projects",
            icon: "fa-solid fa-layer-group",
            links: [
                {
                    label: "Apollo in Bloom",
                    url: "https://example.com/apollo-in-bloom",
                    icon: "fa-solid fa-seedling",
                    external: true
                }
            ]
        }
    ],

    socials: [
        { label: "Email", url: "mailto:crborrega@gmail.com", icon: "fa-solid fa-envelope" },
        { label: "WhatsApp", url: "https://wa.me/447599306711", icon: "fa-brands fa-whatsapp" },
        { label: "Phone", url: "tel:+447599306711", icon: "fa-solid fa-phone" }
    ]
};

// ===== Theme Logic (System Preference + Temporary Manual Toggle) =====
const systemThemeMedia = window.matchMedia("(prefers-color-scheme: dark)");
let manualOverride = false;

function getSystemTheme() {
    return systemThemeMedia.matches ? "dark" : "light";
}

function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const icon = document.getElementById("theme-icon");
    const toggleBtn = document.getElementById("theme-toggle");
    if (icon) {
        icon.className = theme === "dark"
            ? "fa-solid fa-sun text-[var(--neu-accent)]"
            : "fa-solid fa-moon text-[var(--neu-accent)]";
    }
    if (toggleBtn) {
        toggleBtn.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
    }
}

let toastTimeout;
function showToast(message) {
    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toast-message");
    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;
    toast.classList.remove("opacity-0", "translate-y-4", "pointer-events-none");
    toast.classList.add("opacity-100", "translate-y-0");

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove("opacity-100", "translate-y-0");
        toast.classList.add("opacity-0", "translate-y-4", "pointer-events-none");
    }, 2400);
}

function copyToClipboard(text) {
    try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        textarea.setAttribute("readonly", "");
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        showToast("Link copied to clipboard");
    } catch (err) {
        console.error("Copy failed:", err);
        showToast("Could not copy link");
    }
}

function renderPage() {
    const { profile, tabs, socials } = CONFIG;

    // Initialize theme from system settings (resets on every refresh)
    setTheme(getSystemTheme());

    // Follow live OS/browser theme changes unless toggled during this session
    systemThemeMedia.addEventListener("change", (e) => {
        if (!manualOverride) {
            setTheme(e.matches ? "dark" : "light");
        }
    });

    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            manualOverride = true;
            const current = document.documentElement.getAttribute("data-theme");
            setTheme(current === "dark" ? "light" : "dark");
        });
    }

    document.title = `${profile.name}`;

    const avatarEl = document.getElementById("profile-avatar");
    if (profile.avatarUrl) {
        const img = document.createElement("img");
        img.src = profile.avatarUrl;
        img.alt = profile.name;
        img.className = "w-full h-full object-cover";
        img.onerror = () => {
            avatarEl.innerHTML = `<span class="text-2xl font-bold font-mono tracking-wider text-[var(--neu-accent)]">${profile.initials}</span>`;
        };
        avatarEl.appendChild(img);
    } else {
        avatarEl.innerHTML = `<span class="text-2xl font-bold font-mono tracking-wider text-[var(--neu-accent)]">${profile.initials}</span>`;
    }

    document.getElementById("profile-name").textContent = profile.name;
    document.getElementById("profile-bio").textContent = profile.bio;
    document.getElementById("footer-text").textContent = profile.footerText;

    let activeTabId = tabs[0].id;
    const tabsContainer = document.getElementById("tabs-container");
    const linksContainer = document.getElementById("links-container");

    function updateTabIndicator() {
        const indicator = document.getElementById("tab-indicator");
        const activeIndex = tabs.findIndex(t => t.id === activeTabId);
        if (indicator && activeIndex >= 0) {
            indicator.style.transform = `translateX(${activeIndex * 100}%)`;
        }
    }

    function renderTabs() {
        const existingIndicator = document.getElementById("tab-indicator");
        const indicatorHtml = existingIndicator
            ? existingIndicator.outerHTML
            : `<span id="tab-indicator" aria-hidden="true" class="pointer-events-none absolute top-1.5 bottom-1.5 left-1.5 w-[calc((100%-0.75rem)/3)] rounded-full shadow-neu-sm transition-transform duration-300 ease-out"></span>`;

        const buttonsHtml = tabs.map(tab => {
            const isActive = tab.id === activeTabId;
            return `
                <button type="button"
                        role="tab"
                        aria-selected="${isActive}"
                        aria-label="${tab.label}"
                        data-tab-id="${tab.id}"
                        class="relative z-10 py-2.5 px-2 rounded-full flex items-center justify-center text-xs font-semibold tracking-wide transition-colors duration-200 cursor-pointer select-none ${
                            isActive
                                ? "text-[var(--neu-accent)]"
                                : "text-[var(--neu-muted)] hover:text-[var(--neu-text)]"
                        }">
                    <span>${tab.shortLabel || tab.label}</span>
                </button>
            `;
        }).join("");

        tabsContainer.innerHTML = indicatorHtml + buttonsHtml;
        updateTabIndicator();

        tabsContainer.querySelectorAll("button[data-tab-id]").forEach(btn => {
            btn.addEventListener("click", () => {
                if (activeTabId === btn.dataset.tabId) return;
                activeTabId = btn.dataset.tabId;
                updateTabIndicator();
                tabsContainer.querySelectorAll("button[data-tab-id]").forEach(b => {
                    const isSelected = b.dataset.tabId === activeTabId;
                    b.setAttribute("aria-selected", isSelected);
                    b.classList.toggle("text-[var(--neu-accent)]", isSelected);
                    b.classList.toggle("text-[var(--neu-muted)]", !isSelected);
                    b.classList.toggle("hover:text-[var(--neu-text)]", !isSelected);
                });
                renderActiveLinks();
            });
        });
    }

    function renderActiveLinks() {
        const currentTab = tabs.find(t => t.id === activeTabId) || tabs[0];
        linksContainer.innerHTML = currentTab.links.map(link => `
            <a href="${link.url}"
               ${link.external ? 'target="_blank" rel="noopener noreferrer"' : ''}
               class="group w-full flex items-center justify-between px-5 py-3.5 rounded-full shadow-neu-flat !bg-transparent text-[var(--neu-text)] transition-all duration-200">
                <div class="flex items-center gap-3.5">
                    <span class="w-6 flex items-center justify-center text-[var(--neu-accent)] group-hover:text-[var(--neu-accent-hover)] transition-colors duration-200">
                        <i class="${link.icon} text-base"></i>
                    </span>
                    <span class="text-sm sm:text-[15px] font-semibold tracking-wide text-[var(--neu-text)] group-hover:text-[var(--neu-accent-hover)] transition-colors">
                        ${link.label}
                    </span>
                </div>
                <i class="fa-solid fa-arrow-up-right-from-square text-xs text-[var(--neu-muted)] group-hover:text-[var(--neu-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 mr-1"></i>
            </a>
        `).join("");
    }

    renderTabs();
    renderActiveLinks();

    const socialsContainer = document.getElementById("socials-container");
    socialsContainer.innerHTML = socials.map(social => `
        <a href="${social.url}"
           target="_blank"
           rel="noopener noreferrer"
           aria-label="${social.label}"
           title="${social.label}"
           class="w-12 h-12 rounded-full shadow-neu-sm active:shadow-neu-inset flex items-center justify-center text-[var(--neu-muted)] hover:text-[var(--neu-accent)] transition-all duration-200">
            <i class="${social.icon} text-base"></i>
        </a>
    `).join("");

    const shareBtn = document.getElementById("share-btn");
    shareBtn.addEventListener("click", () => {
        copyToClipboard(profile.shareUrl || window.location.href);
    });

    const qrBtn = document.getElementById("qr-btn");
    const qrModal = document.getElementById("qr-modal");
    const qrModalCard = document.getElementById("qr-modal-card");
    const qrCloseBtn = document.getElementById("qr-close-btn");
    const qrImage = document.getElementById("qr-image");
    const qrUrlLabel = document.getElementById("qr-url-label");

    const targetUrl = profile.shareUrl || window.location.href;
    qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(targetUrl)}&color=0d9488&bgcolor=ffffff`;
    qrImage.onerror = () => {
        qrImage.src = "https://placehold.co/200x200/ffffff/0d9488?text=QR+Code";
    };
    qrUrlLabel.textContent = profile.footerText || targetUrl;

    function openQrModal() {
        qrModal.classList.remove("opacity-0", "pointer-events-none");
        qrModal.classList.add("opacity-100");
        qrModalCard.classList.remove("scale-95");
        qrModalCard.classList.add("scale-100");
    }

    function closeQrModal() {
        qrModal.classList.remove("opacity-100");
        qrModal.classList.add("opacity-0", "pointer-events-none");
        qrModalCard.classList.remove("scale-100");
        qrModalCard.classList.add("scale-95");
    }

    qrBtn.addEventListener("click", openQrModal);
    qrCloseBtn.addEventListener("click", closeQrModal);
    qrModal.addEventListener("click", (e) => {
        if (e.target === qrModal) closeQrModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !qrModal.classList.contains("pointer-events-none")) {
            closeQrModal();
        }
    });
}

document.addEventListener("DOMContentLoaded", renderPage);