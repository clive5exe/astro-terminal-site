// The hero iPad's screen, live. A machine in the sidebar starts and an Ansible run streams; the sidebar
// slides away while a log is tailed; it comes back, a tap opens another VM and Docker Compose starts a stack;
// then a tap on pg-primary's tab shows htop. Everything on it is made up: the addresses are private or
// documentation ranges that point at no one's machine. Without JavaScript the still image shows; with
// Reduce Motion on, the screen holds one frame. The clock only runs while the screen is visible.
// In release 1.0 the groups are plain ones, nothing is stopped or started, and Files shows a server folder
// (the 1.0 blocks below; release.py keeps one release, see its docstring).
(() => {
    const fig = document.querySelector(".hero .device");
    const img = fig && fig.querySelector(".device-img");
    if (!img) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // OS logos (Simple Icons, CC0), the same ones the app uses.
    const OS = {"ubuntu":"M17.61.455a3.41 3.41 0 0 0-3.41 3.41 3.41 3.41 0 0 0 3.41 3.41 3.41 3.41 0 0 0 3.41-3.41 3.41 3.41 0 0 0-3.41-3.41zM12.92.8C8.923.777 5.137 2.941 3.148 6.451a4.5 4.5 0 0 1 .26-.007 4.92 4.92 0 0 1 2.585.737A8.316 8.316 0 0 1 12.688 3.6 4.944 4.944 0 0 1 13.723.834 11.008 11.008 0 0 0 12.92.8zm9.226 4.994a4.915 4.915 0 0 1-1.918 2.246 8.36 8.36 0 0 1-.273 8.303 4.89 4.89 0 0 1 1.632 2.54 11.156 11.156 0 0 0 .559-13.089zM3.41 7.932A3.41 3.41 0 0 0 0 11.342a3.41 3.41 0 0 0 3.41 3.409 3.41 3.41 0 0 0 3.41-3.41 3.41 3.41 0 0 0-3.41-3.41zm2.027 7.866a4.908 4.908 0 0 1-2.915.358 11.1 11.1 0 0 0 7.991 6.698 11.234 11.234 0 0 0 2.422.249 4.879 4.879 0 0 1-.999-2.85 8.484 8.484 0 0 1-.836-.136 8.304 8.304 0 0 1-5.663-4.32zm11.405.928a3.41 3.41 0 0 0-3.41 3.41 3.41 3.41 0 0 0 3.41 3.41 3.41 3.41 0 0 0 3.41-3.41 3.41 3.41 0 0 0-3.41-3.41z","debian":"M13.88 12.685c-.4 0 .08.2.601.28.14-.1.27-.22.39-.33a3.001 3.001 0 01-.99.05m2.14-.53c.23-.33.4-.69.47-1.06-.06.27-.2.5-.33.73-.75.47-.07-.27 0-.56-.8 1.01-.11.6-.14.89m.781-2.05c.05-.721-.14-.501-.2-.221.07.04.13.5.2.22M12.38.31c.2.04.45.07.42.12.23-.05.28-.1-.43-.12m.43.12l-.15.03.14-.01V.43m6.633 9.944c.02.64-.2.95-.38 1.5l-.35.181c-.28.54.03.35-.17.78-.44.39-1.34 1.22-1.62 1.301-.201 0 .14-.25.19-.34-.591.4-.481.6-1.371.85l-.03-.06c-2.221 1.04-5.303-1.02-5.253-3.842-.03.17-.07.13-.12.2a3.551 3.552 0 012.001-3.501 3.361 3.362 0 013.732.48 3.341 3.342 0 00-2.721-1.3c-1.18.01-2.281.76-2.651 1.57-.6.38-.67 1.47-.93 1.661-.361 2.601.66 3.722 2.38 5.042.27.19.08.21.12.35a4.702 4.702 0 01-1.53-1.16c.23.33.47.66.8.91-.55-.18-1.27-1.3-1.48-1.35.93 1.66 3.78 2.921 5.261 2.3a6.203 6.203 0 01-2.33-.28c-.33-.16-.77-.51-.7-.57a5.802 5.803 0 005.902-.84c.44-.35.93-.94 1.07-.95-.2.32.04.16-.12.44.44-.72-.2-.3.46-1.24l.24.33c-.09-.6.74-1.321.66-2.262.19-.3.2.3 0 .97.29-.74.08-.85.15-1.46.08.2.18.42.23.63-.18-.7.2-1.2.28-1.6-.09-.05-.28.3-.32-.53 0-.37.1-.2.14-.28-.08-.05-.26-.32-.38-.861.08-.13.22.33.34.34-.08-.42-.2-.75-.2-1.08-.34-.68-.12.1-.4-.3-.34-1.091.3-.25.34-.74.54.77.84 1.96.981 2.46-.1-.6-.28-1.2-.49-1.76.16.07-.26-1.241.21-.37A7.823 7.824 0 0017.702 1.6c.18.17.42.39.33.42-.75-.45-.62-.48-.73-.67-.61-.25-.65.02-1.06 0C15.082.73 14.862.8 13.8.4l.05.23c-.77-.25-.9.1-1.73 0-.05-.04.27-.14.53-.18-.741.1-.701-.14-1.431.03.17-.13.36-.21.55-.32-.6.04-1.44.35-1.18.07C9.6.68 7.847 1.3 6.867 2.22L6.838 2c-.45.54-1.96 1.611-2.08 2.311l-.131.03c-.23.4-.38.85-.57 1.261-.3.52-.45.2-.4.28-.6 1.22-.9 2.251-1.16 3.102.18.27 0 1.65.07 2.76-.3 5.463 3.84 10.776 8.363 12.006.67.23 1.65.23 2.49.25-.99-.28-1.12-.15-2.08-.49-.7-.32-.85-.7-1.34-1.13l.2.35c-.971-.34-.57-.42-1.361-.67l.21-.27c-.31-.03-.83-.53-.97-.81l-.34.01c-.41-.501-.63-.871-.61-1.161l-.111.2c-.13-.21-1.52-1.901-.8-1.511-.13-.12-.31-.2-.5-.55l.14-.17c-.35-.44-.64-1.02-.62-1.2.2.24.32.3.45.33-.88-2.172-.93-.12-1.601-2.202l.15-.02c-.1-.16-.18-.34-.26-.51l.06-.6c-.63-.74-.18-3.102-.09-4.402.07-.54.53-1.1.88-1.981l-.21-.04c.4-.71 2.341-2.872 3.241-2.761.43-.55-.09 0-.18-.14.96-.991 1.26-.7 1.901-.88.7-.401-.6.16-.27-.151 1.2-.3.85-.7 2.421-.85.16.1-.39.14-.52.26 1-.49 3.151-.37 4.562.27 1.63.77 3.461 3.011 3.531 5.132l.08.02c-.04.85.13 1.821-.17 2.711l.2-.42M9.54 13.236l-.05.28c.26.35.47.73.8 1.01-.24-.47-.42-.66-.75-1.3m.62-.02c-.14-.15-.22-.34-.31-.52.08.32.26.6.43.88l-.12-.36m10.945-2.382l-.07.15c-.1.76-.34 1.511-.69 2.212.4-.73.65-1.541.75-2.362M12.45.12c.27-.1.66-.05.95-.12-.37.03-.74.05-1.1.1l.15.02M3.006 5.142c.07.57-.43.8.11.42.3-.66-.11-.18-.1-.42m-.64 2.661c.12-.39.15-.62.2-.84-.35.44-.17.53-.2.83","rocky":"M23.332 15.957c.433-1.239.668-2.57.668-3.957 0-6.627-5.373-12-12-12S0 5.373 0 12c0 3.28 1.315 6.251 3.447 8.417L15.62 8.245l3.005 3.005zm-2.192 3.819l-5.52-5.52L6.975 22.9c1.528.706 3.23 1.1 5.025 1.1 3.661 0 6.94-1.64 9.14-4.224z","alma":"M23.994 15.133c.079 1.061-.668 1.927-1.69 2.005a1.8 1.8 0 0 1-1.928-1.651c-.078-1.062.63-1.849 1.691-1.967 1.023-.078 1.849.59 1.927 1.613zm-12.623 4.955c-.944 0-1.73.786-1.73 1.809 0 1.14.747 1.848 1.887 1.848.904-.04 1.691-.865 1.691-1.809 0-.983-.904-1.848-1.848-1.848zm1.061-9.675c-.039-.865-.078-1.73.08-2.556.156-.944.314-1.887.904-2.674.707-.983 1.809-.944 2.399.118.314.511.432 1.062.471 1.652 0 .354.158.432.472.393.944-.157 1.888-.157 2.792.197.118.039.236.118.394 0 .314-.276.393-1.652.196-2.006-.354-.63-.904-.55-1.455-.55-.629.039-1.18-.158-1.612-.67-.393-.471-.511-1.06-.59-1.65-.04-.276-.079-.512-.315-.709-.55-.55-1.809-.432-2.477.118-2.556 2.045-2.989 5.467-1.534 8.18.04.118.118.236.275.157zm7.984 3.658c.354-.511.865-.747 1.415-.983a.973.973 0 0 0 .59-.472c.354-.669-.078-1.81-.747-2.36-2.595-2.006-5.938-1.612-8.18.433-.118.078-.157.196-.078.314.786-.236 1.612-.472 2.477-.51.905-.08 1.848-.158 2.753.235 1.14.472 1.337 1.534.472 2.36-.393.393-.905.668-1.455.825-.315.08-.354.236-.236.551.354.865.59 1.77.472 2.753-.04.157-.079.275.078.393.354.236 1.691 0 1.967-.275.511-.472.314-1.023.196-1.534-.157-.63-.078-1.219.276-1.73zm-7.197-2.045c-.118-.079-.197-.118-.315 0 .472.708.905 1.455 1.259 2.241.314.866.668 1.73.55 2.714-.118 1.18-1.1 1.69-2.123 1.101-.511-.275-.905-.669-1.22-1.14-.196-.276-.393-.276-.629-.08-.747.63-1.533 1.102-2.516 1.26-.158 0-.315 0-.394.157-.118.393.472 1.612.826 1.809.59.354 1.062 0 1.534-.276.55-.314 1.101-.432 1.73-.236.59.197.983.63 1.337 1.102.158.196.315.353.63.432.747.197 1.77-.59 2.084-1.376 1.18-3.028-.157-6.135-2.753-7.708zm-2.556 2.438c.472-.669.826-1.416.983-2.202-.157-.04-.197.04-.315.078-.904.944-1.848 1.849-3.067 2.478-.472.236-.983.433-1.534.433-.865 0-1.376-.551-1.298-1.416a2.92 2.92 0 0 1 .787-1.849c.236-.275.236-.432-.04-.668-.786-.55-1.494-1.22-1.848-2.124-.078-.275-.275-.275-.51-.157a4.293 4.293 0 0 0-.434.236c-1.022.63-1.14 1.416-.275 2.28.63.63.944 1.338.708 2.203-.118.433-.354.747-.63 1.101a.95.95 0 0 0-.235.787c.079.747.826 1.494 1.73 1.573 2.517.236 4.562-.63 5.978-2.753zm-4.68-5.152c1.376 1.18 3.067 1.455 4.837 1.377.157 0 .315 0 .354-.118.04-.197-.157-.197-.275-.236-.826-.354-1.691-.63-2.438-1.14S6.848 8.25 6.534 7.266c-.236-.747.078-1.415.825-1.651.669-.236 1.337-.236 1.967 0 .393.157.55.078.629-.354.118-.747.354-1.455.826-2.085.55-.786.55-.865-.354-1.376-.04 0-.04-.04-.079-.04-.865-.471-1.534-.196-1.848.709-.472 1.376-1.377 1.887-2.832 1.612-.196-.04-.393-.079-.472-.079-.747.118-1.18.55-1.297 1.14-.158 1.81.786 3.107 2.084 4.17zm-2.32 3.658c-.079-.944-1.023-1.652-2.045-1.534-.905.079-1.691 1.022-1.613 1.966.08.983 1.023 1.77 1.967 1.652 1.14-.079 1.73-1.18 1.69-2.084zm15.18-8.298c.943-.079 1.73-.983 1.651-1.927-.078-.983-1.022-1.77-2.005-1.691-1.023.079-1.73.983-1.652 1.966s.983 1.73 2.006 1.652zm-12.27-.826c1.062-.157 1.77-1.023 1.652-2.045C8.107.897 7.163.149 6.18.267c-1.062.118-1.691.944-1.573 2.085.118.865 1.061 1.612 1.966 1.494z","alpine":"M5.998 1.607L0 12l5.998 10.393h12.004L24 12 18.002 1.607H5.998zM9.965 7.12L12.66 9.9l1.598 1.595.002-.002 2.41 2.363c-.2.14-.386.252-.563.344a3.756 3.756 0 01-.496.217 2.702 2.702 0 01-.425.111c-.131.023-.25.034-.358.034-.13 0-.242-.014-.338-.034a1.317 1.317 0 01-.24-.072.95.95 0 01-.2-.113l-1.062-1.092-3.039-3.041-1.1 1.053-3.07 3.072a.974.974 0 01-.2.111 1.274 1.274 0 01-.237.073c-.096.02-.209.033-.338.033-.108 0-.227-.009-.358-.031a2.7 2.7 0 01-.425-.114 3.748 3.748 0 01-.496-.217 5.228 5.228 0 01-.563-.343l6.803-6.727zm4.72.785l4.579 4.598 1.382 1.353a5.24 5.24 0 01-.564.344 3.73 3.73 0 01-.494.217 2.697 2.697 0 01-.426.111c-.13.023-.251.034-.36.034-.129 0-.241-.014-.337-.034a1.285 1.285 0 01-.385-.146c-.033-.02-.05-.036-.053-.04l-1.232-1.218-2.111-2.111-.334.334L12.79 9.8l1.896-1.897zm-5.966 4.12v2.529a2.128 2.128 0 01-.356-.035 2.765 2.765 0 01-.422-.116 3.708 3.708 0 01-.488-.214 5.217 5.217 0 01-.555-.34l1.82-1.825Z","freebsd":"M23.682 2.406c-.001-.149-.097-.187-.24-.189h-.25v.659h.108v-.282h.102l.17.282h.122l-.184-.29c.102-.012.175-.065.172-.18zm-.382.096v-.193h.13c.06-.002.145.011.143.089.005.09-.08.107-.153.103h-.12zM21.851 1.49c1.172 1.171-2.077 6.319-2.626 6.869-.549.548-1.944.044-3.115-1.128-1.172-1.171-1.676-2.566-1.127-3.115.549-.55 5.697-3.798 6.868-2.626zM1.652 6.61C.626 4.818-.544 2.215.276 1.395c.81-.81 3.355.319 5.144 1.334A11.003 11.003 0 0 0 1.652 6.61zm18.95.418a10.584 10.584 0 0 1 1.368 5.218c0 5.874-4.762 10.636-10.637 10.636C5.459 22.882.697 18.12.697 12.246.697 6.371 5.459 1.61 11.333 1.61c1.771 0 3.441.433 4.909 1.199-.361.201-.69.398-.969.574-.428-.077-.778-.017-.998.202-.402.402-.269 1.245.263 2.2.273.539.701 1.124 1.25 1.674.103.104.208.202.315.297 1.519 1.446 3.205 2.111 3.829 1.486.267-.267.297-.728.132-1.287.167-.27.35-.584.538-.927zm2.814-5.088c-.322 0-.584.266-.584.595s.261.595.584.595c.323 0 .584-.266.584-.595s-.261-.595-.584-.595zm0 1.087c-.252 0-.457-.22-.457-.492s.204-.492.457-.492c.252 0 .457.22.457.492s-.204.492-.457.492z","redhat":"M16.009 13.386c1.577 0 3.86-.326 3.86-2.202a1.765 1.765 0 0 0-.04-.431l-.94-4.08c-.216-.898-.406-1.305-1.982-2.093-1.223-.625-3.888-1.658-4.676-1.658-.733 0-.947.946-1.822.946-.842 0-1.467-.706-2.255-.706-.757 0-1.25.515-1.63 1.576 0 0-1.06 2.99-1.197 3.424a.81.81 0 0 0-.028.245c0 1.162 4.577 4.974 10.71 4.974m4.101-1.435c.218 1.032.218 1.14.218 1.277 0 1.765-1.984 2.745-4.593 2.745-5.895.004-11.06-3.451-11.06-5.734a2.326 2.326 0 0 1 .19-.925C2.746 9.415 0 9.794 0 12.217c0 3.969 9.405 8.861 16.851 8.861 5.71 0 7.149-2.582 7.149-4.62 0-1.605-1.387-3.425-3.887-4.512"};
    const os = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${OS[k]}"/></svg>`;
    const ic = {
        search: '<svg viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m12.6 12.6 4.4 4.4"/></svg>',
        plus: '<svg viewBox="0 0 20 20"><path d="M10 4v12M4 10h12"/></svg>',
        side: '<svg viewBox="0 0 20 20"><rect x="2.5" y="4" width="15" height="12" rx="2.5"/><path d="M7.5 4v12"/></svg>',
        chev: '<svg viewBox="0 0 20 20"><path d="m6 8 4 4 4-4"/></svg>',
        cloud: '<svg viewBox="0 0 20 20"><path d="M6 15.5h8.5a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 5.2 8a3.8 3.8 0 0 0 .8 7.5z"/></svg>',
        x: '<svg viewBox="0 0 20 20"><path d="m6 6 8 8m0-8-8 8"/></svg>',
        chev2: '<svg viewBox="0 0 20 20"><path d="m8 6 4 4-4 4"/></svg>',
        // The sidebar footer (Sidebar.swift): lock.shield, gearshape, server.rack.
        shield: '<svg viewBox="0 0 20 20"><path d="M10 2.6 4.2 4.8v4.5c0 3.7 2.5 6.4 5.8 7.9 3.3-1.5 5.8-4.2 5.8-7.9V4.8z"/><rect x="7.6" y="9" width="4.8" height="3.8" rx=".8"/><path d="M8.6 9V7.9a1.4 1.4 0 0 1 2.8 0V9"/></svg>',
        gear: '<svg viewBox="0 0 24 24"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>',
        rack: '<svg viewBox="0 0 20 20"><rect x="3" y="3.5" width="14" height="5.5" rx="1.6"/><rect x="3" y="11" width="14" height="5.5" rx="1.6"/><path d="M6 6.25h.01M6 13.75h.01"/></svg>',
        // A linked server folder in Files (internaldrive).
        drive: '<svg viewBox="0 0 24 24"><rect x="3.5" y="13" width="17" height="6.5" rx="2"/><path d="M5.5 13l2.2-7.2A1.5 1.5 0 0 1 9.1 4.8h5.8a1.5 1.5 0 0 1 1.4 1L18.5 13"/></svg>',
        bars: '<svg viewBox="0 0 20 20" class="fill"><rect x="3" y="12" width="3" height="5" rx="1"/><rect x="8.5" y="8" width="3" height="9" rx="1"/><rect x="14" y="4" width="3" height="13" rx="1"/></svg>',
    };

    // The sidebar (App/Design/Sidebar.swift): Servers (groups, then machines, then their sessions), then
    // Files. A session row is the server's mark, the session's name, then "<tmux session> · <state>".
    // "later" rows and tabs appear when the script opens them.
    const groups = [
        { name: "shop-prod", servers: [
            { id: "api-1", os: "ubuntu", sessions: [{ id: "deploy", tmux: "infra", note: "" }] },
            { id: "api-2", os: "ubuntu" },
            { id: "worker-1", os: "debian" },
            { id: "pg-primary", os: "redhat", sessions: [{ id: "htop", tmux: "db", note: "" }] },
        ] },
        { name: "shop-staging", servers: [
            { id: "staging", os: "ubuntu", sessions: [{ id: "main", tmux: "shop", note: "", later: true }] },
            { id: "staging-db", os: "rocky" },
        ] },
        { name: "tools", servers: [
            { id: "ci-runner", os: "alma", sessions: [{ id: "logs", tmux: "ci", note: "new output", lit: true }] },
            { id: "grafana", os: "debian" },
            { id: "airflow", os: "debian" },
        ] },
        { name: "office", servers: [
            { id: "gitlab", os: "debian" },
            { id: "truenas", os: "freebsd" },
            { id: "build-vm", os: "ubuntu" },
        ] },
    ];
    const tabs = [
        { id: "deploy", host: "api-1", os: "ubuntu", ms: 4 },
        { id: "htop", host: "pg-primary", os: "redhat", ms: 7 },
        { id: "logs", host: "ci-runner", os: "alma", ms: 11 },
        { id: "main", host: "staging", os: "ubuntu", ms: 9, later: true },
    ];

    // A server row (ServerRow): its OS mark, or a stopped machine's power glyph; the name; the state;
    // the chevron that shows its sessions (down while they show).
    const srvRow = (s) => `
        <div class="lv-srv${s.stopped ? " off" : ""}${s.sessions && !s.sessions.some((x) => x.later) ? " open" : ""}" data-srv="${s.id}">
            <span class="lv-st">${s.stopped ? ic.power : ""}</span><span class="lv-os">${os(s.os)}</span><b>${s.id}</b>
            <span class="lv-state">${s.stopped ? "Stopped" : ""}</span><span class="lv-ic lv-more">${ic.chev2}</span>
        </div>` + (s.sessions || []).map((x) => `
        <div class="lv-ses${x.later ? " lv-later" : ""}${x.lit ? " lit" : ""}" data-ses="${x.id}"><span class="lv-os">${os(s.os)}</span><span class="lv-tx"><b>${x.id}</b><span>${x.note ? x.tmux + " · " + x.note : x.tmux}</span></span></div>`).join("");

    // Files: the app's iCloud Drive folder, or (1.0, no iCloud) a server folder linked there.
    const filesRow = `<div class="lv-file"><span class="lv-tile">${ic.drive}</span>api-1<span>/srv/app</span></div>`;

    const html = `
    <div class="lv-app">
        <div class="lv-side">
            <div class="lv-top">
                <div class="lv-search"><span class="lv-ic">${ic.search}</span>Search<kbd>⌘K</kbd></div>
                <span class="lv-ic lv-tool">${ic.plus}</span><span class="lv-ic lv-tool lv-hide">${ic.side}</span>
            </div>
            <div class="lv-list">
                <div class="lv-h">Servers<span class="lv-ic">${ic.plus}</span></div>
                ${groups.map((g) => `
                <div class="lv-grp"><span class="lv-ic lv-chev">${ic.chev}</span>${g.tag ? `<i>${g.tag}</i>` : ""}${g.name}<span class="lv-n">${g.servers.length}</span></div>
                ${g.servers.map(srvRow).join("")}`).join("")}
                <div class="lv-h lv-files">Files<span class="lv-ic">${ic.plus}</span></div>
                ${filesRow}
            </div>
            <div class="lv-foot"><span class="lv-ic">${ic.shield}</span>Keys stay on this iPad<span class="lv-ic lv-r">${ic.gear}</span><span class="lv-ic">${ic.rack}</span></div>
        </div>
        <div class="lv-card">
            <div class="lv-tabs">
                <span class="lv-ic lv-show">${ic.side}</span>
                ${tabs.map((t) => `<div class="lv-tab${t.later ? " lv-later" : ""}" data-tab="${t.id}"><span class="lv-os">${os(t.os)}</span><b>${t.id}</b><span>${t.host}</span><span class="lv-ic lv-x">${ic.x}</span></div>`).join("")}
                <span class="lv-ic lv-add">${ic.plus}</span>
                <div class="lv-conn"><span class="lv-ic">${ic.bars}</span><b></b><span class="lv-dot">·</span><span class="lv-ms"></span></div>
            </div>
            <div class="lv-term"></div>
        </div>
    </div>`;

    // Put the screen in the iPad's screen opening.
    const box = document.createElement("div");
    box.className = "ipad";
    img.parentNode.insertBefore(box, img);
    box.appendChild(img);
    const live = document.createElement("div");
    live.className = "live";
    live.setAttribute("aria-hidden", "true");
    live.innerHTML = html;
    box.appendChild(live);
    const app = live.querySelector(".lv-app");
    const term = live.querySelector(".lv-term");
    const $ = (s) => live.querySelector(s);
    const fit = () => { app.style.transform = `scale(${live.clientWidth / 1376})`; };
    fit();
    if ("ResizeObserver" in window) new ResizeObserver(fit).observe(live);
    else window.addEventListener("resize", fit);

    // The terminal's colours: Plain, the app's default theme (docs/design/themes.json).
    const PLAIN = {"bg":"#000000","fg":"#e5e5e5","cursor":"#e5e5e5","ansi":["#000000","#ff5f56","#28fe14","#cdcd00","#3b78ff","#cd00cd","#00cdcd","#bfbfbf","#767676","#ff6e67","#5ffa68","#fffc67","#6871ff","#ff77ff","#60fdff","#ffffff"]};
    live.style.setProperty("--tb", PLAIN.bg);
    live.style.setProperty("--tf", PLAIN.fg);
    live.style.setProperty("--tc", PLAIN.cursor);
    PLAIN.ansi.forEach((c, i) => live.style.setProperty(`--t${i}`, c));

    // ---------- screen state ----------
    const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const span = (cls, s) => (cls ? `<span class="${cls}">${esc(s)}</span>` : esc(s));
    const ROWS = 52;
    let lines = [];          // finished lines, as HTML
    let typed = null;        // the prompt line being typed: { pre, text }
    let cursor = "blink";    // "blink" | "solid" | "none"
    let dirty = true;
    const push = (h) => { lines.push(h); if (lines.length > ROWS) lines = lines.slice(-ROWS); dirty = true; };
    const render = () => {
        if (!dirty) return;
        dirty = false;
        let out = lines.join("\n");
        if (typed) {
            out += (lines.length ? "\n" : "") + typed.pre + esc(typed.text);
            if (cursor !== "none") out += `<span class="t-cur${cursor === "blink" ? " blink" : ""}"> </span>`;
        }
        term.innerHTML = out;
    };
    const prompt = (user, host, dir) => span("t-dg", `${user}@${host}`) + span("t-w", ` ${dir}`) + span("t-y", " ❯ ");

    const setTab = (id) => {
        const t = tabs.find((x) => x.id === id);
        live.querySelectorAll(".lv-tab").forEach((el) => el.classList.toggle("on", el.dataset.tab === id));
        live.querySelectorAll(".lv-ses").forEach((el) => el.classList.toggle("on", el.dataset.ses === id));
        $(".lv-conn b").textContent = t.host;
        $(".lv-ms").textContent = `${t.ms} ms`;
    };
    // A tap: a soft circle where the finger lands (like iOS's Show Touches), and the control darkens.
    const touch = document.createElement("div");
    touch.className = "lv-touch";
    app.appendChild(touch);
    const press = (el) => {
        const k = live.clientWidth / 1376, a = app.getBoundingClientRect(), r = el.getBoundingClientRect();
        touch.style.left = `${(r.left + Math.min(r.width / 2, 60) - a.left) / k}px`;
        touch.style.top = `${(r.top + r.height / 2 - a.top) / k}px`;
        touch.classList.remove("on");
        void touch.offsetWidth;
        touch.classList.add("on");
        el.classList.add("press");
        setTimeout(() => el.classList.remove("press"), 320);
        setTimeout(() => touch.classList.remove("on"), 700);
    };
    const reset = () => {
        app.classList.remove("full", "fade");
        live.querySelectorAll(".lv-later").forEach((el) => el.classList.remove("shown"));
        $('[data-srv="staging"]').classList.remove("open");
        setTab("deploy");
    };

    // ---------- the script, as timed events ----------
    const events = [];
    let at = 0;
    const ev = (dt, fn) => { at += dt; events.push({ t: at, fn }); };
    const startPrompt = (pre) => ev(0, () => { typed = { pre, text: "" }; cursor = "blink"; dirty = true; });
    const type = (text, wait = 700) => {
        ev(wait, () => { cursor = "solid"; dirty = true; });
        text.split("").forEach((c, i) => ev(i === 0 ? 120 : 42 + ((i * 37) % 58), () => { typed.text += c; dirty = true; }));
        ev(360, () => { const t = typed; typed = null; push(t.pre + esc(t.text)); cursor = "none"; });
    };

    // Beat 1, api-1: api-2 starts, then an Ansible run across both.
    const W = 100;
    const stars = (head) => span("t-b", `${head} ${"*".repeat(Math.max(3, W - head.length - 1))}`);
    const recap = (host, ok, changed) => {
        const cells = [["ok", ok], ["changed", changed], ["unreachable", 0], ["failed", 0], ["skipped", 0], ["rescued", 0], ["ignored", 0]]
            .map(([k, v]) => (k === "ok" ? span("t-g", `${k}=${v}`) : k === "changed" && v > 0 ? span("t-y", `${k}=${v}`) : `${k}=${v}`) + "    ").join("");
        return span(changed ? "t-y" : "t-g", host.padEnd(27)) + ": " + cells;
    };
    const ok = (h) => span("t-g", `ok: [${h}]`);
    const ch = (h) => span("t-y", `changed: [${h}]`);
    const ansible = [
        [300, ""], [250, stars("PLAY [API servers]")], [120, ""], [200, stars("TASK [Gathering Facts]")],
        [750, ok("api-1")], [240, ok("api-2")], [120, ""],
        [170, stars("TASK [api : Install nginx]")], [650, ok("api-1")], [220, ok("api-2")], [120, ""],
        [170, stars("TASK [api : Deploy app config]")], [600, ch("api-1")], [200, ch("api-2")], [120, ""],
        [170, stars("RUNNING HANDLER [api : reload nginx]")], [460, ch("api-1")], [170, ch("api-2")], [120, ""],
        [240, stars("PLAY [Database]")], [120, ""], [190, stars("TASK [Gathering Facts]")], [600, ok("pg-primary")], [120, ""],
        [170, stars("TASK [Ensure postgres is running]")], [480, ok("pg-primary")], [120, ""],
        [340, stars("PLAY RECAP")], [80, recap("pg-primary", 2, 0)], [60, recap("api-1", 4, 2)], [60, recap("api-2", 4, 2)], [80, ""],
    ];
    const web01 = prompt("deploy", "api-1", "~/infra");
    ev(0, () => {
        reset();
        lines = [web01 + esc("git pull"), "Already up to date."];
        typed = { pre: web01, text: "" }; cursor = "blink"; dirty = true;
    });
    type("ansible-playbook -i inventory.ini site.yml", 600);
    ansible.forEach(([d, l]) => ev(d, () => push(l)));
    startPrompt(web01);

    // Beat 2: the sidebar slides away and the access log streams across the full width.
    ev(1300, () => press($(".lv-hide")));
    ev(200, () => app.classList.add("full"));
    type("tail -f /var/log/nginx/access.log", 650);
    const hits = [
        ["203.0.113.24", "GET /api/orders?page=2", 200, 1532], ["198.51.100.7", "GET /", 200, 8841], ["203.0.113.24", "GET /api/orders/7731", 200, 912],
        ["192.0.2.41", "GET /static/app.4f1c.js", 304, 0], ["198.51.100.7", "POST /api/cart", 201, 214], ["203.0.113.88", "GET /healthz", 200, 15],
        ["192.0.2.41", "GET /api/products?tag=new", 200, 4410], ["198.51.100.19", "GET /favicon.ico", 404, 153], ["203.0.113.24", "PUT /api/orders/7731", 200, 640],
        ["198.51.100.7", "GET /api/cart", 200, 388], ["203.0.113.88", "GET /healthz", 200, 15], ["192.0.2.41", "POST /api/checkout", 201, 1207],
        ["198.51.100.19", "GET /api/products/18", 200, 2290], ["203.0.113.24", "GET /api/orders?page=3", 200, 1498],
    ];
    hits.forEach(([ip, req, code, bytes], i) => ev(i === 0 ? 450 : 160 + ((i * 53) % 260), () => {
        const s = 11 + Math.floor(i / 3);
        push(`${ip} - - [14/Dec/2026:14:02:${String(s).padStart(2, "0")} +0000] "${req} HTTP/2.0" ${code === 404 ? span("t-y", "404") : code} ${bytes} "-" "Mozilla/5.0 (iPad; CPU OS 27_0 like Mac OS X)"`);
    }));
    ev(700, () => { push(span("t-w", "^C")); typed = { pre: web01, text: "" }; cursor = "blink"; });

    // Beat 3: the sidebar comes back; a tap on staging opens it, and Compose starts a stack.
    ev(1000, () => press($(".lv-show")));
    ev(200, () => app.classList.remove("full"));
    ev(900, () => press($('[data-srv="staging"]')));
    const az = prompt("deploy", "staging", "~/shop");
    ev(320, () => {
        live.querySelectorAll('[data-tab="main"], [data-ses="main"]').forEach((el) => el.classList.add("shown"));
        $('[data-srv="staging"]').classList.add("open");
        setTab("main");
        lines = ["Welcome to Ubuntu 24.04.1 LTS (GNU/Linux 6.8.0-49-generic x86_64)", ""];
        typed = { pre: az, text: "" }; cursor = "blink"; dirty = true;
    });
    type("docker compose up -d", 800);
    const stack = [["Network", "shop_default", "Creating", "Created", 0.1], ["Container", "shop-redis-1", "Starting", "Started", 0.6],
        ["Container", "shop-db-1", "Starting", "Started", 0.9], ["Container", "shop-api-1", "Starting", "Started", 1.3]];
    const spin = "⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏";
    const compose = (secs, first) => {
        const done = stack.filter((r) => secs >= r[4]).length;
        const rows = [`[+] Running ${done}/${stack.length}`].concat(stack.map(([kind, name, doing, did, end], i) => {
            const fin = secs >= end;
            const head = ` ${fin ? span("t-G", "✔") : spin[(Math.round(secs * 10) + i) % spin.length]} ${kind.padEnd(10)}${name.padEnd(15)}`;
            const t = `${Math.min(secs, end).toFixed(1)}s`;
            return head + (fin ? span("t-G", did) : doing) + " ".repeat(Math.max(1, 60 - did.length)) + t;
        }));
        if (!first) lines = lines.slice(0, -rows.length);
        rows.forEach(push);
    };
    for (let f = 0; f <= 16; f++) ev(f === 0 ? 300 : 110, () => compose(f * 0.1, f === 0));
    startPrompt(az);
    type("docker compose ps", 700);
    ev(260, () => {
        push("NAME           IMAGE            COMMAND                  SERVICE   CREATED         STATUS         PORTS");
        push("shop-api-1     shop/api:1.8.2   \"node server.js\"         api       4 seconds ago   Up 2 seconds   0.0.0.0:8080->8080/tcp");
        push("shop-db-1      postgres:16      \"docker-entrypoint.s…\"   db        4 seconds ago   Up 3 seconds   5432/tcp");
        push("shop-redis-1   redis:7-alpine   \"docker-entrypoint.s…\"   redis     4 seconds ago   Up 3 seconds   6379/tcp");
    });
    startPrompt(az);
    type("curl -s localhost:8080/healthz", 700);
    ev(300, () => push('{"status":"ok","db":"up","cache":"up","version":"1.8.2"}'));
    startPrompt(az);

    // Beat 4: a tap on the htop tab shows pg-primary.
    let rnd = 7;
    const rand = () => ((rnd = (rnd * 16807) % 2147483647) / 2147483647);
    const procs = [
        [2214, "postgres", "4.32G", "812M", "790M", 18, 2.6, 2462, "postgres: app orders 10.0.1.11(51820) SELECT"],
        [2219, "postgres", "4.32G", "640M", "622M", 14, 2.0, 1997, "postgres: app orders 10.0.1.12(40412) UPDATE"],
        [2231, "postgres", "4.32G", "402M", "391M", 9, 1.3, 1288, "postgres: app orders 10.0.1.31(33190) idle in transaction"],
        [1881, "postgres", "4.31G", "1.10G", "1.09G", 6, 3.5, 7900, "postgres: checkpointer"],
        [1884, "postgres", "4.30G", "22M", "20M", 2.4, 0.1, 723, "postgres: walwriter"],
        [1885, "postgres", "4.30G", "18M", "16M", 1.1, 0.1, 401, "postgres: background writer"],
        [1890, "postgres", "4.31G", "9.4M", "7.2M", 0.8, 0.0, 291, "postgres: autovacuum launcher"],
        [3302, "pgbouncer", "38M", "12M", "6.1M", 1.9, 0.0, 830, "/usr/bin/pgbouncer -d /etc/pgbouncer/pgbouncer.ini"],
        [977, "node_exp", "1.22G", "48M", "31M", 0.7, 0.2, 1120, "/usr/local/bin/node_exporter --collector.systemd"],
        [4410, "ops", "13M", "6.0M", "3.9M", 0.6, 0.0, 2, "htop"],
        [812, "root", "18M", "9.2M", "7.8M", 0.2, 0.0, 61, "sshd: ops [priv]"],
        [4398, "ops", "12M", "5.1M", "3.3M", 0.0, 0.0, 1, "tmux new -A -s htop"],
        [1, "root", "171M", "16M", "10M", 0.0, 0.1, 165, "/usr/lib/systemd/systemd --switched-root --system --deserialize 31"],
        [640, "root", "48M", "22M", "21M", 0.0, 0.1, 33, "/usr/lib/systemd/systemd-journald"],
        [701, "chrony", "84M", "4.1M", "3.6M", 0.0, 0.0, 12, "/usr/sbin/chronyd -F 2"],
        [733, "root", "226M", "8.2M", "6.9M", 0.0, 0.0, 9, "/usr/sbin/rsyslogd -n"],
        [742, "root", "221M", "3.6M", "3.2M", 0.0, 0.0, 4, "/usr/sbin/crond -n"],
        [1886, "postgres", "4.30G", "7.1M", "5.0M", 0.0, 0.0, 22, "postgres: logical replication launcher"],
        [655, "root", "33M", "11M", "8.5M", 0.0, 0.0, 5, "/usr/lib/systemd/systemd-udevd"],
        [790, "dbus", "11M", "5.2M", "4.1M", 0.0, 0.0, 3, "/usr/bin/dbus-broker-launch --scope system"],
    ].map((p) => ({ pid: p[0], user: p[1], virt: p[2], res: p[3], shr: p[4], cpu: p[5], mem: p[6], t: p[7], cmd: p[8] }));
    let cpus = [31, 18, 46, 12];
    let up = 41 * 86400 + 6 * 3600 + 12 * 60 + 9;
    const meter = (label, width, fillPct, kernPct, val) => {
        const n = width - label.length - 2, room = n - val.length;
        const fill = Math.min(room, Math.round((n * fillPct) / 100)), k = Math.min(fill, Math.round((n * kernPct) / 100));
        return span("t-c", label) + span("t-W", "[") + span("t-g", "|".repeat(fill - k)) + span("t-r", "|".repeat(k))
            + " ".repeat(room - fill) + span("t-w", val) + span("t-W", "]");
    };
    const time = (sec) => {
        const m = Math.floor(sec / 60), s = sec % 60;
        return m >= 60 ? `${Math.floor(m / 60)}h${String(m % 60).padStart(2, "0")}:${String(Math.floor(s)).padStart(2, "0")}` : `${m}:${s.toFixed(2).padStart(5, "0")}`;
    };
    const htopFrame = () => {
        cpus = cpus.map((c) => Math.max(6, Math.min(74, c + (rand() - 0.5) * 20)));
        procs.forEach((p, i) => { if (i < 9) p.cpu = Math.max(0, +(p.cpu + (rand() - 0.5) * (i < 3 ? 8 : 1.4)).toFixed(1)); p.t += (p.cpu / 100) * 1.4; });
        up += 1;
        const COLW = 62, L = [], R = [];
        cpus.forEach((c, i) => L.push(meter(`  ${i}`, COLW, c, c * 0.18, `${c.toFixed(1)}%`)));
        const mem = 11.2 + rand() * 0.2;
        L.push(meter("  Mem", COLW, (mem / 31.2) * 100, 0, `${mem.toFixed(1)}G/31.2G`));
        L.push(meter("  Swp", COLW, 0, 0, "0K/4.00G"));
        const la = (1.3 + rand() * 0.3).toFixed(2);
        const d = Math.floor(up / 86400), h = Math.floor((up % 86400) / 3600), m = Math.floor((up % 3600) / 60), s = up % 60;
        const two = (n) => String(n).padStart(2, "0");
        R.push(span("t-c", "  Tasks: ") + span("t-W", "96") + span("t-c", ", ") + span("t-g", "214") + span("t-c", " thr; ") + span("t-g", String(1 + Math.round(rand() * 3))) + span("t-c", " running"));
        R.push(span("t-c", "  Load average: ") + span("t-W", la) + " " + span("t-c", "1.21") + " " + span("t-c", "1.05"));
        R.push(span("t-c", "  Uptime: ") + span("t-W", `${d} days, ${two(h)}:${two(m)}:${two(s)}`));
        const out = [];
        for (let i = 0; i < 6; i++) out.push((L[i] || "") + "  " + (R[i] || ""));
        out.push("");
        out.push(span("t-head", "    PID USER       PRI  NI  VIRT   RES   SHR S  CPU% MEM%   TIME+  Command".padEnd(126)));
        procs.slice().sort((a, b) => b.cpu - a.cpu).forEach((p, i) => {
            const row = `${String(p.pid).padStart(7)} ${p.user.padEnd(9)}  20   0 ${p.virt.padStart(5)} ${p.res.padStart(5)} ${p.shr.padStart(5)} ${p.cpu > 8 ? "R" : "S"} ${p.cpu.toFixed(1).padStart(5)} ${p.mem.toFixed(1).padStart(4)} ${time(p.t).padStart(8)}  ${p.cmd}`;
            out.push(i === 0 ? span("t-sel", row.padEnd(126)) : esc(row));
        });
        while (out.length < 50) out.push("");
        out.push([["F1", "Help  "], ["F2", "Setup "], ["F3", "Search"], ["F4", "Filter"], ["F5", "Tree  "], ["F6", "SortBy"], ["F7", "Nice -"], ["F8", "Nice +"], ["F9", "Kill  "], ["F10", "Quit  "]]
            .map(([k, v]) => span("t-W", k) + span("t-key", v)).join(""));
        lines = out; typed = null; dirty = true;
    };
    ev(1500, () => press($('[data-tab="htop"]')));
    ev(300, () => { setTab("htop"); htopFrame(); });
    for (let i = 0; i < 5; i++) ev(1400, htopFrame);
    ev(1100, () => app.classList.add("fade"));
    ev(450, () => {});
    const LOOP = at;

    if (calm) {
        // One still frame: the Ansible run has finished and api-2 is up.
        reset();
        lines = [web01 + esc("git pull"), "Already up to date.", web01 + esc("ansible-playbook -i inventory.ini site.yml")];
        ansible.forEach(([, l]) => lines.push(l));
        typed = { pre: web01, text: "" }; cursor = "none"; dirty = true; render();
        return;
    }

    let clock = 0, next = 0, last = 0, onScreen = false, raf = 0;
    const tick = (now) => {
        raf = 0;
        if (!onScreen || document.hidden) return;
        clock += Math.min(100, now - (last || now));
        last = now;
        while (next < events.length && events[next].t <= clock) events[next++].fn();
        if (clock >= LOOP) { clock = 0; next = 0; }
        render();
        raf = requestAnimationFrame(tick);
    };
    const go = () => { if (!raf && onScreen && !document.hidden) { last = 0; raf = requestAnimationFrame(tick); } };
    events[0].fn(); next = 1; render();
    if ("IntersectionObserver" in window) {
        new IntersectionObserver((es) => { onScreen = es[0].isIntersecting; go(); }, { threshold: 0.2 }).observe(live);
    } else { onScreen = true; go(); }
    document.addEventListener("visibilitychange", go);
})();
