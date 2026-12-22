export function selectTerminal(windows, pid, title) {
    if (!Number.isInteger(pid) || pid <= 0)
        return null;
    const hosts = windows.filter(win => win.get_pid() === pid &&
        win.get_gtk_application_id() === 'com.mitchellh.ghostty' && !win.skip_taskbar);
    if (hosts.length === 1)
        return hosts[0];
    const matches = hosts.filter(win => title && win.get_title() === title);
    return matches.length === 1 ? matches[0] : null;
}
