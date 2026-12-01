/** Official mark from the owner's traced SVG. Do not redraw the wedge. */

export const GIST_GOLD = "#F5C518";
export const GIST_RED = "#E21B23";
export const GIST_GREEN = "#0B4D2C";

const GOLD =
  "M277.5 36.0 L266.0 31.0 L250.2 26.0 L236.2 23.0 L221.5 21.0 L196.2 20.2 L184.5 21.0 L165.0 24.0 L149.0 28.0 L134.2 33.0 L116.2 41.2 L102.8 49.0 L90.0 58.2 L76.8 70.0 L68.0 79.2 L56.0 94.8 L45.0 113.5 L35.0 138.5 L30.0 157.8 L27.0 183.0 L27.0 202.2 L29.0 220.5 L32.2 235.0 L36.0 247.2 L44.0 266.0 L50.0 277.0 L57.2 288.2 L69.5 304.5 L48.0 390.0 L47.8 395.2 L50.8 394.8 L133.0 347.8 L135.0 347.8 L155.2 354.8 L168.2 357.8 L181.0 359.8 L196.2 361.0 L215.8 361.0 L233.8 359.5 L248.5 356.8 L265.5 351.8 L284.0 343.5 L297.2 335.8 L308.2 327.8 L320.8 316.8 L328.8 308.5 L339.5 294.8 L346.8 283.5 L353.8 270.0 L358.5 258.0 L362.8 243.8 L365.8 228.0 L367.5 207.8 L367.5 190.2 L366.8 177.5 L365.5 172.0 L199.8 172.0 L198.2 173.5 L184.0 232.8 L184.0 234.8 L185.0 235.8 L285.8 235.8 L286.8 236.5 L284.0 244.2 L277.0 256.2 L272.8 261.5 L262.2 271.0 L255.2 275.8 L246.5 280.0 L235.5 283.8 L224.5 286.0 L203.8 287.2 L182.2 285.0 L162.2 279.0 L145.0 270.0 L130.0 258.0 L118.8 245.0 L109.8 229.5 L103.8 211.0 L102.0 197.0 L102.0 184.0 L103.8 170.5 L106.0 162.2 L110.8 150.0 L116.0 140.5 L124.8 128.8 L132.8 120.8 L141.2 114.0 L153.8 106.8 L167.2 101.8 L180.8 98.8 L194.8 97.8 L211.2 98.8 L226.2 101.8 L238.5 105.8 L244.2 108.5 L246.5 108.5 L292.0 46.2 L292.0 44.2Z";

const RED =
  "M359.5 131.0 L356.5 121.0 L349.8 105.0 L337.8 85.2 L330.5 76.0 L317.5 63.0 L305.5 53.2 L303.0 52.8 L300.2 55.5 L245.2 130.2 L245.0 132.5 L246.8 134.0 L357.8 134.0 L359.5 132.5Z";

export function GistMark({ size = 48, title }: { size?: number; title?: string }) {
  return (
    <svg
      className="gist-mark"
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect width="200" height="200" rx="46" fill={GIST_GREEN} />
      <g transform="translate(18 18) scale(0.82)">
        <g transform="translate(0.17 -5.67) scale(0.50802)">
          <path fill={GIST_GOLD} fillRule="evenodd" d={GOLD} />
          <path className="gist-notch" fill={GIST_RED} d={RED} />
        </g>
      </g>
    </svg>
  );
}
