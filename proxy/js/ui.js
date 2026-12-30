const configurationBackdrop = document.getElementById('configuration-backdrop');
const backgroundSaturationControl = document.getElementById('backgroundSaturation');
const backgroundSaturationValue = document.getElementById('backgroundSaturationValue');
const backgroundOpacityControl = document.getElementById('backgroundOpacity');
const backgroundOpacityValue = document.getElementById('backgroundOpacityValue');
const backgroundDarkInvertControl = document.getElementById('backgroundDarkInvert');
const backgroundPresetSelect = document.getElementById('backgroundPresetSelect');
const backgroundTypeRasterControl = document.getElementById('backgroundTypeRaster');
const backgroundTypeVectorControl = document.getElementById('backgroundTypeVector');
const backgroundUrlControl = document.getElementById('backgroundUrl');
const backgroundCustomFields = document.getElementById('backgroundCustomFields');
const backgroundHillShadeControl = document.getElementById('backgroundHillShade');
const stationLabelNameControl = document.getElementById('stationLabelName');
const stationLabelReferenceControl = document.getElementById('stationLabelReference');
const themeSystemControl = document.getElementById('themeSystem');
const themeDarkControl = document.getElementById('themeDark');
const themeLightControl = document.getElementById('themeLight');
const historicalInfrastructureNoneControl = document.getElementById('historicalInfrastructureNone');
const historicalInfrastructureOpenHistoricalMapControl = document.getElementById('historicalInfrastructureOpenHistoricalMap');
const historicalInfrastructureOpenStreetMapControl = document.getElementById('historicalInfrastructureOpenStreetMap');
const futureInfrastructureNoneControl = document.getElementById('futureInfrastructureNone');
const futureInfrastructureConstructionControl = document.getElementById('futureInfrastructureConstruction');
const futureInfrastructureConstructionProposedControl = document.getElementById('futureInfrastructureConstructionProposed');
const editorIDControl = document.getElementById('editorID');
const editorJOSMControl = document.getElementById('editorJOSM');
const localizationDisabledControl = document.getElementById('localizationDisabled');
const localizationAutomaticControl = document.getElementById('localizationAutomatic');
const localizationCustomControl = document.getElementById('localizationCustom');
const localizationCustomLanguageControl = document.getElementById('localizationCustomLanguage');
const diagnosticsEnabledControl = document.getElementById('diagnosticsEnabled');
const backgroundMapContainer = document.getElementById('background-map');
const newsContent = document.getElementById('news-content');
const drawerSettingsFooter = document.getElementById('drawer-settings-footer');
const aboutDataFreshness = document.getElementById('about-data-freshness');
const aboutBackgroundCredit = document.getElementById('about-background-credit');
const aboutBackgroundCreditLink = document.getElementById('about-background-credit-link');
const themeColorMeta = document.getElementById('theme-color-meta');
const uiToast = document.getElementById('ui-toast');
const mapContainer = document.getElementById('map-container');
const ormOverlayRoot = document.getElementById('orm-overlay-root');
const ormSheetBackdrop = document.getElementById('orm-sheet-backdrop');

const isMobileViewport = () => window.innerWidth < 768;

function syncSheetBackdrop() {
  if (!ormSheetBackdrop) {
    return;
  }
  const hasMobileOverlay = isMobileViewport() && Boolean(
    legendControl.isLegendShown() ||
    styleControl.isAnyMenuOpen() ||
    searchControl.isExpanded() ||
    dateControl.isExpanded()
  );
  ormSheetBackdrop.classList.toggle('show', hasMobileOverlay);
  ormSheetBackdrop.setAttribute('aria-hidden', String(!hasMobileOverlay));
}

function closeAllOverlays(except = null) {
  if (except !== 'search') {
    searchControl.collapse();
  }
  if (except !== 'style') {
    styleControl.closeAllMenus();
  }
  if (except !== 'legend') {
    legendControl.hideLegend();
  }
  if (except !== 'timeline') {
    dateControl.collapse();
  }
  syncSheetBackdrop();
}

if (ormSheetBackdrop) {
  ormSheetBackdrop.onclick = () => closeAllOverlays();
}

window.addEventListener('resize', () => {
  styleControl.repositionOpenMenu();
  syncSheetBackdrop();
});

let toastTimer = null;
function showToast(message) {
  if (!uiToast) {
    return;
  }
  uiToast.innerText = message;
  uiToast.classList.add('show');
  if (toastTimer) {
    clearTimeout(toastTimer);
  }
  toastTimer = setTimeout(() => {
    uiToast.classList.remove('show');
  }, 2400);
}

let activeModalTrigger = null;
let activeModalElement = null;

function getFocusableElements(container) {
  return [...container.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )].filter(el => el.offsetParent !== null);
}

function openModal(backdrop, focusTarget) {
  closeAllOverlays();
  if (activeModalElement && activeModalElement !== backdrop) {
    closeModal(activeModalElement, false);
  }
  if (!activeModalElement) {
    activeModalTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }
  activeModalElement = backdrop;
  backdrop.style.display = 'block';
  backdrop.setAttribute('aria-hidden', 'false');

  const target = focusTarget || getFocusableElements(backdrop)[0] || backdrop;
  if (target && typeof target.focus === 'function') {
    target.focus();
  }
}

function closeModal(backdrop, restoreFocus = true) {
  if (backdrop.style.display !== 'block') {
    return;
  }
  backdrop.style.display = 'none';
  backdrop.setAttribute('aria-hidden', 'true');
  if (activeModalElement === backdrop) {
    activeModalElement = null;
    if (restoreFocus && activeModalTrigger && document.contains(activeModalTrigger)) {
      activeModalTrigger.focus();
    }
    activeModalTrigger = null;
  }
}

const regionDisplayNames = (() => {
  try {
    return new Intl.DisplayNames([navigator.language, 'en'], { type: 'region' });
  } catch {
    return null;
  }
})();

function formatCountryLabel(countryCode) {
  const flag = getFlagEmoji(countryCode);
  const name = regionDisplayNames?.of(countryCode.toUpperCase());
  return name && name !== countryCode.toUpperCase()
    ? `${flag} ${name}`
    : `${flag} ${countryCode}`;
}

function formatRailwayType(railway) {
  if (!railway || typeof railway !== 'string') {
    return '';
  }
  const formatted = railway.replace(/_/g, ' ');
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

const MD5 = function(d){var r = M(V(Y(X(d),8*d.length)));return r.toLowerCase()};function M(d){for(var _,m="0123456789ABCDEF",f="",r=0;r<d.length;r++)_=d.charCodeAt(r),f+=m.charAt(_>>>4&15)+m.charAt(15&_);return f}function X(d){for(var _=Array(d.length>>2),m=0;m<_.length;m++)_[m]=0;for(m=0;m<8*d.length;m+=8)_[m>>5]|=(255&d.charCodeAt(m/8))<<m%32;return _}function V(d){for(var _="",m=0;m<32*d.length;m+=8)_+=String.fromCharCode(d[m>>5]>>>m%32&255);return _}function Y(d,_){d[_>>5]|=128<<_%32,d[14+(_+64>>>9<<4)]=_;for(var m=1732584193,f=-271733879,r=-1732584194,i=271733878,n=0;n<d.length;n+=16){var h=m,t=f,g=r,e=i;f=md5_ii(f=md5_ii(f=md5_ii(f=md5_ii(f=md5_hh(f=md5_hh(f=md5_hh(f=md5_hh(f=md5_gg(f=md5_gg(f=md5_gg(f=md5_gg(f=md5_ff(f=md5_ff(f=md5_ff(f=md5_ff(f,r=md5_ff(r,i=md5_ff(i,m=md5_ff(m,f,r,i,d[n+0],7,-680876936),f,r,d[n+1],12,-389564586),m,f,d[n+2],17,606105819),i,m,d[n+3],22,-1044525330),r=md5_ff(r,i=md5_ff(i,m=md5_ff(m,f,r,i,d[n+4],7,-176418897),f,r,d[n+5],12,1200080426),m,f,d[n+6],17,-1473231341),i,m,d[n+7],22,-45705983),r=md5_ff(r,i=md5_ff(i,m=md5_ff(m,f,r,i,d[n+8],7,1770035416),f,r,d[n+9],12,-1958414417),m,f,d[n+10],17,-42063),i,m,d[n+11],22,-1990404162),r=md5_ff(r,i=md5_ff(i,m=md5_ff(m,f,r,i,d[n+12],7,1804603682),f,r,d[n+13],12,-40341101),m,f,d[n+14],17,-1502002290),i,m,d[n+15],22,1236535329),r=md5_gg(r,i=md5_gg(i,m=md5_gg(m,f,r,i,d[n+1],5,-165796510),f,r,d[n+6],9,-1069501632),m,f,d[n+11],14,643717713),i,m,d[n+0],20,-373897302),r=md5_gg(r,i=md5_gg(i,m=md5_gg(m,f,r,i,d[n+5],5,-701558691),f,r,d[n+10],9,38016083),m,f,d[n+15],14,-660478335),i,m,d[n+4],20,-405537848),r=md5_gg(r,i=md5_gg(i,m=md5_gg(m,f,r,i,d[n+9],5,568446438),f,r,d[n+14],9,-1019803690),m,f,d[n+3],14,-187363961),i,m,d[n+8],20,1163531501),r=md5_gg(r,i=md5_gg(i,m=md5_gg(m,f,r,i,d[n+13],5,-1444681467),f,r,d[n+2],9,-51403784),m,f,d[n+7],14,1735328473),i,m,d[n+12],20,-1926607734),r=md5_hh(r,i=md5_hh(i,m=md5_hh(m,f,r,i,d[n+5],4,-378558),f,r,d[n+8],11,-2022574463),m,f,d[n+11],16,1839030562),i,m,d[n+14],23,-35309556),r=md5_hh(r,i=md5_hh(i,m=md5_hh(m,f,r,i,d[n+1],4,-1530992060),f,r,d[n+4],11,1272893353),m,f,d[n+7],16,-155497632),i,m,d[n+10],23,-1094730640),r=md5_hh(r,i=md5_hh(i,m=md5_hh(m,f,r,i,d[n+13],4,681279174),f,r,d[n+0],11,-358537222),m,f,d[n+3],16,-722521979),i,m,d[n+6],23,76029189),r=md5_hh(r,i=md5_hh(i,m=md5_hh(m,f,r,i,d[n+9],4,-640364487),f,r,d[n+12],11,-421815835),m,f,d[n+15],16,530742520),i,m,d[n+2],23,-995338651),r=md5_ii(r,i=md5_ii(i,m=md5_ii(m,f,r,i,d[n+0],6,-198630844),f,r,d[n+7],10,1126891415),m,f,d[n+14],15,-1416354905),i,m,d[n+5],21,-57434055),r=md5_ii(r,i=md5_ii(i,m=md5_ii(m,f,r,i,d[n+12],6,1700485571),f,r,d[n+3],10,-1894986606),m,f,d[n+10],15,-1051523),i,m,d[n+1],21,-2054922799),r=md5_ii(r,i=md5_ii(i,m=md5_ii(m,f,r,i,d[n+8],6,1873313359),f,r,d[n+15],10,-30611744),m,f,d[n+6],15,-1560198380),i,m,d[n+13],21,1309151649),r=md5_ii(r,i=md5_ii(i,m=md5_ii(m,f,r,i,d[n+4],6,-145523070),f,r,d[n+11],10,-1120210379),m,f,d[n+2],15,718787259),i,m,d[n+9],21,-343485551),m=safe_add(m,h),f=safe_add(f,t),r=safe_add(r,g),i=safe_add(i,e)}return Array(m,f,r,i)}function md5_cmn(d,_,m,f,r,i){return safe_add(bit_rol(safe_add(safe_add(_,d),safe_add(f,i)),r),m)}function md5_ff(d,_,m,f,r,i,n){return md5_cmn(_&m|~_&f,d,_,r,i,n)}function md5_gg(d,_,m,f,r,i,n){return md5_cmn(_&f|m&~f,d,_,r,i,n)}function md5_hh(d,_,m,f,r,i,n){return md5_cmn(_^m^f,d,_,r,i,n)}function md5_ii(d,_,m,f,r,i,n){return md5_cmn(m^(_|~f),d,_,r,i,n)}function safe_add(d,_){var m=(65535&d)+(65535&_);return(d>>16)+(_>>16)+(m>>16)<<16|65535&m}function bit_rol(d,_){return d<<_|d>>>32-_};

function objectsEqual(left, right, valueComparison) {
  return left &&
    right &&
    Object.keys(left).length === Object.keys(right).length &&
    Object.keys(left).every(key => right[key] && valueComparison(left[key], right[key]));
}

function setsEqual(left, right) {
  return left && right && left.isSubsetOf(right) && right.isSubsetOf(left);
}

function getFlagEmoji(countryCode) {
  const codePoints = countryCode.toUpperCase()
    .split('')
    .map(char =>  127397 + char.charCodeAt());
  return String.fromCodePoint(...codePoints);
}

const emptyGeoJsonData = {
  type: 'FeatureCollection',
  features: [],
};

let locale = new Intl.Locale(navigator.language);
window.addEventListener('languagechange', () => {
  locale = new Intl.Locale(navigator.language);
  console.info(`Browser language changed to ${locale.language}`);

  const localization = configuration.localization ?? defaultConfiguration.localization;
  if (localization === 'automatic') {
    languageControl.selectLanguage(configuredLanguage());
  }
})

const icons = {
  railway: {
    station: '<svg xmlns="http://www.w3.org/2000/svg" width="auto" height="16" viewBox="0 0 5120 5120"><path d="M1215 4784c-46-24-63-43-81-90-13-34-14-52-7-81 6-21 113-204 237-408 125-203 228-374 229-378 1-5-29-18-68-31-219-71-376-206-475-411-89-184-85-115-85-1310 0-1138-2-1097 56-1243 98-248 318-434 584-494 88-19 1822-19 1910 0 309 70 537 293 621 607 18 66 19 126 19 1125 0 1200 4 1131-85 1315-56 116-134 213-223 281-70 53-201 119-274 138-26 7-47 17-46 22s105 178 231 384c134 219 233 391 237 412 5 26 1 49-13 80-45 104-170 129-245 50-15-16-60-82-100-148l-73-119H1556l-73 119c-83 136-105 163-150 182-42 18-81 18-118-2zm2145-629c0-2-42-73-93-157l-94-153H1948l-94 153c-52 84-94 155-94 157 0 3 360 5 800 5s800-2 800-5zm-1512-975c48-30 72-75 72-140 0-100-60-160-160-160s-160 60-160 159c0 63 26 113 74 142 43 26 130 26 174-1zm1600 0c48-30 72-75 72-140 0-100-60-160-160-160s-160 60-160 160 60 160 160 160c37 0 66-6 88-20zm28-797c34-11 67-35 110-77 98-98 94-69 94-706s4-608-94-706c-102-101-26-95-1042-92l-879 3-47 23c-60 30-120 90-150 150l-23 47-3 559c-3 654-7 623 92 722 100 99 23 92 1022 93 788 1 875-1 920-16z"/></svg>',
    halt: '<svg xmlns="http://www.w3.org/2000/svg"  width="auto" height="16" viewBox="0 0 5120 5120"><g><path d="M1835 5111c-76-19-115-67-115-141 0-55 27-102 72-127 29-16 66-18 326-21l292-3V3202l-417-5c-453-5-465-6-582-64-81-40-200-161-238-243-60-129-58-76-58-1290s-2-1161 58-1290c41-89 158-206 247-247 128-60 89-58 1140-58s1012-2 1140 58c89 41 206 158 247 247 60 129 58 76 58 1290s2 1161-58 1290c-39 83-157 205-238 244-119 57-130 58-581 63l-418 5v1617l293 3c259 3 296 5 325 21 96 53 96 201 0 254-31 17-80 18-748 20-393 1-728-2-745-6zm333-2554 37-37 3-110 4-110h696l4 110 3 110 38 37c36 37 40 38 107 38s71-1 107-38l38-37 3-109 4-109 59-4c53-4 64-9 97-41l37-37V845l-27-52c-40-76-79-115-150-154l-63-34H1955l-63 34c-71 39-110 78-150 154l-27 52v1375l37 37c33 32 44 37 97 41l59 4 4 109c3 104 4 109 33 139 41 43 60 50 128 47 52-3 62-7 95-40z"/><path d="M2010 1850v-150h1100v300H2010v-150zM2012 1165c2-175 6-237 16-247 19-19 1045-19 1064 0 10 10 14 72 16 247l3 235H2009l3-235z"/></g></svg>',
    tram_stop: '<svg xmlns="http://www.w3.org/2000/svg"  width="auto" height="16" viewBox="0 0 5120 5120"><g><path d="M1835 5111c-76-19-115-67-115-141 0-55 27-102 72-127 29-16 66-18 326-21l292-3V3202l-417-5c-453-5-465-6-582-64-81-40-200-161-238-243-60-129-58-76-58-1290s-2-1161 58-1290c41-89 158-206 247-247 128-60 89-58 1140-58s1012-2 1140 58c89 41 206 158 247 247 60 129 58 76 58 1290s2 1161-58 1290c-39 83-157 205-238 244-119 57-130 58-581 63l-418 5v1617l293 3c259 3 296 5 325 21 96 53 96 201 0 254-31 17-80 18-748 20-393 1-728-2-745-6zm333-2554 37-37 3-110 4-110h696l4 110 3 110 38 37c36 37 40 38 107 38s71-1 107-38l38-37 3-109 4-109 59-4c53-4 64-9 97-41l37-37V845l-27-52c-40-76-79-115-150-154l-63-34H1955l-63 34c-71 39-110 78-150 154l-27 52v1375l37 37c33 32 44 37 97 41l59 4 4 109c3 104 4 109 33 139 41 43 60 50 128 47 52-3 62-7 95-40z"/><path d="M2010 1850v-150h1100v300H2010v-150zM2012 1165c2-175 6-237 16-247 19-19 1045-19 1064 0 10 10 14 72 16 247l3 235H2009l3-235z"/></g></svg>',
    service_station: '<svg width="auto" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.12 20.75c-.76 0-1.48-.3-2.03-.84a2.86 2.86 0 0 1 0-4.05l5.51-5.51c-.5-1.94.04-4.03 1.46-5.45a5.667 5.667 0 0 1 5.48-1.46c.26.07.46.27.53.53s0 .53-.19.72l-2.45 2.45.52 1.91 1.91.52 2.45-2.45c.19-.19.47-.26.72-.19.26.07.46.27.53.53.53 1.95-.02 4.05-1.46 5.48-1.42 1.42-3.51 1.96-5.45 1.46l-5.51 5.51c-.54.54-1.26.84-2.02.84Zm8.56-15.98c-.96.08-1.87.5-2.57 1.2-1.14 1.14-1.51 2.81-.96 4.35.1.27.03.58-.18.78l-5.83 5.83c-.53.53-.53 1.4 0 1.93.26.26.6.4.97.4.36 0 .71-.14.96-.4l5.83-5.83c.21-.21.51-.27.78-.18 1.54.54 3.21.18 4.35-.96.7-.7 1.11-1.61 1.2-2.57l-1.63 1.63c-.19.19-.47.26-.73.19l-2.74-.75a.747.747 0 0 1-.53-.53l-.75-2.74c-.07-.26 0-.54.19-.73l1.63-1.63.01.01Z" fill="currentColor"/></svg>',
    yard: '<svg xmlns="http://www.w3.org/2000/svg" width="auto" height="16" viewBox="0 0 5120 5120"><g><path d="M770 5109c-99-12-177-51-258-131-99-98-148-249-124-379 52-281 335-446 597-348 31 11 75 36 99 54l44 33 47-34c211-150 507-85 639 140 187 315-73 706-442 664-67-7-155-43-209-84l-33-25-33 25c-86 65-212 98-327 85zm138-309c44-27 72-76 72-127 0-53-11-81-45-115-108-108-296 1-256 149 11 42 51 89 86 104 38 15 109 10 143-11zm602-2c18-13 42-35 53-49 26-36 27-115 1-160-21-37-92-79-133-79-40 0-109 39-131 74-27 44-27 120 0 164 44 71 143 95 210 50zM3626 5108c-133-17-274-120-335-242-46-93-58-191-37-288 70-315 431-459 691-274l47 34 44-33c166-127 416-104 571 51 100 100 148 248 124 383-39 219-219 372-437 372-107 0-190-27-271-88l-33-24-33 25c-87 67-214 99-331 84zm142-308c95-58 98-207 4-262-51-30-101-32-152-6-56 29-84 75-84 140 0 113 134 188 232 128zm614-5c94-70 82-210-22-263-103-53-210 10-218 128-4 64 18 108 70 141 42 26 131 23 170-6z"/><path d="M2130 4653c-26-10-61-47-79-83-10-19-58-142-106-272l-88-238H453l-6 66c-5 70-21 101-70 138-38 28-113 27-155-3-60-42-62-53-62-348 0-251 1-270 20-301 26-43 97-75 144-67 77 15 126 85 126 183v42h160v-852c0-838 0-854 20-886 12-19 38-41 63-52 41-19 89-20 1867-20s1826 1 1867 20c25 11 51 33 63 52 20 32 20 48 20 886v852h160v-42c0-98 48-168 124-182 50-9 119 22 146 66 19 31 20 50 20 301 0 295-2 306-62 348-42 30-117 31-155 3-49-37-65-68-70-138l-6-66H3263l-88 238c-101 270-113 297-150 332l-27 25-426 2c-235 1-434-1-442-4zm760-425c29-79 55-149 57-155 4-10-77-13-387-13s-391 3-387 13c2 6 28 76 57 155l53 142h554l53-142zm-1390-780c26-14 53-37 65-58 19-34 20-52 20-455 0-414 0-420-22-455-35-56-81-76-167-72-19 2-43 16-72 46l-44 43v433c0 426 0 433 22 468 22 36 85 71 128 72 14 0 46-10 70-22zm768-5c14-11 35-32 46-47 20-27 21-39 21-459v-432l-23-33c-64-89-197-85-259 8-23 33-23 34-23 452 0 449 0 447 52 495 12 12 34 27 48 32 35 15 108 7 138-16zm751 0c14-11 36-35 49-53 22-33 22-34 22-455s0-422-23-455c-62-93-195-97-259-8l-23 33-3 405c-2 223 0 419 3 437 7 40 49 91 90 109 39 18 110 12 144-13zm738 7c25-11 51-33 63-52 19-32 20-49 20-467v-434l-44-43c-29-30-53-44-72-46-86-4-132 16-167 72-22 35-22 41-22 455 0 403 1 421 20 455 22 38 93 80 135 80 14 0 44-9 67-20zM85 1331c-43-26-66-55-74-93-11-51 4-99 41-133C98 1063 2510 7 2560 7c25 0 402 161 1255 534 1368 598 1295 560 1295 662 0 45-5 61-26 87-33 38-74 60-114 60-20 0-485-198-1221-520L2560 309 1371 830c-789 345-1201 520-1223 520-18 0-46-8-63-19z"/></g></svg>',
    junction: '<svg xmlns="http://www.w3.org/2000/svg" width="auto" height="16" viewBox="0 0 24 24"><path d="m2 2 1.313 8.313 2.343-2.344 2.157 2.125c.6.6 1.074 1.206 1.375 1.906.4-1.2.925-2.406 1.624-3.406-.2-.3-.518-.582-.718-.781L7.969 5.655l2.343-2.343L2 2zm20 0-8.313 1.313 2.063 2.062L14.156 7l-.469.5C11.335 9.854 10 12.989 10 16.313V22h4v-5.688c0-2.276.854-4.353 2.5-6l2.094-2.093 2.093 2.094L22 2z"/></svg>',
    spur_junction: '<svg xmlns="http://www.w3.org/2000/svg" width="auto" height="16" viewBox="0 0 5.292 5.292"><path style="stroke-width:.264583" d="m99.982 123.214-2.2.347.546.546-.421.43-.125.132a3.29 3.29 0 0 0-.975 2.332v1.504h1.058V127c0-.602.226-1.151.662-1.587l.554-.554.554.554z" transform="translate(-94.69 -123.214)"/><path style="stroke-width:.203772" d="m95.109 123.822.267 1.694.478-.478.44.433c.122.122.218.246.28.389a2.73 2.73 0 0 1 .33-.695c-.04-.06-.105-.118-.146-.159l-.433-.44.478-.477z" transform="translate(-94.69 -123.214)"/></svg>',
    crossover: '<svg xmlns="http://www.w3.org/2000/svg" width="auto" height="16" viewBox="0 0 24 24"><path d="M5 19 19 5m0 0v4m0-4h-4M5 5l3.5 3.5.875.875M19 19h-4m4 0v-4m0 4-3.5-3.5-.875-.875" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    site: '<svg xmlns="http://www.w3.org/2000/svg" width="auto" height="16" viewBox="0 0 5120 5120"><path d="M2494 5100c-31-12-74-58-229-245-546-658-976-1305-1243-1872-269-570-355-995-288-1413 97-592 462-1092 996-1364C2119 8 2576-44 3005 61c650 159 1180 687 1345 1339 123 486 51 941-252 1583-267 567-697 1214-1243 1872-160 192-198 233-232 246-30 11-101 11-129-1zm319-2344c339-100 590-368 663-704 20-93 23-280 5-372-74-381-387-689-764-750-80-13-234-13-314 0-377 61-690 369-764 750-18 92-15 279 5 372 71 328 321 600 643 698 112 34 158 39 303 35 109-2 152-8 223-29z"/></svg>',
    milestone: '<svg xmlns="http://www.w3.org/2000/svg" width="auto" height="16" viewBox="0 0 5120 5120"><path d="M923 4680c-12-5-26-18-32-29-7-13-11-151-11-404v-384l23-21c21-20 34-22 155-22h132V2790c0-684 4-1064 11-1132 65-605 510-1085 1115-1204 133-27 376-24 514 5 496 105 899 474 1039 948 57 196 55 146 59 1326l3 1087h133c194 0 176-43 176 432 0 365-1 387-19 409l-19 24-1629 2c-926 1-1637-2-1650-7zm888-1416c21-23 24-36 27-120 2-52 6-94 9-94 2 0 57 44 121 98 170 142 170 142 213 142 66 0 106-63 78-120-8-15-88-90-179-165s-171-142-178-149c-11-11 19-40 162-160 97-80 183-158 192-172 38-58-25-145-93-129-16 3-93 60-173 127l-145 121-6-94c-7-111-12-125-51-145-36-18-73-12-105 18l-23 21v401c0 397 0 400 22 423 31 33 96 32 129-3zm907 6c12-12 23-22 24-23s5-105 8-230l5-229 79 117c86 126 106 145 149 145 47 0 64-16 150-143l82-122 5 225c6 270 9 280 96 280 24 0 43-8 59-25l25-24v-394c0-378-1-395-20-420-11-13-32-28-46-31-56-14-79 8-211 203-69 102-129 190-133 194s-66-80-140-187c-138-202-160-224-214-210-14 3-35 18-46 31-19 25-20 42-20 418 0 382 1 393 21 419 27 34 94 37 127 6zm-27-1273c55-23 119-86 145-142 38-81 30-188-18-258l-19-27 30-62c70-138 19-298-115-364-58-29-62-29-232-29h-174l-24 28c-32 38-32 90 1 122 23 24 28 25 170 25 154 0 193 9 215 49 16 31 12 77-9 102-18 23-26 24-186 29l-167 5-24 28c-32 38-32 90 1 122 23 24 29 25 165 25 150 0 199 11 219 48 16 29 14 74-4 99-23 33-75 43-223 43-128 0-134 1-157 25-44 43-30 115 28 141 45 20 326 14 378-9z"/></svg>',
    level_crossing: '<svg xmlns="http://www.w3.org/2000/svg" width="auto" height="16" viewBox="0 0 5120 5120"><g><path d="M2270 3875V2630l145-72 145-73 145 73 145 72v2490h-580V3875z"/><path d="M405 3034c-110-42-202-77-203-79-3-3 23-99 104-381l15-52 749-378c412-208 746-382 742-386-4-3-338-174-742-378s-739-375-743-380c-15-14-129-422-120-431 4-4 99-41 209-83l202-75 971 490 971 490 972-490 971-490 201 75c111 42 205 79 209 83 9 8-105 417-120 431-4 5-339 176-743 380s-738 375-742 378c-4 4 330 178 742 386l749 378 16 56c9 31 37 128 62 215s44 160 41 162c-2 3-97 39-210 81l-206 76-971-488-971-489-969 488c-533 268-972 487-977 487-5-1-99-35-209-76z"/><path d="m2413 967-143-72V0h580v895l-144 73c-79 39-145 72-147 71-2 0-68-32-146-72z"/></g></svg>',
    crossing: '<svg xmlns="http://www.w3.org/2000/svg" width="auto" height="16" viewBox="0 0 5120 5120"><g><path d="M2270 3875V2630l145-72 145-73 145 73 145 72v2490h-580V3875z"/><path d="M405 3034c-110-42-202-77-203-79-3-3 23-99 104-381l15-52 749-378c412-208 746-382 742-386-4-3-338-174-742-378s-739-375-743-380c-15-14-129-422-120-431 4-4 99-41 209-83l202-75 971 490 971 490 972-490 971-490 201 75c111 42 205 79 209 83 9 8-105 417-120 431-4 5-339 176-743 380s-738 375-742 378c-4 4 330 178 742 386l749 378 16 56c9 31 37 128 62 215s44 160 41 162c-2 3-97 39-210 81l-206 76-971-488-971-489-969 488c-533 268-972 487-977 487-5-1-99-35-209-76z"/><path d="m2413 967-143-72V0h580v895l-144 73c-79 39-145 72-147 71-2 0-68-32-146-72z"/></g></svg>',
  },
  edit: '<svg xmlns="http://www.w3.org/2000/svg" width="auto" height="16" fill="#007bff" viewBox="0 0 24 24"><path d="M7.127 22.562l-7.127 1.438 1.438-7.128 5.689 5.69zm1.414-1.414l11.228-11.225-5.69-5.692-11.227 11.227 5.689 5.69zm9.768-21.148l-2.816 2.817 5.691 5.691 2.816-2.819-5.691-5.689z"/></svg>',
}

function naturalSort(a, b) {
  return (a < b)
    ? -1
    : (a > b)
      ? 1
      : 0;
}

/**
 * Pitch limit after which direction-dependent features will be hidden, in degrees.
 */
const pitchRotationLimit = 30;

const pitchedView = (pitch) =>
  (pitch ?? 0) > pitchRotationLimit;

function facilitySearchUrl(type, term, language) {
  const url = new URL(`${location.origin}/api/facility`)

  if (language) {
    url.searchParams.set('lang', language)
  }

  switch (type) {
    case 'name':
      url.searchParams.set('name', term)
      break;

    case 'ref':
      url.searchParams.set('ref', term)
      break;

    case 'all':
    default:
      url.searchParams.set('q', term)
  }

  return url
}

let activeSearchAbortController = null;
const recentSearchesStorageKey = 'openrailwaymap-recent-searches';

function readRecentSearches() {
  try {
    const raw = localStorage.getItem(recentSearchesStorageKey);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveRecentSearch(entry) {
  const current = readRecentSearches().filter(item => item.label !== entry.label);
  const updated = [entry, ...current].slice(0, 5);
  try {
    localStorage.setItem(recentSearchesStorageKey, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
}

function clearRecentSearches() {
  try {
    localStorage.removeItem(recentSearchesStorageKey);
  } catch {
    // Ignore
  }
}

async function fetchSearchJson(url) {
  if (activeSearchAbortController) {
    activeSearchAbortController.abort();
  }
  activeSearchAbortController = new AbortController();
  const response = await fetch(url, { signal: activeSearchAbortController.signal });
  if (!response.ok) {
    let errorMessage = `Search failed (HTTP ${response.status}).`;
    try {
      const payload = await response.json();
      const detail = payload?.detail?.detail || payload?.detail?.error || payload?.detail || payload?.error;
      if (typeof detail === 'string' && detail.trim()) {
        errorMessage = detail;
      }
    } catch {
      // Fall back to status message
    }
    throw new Error(errorMessage);
  }
  return await response.json();
}

function searchForFacilities(type, term, language) {
  if (!term || term.trim().length < 2) {
    searchControl.clearResults();
    return;
  }
  searchControl.showLoading();
  fetchSearchJson(facilitySearchUrl(type, term.trim(), language))
    .then(result => result.map(item => ({
      ...item,
      label: [...new Set([item.localized_name, item.name].filter(Boolean))].join(' • '),
      icon: icons.railway[item.railway] ?? null,
      typeLabel: formatRailwayType(item.railway),
      references: item.references || {},
    })))
    .then(result => {
      searchControl.renderResults(result);
    })
    .catch(error => {
      if (error.name === 'AbortError') {
        return;
      }
      searchControl.registerLastSearchResults([]);
      searchControl.showError(error.message || 'Unable to complete facility search.');
      console.error('Error during facility search', error);
    });
}

function searchForMilestones(ref, position) {
  if (!ref || position === '' || position === null || position === undefined) {
    searchControl.clearResults();
    return;
  }
  searchControl.showLoading();
  fetchSearchJson(`${location.origin}/api/milestone?ref=${encodeURIComponent(ref.trim())}&position=${encodeURIComponent(position)}`)
    .then(result => result.map(item => ({
      ...item,
      label: `Line ${item.line_ref} @ ${item.position}`,
      icon: icons.railway[item.railway] ?? null,
      typeLabel: formatRailwayType(item.railway) || 'Milestone',
      references: {},
    })))
    .then(result => {
      searchControl.renderResults(result);
    })
    .catch(error => {
      if (error.name === 'AbortError') {
        return;
      }
      searchControl.registerLastSearchResults([]);
      searchControl.showError(error.message || 'Unable to complete milestone search.');
      console.error('Error during milestone search', error);
    });
}

// Called from links in news.html
function showSearch() {
  searchControl.focusSearch();
}

function viewSearchResultsOnMap(bounds) {
  if (isMobileViewport()) {
    searchControl.collapse();
  }
  map.fitBounds(bounds, {
    padding: isMobileViewport() ? { top: 112, bottom: 72, left: 24, right: 56 } : 40,
  });
}

// All presets are based on OpenStreetMap data, which is always credited
const backgroundPresets = {
  builtin: {
    type: 'builtin',
    url: null,
  },
  osm: {
    type: 'raster',
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  },
  opentopomap: {
    type: 'raster',
    url: 'https://tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: { text: 'SRTM, © OpenTopoMap (CC-BY-SA)', url: 'https://opentopomap.org/about' },
  },
};

function findBackgroundPreset(type, url) {
  return Object.entries(backgroundPresets)
    .find(([_, preset]) => preset.type === type && (type === 'builtin' || preset.url === url));
}

function syncBackgroundPresetSelect(type, url) {
  backgroundPresetSelect.value = findBackgroundPreset(type, url)?.[0] ?? 'custom';
  syncBackgroundCustomFields();
}

function updateBackgroundAttribution() {
  const attribution = findBackgroundPreset(currentBackgroundType(), currentBackgroundUrl())?.[1].attribution;

  attributionCaptionControl.setBackgroundAttribution(attribution?.text);
  aboutBackgroundCredit.classList.toggle('d-none', !attribution);
  aboutBackgroundCreditLink.innerText = attribution?.text ?? '';
  aboutBackgroundCreditLink.href = attribution?.url ?? '';
}

// The tile type and URL only matter for a custom background map
function syncBackgroundCustomFields() {
  backgroundCustomFields.hidden = backgroundPresetSelect.value !== 'custom';
}

function currentBackgroundType() {
  return configuration.backgroundType ?? defaultConfiguration.backgroundType;
}

function currentBackgroundUrl() {
  return configuration.backgroundUrl ?? defaultConfiguration.backgroundUrl;
}

// The built-in background map is designed to sit behind the railway lines, any other map is toned down by default
function backgroundAppearance() {
  const builtin = currentBackgroundType() === 'builtin';
  return {
    saturation: configuration.backgroundSaturation ?? (builtin ? 1.0 : 0.0),
    opacity: configuration.backgroundOpacity ?? (builtin ? 1.0 : 0.35),
  };
}

function syncBackgroundAppearanceControls() {
  const { saturation, opacity } = backgroundAppearance();
  backgroundSaturationControl.value = saturation;
  backgroundSaturationValue.textContent = `${Math.round(saturation * 100)}%`;
  backgroundOpacityControl.value = opacity;
  backgroundOpacityValue.textContent = `${Math.round(opacity * 100)}%`;
}

function syncConfigurationControls() {
  syncBackgroundAppearanceControls();

  backgroundDarkInvertControl.checked = configuration.backgroundDarkInvert ?? defaultConfiguration.backgroundDarkInvert;

  const backgroundType = currentBackgroundType();
  if (backgroundType === 'vector') {
    backgroundTypeVectorControl.checked = true;
  } else {
    backgroundTypeRasterControl.checked = true;
  }
  const backgroundUrl = currentBackgroundUrl();
  backgroundUrlControl.value = backgroundUrl;
  syncBackgroundPresetSelect(backgroundType, backgroundUrl);

  backgroundHillShadeControl.checked = Boolean(configuration.backgroundHillShade ?? defaultConfiguration.backgroundHillShade);

  const theme = configuration.theme ?? defaultConfiguration.theme;
  if (theme === 'system') {
    themeSystemControl.checked = true;
  } else if (theme === 'dark') {
    themeDarkControl.checked = true;
  } else if (theme === 'light') {
    themeLightControl.checked = true;
  }

  const futureInfrastructure = configuration.futureInfrastructure ?? defaultConfiguration.futureInfrastructure;
  if (futureInfrastructure === 'none') {
    futureInfrastructureNoneControl.checked = true;
  } else if (futureInfrastructure === 'construction') {
    futureInfrastructureConstructionControl.checked = true;
  } else if (futureInfrastructure === 'construction-proposed') {
    futureInfrastructureConstructionProposedControl.checked = true;
  }

  const historicalInfrastructure = configuration.historicalInfrastructure ?? defaultConfiguration.historicalInfrastructure;
  if (historicalInfrastructure === 'none') {
    historicalInfrastructureNoneControl.checked = true;
  } else if (historicalInfrastructure === 'openhistoricalmap') {
    historicalInfrastructureOpenHistoricalMapControl.checked = true;
  } else if (historicalInfrastructure === 'openstreetmap') {
    historicalInfrastructureOpenStreetMapControl.checked = true;
  }

  const editor = configuration.editor ?? defaultConfiguration.editor;
  if (editor === 'josm') {
    editorJOSMControl.checked = true;
  } else {
    editorIDControl.checked = true;
  }

  const stationLowZoomLabel = configuration.stationLowZoomLabel ?? defaultConfiguration.stationLowZoomLabel;
  if (stationLowZoomLabel === 'label') {
    stationLabelReferenceControl.checked = true;
  } else if (stationLowZoomLabel === 'name') {
    stationLabelNameControl.checked = true;
  }

  const localization = configuration.localization ?? defaultConfiguration.localization;
  if (localization === 'automatic') {
    localizationAutomaticControl.checked = true;
    localizationCustomLanguageControl.disabled = true;
  } else if (localization === 'disabled') {
    localizationDisabledControl.checked = true;
    localizationCustomLanguageControl.disabled = true;
  } else if (localization === 'custom') {
    localizationCustomControl.checked = true;
    localizationCustomLanguageControl.disabled = false;
  }
  localizationCustomLanguageControl.value = configuration.localizationCustomLanguage ?? locale.language;

  diagnosticsEnabledControl.checked = Boolean(configuration.diagnostics ?? defaultConfiguration.diagnostics);
}

let currentDrawerTab = 'settings';

function switchDrawerTab(tab) {
  const validTabs = ['settings', 'news', 'about'];
  const nextTab = validTabs.includes(tab) ? tab : 'settings';
  currentDrawerTab = nextTab;

  validTabs.forEach(name => {
    const isActive = name === nextTab;
    const tabBtn = document.getElementById(`drawer-tab-${name}`);
    const panel = document.getElementById(`drawer-panel-${name}`);
    if (tabBtn) {
      tabBtn.classList.toggle('active', isActive);
      tabBtn.setAttribute('aria-selected', String(isActive));
      tabBtn.setAttribute('tabindex', isActive ? '0' : '-1');
    }
    if (panel) {
      panel.classList.toggle('active', isActive);
      panel.hidden = !isActive;
    }
  });

  if (drawerSettingsFooter) {
    drawerSettingsFooter.classList.toggle('d-none', nextTab !== 'settings');
  }

  const drawerBody = document.getElementById('configure-general-body');
  if (drawerBody) {
    drawerBody.scrollTop = 0;
  }

  if (nextTab === 'news') {
    setNewsUnreadIndicator(false);
    loadNewsContent();
    if (latestNewsHash) {
      updateConfiguration('newsHash', latestNewsHash);
    }
  }
}

const drawerTabList = document.querySelector('.orm-drawer-tabs');
if (drawerTabList) {
  drawerTabList.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
      return;
    }
    const tabs = ['settings', 'news', 'about'];
    const idx = tabs.indexOf(currentDrawerTab);
    if (idx === -1) {
      return;
    }
    event.preventDefault();
    const nextIdx = (idx + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    switchDrawerTab(tabs[nextIdx]);
    const nextBtn = document.getElementById(`drawer-tab-${tabs[nextIdx]}`);
    if (nextBtn) {
      nextBtn.focus();
    }
  });
}

function showConfiguration(tab = 'settings') {
  syncConfigurationControls();
  switchDrawerTab(tab);
  openModal(configurationBackdrop);
}

function hideConfiguration() {
  closeModal(configurationBackdrop);
}

function editCurrentMapArea() {
  const editor = configuration.editor ?? defaultConfiguration.editor;
  if (editor === 'josm') {
    const bounds = map.getBounds();
    const josmUrl = `http://localhost:8111/load_and_zoom?left=${bounds.getWest()}&right=${bounds.getEast()}&top=${bounds.getNorth()}&bottom=${bounds.getSouth()}`;
    openJOSM(josmUrl);
  } else {
    const domain = selectedDate !== 'all' && selectedDate < defaultDate
      ? 'https://www.openhistoricalmap.org'
      : 'https://www.openstreetmap.org';
    window.open(`${domain}/edit#map=${Math.round(map.getZoom()) + 1}/${map.getCenter().lat}/${map.getCenter().lng}`, '_blank', 'noopener,noreferrer');
  }
}

function resetConfiguration() {
  const preservedView = configuration.view;
  const preservedNewsHash = configuration.newsHash;
  configuration = {};
  if (preservedView) {
    configuration.view = preservedView;
  }
  if (preservedNewsHash) {
    configuration.newsHash = preservedNewsHash;
  }
  storeConfiguration(localStorage, configuration);
  syncConfigurationControls();
  updateBackgroundMapStyle();
  updateBackgroundMapContainer();
  updateHillShadeOnMap();
  updateTheme();
  onStationLabelChange(defaultConfiguration.stationLowZoomLabel);
  onFutureInfrastructureChange(defaultConfiguration.futureInfrastructure);
  onHistoricalInfrastructureChange(defaultConfiguration.historicalInfrastructure);
  onDiagnosticsChange(defaultConfiguration.diagnostics);
  automaticLocalization();
  legendControl.syncConfiguration();
  showToast('Settings reset to defaults');
}

let newsLoaded = false;
let latestNewsHash = null;

function setNewsUnreadIndicator(hasUnread) {
  const badge = document.getElementById('news-unread-badge');
  if (badge) {
    badge.classList.toggle('d-none', !hasUnread);
  }
  const configBtn = document.querySelector('.maplibregl-ctrl-configuration');
  if (configBtn) {
    configBtn.classList.toggle('news-updated', hasUnread);
  }
}

function checkNewsUpdates() {
  fetch(`${location.origin}/news.html`, { method: 'HEAD' })
    .then(response => {
      latestNewsHash = response.headers.get('x-content-hash');
      if (latestNewsHash && (!configuration.newsHash || latestNewsHash !== configuration.newsHash)) {
        setNewsUnreadIndicator(true);
        console.info('News has been updated');
      }
    })
    .catch(error => {
      console.error('Error checking news updates', error);
    });
}

function loadNewsContent() {
  if (newsLoaded) {
    return;
  }
  newsContent.replaceChildren();
  const loading = createDomElement('div', 'd-flex align-items-center gap-2 text-body-secondary py-3', newsContent);
  const spinner = createDomElement('span', 'spinner-border spinner-border-sm', loading);
  spinner.setAttribute('aria-hidden', 'true');
  const label = createDomElement('span', undefined, loading);
  label.innerText = 'Loading news…';

  fetch(`${location.origin}/news.html`)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const hash = response.headers.get('x-content-hash');
      if (hash) {
        latestNewsHash = hash;
        updateConfiguration('newsHash', hash);
      }
      return response.text();
    })
    .then(html => {
      newsContent.innerHTML = html;
      // Enhance accessibility and link safety of news entries
      newsContent.querySelectorAll('a[target="_blank"]').forEach(link => {
        link.rel = 'noopener noreferrer';
        if (link.querySelector('.github-icon') && !link.getAttribute('aria-label')) {
          const prMatch = link.href.match(/\/pull\/(\d+)/);
          link.setAttribute('aria-label', prMatch ? `View pull request #${prMatch[1]} on GitHub` : 'View on GitHub');
          link.title = link.getAttribute('aria-label');
        }
      });
      newsLoaded = true;
    })
    .catch(error => {
      newsContent.replaceChildren();
      const alert = createDomElement('div', 'alert alert-danger mb-0', newsContent);
      alert.innerText = 'Failed to load news. Please try again later.';
      console.error('Error loading news', error);
    });
}

// Called from links in news.html
function hideNews() {
  hideConfiguration();
}

function newsLink(presetOrStyle, zoom, lat, lon, date, bearing, pitch) {
  hideConfiguration();
  if (typeof presetOrStyle === 'string') {
    selectPreset(presetOrStyle);
  } else if (typeof presetOrStyle === 'object') {
    selectStyle(presetOrStyle);
  }
  selectDate(date ?? defaultDate);
  map.jumpTo({zoom, center: {lat, lon}, bearing: bearing ?? 0, pitch: pitch ?? 0});
}

function showAbout() {
  showConfiguration('about');
}

configurationBackdrop.onclick = event => {
  if (event.target === event.currentTarget) {
    hideConfiguration();
  }
};

// Also true for selects, which jump to the option that starts with the typed letter
function isTyping() {
  return Boolean(document.activeElement?.matches('input:not([type=checkbox], [type=radio], [type=range]), textarea, select, [contenteditable]'));
}

// Keyboard shortcuts: Escape closes overlays, / opens search, F toggles fullscreen, Tab traps focus inside open modals
document.addEventListener('keydown', (event) => {
  if (event.key === 'Tab' && activeModalElement) {
    const focusables = getFocusableElements(activeModalElement);
    if (focusables.length > 0) {
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    return;
  }

  if (event.key === 'Escape' && !(event.ctrlKey || event.altKey || event.shiftKey)) {
    if (searchControl.hasFocus()) {
      // Some browsers clear search fields on Escape
      event.preventDefault();
      document.activeElement.blur();
    }
    closeAllOverlays();
    hideConfiguration();
    if (popup) {
      popup.remove();
      popup = null;
    }
    return;
  }

  if (event.ctrlKey || event.metaKey || event.altKey || event.repeat || activeModalElement || isTyping()) {
    return;
  }

  if (event.key === '/') {
    event.preventDefault();
    showSearch();
  } else if (event.key.toLowerCase() === 'f') {
    event.preventDefault();
    document.querySelector('.maplibregl-ctrl-fullscreen, .maplibregl-ctrl-shrink')?.click();
  }
});

function createDomElement(tagName, className, container) {
  const el = window.document.createElement(tagName);

  if (className !== undefined) {
    el.className = className;
  }
  if (container) {
    container.appendChild(el);
  }

  return el;
}

function removeDomElement(node) {
  if (node.parentNode) {
    node.parentNode.removeChild(node);
  }
}

const globalMinZoom = 1;
const globalMaxZoom = 20;

const knownStyles = {
  standard: {
    name: 'Rail network',
    description: 'Main lines, branch lines, trams, yards & stations',
    style: {
      tracks: 'usage',
      stations: 'station',
      pois: ['radio', 'facility', 'equipment', 'level_crossing', 'train_protection'],
      platforms: 'plain',
      substations: 'none',
      boxes: 'none',
      catenaries: 'none',
      switches: 'plain',
      signals: [],
    },
  },
  speed: {
    name: 'Speed',
    description: 'Maximum line speeds & speed limit signals',
    style: {
      tracks: 'speed',
      stations: 'none',
      pois: [],
      platforms: 'none',
      substations: 'none',
      boxes: 'none',
      catenaries: 'none',
      switches: 'none',
      signals: ['speed'],
    },
  },
  signals: {
    name: 'Train protection',
    description: 'ETCS, ATC, signals, boxes & vacancy detection',
    style: {
      tracks: 'train_protection',
      stations: 'none',
      pois: ['vacancy_detection', 'train_protection'],
      platforms: 'none',
      substations: 'none',
      boxes: 'plain',
      catenaries: 'none',
      switches: 'none',
      signals: ['main', 'distant', 'train_protection', 'station', 'radio', 'shunting', 'other'],
    },
  },
  electrification: {
    name: 'Electrification',
    description: 'Voltage, frequency, catenaries & substations',
    style: {
      tracks: 'voltage_frequency',
      stations: 'none',
      pois: ['electrical_equipment'],
      platforms: 'none',
      substations: 'plain',
      boxes: 'none',
      catenaries: 'plain',
      switches: 'none',
      signals: ['electricity'],
    },
  },
  track: {
    name: 'Track',
    description: 'Track gauge & technical track standards',
    style: {
      tracks: 'gauge',
      stations: 'none',
      pois: [],
      platforms: 'none',
      substations: 'none',
      boxes: 'none',
      catenaries: 'none',
      switches: 'none',
      signals: [],
    },
  },
  operator: {
    name: 'Operator',
    description: 'Infrastructure operators across tracks & facilities',
    style: {
      tracks: 'operator',
      stations: 'operator',
      pois: ['operator'],
      platforms: 'none',
      substations: 'none',
      boxes: 'operator',
      catenaries: 'operator',
      switches: 'none',
      signals: [],
    },
  },
  route: {
    name: 'Routes',
    description: 'Number of passenger & rail routes per corridor',
    style: {
      tracks: 'routes',
      stations: 'station',
      pois: [],
      platforms: 'none',
      substations: 'none',
      boxes: 'none',
      catenaries: 'none',
      switches: 'none',
      signals: [],
    },
  },
};
const styleElements = [
  {
    name: 'Tracks',
    key: 'tracks',
    defaultValue: 'usage',
    values: [
      {
        name: 'Usage',
        value: 'usage',
      },
      {
        name: 'Speed',
        value: 'speed',
      },
      {
        name: 'Train protection',
        value: 'train_protection',
      },
      {
        name: 'Voltage & frequency',
        value: 'voltage_frequency',
      },
      {
        name: 'Maximum current',
        value: 'maximum_current',
      },
      {
        name: 'Electrical power',
        value: 'power',
      },
      {
        name: 'Track gauge',
        value: 'gauge',
      },
      {
        name: 'Loading gauge',
        value: 'loading_gauge',
      },
      {
        name: 'Track class',
        value: 'track_class',
      },
      {
        name: 'Axle load',
        value: 'axle_load',
      },
      {
        name: 'Metre load',
        value: 'metre_load',
      },
      {
        name: 'Operator',
        value: 'operator',
      },
      {
        name: 'Owner',
        value: 'owner',
      },
      {
        name: 'Routes',
        value: 'routes',
      },
      {
        name: 'Number of tracks',
        value: 'passenger_lines',
      },
      {
        name: 'Radio',
        value: 'radio',
      },
      {
        name: 'Plain',
        value: 'plain',
      },
    ],
  },
  {
    name: 'Stations',
    key: 'stations',
    defaultValue: 'station',
    disabledValue: 'none',
    values: [
      {
        name: 'Modality',
        value: 'station',
      },
      {
        name: 'Operator',
        value: 'operator',
      },
      {
        name: 'Owner',
        value: 'owner',
      },
      {
        name: 'None',
        value: 'none',
      },
    ],
  },
  {
    name: 'Platforms',
    key: 'platforms',
    defaultValue: 'plain',
    disabledValue: 'none',
    values: [
      {
        name: 'Plain',
        value: 'plain',
      },
      {
        name: 'Height',
        value: 'height',
      },
      {
        name: 'None',
        value: 'none',
      },
    ],
  },
  {
    name: 'Switches',
    key: 'switches',
    defaultValue: 'plain',
    disabledValue: 'none',
    values: [
      {
        name: 'Plain',
        value: 'plain',
      },
      {
        name: 'None',
        value: 'none',
      },
    ],
  },
  {
    name: 'Signals',
    key: 'signals',
    defaultValue: [],
    multiple: true,
    values: [
      {
        name: 'Main',
        value: 'main',
      },
      {
        name: 'Distant',
        value: 'distant',
      },
      {
        name: 'Speed',
        value: 'speed',
      },
      {
        name: 'Train protection',
        value: 'train_protection',
      },
      {
        name: 'Electricity',
        value: 'electricity',
      },
      {
        name: 'Station',
        value: 'station',
      },
      {
        name: 'Radio',
        value: 'radio',
      },
      {
        name: 'Shunting',
        value: 'shunting',
      },
      {
        name: 'Other',
        value: 'other',
      },
    ],
  },
  {
    name: 'Points of interest',
    key: 'pois',
    defaultValue: ['radio', 'facility', 'equipment', 'level_crossing', 'train_protection'],
    multiple: true,
    values: [
      {
        name: 'Radio',
        value: 'radio',
      },
      {
        name: 'Facility',
        value: 'facility',
      },
      {
        name: 'Equipment',
        value: 'equipment',
      },
      {
        name: 'Operator',
        value: 'operator',
      },
      {
        name: 'Vacancy detection',
        value: 'vacancy_detection',
      },
      {
        name: 'Electrical equipment',
        value: 'electrical_equipment',
      },
      {
        name: 'Level crossing',
        value: 'level_crossing',
      },
      {
        name: 'Train protection',
        value: 'train_protection',
      },
    ],
  },
  {
    name: 'Boxes',
    key: 'boxes',
    defaultValue: 'none',
    disabledValue: 'none',
    values: [
      {
        name: 'Plain',
        value: 'plain',
      },
      {
        name: 'Operator',
        value: 'operator',
      },
      {
        name: 'Owner',
        value: 'owner',
      },
      {
        name: 'None',
        value: 'none',
      },
    ],
  },
  {
    name: 'Substations',
    key: 'substations',
    defaultValue: 'none',
    disabledValue: 'none',
    values: [
      {
        name: 'Plain',
        value: 'plain',
      },
      {
        name: 'Operator',
        value: 'operator',
      },
      {
        name: 'Owner',
        value: 'owner',
      },
      {
        name: 'None',
        value: 'none',
      },
    ],
  },
  {
    name: 'Catenaries',
    key: 'catenaries',
    defaultValue: 'none',
    disabledValue: 'none',
    values: [
      {
        name: 'Plain',
        value: 'plain',
      },
      {
        name: 'Operator',
        value: 'operator',
      },
      {
        name: 'Owner',
        value: 'owner',
      },
      {
        name: 'None',
        value: 'none',
      },
    ],
  },
];

const defaultDate = (new Date()).getFullYear();

const knownThemes = [
  'light',
  'dark',
]

function hashToObject(hash) {
  if (!hash) {
    return {};
  } else {
    const strippedHash = hash.replace('#', '');
    const hashEntries = strippedHash
      .split('&')
      .map(item => item.split('=', 2))
    return Object.fromEntries(hashEntries);
  }
}

function determineParametersFromHash(hash) {
  const hashObject = hashToObject(hash);
  return {
    style: updateStyleParameter(hashObject),
    date: determineDateParameter(hashObject.date),
  }
}

/**
 * Backwards conpatibility for existing links
 */
function updateStyleParameter(hashObject) {
  const migratedStyle = hashObject.style && knownStyles[hashObject.style] ? knownStyles[hashObject.style].style : {};
  const hashStyle = Object.fromEntries(
    styleElements
      .map(({key, values, multiple}) => {
        if (hashObject[key]) {
          if (multiple) {
            if (!hashObject[key].match(/\[[a-z_,]*\]/)) {
              return null;
            } else {
              const split = hashObject[key].slice(1, -1).split(',').map(it => it.trim())
              const match = values.filter(({value}) => split.some(element => element === value)).map(({value}) => value)
              return [key, match];
            }
          } else {
            return values.some(({value}) => hashObject[key] === value)
              ? [key, hashObject[key]]
              : null;
          }
        } else {
          return null;
        }
      })
      .filter(it => it)
  );

  const styleOverrides = {}

  // Compatibility style override for URLs containing electrification style with configuration to show maximum current or power
  if (configuration.electrificationRailwayLine) {
    if ((hashObject.style === 'electrification' || hashObject.tracks === 'voltage_frequency') && configuration.electrificationRailwayLine === 'maximumCurrent') {
      console.info(`Migrated electrification tracks style with configuration ${configuration.electrificationRailwayLine} to maximum_current`)
      styleOverrides.tracks = 'maximum_current'
    } else if ((hashObject.style === 'electrification' || hashObject.tracks === 'voltage_frequency') && configuration.electrificationRailwayLine === 'power') {
      console.info(`Migrated electrification tracks style with configuration ${configuration.electrificationRailwayLine} to power`)
      styleOverrides.tracks = 'power'
    }

    updateConfiguration('electrificationRailwayLine', undefined);
  }

  // Compatibility style override for URLs containing track style with configuration to show loading gauge or track class
  if (configuration.trackRailwayLine) {
    if ((hashObject.style === 'tracks' || hashObject.tracks === 'gauge') && configuration.trackRailwayLine === 'trackClass') {
      console.info(`Migrated tracks style with configuration ${configuration.trackRailwayLine} to track_class`)
      styleOverrides.tracks = 'track_class'
    } else if ((hashObject.style === 'tracks' || hashObject.tracks === 'gauge') && configuration.trackRailwayLine === 'loadingGauge') {
      console.info(`Migrated tracks style with configuration ${configuration.trackRailwayLine} to loading_gauge`)
      styleOverrides.tracks = 'loading_gauge'
    }

    updateConfiguration('trackRailwayLine', undefined);
  }

  // Compatibility style override for URLs containing POI style
  if (hashObject.pois === 'electrification') {
    console.info(`Migrated POIs style from electrification to electrical_equipment`)
    styleOverrides.pois = ['electrical_equipment']
  } else if (hashObject.pois === 'signals') {
    console.info(`Migrated POIs style from signals to vacancy_detection and train_protection`)
    styleOverrides.pois = ['vacancy_detection', 'train_protection']
  } else if (hashObject.pois === 'operator') {
    console.info(`Migrated POIs style for operator`)
    styleOverrides.pois = ['operator']
  } else if (hashObject.pois === 'none') {
    console.info(`Migrated POIs style for none`)
    styleOverrides.pois = []
  }

  // Compatibility style override for URLs containing signals style
  if (hashObject.signals === 'speed') {
    console.info(`Migrated signals style for speed`)
    styleOverrides.signals = ['speed']
  } else if (hashObject.signals === 'signals') {
    console.info(`Migrated signals style from signals to main, distant, train_protection, station, radio, shunting and other`)
    styleOverrides.signals = ['main', 'distant', 'train_protection', 'station', 'radio', 'shunting', 'other']
  } else if (hashObject.signals === 'electrification') {
    console.info(`Migrated signals style from electrification to electricity`)
    styleOverrides.signals = ['electricity']
  } else if (hashObject.signals === 'none') {
    console.info(`Migrated signals style for none`)
    styleOverrides.signals = []
  }

  return {
    ...migratedStyle,
    ...hashStyle,
    ...styleOverrides,
  };
}

function determineDateParameter(hashDate) {
  return hashDate === 'all'
    ? 'all'
    : (hashDate && !isNaN(parseFloat(hashDate)))
      ? parseFloat(hashDate)
      : defaultDate;
}

function determineZoomCenterFromHash(hash) {
  const hashObject = hashToObject(hash);
  if ('view' in hashObject && typeof hashObject.view === 'string') {
    const matches = hashObject.view.match(/^(?<zoom>[\d.]+)\/(?<latitude>-?[\d.]+)\/(?<longitude>-?[\d.]+)(?:\/(?<bearing>-?[\d.]+))?(?:\/(?<pitch>-?[\d.]+))?$/);
    if (matches) {
      const groups = matches.groups
      return {
        center: [parseFloat(groups.longitude), parseFloat(groups.latitude)],
        zoom: parseFloat(groups.zoom),
        bearing: groups.bearing ?? 0.0,
        pitch: groups.pitch ?? 0.0,
      }
    } else {
      return {};
    }
  } else {
    return {};
  }
}

function putParametersInHash(hash, style, date) {
  // Remove style as hash parameter
  const { style: _, ...hashObject } = hashToObject(hash);

  styleElements.forEach(({key, defaultValue, multiple}) => {
    if (style[key]) {
      hashObject[key] = (multiple ? setsEqual(new Set(style[key]), new Set(defaultValue)) : style[key] === defaultValue) ? undefined : style[key];
    }
  })
  hashObject.date = dateControl.isActive() ? date : undefined;

  const hashContent = Object.entries(hashObject)
    .filter(([_, value]) => value)
    .map(([key, value]) => `${key}=${Array.isArray(value) ? `[${value.join(',')}]` : value}`)
    .join('&');
  return `#${hashContent}`;
}

// Configuration //

const localStorageKey = 'openrailwaymap-configuration';

function readConfiguration(localStorage) {
  const rawConfiguration = localStorage.getItem(localStorageKey);
  if (rawConfiguration) {
    try {
      const parsedConfiguration = JSON.parse(rawConfiguration);
      console.info('Found local configuration', parsedConfiguration);
      return parsedConfiguration;
    } catch (exception) {
      console.error('Error parsing local storage value. Deleting from local storage. Value:', rawConfiguration, 'Error:', exception)
      localStorage.removeItem(localStorageKey)
      return {};
    }
  } else {
    return {};
  }
}

function migrateConfiguration(localStorage, configuration) {
  if (configuration.backgroundSaturation && configuration.backgroundSaturation < 0.0) {
    console.info('Migrating background saturation from', configuration.backgroundSaturation, 'to', configuration.backgroundSaturation + 1.0)
    configuration.backgroundSaturation += 1.0;
    storeConfiguration(localStorage, configuration);
  }

  if (configuration.backgroundRasterUrl) {
    console.info('Migrating background raster URL:', configuration.backgroundRasterUrl)
    configuration.backgroundType = 'raster';
    configuration.backgroundUrl = configuration.backgroundRasterUrl;
    delete configuration.backgroundRasterUrl;
    storeConfiguration(localStorage, configuration);
  }

  return configuration;
}

function storeConfiguration(localStorage, configuration) {
  localStorage.setItem(localStorageKey, JSON.stringify(configuration));
}

function updateConfiguration(name, value) {
  if (value !== undefined && value !== null) {
    configuration[name] = value;
  } else {
    delete configuration[name];
  }

  storeConfiguration(localStorage, configuration);
}

function clamp(value, min, max) {
  return Math.max(Math.min(value, max), min);
}

function buildBackgroundMapStyle() {
  if (currentBackgroundType() === 'builtin') {
    return basemapStyle(selectedTheme, configuredLanguage(), !stationLabelsVisible);
  } else if (currentBackgroundType() === 'raster') {
    return {
      name: 'Background map',
      version: 8,
      layers: [
        {
          id: "background-map",
          type: "raster",
          source: "background_map",
        },
      ],
      sources: {
        background_map: {
          type: 'raster',
          tiles: [
            currentBackgroundUrl(),
          ],
          tileSize: 256,
        },
      },
    };
  } else {
    return currentBackgroundUrl();
  }
}

function updateBackgroundMapStyle() {
  backgroundMap.setStyle(buildBackgroundMapStyle());
  updateBackgroundAttribution();
}

// The built-in background map has its own colors per theme, and labels in the configured language
function refreshBuiltinBackgroundMap() {
  if (currentBackgroundType() === 'builtin') {
    updateBackgroundMapStyle();
  }
}

function syncBackgroundPlaceLabels() {
  stationLabelsVisible = styleControl.getCurrentStyle().stations !== 'none';
  if (currentBackgroundType() === 'builtin') {
    basemapPlaceLayers
      .filter(id => backgroundMap.getLayer(id))
      .forEach(id => backgroundMap.setLayoutProperty(id, 'visibility', stationLabelsVisible ? 'none' : 'visible'));
  }
}

function onBackgroundSaturationInput(rawValue) {
  const value = parseFloat(rawValue);
  updateConfiguration('backgroundSaturation', value);
  backgroundSaturationValue.textContent = `${Math.round(value * 100)}%`;
  updateBackgroundMapContainer();
}

function onBackgroundOpacityInput(rawValue) {
  const value = parseFloat(rawValue);
  updateConfiguration('backgroundOpacity', value);
  backgroundOpacityValue.textContent = `${Math.round(value * 100)}%`;
  updateBackgroundMapContainer();
}

function onBackgroundDarkInvertChange(enabled) {
  updateConfiguration('backgroundDarkInvert', Boolean(enabled));
  updateBackgroundMapContainer();
}

function onBackgroundPresetChange(presetKey) {
  const preset = backgroundPresets[presetKey];
  syncBackgroundCustomFields();
  if (!preset) {
    backgroundUrlControl.focus();
    return;
  }
  updateConfiguration('backgroundType', preset.type);
  if (preset.url) {
    updateConfiguration('backgroundUrl', preset.url);
    backgroundUrlControl.value = preset.url;
  }
  if (preset.type === 'raster') {
    backgroundTypeRasterControl.checked = true;
  }
  syncBackgroundAppearanceControls();
  updateBackgroundMapContainer();
  updateBackgroundMapStyle();
}

function onBackgroundTypeChange(type) {
  updateConfiguration('backgroundType', type);
  syncBackgroundPresetSelect(type, backgroundUrlControl.value);
  syncBackgroundAppearanceControls();
  updateBackgroundMapContainer();
  updateBackgroundMapStyle();
}

function onBackgroundUrlChange(url) {
  const trimmed = url.trim();
  if (!trimmed) {
    return;
  }
  updateConfiguration('backgroundUrl', trimmed);
  updateConfiguration('backgroundType', backgroundTypeVectorControl.checked ? 'vector' : 'raster');
  syncBackgroundPresetSelect(currentBackgroundType(), trimmed);
  syncBackgroundAppearanceControls();
  updateBackgroundMapContainer();
  updateBackgroundMapStyle();
}

function onHillShadeChange(enabled) {
  updateConfiguration('backgroundHillShade', Boolean(enabled));
  updateHillShadeOnMap();
}

function updateHillShadeOnMap() {
  const hillshadeVisible = configuration.backgroundHillShade ?? defaultConfiguration.backgroundHillShade

  updateGlobalMapState({ hillshade: hillshadeVisible });
}

function onStationLabelChange(stationlabel) {
  updateConfiguration('stationLowZoomLabel', stationlabel);
  updateGlobalMapState({ stationLowZoomLabel: stationlabel });
  legendControl.updateLegend();
}

function disableLocalization() {
  updateConfiguration('localization', 'disabled');
  languageControl.selectLanguage(configuredLanguage());
  refreshBuiltinBackgroundMap();
}

function automaticLocalization() {
  updateConfiguration('localization', 'automatic');
  languageControl.selectLanguage(configuredLanguage());
  refreshBuiltinBackgroundMap();
}

function customLocalization(language) {
  updateConfiguration('localization', 'custom');
  updateConfiguration('localizationCustomLanguage', language);
  languageControl.selectLanguage(configuredLanguage());
  refreshBuiltinBackgroundMap();
}

function onDiagnosticsChange(diagnostics) {
  updateConfiguration('diagnostics', diagnostics);

  updateGlobalMapState({ diagnostics });
}

function configuredLanguage() {
  const localization = configuration.localization ?? defaultConfiguration.localization;
  if (localization === 'automatic') {
    return locale.language;
  } else if (localization === 'disabled') {
    return null;
  } else if (localization === 'custom') {
    return configuration.localizationCustomLanguage;
  }
}

function resolveTheme(configuredTheme) {
  return configuredTheme === 'system'
    ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : configuredTheme;
}

function onThemeChange(theme) {
  updateConfiguration('theme', theme);
  updateTheme();
}

function updateTheme() {
  const resolvedTheme = resolveTheme(configuration.theme ?? defaultConfiguration.theme);

  const themeChanged = selectedTheme !== resolvedTheme;
  selectedTheme = resolvedTheme;

  document.documentElement.setAttribute('data-bs-theme', resolvedTheme);
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', resolvedTheme === 'dark' ? '#1b2433' : '#ffffff');
  }

  updateBackgroundMapContainer();
  if (themeChanged) {
    refreshBuiltinBackgroundMap();
  }

  updateGlobalMapState({ theme: resolvedTheme });

  legendControl.updateLegend();
}

function onEditorChange(editor) {
  updateConfiguration('editor', editor);
}

function onHistoricalInfrastructureChange(historicalInfrastructure) {
  updateConfiguration('historicalInfrastructure', historicalInfrastructure);

  updateGlobalMapState({
    openHistoricalMap: historicalInfrastructure === 'openhistoricalmap',
    showAbandonedInfrastructure: historicalInfrastructure === 'openstreetmap',
    showRazedInfrastructure: historicalInfrastructure === 'openstreetmap',
  });

  if (historicalInfrastructure === 'openhistoricalmap') {
    dateControl.show();
  } else {
    dateControl.hide();
    selectDate(defaultDate)
  }

  onStyleChange();
}

function onFutureInfrastructureChange(futureInfrastructure) {
  updateConfiguration('futureInfrastructure', futureInfrastructure);

  updateGlobalMapState({
    showConstructionInfrastructure: futureInfrastructure === 'construction' || futureInfrastructure === 'construction-proposed',
    showProposedInfrastructure: futureInfrastructure === 'construction-proposed',
  });

  legendControl.updateLegend();
}

function updateBackgroundMapContainer() {
  const appearance = backgroundAppearance();
  const saturation = clamp(appearance.saturation, 0.0, 1.0);
  const opacity = clamp(appearance.opacity, 0.0, 1.0);
  const darkInvert = currentBackgroundType() !== 'builtin' && (configuration.backgroundDarkInvert ?? defaultConfiguration.backgroundDarkInvert) && selectedTheme === 'dark';
  const invertFilter = darkInvert ? 'invert(1) hue-rotate(180deg) ' : '';
  backgroundMapContainer.style.filter = `${invertFilter}saturate(${saturation}) opacity(${opacity})`;
}

/**
 * Based on https://github.com/osm-americana/openstreetmap-americana/blob/1c65cc6/shieldlib/src/screen_gfx.ts
 */
async function transposeImageData(context, source) {
  const imageData = context.createImageData(source.data.width, source.data.height);

  for (let i = 0; i < source.data.data.length; i += 4) {
    imageData.data[i] = source.data.data[i]; // Red
    imageData.data[i + 1] = source.data.data[i + 1]; // Green
    imageData.data[i + 2] = source.data.data[i + 2]; // Blue
    imageData.data[i + 3] = source.data.data[i + 3]; // Alpha
  }

  return await createImageBitmap(imageData)
}

function transposeSdfImageData(context, images, width, height) {
  const imageData = context.createImageData(width, height)

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {

      let distanceField = 0;
      for (const image of images) {
        if (
          image.sdfOffset.x <= x && x < image.sdfOffset.x + image.sdfImage.data.width &&
          image.sdfOffset.y <= y && y < image.sdfOffset.y + image.sdfImage.data.height
        ) {
          const imageI = 4 * ((y - image.sdfOffset.y) * image.sdfImage.data.width + (x - image.sdfOffset.x))
          distanceField = Math.max(distanceField, image.sdfImage.data.data[imageI + 3])
        }
      }

      const i = 4 * (y * width + x);
      // Indices 0, 1 and 2 of pixel are unused for SDF images
      imageData.data[i + 3] = distanceField;
    }
  }

  return imageData
}

const imageMatcher = /^(?<id>[^@]+)(@(?<position>center|bottom|top|right|left))?$/
function loadImages(imageIds) {
  return imageIds.map(imageId => {
    const parsed = imageId.match(imageMatcher)
    if (!parsed) {
      throw new Error(`Could not parse image ID '${imageId}'`)
    }

    const id = parsed.groups.id
    const position = parsed.groups.position ?? 'center'

    const image = map.getImage(id)
    if (!image) {
      throw new Error(`Could not load image ${id}`)
    }

    const sdfId = `sdf:${id}`
    const sdfImage = map.getImage(sdfId)
    if (!sdfImage) {
      throw new Error(`Could not load SDF image ${sdfId}`)
    }

    return {
      id,
      sdfId,
      image,
      sdfImage,
      position,
    }
  });
}

function layoutImages(images) {
  // Ignore position of first image
  // The width and height will grow as more images are composed
  let width = images[0].image.data.width
  let height = images[0].image.data.height

  // Offset: top left corner of the image
  // The offsets of all but the first image will be updated with their layed out position
  const offsetImages = images.map(image => ({
    ...image,
    offset: {
      x: 0,
      y: 0,
    },
    sdfOffset: null, // Will be filled in the last step
  }))

  // Offset of the top left corner of the composed image
  // Goal: allow expanding the composed image to the top or left without updating the offset of all other images
  // The global offset will be updated as images are added to the top or left of existing images
  const globalOffset = {
    x: 0,
    y: 0,
  }

  for (const image of offsetImages.slice(1)) {
    switch (image.position) {
      case 'center':
        image.offset.x = globalOffset.x + width / 2 - image.image.data.width / 2
        image.offset.y = globalOffset.y + height / 2 - image.image.data.height / 2
        globalOffset.x = Math.min(globalOffset.x, image.offset.x)
        globalOffset.y = Math.min(globalOffset.y, image.offset.y)
        width = Math.max(width, image.image.data.width)
        height = Math.max(height, image.image.data.height)
        break;

      case 'bottom':
        image.offset.x = globalOffset.x + width / 2 - image.image.data.width / 2
        image.offset.y = globalOffset.y + height
        globalOffset.x = Math.min(globalOffset.x, image.offset.x)
        globalOffset.y = Math.min(globalOffset.y, image.offset.y)
        width = Math.max(width, image.image.data.width)
        height = height + image.image.data.height
        break;

      case 'top':
        image.offset.x = globalOffset.x + width / 2 - image.image.data.width / 2
        image.offset.y = globalOffset.y - image.image.data.height
        globalOffset.x = Math.min(globalOffset.x, image.offset.x)
        globalOffset.y = Math.min(globalOffset.y, image.offset.y)
        width = Math.max(width, image.image.data.width)
        height = height + image.image.data.height
        break;

      case 'right':
        image.offset.x = globalOffset.x + width
        image.offset.y = globalOffset.y + height / 2 - image.image.data.height / 2
        globalOffset.x = Math.min(globalOffset.x, image.offset.x)
        globalOffset.y = Math.min(globalOffset.y, image.offset.y)
        width = width + image.image.data.width
        height = Math.max(height, image.image.data.height)
        break;

      case 'left':
        image.offset.x = globalOffset.x - image.image.data.width
        image.offset.y = globalOffset.y + height / 2 - image.image.data.height / 2
        globalOffset.x = Math.min(globalOffset.x, image.offset.x)
        globalOffset.y = Math.min(globalOffset.y, image.offset.y)
        width = width + image.image.data.width
        height = Math.max(height, image.image.data.height)
        break;
    }
  }

  // Process SDF images which are larger than the normal images due to padding pixels
  offsetImages.forEach(image => {
    width = Math.max(width, image.offset.x - globalOffset.x + image.sdfImage.data.width)
    height = Math.max(height, image.offset.y - globalOffset.y + image.sdfImage.data.height)
  })
  offsetImages.forEach(image => {
    globalOffset.x = Math.min(globalOffset.x, image.offset.x + image.image.data.width / 2 - image.sdfImage.data.width / 2)
    globalOffset.y = Math.min(globalOffset.y, image.offset.y + image.image.data.height / 2 - image.sdfImage.data.height / 2)
  })

  // Get rid of global offset
  offsetImages.forEach(image => {
    image.offset.x -= globalOffset.x
    image.offset.y -= globalOffset.y
  })

  // Store the SDF image offset using the SDF image size
  offsetImages.forEach(image => {
    image.sdfOffset = {
      x: Math.floor(image.offset.x + image.image.data.width / 2 - image.sdfImage.data.width / 2),
      y: Math.floor(image.offset.y + image.image.data.height / 2 - image.sdfImage.data.height / 2),
    }
  })

  return {
    width,
    height,
    images: offsetImages
  }
}

/**
 * Given a list of maplibre images, this function merges them into into a single image by composing the images on top of each other.
 */
async function composeImages(imageIds) {
  const loadedImages = loadImages(imageIds)
  const { width, height, images } = layoutImages(loadedImages);

  const canvas = document.createElement("canvas");
  const context = canvas.getContext('2d')
  canvas.width = width;
  canvas.height = height;

  const imageDatas = await Promise.all(images.map(async image => ({
    data: await transposeImageData(context, image.image),
    offset: image.offset,
  })))
  for (const {data, offset} of imageDatas) {
    context.drawImage(data, offset.x, offset.y)
  }
  const renderedImageData = context.getImageData(0, 0, width, height);

  const canvas2 = document.createElement("canvas");
  const context2 = canvas2.getContext('2d')
  canvas2.width = width;
  canvas2.height = height;
  const sdfImageData = transposeSdfImageData(context2, images, width, height)

  return {
    width,
    height,
    imageData: new Uint8Array(renderedImageData.data.buffer),
    sdfImageData: new Uint8Array(sdfImageData.data.buffer),
    pixelRatio: images[0].image.pixelRatio,
  };
}

const generatedImages = {};
async function generateImage(maps, ids) {
  const rawImageIds = ids.startsWith('sdf:') ? ids.substr(4) : ids

  // Ensure every image is generated only once
  if (!generatedImages[rawImageIds]) {
    generatedImages[rawImageIds] = new Promise((resolve, reject) => {
      try {
        const imageIds = rawImageIds.split('|')
        if (!imageIds) {
          console.warn(`Ignoring invalid missing image: ${rawImageIds}`);
          resolve(false);
          return;
        }

        console.info(`Generating image for ${rawImageIds}`)

        // Compose the images together into a normal image and SDF image
        composeImages(imageIds)
          .then(({width, height, imageData, sdfImageData, pixelRatio}) => {
            maps.forEach(targetMap => {
              if (!targetMap.hasImage(rawImageIds)) {
                targetMap.addImage(rawImageIds, {width, height, data: imageData}, {pixelRatio, sdf: false});
              }
              if (!targetMap.hasImage(`sdf:${rawImageIds}`)) {
                targetMap.addImage(`sdf:${rawImageIds}`, {width, height, data: sdfImageData}, {pixelRatio, sdf: true});
              }
            })

            resolve(true);
          })
          .catch(reject)
      } catch (e) {
        reject(e);
      }
    })
  }

  // The same image generation may be called concurrently. Ensure the subsequent calls while the image is being generated by the first call, wait for the generated image.
  await generatedImages[rawImageIds]
}

const defaultConfiguration = {
  backgroundDarkInvert: false,
  backgroundHillShade: false,
  backgroundType: 'builtin',
  backgroundUrl: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  theme: 'system',
  historicalInfrastructure: 'openhistoricalmap',
  futureInfrastructure: 'construction-proposed',
  editor: 'id',
  view: {},
  stationLowZoomLabel: 'name',
  localization: 'automatic',
  legendConfiguration: 'all',
  legendCountry: null,
  diagnostics: false,
};
let configuration = readConfiguration(localStorage);
configuration = migrateConfiguration(localStorage, configuration);

let selectedTheme = resolveTheme(configuration.theme ?? defaultConfiguration.theme);

let {style: selectedStyle, date: selectedDate} = determineParametersFromHash(window.location.hash)

// The background map labels places only when the railway map does not label stations
let stationLabelsVisible = (selectedStyle.stations ?? 'station') !== 'none';

const initialHashView = determineZoomCenterFromHash(window.location.hash);
const initialZoom = initialHashView.zoom ?? (configuration.view || defaultConfiguration.view)?.zoom ?? 0;

const backgroundMap = new maplibregl.Map({
  container: 'background-map',
  style: buildBackgroundMapStyle(),
  attributionControl: false,
  interactive: false,
  renderWorldCopies: false,
  fadeDuration: 75,
  maxTileCacheZoomLevels: 8,
  ...(configuration.view || defaultConfiguration.view),
  // Ensure the background map loads using the hash, but does not update it whenever the map is updated.
  ...initialHashView,
});

updateBackgroundMapContainer();

const map = new maplibregl.Map({
  container: 'map',
  locale: {
    'FullscreenControl.Enter': 'Enter fullscreen (F)',
    'FullscreenControl.Exit': 'Exit fullscreen (F)',
  },
  hash: 'view',
  minZoom: globalMinZoom,
  maxZoom: globalMaxZoom,
  attributionControl: false,
  renderWorldCopies: false,
  canvasContextAttributes: { antialias: true },
  fadeDuration: 75,
  maxTileCacheZoomLevels: 8,
  style: `${location.origin}/style.json`,
  validateStyle: false,
  transformStyle: (previous, next) => {
    const language = configuredLanguage();
    rewriteStylePathsToOrigin(next)
    addLanguageToSupportedSources(next, language)
    return next;
  },
  globalState: {
    date: selectedDate === 'all' ? defaultDate : selectedDate,
    allDates: selectedDate === 'all',
    theme: selectedTheme,
    bearing: (configuration.view || defaultConfiguration.view)?.bearing ?? 0,
    pitched: pitchedView((configuration.view || defaultConfiguration.view)?.pitch ?? 0),
    stationLowZoomLabel: configuration.stationLowZoomLabel ?? defaultConfiguration.stationLowZoomLabel,
    openHistoricalMap: (configuration.historicalInfrastructure ?? defaultConfiguration.historicalInfrastructure) === 'openhistoricalmap',
    showAbandonedInfrastructure: (configuration.historicalInfrastructure ?? defaultConfiguration.historicalInfrastructure) === 'openstreetmap',
    showRazedInfrastructure: (configuration.historicalInfrastructure ?? defaultConfiguration.historicalInfrastructure) === 'openstreetmap',
    showConstructionInfrastructure: ['construction', 'construction-proposed'].includes(configuration.futureInfrastructure ?? defaultConfiguration.futureInfrastructure),
    showProposedInfrastructure: (configuration.futureInfrastructure ?? defaultConfiguration.futureInfrastructure) === 'construction-proposed',
    hillshade: configuration.backgroundHillShade ?? defaultConfiguration.backgroundHillShade,
    showLowZoomTracks: initialZoom < 7,
    diagnostics: configuration.diagnostics ?? defaultConfiguration.diagnostics,
    ...selectedStyle,
  },
  ...(configuration.view || defaultConfiguration.view),
});

function selectPreset(preset) {
  styleControl.selectPreset(preset);
  onStyleChange();
}

function selectStyle(style) {
  styleControl.selectStyleOptions(style);
  onStyleChange();
}

function selectDate(date) {
  if (selectedDate !== date) {
    selectedDate = date;
    dateControl.onExternalDateChange(date);
    onDateChange();
  }
}

function onPageParametersChange() {
  // Update URL
  const updatedHash = putParametersInHash(window.location.hash, styleControl.getCurrentStyle(), selectedDate);
  if (window.location.hash !== updatedHash) {
    const location = window.location.href.replace(/(#.+)?$/, updatedHash);
    window.history.replaceState(window.history.state, null, location);
  }
}

// See https://github.com/maplibre/maplibre-gl-js/issues/182#issuecomment-2462045216
// Rewrite paths to default to the current origin
function rewriteStylePathsToOrigin(style) {
  style.sources = Object.fromEntries(
    Object.entries(style.sources)
      .map(([key, source]) => [
        key,
        source && source.url && source.url.startsWith('/')
          ? ({...source, url: `${location.origin}${source.url}` })
          : source
      ])
  )

  style['font-faces'] = style['font-faces'] && Object.fromEntries(
    Object.entries(style['font-faces'])
      .map(([key, fontFaces]) => [
        key,
        fontFaces.map(fontFace =>
          fontFace && fontFace.url && fontFace.url.startsWith('/')
            ? ({...fontFace, url: `${location.origin}${fontFace.url}`})
            : fontFace
        )
      ])
  )

  style.sprite = style.sprite
    .map(sprite =>
      sprite.url && sprite.url.startsWith('/')
        ? ({...sprite, url: `${location.origin}${sprite.url}` })
        : sprite
    )
}

// Rewrite source URLs to append the language query parameter
function addLanguageToSupportedSources(style, language) {
  style.sources = Object.fromEntries(
    Object.entries(style.sources)
      .map(([key, source]) => {
        if (source && source.url && ((source.metadata ?? {}).supports ?? []).includes('language')) {
          const parsedUrl = new URL(source.url)

          if (language) {
            parsedUrl.searchParams.set('lang', language)
          }

          return [
            key,
            {
              ...source,
              url: parsedUrl.href,
            }
          ];
        } else {
          return [key, source]
        }
      })
  )
}

function onStyleChange() {
  syncBackgroundPlaceLabels();
  legendControl.updateLegend()
  onPageParametersChange();
}

const onDateChange = () => {
  updateGlobalMapState({
    date: selectedDate === 'all' ? defaultDate : selectedDate,
    allDates: selectedDate === 'all',
  });

  onPageParametersChange();
}

class StyleControl {
  constructor(options) {
    this.options = options;
    this.currentStyle = Object.fromEntries(
      options.styleOptions
        .map(({key, defaultValue}) => [key, options.initialSelection[key] ?? defaultValue])
    );
    this.currentPreset = Object.entries(this.options.presets)
      .find(([preset, {style}]) =>
        Object.keys(style)
          .every(key => this.currentStyle[key] && style[key] && (this.options.styleOptions.find(it => it.key === key).multiple ? setsEqual(new Set(style[key]), new Set(this.currentStyle[key])) : this.currentStyle[key] === style[key]))
      )
      ?.[0] ?? null;
    this.layerGroups = {};
    this.layerValuePills = {};
    this.styleValueButtons = {};
    this.presetButtons = {};
    this._documentClickHandler = event => {
      const target = event.target;
      const inControl = this._container && this._container.contains(target);
      const inPresetMenu = this._presetMenu && this._presetMenu.contains(target);
      const inLayersPanel = this._layersPanel && this._layersPanel.contains(target);
      if (!inControl && !inPresetMenu && !inLayersPanel) {
        this.closeAllMenus();
      }
    };
  }

  isAnyMenuOpen() {
    return Boolean(
      (this._presetMenu && this._presetMenu.classList.contains('open')) ||
      (this._layersPanel && this._layersPanel.classList.contains('open'))
    );
  }

  _positionDesktopMenu(menuEl, triggerEl) {
    if (!menuEl || !triggerEl) {
      return;
    }
    if (isMobileViewport()) {
      menuEl.style.top = '';
      menuEl.style.right = '';
      menuEl.style.left = '';
      return;
    }
    const rect = triggerEl.getBoundingClientRect();
    const rightOffset = Math.max(10, window.innerWidth - rect.right);
    menuEl.style.top = `${Math.round(rect.bottom + 12)}px`;
    menuEl.style.right = `${Math.round(rightOffset)}px`;
    menuEl.style.left = 'auto';
  }

  repositionOpenMenu() {
    if (this._presetMenu && this._presetMenu.classList.contains('open')) {
      this._positionDesktopMenu(this._presetMenu, this._presetTrigger);
    }
    if (this._layersPanel && this._layersPanel.classList.contains('open')) {
      this._positionDesktopMenu(this._layersPanel, this._layersTrigger);
    }
  }

  closeAllMenus() {
    if (this._presetContainer) {
      this._presetContainer.classList.remove('open');
    }
    if (this._presetMenu) {
      this._presetMenu.classList.remove('open');
    }
    if (this._presetTrigger) {
      this._presetTrigger.setAttribute('aria-expanded', 'false');
    }
    if (this._layersContainer) {
      this._layersContainer.classList.remove('open');
    }
    if (this._layersPanel) {
      this._layersPanel.classList.remove('open');
    }
    if (this._layersTrigger) {
      this._layersTrigger.setAttribute('aria-expanded', 'false');
    }
    syncSheetBackdrop();
  }

  _formatLayerSummary(optionConfig, currentValue) {
    if (optionConfig.multiple) {
      if (!currentValue || currentValue.length === 0) {
        return 'Off';
      }
      if (currentValue.length === optionConfig.values.length) {
        return `All (${currentValue.length})`;
      }
      if (currentValue.length === 1) {
        return optionConfig.values.find(v => v.value === currentValue[0])?.name ?? currentValue[0];
      }
      return `${currentValue.length}/${optionConfig.values.length}`;
    }
    if (optionConfig.disabledValue && currentValue === optionConfig.disabledValue) {
      return 'Off';
    }
    return optionConfig.values.find(v => v.value === currentValue)?.name ?? String(currentValue);
  }

  _countActiveLayers() {
    return this.options.styleOptions.filter(opt => {
      const val = this.currentStyle[opt.key];
      return opt.multiple
        ? Array.isArray(val) && val.length > 0
        : !(opt.disabledValue && val === opt.disabledValue);
    }).length;
  }

  _updateSummaryUI() {
    if (this._presetLabelEl) {
      const activeName = this.currentPreset && this.options.presets[this.currentPreset]
        ? this.options.presets[this.currentPreset].name
        : 'Custom';
      this._presetLabelEl.innerText = activeName;
    }
    if (this._layersCountEl) {
      this._layersCountEl.innerText = String(this._countActiveLayers());
    }
    if (this._resetToDefaultBtn) {
      this._resetToDefaultBtn.classList.toggle('d-none', this.currentPreset === 'standard');
    }
  }

  onAdd(map) {
    this._map = map;
    this._container = createDomElement('div', 'maplibregl-ctrl maplibregl-ctrl-group maplibregl-ctrl-group-style');

    // 1. Compact Preset Selector Pill
    this._presetContainer = createDomElement('div', 'maplibregl-ctrl-preset', this._container);

    this._presetTrigger = createDomElement('button', 'orm-style-pill-trigger', this._presetContainer);
    this._presetTrigger.type = 'button';
    this._presetTrigger.title = 'Choose a map preset';
    this._presetTrigger.setAttribute('aria-haspopup', 'menu');
    this._presetTrigger.setAttribute('aria-expanded', 'false');
    this._presetTrigger.onclick = e => {
      e.stopPropagation();
      const willOpen = !this._presetMenu.classList.contains('open');
      this.closeAllMenus();
      if (willOpen) {
        closeAllOverlays('style');
        this._presetContainer.classList.add('open');
        this._presetMenu.classList.add('open');
        this._presetTrigger.setAttribute('aria-expanded', 'true');
        this._positionDesktopMenu(this._presetMenu, this._presetTrigger);
        syncSheetBackdrop();
      }
    };

    const presetIcon = createDomElement('span', 'orm-layer-icon icon-preset', this._presetTrigger);
    presetIcon.setAttribute('aria-hidden', 'true');

    const presetSr = createDomElement('span', 'visually-hidden', this._presetTrigger);
    presetSr.innerText = 'Presets: ';

    this._presetLabelEl = createDomElement('span', 'orm-style-pill-label', this._presetTrigger);

    const presetChevron = createDomElement('span', 'orm-pill-chevron', this._presetTrigger);
    presetChevron.innerText = '▾';
    presetChevron.setAttribute('aria-hidden', 'true');

    const presetMenu = createDomElement('div', 'orm-preset-menu', ormOverlayRoot || this._presetContainer);
    this._presetMenu = presetMenu;
    presetMenu.setAttribute('role', 'menu');
    presetMenu.setAttribute('aria-label', 'Map style presets');
    presetMenu.onclick = e => e.stopPropagation();

    const presetHeader = createDomElement('div', 'orm-popover-header', presetMenu);
    const presetHeaderTitle = createDomElement('span', undefined, presetHeader);
    presetHeaderTitle.innerText = 'Choose a map';
    const presetCloseBtn = createDomElement('button', 'btn-close orm-popover-close', presetHeader);
    presetCloseBtn.type = 'button';
    presetCloseBtn.setAttribute('aria-label', 'Close map presets');
    presetCloseBtn.onclick = e => {
      e.stopPropagation();
      this.closeAllMenus();
    };

    Object.entries(this.options.presets).forEach(([preset, {name, description, style}]) => {
      const presetActive = this.currentPreset === preset;
      const optionBtn = createDomElement('button', `orm-preset-option${presetActive ? ' active' : ''}`, presetMenu);
      optionBtn.type = 'button';
      optionBtn.setAttribute('role', 'menuitemradio');
      optionBtn.setAttribute('aria-checked', String(presetActive));
      optionBtn.onclick = e => {
        e.stopPropagation();
        const changes = Object.fromEntries(
          Object.keys(style)
            .filter(key => this.currentStyle[key] && style[key] && (this.options.styleOptions.find(it => it.key === key).multiple ? !setsEqual(new Set(style[key]), new Set(this.currentStyle[key])) : this.currentStyle[key] !== style[key]))
            .map(key => [key, style[key]])
        );
        if (Object.keys(changes).length > 0) {
          this.selectPreset(preset);
          this.options.onStyleChange(changes);
        }
        this.closeAllMenus();
      };

      const body = createDomElement('span', 'orm-preset-option-body', optionBtn);
      const nameEl = createDomElement('span', 'orm-preset-option-name', body);
      nameEl.innerText = name;
      if (description) {
        const descEl = createDomElement('span', 'orm-preset-option-desc', body);
        descEl.innerText = description;
      }

      const indicator = createDomElement('span', 'active-indicator', optionBtn);
      indicator.setAttribute('aria-hidden', 'true');

      this.presetButtons[preset] = optionBtn;
    });

    // 2. Unified Layers Composer Pill & Panel
    this._layersContainer = createDomElement('div', 'maplibregl-ctrl-style', this._container);

    this._layersTrigger = createDomElement('button', 'orm-style-pill-trigger', this._layersContainer);
    this._layersTrigger.type = 'button';
    this._layersTrigger.title = 'Customize individual map layers';
    this._layersTrigger.setAttribute('aria-haspopup', 'true');
    this._layersTrigger.setAttribute('aria-expanded', 'false');
    this._layersTrigger.onclick = e => {
      e.stopPropagation();
      const willOpen = !this._layersPanel.classList.contains('open');
      this.closeAllMenus();
      if (willOpen) {
        closeAllOverlays('style');
        this._layersContainer.classList.add('open');
        this._layersPanel.classList.add('open');
        this._layersTrigger.setAttribute('aria-expanded', 'true');
        this._positionDesktopMenu(this._layersPanel, this._layersTrigger);
        syncSheetBackdrop();
      }
    };

    const layersIcon = createDomElement('span', 'orm-layer-icon icon-layers', this._layersTrigger);
    layersIcon.setAttribute('aria-hidden', 'true');

    const layersLabel = createDomElement('span', 'orm-layers-pill-label', this._layersTrigger);
    layersLabel.innerText = 'Layers';

    this._layersCountEl = createDomElement('span', 'orm-layers-count-pill', this._layersTrigger);

    const layersChevron = createDomElement('span', 'orm-pill-chevron', this._layersTrigger);
    layersChevron.innerText = '▾';
    layersChevron.setAttribute('aria-hidden', 'true');

    const layersPanel = createDomElement('div', 'orm-layers-panel', ormOverlayRoot || this._layersContainer);
    this._layersPanel = layersPanel;
    layersPanel.setAttribute('role', 'region');
    layersPanel.setAttribute('aria-label', 'Customize map layers');
    layersPanel.onclick = e => e.stopPropagation();

    const layersHeader = createDomElement('div', 'orm-popover-header', layersPanel);
    const layersHeaderTitle = createDomElement('span', undefined, layersHeader);
    layersHeaderTitle.innerText = 'Layers on this map';

    const layersHeaderActions = createDomElement('div', 'orm-popover-header-actions', layersHeader);

    this._resetToDefaultBtn = createDomElement('button', 'orm-layer-bulk-btn', layersHeaderActions);
    this._resetToDefaultBtn.type = 'button';
    this._resetToDefaultBtn.innerText = 'Reset';
    this._resetToDefaultBtn.title = 'Reset to the Rail network map';
    this._resetToDefaultBtn.onclick = e => {
      e.stopPropagation();
      this.selectPreset('standard');
      this.options.onStyleChange(this.options.presets.standard.style);
    };

    const layersCloseBtn = createDomElement('button', 'btn-close orm-popover-close', layersHeaderActions);
    layersCloseBtn.type = 'button';
    layersCloseBtn.setAttribute('aria-label', 'Close map layers');
    layersCloseBtn.onclick = e => {
      e.stopPropagation();
      this.closeAllMenus();
    };

    this.options.styleOptions.forEach(opt => {
      const {name, key, values, disabledValue, multiple} = opt;
      const initialValue = this.currentStyle[key];
      const initiallyDisabled = multiple ? initialValue.length === 0 : (disabledValue && initialValue === disabledValue);

      const group = createDomElement('div', `orm-layer-group maplibregl-ctrl-style-popup-button${initiallyDisabled ? ' disabled' : ''}`, layersPanel);
      this.layerGroups[key] = group;

      const rowBtn = createDomElement('button', 'orm-layer-row-btn', group);
      rowBtn.type = 'button';
      rowBtn.setAttribute('aria-expanded', 'false');
      rowBtn.onclick = e => {
        e.stopPropagation();
        // Only one layer is open at a time, to keep the list of layers in view
        const isExpanded = !group.classList.contains('expanded');
        Object.values(this.layerGroups).forEach(it => {
          const expanded = it === group && isExpanded;
          it.classList.toggle('expanded', expanded);
          it.querySelector('.orm-layer-row-btn').setAttribute('aria-expanded', String(expanded));
        });
        rowBtn.scrollIntoView({block: 'nearest'});
      };

      const iconEl = createDomElement('span', `orm-layer-icon icon-${key}`, rowBtn);
      iconEl.setAttribute('aria-hidden', 'true');

      const nameEl = createDomElement('span', 'orm-layer-row-name', rowBtn);
      nameEl.innerText = name;

      const valuePill = createDomElement('span', 'orm-layer-value-pill', rowBtn);
      valuePill.innerText = this._formatLayerSummary(opt, initialValue);
      this.layerValuePills[key] = valuePill;

      const rowChevron = createDomElement('span', 'orm-layer-row-chevron', rowBtn);
      rowChevron.innerText = '▾';
      rowChevron.setAttribute('aria-hidden', 'true');

      const optionsWrap = createDomElement('div', 'orm-layer-options-wrap maplibregl-ctrl-style-popup-container', group);

      if (multiple) {
        const bulkRow = createDomElement('div', 'orm-layer-bulk-row', optionsWrap);

        const allBtn = createDomElement('button', 'orm-layer-bulk-btn', bulkRow);
        allBtn.type = 'button';
        allBtn.innerText = 'Select all';
        allBtn.onclick = e => {
          e.stopPropagation();
          const allValues = values.map(v => v.value);
          this.selectStyleOptions({[key]: allValues});
          this.options.onStyleChange({[key]: allValues});
        };

        const noneBtn = createDomElement('button', 'orm-layer-bulk-btn', bulkRow);
        noneBtn.type = 'button';
        noneBtn.innerText = 'Clear';
        noneBtn.onclick = e => {
          e.stopPropagation();
          this.selectStyleOptions({[key]: []});
          this.options.onStyleChange({[key]: []});
        };
      }

      const optionsGrid = createDomElement('div', `orm-layer-options-grid${multiple ? ' multiple' : ''}`, optionsWrap);
      optionsGrid.setAttribute('role', 'group');
      optionsGrid.setAttribute('aria-label', `${name} options`);

      this.styleValueButtons[key] = {};
      values.forEach(({name: optionName, value}) => {
        const isActive = multiple ? initialValue.some(it => it === value) : initialValue === value;
        const chipBtn = createDomElement('button', `orm-option-chip${isActive ? ' active' : ''}`, optionsGrid);
        chipBtn.type = 'button';
        chipBtn.setAttribute('aria-pressed', String(isActive));
        chipBtn.onclick = e => {
          e.stopPropagation();
          if (multiple) {
            const currentValue = this.currentStyle[key] ?? [];
            const nextValue = currentValue.some(it => it === value)
              ? currentValue.filter(it => it !== value)
              : currentValue.concat([value]);
            this.selectStyleOptions({[key]: nextValue});
            this.options.onStyleChange({[key]: nextValue});
          } else if (this.currentStyle[key] !== value) {
            this.selectStyleOptions({[key]: value});
            this.options.onStyleChange({[key]: value});
          }
        };

        const indicator = createDomElement('span', 'active-indicator', chipBtn);
        indicator.setAttribute('aria-hidden', 'true');

        const chipLabel = createDomElement('span', undefined, chipBtn);
        chipLabel.innerText = optionName;

        this.styleValueButtons[key][value] = chipBtn;
      });
    });

    this._updateSummaryUI();
    document.addEventListener('click', this._documentClickHandler);

    return this._container;
  }

  onRemove() {
    document.removeEventListener('click', this._documentClickHandler);
    if (this._presetMenu) {
      removeDomElement(this._presetMenu);
    }
    if (this._layersPanel) {
      removeDomElement(this._layersPanel);
    }
    removeDomElement(this._container);

    this._map = undefined;
    this.currentStyle = {};
    this.currentPreset = null;
    this.presetButtons = {};
    this.layerGroups = {};
    this.layerValuePills = {};
    this.styleValueButtons = {};
  }

  selectPreset(selectedPreset) {
    if (this.currentPreset === selectedPreset) {
      return;
    }

    Object.entries(this.presetButtons).forEach(([preset, button]) => {
      const isActive = Boolean(selectedPreset && preset === selectedPreset);
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-checked', String(isActive));
    });

    this.currentPreset = selectedPreset;

    const preset = this.options.presets;
    if (selectedPreset && preset[selectedPreset]) {
      this.selectStyleOptions(preset[selectedPreset].style);
    }
    this._updateSummaryUI();
  }

  selectStyleOptions(options) {
    const mapGlobalStateChanges = Object.fromEntries(
      Object.entries(options)
        .flatMap(([selectedKey, selectedValue]) => {
          const styleOptions = this.options.styleOptions.find(({key}) => key === selectedKey);
          if (!styleOptions) {
            return [];
          }
          if (styleOptions.multiple ? setsEqual(new Set(this.currentStyle[selectedKey]), new Set(selectedValue)) : this.currentStyle[selectedKey] === selectedValue) {
            return [];
          }

          const disabled = styleOptions.multiple ? selectedValue.length === 0 : (styleOptions.disabledValue && selectedValue === styleOptions.disabledValue);
          if (this.layerGroups[selectedKey]) {
            this.layerGroups[selectedKey].classList.toggle('disabled', Boolean(disabled));
          }
          if (this.layerValuePills[selectedKey]) {
            this.layerValuePills[selectedKey].innerText = this._formatLayerSummary(styleOptions, selectedValue);
          }

          Object.entries(this.styleValueButtons[selectedKey])
            .forEach(([value, button]) => {
              const isActive = styleOptions.multiple ? selectedValue.some(it => it === value) : value === selectedValue;
              button.classList.toggle('active', isActive);
              button.setAttribute('aria-pressed', String(isActive));
            });

          this.currentStyle[selectedKey] = selectedValue;

          return [[selectedKey, selectedValue]];
        })
    );

    updateGlobalMapState(mapGlobalStateChanges);

    const newPreset = Object.entries(this.options.presets)
      .find(([preset, {style}]) =>
        Object.keys(style)
          .every(key => this.currentStyle[key] && style[key] && (this.options.styleOptions.find(it => it.key === key).multiple ? setsEqual(new Set(style[key]), new Set(this.currentStyle[key])) : this.currentStyle[key] === style[key]))
      )
      ?.[0] ?? null;

    if (this.currentPreset !== newPreset) {
      this.selectPreset(newPreset);
    } else {
      this._updateSummaryUI();
    }
  }

  getCurrentStyle() {
    return this.currentStyle;
  }

  getCurrentPreset() {
    return this.currentPreset;
  }
}

class LanguageControl {
  constructor(options) {
    this.selectedLanguage = options.initialLanguage;
  }

  onAdd(map) {
    this._map = map;
    return createDomElement('div', 'd-none');
  }

  onRemove() {
    removeDomElement(this._container);

    this._map = undefined;
  }

  selectLanguage(language) {
    if (!this._map) {
      return;
    }

    if (language === this.selectedLanguage) {
      return;
    }

    const style = this._map.getStyle();
    if (!style) {
      return;
    }

    const sourcesWithMetadata = Object.entries(style.sources)
      .filter(([_, source]) => source.type === 'vector' && source.url && ((source.metadata ?? {}).supports ?? []).includes('language'))
      .map(([id, _]) => id)
      .forEach(sourceId => {
        const source = this._map.getSource(sourceId);
        if (source) {
          const parsedUrl = new URL(source.url)

          if (language) {
            parsedUrl.searchParams.set('lang', language)
          } else {
            parsedUrl.searchParams.delete('lang')
          }

          source.setUrl(parsedUrl.href);
        }
      })

    this.selectedLanguage = language;
  }
}

class DateControl {
  constructor(options) {
    this.options = options;
    this.playTimer = null;
  }

  onAdd(map) {
    this._map = map;

    // Compact bottom-left trigger button (sits unobtrusively next to Legend)
    this._triggerContainer = createDomElement('div', `maplibregl-ctrl maplibregl-ctrl-group maplibregl-ctrl-date-trigger${this.options.initiallyShown ? '' : ' d-none'}`);

    const toggleBtn = createDomElement('button', 'date-toggle-btn', this._triggerContainer);
    toggleBtn.type = 'button';
    toggleBtn.title = 'Historical timeline';
    toggleBtn.setAttribute('aria-label', 'Toggle historical timeline');
    toggleBtn.setAttribute('aria-expanded', 'false');
    this._toggleBtn = toggleBtn;

    this.icon = createDomElement('span', 'maplibregl-ctrl-icon', toggleBtn);
    this.icon.setAttribute('aria-hidden', 'true');

    this.triggerBadge = createDomElement('span', 'date-trigger-badge d-none', toggleBtn);

    // Expandable timeline panel mounted in #orm-overlay-root
    this._dock = createDomElement('div', 'orm-timeline-dock', ormOverlayRoot || mapContainer);
    this._container = createDomElement('div', 'maplibregl-ctrl maplibregl-ctrl-group maplibregl-ctrl-date', this._dock);
    this._container.setAttribute('role', 'region');
    this._container.setAttribute('aria-label', 'Historical timeline');

    const header = createDomElement('div', 'date-mobile-header', this._container);
    const headerTitle = createDomElement('span', 'date-mobile-title', header);
    headerTitle.innerText = 'Historical timeline';

    const closeBtn = createDomElement('button', 'btn-close orm-popover-close date-close-btn', this._container);
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Close historical timeline');
    closeBtn.onclick = () => this.collapse();

    const scrubberRow = createDomElement('div', 'date-scrubber-row', this._container);

    this.playBtn = createDomElement('button', 'date-play-btn', scrubberRow);
    this.playBtn.type = 'button';
    this.playBtn.innerText = '▶';
    this.playBtn.title = 'Play historical timeline animation';
    this.playBtn.setAttribute('aria-label', 'Play historical timeline animation');
    this.playBtn.setAttribute('aria-pressed', 'false');
    this.playBtn.onclick = () => this.togglePlay();

    this.prevBtn = createDomElement('button', 'date-step-btn date-prev-btn', scrubberRow);
    this.prevBtn.type = 'button';
    this.prevBtn.innerText = '−';
    this.prevBtn.title = 'Previous year';
    this.prevBtn.setAttribute('aria-label', 'Previous year');
    this.prevBtn.onclick = () => {
      this.stopPlay();
      const next = Math.max(1758, (this.showDate ?? defaultDate) - 1);
      this.onExternalDateChange(next);
      this.options.onChange(next);
    };

    this.slider = createDomElement('input', 'date-input', scrubberRow);
    this.slider.id = 'range';
    this.slider.type = 'range';
    this.slider.min = 1758;
    this.slider.max = defaultDate;
    this.slider.step = 1;
    this.slider.setAttribute('aria-label', 'Historical year');
    this.slider.onchange = () => {
      this.stopPlay();
      this.onExternalDateChange(this.allDates.checked ? 'all' : this.slider.valueAsNumber);
      this.options.onChange(this.showAllDates ? 'all' : this.showDate);
    };
    this.slider.oninput = () => {
      this.stopPlay();
      this.onExternalDateChange(this.allDates.checked ? 'all' : this.slider.valueAsNumber);
    };

    this.nextBtn = createDomElement('button', 'date-step-btn date-next-btn', scrubberRow);
    this.nextBtn.type = 'button';
    this.nextBtn.innerText = '+';
    this.nextBtn.title = 'Next year';
    this.nextBtn.setAttribute('aria-label', 'Next year');
    this.nextBtn.onclick = () => {
      this.stopPlay();
      const next = Math.min(defaultDate, (this.showDate ?? defaultDate) + 1);
      this.onExternalDateChange(next);
      this.options.onChange(next);
    };

    this.dateDisplay = createDomElement('input', 'date-display', scrubberRow);
    this.dateDisplay.type = 'number';
    this.dateDisplay.min = 1758;
    this.dateDisplay.max = defaultDate;
    this.dateDisplay.step = 1;
    this.dateDisplay.setAttribute('aria-label', 'Selected year');
    this.dateDisplay.title = 'Click to type a year (1758–present)';
    this.dateDisplay.onfocus = () => {
      this.stopPlay();
      if (!this.showAllDates && this.dateDisplay.value === 'present') {
        this.dateDisplay.type = 'number';
        this.dateDisplay.value = String(defaultDate);
        this.dateDisplay.select();
      }
    };
    this.dateDisplay.onblur = () => {
      if (!this.showAllDates) {
        this.updateDisplay();
      }
    };
    this.dateDisplay.onchange = () => {
      if (this.dateDisplay.type === 'number') {
        const parsed = this.dateDisplay.valueAsNumber;
        if (!Number.isNaN(parsed)) {
          const value = Math.min(
            Number(this.dateDisplay.max),
            Math.max(Number(this.dateDisplay.min), parsed),
          );
          this.onExternalDateChange(this.allDates.checked ? 'all' : value);
          this.options.onChange(this.showAllDates ? 'all' : this.showDate);
        }
      } else {
        const value = this.dateDisplay.value.trim().toLowerCase();
        if (value === 'present') {
          this.onExternalDateChange(this.allDates.checked ? 'all' : defaultDate);
          this.options.onChange(this.showAllDates ? 'all' : defaultDate);
        } else if (!Number.isNaN(parseInt(value, 10))) {
          const clamped = clamp(parseInt(value, 10), 1758, defaultDate);
          this.onExternalDateChange(clamped);
          this.options.onChange(clamped);
        }
      }
    };
    this.dateDisplay.oninput = () => {
      const value = this.dateDisplay.valueAsNumber;
      if (Number(this.dateDisplay.min) <= value && value <= Number(this.dateDisplay.max)) {
        this.onExternalDateChange(this.allDates.checked ? 'all' : value);
        this.options.onChange(this.allDates.checked ? 'all' : value);
      }
    };

    // Footer row: All dates toggle + decade quick-jump presets
    const footerRow = createDomElement('div', 'date-footer-row', this._container);

    this.allDatesWrapper = createDomElement('span', 'all-dates-wrapper', footerRow);
    this.allDates = createDomElement('input', 'all-dates form-check-input mt-0', this.allDatesWrapper);
    this.allDates.id = 'all-dates';
    this.allDates.type = 'checkbox';
    this.allDates.onchange = () => {
      this.stopPlay();
      this.onExternalDateChange(this.allDates.checked ? 'all' : this.slider.valueAsNumber);
      this.options.onChange(this.showAllDates ? 'all' : this.showDate);
    };

    this.label = createDomElement('label', 'all-dates-label', this.allDatesWrapper);
    this.label.innerText = 'All';
    this.label.htmlFor = 'all-dates';
    this.label.title = 'Show all historical dates at once';

    this.decadesContainer = createDomElement('div', 'date-decades', footerRow);
    this.decadeButtons = [];
    [
      { label: '1850', value: 1850 },
      { label: '1900', value: 1900 },
      { label: '1950', value: 1950 },
      { label: '2000', value: 2000 },
      { label: 'Now', value: defaultDate },
    ].forEach(({ label, value }) => {
      const btn = createDomElement('button', 'date-decade-btn', this.decadesContainer);
      btn.type = 'button';
      btn.innerText = label;
      btn.title = value === defaultDate ? 'Jump to present day' : `Jump to year ${value}`;
      btn.onclick = () => {
        this.stopPlay();
        this.onExternalDateChange(value);
        this.options.onChange(value);
      };
      this.decadeButtons.push({ btn, value });
    });

    toggleBtn.onclick = () => {
      if (this.isExpanded()) {
        this.collapse();
      } else {
        this.expand();
      }
    };

    this.onExternalDateChange(this.options.initialSelection);

    return this._triggerContainer;
  }

  isExpanded() {
    return Boolean(this._dock && this._dock.classList.contains('open'));
  }

  expand() {
    if (!this._dock || !this.isShown()) {
      return;
    }
    closeAllOverlays('timeline');
    this._dock.classList.add('open');
    if (this._toggleBtn) {
      this._toggleBtn.setAttribute('aria-expanded', 'true');
      this._toggleBtn.classList.add('expanded');
    }
    syncSheetBackdrop();
  }

  collapse() {
    if (!this._dock) {
      return;
    }
    this.stopPlay();
    this._dock.classList.remove('open');
    if (this._toggleBtn) {
      this._toggleBtn.setAttribute('aria-expanded', 'false');
      this._toggleBtn.classList.remove('expanded');
    }
    syncSheetBackdrop();
  }

  togglePlay() {
    if (this.playTimer) {
      this.stopPlay();
    } else {
      this.startPlay();
    }
  }

  startPlay() {
    if (this.playTimer) {
      return;
    }
    if (this.showAllDates || (this.showDate ?? defaultDate) >= defaultDate) {
      this.onExternalDateChange(1850);
      this.options.onChange(1850);
    }
    this.playBtn.classList.add('playing');
    this.playBtn.innerText = '⏸';
    this.playBtn.title = 'Pause timeline animation';
    this.playBtn.setAttribute('aria-label', 'Pause timeline animation');
    this.playBtn.setAttribute('aria-pressed', 'true');

    this.playTimer = setInterval(() => {
      const next = (this.showDate ?? 1850) + 1;
      if (next >= defaultDate) {
        this.onExternalDateChange(defaultDate);
        this.options.onChange(defaultDate);
        this.stopPlay();
      } else {
        this.onExternalDateChange(next);
        this.options.onChange(next);
      }
    }, 450);
  }

  stopPlay() {
    if (this.playTimer) {
      clearInterval(this.playTimer);
      this.playTimer = null;
    }
    if (this.playBtn) {
      this.playBtn.classList.remove('playing');
      this.playBtn.innerText = '▶';
      this.playBtn.title = 'Play historical timeline animation';
      this.playBtn.setAttribute('aria-label', 'Play historical timeline animation');
      this.playBtn.setAttribute('aria-pressed', 'false');
    }
  }

  onRemove() {
    this.stopPlay();
    if (this._dock) {
      removeDomElement(this._dock);
    }
    if (this._triggerContainer) {
      removeDomElement(this._triggerContainer);
    }
    this._map = undefined;
  }

  onExternalDateChange(date) {
    this.showAllDates = date === 'all';
    this.showDate = (date === 'all' ? defaultDate : date) ?? defaultDate;

    this.updateDisplay();
  }

  isShown() {
    return Boolean(this._triggerContainer && !this._triggerContainer.classList.contains('d-none'));
  }

  show() {
    if (this._triggerContainer) {
      this._triggerContainer.classList.remove('d-none');
    }
  }

  hide() {
    this.collapse();
    if (this._triggerContainer) {
      this._triggerContainer.classList.add('d-none');
    }
  }

  isActive() {
    return this.showAllDates || (this.showDate ?? defaultDate) !== defaultDate;
  }

  updateDisplay() {
    const active = this.isActive();
    this.icon.classList.toggle('active', active);
    if (this._triggerContainer) {
      this._triggerContainer.classList.toggle('active', active);
    }
    this.dateDisplay.classList.toggle('active', active);

    if (this.decadeButtons) {
      this.decadeButtons.forEach(({ btn, value }) => {
        const isCurrent = !this.showAllDates && (this.showDate ?? defaultDate) === value;
        btn.classList.toggle('active', isCurrent);
      });
    }

    if (this.showAllDates) {
      this.allDates.checked = true;
      this.slider.disabled = true;
      this.prevBtn.disabled = true;
      this.nextBtn.disabled = true;
      this.dateDisplay.type = 'text';
      this.dateDisplay.value = 'all';
      this.dateDisplay.disabled = true;
      if (this.triggerBadge) {
        this.triggerBadge.innerText = 'All';
        this.triggerBadge.classList.remove('d-none');
      }
    } else {
      this.allDates.checked = false;
      this.slider.disabled = false;
      this.slider.valueAsNumber = this.showDate ?? defaultDate;
      this.prevBtn.disabled = (this.showDate ?? defaultDate) <= 1758;
      this.nextBtn.disabled = (this.showDate ?? defaultDate) >= defaultDate;
      this.dateDisplay.disabled = false;

      if (this.showDate === defaultDate && document.activeElement !== this.dateDisplay) {
        this.dateDisplay.type = 'text';
        this.dateDisplay.value = 'present';
      } else {
        this.dateDisplay.type = 'number';
        this.dateDisplay.value = this.showDate;
      }

      if (this.triggerBadge) {
        const isHistorical = this.showDate !== defaultDate;
        this.triggerBadge.innerText = isHistorical ? String(this.showDate) : '';
        this.triggerBadge.classList.toggle('d-none', !isHistorical);
      }
    }
  }
}

class SearchControl {
  constructor() {
    this.mode = 'facilities';
    this.scope = 'all';
    this.lastResults = [];
    this.debounceTimer = null;
    this._documentClickHandler = event => {
      if (this._container && !this._container.contains(event.target)) {
        if (
          isMobileViewport() ||
          (this.lastResults.length === 0 && this.mode === 'facilities' && !this._input.value.trim())
        ) {
          this.collapse();
        }
      }
    };
  }

  isExpanded() {
    return Boolean(this._container && this._container.classList.contains('expanded'));
  }

  onAdd(map) {
    this._map = map;
    this._container = createDomElement('div', 'maplibregl-ctrl maplibregl-ctrl-group maplibregl-ctrl-group-search');
    this._container.setAttribute('role', 'search');
    this._container.setAttribute('aria-label', 'Search railway facilities and milestones');

    // Compact always-visible search bar
    const bar = createDomElement('form', 'orm-search-bar', this._container);
    bar.onsubmit = e => {
      e.preventDefault();
      if (this.debounceTimer) {
        clearTimeout(this.debounceTimer);
      }
      this.expand();
      if (this.mode === 'facilities') {
        searchForFacilities(this.scope, this._input.value, configuredLanguage());
      } else {
        searchForMilestones(this._milestoneRefInput.value, this._milestonePosInput.value);
      }
    };

    const brand = createDomElement('button', 'orm-brand', bar);
    brand.type = 'button';
    brand.title = 'About OpenRailwayMap';
    brand.setAttribute('aria-label', 'About OpenRailwayMap');
    brand.onclick = () => showAbout();

    const leadingIcon = createDomElement('span', 'orm-search-leading-icon', bar);
    leadingIcon.setAttribute('aria-hidden', 'true');

    this._input = createDomElement('input', 'orm-search-input', bar);
    this._input.type = 'search';
    this._input.placeholder = 'Find a station or reference';
    this._input.setAttribute('aria-label', 'Search railway stations or references');
    this._input.autocomplete = 'off';
    this._input.onfocus = () => {
      this.expand();
      if (!this._input.value.trim() && this.lastResults.length === 0 && this.mode === 'facilities') {
        this._renderRecentSearches();
      }
    };
    this._input.oninput = () => {
      const value = this._input.value;
      this._updateBarButtons();
      if (this.mode !== 'facilities') {
        this._setMode('facilities');
      }
      if (this.debounceTimer) {
        clearTimeout(this.debounceTimer);
      }
      if (value.trim().length >= 2) {
        this.expand();
        this.debounceTimer = setTimeout(() => {
          searchForFacilities(this.scope, value, configuredLanguage());
        }, 300);
      } else {
        this.clearResults(false);
        if (!value.trim()) {
          this._renderRecentSearches();
        }
      }
    };

    this._clearBtn = createDomElement('button', 'orm-search-bar-btn d-none', bar);
    this._clearBtn.type = 'button';
    this._clearBtn.title = 'Clear search and markers';
    this._clearBtn.setAttribute('aria-label', 'Clear search and markers');
    this._clearBtn.innerText = '✕';
    this._clearBtn.onclick = () => {
      this._input.value = '';
      this._milestoneRefInput.value = '';
      this._milestonePosInput.value = '';
      this.clearResults(false);
      this._renderRecentSearches();
      this._input.focus();
    };

    this._toggleBtn = createDomElement('button', 'orm-search-bar-btn orm-search-toggle', bar);
    this._toggleBtn.type = 'button';
    this._toggleBtn.title = 'Expand or collapse search panel';
    this._toggleBtn.setAttribute('aria-label', 'Expand or collapse search panel');
    this._toggleBtn.setAttribute('aria-expanded', 'false');
    this._toggleBtn.onclick = () => {
      if (this._container.classList.contains('expanded')) {
        this.collapse();
      } else {
        this.expand();
        if (this.lastResults.length === 0 && this.mode === 'facilities' && !this._input.value.trim()) {
          this._renderRecentSearches();
        }
      }
    };

    // Expandable panel beneath the bar
    this._panel = createDomElement('div', 'orm-search-panel', this._container);

    const controlsRow = createDomElement('div', 'orm-search-controls-row', this._panel);

    const modeTabs = createDomElement('div', 'orm-search-mode-tabs', controlsRow);
    modeTabs.setAttribute('role', 'tablist');
    modeTabs.setAttribute('aria-label', 'Search mode');

    this._facilitiesTabBtn = createDomElement('button', 'orm-search-mode-btn active', modeTabs);
    this._facilitiesTabBtn.type = 'button';
    this._facilitiesTabBtn.setAttribute('role', 'tab');
    this._facilitiesTabBtn.setAttribute('aria-selected', 'true');
    this._facilitiesTabBtn.innerText = 'Facilities';
    this._facilitiesTabBtn.onclick = () => this._setMode('facilities');

    this._milestonesTabBtn = createDomElement('button', 'orm-search-mode-btn', modeTabs);
    this._milestonesTabBtn.type = 'button';
    this._milestonesTabBtn.setAttribute('role', 'tab');
    this._milestonesTabBtn.setAttribute('aria-selected', 'false');
    this._milestonesTabBtn.innerText = 'Milestones';
    this._milestonesTabBtn.onclick = () => this._setMode('milestones');

    this._scopePills = createDomElement('div', 'orm-search-scope-pills', controlsRow);
    this._scopePills.setAttribute('role', 'group');
    this._scopePills.setAttribute('aria-label', 'Facility search filter');
    this._scopeButtons = {};
    [
      {value: 'all', label: 'All'},
      {value: 'name', label: 'Name'},
      {value: 'ref', label: 'Ref'},
    ].forEach(({value, label}) => {
      const btn = createDomElement('button', `orm-scope-pill${this.scope === value ? ' active' : ''}`, this._scopePills);
      btn.type = 'button';
      btn.innerText = label;
      btn.setAttribute('aria-pressed', String(this.scope === value));
      btn.onclick = () => {
        this.scope = value;
        Object.entries(this._scopeButtons).forEach(([k, b]) => {
          const isAct = k === value;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-pressed', String(isAct));
        });
        if (this._input.value.trim().length >= 2) {
          searchForFacilities(this.scope, this._input.value, configuredLanguage());
        }
      };
      this._scopeButtons[value] = btn;
    });

    // Milestone search inline form
    this._milestoneForm = createDomElement('form', 'orm-milestone-form d-none', this._panel);
    this._milestoneForm.onsubmit = e => {
      e.preventDefault();
      searchForMilestones(this._milestoneRefInput.value, this._milestonePosInput.value);
    };

    this._milestoneRefInput = createDomElement('input', 'form-control form-control-sm', this._milestoneForm);
    this._milestoneRefInput.type = 'text';
    this._milestoneRefInput.placeholder = 'Line ref (6020)';
    this._milestoneRefInput.setAttribute('aria-label', 'Line reference');
    this._milestoneRefInput.required = true;

    this._milestonePosInput = createDomElement('input', 'form-control form-control-sm', this._milestoneForm);
    this._milestonePosInput.type = 'number';
    this._milestonePosInput.step = '0.1';
    this._milestonePosInput.placeholder = 'Pos (22.7)';
    this._milestonePosInput.setAttribute('aria-label', 'Milestone position');
    this._milestonePosInput.required = true;

    const milestoneSubmit = createDomElement('button', 'btn btn-success btn-sm', this._milestoneForm);
    milestoneSubmit.type = 'submit';
    milestoneSubmit.innerText = 'Go';

    // Results & recent area
    this._resultsArea = createDomElement('div', 'orm-search-results-area', this._panel);
    this._resultsArea.setAttribute('aria-live', 'polite');
    this._resultsArea.setAttribute('aria-atomic', 'true');

    document.addEventListener('click', this._documentClickHandler);
    this._updateBarButtons();

    return this._container;
  }

  _setMode(mode) {
    this.mode = mode;
    const isFac = mode === 'facilities';
    this._facilitiesTabBtn.classList.toggle('active', isFac);
    this._facilitiesTabBtn.setAttribute('aria-selected', String(isFac));
    this._milestonesTabBtn.classList.toggle('active', !isFac);
    this._milestonesTabBtn.setAttribute('aria-selected', String(!isFac));
    this._scopePills.classList.toggle('d-none', !isFac);
    this._milestoneForm.classList.toggle('d-none', isFac);
    this.clearResults(false);
    if (isFac) {
      this._input.focus();
      if (!this._input.value.trim()) {
        this._renderRecentSearches();
      }
    } else {
      this._milestoneRefInput.focus();
    }
  }

  _updateBarButtons() {
    const hasContent = Boolean(this._input.value.trim() || this.lastResults.length > 0);
    this._clearBtn.classList.toggle('d-none', !hasContent);
    const expanded = this._container.classList.contains('expanded');
    this._toggleBtn.setAttribute('aria-expanded', String(expanded));
  }

  expand() {
    closeAllOverlays('search');
    this._container.classList.add('expanded');
    if (mapContainer) {
      mapContainer.classList.add('orm-search-open');
    }
    this._updateBarButtons();
    syncSheetBackdrop();
  }

  collapse() {
    // Starting a pending search would expand the panel again
    clearTimeout(this.debounceTimer);
    this._container.classList.remove('expanded');
    if (mapContainer) {
      mapContainer.classList.remove('orm-search-open');
    }
    this._updateBarButtons();
    syncSheetBackdrop();
  }

  hasFocus() {
    return this._container.contains(document.activeElement);
  }

  focusSearch() {
    this.expand();
    if (this.mode === 'facilities') {
      this._input.focus();
      this._input.select();
      if (!this._input.value.trim() && this.lastResults.length === 0) {
        this._renderRecentSearches();
      }
    } else {
      this._milestoneRefInput.focus();
      this._milestoneRefInput.select();
    }
  }

  showLoading() {
    this.expand();
    this._resultsArea.replaceChildren();
    const wrapper = createDomElement('div', 'd-flex align-items-center gap-2 text-body-secondary py-2 px-1 small', this._resultsArea);
    const spinner = createDomElement('span', 'spinner-border spinner-border-sm', wrapper);
    spinner.setAttribute('aria-hidden', 'true');
    const label = createDomElement('span', undefined, wrapper);
    label.innerText = 'Searching…';
  }

  // The panel is already expanded by `showLoading`, do not reopen it if it was closed in the meantime
  showError(message) {
    this._resultsArea.replaceChildren();
    const alert = createDomElement('div', 'alert alert-danger py-2 px-3 mb-0 small', this._resultsArea);
    alert.setAttribute('role', 'alert');
    alert.innerText = message;
  }

  _renderRecentSearches() {
    this._resultsArea.replaceChildren();
    const recents = readRecentSearches();
    if (recents.length === 0) {
      const hint = createDomElement('p', 'text-body-secondary small mb-0 px-1 py-1', this._resultsArea);
      hint.innerText = 'Type a station name, code (e.g. EAHS), or UIC number to search.';
      return;
    }

    const header = createDomElement('div', 'orm-search-recent-header', this._resultsArea);
    const headerLabel = createDomElement('span', undefined, header);
    headerLabel.innerText = 'Recent';
    const clearRecentBtn = createDomElement('button', 'orm-search-recent-clear', header);
    clearRecentBtn.type = 'button';
    clearRecentBtn.innerText = 'Clear';
    clearRecentBtn.onclick = () => {
      clearRecentSearches();
      this._renderRecentSearches();
    };

    const list = createDomElement('div', 'orm-search-results-list', this._resultsArea);
    recents.forEach(item => {
      const btn = createDomElement('button', 'orm-search-result-item', list);
      btn.type = 'button';
      btn.onclick = () => {
        map.easeTo({center: [item.latitude, item.longitude], zoom: 15});
        if (isMobileViewport()) {
          this.collapse();
        }
      };

      if (item.icon) {
        const iconWrap = createDomElement('span', 'orm-search-result-icon', btn);
        iconWrap.setAttribute('aria-hidden', 'true');
        iconWrap.innerHTML = item.icon;
      }

      const body = createDomElement('div', 'orm-search-result-body', btn);
      const title = createDomElement('div', 'orm-search-result-title', body);
      title.innerText = item.label;
      if (item.typeLabel) {
        const meta = createDomElement('div', 'orm-search-result-meta', body);
        const typeBadge = createDomElement('span', 'badge bg-body-secondary text-body-secondary border fw-normal', meta);
        typeBadge.innerText = item.typeLabel;
      }
    });
  }

  renderResults(results) {
    this.registerLastSearchResults(results);
    this._resultsArea.replaceChildren();

    const bounds = results.length > 0
      ? results.reduce(
        (acc, result) => acc.extend({lat: result.longitude, lon: result.latitude}),
        new maplibregl.LngLatBounds({lat: results[0].longitude, lon: results[0].latitude})
      ).toArray()
      : null;

    const header = createDomElement('div', 'orm-search-results-header', this._resultsArea);
    const countBadge = createDomElement('span', 'badge rounded-pill bg-body-secondary text-body border', header);
    countBadge.innerText = `${results.length} result${results.length === 1 ? '' : 's'}`;

    if (results.length === 0) {
      const emptyHint = createDomElement('p', 'text-body-secondary small mb-0 px-1 pt-1', this._resultsArea);
      emptyHint.innerText = 'No matches found. Try another spelling or switch between All, Name, and Ref.';
      return;
    }

    const actions = createDomElement('div', 'orm-search-results-actions', header);

    const showOnMapBtn = createDomElement('button', 'btn btn-sm btn-primary d-inline-flex align-items-center gap-1', actions);
    showOnMapBtn.type = 'button';
    showOnMapBtn.onclick = () => viewSearchResultsOnMap(bounds);
    showOnMapBtn.innerHTML = '<svg width="12" height="12" viewBox="-4 0 36 36" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><path d="M14 0c7.732 0 14 5.641 14 12.6C28 23.963 14 36 14 36S0 24.064 0 12.6C0 5.641 6.268 0 14 0Z" fill="white"/><circle fill="var(--bs-primary)" fill-rule="nonzero" cx="14" cy="14" r="7"/></g></svg>';
    const showOnMapText = createDomElement('span', undefined, showOnMapBtn);
    showOnMapText.innerText = 'Show on map';

    const clearMarkersBtn = createDomElement('button', 'btn btn-sm btn-outline-secondary', actions);
    clearMarkersBtn.type = 'button';
    clearMarkersBtn.title = 'Clear search results from map';
    clearMarkersBtn.innerText = 'Clear';
    clearMarkersBtn.onclick = () => {
      this._input.value = '';
      this.clearResults(true);
    };

    const listGroup = createDomElement('div', 'orm-search-results-list', this._resultsArea);
    const catalog = (features ?? {}).station_references ?? {};
    const sortKey = value => ((catalog.features ?? {})[value] ?? {}).index ?? Number.MAX_SAFE_INTEGER;

    results.forEach(result => {
      const itemBtn = createDomElement('button', 'orm-search-result-item', listGroup);
      itemBtn.type = 'button';
      itemBtn.onclick = () => {
        listGroup.querySelectorAll('.orm-search-result-item.selected').forEach(el => el.classList.remove('selected'));
        itemBtn.classList.add('selected');
        saveRecentSearch({
          label: result.label,
          latitude: result.latitude,
          longitude: result.longitude,
          typeLabel: result.typeLabel,
          icon: result.icon,
        });
        map.easeTo({center: [result.latitude, result.longitude], zoom: 15});
        if (isMobileViewport()) {
          this.collapse();
        }
      };

      if (result.icon) {
        const iconWrap = createDomElement('span', 'orm-search-result-icon', itemBtn);
        iconWrap.setAttribute('aria-hidden', 'true');
        iconWrap.innerHTML = result.icon;
      }

      const body = createDomElement('div', 'orm-search-result-body', itemBtn);
      const title = createDomElement('div', 'orm-search-result-title', body);
      title.innerText = result.label;

      const sortedRefs = Object.entries(result.references)
        .toSorted(([keyA], [keyB]) => naturalSort(sortKey(keyA), sortKey(keyB)));

      if (result.typeLabel || sortedRefs.length > 0) {
        const meta = createDomElement('div', 'orm-search-result-meta', body);

        if (result.typeLabel) {
          const typeBadge = createDomElement('span', 'badge bg-body-secondary text-body-secondary border fw-normal', meta);
          typeBadge.innerText = result.typeLabel;
        }

        sortedRefs.forEach(([key, ref]) => {
          const refBadge = createDomElement('span', 'badge bg-secondary fw-normal', meta);
          const refName = ((catalog.features ?? {})[key] ?? {}).name ?? key;
          refBadge.innerText = `${refName}: ${ref}`;
        });
      }
    });
  }

  clearResults(shouldCollapse = false) {
    // A pending search must not bring the results back
    clearTimeout(this.debounceTimer);
    activeSearchAbortController?.abort();
    this.registerLastSearchResults([]);
    this._resultsArea.replaceChildren();
    if (shouldCollapse) {
      this.collapse();
    }
    this._updateBarButtons();
  }

  registerLastSearchResults(results) {
    this.lastResults = results;
    const data = {
      type: 'FeatureCollection',
      features: results.map(result => ({
        type: 'Feature',
        properties: result,
        geometry: {
          type: 'Point',
          coordinates: [result.latitude, result.longitude],
        },
      })),
    };

    const searchSource = this._map && this._map.getSource('search');
    if (searchSource) {
      searchSource.setData(data);
    }

    this._container.classList.toggle('has-results', results.length > 0);
    this._updateBarButtons();
  }

  onRemove() {
    document.removeEventListener('click', this._documentClickHandler);
    removeDomElement(this._container);
    this._map = undefined;
  }
}

class RouteControl {
  constructor() {
    this.activeRouteId = null;
  }

  onAdd(map) {
    this._map = map;
    this._container = createDomElement('div', 'maplibregl-ctrl maplibregl-ctrl-group maplibregl-ctrl-group-route d-none');
    this._button = createDomElement('button', 'maplibregl-ctrl-route', this._container);
    this._button.type = 'button';
    this._button.title = 'Hide the route on the map';
    this._button.setAttribute('aria-label', 'Hide the route on the map');
    this._button.onclick = _ => this.clearRoute();
    const icon = createDomElement('span', 'maplibregl-ctrl-icon', this._button);
    icon.setAttribute('aria-hidden', 'true');
    this._text = createDomElement('span', 'maplibregl-ctrl-icon-text', this._button);
    this._text.innerText = 'Hide route';

    return this._container;
  }

  showRoute(routeId, routeLabel) {
    const routeSource = this._map.getSource('route');
    const routeStopsSource = this._map.getSource('route_stops');

    if (routeSource && routeStopsSource) {
      if (routeId) {
        this.activeRouteId = routeId;
        routeSource.setData(`${location.origin}/api/route/${routeId}`);
        routeStopsSource.setData(`${location.origin}/api/route/stops/${routeId}`);

        this._text.innerText = routeLabel ? `Hide: ${routeLabel}` : 'Hide route';
        this._button.title = routeLabel ? `Hide route "${routeLabel}"` : 'Hide the route on the map';
        this._button.setAttribute('aria-label', this._button.title);
        this._container.classList.remove('d-none');
      } else {
        this.activeRouteId = null;
        routeSource.setData(emptyGeoJsonData);
        routeStopsSource.setData(emptyGeoJsonData);

        this._text.innerText = 'Hide route';
        this._button.title = 'Hide the route on the map';
        this._button.setAttribute('aria-label', 'Hide the route on the map');
        this._container.classList.add('d-none');
      }

      document.querySelectorAll('.popup-list-row[data-route-ids]').forEach(btn => {
        const isSelected = JSON.parse(btn.dataset.routeIds).includes(String(this.activeRouteId));
        btn.classList.toggle('active-route', isSelected);
        btn.setAttribute('aria-pressed', String(isSelected));
      });
    }
  }

  clearRoute() {
    this.showRoute(null);
  }

  onRemove() {
    removeDomElement(this._container);
    this._map = undefined;
  }
}

class ConfigurationControl {
  onAdd(map) {
    this._map = map;
    this._container = createDomElement('div', 'maplibregl-ctrl maplibregl-ctrl-group maplibregl-ctrl-group-config');

    const configButton = createDomElement('button', 'maplibregl-ctrl-configuration', this._container);
    configButton.type = 'button';
    configButton.title = 'Settings, News & About';
    configButton.setAttribute('aria-label', 'Open settings, news, and about');
    configButton.onclick = _ => showConfiguration();
    const configIcon = createDomElement('span', 'maplibregl-ctrl-icon', configButton);
    configIcon.setAttribute('aria-hidden', 'true');
    const newsMarker = createDomElement('span', 'news-marker', configButton);
    newsMarker.setAttribute('aria-hidden', 'true');

    return this._container;
  }

  onRemove() {
    removeDomElement(this._container);
    this._map = undefined;
  }
}

class AttributionCaptionControl {
  onAdd(map) {
    this._map = map;
    this._container = createDomElement('div', 'maplibregl-ctrl orm-attrib-caption');

    this._button = createDomElement('button', 'orm-attrib-caption-btn', this._container);
    this._button.type = 'button';
    this._button.title = 'About OpenRailwayMap & data credits';
    this._button.onclick = () => showAbout();

    return this._container;
  }

  setBackgroundAttribution(attribution) {
    const credits = ['© OpenStreetMap', attribution].filter(Boolean).join(', ');
    this._button.innerText = credits;
    this._button.setAttribute('aria-label', `${credits}. About OpenRailwayMap and data credits`);
  }

  onRemove() {
    removeDomElement(this._container);
    this._map = undefined;
  }
}

const LEGEND_ROW_HEIGHT = 36;
const LEGEND_BOTTOM_PAD = 12;
const LEGEND_ZOOM = 16;
const LEGEND_DEG_PER_PX = 360 / (512 * Math.pow(2, LEGEND_ZOOM));

function legendSectionTitleForSourceLayer(sourceLayer) {
  if (/railway_line|transport_lines|route_lines/.test(sourceLayer)) {
    return 'Tracks';
  }
  if (/station|stop_position|interlocking|transport_points/.test(sourceLayer)) {
    return 'Stations & Stops';
  }
  if (/platform/.test(sourceLayer)) {
    return 'Platforms';
  }
  if (/switch/.test(sourceLayer)) {
    return 'Switches';
  }
  if (/signal_box/.test(sourceLayer)) {
    return 'Signal Boxes';
  }
  if (/signal/.test(sourceLayer)) {
    return 'Signals';
  }
  if (/catenary/.test(sourceLayer)) {
    return 'Catenaries';
  }
  if (/substation/.test(sourceLayer)) {
    return 'Substations';
  }
  if (/points_of_interest|level_crossing/.test(sourceLayer)) {
    return 'Points of Interest';
  }
  if (/diagnostic/.test(sourceLayer)) {
    return 'Diagnostics';
  }
  return 'Map Features';
}

class LegendControl {
  constructor(options) {
    this.options = options;
    this.map = null;
    this._container = null;
    this.legend = null;
    this.legendFilterText = '';
    this.legendState = {
      zoom: null,
      style: null,
      mapGlobalState: {},
      legendConfiguration: this.options.initialLegendConfiguration,
      legendCountry: this.options.initialLegendCountry,
      legendFilterText: '',
      keyedSourcesAndFeaturesInView: {},
    };

    this.generateLegendEventHandler = () => this.updateLegend();
  }

  onAdd(map) {
    this.map = map;
    this._container = createDomElement('div', 'maplibregl-ctrl maplibregl-ctrl-group');
    this._button = createDomElement('button', 'maplibregl-ctrl-legend', this._container);
    this._button.type = 'button';
    this._button.title = 'Show/hide map legend';
    this._button.setAttribute('aria-label', 'Show or hide map legend');
    this._button.setAttribute('aria-expanded', 'false');
    const icon = createDomElement('span', 'maplibregl-ctrl-icon', this._button);
    icon.setAttribute('aria-hidden', 'true');
    const text = createDomElement('span', 'maplibregl-ctrl-icon-text d-none d-md-inline', this._button);
    text.innerText = 'Legend';

    this._button.onclick = () => this.toggleLegend();

    this.legendContainer = createDomElement('div', 'legend-container', ormOverlayRoot || this._container);
    this.legendContainer.setAttribute('role', 'region');
    this.legendContainer.setAttribute('aria-label', 'Map legend');

    const legendHeader = createDomElement('div', 'legend-header', this.legendContainer);
    const headerLeft = createDomElement('div', 'legend-header-left', legendHeader);
    const legendHeaderTitle = createDomElement('h2', 'legend-header-title', headerLeft);
    legendHeaderTitle.innerText = 'Legend';
    this.legendCountBadge = createDomElement('span', 'legend-count-badge d-none', headerLeft);
    const legendCloseBtn = createDomElement('button', 'btn-close', legendHeader);
    legendCloseBtn.type = 'button';
    legendCloseBtn.setAttribute('aria-label', 'Close legend');
    legendCloseBtn.onclick = () => this.hideLegend();

    const legendMapConfiguration = createDomElement('form', 'legend-map-configuration', this.legendContainer);
    legendMapConfiguration.onsubmit = () => false;

    const legendTitle = createDomElement('span', 'fw-semibold text-body-secondary', legendMapConfiguration);
    legendTitle.innerText = 'Show:';

    const legendAll = createDomElement('div', 'form-check form-check-inline', legendMapConfiguration);
    const legendAllControl = createDomElement('input', 'form-check-input', legendAll);
    legendAllControl.type = 'radio';
    legendAllControl.name = 'legendContent';
    legendAllControl.value = 'all';
    legendAllControl.id = 'legendContentAll';
    legendAllControl.checked = this.options.initialLegendConfiguration === 'all';
    const legendAllLabel = createDomElement('label', 'form-check-label', legendAll);
    legendAllLabel.htmlFor = 'legendContentAll';
    legendAllLabel.innerText = 'All';

    const legendInView = createDomElement('div', 'form-check form-check-inline', legendMapConfiguration);
    const legendInViewControl = createDomElement('input', 'form-check-input', legendInView);
    legendInViewControl.type = 'radio';
    legendInViewControl.name = 'legendContent';
    legendInViewControl.value = 'inView';
    legendInViewControl.id = 'legendContentInView';
    legendInViewControl.checked = this.options.initialLegendConfiguration === 'inView';
    const legendInViewLabel = createDomElement('label', 'form-check-label', legendInView);
    legendInViewLabel.innerText = 'In view';
    legendInViewLabel.htmlFor = 'legendContentInView';

    const legendCountry = createDomElement('div', 'form-check form-check-inline', legendMapConfiguration);
    const legendCountryControl = createDomElement('input', 'form-check-input', legendCountry);
    legendCountryControl.type = 'radio';
    legendCountryControl.name = 'legendContent';
    legendCountryControl.value = 'country';
    legendCountryControl.id = 'legendContentCountry';
    legendCountryControl.checked = this.options.initialLegendConfiguration === 'country';
    const legendCountryLabel = createDomElement('label', 'form-check-label', legendCountry);
    legendCountryLabel.innerText = 'Country';
    legendCountryLabel.htmlFor = 'legendContentCountry';

    this.legendCountrySelection = createDomElement('select', 'form-select form-select-sm country-select', legendMapConfiguration);
    this.legendCountrySelection.setAttribute('aria-label', 'Filter legend by country');
    const isCountryMode = this.options.initialLegendConfiguration === 'country';
    this.legendCountrySelection.disabled = !isCountryMode;
    this.legendCountrySelection.classList.toggle('d-none', !isCountryMode);

    this.legendContentControls = [legendAllControl, legendInViewControl, legendCountryControl];

    legendAllControl.onchange = () => {
      this.legendCountrySelection.value = null;
      this.legendCountrySelection.disabled = true;
      this.legendCountrySelection.classList.add('d-none');
      this.options.onLegendConfigurationChange('all', null);
      this.generateLegendEventHandler();
    };
    legendInViewControl.onchange = () => {
      this.legendCountrySelection.value = null;
      this.legendCountrySelection.disabled = true;
      this.legendCountrySelection.classList.add('d-none');
      this.options.onLegendConfigurationChange('inView', null);
      this.generateLegendEventHandler();
    };
    legendCountryControl.onchange = () => {
      const firstCountryOption = this.legendCountrySelection.firstElementChild;
      this.legendCountrySelection.value = firstCountryOption ? firstCountryOption.value : null;
      this.legendCountrySelection.disabled = false;
      this.legendCountrySelection.classList.remove('d-none');
      this.options.onLegendConfigurationChange('country', this.legendCountrySelection.value);
      this.generateLegendEventHandler();
    };
    this.legendCountrySelection.onchange = () => {
      this.options.onLegendConfigurationChange('country', this.legendCountrySelection.value);
      this.generateLegendEventHandler();
    };

    // Accessible live text filter bar
    const filterBar = createDomElement('div', 'legend-filter-bar', this.legendContainer);
    this.legendFilterInput = createDomElement('input', 'form-control form-control-sm legend-filter-input', filterBar);
    this.legendFilterInput.type = 'search';
    this.legendFilterInput.placeholder = 'Filter legend (e.g. 25 kV, ETCS, 1435)…';
    this.legendFilterInput.setAttribute('aria-label', 'Filter legend items');
    this.legendFilterInput.oninput = () => {
      this.legendFilterText = this.legendFilterInput.value.trim().toLowerCase();
      this.generateLegendEventHandler();
    };

    const legendMapContainer = createDomElement('div', 'legend-map-container', this.legendContainer);
    this.legendEmptyState = createDomElement('div', 'legend-empty-state', legendMapContainer);

    // Hybrid layout: crisp MapLibre swatch column aligned 1:1 with accessible HTML text rows
    this.legendHybridInner = createDomElement('div', 'legend-hybrid-inner', legendMapContainer);
    const swatchColumn = createDomElement('div', 'legend-swatch-column', this.legendHybridInner);
    swatchColumn.setAttribute('aria-hidden', 'true');
    this.legendMapRoot = createDomElement('div', 'legend-map', swatchColumn);
    this.legendRowsList = createDomElement('ul', 'legend-rows-list', this.legendHybridInner);

    this.legendMap = new maplibregl.Map({
      container: this.legendMapRoot,
      zoom: LEGEND_ZOOM,
      center: [0, 0],
      attributionControl: false,
      interactive: false,
      canvasContextAttributes: { antialias: true },
      // See https://github.com/maplibre/maplibre-gl-js/issues/3503
      maxCanvasSize: [Infinity, Infinity],
    });
    const copyImageFromMainMap = (id) => {
      if (this.legendMap.hasImage(id)) {
        return true;
      }
      if (!map.hasImage(id)) {
        return false;
      }
      const sourceImg = map.getImage(id);
      if (!sourceImg || !sourceImg.data) {
        return false;
      }
      this.legendMap.addImage(
        id,
        {
          width: sourceImg.data.width,
          height: sourceImg.data.height,
          data: new Uint8Array(sourceImg.data.data),
        },
        {
          pixelRatio: sourceImg.pixelRatio,
          sdf: Boolean(sourceImg.sdf),
          content: sourceImg.content,
          stretchX: sourceImg.stretchX,
          stretchY: sourceImg.stretchY,
        },
      );
      return true;
    };

    const waitForMainMapImage = (id) => new Promise(resolve => {
      if (copyImageFromMainMap(id)) {
        resolve(true);
        return;
      }
      let done = false;
      const finish = (ok) => {
        if (done) {
          return;
        }
        done = true;
        map.off('styledata', check);
        map.off('idle', check);
        clearTimeout(timer);
        resolve(ok);
      };
      const check = () => {
        if (copyImageFromMainMap(id)) {
          finish(true);
        }
      };
      const timer = setTimeout(() => finish(false), 15000);
      map.on('styledata', check);
      map.on('idle', check);
    });

    this.legendMap.setMissingStyleImageResolver(async id => {
      if (copyImageFromMainMap(id)) {
        return;
      }
      if (id.includes('|') || id.includes('@')) {
        await generateImage([map, this.legendMap], id);
        return;
      }
      await waitForMainMapImage(id);
    });

    fetch(`${origin}/legend.json`)
      .then(response => response.json())
      .then(legend => {
        this.legend = legend;
        console.info('Loaded legend');

        this.generateLegendEventHandler();
      })
      .catch(error => console.error('Error while fetching legend', error));

    this.map.on('load', this.generateLegendEventHandler);
    this.map.on('idle', this.generateLegendEventHandler);
    this.map.on('zoomend', this.generateLegendEventHandler);
    this.map.on('moveend', this.generateLegendEventHandler);
    this.map.on('styledata', this.generateLegendEventHandler);

    return this._container;
  }

  hideLegend() {
    this.legendContainer.classList.remove('open');
    if (this._button) {
      this._button.setAttribute('aria-expanded', 'false');
    }
    syncSheetBackdrop();
  }

  showLegend() {
    closeAllOverlays('legend');
    this.legendContainer.classList.add('open');
    if (this._button) {
      this._button.setAttribute('aria-expanded', 'true');
    }
    syncSheetBackdrop();
    this.updateLegend();
    requestAnimationFrame(() => {
      if (this.legendMap) {
        this.legendMap.resize();
      }
    });
  }

  isLegendShown() {
    return this.legendContainer.classList.contains('open');
  }

  toggleLegend() {
    if (this.isLegendShown()) {
      this.hideLegend();
    } else {
      this.showLegend();
    }
  }

  // The country selection is updated together with the legend
  syncConfiguration() {
    const legendConfiguration = configuration.legendConfiguration ?? defaultConfiguration.legendConfiguration;
    this.legendContentControls.forEach(control => {
      control.checked = control.value === legendConfiguration;
    });
    this.updateLegend();
  }

  updateLegend() {
    const zoom = Math.floor(this.map.getZoom());
    const style = this.map.getStyle();
    const legendData = this.legend;

    // Ignore legend updates when data is not ready
    if (!this.isLegendShown() || !zoom || !style || !legendData) {
      return;
    }

    // Do not include bearing, pitch, or transient track handoff state in legend map state
    const mapGlobalState = {
      ...this.map.getGlobalState(),
      bearing: 0.0,
      pitched: false,
      showLowZoomTracks: zoom < 7,
    };

    const legendConfiguration = configuration.legendConfiguration ?? defaultConfiguration.legendConfiguration;
    const legendCountry = legendConfiguration === 'country' ? configuration.legendCountry ?? defaultConfiguration.legendCountry : null;
    const legendFilterText = this.legendFilterText;

    let keyedSourcesAndFeaturesInView = [];
    if (legendConfiguration === 'inView') {
      const featuresInView = this.map.queryRenderedFeatures();

      const activeLegendSections = Object.fromEntries(
        Object.entries(legendData.sourceLayers)
          .map(([sourceLayer, sections]) => [sourceLayer,
            Object.entries(sections)
              .filter(([section, {mapState}]) => Object.keys(mapState || {}).every(key => Array.isArray(mapGlobalState[key]) ? mapGlobalState[key].includes(mapState[key]) : mapGlobalState[key] === mapState[key]))
              .map(([section, _]) => section)])
      );

      const keyedFeaturesInView = featuresInView.flatMap(feature => {
        const layer = feature.layer;
        const sourceLayer = `${layer.source}-${layer['source-layer']}`;
        return (activeLegendSections[sourceLayer] ?? []).flatMap(section => {
          const sourceLayerSectionData = legendData.sourceLayers[sourceLayer][section] ?? { key: [], features: [] };

          const featureKey = (sourceLayerSectionData.key || [])
            .map(keyPart => String(feature.properties[keyPart] ?? '').replace(/\{[^}]+}/, '{}').replace(/@([^|]+|$)/g, '')).join('\u001e');

          const matchKeys = (sourceLayerSectionData.matchKeys ?? [])
            .map(matchKey => matchKey.map(keyPart => String(feature.properties[keyPart] ?? '').replace(/\{[^}]+}/, '{}').replace(/@([^|]+|$)/g, '')).join('\u001e'));

          return [
            { sourceLayer, section, featureKey },
            ...(matchKeys.map(matchKey => ({ sourceLayer, section, featureKey: matchKey })))
          ];
        });
      });

      keyedSourcesAndFeaturesInView = Object.fromEntries(
        Object.entries(Object.groupBy(keyedFeaturesInView, ({sourceLayer}) => sourceLayer))
          .map(([sourceLayer, items]) => [sourceLayer, Object.fromEntries(
            Object.entries(Object.groupBy(items, ({section}) => section))
              .map(([section, sectionItems]) => [section, new Set(sectionItems.map(({featureKey}) => featureKey))]))])
      );
    }

    // Verify if legend changed
    if (this.legendState.zoom === zoom
      && this.legendState.style === style.name
      && this.legendState.legendConfiguration === legendConfiguration
      && this.legendState.legendCountry === legendCountry
      && this.legendState.legendFilterText === legendFilterText
      && Object.keys(mapGlobalState).map(key => this.legendState.mapGlobalState[key] === mapGlobalState[key]).every(it => it)
      && objectsEqual(this.legendState.keyedSourcesAndFeaturesInView, keyedSourcesAndFeaturesInView, (left, right) => objectsEqual(left, right, setsEqual))
    ) {
      return;
    }
    this.legendState = {
      zoom,
      style: style.name,
      mapGlobalState: {...mapGlobalState},
      legendConfiguration,
      legendCountry,
      legendFilterText,
      keyedSourcesAndFeaturesInView,
    };

    const countries = legendData.countries;
    this.legendCountrySelection.replaceChildren([]);
    countries.forEach(country => {
      const option = createDomElement('option', undefined, this.legendCountrySelection);
      option.value = country;
      option.innerText = formatCountryLabel(country);
    });
    this.legendCountrySelection.value = legendCountry;
    const showCountrySelect = legendConfiguration === 'country' && countries.length > 0;
    this.legendCountrySelection.disabled = !showCountrySelect;
    this.legendCountrySelection.classList.toggle('d-none', legendConfiguration !== 'country');

    const layersOrder = this.map.getLayersOrder();
    const visibleLayers = new Set([...layersOrder.filter(layer => !this.map.getLayer(layer).isHidden())]);

    const legendFeatureFilters = {
      inView: (source, section, item) =>
        keyedSourcesAndFeaturesInView[source] &&
        keyedSourcesAndFeaturesInView[source][section] &&
        (item.keys.length === 0 || item.keys.some(featureKey => keyedSourcesAndFeaturesInView[source][section].has(featureKey))),
      country: legendCountry ? (_source, _section, item) => !item.country || item.country === legendCountry : (() => true),
    };
    const legendFeatureFilter = legendFeatureFilters[legendConfiguration] ?? (() => true);

    const { legendStyle, rows, itemCount } = this.makeLegendStyle(
      style,
      visibleLayers,
      legendData.sourceLayers,
      mapGlobalState,
      zoom,
      legendCountry,
      legendFeatureFilter,
      legendFilterText
    );

    // Render accessible HTML rows aligned 1:1 with MapLibre swatch rows
    this.legendRowsList.replaceChildren();
    rows.forEach(row => {
      if (row.kind === 'section') {
        const headingLi = createDomElement('li', 'legend-section-heading', this.legendRowsList);
        headingLi.setAttribute('role', 'presentation');
        headingLi.innerText = row.title;
      } else {
        const itemLi = createDomElement('li', 'legend-item-row', this.legendRowsList);
        itemLi.title = row.fullText;
        const textSpan = createDomElement('span', 'legend-item-text', itemLi);
        textSpan.innerText = row.label;
        if (row.country && !legendCountry) {
          const countrySpan = createDomElement('span', 'legend-item-country', itemLi);
          countrySpan.title = formatCountryLabel(row.country);
          countrySpan.innerText = getFlagEmoji(row.country);
        }
      }
    });

    if (this.legendCountBadge) {
      this.legendCountBadge.innerText = `${itemCount}`;
      this.legendCountBadge.classList.toggle('d-none', itemCount === 0);
    }

    const totalRows = rows.length;
    if (totalRows === 0) {
      this.legendHybridInner.style.display = 'none';
      this.legendEmptyState.innerText = legendFilterText
        ? `No legend items match “${this.legendFilterInput.value.trim()}”.`
        : 'No legend items visible at this zoom level. Zoom in or switch to “All”.';
      this.legendEmptyState.classList.add('show');
    } else {
      this.legendEmptyState.classList.remove('show');
      this.legendHybridInner.style.display = 'flex';
      this.legendMapRoot.style.height = `${totalRows * LEGEND_ROW_HEIGHT + LEGEND_BOTTOM_PAD}px`;
      this.legendMap.setStyle(legendStyle, {
        validate: false,
        transformStyle: (previous, next) => {
          rewriteStylePathsToOrigin(next);
          return next;
        },
      });
      this.legendMap.resize();
      this.legendMap.jumpTo({
        center: [0, -(((totalRows - 1) / 2) * LEGEND_ROW_HEIGHT + LEGEND_BOTTOM_PAD / 2) * LEGEND_DEG_PER_PX],
      });
    }
  }

  onRemove() {
    if (this.legendContainer) {
      removeDomElement(this.legendContainer);
      this.legendContainer = null;
    }
    if (this._container) {
      removeDomElement(this._container);
      this._container = null;
    }

    this.map.off('load', this.generateLegendEventHandler);
    this.map.off('idle', this.generateLegendEventHandler);
    this.map.off('zoomend', this.generateLegendEventHandler);
    this.map.off('moveend', this.generateLegendEventHandler);
    this.map.off('styledata', this.generateLegendEventHandler);

    this.map = undefined;
  }

  legendPxToCoord(xPx, rowIndex) {
    return [xPx * LEGEND_DEG_PER_PX, -rowIndex * LEGEND_ROW_HEIGHT * LEGEND_DEG_PER_PX];
  }

  makeLegendStyle(style, visibleLayers, legendData, state, zoom, country, featureFilter, filterText) {
    const layerVisibleAtZoom = (z) =>
      layer =>
        ((layer.minzoom ?? globalMinZoom) <= z) && (z < (layer.maxzoom ?? (globalMaxZoom + 1)));

    const sourceLayers = style.layers.filter(layer =>
      layer.type !== 'hillshade' && !(zoom >= 7 && typeof layer.source === 'string' && layer.source.endsWith('_railway_line_low'))
    );

    const styleZoomLayers = sourceLayers
      .filter(layer => visibleLayers.has(layer.id))
      .filter(layerVisibleAtZoom(zoom))
      .map(layer => ({...layer, layout: layer.layout ?? {}, paint: layer.paint ?? {}}))
      .map(({
        ['source-layer']: sourceLayer,
        source,
        layout: {['text-padding']: textPadding, ['text-offset']: textOffset, ['symbol-spacing']: symbolSpacing, ['symbol-placement']: symbolPlacement, ['icon-offset']: iconOffset, ...layoutRest},
        minzoom,
        maxzoom,
        ...rest
      }) => {
        const resultLayout = {...layoutRest};
        if (symbolPlacement === 'line') {
          resultLayout['symbol-placement'] = 'line-center';
        }

        return {
          ...rest,
          source: `${source}-${sourceLayer}`,
          layout: resultLayout,
        };
      });

    const usedLegendSources = new Set([...styleZoomLayers.map(layer => layer.source)]);
    const zoomFilter = layerVisibleAtZoom(zoom);

    const rows = [];
    const sourceFeaturesMap = new Map();
    const done = new Set();
    let lastSectionTitle = null;
    let itemCount = 0;

    sourceLayers.forEach(layer => {
      const sourceName = `${layer.source}-${layer['source-layer']}`;
      const applicable = zoomFilter(layer) && visibleLayers.has(layer.id);
      if (done.has(sourceName) || !usedLegendSources.has(sourceName) || !applicable) {
        return;
      }
      done.add(sourceName);

      const matchesMapState = (mapState) =>
        Object.keys(mapState || {}).every(key =>
          Array.isArray(state[key]) ? state[key].includes(mapState[key]) : state[key] === mapState[key]
        );

      const data = legendData[sourceName] ?? {};
      const matchingItems = Object.entries(data)
        .filter(([_section, {mapState}]) => matchesMapState(mapState))
        .flatMap(([section, {features: sectionFeatures}]) => (sectionFeatures ?? [])
          .filter(zoomFilter)
          .filter(item => matchesMapState(item.mapState))
          .filter(item => featureFilter(sourceName, section, item))
          .flatMap(item => {
            const activeSubVariants = (item.variants ?? [])
              .filter(variant => zoomFilter(variant) && matchesMapState(variant.mapState))
              .map(subItem => ({
                ...item,
                ...subItem,
                properties: {...item.properties, ...subItem.properties},
              }));

            const countryLabel = item.country ? formatCountryLabel(item.country) : '';

            // Keep line variants combined on one continuous swatch (e.g. Main line, bridge, tunnel).
            // Expand point/polygon variants into dedicated rows so icons & station labels never collide.
            if (item.type === 'line' || activeSubVariants.length === 0) {
              const label = [item.legend, ...activeSubVariants.filter(v => v.legend).map(v => v.legend)].join(', ');
              const fullText = item.country && !country ? `${label} (${countryLabel})` : label;
              return [{
                item,
                label,
                fullText,
                countryLabel,
                swatchVariants: [item, ...activeSubVariants],
              }];
            }

            const baseLabel = item.legend;
            const baseFullText = item.country && !country ? `${baseLabel} (${countryLabel})` : baseLabel;
            const expandedRows = [{
              item,
              label: baseLabel,
              fullText: baseFullText,
              countryLabel,
              swatchVariants: [item],
            }];

            activeSubVariants.forEach(variant => {
              const variantLabel = variant.legend
                ? (variant.legend.toLowerCase().startsWith(baseLabel.toLowerCase()) ? variant.legend : `${baseLabel} — ${variant.legend}`)
                : baseLabel;
              const variantFullText = item.country && !country ? `${variantLabel} (${countryLabel})` : variantLabel;
              expandedRows.push({
                item,
                label: variantLabel,
                fullText: variantFullText,
                countryLabel,
                swatchVariants: [variant],
              });
            });

            return expandedRows;
          })
          .filter(({ label, countryLabel, item }) => {
            if (!filterText) {
              return true;
            }
            const haystack = `${label} ${countryLabel} ${item.country ?? ''}`.toLowerCase();
            return haystack.includes(filterText);
          })
        );

      if (matchingItems.length === 0) {
        sourceFeaturesMap.set(sourceName, []);
        return;
      }

      const sectionTitle = legendSectionTitleForSourceLayer(sourceName);
      if (sectionTitle !== lastSectionTitle) {
        rows.push({ kind: 'section', title: sectionTitle });
        lastSectionTitle = sectionTitle;
      }

      const geoJsonFeatures = [];
      matchingItems.forEach(({ item, label, fullText, swatchVariants }) => {
        const rowIndex = rows.length;
        rows.push({
          kind: 'item',
          label,
          fullText,
          country: item.country || null,
        });
        itemCount++;

        swatchVariants.forEach((subItem, index) => {
          const spanPx = 80;
          const startPx = -40;
          const count = swatchVariants.length;
          let coordinates;
          if (subItem.type === 'line') {
            coordinates = [
              this.legendPxToCoord(startPx + (index / count) * spanPx, rowIndex),
              this.legendPxToCoord(startPx + ((index + 1) / count) * spanPx, rowIndex),
            ];
          } else if (subItem.type === 'polygon') {
            const cx = count === 1 ? 0 : startPx + ((index + 0.5) / count) * spanPx;
            const r = 8;
            coordinates = Array.from({length: 21}, (_, i) => {
              const phi = i * Math.PI * 2 / 20;
              return [
                (cx + Math.cos(phi) * r) * LEGEND_DEG_PER_PX,
                (-rowIndex * LEGEND_ROW_HEIGHT + Math.sin(phi) * r) * LEGEND_DEG_PER_PX,
              ];
            });
          } else {
            const cx = count === 1 ? 0 : startPx + ((index + 0.5) / count) * spanPx;
            coordinates = this.legendPxToCoord(cx, rowIndex);
          }

          geoJsonFeatures.push({
            type: 'Feature',
            geometry: {
              type: subItem.type === 'line' || subItem.type === 'polygon' ? 'LineString' : 'Point',
              coordinates,
            },
            properties: subItem.properties,
          });
        });
      });

      sourceFeaturesMap.set(sourceName, geoJsonFeatures);
    });

    const legendSources = Object.fromEntries(
      [...usedLegendSources].map(sourceName => [sourceName, {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: sourceFeaturesMap.get(sourceName) ?? [],
        },
      }])
    );

    const stateWithDefaults = Object.fromEntries(
      Object.entries(state).map(([name, value]) => [name, { default: value }])
    );

    return {
      rows,
      itemCount,
      legendStyle: {
        ...style,
        name: `${style.name} legend`,
        sprite: [],
        layers: styleZoomLayers,
        sources: legendSources,
        state: stateWithDefaults,
        metadata: {
          count: itemCount,
        },
      },
    };
  }
}

const dateControl = new DateControl({
  initiallyShown: (configuration.historicalInfrastructure ?? defaultConfiguration.historicalInfrastructure) === 'openhistoricalmap',
  initialSelection: selectedDate,
  onChange: selectDate,
});
const styleControl = new StyleControl({
  initialSelection: selectedStyle,
  presets: knownStyles,
  onStyleChange: changes => onStyleChange(),
  styleOptions: styleElements,
});
const navigationControl = new maplibregl.NavigationControl({
  showCompass: true,
  visualizePitch: true,
})
const geolocateControl = new maplibregl.GeolocateControl({
  positionOptions: {
    enableHighAccuracy: true
  },
  trackUserLocation: true,
  showAccuracyCircle: false,
  showUserLocation: true,
})
const languageControl = new LanguageControl({
  initialLanguage: configuredLanguage(),
});

class WakeLock {
  constructor() {
    this.wakeLock = null;
  }

  acquire() {
    if (navigator.wakeLock) {
      navigator.wakeLock.request('screen')
        .then(lock => {
          if (this.wakeLock) {
            this.wakeLock.release();
          }
          this.wakeLock = lock;
          console.info('Acquired wake lock')
        })
        .catch(error => console.warn('Acquiring of wake lock failed', error));
    }
  }

  release() {
    if (this.wakeLock) {
      this.wakeLock.release()
      console.info('Released wake lock')
    }
  }
}

let wakeLock = new WakeLock()
geolocateControl.on('trackuserlocationstart', () => wakeLock.acquire())
geolocateControl.on('trackuserlocationend', () => wakeLock.release())
// Top-right horizontal bar: [Preset ▾] [Layers ▾] [Settings]
map.addControl(styleControl, 'top-right');
map.addControl(new ConfigurationControl(), 'top-right');
map.addControl(languageControl, 'top-right');

// Top-left: Search + active Route indicator
const searchControl = new SearchControl()
map.addControl(searchControl, 'top-left');
const routeControl = new RouteControl()
map.addControl(routeControl, 'top-left');

// Bottom-right compact cluster (MapLibre prepends bottom-* controls, so add bottom-to-top)
const attributionCaptionControl = new AttributionCaptionControl();
map.addControl(attributionCaptionControl, 'bottom-right');
updateBackgroundAttribution();
map.addControl(new maplibregl.ScaleControl({
  maxWidth: 120,
  unit: 'metric',
}), 'bottom-right');
map.addControl(navigationControl, 'bottom-right');
map.addControl(geolocateControl, 'bottom-right');
map.addControl(new maplibregl.FullscreenControl({ container: document.body }), 'bottom-right');
checkNewsUpdates();

const legendControl = new LegendControl({
  initialLegendConfiguration: configuration.legendConfiguration ?? defaultConfiguration.legendConfiguration,
  initialLegendCountry: configuration.legendCountry ?? defaultConfiguration.legendCountry,
  onLegendConfigurationChange: (legendConfiguration, legendCountry) => {
    updateConfiguration('legendConfiguration', legendConfiguration)
    updateConfiguration('legendCountry', legendCountry)
  }
});
map.addControl(dateControl, 'bottom-left');
map.addControl(legendControl, 'bottom-left');

const syncCompassVisibility = () => {
  const active = Math.abs(map.getBearing()) >= 1 || map.getPitch() >= 1;
  if (navigationControl._compass) {
    navigationControl._compass.classList.toggle('orm-compass-active', active);
  }
  if (navigationControl._container) {
    navigationControl._container.classList.toggle('orm-compass-visible', active);
  }
};

const onMapRotate = bearing => {
  updateGlobalMapState({ bearing: bearing ?? 0 });

  const rotated = Math.abs(bearing) >= 1;
  const rotatedShownOnIcon = navigationControl._compassIcon.classList.contains('rotated');
  if (rotated && !rotatedShownOnIcon) {
    navigationControl._compassIcon.classList.add('rotated');
  } else if (!rotated && rotatedShownOnIcon) {
    navigationControl._compassIcon.classList.remove('rotated');
  }
  syncCompassVisibility();
}

const onMapPitch = pitch => {
  const pitched = pitchedView(pitch)
  const pitchedState = (map.getGlobalState() ?? {}).pitched
  if (pitched !== pitchedState) {
    updateGlobalMapState({ pitched });
  }
  syncCompassVisibility();
}

function openJOSM(josmUrl, osmType, osmId) {
  const selectString = (osmType && osmId) ? `&select=${osmType}${osmId}` : '';

  fetch(`${josmUrl}${selectString}`)
    .catch(error => {
      console.error('Error invoking JOSM remote control:', error)
    })
  }

const railwayTrackTypes = {
  usage: {
    main: 'Main line',
    branch: 'Branch line',
    industrial: 'Industrial line',
    tourism: 'Tourist line',
    military: 'Military line',
    freight: 'Freight line',
    test: 'Test track',
  },
  service: {
    yard: 'Yard track',
    spur: 'Spur',
    siding: 'Siding',
    crossover: 'Crossover',
  },
};

function describeElectrification(properties) {
  const {electrification_state: state, voltage, frequency} = properties;
  if (!state) {
    return null;
  }
  if (state === 'no') {
    return 'Not electrified';
  }

  const supply = voltage
    ? [
      voltage >= 1000 ? `${Number((voltage / 1000).toFixed(2))} kV` : `${voltage} V`,
      frequency === 0 ? 'DC' : frequency ? `${Number(Number(frequency).toFixed(2))} Hz AC` : null,
    ].filter(it => it).join(' ')
    : null;

  return state === 'present'
    ? supply ?? 'Electrified'
    : [formatRailwayType(state), supply].filter(it => it).join(', ');
}

// "forward" and "backward" are relative to the direction in which the track was drawn in OpenStreetMap
function describePreferredDirection(direction, segment) {
  if (direction === 'both') {
    return 'Both directions';
  }
  if (!segment || !['forward', 'backward'].includes(direction)) {
    return formatRailwayType(direction);
  }
  const [from, to] = direction === 'forward' ? segment : segment.toReversed();
  const east = (to[0] - from[0]) * Math.cos(from[1] * Math.PI / 180);
  const north = to[1] - from[1];
  const names = ['↑ North', '↗ North-east', '→ East', '↘ South-east', '↓ South', '↙ South-west', '← West', '↖ North-west'];
  return names[(Math.round(Math.atan2(east, north) / (Math.PI / 4)) + 8) % 8];
}

// Raw track values (usage "branch", speed "50", gauge "1000") are hard to read without context
function describeRailwayTrack(properties, featureName, segment) {
  const trackType = railwayTrackTypes.service[properties.service]
    ?? railwayTrackTypes.usage[properties.usage]
    ?? formatRailwayType(properties.service || properties.usage);
  const line = properties.ref ? `Line ${properties.ref}` : null;
  const title = properties.name || line || trackType || `${featureName ?? 'Railway'} track`;
  const gauges = (Array.isArray(properties.gauges) ? properties.gauges : [properties.gauges]).filter(it => it);

  return {
    category: [`${featureName ?? 'Railway'} track`, trackType].filter(it => it && it !== title).join(' · '),
    title,
    badge: properties.name ? line : null,
    // Shown in the header or combined into another field
    hidden: ['ref', 'usage', 'service', 'voltage', 'frequency'],
    specs: {
      speed_label: {
        title: 'Speed limit',
        // Miles per hour are part of the label. Limits per direction look like "60 / 40" or "60 / -".
        text: /^[^a-z]*\d[^a-z]*$/.test(properties.speed_label ?? '') ? `${properties.speed_label} km/h` : properties.speed_label,
      },
      preferred_direction: {title: 'Usual direction', text: describePreferredDirection(properties.preferred_direction, segment)},
      electrification_state: {title: 'Electrification', text: describeElectrification(properties)},
      gauges: {title: 'Track gauge', text: gauges.map(it => /^\d+$/.test(it) ? `${it} mm` : it).join(', ')},
    },
  };
}

// Codes and links are for specialists. They are available on request, with a name that says what they are.
const popupDetailProperties = ['references', 'owner', 'wikidata', 'wikimedia_commons', 'mapillary', 'wikipedia'];
const referenceDescriptions = {
  'Railway reference': 'Railway station code',
  'Reference': 'Local reference',
  'UIC': 'International station number (UIC)',
  'IBNR': 'International timetable number (IBNR)',
  'IFOPT': 'European stop ID (IFOPT)',
  'IATA': 'Airport code (IATA)',
};
let popupDetailsOpen = false;

// Domain and last part of an address, the complete address is rarely readable
function shortenUrl(url) {
  const {host, pathname} = new URL(url);
  const parts = pathname.split('/').filter(it => it);
  const lastPart = parts.at(-1);
  return [
    host.replace(/^www\./, ''),
    ...(parts.length > 1 ? ['…'] : []),
    ...(lastPart ? [lastPart.length > 40 ? `${lastPart.slice(0, 39)}…` : lastPart] : []),
  ].join('/');
}

function appendTextWithLinks(element, text) {
  // Punctuation after an address belongs to the sentence
  text.split(/(https?:\/\/[^\s<>"]*[^\s<>".,;:!?)\]])/).forEach(part => {
    if (/^https?:\/\//.test(part) && URL.canParse(part)) {
      const link = createDomElement('a', undefined, element);
      link.href = part;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.title = part;
      link.innerText = shortenUrl(part);
    } else if (part) {
      element.append(part);
    }
  });
}

function describeOperation({operator, network}) {
  const names = value => [value].flat().filter(it => it).join(', ');
  return [
    names(operator) && `Operated by ${names(operator)}`,
    names(network) && names(network) !== names(operator) && `${names(network)} network`,
  ].filter(it => it).join(' · ');
}

// Routes are mapped per direction, for example "Tram 8: Zoo => Hardturm". Show the line and both of its directions once.
function groupRoutes(routes, {routeIdProperty, colorProperty, labelProperty}) {
  const groups = new Map();
  routes.forEach(route => {
    const id = String(route[routeIdProperty]);
    const color = route[colorProperty] || null;
    const label = String(route[labelProperty] || `Route ${id}`).replace(/\s*(=>|→)\s*/g, ' → ');
    const [, line, path] = label.match(/^([^:→]{1,24}?)\s*:\s*(.+)$/) ?? [null, null, label];
    const stops = path.split(' → ');
    const key = it => JSON.stringify([line, it]);

    const group = groups.get(key(stops));
    const reverseGroup = groups.get(key(stops.toReversed()));
    if (group) {
      group.ids.push(id);
    } else if (reverseGroup) {
      reverseGroup.ids.push(id);
      reverseGroup.path = reverseGroup.stops.join(' – ');
    } else {
      groups.set(key(stops), {ids: [id], line, color, stops, path, label});
    }
  });
  return [...groups.values()]
    .toSorted((a, b) => (a.line === null) - (b.line === null) || (a.line ?? a.path).localeCompare(b.line ?? b.path, undefined, {numeric: true}));
}

function readableTextColor(color) {
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color ?? '');
  if (!match) {
    return null;
  }
  const hex = match[1].length === 3 ? [...match[1]].map(it => it + it).join('') : match[1];
  const [red, green, blue] = [0, 2, 4].map(it => parseInt(hex.slice(it, it + 2), 16));
  return (red * 299 + green * 587 + blue * 114) / 1000 > 150 ? '#16233d' : '#ffffff';
}

function createIconButton(icon, label, parent, href) {
  const button = createDomElement(href ? 'a' : 'button', `popup-icon-btn icon-${icon}`, parent);
  if (href) {
    button.href = href;
    button.target = '_blank';
    button.rel = 'noopener noreferrer';
  } else {
    button.type = 'button';
  }
  button.title = label;
  button.setAttribute('aria-label', label);
  return button;
}

function popupContent(feature, abortController, switcherOptions) {
  const bounds = map.getBounds();
  const editor = configuration.editor ?? defaultConfiguration.editor;
  const layerSource = `${feature.source}${feature.sourceLayer ? `-${feature.sourceLayer}` : ''}`;

  const fetchFeatureProperties = (view) => {
    const supportsLocalization = view.localizedFields;
    const language = configuredLanguage();
    const url = new URL(`${location.origin}/api/feature/${feature.source}${feature.sourceLayer ? `/${feature.sourceLayer}` : ''}/${feature.id}`);
    if (supportsLocalization && language) {
      url.searchParams.set('lang', language);
    }
    if (configuration.diagnostics ?? defaultConfiguration.diagnostics) {
      url.searchParams.set('diagnostics', true);
    }

    return fetch(url, {
      signal: abortController.signal,
    }).then(response => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    });
  };

  // Build HTML content dynamically to avoid cross site scripting
  const constructCatalogKey = propertyValue => ({
    // Remove the variable part of the property, and icon position to get the key
    catalogKey: propertyValue && typeof propertyValue === 'string' ? propertyValue.replace(/\{[^}]+}/, '{}').replace(/@([^|]+|$)/g, '') : propertyValue,
    // Capture the variable part as well for display
    keyVariable: propertyValue && typeof propertyValue === 'string'
      ? propertyValue.match(/\{([^}]+)}/)?.[1]
      : null
  });

  const determineDefaultOsmType = (properties, featureContent) => {
    if (properties.osm_type) {
      return properties.osm_type === 'N' ? 'node' : properties.osm_type == 'R' ? 'relation' : 'way';
    } else {
      const featureType = featureContent && featureContent.type || 'point';
      return featureType === 'point' ? 'node' : featureType === 'relation' ? 'relation' : 'way';
    }
  }

  const determineOsmFeatures = (properties, featureContent) => {
    const osmIds = properties.osm_id
      ? (Array.isArray(properties.osm_id) ? properties.osm_id : [String(properties.osm_id)])
      : [];
    const defaultOsmType = determineDefaultOsmType(properties, featureContent);
    const osmTypes = properties.osm_type
      ? (Array.isArray(properties.osm_type) ? properties.osm_type : [String(properties.osm_type)])
      : [];

    return osmIds.map((osm_id, index) => {
      const osmType = osmTypes && osmTypes.length > index
        ? osmTypes[index] === 'N' ? 'node' : osmTypes[index] === 'R' ? 'relation' : 'way'
        : defaultOsmType;

      return {
        id: osm_id,
        type: osmType,
      };
    })
  }

  const formatPropertyValue = (value, format) => {
    if (format && format.map) {
      let sortKey = value => value;
      if (format.map.key.format && format.map.key.format.lookup && features && features[format.map.key.format.lookup]) {
        const catalog = features[format.map.key.format.lookup].features ?? {}
        sortKey = value => (catalog[value] ?? {}).index ?? Number.MAX_SAFE_INTEGER;
      }

      return Object.entries(value)
        .toSorted(([keyA, _a], [keyB, _b]) =>
          naturalSort(sortKey(keyA), sortKey(keyB)))
        .map(([key, value]) =>
          [formatPropertyValue(key, format.map.key.format), formatPropertyValue(value, format.map.value.format)])
    } else {
      return (Array.isArray(value) ? value : [value])
        .map(String)
        .map(stringValue => {
          if (!format) {
            return stringValue;
          } else if (format.template) {
            return format.template.replace('%s', () => stringValue).replace(/%(\.(\d+))?d/, (_1, _2, decimals) => Number(stringValue).toFixed(Number(decimals)));
          } else if (format.lookup) {
            const lookupCatalog = features && features[format.lookup];
            if (!lookupCatalog) {
              console.warn('Lookup catalog', format.lookup, 'not found for feature', feature);
              return stringValue;
            } else {
              const {catalogKey: lookUpCatalogKey, keyVariable: lookUpKeyVariable} = constructCatalogKey(stringValue);
              const lookedUpValue = lookupCatalog.features[lookUpCatalogKey];
              if (!lookedUpValue) {
                console.warn(`Lookup catalog ${format.lookup} did not contain key ${value} (catalog key ${lookUpCatalogKey}${lookUpKeyVariable ? ` with variable ${lookUpKeyVariable}`: ''}) for feature`, feature);
                return stringValue;
              } else {
                return `${lookedUpValue.name}${lookUpKeyVariable ? ` (${lookUpKeyVariable})` : ''}${lookedUpValue.country ? ` ${getFlagEmoji(lookedUpValue.country)}` : ''}`;
              }
            }
          } else if (format.country_prefix) {
            if (stringValue && stringValue.length >= 3 && stringValue[2] == ':') {
              return stringValue.substr(3);
            } else {
              return stringValue;
            }
          } else {
            return stringValue;
          }
        })
        .join(', ');
    }
  }

  const featureCatalog = features && features[layerSource];
  if (!featureCatalog) {
    console.warn(`Feature catalog "${layerSource}" not found for feature`, feature);
    return;
  }

  const featureProperty = featureCatalog.featureProperty || 'feature';
  const colorProperty = featureCatalog.colorProperty || 'color';

  const propertiesFromView = featureCatalog.view;
  const popupContainer = createDomElement('div', 'popup-card');

  const buildSwitcherEl = () => {
    if (!switcherOptions || switcherOptions.total <= 1) {
      return null;
    }
    const switcher = createDomElement('div', 'popup-feature-switcher');
    const prevBtn = createDomElement('button', 'popup-switcher-btn', switcher);
    prevBtn.type = 'button';
    prevBtn.innerText = '‹';
    prevBtn.title = 'Previous overlapping feature';
    prevBtn.setAttribute('aria-label', 'Previous overlapping feature');
    prevBtn.onclick = () => switcherOptions.onTurn(-1);

    const counter = createDomElement('span', 'popup-switcher-count', switcher);
    counter.innerText = `${switcherOptions.index + 1}/${switcherOptions.total}`;
    counter.title = `Feature ${switcherOptions.index + 1} of ${switcherOptions.total} at this location`;

    const nextBtn = createDomElement('button', 'popup-switcher-btn', switcher);
    nextBtn.type = 'button';
    nextBtn.innerText = '›';
    nextBtn.title = 'Next overlapping feature';
    nextBtn.setAttribute('aria-label', 'Next overlapping feature');
    nextBtn.onclick = () => switcherOptions.onTurn(1);

    return switcher;
  };

  // Initial loading state (keeps compact switcher accessible even while loading)
  const loadingHeader = createDomElement('div', 'popup-sticky-header popup-loading-header', popupContainer);
  const loadingTopRow = createDomElement('div', 'popup-top-row', loadingHeader);
  const loadingEyebrow = createDomElement('span', 'popup-category', loadingTopRow);
  loadingEyebrow.innerText = 'Loading…';
  const initialSwitcher = buildSwitcherEl();
  if (initialSwitcher) {
    loadingTopRow.appendChild(initialSwitcher);
  }

  const loadingBody = createDomElement('div', 'loading', popupContainer);
  loadingBody.setAttribute('role', 'status');
  loadingBody.setAttribute('aria-label', 'Loading feature details');

  const loadAndRender = () => {
    const request$ = propertiesFromView
      ? fetchFeatureProperties(propertiesFromView)
      : Promise.resolve({
        properties: feature.properties,
        images: []
      });

    request$
      .then(({properties, images}) => {
        const {catalogKey, keyVariable} = constructCatalogKey(properties[featureProperty]);

        const featureContent = featureCatalog.features && featureCatalog.features[catalogKey];
        if (!featureContent) {
          console.warn(`Could not determine feature description content for feature property "${featureProperty}" with key "${catalogKey}" in catalog "${layerSource}", feature:`, feature);
        }
        // Unique labels
        const labels = [...new Set((featureCatalog.labelProperties || []).map(labelProperty => properties[labelProperty]).filter(it => it))];
        const featureDescription = featureContent ? `${featureContent.name}${keyVariable ? ` (${keyVariable})` : ''}${featureContent.country ? ` ${getFlagEmoji(featureContent.country)}` : ''}` : null;
        const color = properties[colorProperty];

        // Extract subtle metadata folded into the header eyebrow (station subtype, non-present state, primary short ref)
        const stationSubtype = typeof properties.station === 'string' && properties.station
          ? formatRailwayType(properties.station)
          : null;
        const featureState = typeof properties.state === 'string' && properties.state && properties.state !== 'present'
          ? formatRailwayType(properties.state)
          : null;

        const isStation = propertiesFromView?.name === 'railway_text_stations';
        const track = propertiesFromView?.name === 'railway_line_view'
          ? describeRailwayTrack(properties, featureContent?.name, switcherOptions?.trackSegment)
          : null;

        const operation = isStation ? describeOperation(properties) : null;
        const propertyValues = Object.entries(featureCatalog.properties || {})
          .filter(([property]) => !track?.hidden.includes(property))
          // Shown in the header
          .filter(([property]) => !(isStation && ['station', 'state', 'operator', 'network'].includes(property)))
          .filter(([property]) => (properties[property] !== undefined && properties[property] !== null && properties[property] !== '' && properties[property] !== false))
          .map(([property, {name, format, link, paragraph, list, description}]) => {
            const trackSpec = track?.specs[property];
            if (trackSpec) {
              return {
                property,
                title: trackSpec.title,
                value: properties[property],
                body: [[null, trackSpec.text]],
                tooltip: description,
              };
            }

            const value = properties[property] === true
              ? ''
              : formatPropertyValue(properties[property], format);

            const body = Array.isArray(value)
              ? value
              : [[null, value]];

            return {
              property,
              title: name,
              value: properties[property],
              body,
              paragraph,
              list,
              link,
              tooltip: description,
            };
          });

        const osmFeatures = determineOsmFeatures(properties, featureContent);

        popupContainer.replaceChildren();

        // 1. Sticky Compact Header
        const stickyHeader = createDomElement('div', 'popup-sticky-header', popupContainer);
        const topRow = createDomElement('div', 'popup-top-row', stickyHeader);

        const eyebrowWrap = createDomElement('div', 'popup-eyebrow-wrap', topRow);
        const primaryLabelText = track?.title ?? (properties.icon ? properties.icon : labels.join(' • '));

        const eyebrowParts = [];
        if (primaryLabelText && featureDescription) {
          eyebrowParts.push(track?.category || featureDescription);
        }
        if (stationSubtype && eyebrowParts[0] === 'Station') {
          eyebrowParts[0] = `${stationSubtype} station`;
        } else if (stationSubtype && !eyebrowParts[0]?.toLowerCase().includes(stationSubtype.toLowerCase())) {
          eyebrowParts.push(stationSubtype);
        }
        if (eyebrowParts.length > 0) {
          const categoryEl = createDomElement('span', 'popup-category', eyebrowWrap);
          categoryEl.innerText = eyebrowParts.join(' · ');
        }
        if (featureState) {
          const stateBadge = createDomElement('span', `popup-state-badge state-${String(properties.state).toLowerCase()}`, eyebrowWrap);
          stateBadge.innerText = featureState;
        }

        const switcherEl = buildSwitcherEl();
        if (switcherEl) {
          topRow.appendChild(switcherEl);
        }

        const titleRow = createDomElement('div', 'popup-title-row', stickyHeader);
        const titleEl = createDomElement('h3', 'popup-title', titleRow);
        if (color && (!primaryLabelText || !properties.icon)) {
          const itemColor = createDomElement('span', 'color-marker', titleEl);
          itemColor.style.backgroundColor = color;
        }
        const titleSpan = createDomElement('span', undefined, titleEl);
        if (properties.icon && properties.railway) {
          titleSpan.title = properties.railway;
        }
        titleSpan.innerText = primaryLabelText || featureDescription || 'Railway feature';

        if (track?.badge) {
          const refBadge = createDomElement('span', 'popup-title-ref', titleRow);
          refBadge.innerText = track.badge;
          refBadge.title = 'Line number';
        }
        if (operation) {
          createDomElement('div', 'popup-subtitle', stickyHeader).innerText = operation;
        }

        // 2. Scrollable Body (Photo, 2-Column Specs, Paragraphs, Routes/Diagnostics)
        const scrollBody = createDomElement('div', 'popup-scroll-body', popupContainer);

        if (switcherOptions?.overlapping) {
          const {count, onZoomIn} = switcherOptions.overlapping;
          const hint = createDomElement('div', 'popup-overlap-hint', scrollBody);
          const hintText = createDomElement('span', undefined, hint);
          hintText.innerText = `${count} tracks overlap here`;
          const zoomButton = createDomElement('button', 'btn btn-outline-secondary btn-sm', hint);
          zoomButton.type = 'button';
          zoomButton.innerText = 'Zoom in';
          zoomButton.onclick = onZoomIn;
        }

        // Compact Hero Photo
        if ((images && images.length > 0) || properties.image) {
          const popupImageContainer = createDomElement('div', 'popup-image-wrapper', scrollBody);

          (images ?? []).forEach(image => {
            const popupImageLink = createDomElement('a', 'popup-image-link', popupImageContainer);
            popupImageLink.target = '_blank';
            popupImageLink.rel = 'noopener noreferrer';

            const popupImage = createDomElement('img', 'popup-image', popupImageLink);
            if (!image.width || !image.height) {
              popupImage.style.display = 'none';
              popupImage.onload = () => { popupImage.style.display = 'block'; };
            }

            popupImage.src = image.thumbnail_url;
            popupImage.title = image.description || '';
            popupImage.alt = image.description || featureDescription || 'Feature photo';

            popupImageLink.href = image.view_url;
            popupImageLink.title = image.description || 'Open full photo';

            if (image.license || image.attribution) {
              const popupImageAttribution = createDomElement('div', 'popup-image-attribution collapsed', popupImageContainer);
              const popupImageAttributionCopyright = createDomElement('button', 'popup-image-attribution-copyright', popupImageAttribution);
              popupImageAttributionCopyright.type = 'button';
              popupImageAttributionCopyright.innerText = '©';
              popupImageAttributionCopyright.title = 'Show image license and attribution';
              popupImageAttributionCopyright.setAttribute('aria-label', 'Toggle image license and attribution');
              popupImageAttributionCopyright.setAttribute('aria-expanded', 'false');
              popupImageAttributionCopyright.onclick = e => {
                e.preventDefault();
                e.stopPropagation();
                const isCollapsed = popupImageAttribution.classList.toggle('collapsed');
                popupImageAttributionCopyright.setAttribute('aria-expanded', String(!isCollapsed));
              };

              if (image.license) {
                const popupImageAttributionLicense = createDomElement(image.license_url ? 'a' : 'span', 'hide-collapsed', popupImageAttribution);
                if (image.license_url) {
                  popupImageAttributionLicense.href = image.license_url;
                  popupImageAttributionLicense.target = '_blank';
                  popupImageAttributionLicense.rel = 'noopener noreferrer';
                }
                popupImageAttributionLicense.innerText = image.license;
              }
              if (image.attribution) {
                const popupImageAttributionAttribution = createDomElement('span', 'hide-collapsed', popupImageAttribution);
                popupImageAttributionAttribution.innerText = image.attribution;
              }
            }
          });

          if (properties.image) {
            const popupImageLink = createDomElement('a', 'popup-image-link', popupImageContainer);
            popupImageLink.href = properties.image;
            popupImageLink.target = '_blank';
            popupImageLink.rel = 'noopener noreferrer';
            popupImageLink.title = `Image: ${properties.image}`;

            const popupImage = createDomElement('img', 'popup-image', popupImageLink);
            popupImage.src = properties.image;
            popupImage.title = properties.image;
            popupImage.alt = `Image: ${properties.image}`;
            popupImage.style.display = 'none';
            popupImage.onload = () => { popupImage.style.display = 'block'; };
          }
        }

        // Flatten scalar & map properties into clean 2-column spec items
        const specItems = [];
        propertyValues
          .filter(it => !it.paragraph && !it.list)
          .forEach(({property, title, body, value, link, tooltip}) => {
            if (property === 'state' || property === 'station') {
              return;
            }
            const nonEmptyPairs = body.filter(([_, v]) => v);
            if (nonEmptyPairs.length === 0 && value === true) {
              specItems.push({ property, label: title, text: 'Yes', link: null, rawValue: value, tooltip, mono: false });
              return;
            }
            if (nonEmptyPairs.length === 0) {
              return;
            }
            const isMapEntries = nonEmptyPairs.every(([k]) => Boolean(k));
            if (isMapEntries) {
              nonEmptyPairs.forEach(([k, v]) => {
                const cleanLabel = referenceDescriptions[k] ?? String(k);
                specItems.push({
                  property,
                  label: cleanLabel,
                  text: String(v),
                  link: null,
                  rawValue: v,
                  tooltip,
                  mono: property === 'references',
                });
              });
            } else {
              const joined = nonEmptyPairs.map(([k, v]) => k ? `${k} ${v}` : String(v)).join(' • ');
              specItems.push({
                property,
                label: title,
                text: /^[a-z][a-z_ ]*$/.test(joined) ? formatRailwayType(joined) : joined,
                link,
                rawValue: value,
                tooltip,
                mono: ['wikidata', 'ref', 'position', 'track_ref'].includes(property),
              });
            }
          });

        const detailItems = specItems.filter(({property}) => popupDetailProperties.includes(property));
        const mainItems = specItems.filter(it => !detailItems.includes(it));

        // Show for example a shelter, bench and lighting together, instead of a "Yes" for each of them
        const presentItems = mainItems.filter(({text, tooltip}) => text === 'Yes' && !tooltip);
        if (presentItems.length > 1) {
          mainItems.splice(0, mainItems.length, ...mainItems.filter(it => !presentItems.includes(it)), {
            label: 'Features',
            text: presentItems.map(({label}) => label).join(', '),
          });
        }

        const renderSpecItems = (items, container) => {
          const specGrid = createDomElement('dl', 'popup-spec-grid', container);
          const popupChipNote = createDomElement('div', 'popup-tooltip-note d-none', container);
          popupChipNote.setAttribute('role', 'note');
          let activeTooltipBtn = null;

          items.forEach(({label, text, link, rawValue, tooltip, mono}) => {
            const isWide = text.length > 20 || label.length > 24;
            const cell = createDomElement('div', `popup-spec-cell${isWide ? ' popup-spec-wide' : ''}`, specGrid);
            if (tooltip) {
              cell.title = tooltip;
              cell.dataset.hasTooltip = 'true';
            }

            const dt = createDomElement('dt', 'popup-spec-label', cell);
            const labelSpan = createDomElement('span', undefined, dt);
            labelSpan.innerText = label;

            if (tooltip) {
              const infoBtn = createDomElement('button', 'popup-inline-info-btn', dt);
              infoBtn.type = 'button';
              infoBtn.setAttribute('aria-label', `Details about ${label}`);
              infoBtn.setAttribute('aria-expanded', 'false');
              infoBtn.innerText = '?';
              const toggleSpecNote = () => {
                const isSame = activeTooltipBtn === infoBtn;
                if (activeTooltipBtn) {
                  activeTooltipBtn.setAttribute('aria-expanded', 'false');
                  activeTooltipBtn.closest('.popup-spec-cell')?.classList.remove('tooltip-open');
                }
                if (isSame) {
                  activeTooltipBtn = null;
                  popupChipNote.classList.add('d-none');
                  popupChipNote.innerText = '';
                } else {
                  activeTooltipBtn = infoBtn;
                  infoBtn.setAttribute('aria-expanded', 'true');
                  cell.classList.add('tooltip-open');
                  popupChipNote.innerText = `${label}: ${tooltip}`;
                  popupChipNote.classList.remove('d-none');
                }
              };
              infoBtn.onclick = e => {
                e.stopPropagation();
                toggleSpecNote();
              };
              cell.onclick = e => {
                if (e.target.closest('a, button')) {
                  return;
                }
                toggleSpecNote();
              };
            }

            const dd = createDomElement('dd', `popup-spec-value${mono ? ' popup-spec-mono' : ''}`, cell);
            if (link) {
              const linkEl = createDomElement('a', undefined, dd);
              linkEl.href = link.replace('%s', () => encodeURIComponent(String(rawValue)));
              linkEl.target = '_blank';
              linkEl.rel = 'noopener noreferrer';
              linkEl.innerText = text;
            } else {
              dd.innerText = text;
            }
          });
        };

        if (mainItems.length > 0) {
          renderSpecItems(mainItems, scrollBody);
        }

        // Paragraph properties
        if (propertyValues.some(it => it.paragraph)) {
          const popupValuesContainer = createDomElement('div', 'popup-paragraphs', scrollBody);
          propertyValues
            .filter(it => it.paragraph)
            .forEach(({title, body}) => {
              const popupParagraph = createDomElement('p', undefined, popupValuesContainer);

              const popupValueTitle = createDomElement('span', 'fw-bold', popupParagraph);
              popupValueTitle.innerText = `${title}: `;

              let first = true;
              body.forEach(([key, value]) => {
                if (value) {
                  if (first) {
                    first = false;
                  } else {
                    const sep = createDomElement('span', undefined, popupParagraph);
                    sep.innerText = ' • ';
                  }

                  if (key) {
                    const popupValueKey = createDomElement('span', 'fw-bold', popupParagraph);
                    popupValueKey.innerText = `${key} `;
                  }
                  const popupValueBody = createDomElement('span', undefined, popupParagraph);
                  appendTextWithLinks(popupValueBody, String(value));
                }
              });
            });
        }

        const renderRoutes = (routes, container) => routes.forEach(({ids, line, color, path, label}, index) => {
          const row = createDomElement('button', 'popup-list-row', createDomElement('li', undefined, container));
          row.type = 'button';
          row.dataset.routeIds = JSON.stringify(ids);
          row.title = `Highlight on map: ${label}`;
          const isActive = () => ids.includes(String(routeControl.activeRouteId));
          row.classList.toggle('active-route', isActive());
          row.setAttribute('aria-pressed', String(isActive()));
          row.onclick = () => {
            if (isActive()) {
              routeControl.clearRoute();
            } else {
              routeControl.showRoute(ids[0], label);
            }
          };

          const lineEl = createDomElement('span', `popup-route-line${line ? '' : ' unnamed'}${line && line === routes[index - 1]?.line ? ' repeated' : ''}`, row);
          lineEl.innerText = line ?? '';
          const textColor = readableTextColor(color);
          if (textColor) {
            lineEl.style.backgroundColor = color;
            lineEl.style.color = textColor;
          }
          createDomElement('span', 'popup-route-path', row).innerText = path;
        });

        // List properties (e.g., Routes, Diagnostics)
        if (propertyValues.some(it => it.list)) {
          propertyValues
            .filter(it => it.list)
            .forEach(({title, value, list}) => {
              const section = createDomElement('div', 'popup-list-section', scrollBody);
              const headerRow = createDomElement('div', 'popup-list-header-row', section);
              const popupListHeader = createDomElement('span', 'popup-list-header', headerRow);
              popupListHeader.innerText = title;

              const popupList = createDomElement('ul', 'popup-content-list', section);
              if (list.routeIdProperty) {
                renderRoutes(groupRoutes(value, list), popupList);
                return;
              }

              const countPill = createDomElement('span', 'popup-list-count', headerRow);
              countPill.innerText = String(value.length);

              value.forEach(group => {
                const color = list.colorProperty && group[list.colorProperty];
                const label = typeof group[list.labelProperty] === 'string'
                  ? group[list.labelProperty].replace(/\s*=>\s*/g, ' → ')
                  : group[list.labelProperty];
                const description = list.descriptionProperty && group[list.descriptionProperty];
                const rowEl = createDomElement(
                  description ? 'button' : 'div',
                  `popup-list-row${description ? ' link-description' : ''}`,
                  popupListItem
                );

                let descriptionPanel = null;
                if (description) {
                  descriptionPanel = createDomElement('div', 'popup-list-description d-none', popupListItem);
                  descriptionPanel.innerText = description;
                }

                if (description) {
                  rowEl.type = 'button';
                  rowEl.title = description;
                  rowEl.setAttribute('aria-expanded', 'false');
                  rowEl.onclick = () => {
                    const isOpen = !descriptionPanel.classList.toggle('d-none');
                    rowEl.setAttribute('aria-expanded', String(isOpen));
                    rowEl.classList.toggle('description-open', isOpen);
                  };
                }

                if (color) {
                  const itemColor = createDomElement('span', 'color-marker', rowEl);
                  itemColor.style.backgroundColor = color;
                }
                if (label) {
                  const itemLabel = createDomElement('span', 'item-label', rowEl);
                  itemLabel.innerText = String(label);
                }
                if (description) {
                  const descriptionIcon = createDomElement('span', 'item-tooltip', rowEl);
                  descriptionIcon.setAttribute('aria-hidden', 'true');
                }
              });
            });
        }

        // 3. Footer: codes and links on request, and the actions
        const createOsmActions = ({id, type}, container) => {
          const link = template => template.replace('{osm_type}', type).replace('{osm_id}', id).replace('{date}', String(selectedDate));
          const site = featureCatalog.featureLinks.view.includes('openstreetmap') ? 'OpenStreetMap' : 'OpenHistoricalMap';
          createIconButton('view', `View on ${site}`, container, link(featureCatalog.featureLinks.view));
          if (editor === 'josm') {
            createIconButton('edit', 'Edit in JOSM', container)
              .onclick = () => openJOSM(`http://localhost:8111/load_and_zoom?left=${bounds.getWest()}&right=${bounds.getEast()}&top=${bounds.getNorth()}&bottom=${bounds.getSouth()}`, type, id);
          } else {
            createIconButton('edit', `Edit on ${site}`, container, link(featureCatalog.featureLinks.edit));
          }
        };

        if (detailItems.length > 0 || osmFeatures.length > 0) {
          const details = createDomElement('div', 'popup-details', scrollBody);
          details.id = 'popup-details';
          if (detailItems.length > 0) {
            renderSpecItems(detailItems, details);
          }
          osmFeatures.forEach(osmFeature => {
            const {id, type} = osmFeature;
            const row = createDomElement('div', 'popup-osm-row', details);
            const osmIdBtn = createDomElement('button', 'popup-osm-id', row);
            osmIdBtn.type = 'button';
            osmIdBtn.title = `Copy the ID of this ${type}`;
            osmIdBtn.innerText = `${formatRailwayType(type)} ${id}`;
            osmIdBtn.onclick = () => {
              navigator.clipboard?.writeText(`${type}/${id}`)
                .then(() => showToast(`Copied ${type}/${id}`))
                .catch(() => {});
            };
            if (osmFeatures.length > 1) {
              createOsmActions(osmFeature, createDomElement('div', 'popup-actions', row));
            }
          });

          const footer = createDomElement('div', 'popup-footer', popupContainer);
          const detailsBtn = createDomElement('button', 'popup-details-btn', footer);
          detailsBtn.type = 'button';
          detailsBtn.innerText = 'Details';
          detailsBtn.setAttribute('aria-controls', details.id);
          const actions = createDomElement('div', 'popup-actions', footer);
          if (osmFeatures.length > 0) {
            createOsmActions(osmFeatures[0], actions);
          }
          const syncDetails = () => {
            details.hidden = !popupDetailsOpen;
            // The details have the actions for every feature
            actions.hidden = popupDetailsOpen && osmFeatures.length > 1;
            detailsBtn.setAttribute('aria-expanded', String(popupDetailsOpen));
          };
          detailsBtn.onclick = () => {
            popupDetailsOpen = !popupDetailsOpen;
            syncDetails();
            if (popupDetailsOpen) {
              details.scrollIntoView({block: 'nearest'});
            }
          };
          syncDetails();

        }
      })
      .catch(err => {
        if (!abortController.signal.aborted) {
          console.error('Error while fetching popup feature properties', err);
          removeDomElement(loadingBody);
          const errorEl = createDomElement('div', 'popup-error', popupContainer);
          const msg = createDomElement('div', 'mb-2', errorEl);
          msg.innerText = 'Could not load feature details.';
          const retryBtn = createDomElement('button', 'btn btn-sm btn-outline-secondary', errorEl);
          retryBtn.type = 'button';
          retryBtn.innerText = 'Retry';
          retryBtn.onclick = () => {
            removeDomElement(errorEl);
            popupContainer.appendChild(loadingBody);
            loadAndRender();
          };
        }
      });
  };

  loadAndRender();

  return popupContainer;
}

map.on('move', () => backgroundMap.jumpTo({ center: map.getCenter(), zoom: map.getZoom(), bearing: map.getBearing(), pitch: map.getPitch() }));
map.on('moveend', () => updateConfiguration('view', {center: map.getCenter(), zoom: map.getZoom(), bearing: map.getBearing(), pitch: map.getPitch()}));
map.on('rotate', () => onMapRotate(map.getBearing()));
map.on('pitch', () => onMapPitch(map.getPitch()));
map.setMissingStyleImageResolver(async ids => await generateImage([map, legendControl.legendMap], ids));

// Keep low-zoom track underlay visible across the z=7 source boundary until high-zoom tiles finish loading
let lowZoomTracksVisible = initialZoom < 7;
function syncLowZoomTrackHandoff(allowHide = false) {
  const z = map.getZoom();
  let wantLow = lowZoomTracksVisible;
  if (z < 7) {
    wantLow = true;
  } else if (allowHide && lowZoomTracksVisible && map.isStyleLoaded() && map.getSource('high') && map.isSourceLoaded('high')) {
    wantLow = false;
  }
  if (wantLow !== lowZoomTracksVisible) {
    lowZoomTracksVisible = wantLow;
    updateGlobalMapState({ showLowZoomTracks: wantLow });
  }
}
map.on('zoom', () => syncLowZoomTrackHandoff(false));
map.on('sourcedata', event => {
  if (event.sourceId === 'high' && event.tile && event.isSourceLoaded) {
    syncLowZoomTrackHandoff(true);
  }
});
map.on('idle', () => syncLowZoomTrackHandoff(true));

// Support Safari / iPadOS external trackpad pinch-to-zoom (WebKit emits gesture* events
// that MapLibre does not listen to, causing Safari to zoom the webpage instead of the map).
(() => {
  const mapEl = map.getContainer();
  let activeTouchCount = 0;
  let lastCtrlWheelTime = 0;
  let gestureStartZoom = null;
  let gestureAnchor = null;

  mapEl.addEventListener('touchstart', event => {
    activeTouchCount = event.touches.length;
  }, { passive: true });

  mapEl.addEventListener('touchend', event => {
    activeTouchCount = event.touches.length;
  }, { passive: true });

  mapEl.addEventListener('touchcancel', () => {
    activeTouchCount = 0;
  }, { passive: true });

  mapEl.addEventListener('wheel', event => {
    if (event.ctrlKey) {
      lastCtrlWheelTime = Date.now();
    }
  }, { passive: true, capture: true });

  mapEl.addEventListener('gesturestart', event => {
    event.preventDefault();
    if (activeTouchCount > 0 || (Date.now() - lastCtrlWheelTime) < 80) {
      gestureStartZoom = null;
      return;
    }
    gestureStartZoom = map.getZoom();
    const rect = mapEl.getBoundingClientRect();
    const point = typeof event.clientX === 'number' && typeof event.clientY === 'number'
      ? [event.clientX - rect.left, event.clientY - rect.top]
      : [rect.width / 2, rect.height / 2];
    gestureAnchor = map.unproject(point);
  }, { passive: false });

  mapEl.addEventListener('gesturechange', event => {
    event.preventDefault();
    if (
      gestureStartZoom === null ||
      activeTouchCount > 0 ||
      (Date.now() - lastCtrlWheelTime) < 80 ||
      !event.scale ||
      event.scale <= 0
    ) {
      return;
    }
    const nextZoom = clamp(gestureStartZoom + Math.log2(event.scale), globalMinZoom, globalMaxZoom);
    map.easeTo({
      zoom: nextZoom,
      around: gestureAnchor,
      duration: 0,
    });
  }, { passive: false });

  mapEl.addEventListener('gestureend', event => {
    event.preventDefault();
    gestureStartZoom = null;
    gestureAnchor = null;
  }, { passive: false });
})();

function updateGlobalMapState(changes) {
  // Not `map.isStyleLoaded()`, which is also false while tiles are loading
  if (map.style?._loaded) {
    map.style._setGlobalStateValues(changes);
    map._update(true);
  } else {
    map.once('style.load', () => updateGlobalMapState(changes));
  }
}

function formatTimespan(timespan) {
  if (timespan < 60 * 1000) {
    return '< 1 minute'
  } else if (timespan < 1.5 * 60 * 1000) {
    return '1 minute'
  } else if (timespan < 60 * 60 * 1000) {
    return `${Math.floor(timespan / (60 * 1000))} minutes`
  } else if (timespan < 1.5 * 60 * 60 * 1000) {
    return '1 hour'
  } else if (timespan < 24 * 60 * 60 * 1000) {
    return `${Math.floor(timespan / (60 * 60 * 1000))} hours`
  } else if (timespan < 1.5 * 24 * 60 * 60 * 1000) {
    return '1 day'
  } else {
    return `${Math.floor(timespan / (24 * 60 * 60 * 1000))} days`
  }
}

fetch(`${origin}/api/replication_timestamp`)
  .then(response => response.json())
  .then(source => {
    if (aboutDataFreshness && source.import_timestamp && source.replication_timestamp) {
      const importTimestamp = new Date(source.import_timestamp);
      const replicationTimestamp = new Date(source.replication_timestamp);

      const importTimespan = new Date().getTime() - importTimestamp.getTime();
      const replicationTimespan = new Date().getTime() - replicationTimestamp.getTime();

      aboutDataFreshness.replaceChildren();
      aboutDataFreshness.appendChild(document.createTextNode('Data imported '));
      const importAbbr = createDomElement('abbr', undefined, aboutDataFreshness);
      importAbbr.title = importTimestamp.toISOString();
      importAbbr.innerText = `${formatTimespan(importTimespan)} ago`;
      aboutDataFreshness.appendChild(document.createTextNode(' · updated '));
      const replAbbr = createDomElement('abbr', undefined, aboutDataFreshness);
      replAbbr.title = replicationTimestamp.toISOString();
      replAbbr.innerText = `${formatTimespan(replicationTimespan)} ago`;
    } else if (aboutDataFreshness) {
      aboutDataFreshness.classList.add('d-none');
    }
  })
  .catch(error => {
    if (aboutDataFreshness) {
      aboutDataFreshness.classList.add('d-none');
    }
    console.error('Error while fetching tile metadata', error);
  });

let hoveredFeature = null
let hoverRafId = null
let pendingHoverPoint = null
map.on('mousemove', event => {
  if (map.isMoving()) {
    return;
  }
  pendingHoverPoint = event.point;
  if (hoverRafId !== null) {
    return;
  }
  hoverRafId = requestAnimationFrame(() => {
    hoverRafId = null;
    if (!pendingHoverPoint || map.isMoving()) {
      return;
    }
    const features = map.queryRenderedFeatures(pendingHoverPoint);
    if (features.length > 0) {
      map.getCanvas().style.cursor = 'pointer';

      const feature = features[0];
      if (hoveredFeature && hoveredFeature.id !== feature.id) {
        map.setFeatureState(hoveredFeature, {hover: false});
        hoveredFeature = null;
      }

      if (feature.id && !(hoveredFeature && hoveredFeature.id === feature.id)) {
        hoveredFeature = {source: feature.source, sourceLayer: feature.sourceLayer, id: feature.id}
        map.setFeatureState(hoveredFeature, {hover: true});
      }
    } else {
      map.getCanvas().style.cursor = '';

      if (hoveredFeature) {
        map.setFeatureState(hoveredFeature, {hover: false});
        hoveredFeature = null;
      }
    }
  });
});

map.on('mouseout', () => {
  pendingHoverPoint = null;
  if (hoveredFeature) {
    map.setFeatureState(hoveredFeature, {hover: false});
    hoveredFeature = null;
  }
});

function closestPointOnLine(point, line) {
  const lngLatPoint = maplibregl.LngLat.convert(point)
  let {closest0, closest1} = line.map(maplibregl.LngLat.convert).reduce((acc, cur) => {
    const d = lngLatPoint.distanceTo(cur)
    if (acc.closest0 == null || d < lngLatPoint.distanceTo(acc.closest0)) {
      return {closest0: cur, closest1: acc.closest0}
    } else if (acc.closest1 == null || d < lngLatPoint.distanceTo(acc.closest1)) {
      return {closest0: acc.closest0, closest1: cur}
    } else {
      return acc;
    }
  }, {closest0: null, closest1: null});

  closest0 = closest0.toArray()
  closest1 = closest1.toArray()
  point = lngLatPoint.toArray()

  if (closest0 == null && closest1 == null) {
    return null;
  } else if (closest1 == null) {
    return closest0;
  } else {
    // project point onto line between closest0 and closest1
    const abx = closest1[0] - closest0[0]
    const aby = closest1[1] - closest0[1]
    const acx = point[0] - closest0[0]
    const acy = point[1] - closest0[1]
    const coeff = (abx * acx + aby * acy) / (abx * abx + aby * aby)
    return [closest0[0] + abx * coeff, closest0[1] + aby * coeff]
  }
}

let popup = null;

const isRailwayTrack = feature =>
  features?.[`${feature.source}${feature.sourceLayer ? `-${feature.sourceLayer}` : ''}`]?.view?.name === 'railway_line_view'
    && ['LineString', 'MultiLineString'].includes(feature.geometry.type);

// Highlight on the map which track the popup describes
let selectedTrack = null;
let selectedTrackGeometry = '[]';

function updateTrackHighlight() {
  const source = map.getSource('selection');
  if (!source) {
    return;
  }
  // The geometry in the tiles depends on the zoom level and on which tiles are loaded
  const geometries = selectedTrack
    ? map.querySourceFeatures(selectedTrack.source, {
      sourceLayer: selectedTrack.sourceLayer,
      filter: ['==', ['get', 'id'], selectedTrack.id],
    }).map(({geometry}) => geometry)
    : [];

  // Updating the data makes the map idle again, only do so for changes
  const serialized = JSON.stringify(geometries);
  if (serialized !== selectedTrackGeometry) {
    selectedTrackGeometry = serialized;
    source.setData({
      type: 'FeatureCollection',
      features: geometries.map(geometry => ({type: 'Feature', properties: {}, geometry})),
    });
  }
}

function selectTrack(feature) {
  selectedTrack = feature;
  updateTrackHighlight();
}

map.on('idle', () => {
  if (selectedTrack) {
    updateTrackHighlight();
  }
});

// Point on the drawn track closest to a point on the screen
function closestScreenPoint(feature, point) {
  const {type, coordinates} = feature.geometry;
  let closest = null;
  (type === 'LineString' ? [coordinates] : coordinates).forEach(line => {
    const points = line.map(coordinate => map.project(coordinate));
    for (let i = 0; i < points.length - 1; i++) {
      const [a, b] = [points[i], points[i + 1]];
      const [dx, dy] = [b.x - a.x, b.y - a.y];
      const length = dx * dx + dy * dy;
      const t = length > 0 ? clamp(((point.x - a.x) * dx + (point.y - a.y) * dy) / length, 0, 1) : 0;
      const [x, y] = [a.x + t * dx, a.y + t * dy];
      const distance = Math.hypot(point.x - x, point.y - y);
      if (!closest || distance < closest.distance) {
        closest = {x, y, distance, segment: [line[i], line[i + 1]]};
      }
    }
  });
  return closest;
}

// Tracks that are drawn (almost) on top of each other at the current zoom level
function overlappingTracks(track, lngLat) {
  const maxDistance = 5;
  const point = closestScreenPoint(track, map.project(lngLat));
  if (!point) {
    return null;
  }

  // Also find tracks that were just missed by the click. A track is rendered in several layers and tiles.
  const trackDistances = new Map();
  map.queryRenderedFeatures([
    [point.x - maxDistance, point.y - maxDistance],
    [point.x + maxDistance, point.y + maxDistance],
  ])
    .filter(other => isRailwayTrack(other) && other.id !== track.id)
    .forEach(other => {
      const distance = closestScreenPoint(other, point)?.distance ?? Infinity;
      trackDistances.set(other.id, Math.min(distance, trackDistances.get(other.id) ?? Infinity));
    });
  // Consecutive pieces of one track touch each other, zooming in does not separate those
  const distances = [...trackDistances.values()]
    .filter(distance => distance > 0.2 && distance < maxDistance);
  if (distances.length === 0) {
    return null;
  }

  // OpenStreetMap has no background tiles beyond this zoom level
  const zoom = Math.min(map.getZoom() + Math.log2(8 / Math.min(...distances)), 18);
  return zoom - map.getZoom() > 0.25 ? {count: distances.length + 1, zoom} : null;
}

// Shows the next (1) or previous (-1) page of the open popup, null if it has a single page
let turnPopupPage = null;

// Swipe sideways on a touch pad, or scroll sideways with a mouse, to turn the page of a popup.
// The state outlives the popup, because every page is a new popup.
(() => {
  const turnDistance = 50;
  const gesturePause = 150;
  let lastTime = -Infinity;
  let lastSpeed = 0;
  let travel = 0;
  let turnedAt = null;
  let turnPosition = null;

  map.getContainer().addEventListener('wheel', event => {
    // Pinch gestures are reported with the control key
    if (event.ctrlKey) {
      return;
    }
    const unit = event.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? 1 : 16;
    // Browsers merge scroll events when they are busy, so the distance of one event says little about the speed
    const elapsed = event.timeStamp - lastTime;
    const speed = Math.abs(event.deltaX) * unit / Math.max(elapsed, 8);
    const sideways = Math.abs(event.deltaX) > Math.abs(event.deltaY);

    const startsAgain = elapsed > gesturePause
      // Another swipe while the previous one is still coasting
      || (turnedAt !== null && event.timeStamp - turnedAt > 300 && speed > 0.8 && speed > lastSpeed * 2);
    lastTime = event.timeStamp;
    lastSpeed = startsAgain ? speed : (lastSpeed + speed) / 2;
    if (startsAgain) {
      travel = 0;
      turnedAt = null;
    }

    // One swipe turns one page. The rest of it must not reach the map, the new popup can be in another place.
    if (turnedAt !== null && Math.abs(event.deltaY) <= Math.abs(event.deltaX)) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    // The next page can open away from the pointer, keep turning pages until the pointer moves
    const unmoved = popup && turnPosition
      && Math.hypot(event.clientX - turnPosition.x, event.clientY - turnPosition.y) < 4;
    if (!sideways || !(unmoved || event.target.closest?.('.maplibregl-popup'))) {
      return;
    }
    // Browsers go back in the history on a sideways swipe
    event.preventDefault();
    travel += event.deltaX * unit;
    if (turnPopupPage && Math.abs(travel) >= turnDistance) {
      turnedAt = event.timeStamp;
      turnPosition = {x: event.clientX, y: event.clientY};
      turnPopupPage(Math.sign(travel));
    }
  }, { passive: false, capture: true });
})();

// Drag a popup sideways on a touch screen to turn its page
function enablePopupSwipe(element, card) {
  const dragStart = 8;
  let start = null;
  let dragging = false;

  const stop = () => {
    start = null;
    dragging = false;
    card.classList.remove('dragging');
    card.style.removeProperty('transform');
  };

  element.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') {
      return;
    }
    stop();
    if (event.isPrimary) {
      start = {x: event.clientX, y: event.clientY, time: event.timeStamp};
    }
  });
  element.addEventListener('pointermove', event => {
    if (!start || !event.isPrimary) {
      return;
    }
    const dx = event.clientX - start.x;
    if (!dragging && Math.abs(dx) > dragStart && Math.abs(dx) > Math.abs(event.clientY - start.y)) {
      dragging = true;
      card.classList.add('dragging');
    }
    if (dragging) {
      card.style.transform = `translateX(${dx}px)`;
    }
  });
  element.addEventListener('pointerup', event => {
    if (!start || !event.isPrimary) {
      return;
    }
    const dx = event.clientX - start.x;
    const speed = Math.abs(dx) / Math.max(event.timeStamp - start.time, 1);
    const turn = dragging && (Math.abs(dx) > 70 || (Math.abs(dx) > 25 && speed > 0.3));
    stop();
    if (turn) {
      turnPopupPage?.(dx < 0 ? 1 : -1);
    }
  });
  // The browser takes over for vertical scrolling
  element.addEventListener('pointercancel', stop);
}

// Where the open popup is, to show its next page in the same place without moving the map
function popupPlacement(openedPopup) {
  const element = openedPopup.getElement();
  const box = element.querySelector('.maplibregl-popup-content');
  const rect = box.getBoundingClientRect();
  const bounds = mapContainer.getBoundingClientRect();
  const anchor = [...element.classList]
    .find(name => name.startsWith('maplibregl-popup-anchor-'))
    ?.replace('maplibregl-popup-anchor-', '');

  const roomAbove = rect.bottom - bounds.top - popupMargins().top;
  const roomBelow = bounds.bottom - popupMargins().bottom - rect.top;
  const room = anchor?.startsWith('top')
    ? roomBelow
    : anchor?.startsWith('bottom')
      ? roomAbove
      // Grows in both directions
      : 2 * Math.min(roomAbove, roomBelow) - rect.height;

  return {lngLat: openedPopup.getLngLat(), anchor, height: rect.height, maxHeight: Math.max(room, rect.height)};
}

// Space for the controls around the map
const popupMargins = () => ({top: isMobileViewport() ? 108 : 66, bottom: 56});

function openFeaturePopup(clickedFeatures, selectedIndex, clickLngLat, turned = null) {
  const feature = clickedFeatures[selectedIndex];
  if (!feature) {
    return;
  }

  const coordinates = turned
    ? turned.lngLat
    : feature.geometry.type === 'Point'
      ? feature.geometry.coordinates.slice()
      : feature.geometry.type === 'LineString'
        ? closestPointOnLine(clickLngLat, feature.geometry.coordinates)
        : clickLngLat;

  const iconHeight = 20;
  const iconWidth = 10;
  const popupOffsets = {
    'top': [0, iconHeight],
    'top-left': [iconWidth, iconHeight],
    'top-right': [-iconWidth, iconHeight],
    'bottom': [0, -iconHeight],
    'bottom-left': [iconWidth, -iconHeight],
    'bottom-right': [-iconWidth, -iconHeight],
    'left': [iconWidth, 0],
    'right': [-iconWidth, 0]
  };

  if (popup) {
    popup.remove();
  }

  const overlapping = isRailwayTrack(feature) ? overlappingTracks(feature, clickLngLat) : null;
  const abortController = new AbortController();
  const pageCount = clickedFeatures.length;
  const turnPage = direction => openFeaturePopup(
    clickedFeatures,
    (selectedIndex + direction + pageCount) % pageCount,
    clickLngLat,
    {direction, ...popupPlacement(popup)},
  );
  const content = popupContent(feature, abortController, {
    trackSegment: isRailwayTrack(feature) ? closestScreenPoint(feature, map.project(clickLngLat))?.segment : null,
    overlapping: overlapping && {
      count: overlapping.count,
      onZoomIn: () => {
        const currentPopup = popup;
        map.once('moveend', () => {
          if (popup === currentPopup) {
            openFeaturePopup(clickedFeatures, selectedIndex, clickLngLat);
          }
        });
        map.easeTo({center: clickLngLat, zoom: overlapping.zoom});
      },
    },
    index: selectedIndex,
    total: pageCount,
    onTurn: turnPage,
  });
  if (!content) {
    return;
  }

  // There is no room for the popup next to the feature on small screens, always open it above or below
  const anchor = turned
    ? turned.anchor
    : !isMobileViewport()
      ? undefined
      : map.project(coordinates).y < mapContainer.clientHeight / 2 ? 'top' : 'bottom';
  const openedPopup = new maplibregl.Popup({offset: popupOffsets, anchor})
    .setLngLat(coordinates)
    .setDOMContent(content)
    .addTo(map);
  popup = openedPopup;
  if (pageCount > 1) {
    turnPopupPage = turnPage;
    enablePopupSwipe(openedPopup.getElement(), content);
  }
  if (turned) {
    content.classList.add(turned.direction > 0 ? 'from-next' : 'from-previous');
    content.style.setProperty('--popup-page-height', `${turned.height}px`);
    const box = content.parentElement;
    box.style.maxHeight = `${Math.min(turned.maxHeight, parseFloat(getComputedStyle(box).maxHeight) || Infinity)}px`;
  }
  selectTrack(isRailwayTrack(feature) ? feature : null);

  // Keep the popup fully inside the visible viewport as async content & images load
  let panRafId = null;
  const ensurePopupInView = () => {
    if (popup !== openedPopup) {
      return;
    }
    openedPopup.setOffset(popupOffsets);
    if (panRafId !== null) {
      cancelAnimationFrame(panRafId);
    }
    panRafId = requestAnimationFrame(() => {
      panRafId = null;
      if (popup !== openedPopup) {
        return;
      }
      const popupEl = openedPopup.getElement();
      if (!popupEl || !mapContainer) {
        return;
      }
      const rect = popupEl.getBoundingClientRect();
      const bounds = mapContainer.getBoundingClientRect();
      const target = map.project(openedPopup.getLngLat());

      // Move the popup and the feature it points at into view, next to the map buttons on the right. If both do not fit, the popup wins.
      const shiftIntoView = (popupStart, popupEnd, point, min, max) => {
        const start = Math.min(popupStart, point - 14);
        const end = Math.max(popupEnd, point + 14);
        let shift = end > max ? end - max : start < min ? start - min : 0;
        if (popupEnd - shift > max) {
          shift = popupEnd - max;
        }
        if (popupStart - shift < min) {
          shift = popupStart - min;
        }
        return shift;
      };

      const dx = shiftIntoView(rect.left, rect.right, bounds.left + target.x, bounds.left + 14, bounds.right - 50);
      const dy = shiftIntoView(rect.top, rect.bottom, bounds.top + target.y, bounds.top + popupMargins().top, bounds.bottom - popupMargins().bottom);

      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        map.panBy([Math.round(dx), Math.round(dy)], { duration: 220 });
      }
    });
  };

  // The popup anchor is chosen from the popup size, which grows once the content has loaded.
  const contentResizeObserver = new ResizeObserver(ensurePopupInView);
  // Pages of one popup stay in the same place
  if (!turned) {
    contentResizeObserver.observe(content);
  }

  openedPopup.on('close', () => {
    if (popup === openedPopup) {
      popup = null;
      turnPopupPage = null;
    }
    if (panRafId !== null) {
      cancelAnimationFrame(panRafId);
      panRafId = null;
    }
    contentResizeObserver.disconnect();
    selectTrack(null);
    abortController.abort('Popup closed');
  });
}

map.on('click', event => {
  const rawFeatures = map.queryRenderedFeatures(event.point);
  const seen = new Set();
  const inspectableFeatures = rawFeatures.filter(f => {
    const layerSource = `${f.source}${f.sourceLayer ? `-${f.sourceLayer}` : ''}`;
    if (!features || !features[layerSource]) {
      return false;
    }
    // One record can be drawn in several layers, for example a station and the area around it
    const recordSource = features[layerSource].view?.name ?? layerSource;
    const dedupeKey = f.id !== undefined
      ? `${recordSource}:${f.id}`
      : `${layerSource}:${JSON.stringify(f.properties)}`;
    if (seen.has(dedupeKey)) {
      return false;
    }
    seen.add(dedupeKey);
    return true;
  });

  if (inspectableFeatures.length > 0) {
    openFeaturePopup(inspectableFeatures, 0, event.lngLat);
  }
});

let features = null;
fetch(`${location.origin}/api/features/features.json`)
  .then(result => {
    if (result.status === 200) {
      return result.json()
    } else {
      throw `Invalid status code ${result.status}`
    }
  })
  .then(result => {
    console.info('Loaded features');
    features = result;
  })
  .catch(error => console.error('Error during fetching of features', error))

updateTheme();
onStyleChange();
onMapRotate(map.getBearing());
onMapPitch(map.getPitch());
