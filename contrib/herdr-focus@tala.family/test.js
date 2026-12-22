import {selectTerminal} from './routing.js';

function window(pid, title, app = 'com.mitchellh.ghostty') {
    return {get_pid: () => pid, get_title: () => title, get_gtk_application_id: () => app};
}
const a = window(1, 'Devbox');
const b = window(1, 'Local');
const c = window(2, 'Local');
const other = window(1, 'Local', 'browser');
for (const [windows, pid, title, expected] of [
    [[a, b, c, other], 1, 'Local', b],
    [[a, b, c], 2, 'Old title', c],
    [[a, b], 1, 'Old title', null],
    [[b, window(1, 'Local')], 1, 'Local', null],
    [[a], 2, 'Devbox', null],
    [[other], 1, 'Local', null],
    [[], 1, 'Local', null],
]) {
    if (selectTerminal(windows, pid, title) !== expected)
        throw new Error('Incorrect terminal selection');
}
print('7 terminal selection cases passed');
