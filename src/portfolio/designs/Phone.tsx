import type { ReactNode } from 'react';
import { Signal, Wifi, BatteryFull } from 'lucide-react';

/** iPhone-style frame (390×844 logical points), scaled with CSS zoom via `scale`. The screen scrolls inside. */
export default function Phone({ children, dark = false, scale = 1, label }: { children: ReactNode; dark?: boolean; scale?: number; label?: string }) {
  return (
    <div className="dz-phone-wrap" style={{ width: 390 * scale + 24 * scale, height: 844 * scale + 24 * scale }}>
      {/* `zoom` (not transform: scale) so sticky bars inside the screen are placed correctly in WebKit/iOS */}
      <div className="dz-phone" style={{ zoom: scale }} role="group" aria-label={label}>
        <div className={`dz-screen${dark ? ' dark' : ''}`}>
          <div className="dz-status" aria-hidden="true">
            <span>9:41</span>
            <i className="dz-island" />
            <span className="dz-status-icons"><Signal size={15} /><Wifi size={15} /><BatteryFull size={20} /></span>
          </div>
          <div className="dz-scroll">{children}</div>
          <i className="dz-home" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
