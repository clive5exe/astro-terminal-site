// The app's window, working. Made from hero-live.js (docs/design/website): the whole 45-second tour in the first screen's iPad,
// and single scenes of it, cut to size, in the sections below.
// Astro Terminal hero, "Level up": a 45-second loop of short scenes in one window.
//  0.0  a deploy streams on api-1; the window splits, a backup runs beside it and fails
//  6.0  Ask: a press on the error line, the answer in a popover on the device, Insert at prompt
//  9.6  Paste to connect: ⌘K, an ssh line, Add server, the checklist with the fingerprint, a new tab
// 15.0  Cloud (Pro): Start a stopped AWS machine; the bar counts the seconds, then its shell is there
// 19.8  Health (Pro): worker-1 amber, pg-primary red; its details with each metric in colour
// 24.2  Run on servers (Pro): one command on three servers from the group's menu
// 29.0  Kubernetes (Pro): a pod crashes and sorts to the top; "2 failing" filters
// 33.8  An agent asks on another tab: a hand on the tab and in the sidebar
// 38.0  The network drops: the frame freezes in grey, the small bar says Reconnecting, and it comes back
// Everything is made up; addresses are private or documentation ranges. Reduce Motion shows one still.
/* the nine dots, for every window and the iPhone: one circles the middle, once a second, everywhere in step; all nine light up when it worked */
window.AstroDots = (() => {
    const RING = [0, 1, 2, 5, 8, 7, 6, 3], trail = (a) => Math.max(0, 1 - a) ** 1.5;
    return {
        svg: `<svg class="dm" viewBox="0 0 16 16">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<circle cx="${2.2 + (i % 3) * 5.8}" cy="${2.2 + Math.floor(i / 3) * 5.8}" r="1.8"/>`).join("")}</svg>`,
        // an agent at work, or a command that reports its progress: three short lines (10, 14 and 7 of 24), each shorter and longer in turn
        work: '<svg class="wl" viewBox="0 0 24 24"><path d="M5 7.5h10"/><path d="M5 12h14"/><path d="M5 16.5h7"/></svg>',
        retry: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="stroke-width:2"><path d="M19.5 12a7.5 7.5 0 1 1-2.3-5.4M19.7 3.8v4h-4"/></svg>',
        run(nodes, now) {
            const p = ((now / 1000) % 1) * 8, v = Array(9).fill(0); RING.forEach((d, i) => { v[d] = trail(((p - i + 8) % 8) / 5); });
            for (const e of nodes) { const full = e.closest(".full"); for (let i = 0; i < 9; i++) e.children[i].style.opacity = full ? 1 : (0.16 + 0.84 * v[i]).toFixed(3); }
        },
    };
})();
window.AstroLive = (host, o = {}) => {
    if (o.small && window.innerWidth < 760) o = { ...o, ...o.small };
    const live = document.createElement("div");
    live.className = "live hb" + (o.size ? " cut" : "");
    live.setAttribute("aria-hidden", "true");
    host.appendChild(live);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const OS = {"ubuntu": "M17.61.455a3.41 3.41 0 0 0-3.41 3.41 3.41 3.41 0 0 0 3.41 3.41 3.41 3.41 0 0 0 3.41-3.41 3.41 3.41 0 0 0-3.41-3.41zM12.92.8C8.923.777 5.137 2.941 3.148 6.451a4.5 4.5 0 0 1 .26-.007 4.92 4.92 0 0 1 2.585.737A8.316 8.316 0 0 1 12.688 3.6 4.944 4.944 0 0 1 13.723.834 11.008 11.008 0 0 0 12.92.8zm9.226 4.994a4.915 4.915 0 0 1-1.918 2.246 8.36 8.36 0 0 1-.273 8.303 4.89 4.89 0 0 1 1.632 2.54 11.156 11.156 0 0 0 .559-13.089zM3.41 7.932A3.41 3.41 0 0 0 0 11.342a3.41 3.41 0 0 0 3.41 3.409 3.41 3.41 0 0 0 3.41-3.41 3.41 3.41 0 0 0-3.41-3.41zm2.027 7.866a4.908 4.908 0 0 1-2.915.358 11.1 11.1 0 0 0 7.991 6.698 11.234 11.234 0 0 0 2.422.249 4.879 4.879 0 0 1-.999-2.85 8.484 8.484 0 0 1-.836-.136 8.304 8.304 0 0 1-5.663-4.32zm11.405.928a3.41 3.41 0 0 0-3.41 3.41 3.41 3.41 0 0 0 3.41 3.41 3.41 3.41 0 0 0 3.41-3.41 3.41 3.41 0 0 0-3.41-3.41z", "redhat": "M16.009 13.386c1.577 0 3.86-.326 3.86-2.202a1.765 1.765 0 0 0-.04-.431l-.94-4.08c-.216-.898-.406-1.305-1.982-2.093-1.223-.625-3.888-1.658-4.676-1.658-.733 0-.947.946-1.822.946-.842 0-1.467-.706-2.255-.706-.757 0-1.25.515-1.63 1.576 0 0-1.06 2.99-1.197 3.424a.81.81 0 0 0-.028.245c0 1.162 4.577 4.974 10.71 4.974m4.101-1.435c.218 1.032.218 1.14.218 1.277 0 1.765-1.984 2.745-4.593 2.745-5.895.004-11.06-3.451-11.06-5.734a2.326 2.326 0 0 1 .19-.925C2.746 9.415 0 9.794 0 12.217c0 3.969 9.405 8.861 16.851 8.861 5.71 0 7.149-2.582 7.149-4.62 0-1.605-1.387-3.425-3.887-4.512", "arch": "M11.39.605C10.376 3.092 9.764 4.72 8.635 7.132c.693.734 1.543 1.589 2.923 2.554-1.484-.61-2.496-1.224-3.252-1.86C6.86 10.842 4.596 15.138 0 23.395c3.612-2.085 6.412-3.37 9.021-3.862a6.61 6.61 0 01-.171-1.547l.003-.115c.058-2.315 1.261-4.095 2.687-3.973 1.426.12 2.534 2.096 2.478 4.409a6.52 6.52 0 01-.146 1.243c2.58.505 5.352 1.787 8.914 3.844-.702-1.293-1.33-2.459-1.929-3.57-.943-.73-1.926-1.682-3.933-2.713 1.38.359 2.367.772 3.137 1.234-6.09-11.334-6.582-12.84-8.67-17.74zM22.898 21.36v-.623h-.234v-.084h.562v.084h-.234v.623h.331v-.707h.142l.167.5.034.107a2.26 2.26 0 01.038-.114l.17-.493H24v.707h-.091v-.593l-.206.593h-.084l-.205-.602v.602h-.091", "alma": "M23.994 15.133c.079 1.061-.668 1.927-1.69 2.005a1.8 1.8 0 0 1-1.928-1.651c-.078-1.062.63-1.849 1.691-1.967 1.023-.078 1.849.59 1.927 1.613zm-12.623 4.955c-.944 0-1.73.786-1.73 1.809 0 1.14.747 1.848 1.887 1.848.904-.04 1.691-.865 1.691-1.809 0-.983-.904-1.848-1.848-1.848zm1.061-9.675c-.039-.865-.078-1.73.08-2.556.156-.944.314-1.887.904-2.674.707-.983 1.809-.944 2.399.118.314.511.432 1.062.471 1.652 0 .354.158.432.472.393.944-.157 1.888-.157 2.792.197.118.039.236.118.394 0 .314-.276.393-1.652.196-2.006-.354-.63-.904-.55-1.455-.55-.629.039-1.18-.158-1.612-.67-.393-.471-.511-1.06-.59-1.65-.04-.276-.079-.512-.315-.709-.55-.55-1.809-.432-2.477.118-2.556 2.045-2.989 5.467-1.534 8.18.04.118.118.236.275.157zm7.984 3.658c.354-.511.865-.747 1.415-.983a.973.973 0 0 0 .59-.472c.354-.669-.078-1.81-.747-2.36-2.595-2.006-5.938-1.612-8.18.433-.118.078-.157.196-.078.314.786-.236 1.612-.472 2.477-.51.905-.08 1.848-.158 2.753.235 1.14.472 1.337 1.534.472 2.36-.393.393-.905.668-1.455.825-.315.08-.354.236-.236.551.354.865.59 1.77.472 2.753-.04.157-.079.275.078.393.354.236 1.691 0 1.967-.275.511-.472.314-1.023.196-1.534-.157-.63-.078-1.219.276-1.73zm-7.197-2.045c-.118-.079-.197-.118-.315 0 .472.708.905 1.455 1.259 2.241.314.866.668 1.73.55 2.714-.118 1.18-1.1 1.69-2.123 1.101-.511-.275-.905-.669-1.22-1.14-.196-.276-.393-.276-.629-.08-.747.63-1.533 1.102-2.516 1.26-.158 0-.315 0-.394.157-.118.393.472 1.612.826 1.809.59.354 1.062 0 1.534-.276.55-.314 1.101-.432 1.73-.236.59.197.983.63 1.337 1.102.158.196.315.353.63.432.747.197 1.77-.59 2.084-1.376 1.18-3.028-.157-6.135-2.753-7.708zm-2.556 2.438c.472-.669.826-1.416.983-2.202-.157-.04-.197.04-.315.078-.904.944-1.848 1.849-3.067 2.478-.472.236-.983.433-1.534.433-.865 0-1.376-.551-1.298-1.416a2.92 2.92 0 0 1 .787-1.849c.236-.275.236-.432-.04-.668-.786-.55-1.494-1.22-1.848-2.124-.078-.275-.275-.275-.51-.157a4.293 4.293 0 0 0-.434.236c-1.022.63-1.14 1.416-.275 2.28.63.63.944 1.338.708 2.203-.118.433-.354.747-.63 1.101a.95.95 0 0 0-.235.787c.079.747.826 1.494 1.73 1.573 2.517.236 4.562-.63 5.978-2.753zm-4.68-5.152c1.376 1.18 3.067 1.455 4.837 1.377.157 0 .315 0 .354-.118.04-.197-.157-.197-.275-.236-.826-.354-1.691-.63-2.438-1.14S6.848 8.25 6.534 7.266c-.236-.747.078-1.415.825-1.651.669-.236 1.337-.236 1.967 0 .393.157.55.078.629-.354.118-.747.354-1.455.826-2.085.55-.786.55-.865-.354-1.376-.04 0-.04-.04-.079-.04-.865-.471-1.534-.196-1.848.709-.472 1.376-1.377 1.887-2.832 1.612-.196-.04-.393-.079-.472-.079-.747.118-1.18.55-1.297 1.14-.158 1.81.786 3.107 2.084 4.17zm-2.32 3.658c-.079-.944-1.023-1.652-2.045-1.534-.905.079-1.691 1.022-1.613 1.966.08.983 1.023 1.77 1.967 1.652 1.14-.079 1.73-1.18 1.69-2.084zm15.18-8.298c.943-.079 1.73-.983 1.651-1.927-.078-.983-1.022-1.77-2.005-1.691-1.023.079-1.73.983-1.652 1.966s.983 1.73 2.006 1.652zm-12.27-.826c1.062-.157 1.77-1.023 1.652-2.045C8.107.897 7.163.149 6.18.267c-1.062.118-1.691.944-1.573 2.085.118.865 1.061 1.612 1.966 1.494z", "alpine": "M5.998 1.607L0 12l5.998 10.393h12.004L24 12 18.002 1.607H5.998zM9.965 7.12L12.66 9.9l1.598 1.595.002-.002 2.41 2.363c-.2.14-.386.252-.563.344a3.756 3.756 0 01-.496.217 2.702 2.702 0 01-.425.111c-.131.023-.25.034-.358.034-.13 0-.242-.014-.338-.034a1.317 1.317 0 01-.24-.072.95.95 0 01-.2-.113l-1.062-1.092-3.039-3.041-1.1 1.053-3.07 3.072a.974.974 0 01-.2.111 1.274 1.274 0 01-.237.073c-.096.02-.209.033-.338.033-.108 0-.227-.009-.358-.031a2.7 2.7 0 01-.425-.114 3.748 3.748 0 01-.496-.217 5.228 5.228 0 01-.563-.343l6.803-6.727zm4.72.785l4.579 4.598 1.382 1.353a5.24 5.24 0 01-.564.344 3.73 3.73 0 01-.494.217 2.697 2.697 0 01-.426.111c-.13.023-.251.034-.36.034-.129 0-.241-.014-.337-.034a1.285 1.285 0 01-.385-.146c-.033-.02-.05-.036-.053-.04l-1.232-1.218-2.111-2.111-.334.334L12.79 9.8l1.896-1.897zm-5.966 4.12v2.529a2.128 2.128 0 01-.356-.035 2.765 2.765 0 01-.422-.116 3.708 3.708 0 01-.488-.214 5.217 5.217 0 01-.555-.34l1.82-1.825Z", "rocky": "M23.332 15.957c.433-1.239.668-2.57.668-3.957 0-6.627-5.373-12-12-12S0 5.373 0 12c0 3.28 1.315 6.251 3.447 8.417L15.62 8.245l3.005 3.005zm-2.192 3.819l-5.52-5.52L6.975 22.9c1.528.706 3.23 1.1 5.025 1.1 3.661 0 6.94-1.64 9.14-4.224z", "freebsd": "M23.682 2.406c-.001-.149-.097-.187-.24-.189h-.25v.659h.108v-.282h.102l.17.282h.122l-.184-.29c.102-.012.175-.065.172-.18zm-.382.096v-.193h.13c.06-.002.145.011.143.089.005.09-.08.107-.153.103h-.12zM21.851 1.49c1.172 1.171-2.077 6.319-2.626 6.869-.549.548-1.944.044-3.115-1.128-1.172-1.171-1.676-2.566-1.127-3.115.549-.55 5.697-3.798 6.868-2.626zM1.652 6.61C.626 4.818-.544 2.215.276 1.395c.81-.81 3.355.319 5.144 1.334A11.003 11.003 0 0 0 1.652 6.61zm18.95.418a10.584 10.584 0 0 1 1.368 5.218c0 5.874-4.762 10.636-10.637 10.636C5.459 22.882.697 18.12.697 12.246.697 6.371 5.459 1.61 11.333 1.61c1.771 0 3.441.433 4.909 1.199-.361.201-.69.398-.969.574-.428-.077-.778-.017-.998.202-.402.402-.269 1.245.263 2.2.273.539.701 1.124 1.25 1.674.103.104.208.202.315.297 1.519 1.446 3.205 2.111 3.829 1.486.267-.267.297-.728.132-1.287.167-.27.35-.584.538-.927zm2.814-5.088c-.322 0-.584.266-.584.595s.261.595.584.595c.323 0 .584-.266.584-.595s-.261-.595-.584-.595zm0 1.087c-.252 0-.457-.22-.457-.492s.204-.492.457-.492c.252 0 .457.22.457.492s-.204.492-.457.492z", "k8s": "M10.204 14.35l.007.01-.999 2.413a5.171 5.171 0 0 1-2.075-2.597l2.578-.437.004.005a.44.44 0 0 1 .484.606zm-.833-2.129a.44.44 0 0 0 .173-.756l.002-.011L7.585 9.7a5.143 5.143 0 0 0-.73 3.255l2.514-.725.002-.009zm1.145-1.98a.44.44 0 0 0 .699-.337l.01-.005.15-2.62a5.144 5.144 0 0 0-3.01 1.442l2.147 1.523.004-.002zm.76 2.75l.723.349.722-.347.18-.78-.5-.623h-.804l-.5.623.179.779zm1.5-3.095a.44.44 0 0 0 .7.336l.008.003 2.134-1.513a5.188 5.188 0 0 0-2.992-1.442l.148 2.615.002.001zm10.876 5.97l-5.773 7.181a1.6 1.6 0 0 1-1.248.594l-9.261.003a1.6 1.6 0 0 1-1.247-.596l-5.776-7.18a1.583 1.583 0 0 1-.307-1.34L2.1 5.573c.108-.47.425-.864.863-1.073L11.305.513a1.606 1.606 0 0 1 1.385 0l8.345 3.985c.438.209.755.604.863 1.073l2.062 8.955c.108.47-.005.963-.308 1.34zm-3.289-2.057c-.042-.01-.103-.026-.145-.034-.174-.033-.315-.025-.479-.038-.35-.037-.638-.067-.895-.148-.105-.04-.18-.165-.216-.216l-.201-.059a6.45 6.45 0 0 0-.105-2.332 6.465 6.465 0 0 0-.936-2.163c.052-.047.15-.133.177-.159.008-.09.001-.183.094-.282.197-.185.444-.338.743-.522.142-.084.273-.137.415-.242.032-.024.076-.062.11-.089.24-.191.295-.52.123-.736-.172-.216-.506-.236-.745-.045-.034.027-.08.062-.111.088-.134.116-.217.23-.33.35-.246.25-.45.458-.673.609-.097.056-.239.037-.303.033l-.19.135a6.545 6.545 0 0 0-4.146-2.003l-.012-.223c-.065-.062-.143-.115-.163-.25-.022-.268.015-.557.057-.905.023-.163.061-.298.068-.475.001-.04-.001-.099-.001-.142 0-.306-.224-.555-.5-.555-.275 0-.499.249-.499.555l.001.014c0 .041-.002.092 0 .128.006.177.044.312.067.475.042.348.078.637.056.906a.545.545 0 0 1-.162.258l-.012.211a6.424 6.424 0 0 0-4.166 2.003 8.373 8.373 0 0 1-.18-.128c-.09.012-.18.04-.297-.029-.223-.15-.427-.358-.673-.608-.113-.12-.195-.234-.329-.349-.03-.026-.077-.062-.111-.088a.594.594 0 0 0-.348-.132.481.481 0 0 0-.398.176c-.172.216-.117.546.123.737l.007.005.104.083c.142.105.272.159.414.242.299.185.546.338.743.522.076.082.09.226.1.288l.16.143a6.462 6.462 0 0 0-1.02 4.506l-.208.06c-.055.072-.133.184-.215.217-.257.081-.546.11-.895.147-.164.014-.305.006-.48.039-.037.007-.09.02-.133.03l-.004.002-.007.002c-.295.071-.484.342-.423.608.061.267.349.429.645.365l.007-.001.01-.003.129-.029c.17-.046.294-.113.448-.172.33-.118.604-.217.87-.256.112-.009.23.069.288.101l.217-.037a6.5 6.5 0 0 0 2.88 3.596l-.09.218c.033.084.069.199.044.282-.097.252-.263.517-.452.813-.091.136-.185.242-.268.399-.02.037-.045.095-.064.134-.128.275-.034.591.213.71.248.12.556-.007.69-.282v-.002c.02-.039.046-.09.062-.127.07-.162.094-.301.144-.458.132-.332.205-.68.387-.897.05-.06.13-.082.215-.105l.113-.205a6.453 6.453 0 0 0 4.609.012l.106.192c.086.028.18.042.256.155.136.232.229.507.342.84.05.156.074.295.145.457.016.037.043.09.062.129.133.276.442.402.69.282.247-.118.341-.435.213-.71-.02-.039-.045-.096-.065-.134-.083-.156-.177-.261-.268-.398-.19-.296-.346-.541-.443-.793-.04-.13.007-.21.038-.294-.018-.022-.059-.144-.083-.202a6.499 6.499 0 0 0 2.88-3.622c.064.01.176.03.213.038.075-.05.144-.114.28-.104.266.039.54.138.87.256.154.06.277.128.448.173.036.01.088.019.13.028l.009.003.007.001c.297.064.584-.098.645-.365.06-.266-.128-.537-.423-.608zM16.4 9.701l-1.95 1.746v.005a.44.44 0 0 0 .173.757l.003.01 2.526.728a5.199 5.199 0 0 0-.108-1.674A5.208 5.208 0 0 0 16.4 9.7zm-4.013 5.325a.437.437 0 0 0-.404-.232.44.44 0 0 0-.372.233h-.002l-1.268 2.292a5.164 5.164 0 0 0 3.326.003l-1.27-2.296h-.01zm1.888-1.293a.44.44 0 0 0-.27.036.44.44 0 0 0-.214.572l-.003.004 1.01 2.438a5.15 5.15 0 0 0 2.081-2.615l-2.6-.44-.004.005z"};
    const os = (k) => (k === "layers" ? ic.layers : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${OS[k]}"/></svg>`);
    const ic = {
        search: '<svg viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m12.6 12.6 4.4 4.4"/></svg>',
        plus: '<svg viewBox="0 0 20 20"><path d="M10 4v12M4 10h12"/></svg>',
        side: '<svg viewBox="0 0 20 20"><rect x="2.5" y="4" width="15" height="12" rx="2.5"/><path d="M7.5 4v12"/></svg>',
        chev: '<svg viewBox="0 0 20 20"><path d="m6 8 4 4 4-4"/></svg>',
        chev2: '<svg viewBox="0 0 20 20"><path d="m8 6 4 4-4 4"/></svg>',
        cloud: '<svg viewBox="0 0 20 20"><path d="M6 15.5h8.5a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 5.2 8a3.8 3.8 0 0 0 .8 7.5z"/></svg>',
        x: '<svg viewBox="0 0 20 20"><path d="m6 6 8 8m0-8-8 8"/></svg>',
        shield: '<svg viewBox="0 0 20 20"><path d="M10 2.6 4.2 4.8v4.5c0 3.7 2.5 6.4 5.8 7.9 3.3-1.5 5.8-4.2 5.8-7.9V4.8z"/><rect x="7.6" y="9" width="4.8" height="3.8" rx=".8"/><path d="M8.6 9V7.9a1.4 1.4 0 0 1 2.8 0V9"/></svg>',
        gear: '<svg viewBox="0 0 24 24"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>',
        power: '<svg viewBox="0 0 20 20"><path d="M10 3.2v6.6"/><path d="M6.1 5.6a6.2 6.2 0 1 0 7.8 0"/></svg>',
        spin: window.AstroDots.svg, retry: window.AstroDots.retry, work: window.AstroDots.work,
        pause: '<svg viewBox="0 0 24 24" style="fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round"><path d="M8.7 6.5v11M15.3 6.5v11"/></svg>',
        live: '<svg viewBox="0 0 24 24" style="stroke-width:1.8"><circle cx="12" cy="12" r="1.7" fill="currentColor"/><path d="M8.3 15.7a5.2 5.2 0 0 1 0-7.4M15.7 8.3a5.2 5.2 0 0 1 0 7.4M5.4 18.6a9.3 9.3 0 0 1 0-13.2M18.6 5.4a9.3 9.3 0 0 1 0 13.2"/></svg>',
        gauge: '<svg viewBox="0 0 24 24" style="fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round"><circle cx="12" cy="12" r="9.3"/><path d="M12 13.6V7.4"/><circle cx="12" cy="14.6" r="1.5" fill="currentColor"/><path d="M6.9 14.3h.01M7.6 9.2h.01M16.4 9.2h.01M17.1 14.3h.01" stroke-width="1.9"/></svg>',
        layers: '<svg viewBox="0 0 24 24" style="fill:none;stroke:currentColor;stroke-width:1.9;stroke-linejoin:round;stroke-linecap:round"><path d="m12 3.6 8.6 4.5L12 12.6 3.4 8.1zM3.4 12.1l8.6 4.5 8.6-4.5M3.4 16.1l8.6 4.5 8.6-4.5"/></svg>',
        hand: '<svg viewBox="0 0 20 20"><path d="M8.2 3.2a1.1 1.1 0 0 1 2.2 0v5.4h.5V4.1a1.1 1.1 0 0 1 2.2 0v4.6h.5V5.6a1.1 1.1 0 0 1 2.2 0v6.2c0 3.3-2.2 5.6-5.3 5.6-2 0-3.3-.9-4.4-2.6L3.6 11a1.2 1.2 0 0 1 1.9-1.4l1.3 1.6V5a1.1 1.1 0 0 1 2.2 0v3.6h.2z"/></svg>',
        rack: '<svg viewBox="0 0 20 20"><rect x="3" y="3.5" width="14" height="5.5" rx="1.6"/><rect x="3" y="11" width="14" height="5.5" rx="1.6"/><path d="M6 6.25h.01M6 13.75h.01"/></svg>',
        lines: '<svg viewBox="0 0 20 20"><path d="M4 5h12M8 10h8M4 15h12M4 8.5l2 1.5-2 1.5"/></svg>',
        copy: '<svg viewBox="0 0 20 20"><rect x="7" y="7" width="9.5" height="9.5" rx="2"/><path d="M13 4.5A1.5 1.5 0 0 0 11.5 3.5h-6a2 2 0 0 0-2 2v6A1.5 1.5 0 0 0 4.5 13"/></svg>',
        insert: '<svg viewBox="0 0 20 20"><path d="M3.5 6.5 6.5 9l-3 2.5M9 5h7.5M9 9h7.5M9 13h7.5"/></svg>',
        up: '<svg viewBox="0 0 20 20"><path d="M10 15.5v-11M5.5 9 10 4.5 14.5 9"/></svg>',
        check: '<svg viewBox="0 0 20 20"><path d="m5 10.5 3.2 3.1L15 6.8"/></svg>',
        shieldk: '<svg viewBox="0 0 20 20"><path d="M10 2.6 4.2 4.8v4.5c0 3.7 2.5 6.4 5.8 7.9 3.3-1.5 5.8-4.2 5.8-7.9V4.8z"/></svg>',
        run: '<svg class="f" viewBox="0 0 20 20"><path d="M6.5 4.6v10.8a.6.6 0 0 0 .9.5l8.6-5.4a.6.6 0 0 0 0-1L7.4 4.1a.6.6 0 0 0-.9.5z"/></svg>',
        warn: '<svg class="f" viewBox="0 0 20 20"><path d="M8.7 3.4a1.5 1.5 0 0 1 2.6 0l6.4 11.2a1.5 1.5 0 0 1-1.3 2.2H3.6a1.5 1.5 0 0 1-1.3-2.2z"/><path d="M10 7.6v4.2M10 14.3h.01" stroke="#120706" stroke-width="1.8" stroke-linecap="round"/></svg>',
        term: '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="6.6" stroke-dasharray="2.55 2.6"/></svg>',
        done: '<svg viewBox="0 0 20 20"><path d="m4.5 10.5 3.6 3.5 7.4-8"/></svg>',
    };
    ic.pend = ic.spin; ic.idle = ic.run; ic.bad = ic.warn;
    const hand = `<span class="hb-hand">${ic.hand}</span>`;
    const sp = `<span class="hb-ic sp spin">${ic.spin}</span>`;

    // ---------- the window ----------
    const srv = (id, o, extra = "") => `<div class="hb-srv${o.off ? " off" : ""}${o.open ? " open" : ""}${o.later ? " hb-later" : ""}" data-srv="${id}"><span class="hb-st">${o.off ? ic.power : ""}</span><span class="hb-os">${os(o.os)}</span><b>${id}</b><span class="hb-state${o.off ? " chip done" : " hide"}">${o.off ? "Stopped" : ""}</span><span class="hb-ic hb-more">${ic.chev2}</span></div>${extra && `<div class="hb-ses ov${o.later || o.off ? " hb-later" : ""}" data-ov="${id}"><span class="hb-os">${ic.gauge}</span><span class="hb-tx"><b>Overview</b></span></div>`}${extra}`;
    const ses = (id, mark, sub, o = {}) => `<div class="hb-ses${o.on ? " on" : ""}${o.later ? " hb-later" : ""}" data-ses="${id}"><span class="hb-os">${os(mark)}</span>${hand}${sp}<span class="wk">${ic.work}</span><span class="hb-tx"><b>${id}</b><span>${sub}</span></span></div>`;
    const krow = (id, tag) => `<div class="hb-srv" data-k="${id}"><span class="hb-os">${os("k8s")}</span><b>${id}</b><span class="hb-tag">${tag}</span></div>`;
    const tab = (id, mark, host, later) => `<div class="hb-tab${later ? " hb-later" : ""}" data-tab="${id}"><span class="hb-os">${os(mark)}</span>${hand}${sp}<b>${id}</b><span class="h">${host}</span><span class="hb-ic hb-x">${ic.x}</span></div>`;
    const step = (k, name, word) => `<div class="ck" data-ck="${k}"><span class="g"><i class="o"></i>${ic.spin}<i class="gd">${ic.check}</i><i class="hn">${ic.hand}</i></span><b>${name}</b><span class="ms">${word || ""}</span></div>`;
    const runRow = (id, mark) => `<div class="rr" data-rr="${id}"><span class="g"><i class="sq"></i>${ic.spin}${ic.check}<i class="xx">${ic.x}</i></span><span class="hb-os">${os(mark)}</span><b>${id}</b><span class="nt"></span></div>`;
    live.innerHTML = `
    <div class="hb-app">
        <div class="hb-side">
            <div class="hb-top"><div class="hb-search"><span class="hb-ic">${ic.search}</span>Search<kbd>⌘K</kbd></div><span class="hb-ic hb-tool">${ic.plus}</span><span class="hb-ic hb-tool">${ic.side}</span></div>
            <div class="hb-list">
                <div class="hb-h">Clusters<span class="hb-ic hb-chev">${ic.chev}</span><span class="hb-ic">${ic.plus}</span></div>
                ${krow("shop-prod", "EKS")}
                <div class="hb-h hb-gap">Servers<span class="hb-ic hb-chev">${ic.chev}</span><span class="hb-ic">${ic.plus}</span></div>
                ${srv("10.0.4.12", { os: "ubuntu", open: true, later: true }, ses("shell", "ubuntu", "main", { later: true }))}
                <div class="hb-grp" data-grp="shop-prod"><span class="hb-ic hb-chev">${ic.chev}</span><i>AWS</i>shop-prod</div>
                ${srv("api-1", { os: "ubuntu", open: true }, ses("deploy", "ubuntu", "infra", { on: true }))}
                ${srv("api-2", { os: "ubuntu", off: true }, ses("release", "ubuntu", "api", { later: true }))}
                ${srv("worker-1", { os: "arch" })}
                ${srv("pg-primary", { os: "redhat", open: true }, ses("htop", "redhat", "db"))}
                ${srv("staging", { os: "ubuntu", open: true }, ses("agent", "ubuntu", "qa"))}
                ${srv("staging-db", { os: "rocky", off: true })}
                <div class="hb-grp fold"><span class="hb-ic hb-chev">${ic.chev}</span><i>Hetzner</i>tools<span class="hb-n">2</span></div>
                <div class="hb-grp fold"><span class="hb-ic hb-chev">${ic.chev}</span><i>Proxmox</i>office<span class="hb-n">3</span></div>
                <div class="hb-h hb-gap">Files<span class="hb-ic hb-chev">${ic.chev}</span><span class="hb-ic">${ic.plus}</span></div>
                <div class="hb-file"><span class="hb-tile">${ic.plus}</span><b style="font-weight:500;color:#a8a8a8">Link a folder…</b></div>
            </div>
            <div class="hb-foot"><span class="hb-tile">${ic.gear}</span>Settings</div>
        </div>
        <div class="hb-card">
            <div class="hb-tabs">
                ${tab("deploy", "ubuntu", "api-1")}${tab("htop", "redhat", "pg-primary")}${tab("shop-prod", "layers", "shop")}${tab("agent", "ubuntu", "staging")}${tab("shell", "ubuntu", "10.0.4.12", true)}${tab("release", "ubuntu", "api-2", true)}
                <span class="hb-ic hb-add">${ic.plus}</span>
                <div class="hb-info"></div>
            </div>
            <div class="hb-term" data-pane="L"></div>
            <div class="hb-term hb-term2" data-pane="R"></div>
            <div class="kb"></div>
            <div class="hb-line"><span class="g">${ic.spin}</span><b></b><span class="hb-ic"></span></div>
            <div class="hb-pop">
                <div class="hd"><span class="hb-os">${os("redhat")}</span><div><b>pg-primary</b><code>ec2-user@10.0.1.20</code></div><span class="hb-r">Live</span></div>
                <div class="kv">
                    <span>User</span><span>ec2-user</span>
                    <span>Host</span><span>10.0.1.20</span>
                    <span>Host key</span><span>ssh-ed25519 SHA256:Lq4mV0p2Ns7…</span>
                    <span>Latency</span><span>7 ms</span>
                    <span>Session</span><span>tmux · db · keeps running when you close the tab</span>
                    <span>Health</span><span><span class="hi-g">load 1.85</span> · <span class="hi-a">mem 88%</span> · <span class="hi-r">disk 93%</span> · up 40d</span>
                </div>
                <div class="bt"><span>Reconnect</span><span>Files</span><span class="x">Close tab</span></div>
            </div>
            <div class="ask">
                <div class="hd"><span class="hb-ic">${ic.lines}</span>Line 22 · backup on api-1<span class="hb-ic x">${ic.x}</span></div>
                <span class="pill">Explain</span>
                <p>The disk that holds <code>/mnt/backups</code> is full. It may be a different disk from the rest of the system, so check that one first.</p>
                <div class="cmd"><span>$</span> df -h /mnt/backups<span class="hb-ic">${ic.copy}</span></div>
                <div class="ins"><span class="btn"><span class="hb-ic">${ic.insert}</span>Insert at prompt</span><span>Typed, not run. You press Return.</span></div>
                <div class="fu">Ask a follow-up…<span class="hb-ic">${ic.up}</span></div>
            </div>
        </div>
        <div class="hb-menu" data-menu="api-2"><span class="it" data-it="start"><span class="hb-ic">${ic.power}</span>Start</span><span class="it">Copy address</span><span class="it">Rename…</span></div>
        <div class="hb-menu" data-menu="grp"><span class="it" data-it="run"><span class="hb-ic">${ic.rack}</span>Run on servers…</span><span class="it">Rename…</span><span class="it">Ungroup</span></div>
        <div class="hb-scrim"></div>
        <div class="pal">
            <div class="ps"><span class="hb-ic">${ic.search}</span><span class="q"></span><span class="car"></span><span class="ev">Everything <i>tab</i></span></div>
            <div class="pb"><div class="pl"><div class="sh">No matches</div><div class="pr"><span class="hb-tile">${ic.rack}</span><span class="t"></span></div></div>
            <div class="pv"><span class="hb-tile big">${ic.rack}</span><b class="t"></b><span>Paste an address or ssh command</span></div></div>
        </div>
        <div class="mdl chk">
            <div class="mh"><span class="hb-tile">${ic.rack}</span><div><b>Setting up 10.0.4.12</b><span>deploy@10.0.4.12:2222</span></div><span class="hb-ic">${ic.x}</span></div>
            ${step("con", "Connecting", "38 ms")}
            ${step("key", "Verifying host key", "Trusted")}
            <div class="fp"><div>
                <p>First connection. Check that this matches the server’s own key before you trust it.</p>
                <code>ED25519 SHA256:yn1svokB2sofE6OeNwgr9p/a2zv9zW8GPOgDcH6/618</code>
                <p class="kl">On the server: <span>ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub</span><span class="hb-ic">${ic.copy}</span></p>
                <div class="gob"><span class="btn q">Don’t trust</span><span class="btn trust">Trust and connect</span></div>
            </div></div>
            ${step("add", "Adding your key", "Added")}
            ${step("auth", "Signing in", "64 ms")}
            ${step("sh", "Starting shell", "")}
        </div>
        <div class="mdl rmod">
            <div class="mh"><b>Run on servers</b><span class="hb-ic">${ic.x}</span></div>
            <div class="cw"><span class="q"></span><span class="car"></span></div>
            <div class="compose">
                <div class="note">Runs over SSH, 6 at a time, without a terminal: no prompts or full-screen programs.</div>
                <div class="sh">Servers</div>
                <div class="gh"><i>AWS</i>shop-prod</div>
                ${["api-1:ubuntu", "api-2:ubuntu", "worker-1:arch", "pg-primary:redhat"].map((x) => { const [id, m] = x.split(":"); return `<div class="tk"><span class="cb">${ic.check}</span><span class="hb-os">${os(m)}</span><b>${id}</b>${id === "pg-primary" ? "<span>Needs Face ID · run it from a tab</span>" : ""}</div>`; }).join("")}
                <div class="mf"><span>pg-primary will be skipped</span><span class="btn go">Run on 3 servers <kbd>⌘</kbd><kbd>↩</kbd></span></div>
            </div>
            <div class="results">
                ${runRow("api-1", "ubuntu")}${runRow("api-2", "ubuntu")}${runRow("worker-1", "arch")}
                <div class="out">Unit nginx.service could not be found.</div>
                <div class="rr sk"><span class="g"><i class="sq on"></i></span><span class="hb-os">${os("redhat")}</span><b>pg-primary</b><span class="nt">Skipped: needs Face ID · run it from a tab</span></div>
                <div class="mf"><span class="sum"></span><span class="btn copy"><span class="hb-ic">${ic.copy}</span>Copy all output</span></div>
            </div>
        </div>
    </div>`;
    const app = live.querySelector(".hb-app");
    const kb = live.querySelector(".kb");
    const card = live.querySelector(".hb-card");
    const $ = (s) => live.querySelector(s);
    const $$ = (s) => live.querySelectorAll(s);
    const V = o.size ? [0, 0, ...o.size] : [0, 0, 1376, 1032], K = () => live.clientWidth / V[2];
    if (o.size) { host.style.setProperty("--ar", `${V[2]} / ${V[3]}`); app.style.width = `${V[2]}px`; app.style.height = `${V[3]}px`; app.classList.add("win"); if (o.full) app.classList.add("full"); if (o.scroll) app.style.setProperty("--scroll", `${o.scroll}px`); }
    const fit = () => { const k = K(); app.style.transform = `translate(${-V[0] * k}px, ${-V[1] * k}px) scale(${k})`; };
    fit();
    if ("ResizeObserver" in window) new ResizeObserver(fit).observe(live); else window.addEventListener("resize", fit);

    // The terminal's colours: Plain, the app's default theme.
    const PLAIN = { fg: "#e5e5e5", cursor: "#e5e5e5", ansi: ["#000000", "#ff5f56", "#28fe14", "#cdcd00", "#3b78ff", "#cd00cd", "#00cdcd", "#bfbfbf", "#767676", "#ff6e67", "#5ffa68", "#fffc67", "#6871ff", "#ff77ff", "#60fdff", "#ffffff"] };
    live.style.setProperty("--tf", PLAIN.fg);
    live.style.setProperty("--tc", PLAIN.cursor);
    PLAIN.ansi.forEach((c, i) => live.style.setProperty(`--t${i}`, c));

    // ---------- terminal panes (the left one is the whole terminal unless the window is split) ----------
    const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const span = (cls, s) => (cls ? `<span class="${cls}">${esc(s)}</span>` : esc(s));
    const pane = (k) => ({ el: $(`[data-pane="${k}"]`), lines: [], typed: null, cursor: "blink", dirty: true });
    const L = pane("L"), R = pane("R");
    const ROWS = (o.size ? Math.floor((o.size[1] - 16 - 74) / 18) : 52) - (o.foot || 0); // foot: rows left free above the bar
    const push = (p, h) => { p.lines.push(h); if (p.lines.length > ROWS) p.lines = p.lines.slice(-ROWS); p.dirty = true; };
    const set = (p, lines, pre) => { p.lines = lines.slice(-(pre ? ROWS - 1 : ROWS)); p.typed = pre ? { pre, text: "" } : null; p.cursor = "blink"; p.dirty = true; };
    const draw = (p) => {
        if (!p.dirty) return;
        p.dirty = false;
        let out = p.lines.join("\n");
        if (p.typed) {
            out += (p.lines.length ? "\n" : "") + p.typed.pre + esc(p.typed.text);
            if (p.cursor !== "none") out += `<span class="t-cur${p.cursor === "blink" ? " blink" : ""}"> </span>`;
        }
        p.el.innerHTML = out;
    };
    const render = () => { draw(L); draw(R); };
    const prompt = (user, host, dir) => span("t-dg", `${user}@${host}`) + span("t-w", ` ${dir}`) + span("t-y", " ❯ ");

    // ---------- chrome state ----------
    const INFO = {};
    let current = "deploy";
    const setInfo = () => { $(".hb-info").innerHTML = INFO[current] || ""; };
    const setTab = (id) => {
        current = id;
        $$(".hb-tab").forEach((el) => el.classList.toggle("on", el.dataset.tab === id));
        $$(".hb-ses").forEach((el) => el.classList.toggle("on", el.dataset.ses === id));
        $$("[data-k]").forEach((el) => el.classList.toggle("on", el.dataset.k === id));
        kb.classList.toggle("on", id === "shop-prod");
        L.el.style.display = id === "shop-prod" ? "none" : "";
        setInfo();
        tight();
    };
    const show = (sel) => $$(sel).forEach((el) => el.classList.add("shown"));
    const health = (id, text, tone) => {
        const el = $(`[data-srv="${id}"] .hb-state`);
        el.textContent = text;
        el.className = "hb-state" + (tone ? " " + tone : "") + (text ? "" : " hide");
    };
    const glyph = (id, g) => { $(`[data-srv="${id}"] .hb-st`).innerHTML = g ? ic[g] : ""; $(`[data-srv="${id}"]`).classList.toggle("busy", g === "spin"); $(`[data-srv="${id}"]`).classList.toggle("off", g === "power"); };
    const need = (on) => {
        $('[data-tab="agent"]').classList.toggle("need", on);
        const s = $('[data-ses="agent"]');
        s.classList.toggle("need", on);
        s.classList.toggle("lit", on);
        s.querySelector(".hb-tx span").textContent = on ? "Claude asks · rm -rf build" : "qa";
    };
    const work = (on) => { const s = $('[data-ses="agent"]'); s.classList.toggle("atwork", on); s.querySelector(".hb-tx span").textContent = on ? "Claude · working" : "qa"; };
    // the server names beside the tabs go when they no longer fit, then the words at the right
    const tight = () => {
        const bar = $(".hb-tabs"), over = () => bar.scrollWidth > bar.clientWidth + 1;
        bar.classList.remove("full");
        bar.classList.toggle("tight", [...$$(".hb-tab:not(.hb-later), .hb-tab.shown")].filter((el) => el.style.display !== "none").length > 4);
        if (over()) bar.classList.add("tight");
        if (over()) bar.classList.add("full");
    };
    const touch = document.createElement("div");
    touch.className = "hb-touch";
    app.appendChild(touch);
    const at2 = (el) => { const a = app.getBoundingClientRect(), r = el.getBoundingClientRect(), k = K(); return { x: (r.left - a.left) / k, y: (r.top - a.top) / k, w: r.width / k, h: r.height / k }; };
    let quiet = false;
    const press = (el, hold) => {
        if (quiet) return;
        const r = at2(el);
        touch.style.left = `${r.x + Math.min(r.w / 2, 70)}px`;
        touch.style.top = `${r.y + r.h / 2}px`;
        touch.classList.remove("on", "hold"); void touch.offsetWidth; touch.classList.add(hold ? "hold" : "on");
        el.classList.add("press");
        setTimeout(() => el.classList.remove("press"), hold ? 700 : 320);
        setTimeout(() => touch.classList.remove("on", "hold"), hold ? 1000 : 700);
    };
    // Glass popovers: the panel and its arrow are one shape (a mask on .gl), so the see-through glass
    // has no seam and no darker diamond where an arrow would overlap the panel. side: top | bottom | left;
    // at: where the arrow's tip sits along that side, from the panel's top-left corner.
    const GO = 12, GD = 10, GB = 12;
    let gid = 0;
    const glass = (el, side, at) => {
        if (!Number.isFinite(at)) return; // the window was taken off the page in the meantime
        let g = el.querySelector(":scope > .gl");
        if (!g) {
            g = document.createElement("i");
            g.className = "gl";
            const id = `hb-gl${++gid}`;
            g.innerHTML = `<svg><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".18" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity=".09"/></linearGradient></defs><path stroke="url(#${id})"/></svg>`;
            el.prepend(g);
        }
        const w = el.offsetWidth, h = el.offsetHeight, rr = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 14;
        const x0 = GO, y0 = GO, x1 = GO + w, y1 = GO + h, f = (n) => n.toFixed(1);
        const tip = (bx, by, tx, ty, ex, ey) => {
            // base start, tip, base end: straight flanks with a softly rounded tip
            const k = 0.28, ax = tx + (bx - tx) * k, ay = ty + (by - ty) * k, cx = tx + (ex - tx) * k, cy = ty + (ey - ty) * k;
            return ` L${f(bx)} ${f(by)} L${f(ax)} ${f(ay)} Q${f(tx)} ${f(ty)} ${f(cx)} ${f(cy)} L${f(ex)} ${f(ey)}`;
        };
        let d = `M${f(x0 + rr)} ${f(y0)}`;
        if (side === "top") d += tip(x0 + at - GB, y0, x0 + at, y0 - GD, x0 + at + GB, y0);
        d += ` L${f(x1 - rr)} ${f(y0)} A${rr} ${rr} 0 0 1 ${f(x1)} ${f(y0 + rr)} L${f(x1)} ${f(y1 - rr)} A${rr} ${rr} 0 0 1 ${f(x1 - rr)} ${f(y1)}`;
        if (side === "bottom") d += tip(x0 + at + GB, y1, x0 + at, y1 + GD, x0 + at - GB, y1);
        d += ` L${f(x0 + rr)} ${f(y1)} A${rr} ${rr} 0 0 1 ${f(x0)} ${f(y1 - rr)}`;
        if (side === "left") d += tip(x0, y0 + at + GB, x0 - GD, y0 + at, x0, y0 + at - GB);
        d += ` L${f(x0)} ${f(y0 + rr)} A${rr} ${rr} 0 0 1 ${f(x0 + rr)} ${f(y0)} Z`;
        // A mask, not a clip-path: Chrome clips a backdrop-filter to the mask but not to a path() clip.
        const m = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w + 2 * GO}" height="${h + 2 * GO}"><path d="${d}"/></svg>`)}")`;
        g.style.webkitMaskImage = g.style.maskImage = m;
        g.querySelector("path").setAttribute("d", d);
    };
    const menu = (name, row) => {
        const m = $(`[data-menu="${name}"]`);
        if (!row) { m.classList.remove("on"); return; }
        const r = at2(row);
        m.style.left = `${r.x + r.w - 14}px`;
        m.style.top = `${r.y + r.h / 2 - 22}px`;
        glass(m, "left", 22);
        m.classList.add("on");
    };
    // the bar at the bottom: it comes as a circle with the dots, opens, and closes the same way
    const line = $(".hb-line");
    const say = (word, sign, w) => { line.querySelector("b").innerHTML = word; line.querySelector(".hb-ic").innerHTML = sign; line.style.setProperty("--w", `${w}px`); line.classList.remove("full", "open"); line.classList.add("on"); };
    const modal = (sel, on) => { $(".hb-scrim").classList.toggle("on", on); app.classList.toggle("modal", on); $(sel).classList.toggle("on", on); };

    // ---------- Kubernetes: shop-prod, namespace shop (pods as on the approved board) ----------
    const pods = [
        ["cart-5d8f7b9c6-h2wpl", 1, 1, "run", "Running", 0, "52m", "ip-10-0-14-7.ec2.internal"],
        ["image-resizer-84c6f5d9b-l7vkd", 0, 1, "bad", "ImagePullBackOff", 0, "12m", "ip-10-0-15-201.ec2.internal"],
        ["search-7d5c8b4f9-pk3vd", 0, 1, "pend", "Pending", 0, "4m10s", "—"],
        ["worker-5f6b9c7d8-tw9mb", 0, 1, "pend", "Init:0/1", 0, "8s", "ip-10-0-14-7.ec2.internal"],
        ["checkout-6b4f9d7c5-zq8xn", 0, 1, "idle", "Running", 0, "41s", "ip-10-0-12-34.ec2.internal"],
        ["api-7c9d8b6f4-b6nqs", 1, 2, "term", "Terminating", 0, "3d2h", "ip-10-0-15-201.ec2.internal"],
        ["api-7c9d8b6f4-m8wzt", 2, 2, "run", "Running", 0, "3d2h", "ip-10-0-14-7.ec2.internal"],
        ["api-7c9d8b6f4-r5tjn", 2, 2, "run", "Running", 1, "3d2h", "ip-10-0-15-201.ec2.internal"],
        ["api-7c9d8b6f4-x2kqp", 2, 2, "run", "Running", 0, "3d2h", "ip-10-0-12-34.ec2.internal"],
        ["pg-0", 1, 1, "run", "Running", 0, "21d", "ip-10-0-12-34.ec2.internal"],
        ["pg-1", 1, 1, "run", "Running", 0, "21d", "ip-10-0-14-7.ec2.internal"],
        ["redis-0", 1, 1, "run", "Running", 0, "21d", "ip-10-0-15-201.ec2.internal"],
        ["worker-5f6b9c7d8-q4lrn", 1, 1, "run", "Running", 2, "28h", "ip-10-0-12-34.ec2.internal"],
        ["migrate-28911460-9xk2p", 0, 1, "done", "Completed", 0, "2h5m", "ip-10-0-14-7.ec2.internal"],
    ].map((p) => ({ name: p[0], ready: p[1], total: p[2], st: p[3], chip: p[4], rst: p[5], age: p[6], node: p[7] }));
    const ORDER = { bad: 0, pend: 1, idle: 2, term: 3, run: 4, done: 5 };
    const meter = (p) => `<span class="mtr ${p.st}"><span class="mb">${Array.from({ length: p.total }, (_, i) => `<i class="${i < p.ready ? "f" : ""}"></i>`).join("")}</span><span class="c">${p.ready}/${p.total}</span></span>`;
    const podRow = (p) => `<span class="sg">${ic[p.st]}</span><span class="nm">${p.name}</span>${meter(p)}<span><span class="chip ${p.st}">${p.chip}</span></span><span class="n rst${p.rst > 3 ? " hot" : ""}">${p.rst}</span><span class="n age">${p.age}</span><span class="node">${p.node.length > 1 ? "ip-10-0-1…2.internal" : p.node}</span>`;
    kb.innerHTML = `
        <div class="kbar"><div class="kseg"><span class="on">Pods 14</span><span>Deployments</span></div><div class="kns">Namespace <b>shop</b><span class="hb-ic">${ic.chev}</span></div><span class="kl"><span class="hb-ic">${ic.live}</span>Live</span></div>
        <div class="ksum"></div>
        <div class="kgrid khead"><span></span><span>Name</span><span>Ready</span><span>Status</span><span class="n">Restarts</span><span class="n">Age</span><span>Node</span></div>
        <div class="kt">${pods.map((p, i) => `<div class="kgrid ktr" data-pod="${i}"></div>`).join("")}</div>`;
    let filter = "all";
    const drawPods = () => {
        const sorted = pods.map((p, i) => ({ p, i })).sort((a, b) => ORDER[a.p.st] - ORDER[b.p.st] || a.i - b.i);
        sorted.forEach(({ p, i }, pos) => {
            const el = kb.querySelector(`[data-pod="${i}"]`);
            el.innerHTML = podRow(p);
            el.className = `kgrid ktr ${p.st}` + (filter === "bad" && p.st !== "bad" ? " gone" : "");
            el.style.transform = `translateY(${pos * 36}px)`;
        });
        const n = (s) => pods.filter((p) => p.st === s).length;
        const items = [["all", `${pods.length} pods`], ["bad", `${n("bad")} failing`, true], ["pend", `${n("pend")} starting`], ["idle", `${n("idle")} not ready`], ["term", `${n("term")} terminating`], ["run", `${n("run")} running`], ["done", `${n("done")} done`]];
        kb.querySelector(".ksum").innerHTML = items.map(([k, t, red]) => `<span class="f${red ? " red" : ""}${filter === k ? " on" : ""}" data-f="${k}">${t}</span>`).join("");
    };
    const cart = pods[0];
    const crash = () => { Object.assign(cart, { ready: 0, st: "bad", chip: "CrashLoopBackOff", rst: 14 }); drawPods(); };

    // ---------- content ----------
    const P1 = prompt("deploy", "api-1", "~/shop");
    const PB = prompt("deploy", "api-1", "~");
    const steps = [
        [0, span("t-b", "==> ") + "Building shop/api:1.8.3"],
        [380, span("t-dg", " => [build 4/7] RUN npm ci --omit=dev        9.8s")],
        [160, span("t-dg", " => [build 6/7] RUN npm run build            3.1s")],
        [240, span("t-b", "==> ") + "Pushing shop/api:1.8.3 " + span("t-G", "done")],
        [300, span("t-b", "==> ") + "Rolling out to api-1, api-2"],
        [340, "    api-1  drained · swapped · " + span("t-G", "healthy ✔")],
        [300, "    api-2  drained · swapped · " + span("t-G", "healthy ✔")],
        [260, span("t-G", "==> v1.8.3 is live") + " in 41s"],
    ];
    const backup = ["tar: Removing leading `/' from member names", "/srv/app/", "/srv/app/uploads/", "/srv/app/uploads/2026-11/", "/srv/app/uploads/2026-11/inv-20117.pdf",
        "/srv/app/uploads/2026-11/inv-20118.pdf", "/srv/app/uploads/2026-11/inv-20152.pdf", "/srv/app/uploads/2026-12/", "/srv/app/uploads/2026-12/inv-20409.pdf",
        "/srv/app/uploads/2026-12/inv-20431.pdf", "/srv/app/uploads/2026-12/inv-20466.pdf", "/srv/app/uploads/2026-12/returns-1206.csv", "/srv/app/media/",
        "/srv/app/media/catalog/", "/srv/app/media/catalog/hero-winter.jpg", "/srv/app/media/catalog/sku-48812.webp", "/srv/app/media/catalog/sku-48813.webp",
        "/srv/app/data/", "/srv/app/data/sessions.db", "/srv/app/data/orders.db"];
    const ERR = "tar: /mnt/backups/app.tar: Cannot write: No space left on device";
    let rnd = 7;
    const rand = () => ((rnd = (rnd * 16807) % 2147483647) / 2147483647);
    const procs = [[2214, "postgres", 18, 2.6, "postgres: app orders 10.0.1.11(51820) SELECT"], [2219, "postgres", 14, 2.0, "postgres: app orders 10.0.1.12(40412) UPDATE"],
        [2231, "postgres", 9, 1.3, "postgres: app orders 10.0.1.31(33190) idle in transaction"], [1881, "postgres", 6, 3.5, "postgres: checkpointer"],
        [1884, "postgres", 2.4, 0.1, "postgres: walwriter"], [3302, "pgbouncer", 1.9, 0.0, "/usr/bin/pgbouncer -d /etc/pgbouncer/pgbouncer.ini"],
        [977, "node_exp", 0.7, 0.2, "/usr/local/bin/node_exporter --collector.systemd"], [4410, "ops", 0.6, 0.0, "htop"],
        [812, "root", 0.2, 0.0, "sshd: ops [priv]"], [1, "root", 0.0, 0.1, "/usr/lib/systemd/systemd --switched-root --system --deserialize 31"],
        [640, "root", 0.0, 0.1, "/usr/lib/systemd/systemd-journald"], [701, "chrony", 0.0, 0.0, "/usr/sbin/chronyd -F 2"]];
    let cpus = [31, 18, 46, 12];
    const bar = (label, w, pct, val) => {
        const n = w - label.length - 2, room = n - val.length, fill = Math.min(room, Math.round((n * pct) / 100));
        return span("t-c", label) + span("t-W", "[") + span("t-g", "|".repeat(fill)) + " ".repeat(room - fill) + span("t-w", val) + span("t-W", "]");
    };
    const htop = () => {
        cpus = cpus.map((c) => Math.max(6, Math.min(74, c + (rand() - 0.5) * 20)));
        const Ls = cpus.map((c, i) => bar(`  ${i}`, 62, c, `${c.toFixed(1)}%`));
        Ls.push(bar("  Mem", 62, 88, "27.4G/31.2G"), bar("  Swp", 62, 0, "0K/4.00G"));
        const Rs = [span("t-c", "  Tasks: ") + span("t-W", "96") + span("t-c", ", 214 thr; 2 running"), span("t-c", "  Load average: ") + span("t-W", "1.85") + span("t-c", " 1.62 1.40"), span("t-c", "  Uptime: ") + span("t-W", "40 days, 06:12:09")];
        const out = [];
        for (let i = 0; i < 6; i++) out.push((Ls[i] || "") + "  " + (Rs[i] || ""));
        out.push("", span("t-head", "    PID USER       CPU% MEM%  Command".padEnd(118)));
        procs.forEach((p, i) => {
            const cpu = i < 4 ? Math.max(0, p[2] + (rand() - 0.5) * 6) : p[2];
            const row = `${String(p[0]).padStart(7)} ${p[1].padEnd(9)} ${cpu.toFixed(1).padStart(5)} ${p[3].toFixed(1).padStart(4)}  ${p[4]}`;
            out.push(i === 0 ? span("t-sel", row.padEnd(118)) : esc(row));
        });
        set(L, out);
    };
    const P3 = prompt("ubuntu", "staging", "~/shop");
    const agentHist = [P3 + esc("docker compose logs --tail 6 api"),
        ...["GET /healthz 200 1ms", "POST /cart/items 201 18ms", "GET /products?page=2 200 42ms", "POST /checkout 200 211ms", "GET /orders/20466 200 9ms", "POST /checkout 409 31ms"]
            .map((l, i) => span("t-c", "api-1  | ") + span("t-dg", `09:1${4 + (i >> 1)}:0${i}Z `) + (l.includes(" 409 ") ? span("t-y", l) : l)),
        P3 + esc("git log --oneline -4"), span("t-y", "c41e9a2") + " checkout: wait for the stock job in the spec", span("t-y", "7b02f3d") + " cart: keep the coupon when the cart merges",
        span("t-y", "e9a11c0") + " api: 429 with Retry-After on burst", span("t-y", "5d7c2b8") + " build: pin node 22.12", P3 + esc("npm test"), "", "> shop@2.4.0 test", "> vitest run", "",
        ...[["src/cart/cart.test.ts", 14, 212], ["src/cart/coupon.test.ts", 9, 88], ["src/checkout/checkout.test.ts", 11, 341], ["src/checkout/tax.test.ts", 6, 40], ["src/stock/stock.test.ts", 8, 129],
            ["src/api/orders.test.ts", 17, 406], ["src/api/rate-limit.test.ts", 5, 1020], ["src/search/search.test.ts", 12, 233], ["src/users/session.test.ts", 9, 97], ["src/users/password.test.ts", 7, 310], ["src/mail/receipt.test.ts", 4, 61], ["src/mail/digest.test.ts", 3, 44], ["src/admin/refunds.test.ts", 8, 152], ["src/admin/audit.test.ts", 5, 71]]
            .map(([f, n, ms]) => " " + span("t-G", "✓") + " " + f + span("t-dg", ` (${n} tests) ${ms}ms`)),
        "", span("t-dg", " Test Files  ") + span("t-G", "18 passed") + span("t-dg", " (18)"), span("t-dg", "      Tests  ") + span("t-G", "128 passed") + span("t-dg", " (128)"), span("t-dg", "   Duration  14.20s"), "",
        P3 + esc("git status -s"), span("t-r", " M") + " src/checkout/checkout.ts", span("t-r", " M") + " src/stock/stock.ts", span("t-r", "??") + " build/", ""];
    const agentAsk = () => set(L, [...agentHist, P3 + esc("claude"), "", span("t-W", "✻ ") + "Clean the build and run the test suite", "",
        span("t-g", "● ") + span("t-b", "Bash") + "(npm run lint)", span("t-dg", "  ⎿  ✔ 0 problems"), "",
        span("t-g", "● ") + span("t-b", "Bash") + "(rm -rf build)", span("t-dg", "  ⎿  Remove the old build folder before the clean build"), "",
        " Do you want to proceed?", span("t-c", " ❯ 1. Yes"), "   2. No, and tell Claude what to do differently (esc)"]);
    const PA = prompt("deploy", "api-2", "~");

    // ---------- the script: absolute scene starts, steps relative within them ----------
    const events = [];
    let at = 0;
    const ev = (dt, fn) => { at += dt; events.push({ t: at, fn }); };
    const scene = (t) => { at = t; };
    const type = (p, text, wait = 400, per = 34) => {
        ev(wait, () => { p.cursor = "solid"; p.dirty = true; });
        text.split("").forEach((c, i) => ev(i === 0 ? 80 : per, () => { p.typed.text += c; p.dirty = true; }));
        ev(220, () => { const t = p.typed; p.typed = null; push(p, t.pre + esc(t.text)); p.cursor = "none"; });
    };
    const reset = () => {
        app.classList.remove("fade", "split", "modal");
        $$(".hb-pop, .ask, .hb-line, .hb-menu, .hb-scrim, .mdl, .pal").forEach((el) => el.classList.remove("on"));
        $$(".hb-later.shown").forEach((el) => el.classList.remove("shown"));
        L.el.classList.remove("frozen"); $(".hb-line").classList.remove("open", "full");
        $('[data-tab="release"]').classList.remove("re"); $('[data-ses="release"]').classList.remove("re"); $('[data-ses="release"] .hb-tx span').textContent = "api";
        $('[data-tab="agent"]').classList.remove("re");
        $('[data-ses="agent"]').classList.remove("re");
        need(false); work(false);
        ["api-1", "worker-1", "pg-primary", "staging"].forEach((id) => health(id, "healthy", "g"));
        health("api-2", "Stopped", "chip done"); glyph("api-2", "power");
        $('[data-srv="api-2"]').classList.remove("open");
        Object.assign(INFO, { deploy: '<span>mosh</span><span class="dot">·</span><span>→ 5432</span>', htop: "" });
        Object.assign(cart, { ready: 1, st: "run", chip: "Running", rst: 0 }); filter = "all"; drawPods();
        $$(".ck").forEach((el) => { el.className = "ck"; });
        $(".fp").classList.remove("on");
        $(".rmod").classList.remove("done"); $$(".rr:not(.sk)").forEach((el) => { el.className = "rr"; el.querySelector(".nt").textContent = ""; });
        $(".rmod .out").classList.remove("on"); $(".rmod .cw .q").textContent = ""; $(".rmod .sum").innerHTML = "";
        $(".pal .q").textContent = ""; $$(".pal .t").forEach((el) => { el.textContent = ""; });
        tight();
        setTab("deploy");
    };

    // 1 (0–6 s): a deploy streams on api-1; the window splits and a backup runs beside it.
    scene(0);
    ev(0, () => {
        reset();
        set(L, [P1 + esc("git pull --ff-only"), "Updating 9c41e2a..f07b3d1", " api/cart.ts | 18 ++++++++++++------"], P1);
        set(R, [], PB);
    });
    type(L, "./deploy.sh v1.8.3", 300, 30);
    steps.forEach(([d, l]) => ev(d, () => push(L, l)));
    ev(0, () => { L.typed = { pre: P1, text: "" }; L.cursor = "none"; L.dirty = true; });
    ev(250, () => app.classList.add("split"));
    type(R, "./backup.sh", 350, 30);
    backup.forEach((l, i) => ev(i ? 30 : 160, () => push(R, i ? span(l.endsWith("/") ? "t-c" : "t-w", l) : l)));
    ev(260, () => push(R, ERR));
    ev(120, () => { push(R, "tar: Error is not recoverable: exiting now"); R.typed = { pre: PB, text: "" }; R.cursor = "blink"; });

    // 2 (6–9.6 s): Ask. A press on the error line; the answer appears beside it, on this iPad.
    scene(6000);
    ev(0, () => press(R.el, true));
    ev(450, () => {
        const i = R.lines.length - 2;
        R.lines[i] = `<span class="t-hl">${esc(ERR)}</span>`; R.dirty = true; render();
        const hl = R.el.querySelector(".t-hl"), r = at2(hl), c = at2(card);
        const a = $(".ask");
        const x0 = r.x - c.x - 6, x1 = Math.max(10, Math.min(x0, card.offsetWidth - a.offsetWidth - 14)); a.style.left = `${x1}px`;
        a.style.top = `${r.y - c.y - a.offsetHeight - GD - 4}px`;
        glass(a, "bottom", 40 + x0 - x1);
        a.classList.add("on");
    });
    ev(1800, () => press($(".ask .btn")));
    ev(250, () => {
        $(".ask").classList.remove("on");
        const i = R.lines.length - 2; R.lines[i] = esc(ERR);
        R.typed = { pre: PB, text: "df -h /mnt/backups" }; R.cursor = "blink"; R.dirty = true;
    });

    // 3 (9.6–15 s): Paste to connect. ⌘K, an ssh line, the checklist, the fingerprint, a new tab.
    const SSH = "ssh -p 2222 deploy@10.0.4.12";
    scene(9600);
    ev(0, () => { press($(".hb-search")); modal(".pal", true); });
    ev(450, () => { $(".pal .q").textContent = SSH; $$(".pal .t").forEach((el) => { el.textContent = `Add server “${SSH}”…`; }); });
    ev(800, () => press($(".pal .pr")));
    const ck = (k, c) => { $(`[data-ck="${k}"]`).className = `ck ${c}`; };
    ev(220, () => { $(".pal").classList.remove("on"); $(".chk").classList.add("on"); ck("con", "now"); });
    ev(380, () => { ck("con", "ok"); ck("key", "asks"); $(".fp").classList.add("on"); });
    ev(1150, () => press($(".chk .trust")));
    ev(220, () => { ck("key", "ok"); $(".fp").classList.remove("on"); ck("add", "now"); });
    ev(420, () => { ck("add", "ok"); ck("auth", "now"); });
    ev(380, () => { ck("auth", "ok"); ck("sh", "now"); });
    ev(380, () => ck("sh", "ok"));
    ev(300, () => {
        modal(".chk", false);
        app.classList.remove("split");
        show('[data-srv="10.0.4.12"], [data-ov="10.0.4.12"], [data-ses="shell"], [data-tab="shell"]'); tight();
        setTab("shell");
        const P = prompt("deploy", "10.0.4.12", "~");
        const dir = (n) => span("t-b t-c", n), exe = (n) => span("t-b t-G", n);
        set(L, ["Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-49-generic x86_64)", "",
            " * Documentation:  https://help.ubuntu.com", " * Management:     https://landscape.canonical.com", " * Support:        https://ubuntu.com/pro", "",
            " System information as of Thu Dec 17 09:14:02 UTC 2026", "",
            "  System load:  0.08               Processes:             131", "  Usage of /:   41.7% of 96.73GB   Users logged in:       0",
            "  Memory usage: 23%                IPv4 address for eth0: 10.0.4.12", "  Swap usage:   0%", "",
            "0 updates can be applied immediately.", "", "Last login: Thu Dec 17 09:12:41 2026 from 10.0.4.1",
            P + esc("ls -l --color"), "total 36",
            "drwxr-xr-x 4 deploy deploy 4096 Dec 16 22:41 " + dir("compose"), "drwxr-xr-x 2 deploy deploy 4096 Dec 12 08:03 " + dir("data"),
            "-rwxr-xr-x 1 deploy deploy 1862 Dec 16 22:40 " + exe("deploy.sh"), "-rw-r--r-- 1 deploy deploy  934 Dec 16 22:41 docker-compose.yml",
            "drwxr-xr-x 3 deploy deploy 4096 Dec 15 17:20 " + dir("logs"), "drwxr-xr-x 2 deploy deploy 4096 Dec 09 11:52 " + dir("nginx"),
            "-rw-r--r-- 1 deploy deploy 2210 Dec 02 10:17 README.md", "drwxr-xr-x 2 deploy deploy 4096 Dec 14 19:05 " + dir("scripts"),
            "-rwxr-xr-x 1 deploy deploy  611 Dec 14 19:05 " + exe("smoke-test.sh"),
            P + esc("docker compose ps"),
            span("t-b", "NAME      IMAGE              STATUS          PORTS"),
            "api       shop/api:1.8.3     " + span("t-G", "Up 2 hours") + "      0.0.0.0:8080->8080/tcp",
            "worker    shop/worker:1.8.3  " + span("t-G", "Up 2 hours"),
            "redis     redis:7.4          " + span("t-G", "Up 6 days") + "       6379/tcp",
            "nginx     nginx:1.27         " + span("t-y", "Restarting (1)") + "  0.0.0.0:443->443/tcp"], P);
        set(R, []);
    });

    // 4 (15–19.8 s): Cloud. Start a stopped AWS machine from its menu; the tab connects when SSH is up.
    const starting = (on) => { for (const k of ["tab", "ses"]) $(`[data-${k}="release"]`).classList.toggle("re", on); $('[data-ses="release"] .hb-tx span').textContent = on ? "starting" : "api"; };
    scene(15000);
    ev(0, () => press($('[data-srv="api-2"]'), true));
    ev(350, () => menu("api-2", $('[data-srv="api-2"]')));
    ev(600, () => press($('[data-it="start"]')));
    ev(220, () => {
        menu("api-2", null);
        health("api-2", "Starting", "chip done"); glyph("api-2", "spin");
        $('[data-srv="api-2"]').classList.add("open");
        show('[data-tab="release"], [data-ov="api-2"], [data-ses="release"]'); tight();
        setTab("release"); set(L, []); set(R, []); starting(true);
        say("Starting api-2<small>0 s</small>", ic.x, 236);
    });
    ev(260, () => line.classList.add("open"));
    for (let s = 1; s <= 27; s++) ev(80, () => { line.querySelector("small").textContent = `${s} s`; });
    ev(60, () => line.classList.add("full"));
    ev(420, () => {
        starting(false); glyph("api-2", ""); health("api-2", "healthy", "g"); line.classList.remove("open");
        set(L, ["Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-1017-aws x86_64)", ""], PA);
    });
    ev(420, () => line.classList.remove("on"));

    // 5 (19.8–24.2 s): Health. worker-1's load climbs (amber), pg-primary's disk passes 90% (red).
    scene(19800);
    ev(0, () => health("worker-1", "load 5.2", "a"));
    ev(550, () => { health("pg-primary", "disk 93%", "r"); INFO.htop = '<span class="r">disk 93%</span>'; });
    ev(600, () => press($('[data-ses="htop"]')));
    ev(220, () => { setTab("htop"); htop(); });
    ev(600, htop);
    ev(150, () => press($(".hb-info")));
    ev(180, () => {
        const p = $(".hb-pop"), i = at2($(".hb-info")), c = at2(card);
        glass(p, "top", i.x - c.x + i.w / 2 - p.offsetLeft);
        p.classList.add("on"); $(".hb-info").classList.add("open");
    });
    ev(700, htop);
    ev(900, () => { $(".hb-pop").classList.remove("on"); $(".hb-info").classList.remove("open"); });

    // 6 (24.2–29 s): Run on servers, from the group's menu: one command, three servers.
    const CMD = "systemctl status nginx --no-pager -n 0";
    scene(24200);
    ev(0, () => press($('[data-grp="shop-prod"]'), true));
    ev(320, () => menu("grp", $('[data-grp="shop-prod"]')));
    ev(450, () => press($('[data-it="run"]')));
    ev(200, () => { menu("grp", null); modal(".rmod", true); });
    CMD.split("").forEach((c, i) => ev(i ? 18 : 220, () => { $(".rmod .cw .q").textContent += c; }));
    ev(300, () => press($(".rmod .go")));
    ev(200, () => { $(".rmod").classList.add("done"); $$(".rr:not(.sk)").forEach((el) => { el.className = "rr now"; el.querySelector(".nt").textContent = "Running…"; }); $(".rmod .sum").innerHTML = "1 skipped · 3 running"; });
    const res = (id, cls, t) => { const el = $(`[data-rr="${id}"]`); el.className = "rr " + cls; el.querySelector(".nt").innerHTML = t; };
    ev(560, () => { res("api-1", "ok", "exit 0 · 840 ms"); $(".rmod .sum").innerHTML = "1 succeeded · 1 skipped · 2 running"; });
    ev(240, () => res("worker-1", "bad", '<span class="r">exit 4 · 620 ms</span>'));
    ev(40, () => $(".rmod .out").classList.add("on"));
    ev(200, () => { res("api-2", "ok", "exit 0 · 910 ms"); $(".rmod .sum").innerHTML = '2 succeeded · <span class="r">1 failed</span> · 1 skipped'; });
    ev(1050, () => modal(".rmod", false));

    // 7 (29–33.8 s): Kubernetes. A pod crashes, sorts to the top; "2 failing" filters.
    scene(29000);
    ev(0, () => press($('[data-k="shop-prod"]')));
    ev(220, () => setTab("shop-prod"));
    ev(1200, crash);
    ev(1400, () => press(kb.querySelector('[data-f="bad"]')));
    ev(200, () => { filter = "bad"; drawPods(); });

    // 8 (33.8–38 s): an agent waits on staging; the hand shows on its tab and in the sidebar.
    scene(33800);
    ev(0, () => need(true));
    ev(1000, () => press($('[data-tab="agent"]')));
    ev(220, () => { setTab("agent"); agentAsk(); });
    ev(1100, () => { L.lines = L.lines.slice(0, -4); push(L, span("t-dg", "  ⎿  Removed build/")); push(L, ""); need(false); work(true); });
    ev(400, () => push(L, span("t-g", "● ") + span("t-b", "Bash") + "(npm run build && npm test)"));
    ev(400, () => push(L, span("t-dg", "  ⎿  Running 128 tests…")));

    // 9 (38–45 s): the network drops; the frame freezes in grey; one line; it comes back.
    const agentLine = (on) => {
        L.el.classList.toggle("frozen", on);
        $('[data-tab="agent"]').classList.toggle("re", on);
        $('[data-ses="agent"]').classList.toggle("re", on);
        $('[data-ses="agent"] .hb-tx span').textContent = on ? "reconnecting" : "Claude · working";
    };
    scene(38000);
    ev(0, () => { agentLine(true); say("Reconnecting", ic.retry, 230); });
    ev(260, () => line.classList.add("open"));
    ev(2640, () => line.classList.add("full"));
    ev(420, () => {
        agentLine(false); line.classList.remove("open");
        push(L, span("t-dg", "  ⎿  ") + span("t-G", "✔ 128 passed") + span("t-dg", " (14.2s)"));
    });
    ev(420, () => line.classList.remove("on"));
    ev(300, () => line.classList.remove("full"));
    // No fade: the loop ends with a tap on the first tab, and the next pass starts there.
    scene(44300);
    ev(0, () => press($('[data-tab="deploy"]')));
    scene(45000);
    ev(0, () => {});
    const LOOP = 45000;

    if (calm && o.to) { app.classList.add("snap"); quiet = true; events.sort((a, b) => a.t - b.t); for (const e of events) if (e.t < (o.still || o.to)) e.fn(); render(); return live; }
    if (calm) {
        // One still frame: the window after the tour. The pod list with a crash on top, health in the
        // sidebar, api-2 started, the pasted server's tab, and an agent waiting.
        app.classList.add("snap");
        reset();
        health("worker-1", "load 5.2", "a"); health("pg-primary", "disk 93%", "r");
        health("api-2", "healthy", "g"); glyph("api-2", ""); $('[data-srv="api-2"]').classList.add("open");
        show('[data-srv="10.0.4.12"], [data-ov="10.0.4.12"], [data-ses="shell"], [data-tab="shell"], [data-tab="release"], [data-ov="api-2"], [data-ses="release"]'); tight();
        crash(); setTab("shop-prod"); need(true); render();
        return live;
    }

    const FROM = o.from || 0, TO = o.to || LOOP, SPEED = o.speed || 1;
    let clock = 0, next = 0, last = 0, onScreen = false, raf = 0, wait = 0, end = false, holds = [];
    const api = { app, $, $$, L, R, set, push, setTab, health, show, esc, P1, steps, modal, info: INFO };
    if (o.script) { events.length = 0; o.script({ ev, scene, type, press, show, health, glyph, prompt, span, reset, ic, os, app, $, $$, L, R, set, push, setTab, esc, P1, PB, steps, INFO }); events.sort((a, b) => a.t - b.t); }
    /* run everything before the scene at once, unseen, then stand at its first moment */
    const rewind = () => {
        quiet = true; app.classList.add("snap"); next = 0; end = false; wait = o.lead || 0; holds = (o.holds || []).slice();
        while (next < events.length && events[next].t < FROM) events[next++].fn();
        clock = FROM; if (o.pre) o.pre(api); render(); void app.offsetWidth; quiet = false;
        requestAnimationFrame(() => requestAnimationFrame(() => app.classList.remove("snap")));
    };
    const dots = (now) => window.AstroDots.run(live.querySelectorAll(".re .dm, .busy .dm, .now .dm, .pend .sg .dm, .hb-line.on .dm"), now);
    const tick = (now) => {
        raf = 0;
        if (!onScreen || document.hidden) return;
        const dt = Math.min(100, now - (last || now)); last = now;
        if (wait > 0) {
            wait -= dt;
            if (wait <= 0 && end) { app.classList.add("fade"); setTimeout(() => { rewind(); app.classList.remove("fade"); }, 300); wait = 1e9; }
        } else {
            clock += dt * SPEED;
            if (holds.length && clock >= holds[0][0]) { clock = holds[0][0]; wait = holds.shift()[1]; }
            while (next < events.length && events[next].t <= clock && (!o.to || events[next].t < TO)) events[next++].fn();
            if (clock >= TO) { if (o.to) { end = true; wait = o.rest || 1800; } else { clock = 0; next = 0; } }
        }
        render(); dots(now);
        raf = requestAnimationFrame(tick);
    };
    const go = () => { if (!raf && onScreen && !document.hidden) { last = 0; raf = requestAnimationFrame(tick); } };
    events.sort((a, b) => a.t - b.t);
    if (o.to) rewind(); else { events[0].fn(); next = 1; render(); }
    // For checking frames: ?hero-t=<ms> jumps the script to that moment and holds it.
    live.jump = (T, at = 0) => { quiet = true; app.classList.add("snap"); onScreen = false; next = 0; while (next < events.length && events[next].t <= T) { events[next++].fn(); render(); } if (o.pre && T < (o.keep || 0)) o.pre(api); render(); dots(at); quiet = false; };
    const q = o.size ? null : /[?&]hero-t=(\d+)/.exec(location.search);
    if (q) { app.classList.add("snap"); const T = +q[1]; while (next < events.length && events[next].t <= T) { events[next++].fn(); render(); } return live; }
    if ("IntersectionObserver" in window) new IntersectionObserver((es) => { onScreen = es[0].isIntersecting; go(); }, { threshold: 0.2 }).observe(live);
    else { onScreen = true; go(); }
    document.addEventListener("visibilitychange", go);
    return live;
};
