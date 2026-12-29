import {Dimensions, PixelRatio, Platform, ScaledSize, StatusBar} from 'react-native';
// import CommonFunctions from './CommonFunctions';

// ─── Design Reference (standard phone — iPhone 14 / 15 Pro) ─────────────────
const DESIGN_WIDTH = 390;
const DESIGN_HEIGHT = 844;

// ─── Screen Metrics ──────────────────────────────────────────────────────────
let SCREEN_WIDTH = Dimensions.get('window').width;
let SCREEN_HEIGHT = Dimensions.get('window').height;

// const STATUS_BAR_HEIGHT: number = CommonFunctions.isIos
//   ? 0
//   : StatusBar.currentHeight || 0;

// ─── Device Type Detection ───────────────────────────────────────────────────
type DeviceType = 'phone' | 'tablet' | 'tv';

const detectDeviceType = (width: number, height: number): DeviceType => {
  if (Platform.isTV) {
    return 'tv';
  }
  const shortestSide = Math.min(width, height);
  if (shortestSide >= 600) {
    return 'tablet';
  }
  return 'phone';
};

let deviceType: DeviceType = detectDeviceType(SCREEN_WIDTH, SCREEN_HEIGHT);

// ─── Scaling Configuration Per Device ────────────────────────────────────────
// moderateFactor: 0 = no extra scaling, 1 = full proportional scaling.
// Values between 0–1 temper the scaling on larger screens so UI elements
// grow but don't become comically oversized.
// maxScale: absolute cap on the multiplier to prevent runaway sizes.
const DEVICE_CONFIG: Record<
  DeviceType,
  {moderateFactor: number; maxScale: number}
> = {
  phone: {moderateFactor: 1, maxScale: Infinity},
  tablet: {moderateFactor: 0.55, maxScale: 1.6},
  tv: {moderateFactor: 0.45, maxScale: 1.6},
};

// ─── Internal Helpers ────────────────────────────────────────────────────────
/** On phones, keep scaling tied to portrait-equivalent axes so landscape rotation
 *  does not inflate icon/text sizes (vw against the long edge ~2x design width). */
const getScaleWidth = (): number =>
  deviceType === 'phone' ? Math.min(SCREEN_WIDTH, SCREEN_HEIGHT) : SCREEN_WIDTH;

const getScaleHeight = (): number =>
  deviceType === 'phone' ? Math.max(SCREEN_WIDTH, SCREEN_HEIGHT) : SCREEN_HEIGHT;

const scale = (
  value: number,
  designBase: number,
  screenBase: number,
): number => {
  const ratio = screenBase / designBase;
  const {moderateFactor, maxScale} = DEVICE_CONFIG[deviceType];

  if (deviceType === 'phone') {
    return PixelRatio.roundToNearestPixel(value * ratio);
  }

  // Moderate scaling: value + (ratio − 1) × value × factor
  const scaled = value + (ratio - 1) * value * moderateFactor;
  const capped = Math.min(scaled, value * maxScale);
  return PixelRatio.roundToNearestPixel(capped);
};

// ─── Public API ──────────────────────────────────────────────────────────────

/**
 * Viewport-width scaling.
 * Pass the pixel value from the phone design; the function returns the
 * correct value for the current device (phone / tablet / TV).
 *
 * Use for: width, horizontal padding & margin, border-radius, font-size,
 *          icon size, gap, column width.
 */
export const vw = (value: number): number =>
  scale(value, DESIGN_WIDTH, getScaleWidth());

/**
 * Viewport-height scaling.
 * Same idea as `vw` but against the vertical axis.
 *
 * Use for: height, vertical padding & margin, line-height, top / bottom
 *          offsets, row height.
 */
export const vh = (value: number): number =>
  scale(value, DESIGN_HEIGHT, getScaleHeight());

export const isPortraitLayout = (): boolean => {
  const {width, height} = Dimensions.get('window');
  return height >= width;
};

/** Resolves once window dimensions reflect portrait (height >= width). */
export const waitForPortraitLayout = (timeoutMs = 800): Promise<void> => {
  if (isPortraitLayout()) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const subscription = Dimensions.addEventListener('change', ({window}) => {
      if (window.height >= window.width) {
        subscription.remove();
        clearTimeout(timeoutId);
        resolve();
      }
    });

    timeoutId = setTimeout(() => {
      subscription.remove();
      resolve();
    }, timeoutMs);
  });
};

// ─── Device-Type Queries ─────────────────────────────────────────────────────

export const isPh = (): boolean => deviceType === 'phone';
export const isTablet = (): boolean => deviceType === 'tablet';
export const isTVDevice = (): boolean => deviceType === 'tv';
export const getDeviceType = (): DeviceType => deviceType;

/**
 * Pick a value depending on the current device type.
 *
 * @example
 *   paddingHorizontal: deviceSelect({ phone: vw(16), tablet: vw(32), tv: vw(48) })
 */
export const deviceSelect = <T>(map: {phone: T; tablet: T; tv: T}): T =>
  map[deviceType];

// ─── Dimension Change Listener ───────────────────────────────────────────────
// Keeps metrics fresh on rotation, foldable state changes, or split-screen.
Dimensions.addEventListener('change', ({window}: {window: ScaledSize}) => {
  SCREEN_WIDTH = window.width;
  SCREEN_HEIGHT = window.height;
  deviceType = detectDeviceType(SCREEN_WIDTH, SCREEN_HEIGHT);
});

// ─── Exports ─────────────────────────────────────────────────────────────────
// export {SCREEN_WIDTH, SCREEN_HEIGHT, STATUS_BAR_HEIGHT};
export type {DeviceType};
export const isPhone = isPh();
export const isTab = isTablet();
export const isTV = isTVDevice();
const IOS_SMALL_TABLET_MAX_SHORTEST_SIDE = 744; // iPad mini range
export const isSmallTab =
  Platform.OS === 'ios' &&
  isTab &&
  Math.min(SCREEN_WIDTH, SCREEN_HEIGHT) <= IOS_SMALL_TABLET_MAX_SHORTEST_SIDE;
export default {
  vh,
  vw,
  SCREEN_WIDTH,
  SCREEN_HEIGHT,
//   STATUS_BAR_HEIGHT,
  isPhone,
  isTab,
  isTV,
  getDeviceType,
  deviceSelect,
  isSmallTab,
};

// import {Dimensions, PixelRatio, StatusBar} from 'react-native';
// import CommonFunctions from './CommonFunctions';
// export const SCREEN_WIDTH = Dimensions.get('window').width;
// export const SCREEN_HEIGHT = Dimensions.get('window').height;

// const STATUS_BAR_HEIGHT = CommonFunctions.isIos ? 0 : StatusBar.currentHeight || 0;

// const DESIGN_WIDTH = SCREEN_WIDTH;
// const DESIGN_HEIGHT = SCREEN_HEIGHT;

// export const vw = (width: number) => {
//   const percent = (width / DESIGN_WIDTH) * 100;
//   const elemWidth = parseFloat(percent + '%');
//   return PixelRatio.roundToNearestPixel((SCREEN_WIDTH * elemWidth) / 100);
// };

// export const vh = (height: number) => {
//   const percent = (height / DESIGN_HEIGHT) * 100;
//   const elemHeight = parseFloat(percent + '%');
//   return PixelRatio.roundToNearestPixel((SCREEN_HEIGHT * elemHeight) / 100);
// };

// export default {
//   vh,
//   vw,
//   SCREEN_WIDTH,
//   SCREEN_HEIGHT,
// };