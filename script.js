const CONFIG = {
    profile: {
        name: "Carlos Borrega",
        initials: "CB",
        // Set avatarUrl to an image URL if desired; leave empty ("") to show initials
        avatarUrl: "profile.jpg",
        bio: "Welcome to my page. Explore my work & connect below",
        footerText: "carlosborrega.com",
        shareUrl: window.location.href
    },

    // Primary links organized into 3 tabs
    tabs: [
        {
            id: "cs",
            label: "Computer Science",
            shortLabel: "CS",
            links: [
                {
                    label: "CS Portfolio",
                    url: "https://borregadev.github.io/cs-portfolio/",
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
            links: [
                {
                    label: "Visual Merchandiser Portfolio",
                    url: "https://borrega.dev/retail",
                    icon: "fa-solid fa-store",
                    external: true
                }
            ]
        },
        {
            id: "projects",
            label: "Projects",
            shortLabel: "Projects",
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

    // Compact bottom row of social icon buttons
    socials: [
        { label: "Phone", url: "tel:+447599306711", icon: "fa-solid fa-phone" },
        { label: "Email", url: "mailto:crborrega@gmail.com", icon: "fa-solid fa-envelope" },
        { label: "WhatsApp", url: "https://wa.me/447599306711", icon: "fa-brands fa-whatsapp" }
    ]
};

/**
 * Displays a brief toast notification at the bottom of the screen.
 * @param {string} message - The message to display.
 */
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

/**
 * Copies text to clipboard using a reliable fallback for iframe/browser compatibility.
 * @param {string} text - Text or URL to copy.
 */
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

/**
 * Renders the profile header, primary link stack, and social icons from CONFIG.
 */
function renderPage() {
    const { profile, tabs, socials } = CONFIG;

    // Update document title
    document.title = `${profile.name}`;

    // Render Avatar or Initials
    const avatarEl = document.getElementById("profile-avatar");
    if (profile.avatarUrl) {
        const img = document.createElement("img");
        img.src = profile.avatarUrl;
        img.alt = profile.name;
        img.className = "w-full h-full object-cover";
        img.onerror = () => {
            avatarEl.innerHTML = `<span class="text-2xl font-bold font-mono tracking-wider text-blue-700">${profile.initials}</span>`;
        };
        avatarEl.appendChild(img);
    } else {
        avatarEl.innerHTML = `<span class="text-2xl font-bold font-mono tracking-wider text-blue-700">${profile.initials}</span>`;
    }

    // Render Name, Bio & Footer
    document.getElementById("profile-name").textContent = profile.name;
    document.getElementById("profile-bio").textContent = profile.bio;
    document.getElementById("footer-text").textContent = profile.footerText;

    // Track and render 3-tab switcher
    let activeTabId = tabs[0].id;
    const tabsContainer = document.getElementById("tabs-container");
    const linksContainer = document.getElementById("links-container");

    function renderTabs() {
        tabsContainer.innerHTML = tabs.map(tab => {
            const isActive = tab.id === activeTabId;
            return `
                <button type="button"
                        role="tab"
                        aria-selected="${isActive}"
                        data-tab-id="${tab.id}"
                        class="py-2.5 px-2 rounded-xl text-[11px] sm:text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer truncate ${
                            isActive
                                ? "bg-[#e8ecf1] shadow-neu-sm text-blue-600"
                                : "text-slate-500 hover:text-slate-700"
                        }">
                    <span class="hidden sm:inline">${tab.label}</span>
                    <span class="sm:hidden">${tab.shortLabel || tab.label}</span>
                </button>
            `;
        }).join("");

        tabsContainer.querySelectorAll("button[data-tab-id]").forEach(btn => {
            btn.addEventListener("click", () => {
                activeTabId = btn.dataset.tabId;
                renderTabs();
                renderActiveLinks();
            });
        });
    }

    function renderActiveLinks() {
        const currentTab = tabs.find(t => t.id === activeTabId) || tabs[0];
        linksContainer.innerHTML = currentTab.links.map(link => `
            <a href="${link.url}"
               ${link.external ? 'target="_blank" rel="noopener noreferrer"' : ''}
               class="group w-full flex items-center justify-between px-5 py-3.5 rounded-2xl bg-[#e8ecf1] shadow-neu-flat hover:shadow-neu-inset active:shadow-neu-inset text-slate-700 transition-all duration-200">
                <div class="flex items-center gap-4">
                    <span class="w-10 h-10 rounded-xl bg-[#e8ecf1] shadow-neu-inset-sm flex items-center justify-center text-blue-600 group-hover:text-sky-600 transition-colors duration-200">
                        <i class="${link.icon} text-sm"></i>
                    </span>
                    <span class="text-sm sm:text-[15px] font-semibold tracking-wide text-slate-700 group-hover:text-slate-900 transition-colors">
                        ${link.label}
                    </span>
                </div>
                <i class="fa-solid fa-arrow-up-right-from-square text-xs text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"></i>
            </a>
        `).join("");
    }

    renderTabs();
    renderActiveLinks();

    // Render Compact Social Icon Row
    const socialsContainer = document.getElementById("socials-container");
    socialsContainer.innerHTML = socials.map(social => `
        <a href="${social.url}"
           target="_blank"
           rel="noopener noreferrer"
           aria-label="${social.label}"
           title="${social.label}"
           class="w-12 h-12 rounded-full bg-[#e8ecf1] shadow-neu-sm hover:shadow-neu-inset-sm active:shadow-neu-inset flex items-center justify-center text-slate-600 hover:text-blue-600 transition-all duration-200">
            <i class="${social.icon} text-base"></i>
        </a>
    `).join("");

    // Attach Share / Copy Link Button Listener
    const shareBtn = document.getElementById("share-btn");
    shareBtn.addEventListener("click", () => {
        copyToClipboard(profile.shareUrl || window.location.href);
    });

    // Attach QR Code Modal Listeners
    const qrBtn = document.getElementById("qr-btn");
    const qrModal = document.getElementById("qr-modal");
    const qrModalCard = document.getElementById("qr-modal-card");
    const qrCloseBtn = document.getElementById("qr-close-btn");
    const qrImage = document.getElementById("qr-image");
    const qrUrlLabel = document.getElementById("qr-url-label");

    const targetUrl = profile.shareUrl || window.location.href;
    qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(targetUrl)}&color=1e3a8a&bgcolor=ffffff`;
    qrImage.onerror = () => {
        qrImage.src = "https://placehold.co/200x200/ffffff/1e3a8a?text=QR+Code";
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

// Initialize on DOM ready
document.addEventListener("DOMContentLoaded", renderPage);