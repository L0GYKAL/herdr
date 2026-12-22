import Gio from 'gi://Gio';
import Meta from 'gi://Meta';
import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import {selectTerminal} from './routing.js';

const xml = `<node><interface name="org.gnome.Shell.Extensions.HerdrFocus">
    <method name="Present">
        <arg type="u" direction="in"/>
        <arg type="s" direction="in"/>
        <arg type="b" direction="out"/>
    </method>
</interface></node>`;

export default class HerdrFocus extends Extension {
    enable() {
        this.bridge = Gio.DBusExportedObject.wrapJSObject(xml, this);
        this.bridge.export(Gio.DBus.session, '/org/gnome/Shell/Extensions/HerdrFocus');
    }

    Present(pid, title) {
        if (Main.sessionMode.isLocked || Main.sessionMode.isGreeter)
            return false;
        const windows = global.display.get_tab_list(Meta.TabList.NORMAL_ALL, null);
        const host = selectTerminal(windows, pid, title);
        if (!host)
            return false;
        Main.activateWindow(host, global.get_current_time());
        return true;
    }

    disable() {
        this.bridge?.unexport();
        this.bridge = null;
    }
}
