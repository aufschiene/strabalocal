// Display-Renderer, 1:1 aus catchit-cities.html herausgeloest (Stand 22.10.2026).
// Zeichnet jeden Display-Typ pixelgenau wie die Firmware. Einzige Quelle fuer den
// Emulator UND spaeter fuer die neue Anzeigen-Oberflaeche, damit Vorschau und Geraet
// nicht wieder auseinanderlaufen.
// Herkunft: catchit-cities.html, Zeilen 18692 bis 19422.

var DV_DEMO_DATA = {
  1: [{ line: 'U6', dest: 'Floridsdorf', time: 3, hf: false, vt: 'metro' }, { line: '2', dest: 'Ottakring', time: 6, hf: true, vt: 'tram' }, { line: '13A', dest: 'Hauptbahnhof', time: 8, hf: false, vt: 'bus' }],
  2: [{ line: '1', dest: 'Auwiesen', time: 4 }, { line: '3', dest: 'Landgutstr.', time: 7 }, { line: '46', dest: 'Hauptbahnhof', time: 11 }],
  3: [{ line: 'U6', dest: 'Alt-Tegel', time: 2, vt: 'metro', lineColor: '#7a64af' }, { line: 'S1', dest: 'Oranienburg', time: 5, vt: 'train', lineColor: '#dd4da6' }, { line: 'M10', dest: 'Warschauer', time: 8, vt: 'tram', lineColor: '#e8862d' }],
  4: [{ line: 'WLB', dest: 'Baden Josefsplatz', time: 4 }, { line: 'WLB', dest: 'Wien Oper', time: 12 }, { line: 'WLB', dest: 'Baden', time: 19 }],
  5: [{ line: 'S1', dest: 'Oranienburg', time: 2 }, { line: 'REX', dest: 'Linz Hbf', time: 5 }, { line: 'RE', dest: 'München', time: 9 }],
  6: [{ line: 'RJX', dest: 'Wien Hbf', time: 8 }, { line: 'ICE', dest: 'Berlin Hbf', time: 15 }, { line: 'NJ', dest: 'Hamburg', time: 32 }],
  7: [{ line: '7', dest: 'Ravensburg', time: 4 }, { line: '1', dest: 'Friedrichshafen', time: 9 }, { line: '4', dest: 'Konstanz', time: 15 }],
  8: [{ line: '1', dest: 'Hellbrunn', time: 3, timeStr: '14:23' }, { line: 'S3', dest: 'Golling', time: 7, timeStr: '14:27' }, { line: '22', dest: 'Aigen', time: 11, timeStr: '14:31' }],
  9: [{ line: '1', dest: 'La Defense', time: 2, timeStr: '14:22' }, { line: '4', dest: 'Porte de Clignancourt', time: 4, timeStr: '14:24' }, { line: '14', dest: 'Saint-Denis Pleyel', time: 6, timeStr: '14:26' }],
  13: [{ line: '1', dest: 'Eggenberg/UKH', time: 3 }, { line: '3', dest: 'Krenngasse', time: 5 }, { line: '5', dest: 'Puntigam', time: 7 }, { line: '7', dest: 'LKH Med Uni', time: 10 }],
  18: [{ line: 'U6', dest: 'Alt-Tegel', time: 3 }, { line: 'M10', dest: 'Warschauer Str.', time: 6 }, { line: '100', dest: 'Alexanderplatz', time: 9 }],
  19: [{ line: '1', dest: 'Weiden West', time: 3 }, { line: '9', dest: 'Sülz', time: 6 }, { line: '18', dest: 'Klettenberg', time: 9 }],
  20: [{ line: '3A', dest: 'Uniklinik', time: 4 }, { line: '5', dest: 'Kaiserplatz', time: 7 }, { line: '25', dest: 'Vaals', time: 11 }],
  23: [{ line: '1', dest: 'Auwiesen', time: 2 }, { line: '3', dest: 'Landgutstr.', time: 5 }, { line: '46', dest: 'Hauptbahnhof', time: 8 }, { line: '17', dest: 'Solarcity', time: 12 }, { line: '25', dest: 'Universität', time: 16 }],
  24: [{ line: 'S2', dest: 'Hauptbahnhof', time: 3 }, { line: '1', dest: 'Salzburg Süd', time: 6 }, { line: '22', dest: 'Aigen', time: 9 }, { line: '7', dest: 'Itzling', time: 13 }, { line: '4', dest: 'Liefering', time: 17 }],
  4: [{ line: 'WLB', dest: 'Baden Josefsplatz', time: 4 }, { line: 'WLB', dest: 'Wien Oper', time: 12 }, { line: 'WLB', dest: 'Baden Josefsplatz', time: 19 }],
  12: [{ line: 'S3', dest: 'Wien Floridsdorf', time: 4, via: 'Wien Handelskai', vehicleType: '4020', platform: '2' }, { line: 'REX3', dest: 'St. Pölten Hbf', time: 12 }, { line: 'RJX', dest: 'Salzburg Hbf', time: 28 }],
  14: [{ line: 'WB', dest: 'Wien Westbahnhof', time: 9, trainNumber: 'WB 921' }, { line: 'WB', dest: 'Wien Meidling', time: 39 }, { line: 'WB', dest: 'Salzburg Hbf', time: 65 }],
  16: [{ line: '22', dest: 'Bílá Hora', time: 3 }, { line: '9', dest: 'Sídliště Řepy', time: 6 }, { line: 'A', dest: 'Nemocnice Motol', time: 8 }],
  22: [{ line: 'U3', dest: 'Moosach', time: 3 }, { line: 'U6', dest: 'Klinikum Großhadern', time: 5 }, { line: '12', dest: 'Amalienburgstraße', time: 8 }],
  25: [{ line: 'IR16', dest: 'Bern', time: 7 }, { line: 'IC1', dest: 'Genève-Aéroport', time: 23 }],
  // Die Farben sind die des Feeds, wie der Server sie seit 18.11.2026 liefert: U-OV-Bus
  // fcd900 mit schwarzer Schrift, die 77 blau. Gelb mit weisser Schrift waere falsch.
  27: [{ line: '7', dest: 'Zuilen', time: 0, via: 'Utrecht CS', lineColor: '#fcd900', lineTextColor: '#191919' },
       { line: '65', dest: 'Utrecht CS', time: 8, lineColor: '#fcd900', lineTextColor: '#191919' },
       { line: '77', dest: 'Bilthoven', time: 9, via: 'Utrecht CS', lineColor: '#00b3ff', lineTextColor: '#ffffff' },
       { line: '74', dest: 'Driebergen-Zeist', time: 14, via: 'Utrecht CS', lineColor: '#fcd900', lineTextColor: '#191919' }],
  26: [{ line: '12', dest: 'Schaan', time: 4 }, { line: '11', dest: 'Vaduz Post', time: 7 }, { line: 'S2', dest: 'Buchs SG', time: 12 }],
  10: [{ line: 'U1', dest: 'Leopoldau', time: 3, dest2: 'Alaudagasse', time2: 8 }, { line: '31', dest: 'Stammersdorf', time: 5, dest2: 'Schottenring', time2: 12 }],
  101: [{ line: 'U1', dest: 'Leopoldau', time: 3 }, { line: 'U2', dest: 'Seestadt', time: 5 }, { line: '31', dest: 'Stammersdorf', time: 8 }],
  102: [{ line: 'U1', dest: 'Leopoldau', time: 3 }, { line: 'U2', dest: 'Seestadt', time: 5 }, { line: '31', dest: 'Stammersdorf', time: 8 }],
  103: [{ line: 'U1', dest: 'Leopoldau', time: 3 }, { line: 'U2', dest: 'Seestadt', time: 5 }, { line: '31', dest: 'Stammersdorf', time: 8 }]
};

// ---------- Echte Pixel-Schrift und S-Bahn-Logo aus der Firmware ----------
// DV_GLCD = der eingebaute TFT_eSPI font 1 (klassischer 5x7 GLCD, Zeichen 0x20-0xFF,
// 5 Spaltenbytes je Zeichen, Bit 0 = oberste Zeile) 1:1 aus glcdfont.c. Damit sehen
// Matrix, Graz und DB S-Bahn exakt wie am Gerät aus, statt einer Webfont-Näherung.
var DV_GLCD_B64 = 'AAAAAAAAAF8AAAAHAAcAFH8UfxQkKn8qEiMTCGRiNklWIFAACAcDAAAcIkEAAEEiHAAqHH8cKggIPggIAIBwMAAICAgICAAAYGAAIBAIBAI+UUlFPgBCf0AAcklJSUYhQUlNMxgUEn8QJ0VFRTk8SklJMUEhEQkHNklJSTZGSUkpHgAAFAAAAEA0AAAACBQiQRQUFBQUAEEiFAgCAVkJBj5BXVlOfBIREnx/SUlJNj5BQUEif0FBQT5/SUlJQX8JCQkBPkFBUXN/CAgIfwBBf0EAIEBBPwF/CBQiQX9AQEBAfwIcAn9/BAgQfz5BQUE+fwkJCQY+QVEhXn8JGSlGJklJSTIDAX8BAz9AQEA/HyBAIB8/QDhAP2MUCBRjAwR4BANhWUlNQwB/QUFBAgQIECAAQUFBfwQCAQIEQEBAQEAAAwcIACBUVHhAfyhERDg4REREKDhERCh/OFRUVBgACH4JAhikpJx4fwgEBHgARH1AACBAQD0AfxAoRAAAQX9AAHwEeAR4fAgEBHg4REREOPwYJCQYGCQkGPx8CAQECEhUVFQkBAQ/RCQ8QEAgfBwgQCAcPEAwQDxEKBAoREyQkJB8RGRUTEQACDZBAAAAdwAAAEE2CAACAQIEAjwmIyY8HqGhYRI6QEAgejhUVFVZIVVVeUEhVFR4QSFVVHhAIFRVeUAMHlJyEjlVVVVZOVRUVFk5VVRUWAAARXxBAAJFfUIAAUV8QPApJCnw8CglKPB8VFVFACBUVHxUfAoJf0kySUlJMjJISEgyMkpISDA6QUEhejpCQCB4AJ2goH05REREOT1AQEA9PCT/JCRIfklDZisv/C8r/wkp9iDAiH4JAyBUVHlBAABEfUEwSEhKMjhAQCJ6AHoKCnJ9DRkxfSYpKS8oJikpKSYwSE1AIDgICAgICAgICDgvEMisui8QKDT6AAB7AAAIFCoUIiIUKhQIVQBVAFWqVapVqv9V/1X/AAAA/wAQEBD/ABQUFP8AEBD/AP8QEPAQ8BQUFPwAFBT3AP8AAP8A/xQU9AT8FBQXEB8QEB8QHxQUFB8AEBAQ8AAAAAAfEBAQEB8QEBAQ8BAAAAD/EBAQEBAQ8CkkKfAAAAD/FAAA/wD/AAAfEBcAAPwE9BQUFxAXFBT0BPQAAP8A9xQUFBQUFBT3APcUFBQXFBAQHxAfFBQU9BQQEPAQ8AAAHxAfAAAAHxQAAAD8FAAA8BDwOURERDkUFBT/FBAQEB8AAAAA8BD///////Dw8PDwPUBAQD0AAAD//w8PDw8PfCoqPhR8Kio+FH4CAgYGAn4CfgJjVUlBYyFUVHhBQH4gHiAGAn4CApml56WZHCpJKhxMcgFyTDBKTU0wMEh4SDC8YlpGPT5JSUkAfgEBAX4qKioqKkREX0REQFFKREBAREpRQAAA/wED4ID/AAAICGtrCDJISEgyBg8JDwYAABgYAAAAEBAAMED/AQEAHwEBHjpAQCB6ADw8PDwAAAAAAA==';
var DV_GLCD = (function() {
  try {
    var bin = atob(DV_GLCD_B64);
    var a = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
    return a;
  } catch (e) { return new Uint8Array(0); }
})();
// Umlaute u.ä. liegen im GLCD-Font an den CP437-Positionen
var DV_CP437 = { '\u00e4': 0x84, '\u00f6': 0x94, '\u00fc': 0x81, '\u00c4': 0x8E, '\u00d6': 0x99, '\u00dc': 0x9A, '\u00df': 0xE1, '\u00e9': 0x82, '\u00e8': 0x8A, '\u00e0': 0x85, '\u00e7': 0x87, '\u00b0': 0xF8 };
function dvLedTextSvg(text, px, color, glow) {
  text = String(text == null ? '' : text);
  var rects = '';
  for (var i = 0; i < text.length; i++) {
    var ch = text[i];
    var code = (DV_CP437[ch] != null) ? DV_CP437[ch] : ch.charCodeAt(0);
    if (code < 0x20 || code > 0xFF) code = 0x3F;
    var off = (code - 0x20) * 5;
    for (var x = 0; x < 5; x++) {
      var col = DV_GLCD[off + x] || 0;
      for (var y = 0; y < 8; y++) {
        if (col & (1 << y)) rects += '<rect x="' + ((i * 6 + x) * px) + '" y="' + (y * px) + '" width="' + px + '" height="' + px + '"/>';
      }
    }
  }
  var w = Math.max(1, text.length * 6 * px - px), h = 8 * px;
  var glowCss = glow ? 'filter:drop-shadow(0 0 ' + Math.min(3, px) + 'px ' + color + ');' : '';
  return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" style="display:block;shape-rendering:crispEdges;fill:' + color + ';' + glowCss + 'flex:0 0 auto;">' + rects + '</svg>';
}
function dvLedWidth(text, px) { return Math.max(0, String(text == null ? '' : text).length * 6 * px - px); }
// Wortweiser Umbruch auf maximal 2 Zeilen (wie splitForDisplay, vereinfacht)
function dvLedWrap2(text, maxChars) {
  text = String(text == null ? '' : text).trim();
  if (text.length <= maxChars) return [text];
  var words = text.split(' ');
  var l1 = '', i = 0;
  while (i < words.length) {
    var t = l1 ? l1 + ' ' + words[i] : words[i];
    if (t.length <= maxChars) { l1 = t; i++; } else break;
  }
  if (!l1) { l1 = text.substring(0, maxChars); return [l1]; }
  var rest = words.slice(i).join(' ');
  if (!rest) return [l1];
  if (rest.length > maxChars) rest = rest.substring(0, maxChars);
  return [l1, rest];
}
// Original S-Bahn-Logo (sbahn_logo.h, 24x24, 1-Bit): weißer Kreis, S-Zug in Zeilenfarbe
var DV_SBAHN_ROWS = [0x000000, 0x001E00, 0x003E00, 0x007C00, 0x007800, 0x00F000, 0x01F000, 0x01E000,
                     0x01E000, 0x01F000, 0x00F800, 0x007C00, 0x003E00, 0x001F00, 0x000F80, 0x000780,
                     0x000780, 0x000F80, 0x000F00, 0x001E00, 0x003E00, 0x007C00, 0x007800, 0x000000];
function dvSBahnLogoSvg(size, sColor) {
  var rects = '';
  for (var y = 0; y < 24; y++) {
    var row = DV_SBAHN_ROWS[y];
    for (var x = 0; x < 24; x++) {
      if (row & (1 << (23 - x))) rects += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
    }
  }
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" style="display:block;flex:0 0 auto;shape-rendering:crispEdges;"><circle cx="12" cy="12" r="12" fill="#fff"/><g fill="' + sColor + '">' + rects + '</g></svg>';
}

// ==================== GERÄTEECHTE NACHBILDUNGEN (alle Display-Typen 1:1) ====================
// Maße, Farben und Schriftgrade stammen aus den Firmware-Renderern (straba-legacy-firmware,
// src/monitors/oeffimonitor/cities/display_*.cpp). Schriften in der Vorschau:
//   Poppins           = 1:1 derselbe Webfont wie am Gerät
//   FreeSans(Ext)     → Arial/Helvetica (metrisch nächste Systemschrift, kein Webfont)
//   eingebauter font1 → Courier Bold mit LED-Glow (Pixel-Optik)
//   Asap Condensed    = 1:1 Webfont (DB Fernverkehr)
// CSS-Pixelgrößen sind auf die Glyphenhöhen der GFX-Fonts kalibriert (Bold24pt ≈ 34px,
// SemiBold16pt ≈ 19px, Bold/SemiBold12pt ≈ 15px, FreeSansBold18pt ≈ 26px, 12pt ≈ 17px,
// FreeSans9pt ≈ 12px, LED size4 ≈ 30px, size2 ≈ 15px).
var DV_ARIAL = 'Arial,Helvetica,sans-serif';
var DV_POPPINS = "'Poppins',sans-serif";
var DV_LED = "'Silkscreen','Courier New',monospace";   // Pixel-Font wie der eingebaute font 1

function dvClockStr(withSec) {
  var d = new Date();
  var p2 = function(n) { return String(n).padStart(2, '0'); };
  return p2(d.getHours()) + ':' + p2(d.getMinutes()) + (withSec ? ':' + p2(d.getSeconds()) : '');
}
// Wrapper: 320x170-Fläche mit absoluter Positionierung
function dvWrap(inner, font) {
  return '<div style="position:relative;width:320px;height:170px;overflow:hidden;font-family:' + (font || DV_POPPINS) + ';">' + inner + '</div>';
}
// Zweizeilen-Raster des Zieltexts (splitForDisplay-Layouts: Bodo, Wien, German City):
// Box beginnt auf der oberen von zwei gedachten Zeilen, zweite Zeile nur bei langem Text.
function dvDest2(x, rowH, w, fh, ls, fs, color, weight) {
  var lh = fh + ls;
  var top = Math.max(Math.round((rowH - lh * 2) / 2), 0);
  return { open: '<div style="position:absolute;left:' + x + 'px;top:' + top + 'px;height:' + (lh * 2) + 'px;width:' + w + 'px;color:' + color + ';font-weight:' + weight + ';font-size:' + fs + 'px;line-height:' + lh + 'px;"><span style="overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;">', close: '</span></div>' };
}
// Live-Einstellung: offener Feintuning-Toggle vor gespeichertem displaysettings-Wert.
// _awLook: temporärer Override während der Karten-Vorschau im Zuweisungs-Wizard
// (die dortigen, noch nicht übernommenen Einstellungen sollen sofort sichtbar sein).
var _awLook = null;
function dvSetting(colour, domPrefix, dsKey, def) {
  if (_awLook && parseInt(_awLook.colour) === parseInt(colour) && _awLook.vals && _awLook.vals[dsKey] != null) {
    return parseInt(_awLook.vals[dsKey]);
  }
  if (document.getElementById(domPrefix + colour)) {
    var v = parseInt(getFtToggleVal(domPrefix + colour));
    if (!isNaN(v)) return v;
  }
  var l = dsVal(colour, dsKey);
  return (l !== undefined) ? l : def;
}
// Server-Linienfarbe ("#RRGGBB" oder "RRGGBB") als CSS-Farbe, sonst null
// (Gegenstück zu lineColorFromHex der Firmware: ungültig = keine Farbe).
function dvLineColorCss(hex) {
  var h = String(hex || '').trim();
  if (h.charAt(0) === '#') h = h.substring(1);
  return /^[0-9a-fA-F]{6}$/.test(h) ? ('#' + h) : null;
}
// Fahrzeugart einer (Demo-)Abfahrt als v-Bit; 0 = unbekannt und damit Badge erlaubt,
// exakt wie badgeAllowedFor der Firmware (Feed ohne Typ-Angabe verliert kein Badge).
function dvVehicleBit(dep) {
  var t = String((dep && dep.vt) || '').toLowerCase();
  if (t.indexOf('tram') >= 0) return 1;
  if (t.indexOf('bus') >= 0) return 2;
  if (t.indexOf('metro') >= 0 || t.indexOf('subway') >= 0) return 4;
  if (t.indexOf('train') >= 0 || t.indexOf('rail') >= 0) return 8;
  if (t) return 0;
  // Ohne vt-Feld: grobe Demo-Heuristik über den Liniennamen
  var l = String((dep && dep.line) || '');
  if (/^U\d/i.test(l)) return 4;
  if (/^S\d/i.test(l)) return 8;
  if (/^\d+$/.test(l)) return 1;
  if (/^\d+[A-B]$/i.test(l)) return 2;
  return 0;
}
// ÖBB/Westbahn: Zugtyp vom Liniennamen trennen ("REX3" → ["REX","3"])
function dvSplitTrainType(line) {
  var l = String(line || '').trim();
  var pfx = ['nightjet', 'RJX', 'REX', 'CJX', 'ICE', 'RGJ', 'REGIOJET', 'WB', 'EC', 'IC', 'RJ', 'NJ', 'EN', 'IR', 'S', 'R', 'D'];
  for (var i = 0; i < pfx.length; i++) {
    if (l.indexOf(pfx[i]) === 0) return [pfx[i], l.substring(pfx[i].length).trim()];
  }
  return [l, ''];
}
// Schriftbreiten wie am Gerät: xAdvance aus fonts.cpp für die Zeichen 0x20 bis 0x7E, je
// Zeichen ein Buchstabe mit Wert = Code - 48. Damit entscheidet die Vorschau wie die
// Firmware, was in die Kopfzeile der ÖBB-Tafel passt.
var DV_GERAET_BREITE = {
  sans9:  '566::@<4667;5655::::::::::55;;;:B<<==;;>=5:<:?=><>=<;=<A<<;5558:5::9::5::4494?::::695:9=9996569',  // FreeSansExt9pt7b
  fett12: '78;==EA6889>6867==========66>>>?GAAAA@?BB7>A?EBC@CA@?B@G@??878>=6>?=?>8??77>6E????9=8?=C==<979<',  // FreeSansBoldExt12pt7b
  pop12:  '689E?DC5<<<@6>6;?8>>@??=>?68>A==JA?BA==BA7=@;FBC?C?>>AAH@?=<B<@C7@@>@>9@@66>7I@?@@:<:?>D=><<7<>',  // Poppins_SemiBold12pt7b
  pop10:  '577B=A@4:::>5;5:=8<<==<;<<56;?;;D>=@>::?=5<=9A>@<@<<<=>D==;:?;=@6==<==8=<55;5C<===8;8<<A;<::7:<',  // Poppins_SemiBold10pt7b (eigenes Display, ab 4 Zeilen)
  pop16:  '7;;MEJI6??@F8B7?E;ABDEDADD7:BGB@QFCGF@@HF8BD>LGHCHDDBEFPEDC?H?EH9EEBEC;ED99B8PDDEE<A<DCJAC?@:?C',  // Poppins_SemiBold16pt7b (eigenes Display)
  pop8:   '446?:>=4888:4948:5::;:::::449<99@;:<;89=;49:8>;=:=:::;;@;:98<8;=5;;:;:7;:4494@:;;;797:9=8988489',   // Poppins_SemiBold8pt7b (eigenes Display, kleinste Stufe)
  fett18: ':<ADDPJ9<<>E9<9:DDDDDDDDDD99EEEFSIIJJHGLK;EJFOKLHLJIGKHSHGF<:<ED9DFDFE<FF::D:PFFFF>D<FDLDDB>:>B000000000000000000000000000000000:<DDDD:D<K=DE<K<FE==<FD:<;=DOOOFIIIIIIUJHHHH;;;;KKLLLLLELKKKKGHFDDDDDDPDEEEE::;;FFFFFFFEFFFFFDFD',  // FreeSansBoldExt18pt7b, 0x20 bis 0xFF (NL-Display)
  asap16: '24577:83445834358888888888337876<887976894586;998987798<777454672786874784474<888856587:67643479999999999999999999999999999999992467873549478494484428733447;;;6888888;7777744449999999899999788777777:6777744448888888888888787',  // AsapCondensed_Medium16pt7b, 0x20 bis 0xFF
  asap20: '35798<:3556:45479999999999449:97@:99;98;<56:8=<<:<:89<:?9995757939979969:5595>:999676:8<8874449;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;357899475<58:5<56:663:844658===7::::::>999995555;<<<<<<:<<<<<9:9999999=7999955559:99999:9::::898',  // AsapCondensed_Medium20pt7b, 0x20 bis 0xFF
  asap24: '368;:?<4667<4648;;;;;;;;;;44;<;9C<;;=::=>68<9@>><><:;><A;;;6869:4;;9;;7:<66;6A<;;;787<:>::9555;=================================369:;;586>6:<6>67<774<:5576:@@@9<<<<<<A;::::6666=>>>>>><>>>>>;<;;;;;;;@9;;;;6666;<;;;;;<;<<<<:;:',  // AsapCondensed_Medium24pt7b, 0x20 bis 0xFF
};
function dvGeraetBreite(schrift, text) {
  var t = DV_GERAET_BREITE[schrift], w = 0;
  String(text == null ? '' : text).split('').forEach(function (ch) {
    var i = ch.charCodeAt(0) - 32;
    if (i < 0 || i >= t.length) i = 31;   // ausserhalb von ASCII: so breit wie '?'
    w += t.charCodeAt(i) - 48;
  });
  return w;
}
// Was in der Kopfzeile hinter der Linie steht, Logik aus drawMainRow: mit Feld l der
// Bahnsteig, "Bstg. 9A-B" oder ohne Sektoren "Bstg. 9", sonst der Zugtyp. Was nicht bis
// zur Zugnase der Uhr reicht (x 209), lässt das Gerät weg, die Vorschau also auch.
// Linie: S-Rondell 24 + 4, sonst kursiver Zugtyp + 22; der Text beginnt 17 nach der Nummer.
function dvOebbKopfInfo(colour, dep, brand) {
  var tp = dvSplitTrainType(dep.line);
  var x = (brand ? 68 : 6) + ((tp[0] === 'S') ? 28 : dvGeraetBreite('pop12', tp[0]) + 22)
        + dvGeraetBreite('fett12', tp[1]) + 17;
  var passt = function (txt) { return x + dvGeraetBreite('sans9', txt) <= 209; };
  if (dsVal(colour, 'l')) {
    var p = String(dep.platform || '').trim();
    if (!p) return '';
    var ziffern = (p.match(/^\d+/) || [''])[0];
    if (passt('Bstg. ' + p)) return 'Bstg. ' + p;
    return (ziffern && passt('Bstg. ' + ziffern)) ? 'Bstg. ' + ziffern : '';
  }
  // ptTrain und Co. sind die Fahrzeug-Kategorie, keine Garnitur: das Gerät zeigt sie nicht.
  var vt = String(dep.vehicleType || '');
  return (vt && !/^pt/i.test(vt) && passt(vt)) ? vt : '';
}
// ÖBB/Westbahn-Topbar: dunkles Uhrzeit-Panel rechts mit Zugnasen-Kurve (drawFastHLine-
// Schleife der Firmware, hier als clip-path-Kurve angenähert).
function dvNosePanel(panelBg, panelH, clock) {
  var w = 130, nose = panelH;
  return '<div style="position:absolute;right:0;top:0;width:' + w + 'px;height:' + panelH + 'px;background:' + panelBg + ';clip-path:path(\'M' + nose + ' 0 L' + w + ' 0 L' + w + ' ' + panelH + ' L0 ' + panelH + ' C ' + Math.round(nose * 0.45) + ' ' + Math.round(panelH * 0.9) + ', ' + Math.round(nose * 0.8) + ' ' + Math.round(panelH * 0.45) + ', ' + nose + ' 0 Z\');display:flex;align-items:center;justify-content:flex-end;padding-right:10px;color:#fff;font-family:' + DV_ARIAL + ';font-size:12px;">' + clock + '</div>';
}
// S-Bahn-Rondell: das ORIGINALE Logo-Bitmap aus der Firmware (dvSBahnLogoSvg)
function dvSBahnLogo(size, sColor) {
  return dvSBahnLogoSvg(size, sColor);
}
// ÖBB-Wortmarke (nur ÖBB-Brand-Geräte): weiße Box mit roter kursiver Marke
function dvOebbBox(w, h) {
  return '<div style="position:absolute;left:0;top:0;width:' + w + 'px;height:' + h + 'px;background:#fff;display:flex;align-items:center;justify-content:center;"><span style="color:#e50012;font-weight:800;font-style:italic;font-family:' + DV_ARIAL + ';font-size:16px;">&Ouml;BB</span></div>';
}

// WLB-Pfeil statt Linienname bei der Badner Bahn, wie auf den Anzeigen der Wiener Linien,
// in der Schriftfarbe der Zeile (Paul 03.11.2026). Dieselbe Form wie icons/wlb_logo.h der
// Firmware (aus Logo_Wiener_Lokalbahn.svg), am Geraet 40x34 Pixel.
var DV_WLB_PFEIL = 'm185,300c30,-52 60,-103 90,-155-58,-0-115,1-173,0 13,-22 25,-45 38,-67 56,-0 112,0 168,0 14,24 28,48 42,73-28,50-57,100-86,149-26,-0.2112-53,0-79,0zM167,0c-30,53-61,107-91,160 58,0 115,-0 173,0-13,22-26,45-39,67-56,0-112,0-167,0C28,203 14,179 0,154 29,102 58,51 88,0';
// Wie die Firmware (display_wien.cpp): genau "WLB" oder "BB".
function dvIstWlb(line) { return /^(WLB|BB)$/.test(String(line || '').trim()); }
function dvWlbLogo(farbe) {
  return '<svg viewBox="0 0 350 300" width="40" height="34" style="display:block;" role="img" aria-label="WLB">'
       + '<path fill="' + farbe + '" d="' + DV_WLB_PFEIL + '"/></svg>';
}

// ---------- Wien / VBB / CZ-HU (display_wien.cpp; CZHU = schwarz/weiß-Ableger) ----------
function dvWienHTML(colour, data, rows, previewEl, fixed) {
  // Einstellungen live: t = Schriftfarbe (1 gelb #fff05d, 2 weiß, 3 orange 0xFD20 ≈
  // #f8a400) und b = Hintergrund (0 schwarz rgb(0,5,0), 1 grün rgb(5,30,15)) nur Wien;
  // u = Linien-Badges (0 aus, 1 Linie, 2 ganze Zeile) und v = Fahrzeugarten-Maske für
  // die ganze Wien-Renderer-Familie (1/3/16).
  var wTc = dvSetting(colour, 'ftTxtCol_', 't', 1);
  var wBgV = dvSetting(colour, 'ftWienBg_', 'b', 0);
  var wBadgeV = dvSetting(colour, 'ftWienBadges_', 'u', 0);
  var wVehMask = (typeof ftBadgeVehMask === 'function') ? ftBadgeVehMask(colour) : 4;
  var bgColor = fixed ? fixed.bg : ((wBgV === 1) ? '#051e0f' : '#000500');
  var textColor = fixed ? fixed.text : ((wTc === 2) ? '#ffffff' : (wTc === 3 ? '#f8a400' : '#fff05d'));
  // Marker wie am Gerät: Rollstuhl an Niederflur-Trams (Hochflurer-Toggle), Klima-Stern
  // an U2/U5/U6 (immer klimatisiert); Textfarbe bleibt normal (display_wien.cpp:597).
  var wChopper = document.getElementById('ftChopper_' + colour) ? isFtToggleActive('ftChopper_' + colour) : ((dsVal(colour, 'h') || 0) === 1);
  var wKlima = document.getElementById('ftSilber_' + colour) ? isFtToggleActive('ftSilber_' + colour) : ((dsVal(colour, 'k') || 0) === 1);
  var WIEN_BADGE = { U1: '#e2001a', U2: '#a862a4', U3: '#f39200', U4: '#008d3d', U5: '#00b8aa', U6: '#944210' };
  previewEl.style.background = bgColor;
  previewEl.style.backgroundImage = 'none';

  var rowH = Math.floor(170 / rows);
  var margin = 8;
  var lineFs = 34, destFs = 14, cdFs = 34;   // Poppins Bold 24pt / Bold 12pt / Bold 24pt
  var lineW = Math.max.apply(null, data.map(function(d) {
    return dvIstWlb(d.line) ? 44 : Math.ceil(String(d.line || '').length * lineFs * 0.62);
  }).concat([42]));
  // Badge-Farbe einer Abfahrt. Ohne Farbe ODER wenn die Fahrzeugart nicht angehakt ist,
  // gibt es KEIN Badge, dann wird der Linienname als großer Text gezeichnet.
  function dvBadgeFarbe(dep) {
    var vb = dvVehicleBit(dep);
    var ok = (vb === 0) || ((wVehMask & vb) !== 0);
    return ok ? (dvLineColorCss(dep.lineColor) || WIEN_BADGE[String(dep.line || '').toUpperCase()] || null) : null;
  }
  // Im Badge-Modus ist das Badge mindestens quadratisch (Höhe = wBadgeH, siehe unten) und
  // trägt links/rechts Innenabstand. Die Linien-Spalte muss das reservieren, sonst liegt
  // der Zieltext über dem Badge (Paul 20.09.2026, Foto Graz Linie 1).
  // ABER nur, wenn überhaupt eine Zeile ein Badge bekommt. Sonst wurde die Spalte breiter,
  // ohne dass ein Badge erschien, der Zieltext bekam zu wenig Platz und rutschte auf zwei
  // Zeilen: genau das sah der Kunde bei ÖBB-Zuegen im Wiener-Linien-Stil, denn die
  // Fahrzeugart Zug ist standardmaessig nicht angehakt (Maske 4 = nur U-Bahn) und fuer
  // Zuglinien gibt es keine eingebaute Farbe (Bugreport H. Ludwig 04.10.2026).
  if (wBadgeV === 1 && data.some(function(d) { return !!dvBadgeFarbe(d); })) {
    var _rowH0 = Math.floor(170 / rows);
    var _bH = Math.min(_rowH0 - 4, Math.round(_rowH0 * 52 / 56));
    lineW = Math.max(lineW + 16, _bH);
  }
  var destX = margin + lineW + 6;
  var destW = 320 - destX - 50;
  var html = data.map(function(dep, i) {
    // Badge-Farbe wie badgeColorFor der Firmware: Server-Linienfarbe gewinnt, die
    // eingebaute Wien-U-Bahn-Tabelle bleibt Rückfall (gilt per Erbschaft auch für
    // VBB/CZHU). Die Fahrzeugarten-Maske entscheidet, wer überhaupt eines bekommt.
    var bCol = dvBadgeFarbe(dep);
    var bTxt = dvLineColorCss(dep.lineTextColor) || '#ffffff';
    var fullRow = (wBadgeV === 2 && bCol);
    var lineBadge = (wBadgeV === 1 && bCol);
    var color = fullRow ? bTxt : textColor;
    var isTramLine = /^\d+$/.test(String(dep.line || ''));
    var marker = '';
    if (wChopper && isTramLine && !dep.hf) marker = ' <span style="font-weight:400;font-size:22px;">&#9855;</span>';
    else if (wKlima && /^U[256]$/i.test(String(dep.line || ''))) marker = ' <span style="font-weight:400;font-size:24px;">*</span>';
    var wBadgeH = Math.min(rowH - 4, Math.round(rowH * 52 / 56));
    var linie = dvIstWlb(dep.line) ? dvWlbLogo(lineBadge ? bTxt : color) : escapeHtmlFt(dep.line);
    var lineHtml = lineBadge
      ? '<div style="position:absolute;left:' + margin + 'px;top:0;height:' + rowH + 'px;display:flex;align-items:center;color:' + color + ';"><span style="background:' + bCol + ';color:' + bTxt + ';border-radius:8px;height:' + wBadgeH + 'px;min-width:' + wBadgeH + 'px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;padding:0 8px;font-weight:700;font-size:28px;">' + linie + '</span>' + marker + '</div>'
      : '<div style="position:absolute;left:' + margin + 'px;top:0;height:' + rowH + 'px;display:flex;align-items:center;color:' + color + ';font-weight:700;font-size:' + lineFs + 'px;">' + linie + marker + '</div>';
    var d2 = dvDest2(destX, rowH, destW, 20, 4, destFs, color, 700);   // fontHeight 20 + lineSpacing 4
    return '<div style="position:absolute;left:0;top:' + (i * rowH) + 'px;width:320px;height:' + rowH + 'px;' + (fullRow ? 'background:' + bCol + ';' : '') + '">'
      + lineHtml
      + d2.open + escapeHtmlFt(dep.dest) + d2.close
      + '<div style="position:absolute;right:' + margin + 'px;top:0;height:' + rowH + 'px;display:flex;align-items:center;color:' + color + ';font-weight:700;font-size:' + cdFs + 'px;">' + dep.time + '</div>'
      + '</div>';
  }).join('');
  return dvWrap(html, DV_POPPINS);
}

// ---------- Vollfarbig (display_wien.cpp im Modus vollfarbig, colour 28, Firmware 2.6.14) ----------
// Jede Zeile ganz in ihrer Linienfarbe, wie die Anzeiger in Mainz (Paul 25.11.2026). Flaeche:
// eigene Farbe (c28|P), sonst vom Server, sonst die Wiener U-Bahn-Tabelle, sonst Schiefergrau.
// Schrift: eigene, sonst vom Server, sonst nach Helligkeit (Hellgruen bekommt dunkle Schrift).
// Schwarze Fuge zwischen den Zeilen, Luft zwischen Nummer und Ziel, "Min" hinter der Zahl mit m3.
function dvVollfarbigHTML(colour, data, rows, previewEl) {
  var WIEN_BADGE = { U1: '#e2001a', U2: '#a862a4', U3: '#f39200', U4: '#008d3d', U5: '#00b8aa', U6: '#944210' };
  var eigene = dvEigeneLinienFarben(colour);
  var mitMin = ((typeof dsVal === 'function' ? dsVal(colour, 'm') : 0) || 0) === 3;
  previewEl.style.background = '#000000';
  previewEl.style.backgroundImage = 'none';
  var rowH = Math.floor(170 / rows);
  var margin = 8, lineFs = 34, destFs = 14, cdFs = 34, minFs = 15;
  var lineW = Math.max.apply(null, data.map(function (d) {
    return Math.ceil(String(d.line || '').length * lineFs * 0.62);
  }).concat([42]));
  var destX = margin + lineW + 6 + 14;
  var destW = 320 - destX - 50 - (mitMin ? 36 : 0);
  var html = data.map(function (dep, i) {
    var ln = String(dep.line || '');
    var eigen = dvFarbeFuerLinie(eigene, ln);
    var bg = (eigen && eigen.bg) || dvLineColorCss(dep.lineColor) || WIEN_BADGE[ln.toUpperCase()] || '#5a6470';
    var fg = eigen ? eigen.fg : dvLineColorCss(dep.lineTextColor);
    if (!fg) {
      var c = dvHexRgb(bg);
      fg = (c[0] * 299 + c[1] * 587 + c[2] * 114 > 150000) ? '#1b1b1b' : '#ffffff';
    }
    var zahl = /^\d+$/.test(String(dep.time)) && String(dep.time) !== '0';
    var d2 = dvDest2(destX, rowH, destW, 20, 4, destFs, fg, 700);
    return '<div style="position:absolute;left:0;top:' + (i * rowH) + 'px;width:320px;height:' + rowH + 'px;'
      + 'box-sizing:border-box;background:' + bg + ';' + (i > 0 ? 'border-top:2px solid #000;' : '') + '">'
      + '<div style="position:absolute;left:' + (margin + 4) + 'px;top:0;height:100%;display:flex;align-items:center;'
      + 'color:' + fg + ';font-weight:700;font-size:' + lineFs + 'px;">' + escapeHtmlFt(ln) + '</div>'
      + d2.open + escapeHtmlFt(dep.dest) + d2.close
      + '<div style="position:absolute;right:' + margin + 'px;top:0;height:100%;display:flex;align-items:center;color:' + fg + ';">'
      + '<span style="display:inline-flex;align-items:baseline;gap:3px;font-weight:700;">'
      + '<span style="font-size:' + cdFs + 'px;">' + dep.time + '</span>'
      + ((mitMin && zahl) ? '<span style="font-size:' + minFs + 'px;font-weight:600;">Min</span>' : '')
      + '</span></div></div>';
  }).join('');
  return dvWrap(html, DV_POPPINS);
}

// ---------- ÖBB S-Bahn/Regional/Fern (display_oebb_sbahn.cpp) ----------
function dvOebbHTML(colour, data, rows, previewEl) {
  var BG = '#000094', BGC = '#1e0060', DIM = '#bed2f0';
  previewEl.style.background = BG;
  previewEl.style.backgroundImage = 'none';
  rows = Math.min(Math.max(rows || 2, 2), 3);
  var panelH = 38, margin = 8;
  var compactN = rows - 1, compactH = 42;
  var mainH = 170 - compactN * compactH;
  var brand = (typeof isOebbDevice === 'function' && isOebbDevice());
  var dep0 = data[0] || { line: 'S3', dest: 'Wien Floridsdorf', time: 4 };

  // Badge (S-Rondell oder kursiver Zugtyp) + Zugnummer für eine Zeile
  function badgeHtml(line, sSize, fsNum, rowBg) {
    var tp = dvSplitTrainType(line);
    var h = '';
    if (tp[0] === 'S') h += dvSBahnLogo(sSize, rowBg);
    else h += '<span style="color:#fff;font-weight:600;font-style:italic;font-family:' + DV_POPPINS + ';font-size:' + Math.round(fsNum * 0.9) + 'px;padding-right:2px;">' + escapeHtmlFt(tp[0]) + '</span>';
    if (tp[1]) h += '<span style="color:#fff;font-weight:700;font-family:' + DV_ARIAL + ';font-size:' + fsNum + 'px;margin-left:4px;">' + escapeHtmlFt(tp[1]) + '</span>';
    return h;
  }

  var html = '';
  // === Hauptbereich ===
  html += '<div style="position:absolute;left:0;top:0;width:320px;height:' + mainH + 'px;background:' + BG + ';">';
  html += dvNosePanel(BGC, panelH, dvClockStr(true));
  if (brand) html += dvOebbBox(64, panelH);
  var headX = brand ? 68 : 6;
  html += '<div style="position:absolute;left:' + headX + 'px;top:0;height:' + panelH + 'px;display:flex;align-items:center;gap:0;">' + badgeHtml(dep0.line, 24, 17, BG);
  var kopfInfo = dvOebbKopfInfo(colour, dep0, brand);
  if (kopfInfo) html += '<span style="color:' + DIM + ';font-family:' + DV_ARIAL + ';font-size:12px;margin-left:8px;">&middot; ' + escapeHtmlFt(kopfInfo) + '</span>';
  html += '</div>';
  // Ziel groß (FreeSansBold 18pt ≈ 26px) + Countdown rechts auf gleicher Höhe
  var destTop = panelH + 8 - (rows >= 3 ? 16 : 0);
  var dest0 = String(dep0.dest || '').replace(' Bahnhof', '').replace(' Bhf', '');
  html += '<div style="position:absolute;left:' + margin + 'px;top:' + destTop + 'px;right:' + margin + 'px;display:flex;align-items:flex-start;justify-content:space-between;gap:8px;color:#fff;font-family:' + DV_ARIAL + ';font-weight:700;font-size:26px;line-height:30px;">';
  html += '<span style="overflow:hidden;white-space:nowrap;text-overflow:clip;">' + escapeHtmlFt(dest0) + '</span><span>' + dep0.time + '</span></div>';
  if (rows < 3 && (dep0.via || dep0.viaMatch)) {
    html += '<div style="position:absolute;left:' + margin + 'px;top:' + (destTop + 34) + 'px;color:' + DIM + ';font-family:' + DV_ARIAL + ';font-size:12px;">&uuml;ber ' + escapeHtmlFt(dep0.via || dep0.viaMatch) + '</div>';
  }
  html += '</div>';
  // === Kompaktzeilen ===
  for (var i = 0; i < compactN; i++) {
    var dep = data[i + 1] || { line: 'S' + (40 + i), dest: 'Wien H&uuml;tteldorf', time: 8 + i * 6, _raw: true };
    var rowBg = (rows >= 3) ? (i === 0 ? BGC : BG) : BGC;
    var top = mainH + i * compactH;
    html += '<div style="position:absolute;left:0;top:' + top + 'px;width:320px;height:' + compactH + 'px;background:' + rowBg + ';display:flex;align-items:center;padding:0 6px;gap:6px;font-family:' + DV_ARIAL + ';color:#fff;">';
    if (brand) html += '<div style="flex:0 0 58px;height:' + compactH + 'px;margin-left:-6px;background:#fff;display:flex;align-items:center;justify-content:center;"><span style="color:#e50012;font-weight:800;font-style:italic;font-size:14px;">&Ouml;BB</span></div>';
    html += badgeHtml(dep.line, 24, 17, rowBg);
    html += '<span style="flex:1;overflow:hidden;white-space:nowrap;font-weight:700;font-size:17px;">' + (dep._raw ? dep.dest : escapeHtmlFt(String(dep.dest || '').replace(' Bahnhof', '').replace(' Bhf', ''))) + '</span>';
    html += '<span style="font-weight:700;font-size:17px;">' + dep.time + '</span>';
    html += '</div>';
  }
  return dvWrap(html, DV_ARIAL);
}

// ---------- Westbahn (display_westbahn.cpp) ----------
function dvWestbahnHTML(colour, data, rows, previewEl) {
  var BG = '#002639', BGC = '#014b87', DIM = '#78aac8', WBGREEN = '#c3d601';
  previewEl.style.background = BG;
  previewEl.style.backgroundImage = 'none';
  rows = Math.min(Math.max(rows || 2, 2), 3);
  var panelH = 38, margin = 8;
  var compactN = rows - 1, compactH = 42;
  var mainH = 170 - compactN * compactH;
  var dep0 = data[0] || { line: 'WB', dest: 'Wien Westbahnhof', time: 9 };
  var html = '';
  html += '<div style="position:absolute;left:0;top:0;width:320px;height:' + mainH + 'px;background:' + BG + ';">';
  html += dvNosePanel(BGC, panelH, dvClockStr(true));
  html += '<div style="position:absolute;left:6px;top:0;height:' + panelH + 'px;display:flex;align-items:center;gap:6px;">';
  html += '<span style="color:' + WBGREEN + ';font-weight:800;font-style:italic;font-family:' + DV_ARIAL + ';font-size:17px;">WEST</span>';
  if (dep0.trainNumber) html += '<span style="color:' + DIM + ';font-family:' + DV_ARIAL + ';font-size:12px;">' + escapeHtmlFt(dep0.trainNumber) + '</span>';
  html += '</div>';
  var destTop = panelH + 8;
  html += '<div style="position:absolute;left:' + margin + 'px;top:' + destTop + 'px;right:' + margin + 'px;display:flex;align-items:flex-start;justify-content:space-between;gap:8px;color:#fff;font-family:' + DV_ARIAL + ';font-weight:700;font-size:26px;line-height:30px;">';
  html += '<span style="overflow:hidden;white-space:nowrap;">' + escapeHtmlFt(dep0.dest || '') + '</span><span>' + dep0.time + '</span></div>';
  html += '</div>';
  for (var i = 0; i < compactN; i++) {
    var dep = data[i + 1] || { line: 'WB', dest: 'Wien Meidling', time: 39 };
    var top = mainH + i * compactH;
    html += '<div style="position:absolute;left:0;top:' + top + 'px;width:320px;height:' + compactH + 'px;background:' + BGC + ';display:flex;align-items:center;padding:0 6px;gap:8px;font-family:' + DV_ARIAL + ';color:#fff;">';
    html += '<span style="color:' + WBGREEN + ';font-weight:800;font-style:italic;font-size:13px;">WEST</span>';
    html += '<span style="flex:1;overflow:hidden;white-space:nowrap;font-weight:700;font-size:17px;">' + escapeHtmlFt(dep.dest || '') + '</span>';
    html += '<span style="font-weight:700;font-size:17px;">' + dep.time + '</span>';
    html += '</div>';
  }
  return dvWrap(html, DV_ARIAL);
}

// ---------- Matrix-Familie (display_matrix.cpp: 2 grün, 15/18 orange, 21 s/w, 23 per Farbton) ----------
function dvMatrixHTML(colour, data, rows, previewEl) {
  var variant;   // 1 = weiß, 2 = grün, 3 = orange (Farbton-Toggle t bei colour 23)
  if (colour === 2) variant = 2;
  else if (colour === 15 || colour === 18) variant = 3;
  else if (colour === 21) variant = 1;
  else variant = dvSetting(colour, 'ftTxtCol_', 't', 1);
  var C = variant === 2 ? { bg: '#001405', grid: '#001e0a', led: '#94ce39', dim: '#4a671c' }
        : variant === 3 ? { bg: '#0f0500', grid: '#281200', led: '#ff8c00', dim: '#804400' }
                        : { bg: '#000000', grid: '#181818', led: '#ffffff', dim: '#707070' };
  previewEl.style.background = C.bg;
  previewEl.style.backgroundImage = 'radial-gradient(circle, ' + C.grid + ' 1.5px, transparent 1.5px)';
  previewEl.style.backgroundSize = '5px 5px';
  var kopf = dvKopfHoehe(colour);
  var rowH = Math.floor((170 - kopf) / rows);
  var big = (rows <= 3);
  // Echte LED-Schrift: der eingebaute GLCD-Font als Pixel-SVG (dvLedTextSvg), groß =
  // setTextSize(4) (4px-Pixel), klein = setTextSize(2). Glow wie die leuchtenden LEDs.
  var html = '';
  if (kopf) {
    // LED-Schrift in Groesse 2 (12x16 px je Zeichen), hart gekuerzt auf die Breite.
    var kText = dvKopfText(colour);
    while (kText && dvLedWidth(kText, 2) > 320 - 16) kText = kText.slice(0, -1);
    html += '<div style="position:absolute;left:0;top:0;width:320px;height:' + DV_KOPF_H + 'px;'
          + 'background:' + C.led + ';display:flex;align-items:center;padding:0 8px;overflow:hidden;">'
          + dvLedTextSvg(kText, 2, C.bg, false) + '</div>';
  }
  html += data.map(function(dep, i) {
    var top = kopf + i * rowH;
    if (big) {
      // Groß: Linie size4 links, Ziel size2 mittig (Matrix ZENTRIERT den Ziel-Block
      // auch einzeilig, display_matrix.cpp: destY = (height - totalDestH) / 2), Zahl
      // size4 rechts.
      var lineW = Math.max(36, dvLedWidth(dep.line, 4));
      var destX = 8 + lineW + 10;
      var cdW = dvLedWidth(String(dep.time), 4);
      var destWmax = 320 - destX - cdW - 26;
      var dLines = dvLedWrap2(dep.dest, Math.max(3, Math.floor(destWmax / 12)));
      var destHtml = dLines.map(function(dl) { return dvLedTextSvg(dl, 2, C.led, true); }).join('<div style="height:4px;"></div>');
      return '<div style="position:absolute;left:0;top:' + top + 'px;width:320px;height:' + rowH + 'px;">'
        + '<div style="position:absolute;left:8px;top:0;height:' + rowH + 'px;display:flex;align-items:center;">' + dvLedTextSvg(dep.line, 4, C.led, true) + '</div>'
        + '<div style="position:absolute;left:' + destX + 'px;top:0;height:' + rowH + 'px;width:' + destWmax + 'px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;">' + destHtml + '</div>'
        + '<div style="position:absolute;right:10px;top:0;height:' + rowH + 'px;display:flex;align-items:center;">' + dvLedTextSvg(String(dep.time), 4, C.led, true) + '</div>'
        + '</div>';
    }
    // Klein: alles size2, eine Zeile
    var lineW2 = Math.max(44, dvLedWidth(dep.line, 2) + 8);
    var cdW2 = dvLedWidth(String(dep.time), 2);
    var destMax2 = 320 - 8 - lineW2 - cdW2 - 24;
    var destTxt = dvLedWrap2(dep.dest, Math.max(3, Math.floor(destMax2 / 12)))[0];
    return '<div style="position:absolute;left:0;top:' + top + 'px;width:320px;height:' + rowH + 'px;">'
      + '<div style="position:absolute;left:8px;top:0;height:' + rowH + 'px;display:flex;align-items:center;">' + dvLedTextSvg(dep.line, 2, C.led, true) + '</div>'
      + '<div style="position:absolute;left:' + (8 + lineW2) + 'px;top:0;height:' + rowH + 'px;display:flex;align-items:center;">' + dvLedTextSvg(destTxt, 2, C.led, true) + '</div>'
      + '<div style="position:absolute;right:8px;top:0;height:' + rowH + 'px;display:flex;align-items:center;">' + dvLedTextSvg(String(dep.time), 2, C.led, true) + '</div>'
      + '</div>';
  }).join('');
  return dvWrap(html, DV_LED);
}

// ---------- MVG München (display_mvg.cpp) ----------
function dvMvgHTML(colour, data, rows, previewEl) {
  var BG = '#204baf';
  previewEl.style.background = BG;
  previewEl.style.backgroundImage = 'none';
  var headerH = 18;
  var rowH = Math.floor((170 - headerH) / rows);
  var stationName = (typeof stations !== 'undefined' && stations[0] && stations[0].stopName) || 'Station';
  var html = '';
  html += '<div style="position:absolute;left:0;top:0;width:320px;height:' + headerH + 'px;border-bottom:2px solid #fff;display:flex;align-items:center;justify-content:space-between;padding:0 8px;color:#fff;font-weight:600;font-size:11px;">'
    + '<span style="overflow:hidden;white-space:nowrap;">' + escapeHtmlFt(stationName) + '</span><span>Min</span></div>';
  html += data.map(function(dep, i) {
    var l = String(dep.line || '').toUpperCase();
    // Badge fuer JEDE Linie mit Farbe, nicht nur U-Bahn (Kunde Patrick 19.10.2026: Tram 14
    // rosa, 18 gruen wie im Netzplan). Reihenfolge wie in der Firmware (display_mvg.cpp):
    // Server-Linienfarbe zuerst, dann die gemerkte Farbe der Station, dann die MVG-Tabelle.
    var uCol = dvLineColorCss(dep.lineColor);
    var uTxt = dvLineColorCss(dep.lineTextColor);
    if (!uCol && typeof _lineColorMap !== 'undefined') {
      var _e = _lineColorMap[String(dep.line == null ? '' : dep.line).trim()];
      if (_e) { uCol = _e.c; uTxt = uTxt || _e.t; }
    }
    if (!uCol && typeof MVG_LINE_COLORS !== 'undefined' && MVG_LINE_COLORS[l]) {
      uCol = '#' + MVG_LINE_COLORS[l];
      if (typeof MVG_DARK_TEXT_LINES !== 'undefined' && MVG_DARK_TEXT_LINES[l]) uTxt = '#000';
    }
    if (!uTxt) uTxt = '#fff';
    var lineHtml = uCol
      ? '<span style="background:' + uCol + ';border:2px solid #fff;box-shadow:inset 0 0 0 1px ' + uCol + ', inset 0 0 0 2px #fff;color:' + uTxt + ';font-weight:700;font-size:15px;height:32px;display:inline-flex;align-items:center;padding:0 8px;">' + escapeHtmlFt(dep.line) + '</span>'
      : '<span style="color:#fff;font-weight:600;font-size:19px;">' + escapeHtmlFt(dep.line) + '</span>';
    return '<div style="position:absolute;left:0;top:' + (headerH + i * rowH) + 'px;width:320px;height:' + rowH + 'px;display:flex;align-items:center;padding:0 8px;gap:10px;color:#fff;">'
      + lineHtml
      + '<span style="flex:1;overflow:hidden;white-space:nowrap;font-weight:600;font-size:19px;">' + escapeHtmlFt(dep.dest) + '</span>'
      + '<span style="font-weight:600;font-size:19px;">' + dep.time + '</span></div>';
  }).join('');
  return dvWrap(html, DV_POPPINS);
}

// ---------- CH/LI (display_chli.cpp: Navy, Zebra, Badge mit weißem Rahmen, Minuten mit ') ----------
function dvChliHTML(colour, data, rows, previewEl) {
  var BG = '#09163a', ALT = '#182e68';
  previewEl.style.background = BG;
  previewEl.style.backgroundImage = 'none';
  var kopf = dvKopfHoehe(colour);
  var rowH = Math.floor((170 - kopf) / rows);
  var big = (rows <= 3);
  var html = kopf ? dvKopfBalkenHTML(dvKopfText(colour), '#ffffff', BG, DV_POPPINS, 14, 600) : '';
  html += data.map(function(dep, i) {
    var rowBg = (i % 2 === 1) ? ALT : BG;
    var l = String(dep.line || '');
    var bBg = '#1c5abe', bFg = '#fff';
    if (/^s/i.test(l)) { bBg = '#fff'; bFg = '#000'; }
    else if (l === '11') { bBg = '#ffcc00'; bFg = '#000'; }
    var badgeH = big ? 30 : 22, badgeFs = big ? 15 : 12;
    var destFs = big ? 15 : 10, cdFs = big ? 24 : 12;
    return '<div style="position:absolute;left:0;top:' + (kopf + i * rowH) + 'px;width:320px;height:' + rowH + 'px;background:' + rowBg + ';display:flex;align-items:center;padding:0 8px;gap:8px;color:#fff;">'
      + '<span style="background:' + bBg + ';color:' + bFg + ';border:1px solid #fff;border-radius:' + (big ? 6 : 5) + 'px;height:' + badgeH + 'px;min-width:' + (big ? 40 : 30) + 'px;display:inline-flex;align-items:center;justify-content:center;padding:0 6px;font-weight:700;font-size:' + badgeFs + 'px;">' + escapeHtmlFt(dep.line) + '</span>'
      + '<span style="flex:1;overflow:hidden;white-space:nowrap;font-weight:' + (big ? 600 : 400) + ';font-size:' + destFs + 'px;">' + escapeHtmlFt(dep.dest) + '</span>'
      + '<span style="font-weight:700;font-size:' + cdFs + 'px;">' + dep.time + "'" + '</span></div>';
  }).join('');
  return dvWrap(html, DV_POPPINS);
}

// ---------- DB S-Bahn (display_sbahn_berlin.cpp, seit 08.11.2026 wie die Berliner Anzeiger) ----------
// Blaue Flaeche ohne Zebrastreifen, Linie als runde Pille in der Linienfarbe vom Server, Ziel
// und Minuten (ohne "min") in Asap Condensed wie das DB-Fernverkehrs-Display. Masse und
// Regeln 1:1 aus der Firmware, Breiten aus den Glyphentabellen (asap16/20/24), Text als SVG
// auf der Grundlinie des Geraets. Webschrift 16/20/24 px = Geraeteschrift 16/20/24pt.
var DV_ASAP = "'Asap Condensed','Arial Narrow',Arial,sans-serif";
var DV_ASAP_CAP = { asap16: 12, asap20: 15, asap24: 17 };
var DV_ASAP_PX = { asap16: 16, asap20: 20, asap24: 24 };
function dvAsapText(x, base, schrift, farbe, text, anker) {
  return '<text x="' + x + '" y="' + base + '" font-size="' + DV_ASAP_PX[schrift] + '" font-weight="500" fill="' + farbe + '"'
    + (anker ? ' text-anchor="' + anker + '"' : '') + '>' + escapeHtmlFt(text) + '</text>';
}
// Grundlinie, auf der die Versalhoehe mittig in [oben, oben + hoehe] steht (digitCenteredBaseline)
function dvAsapMitte(schrift, oben, hoehe) { return oben + Math.floor((hoehe + DV_ASAP_CAP[schrift]) / 2); }
// Mit Punkt auf die Breite kuerzen, wie kuerze() am Geraet
function dvAsapKuerzen(schrift, text, breite) {
  var t = String(text);
  if (dvGeraetBreite(schrift, t) <= breite) return t;
  while (t.length > 1 && dvGeraetBreite(schrift, t + '.') > breite) t = t.slice(0, -1);
  return t.trim() + '.';
}
// Linienfarbe ohne Server-Farbe: Tabelle nach Verkehrsmittel (fallbackLineColor)
function dvSBahnErsatzfarbe(line) {
  var l = String(line || '').toUpperCase().trim(), n = l.length;
  if (!n) return '#505050';
  var a = l.charAt(0), z2 = n >= 2 && /\d/.test(l.charAt(1));
  if (a === 'U' && z2) return '#0064b4';
  if (a === 'S' && z2) return '#009640';
  if (['ICE', 'IC', 'EC', 'TGV', 'RJ', 'RJX'].indexOf(l) >= 0) return '#c80000';
  if (l === 'NJ' || l === 'EN') return '#1e1e64';
  if (a === 'R' && n >= 2 && (l.charAt(1) === 'E' || l.charAt(1) === 'B' || z2)) return '#646464';
  if (a === 'N') return '#282828';
  if (a === 'F' && z2) return '#00a0c8';
  if (l === 'WLB') return '#0078c8';
  var z = l.charAt(n - 1);
  if (n >= 2 && (z === 'A' || z === 'B')) return '#005a8c';
  if (/^\d{3}$/.test(l)) return '#005a8c';
  if (n === 1 || /^\d\d$/.test(l)) return '#dc2828';
  return '#505050';
}
function dvHexRgb(css) {
  var n = parseInt(String(css).substring(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
// Hintergrund nach Feld t wie setColorVariant der Firmware: 1 Blau, 2 Hellblau, 3 Dunkelblau
var DV_SBAHN_GRUND = { 1: '#003cb4', 2: '#2878e1', 3: '#001e64' };
// Eigene Linienfarben aus c<stil>|P ("Linie:flaeche:schrift", komma-getrennt), wie
// setPerLineBadgeColors der Firmware. Die Berliner S-Bahn-Pille und die niederlaendische
// Flaeche lesen dasselbe Feld, jede aus ihrem eigenen Stil-Segment.
// Gattung einer Linie wie in der Firmware (DisplayRenderer::linienGattung): die Buchstaben am
// Anfang, gross. "S2" -> "S", "RB 15" -> "RB", "ICE 597" -> "ICE", "11" -> "" (keine Gattung).
function dvLinienGattung(ln) {
  var m = /^[A-Za-z]+/.exec(String(ln == null ? '' : ln).replace(/^ +/, ''));
  return m ? m[0].toUpperCase() : '';
}
// Eigene Farbe einer Linie wie farbeFuerLinie der Firmware (ab 2.7.3): zuerst die Linie selbst,
// sonst ihre Gattung ("S*" = alle S-Linien). Eine eigene Linie geht also der Gattung vor.
function dvFarbeFuerLinie(tabelle, ln) {
  if (!tabelle) return null;
  ln = String(ln == null ? '' : ln);
  if (Object.prototype.hasOwnProperty.call(tabelle, ln) && tabelle[ln]) return tabelle[ln];
  var g = dvLinienGattung(ln);
  return (g && tabelle[g + '*']) || null;
}
function dvEigeneLinienFarben(colour) {
  // dsVal des Konfigurators parst Zahlen und gaebe fuer die Liste nichts zurueck; in
  // anzeigen.html haelt es sie als Text. Darum zuerst dsStrVal fragen.
  var roh = (typeof dsStrVal === 'function') ? dsStrVal(colour, 'P') : undefined;
  if (roh == null && typeof dsVal === 'function') roh = dsVal(colour, 'P');
  var raus = {};
  String(roh == null ? '' : roh).split(',').forEach(function (x) {
    var st = x.split(':');
    var ln = (st[0] || '').trim();
    if (/\*$/.test(ln)) ln = ln.toUpperCase();   // Gattung ("s*" = "S*"), wie farbSchluessel
    var bg = dvLineColorCss(st[1]);
    if (ln && bg) raus[ln] = { bg: bg, fg: dvLineColorCss(st[2]) };
  });
  return raus;
}
function dvSBerlinHTML(colour, data, rows, previewEl) {
  var BG = DV_SBAHN_GRUND[dvSetting(colour, 'ftTxtCol_', 't', 1)] || DV_SBAHN_GRUND[1];
  var eigene = dvEigeneLinienFarben(colour);
  previewEl.style.background = BG;
  previewEl.style.backgroundImage = 'none';
  var kopf = dvKopfHoehe(colour);
  var rowH = Math.floor((170 - kopf) / rows);
  var M = rowH < 40
    ? { pille: 'asap16', ziel: 'asap20', zielKlein: 'asap16', zeit: 'asap20', pillH: 22 }
    : { pille: 'asap20', ziel: 'asap24', zielKlein: 'asap20', zeit: 'asap24', pillH: rowH >= 50 ? 30 : 28 };
  var zeilen = data.slice(0, rows);
  // Alle Pillen einer Seite gleich breit; lange Namen in der kleineren Schrift
  var pf = M.pille, breit = 0;
  for (var stufe = 0; stufe < 2; stufe++) {
    breit = 0;
    zeilen.forEach(function (d) { if (d && d.line) breit = Math.max(breit, dvGeraetBreite(pf, d.line)); });
    if (breit + M.pillH <= 90 || pf === 'asap16') break;
    pf = 'asap16';
  }
  var pillW = Math.min(110, Math.max(2 * M.pillH, breit + M.pillH));
  var bgRgb = dvHexRgb(BG);
  var html = zeilen.map(function (dep, i) {
    if (!dep || !dep.line) return '';
    var pillH = M.pillH, py = Math.floor((rowH - pillH) / 2);
    var bg = dvLineColorCss(dep.lineColor), fg = dvLineColorCss(dep.lineTextColor);
    var eigen = dvFarbeFuerLinie(eigene, dep.line);
    if (eigen) { bg = eigen.bg; fg = eigen.fg; }
    if (!bg) { bg = dvSBahnErsatzfarbe(dep.line); fg = fg || '#ffffff'; }
    else if (!fg) {
      var c = dvHexRgb(bg);
      fg = (c[0] * 299 + c[1] * 587 + c[2] * 114 > 150000) ? '#000000' : '#ffffff';
    }
    var cr = dvHexRgb(bg);
    var nah = Math.abs(cr[0] - bgRgb[0]) / 8 + Math.abs(cr[1] - bgRgb[1]) / 8 + Math.abs(cr[2] - bgRgb[2]) / 8 < 6;
    var name = String(dep.line);
    while (name.length > 1 && dvGeraetBreite(pf, name) > pillW - pillH / 2) name = name.slice(0, -1);
    var pille = '<g>'
      + (nah ? '<rect x="5" y="' + (py - 1) + '" width="' + (pillW + 2) + '" height="' + (pillH + 2) + '" rx="' + (pillH / 2 + 1) + '" fill="#ffffff"/>' : '')
      + '<rect x="6" y="' + py + '" width="' + pillW + '" height="' + pillH + '" rx="' + (pillH / 2) + '" fill="' + bg + '"/>'
      + dvAsapText(6 + pillW / 2, dvAsapMitte(pf, py, pillH), pf, fg, name, 'middle') + '</g>';
    // Zeit rechts, mindestens zwei Ziffern Platz; Verspaetung als "+X" davor
    var rechts = 312, zeit = String(dep.time);
    var platz1 = Math.max(dvGeraetBreite(M.zeit, '00'), dvGeraetBreite(M.zeit, zeit));
    var base = dvAsapMitte(M.zeit, 0, rowH);
    var verz = parseInt(dep.delay, 10) || 0;
    var links = rechts - platz1, plus = '';
    var zeitFarbe = '#ffffff';
    if (verz > 0) {
      var farbe = verz >= 12 ? '#ff5050' : '#ffa000';
      if (verz >= 5) zeitFarbe = farbe;
      links = rechts - platz1 - 6 - dvGeraetBreite(M.zeit, '+' + verz);
      plus = dvAsapText(links, base, M.zeit, farbe, '+' + verz, '');
    }
    var zielX = 6 + pillW + 9, platz = links - 10 - zielX;
    var ziel = String(dep.dest || '').replace(/\n/g, ' ').replace(/,/g, ' ').trim();
    var zf = M.ziel;
    if (dvGeraetBreite(zf, ziel) > platz) zf = M.zielKlein;
    ziel = dvAsapKuerzen(zf, ziel, platz);
    // Reihenfolge der Kinder: Pille, Ziel, (+X), Zeit. Die Null-Darstellung der Vorschau
    // (nullBlinken) nimmt das zweite als Ziel und das letzte als Zahl.
    return '<svg style="position:absolute;left:0;top:' + (kopf + i * rowH) + 'px;font-family:' + DV_ASAP + ';" width="320" height="' + rowH + '" viewBox="0 0 320 ' + rowH + '">'
      + pille
      + dvAsapText(zielX, dvAsapMitte(zf, 0, rowH), zf, '#ffffff', ziel, '')
      + plus
      + dvAsapText(rechts, base, M.zeit, zeitFarbe, zeit, 'end')
      + '</svg>';
  }).join('');
  // Weisser Balken, Text im Blau der Variante (invertiert), Asap Condensed Medium.
  if (kopf) html = dvKopfBalkenHTML(dvKopfText(colour), '#ffffff', BG, DV_ASAP, 17, 500) + html;
  return dvWrap(html, DV_ASAP);
}

// ---------- DB Fernverkehr (display_db_fern.cpp, seit 08.11.2026 wie die Anzeiger in Muenchen) ----------
// Ab zwei Zeilen zwei Zuege nebeneinander mit dunkelblauem Steg, mit einer Zeile ein Zug ueber
// den ganzen Schirm samt Wagenreihung. Kopfbalken weiss, Zugnummer in grauer Bubble rechts.
function dvDbFernZeit(dep) {
  if (dep.plan) return dep.plan;
  var d = new Date(Date.now() + (parseInt(dep.time, 10) || 0) * 60000);
  return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}
function dvDbFernIst(plan, verz) {
  if (!(verz > 0) || !/^\d\d:\d\d/.test(plan)) return plan;
  var m = parseInt(plan.substring(0, 2), 10) * 60 + parseInt(plan.substring(3, 5), 10) + verz;
  m %= 1440;
  return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
}
function dvDbFernHatWagen(dep) {
  var t = String(dep.vehicleType || dep.vt || '').toLowerCase();
  if (/bus|tram|metro|subway/.test(t)) return false;
  var l = String(dep.line || '').trim();
  return l !== '' && !/^\d+$/.test(l);
}
function dvDbFernFeld(dep, x0, w, haelfte) {
  var BG = '#003399', DIM = '#a0b9dc';
  var rand = haelfte ? 5 : 8, L = x0 + rand, R = x0 + w - rand, innen = R - L;
  var via = String(dep.via || '').replace(/ \u00b7 /g, ' - ').replace(/,/g, ' -').replace(/\s+/g, ' ').trim();
  var zielText = String(dep.dest || '').trim();
  if (via === zielText) via = '';
  else if (zielText && via.slice(-(zielText.length + 3)) === ' - ' + zielText) via = via.slice(0, -(zielText.length + 3));
  var wagen = !haelfte && dvDbFernHatWagen(dep);
  var o = '';
  // Kopf: ganzer Schirm "Faehrt ueber ...", in der Haelfte das Gleis (ohne Gleis die Route)
  o += '<rect x="' + x0 + '" y="0" width="' + w + '" height="22" fill="#ffffff"/>';
  // Ohne Zwischenhalte nie "Faehrt ueber <Ziel>" (Paul 08.11.2026): dann das Gleis, sonst leer
  var kopfGleis = !!dep.platform && (haelfte || !via);
  var kopf = kopfGleis ? 'Gleis ' + dep.platform : (via ? 'F\u00e4hrt \u00fcber ' + via : '');
  while (dvGeraetBreite('asap16', kopf) > innen && kopf.lastIndexOf(' - ') > 12) kopf = kopf.substring(0, kopf.lastIndexOf(' - '));
  o += dvAsapText(L, dvAsapMitte('asap16', 0, 22), 'asap16', '#000000', dvAsapKuerzen('asap16', kopf, innen), '');
  // Zeile 2: Uhrzeit, Verspaetung, (Gleis), Zugnummer in grauer Bubble rechts
  var z2Y = 25, z2H = 20;
  var zeit = dvDbFernZeit(dep);
  var verz = parseInt(dep.delay, 10) || 0;
  var ist = verz > 0 ? dvDbFernIst(zeit, verz) : '';
  var plus = verz > 0 ? '+' + verz : '';
  var zug = String(dep.line || '') + (dep.trainNumber ? ' ' + dep.trainNumber : '');
  var gleis = (!kopfGleis && dep.platform) ? 'Gl. ' + dep.platform : '';
  var istW = (!ist || ist === zeit) ? 0 : dvGeraetBreite('asap24', ist) + 6;
  var plusW = plus ? dvGeraetBreite('asap16', plus) + 6 : 0;
  var gleisW = gleis ? dvGeraetBreite('asap16', gleis) + 8 : 0;
  var bubbleW = dvGeraetBreite('asap16', zug) + 10;
  var kurz = istW === 0, klein = false;
  var belegt = function () {
    return dvGeraetBreite(klein ? 'asap20' : 'asap24', zeit) + (verz > 0 ? 4 + (kurz ? plusW : istW) : 0) + 6 + gleisW + bubbleW;
  };
  if (belegt() > innen) kurz = true;
  if (belegt() > innen) klein = true;
  if (belegt() > innen && zug !== String(dep.line || '')) { zug = String(dep.line || ''); bubbleW = dvGeraetBreite('asap16', zug) + 10; }
  var bx = R - bubbleW, b16 = dvAsapMitte('asap16', z2Y, z2H);
  o += '<rect x="' + bx + '" y="' + z2Y + '" width="' + bubbleW + '" height="' + z2H + '" rx="5" fill="#80889c"/>';
  o += dvAsapText(bx + bubbleW / 2, b16, 'asap16', '#ffffff', zug, 'middle');
  if (gleis) o += dvAsapText(bx - gleisW, b16, 'asap16', DIM, gleis, '');
  var zf = klein ? 'asap20' : 'asap24', zb = dvAsapMitte(zf, z2Y, z2H), capZ = DV_ASAP_CAP[zf];
  o += dvAsapText(L, zb, zf, '#ffffff', zeit, '');
  if (verz > 0) {
    var x = L + dvGeraetBreite(zf, zeit) + 4;
    if (!kurz) {
      o += '<rect x="' + x + '" y="' + (zb - capZ - 3) + '" width="' + istW + '" height="' + (capZ + 6) + '" rx="2" fill="#ffffff"/>';
      o += dvAsapText(x + 3, zb, 'asap24', BG, ist, '');
    } else {
      var kh = 12 + 6, ky = zb - Math.floor(capZ / 2) - kh / 2;
      o += '<rect x="' + x + '" y="' + ky + '" width="' + plusW + '" height="' + kh + '" rx="2" fill="#ffffff"/>';
      o += dvAsapText(x + 3, dvAsapMitte('asap16', ky, kh), 'asap16', BG, plus, '');
    }
  }
  // Ziel: ganzer Schirm eine Zeile, Haelfte bis zwei; 24, 20, 16, dann gekuerzt
  var ziel = String(dep.dest || '').replace(/\n/g, ' ').trim() || '-';
  var maxZ = haelfte ? 2 : 1, zeilen = null, zs = 'asap16';
  var trenn = function (s, t) {
    var sp = t.lastIndexOf(' ');
    while (sp > 0 && dvGeraetBreite(s, t.substring(0, sp)) > innen) sp = t.lastIndexOf(' ', sp - 1);
    return sp;
  };
  ['asap24', 'asap20', 'asap16'].some(function (s) {
    if (dvGeraetBreite(s, ziel) <= innen) { zeilen = [ziel]; zs = s; return true; }
    if (maxZ < 2) return false;
    var sp = trenn(s, ziel);
    if (sp > 0 && dvGeraetBreite(s, ziel.substring(sp + 1)) <= innen) { zeilen = [ziel.substring(0, sp), ziel.substring(sp + 1)]; zs = s; return true; }
    return false;
  });
  if (!zeilen) {
    zs = 'asap16';
    var sp = maxZ >= 2 ? trenn(zs, ziel) : -1;
    zeilen = sp > 0 ? [ziel.substring(0, sp), dvAsapKuerzen(zs, ziel.substring(sp + 1), innen)] : [dvAsapKuerzen(zs, ziel, innen)];
  }
  var yAdv = { asap16: 18, asap20: 23, asap24: 28 };
  var y = z2Y + z2H + 4 + DV_ASAP_CAP[zs];
  zeilen.forEach(function (t, i) {
    if (i > 0) y += yAdv[zs] - 2;
    o += dvAsapText(L, y, zs, '#ffffff', t, '');
  });
  // Zwischenhalte, gedimmt, so viele Zeilen wie Platz ist
  if (via) {
    var grenze = wagen ? 170 - 44 : 169, b = y + 6 + 12, rest = via;
    while (rest && b + 4 <= grenze) {
      var z = rest, naechste = '';
      while (dvGeraetBreite('asap16', z) > innen && z.lastIndexOf(' - ') > 0) {
        var st = z.lastIndexOf(' - ');
        naechste = z.substring(st + 3) + (naechste ? ' - ' + naechste : '');
        z = z.substring(0, st);
      }
      o += dvAsapText(L, b, 'asap16', DIM, dvAsapKuerzen('asap16', z, innen), '');
      rest = naechste;
      b += 18;
    }
  }
  // Wagenreihung (nur ganzer Schirm, nur Zuege): Umrisse wie am Geraet, schematisch
  if (wagen) {
    var tt = String(dep.line || '').toUpperCase();
    var n = tt === 'ICE' ? 12 : (tt === 'IC' || tt === 'EC') ? 10 : (tt === 'RJ' || tt === 'RJX') ? 9 : (tt === 'NJ' || tt === 'EN') ? 8 : 6;
    var erste = tt === 'ICE' || tt === 'RJ' || tt === 'RJX' ? 3 : (n === 6 ? 1 : 2);
    var ww = Math.max(14, Math.min(24, Math.floor((312 - (n - 1) * 2) / n)));
    var tot = n * ww + (n - 1) * 2, sx = 4 + Math.floor((312 - tot) / 2), wy = 170 - 40, wh = Math.max(14, Math.floor(38 * 55 / 100));
    o += '<line x1="' + L + '" y1="128.5" x2="' + R + '" y2="128.5" stroke="#0046b4"/>';
    for (var k = 0; k < n; k++) {
      var wx = sx + k * (ww + 2);
      o += '<rect x="' + (wx + 0.5) + '" y="' + (wy + 0.5) + '" width="' + (ww - 1) + '" height="' + (wh - 1) + '" fill="' + (k < erste ? '#ffffff' : 'none') + '" stroke="#ffffff"/>';
      o += '<text x="' + (wx + ww / 2) + '" y="' + (wy + wh / 2 + 4) + '" font-size="9" text-anchor="middle" fill="' + (k < erste ? BG : '#ffffff') + '" font-family="monospace">' + (k + 1) + '</text>';
    }
    'ABCDEF'.split('').forEach(function (c, k) {
      o += '<text x="' + (sx + k * Math.floor(tot / 6) + Math.floor(tot / 12)) + '" y="' + (wy + wh + 11) + '" font-size="9" text-anchor="middle" fill="' + DIM + '" font-family="monospace">' + c + '</text>';
    });
  }
  return o;
}
function dvDbFernHTML(colour, data, rows, previewEl) {
  var BG = '#003399';
  previewEl.style.background = BG;
  previewEl.style.backgroundImage = 'none';
  var echte = (data || []).filter(function (d) { return d && d.line; });
  if (!echte.length) echte = [{ line: 'ICE', trainNumber: '1000', dest: 'Berlin Gesundbrunnen', time: 15, platform: '20' }];
  var o;
  if (rows >= 2 && echte.length >= 2) {
    var halb = Math.floor((320 - 4) / 2);
    o = dvDbFernFeld(echte[0], 0, halb, true) + dvDbFernFeld(echte[1], 320 - halb, halb, true)
      + '<rect x="' + halb + '" y="0" width="' + (320 - 2 * halb) + '" height="170" fill="#001648"/>';
  } else {
    o = dvDbFernFeld(echte[0], 0, 320, false);
  }
  return dvWrap('<svg style="position:absolute;left:0;top:0;font-family:' + DV_ASAP + ';" width="320" height="170" viewBox="0 0 320 170">' + o + '</svg>', DV_ASAP);
}

// ---------- Paper White (display_paperwhite.cpp: t = 1 komplett weiß, 2 weiß/schwarz, 3 weiß/hellgrau) ----------
function dvPaperWhiteHTML(colour, data, rows, previewEl) {
  var variant = dvSetting(colour, 'ftTxtCol_', 't', 1);
  previewEl.style.background = '#ffffff';
  previewEl.style.backgroundImage = 'none';
  var rowH = Math.floor(170 / rows);
  var html = data.map(function(dep, i) {
    var zebra = (i % 2 === 1);
    var rowBg = '#ffffff', rowText = '#000000';
    if (variant === 2 && zebra) { rowBg = '#1a1a1a'; rowText = '#ffffff'; }
    if (variant === 3 && zebra) { rowBg = '#bbbbbb'; rowText = '#000000'; }
    return '<div style="position:absolute;left:0;top:' + (i * rowH) + 'px;width:320px;height:' + rowH + 'px;background:' + rowBg + ';color:' + rowText + ';display:flex;align-items:center;padding:0 12px;gap:10px;">'
      + '<span style="font-weight:600;font-size:19px;min-width:40px;">' + escapeHtmlFt(dep.line) + '</span>'
      + '<span style="flex:1;overflow:hidden;white-space:nowrap;font-weight:600;font-size:15px;">' + escapeHtmlFt(dep.dest) + '</span>'
      + '<span style="font-weight:600;font-size:19px;">' + dep.time + '</span></div>';
  }).join('');
  return dvWrap(html, DV_POPPINS);
}

// ---------- Salzburg AG (display_salzburg.cpp: Zeilen abwechselnd schwarz/weiß invertiert) ----------
function dvSalzburgHTML(colour, data, rows, previewEl) {
  previewEl.style.background = '#000000';
  previewEl.style.backgroundImage = 'none';
  var rowH = Math.floor(170 / rows);
  var html = data.map(function(dep, i) {
    var black = (i % 2 === 0);
    var rowBg = black ? '#000' : '#fff', rowText = black ? '#fff' : '#000';
    return '<div style="position:absolute;left:0;top:' + (i * rowH) + 'px;width:320px;height:' + rowH + 'px;background:' + rowBg + ';color:' + rowText + ';display:flex;align-items:center;padding:0 10px;gap:10px;">'
      + '<span style="font-weight:600;font-size:19px;min-width:40px;">' + escapeHtmlFt(dep.line) + '</span>'
      + '<span style="flex:1;overflow:hidden;white-space:nowrap;font-weight:600;font-size:15px;">' + escapeHtmlFt(dep.dest) + '</span>'
      + '<span style="font-weight:600;font-size:19px;">' + (dep.timeStr || dep.time) + '</span></div>';
  }).join('');
  return dvWrap(html, DV_POPPINS);
}

// ---------- Holding Graz (display_graz.cpp: schlicht, Pixel-Schrift, dünne Trennlinien) ----------
function dvGrazHTML(colour, data, rows, previewEl) {
  var BG = '#19191e';
  previewEl.style.background = BG;
  previewEl.style.backgroundImage = 'none';
  var rowH = Math.floor(170 / rows);
  var big = (rows <= 2);
  // Graz zeichnet mit dem eingebauten GLCD-Font auf ruhigem TFT (kein LED-Glow)
  var html = data.map(function(dep, i) {
    var sep = (i < data.length - 1) ? 'border-bottom:1px solid #32323a;' : '';
    if (big) {
      var cdW = dvLedWidth(String(dep.time), 4);
      var destMaxB = 320 - 100 - cdW - 30;
      var destTxtB = dvLedWrap2(dep.dest, Math.max(3, Math.floor(destMaxB / 12)))[0];
      return '<div style="position:absolute;left:0;top:' + (i * rowH) + 'px;width:320px;height:' + rowH + 'px;' + sep + '">'
        + '<div style="position:absolute;left:10px;top:0;height:' + rowH + 'px;display:flex;align-items:center;">' + dvLedTextSvg(dep.line, 4, '#fff', false) + '</div>'
        + '<div style="position:absolute;left:100px;top:0;height:' + rowH + 'px;display:flex;align-items:center;">' + dvLedTextSvg(destTxtB, 2, '#fff', false) + '</div>'
        + '<div style="position:absolute;right:10px;top:0;height:' + rowH + 'px;display:flex;align-items:center;">' + dvLedTextSvg(String(dep.time), 4, '#fff', false) + '</div></div>';
    }
    var lineW2 = Math.max(40, dvLedWidth(dep.line, 2) + 8);
    var cdW2 = dvLedWidth(String(dep.time), 2);
    var destMax2 = 320 - 8 - lineW2 - cdW2 - 24;
    var destTxt2 = dvLedWrap2(dep.dest, Math.max(3, Math.floor(destMax2 / 12)))[0];
    return '<div style="position:absolute;left:0;top:' + (i * rowH) + 'px;width:320px;height:' + rowH + 'px;' + sep + '">'
      + '<div style="position:absolute;left:8px;top:0;height:' + rowH + 'px;display:flex;align-items:center;">' + dvLedTextSvg(dep.line, 2, '#fff', false) + '</div>'
      + '<div style="position:absolute;left:' + (8 + lineW2) + 'px;top:0;height:' + rowH + 'px;display:flex;align-items:center;">' + dvLedTextSvg(destTxt2, 2, '#fff', false) + '</div>'
      + '<div style="position:absolute;right:8px;top:0;height:' + rowH + 'px;display:flex;align-items:center;">' + dvLedTextSvg(String(dep.time), 2, '#fff', false) + '</div></div>';
  }).join('');
  return dvWrap(html, DV_LED);
}

// ---------- SBB (display_sbb.cpp: Perron-Anzeige, Kategorie-Badge, Wagenreihung) ----------
function dvSbbHTML(colour, data, rows, previewEl) {
  var BG = '#264c9a';
  previewEl.style.background = BG;
  previewEl.style.backgroundImage = 'none';
  var dep = data[0] || { line: 'IR16', dest: 'Bern', time: 7 };
  var tp = dvSplitTrainType(dep.line);
  var html = '';
  html += '<div style="position:absolute;left:8px;top:10px;display:flex;align-items:center;gap:10px;">'
    + '<span style="background:#eb0000;color:#fff;border-radius:4px;height:34px;display:inline-flex;align-items:center;padding:0 10px;font-weight:700;font-style:italic;font-size:17px;">' + escapeHtmlFt(tp[0]) + (tp[1] ? ' ' + escapeHtmlFt(tp[1]) : '') + '</span></div>';
  html += '<div style="position:absolute;right:8px;top:10px;color:#fff;font-weight:700;font-size:26px;">' + dvClockStr(false) + '</div>';
  html += '<div style="position:absolute;left:8px;top:58px;right:8px;color:#fff;font-weight:700;font-size:26px;white-space:nowrap;overflow:hidden;">' + escapeHtmlFt(dep.dest) + '</div>';
  if (data[1]) html += '<div style="position:absolute;left:8px;top:94px;right:8px;color:#cdd9f0;font-size:13px;white-space:nowrap;overflow:hidden;">danach ' + escapeHtmlFt(data[1].line) + ' ' + escapeHtmlFt(data[1].dest) + ' in ' + data[1].time + "'" + '</div>';
  // Wagenreihungs-Streifen (weiß) mit Sektoren und Klassen-Blöcken
  html += '<div style="position:absolute;left:0;bottom:0;width:320px;height:26px;background:#fff;display:flex;align-items:center;padding:0 8px;gap:4px;font-size:11px;color:#000;">'
    + '<span style="font-weight:700;">A</span>'
    + '<span style="flex:0 0 34px;height:12px;background:#ffd800;"></span>'
    + '<span style="flex:0 0 34px;height:12px;background:#3c82b4;"></span>'
    + '<span style="flex:0 0 34px;height:12px;background:#c83232;"></span>'
    + '<span style="flex:0 0 34px;height:12px;background:#3c82b4;"></span>'
    + '<span style="font-weight:700;margin-left:auto;">B</span></div>';
  return dvWrap(html, DV_ARIAL);
}

// ---------- WLB Badner Bahn (display_badnerbahn.cpp: Blau-Streifen) ----------
function dvWlbHTML(colour, data, rows, previewEl) {
  previewEl.style.background = '#0078c8';
  previewEl.style.backgroundImage = 'none';
  var rowH = Math.floor(170 / rows);
  var html = '';
  for (var i = 0; i < rows; i++) {
    var dep = data[i];
    var rowBg = (i % 2 === 0) ? '#0078c8' : '#003278';
    html += '<div style="position:absolute;left:0;top:' + (i * rowH) + 'px;width:320px;height:' + rowH + 'px;background:' + rowBg + ';display:flex;align-items:center;padding:0 8px;gap:10px;color:#fff;">';
    if (dep) {
      var isWlb = /^(WLB|BB)/i.test(String(dep.line || ''));
      html += isWlb
        ? '<span style="font-weight:800;font-style:italic;font-family:' + DV_ARIAL + ';font-size:22px;">WLB</span>'
        : '<span style="font-weight:700;font-size:30px;">' + escapeHtmlFt(dep.line) + '</span>';
      html += '<span style="flex:1;overflow:hidden;white-space:nowrap;font-family:' + DV_ARIAL + ';font-weight:700;font-size:16px;">' + escapeHtmlFt(dep.dest) + '</span>';
      html += '<span style="font-weight:700;font-size:30px;">' + dep.time + '</span>';
    }
    html += '</div>';
  }
  return dvWrap(html, DV_POPPINS);
}

// ---------- Paris RATP (display_paris.cpp) ----------
// Wie am Geraet seit 06.11.2026: 1 Zeile, oder nur Abfahrten EINER Linie, ergibt die grosse
// Metro-Ansicht mit erster und zweiter Abfahrt. 2 oder 3 Zeilen ergeben eine Liste, je
// Zeile Linie, Ziel und beide Abfahrten. Die zweite kommt als time2 (null = keine, dann
// "--"); fehlt das Feld ganz (Beispieldaten), wird sie geschaetzt.
// Linie im Kreis in der Linienfarbe vom Server, sonst Gelb mit RATP-Blau.
function dvParisLinie(dep, r, fs) {
  var bg = dvLineColorCss(dep.lineColor) || '#ffcd00';
  var fg = dvLineColorCss(dep.lineTextColor);
  if (!fg) {
    var n = parseInt(bg.substring(1), 16);
    var hell = ((n >> 16) & 255) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114 > 150000;
    fg = hell ? '#003278' : '#ffffff';
  }
  return '<span style="flex:0 0 auto;min-width:' + (2 * r) + 'px;height:' + (2 * r) + 'px;box-sizing:border-box;padding:0 4px;border-radius:' + r + 'px;background:' + bg + ';color:' + fg + ';font-weight:700;font-size:' + fs + 'px;display:inline-flex;align-items:center;justify-content:center;">' + escapeHtmlFt(dep.line) + '</span>';
}
function dvParisZweite(dep, naechste, geschaetzt) {
  if (typeof dep.time2 === 'number') return dep.time2;
  if (dep.time2 === null) return null;
  if (naechste) return naechste.time;
  return geschaetzt;
}
function dvParisHTML(colour, data, rows, previewEl) {
  previewEl.style.background = '#000000';
  previewEl.style.backgroundImage = 'none';
  var gueltig = (data || []).filter(function (d) { return d && d.line && d.time != null && !d.uhr; });
  var dep0 = gueltig[0] || { line: '1', dest: 'La Défense', time: 2 };
  var eineLinie = gueltig.every(function (d) { return d.line === dep0.line && d.dest === dep0.dest; });
  if ((rows || 1) > 1 && !eineLinie) return dvParisListe(gueltig, rows);
  var cd2 = dvParisZweite(dep0, eineLinie ? gueltig[1] : null, dep0.time + 4);
  var l = String(dep0.line || '');
  var isMetro = /^\d{1,2}$/.test(l);
  var mode = isMetro ? 'métro' : (/^T/i.test(l) ? 'tram' : 'bus');
  var html = '';
  // Header (34px, weiß)
  html += '<div style="position:absolute;left:0;top:0;width:320px;height:34px;background:#fff;display:flex;align-items:center;padding:0 10px;gap:6px;">';
  if (isMetro) html += '<span style="flex:0 0 auto;width:24px;height:24px;border-radius:50%;background:#003278;color:#fff;font-weight:700;font-size:15px;display:inline-flex;align-items:center;justify-content:center;">M</span>';
  html += dvParisLinie(dep0, 12, 14);
  html += '<span style="flex:1;color:#003278;font-weight:600;font-size:13px;white-space:nowrap;overflow:hidden;margin-left:2px;">' + escapeHtmlFt(dep0.dest) + '</span>';
  html += '<span style="flex:0 0 52px;height:20px;background:#000;color:#ffcd00;border-radius:3px;font-size:12px;display:inline-flex;align-items:center;justify-content:center;">' + dvClockStr(false) + '</span>';
  html += '</div>';
  // Labels
  html += '<div style="position:absolute;left:14px;top:44px;color:#fff;font-size:12px;">1er ' + mode + '</div>';
  html += '<div style="position:absolute;left:' + (160 + 14) + 'px;top:44px;color:#fff;font-size:12px;">2e ' + mode + '</div>';
  // Trennbalken (6px, runde Enden), vertikal im Countdown-Bereich
  html += '<div style="position:absolute;left:157px;top:68px;width:6px;height:68px;border-radius:3px;background:#fff;"></div>';
  // Zwei große gelbe Zahlen, je Hälfte zentriert
  html += '<div style="position:absolute;left:0;top:56px;width:160px;height:114px;display:flex;align-items:center;justify-content:center;color:#ffcd00;font-weight:700;font-size:60px;">' + dep0.time + '</div>';
  html += (cd2 == null)
    ? '<div style="position:absolute;left:160px;top:56px;width:160px;height:114px;display:flex;align-items:center;justify-content:center;color:#a0aac8;font-weight:600;font-size:28px;">--</div>'
    : '<div style="position:absolute;left:160px;top:56px;width:160px;height:114px;display:flex;align-items:center;justify-content:center;color:#ffcd00;font-weight:700;font-size:60px;">' + cd2 + '</div>';
  return dvWrap(html, DV_POPPINS);
}
// Liste: weisser Kopf "Prochains passages" mit Uhr, darunter je Zeile Linie, Ziel und die
// beiden Abfahrten in zwei rechtsbuendigen gelben Spalten, getrennt von feinen Linien.
function dvParisListe(gueltig, rows) {
  var kopf = 24, rowH = Math.floor((170 - kopf) / rows);
  var r = Math.min(Math.floor(rowH / 2) - 6, 15);
  var zielFs = rows <= 2 ? 16 : 13;
  var html = '<div style="position:absolute;left:0;top:0;width:320px;height:' + kopf + 'px;background:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 10px;box-sizing:border-box;">'
    + '<span style="color:#003278;font-weight:600;font-size:11px;">Prochains passages</span>'
    + '<span style="width:52px;height:20px;background:#000;color:#ffcd00;border-radius:3px;font-size:12px;display:inline-flex;align-items:center;justify-content:center;">' + dvClockStr(false) + '</span></div>';
  for (var i = 0; i < rows; i++) {
    var top = kopf + i * rowH;
    if (i > 0) html += '<div style="position:absolute;left:10px;top:' + top + 'px;width:300px;height:1px;background:#505064;"></div>';
    var d = gueltig[i];
    if (!d) continue;
    var t2 = dvParisZweite(d, null, d.time + 7);
    html += '<div style="position:absolute;left:10px;top:' + top + 'px;width:300px;height:' + rowH + 'px;display:flex;align-items:center;gap:10px;">'
      + dvParisLinie(d, r, rows <= 2 ? 15 : 13)
      + '<span style="flex:1;min-width:0;color:#fff;font-weight:600;font-size:' + zielFs + 'px;white-space:nowrap;overflow:hidden;">' + escapeHtmlFt(d.dest) + '</span>'
      + '<span style="flex:0 0 36px;text-align:right;color:#ffcd00;font-weight:700;font-size:27px;">' + d.time + '</span>'
      + '<span style="flex:0 0 36px;text-align:right;font-weight:' + (t2 == null ? 600 : 700) + ';font-size:27px;color:' + (t2 == null ? '#a0aac8' : '#ffcd00') + ';">' + (t2 == null ? '--' : t2) + '</span>'
      + '</div>';
  }
  return dvWrap(html, DV_POPPINS);
}

// ---------- Straba-Ansicht (display_straba.cpp: farbige Voll-Badges, große + kleine Zeile) ----------
function dvStrabaHTML(colour, data, rows, previewEl) {
  previewEl.style.background = '#1e1e1e';
  previewEl.style.backgroundImage = 'none';
  var lineCol = function(l) {
    l = String(l || '').toUpperCase();
    if (l === 'U1') return '#e31e25'; if (l === 'U2') return '#5a3782';
    if (l === 'U3') return '#ef801e'; if (l === 'U4') return '#009640';
    if (l === 'U6') return '#874e2a'; if (/^U/.test(l)) return '#0064b4';
    if (/^\d+$/.test(l)) return '#c41e24';
    return '#1a3b6f';
  };
  var html = '<div style="width:100%;height:100%;display:flex;flex-direction:column;">'
    + data.map(function(dep, i) {
      var col = lineCol(dep.line);
      var t2 = dep.time2 || (dep.time + 8);
      return '<div style="flex:1;display:flex;flex-direction:column;justify-content:center;padding:2px 8px;' + (i < data.length - 1 ? 'border-bottom:1px solid #333;' : '') + '">'
        + '<div style="display:flex;align-items:center;gap:6px;margin-bottom:2px;">'
        + '<span style="background:' + col + ';border-radius:4px;padding:1px 7px;min-width:30px;text-align:center;font-weight:700;font-size:16px;color:#fff;">' + escapeHtmlFt(dep.line) + '</span>'
        + '<span style="flex:1;font-size:14px;color:#fff;font-weight:600;overflow:hidden;white-space:nowrap;">' + escapeHtmlFt(dep.dest) + '</span>'
        + '<span style="font-weight:700;font-size:20px;color:#fff;">' + dep.time + '</span></div>'
        + '<div style="display:flex;align-items:center;gap:6px;padding-left:8px;">'
        + '<span style="background:' + col + ';border-radius:3px;padding:0 4px;min-width:20px;text-align:center;font-weight:700;font-size:9px;color:#fff;">' + escapeHtmlFt(dep.line) + '</span>'
        + '<span style="flex:1;font-size:10px;color:#b4b4b4;overflow:hidden;white-space:nowrap;">' + escapeHtmlFt(dep.dest2 || dep.dest) + '</span>'
        + '<span style="font-weight:700;font-size:12px;color:#b4b4b4;">' + t2 + '</span></div></div>';
    }).join('') + '</div>';
  return dvWrap(html, DV_POPPINS);
}

// ---------- Bodo / German City (display_bodo.cpp, display_german_city.cpp) ----------
// Beide sind exakt das Layout des Eigenen Displays (display_free_color ist eine Kopie
// von Bodo) → derselbe Renderer mit festen Farben. German City: dunkelgrünes Badge.
// ---------- BODO (display_bodo.cpp: dunkelgrau, blaues Badge, zweizeiliges Ziel) ----------
// Bis 25.10.2026 lief bodo ueber den allgemeinen Freifarben-Renderer. Der trifft die
// FARBEN, nicht aber das Layout: am Geraet haben alle Zeilen ein GLEICH BREITES Badge
// fester Hoehe, der Zieltext darf zweizeilig umbrechen, und der Countdown steht in
// Poppins Bold 24pt rechts. Jetzt 1:1 aus der Firmware nachgebaut.
// Badge-Breite je Linienname (calculateBadgeWidth), das Maximum gilt fuer ALLE Zeilen.
function dvBodoBadgeW(name) {
  var len = String(name == null ? '' : name).length;
  if (len <= 1) return 38;
  if (len === 2) return 54;
  if (len === 3) return 70;
  return 84;
}

function dvBodoHTML(colour, data, rows, previewEl) {
  var BG = '#1e2328', FG = '#ffffff';
  // 19/20 erben das Layout, tragen aber ein gruenes Badge (display_bodo.cpp initColors).
  var BADGE = (colour === 19 || colour === 20) ? '#1b5e20' : '#0089cf';
  previewEl.style.background = BG;
  previewEl.style.backgroundImage = 'none';

  var margin = 8;
  var rowH = Math.floor(170 / rows);
  // Badge: feste Hoehe 38, Breite = groesste Namensbreite + 4, senkrecht zentriert.
  var badgeH = Math.min(38, rowH - 2);
  var maxW = 38;
  data.forEach(function(d) {
    var w = dvBodoBadgeW(d.line);
    if (w > maxW) maxW = w;
  });
  var badgeW = maxW + 4;
  // Der Zieltext beginnt NICHT hinter dem Badge, sondern hinter maxLineNameWidth + 12.
  var destX = margin + maxW + 12;
  var destW = 320 - destX - 55;

  var html = data.map(function(dep, i) {
    var top = i * rowH;
    // Leere Zeile: Paging-Platzhalter, keine Echtzeit oder keine Linie.
    if (!dep.line && dep.time === '') {
      return '<div style="position:absolute;left:0;top:' + top + 'px;width:320px;height:' + rowH + 'px;"></div>';
    }
    var badgeY = Math.round((rowH - badgeH) / 2);
    // Poppins SemiBold 16pt ~ 19px, Medium 12pt ~ 15px, Bold 24pt ~ 34px.
    var d2 = dvDest2(destX, rowH, destW, 19, 4, 15, FG, 500);
    return '<div style="position:absolute;left:0;top:' + top + 'px;width:320px;height:' + rowH + 'px;">'
      + '<div style="position:absolute;left:' + margin + 'px;top:' + badgeY + 'px;'
        + 'width:' + badgeW + 'px;height:' + badgeH + 'px;border-radius:6px;background:' + BADGE + ';'
        + 'color:#fff;display:flex;align-items:center;justify-content:center;'
        + 'font-weight:600;font-size:19px;">' + escapeHtmlFt(dep.line) + '</div>'
      + d2.open + escapeHtmlFt(dep.dest) + d2.close
      + '<div style="position:absolute;right:' + margin + 'px;top:0;height:' + rowH + 'px;'
        + 'display:flex;align-items:center;color:' + FG + ';font-weight:700;font-size:34px;">'
      + dep.time + '</div>'
      + '</div>';
  }).join('');
  return dvWrap(html, DV_POPPINS);
}

// Dispatcher: colour → Nachbildung. null = kein Renderer (generisches Brett).

// ===== Eigenes Display (colour 101-103) ==============================================
// Nachbildung von display_free_color.cpp, 1:1 uebernommen aus dem alten Konfigurator
// (fcDevicePreviewHTML). Alles Aussehen steckt in cfg, das ist ein customrow-Segment:
//   B Hintergrund, T Schrift, U Badge-Rand, H Badge-Hintergrund, V Badge-Schrift,
//   G 1 glatt / 2 Punktraster, F 1 Modern / 2 Classic / 3 Matrix,
//   A 1 Badges / 0 Linienname gross, W 1 Ziel fett, M 1 Ziel mittig statt oben,
//   P Linienfarben je Linie oder Gattung ("S*" = alle S-Linien, ab Firmware 2.7.3), N Name.
var FC_STD = { B: '1e2328', T: 'ffffff', U: '0089cf', H: '0089cf', V: 'ffffff',
               G: '1', F: '1', A: '1', W: '0', M: '0', P: {} };

// Verspaetung "+X" (Schalter d, am Geraet ab Firmware 2.7.2), wie DisplayFreeColor:
// Ziffernbreiten der Abfahrtszahl (xAdvance aus Poppins_Bold24pt7b / Poppins_SemiBold16pt7b)
var FC_ZIFFERN = { bold24: [30, 17, 27, 29, 32, 30, 30, 25, 31, 28],
                   semi16: [21, 11, 17, 18, 20, 21, 20, 17, 20, 20] };
// Helligkeit 0..1000 wie fcHelligkeit am Geraet (Quadrat statt Potenz 2,2)
function fcHelligkeit(hex) {
  var v = parseInt(String(hex || '000000').replace('#', ''), 16) || 0;
  var r = (v >> 16) & 255, g = (v >> 8) & 255, b = v & 255;
  return Math.floor((2126 * r * r + 7152 * g * g + 722 * b * b) / 650250);
}
function fcKontrast10(a, b) {
  var la = fcHelligkeit(a), lb = fcHelligkeit(b);
  if (la < lb) { var t = la; la = lb; lb = t; }
  return Math.floor((la + 50) * 10 / (lb + 50));
}
// Bis +5 orange, ab +6 rot; die hellere oder dunklere Variante, je nachdem was sich vom
// Hintergrund besser abhebt, sonst die Schriftfarbe des Designs (DisplayFreeColor::delayColor)
function fcVerspaetungFarbe(minuten, bg, schrift) {
  var rot = minuten >= 6;
  var hell = rot ? 'ff5050' : 'ffa000', dunkel = rot ? 'be0000' : 'b95500';
  var kh = fcKontrast10(hell, bg), kd = fcKontrast10(dunkel, bg);
  if (kh < 25 && kd < 25) return '#' + schrift;
  return '#' + (kh >= kd ? hell : dunkel);
}

// Hintergrund des Bretts, mit Punktraster wie am Geraet (DOT_SIZE 3, DOT_SPACING 5).
function dvFreeColorBg(cfg) {
  var aus = 'background:#' + cfg.B + ';';
  if (cfg.G !== '2') return aus;
  var bgInt = parseInt(cfg.B, 16);
  var lum = (((bgInt >> 16) & 255) * 3 + ((bgInt >> 8) & 255) * 6 + (bgInt & 255)) / 10;
  var d = lum > 128 ? -18 : 18;
  var ch = function (v) { return Math.max(0, Math.min(255, v + d)); };
  var grid = 'rgb(' + ch((bgInt >> 16) & 255) + ',' + ch((bgInt >> 8) & 255) + ',' + ch(bgInt & 255) + ')';
  return aus + 'background-image:radial-gradient(circle, ' + grid + ' 1.5px, transparent 1.5px);'
             + 'background-size:5px 5px;';
}

function dvFreeColorHTML(colour, data, rows, previewEl, cfg) {
  cfg = cfg || FC_STD;
  var r = parseInt(rows, 10);
  if (!r || isNaN(r)) r = Math.min(3, Math.max(2, data.length));
  r = Math.max(1, Math.min(5, r));
  data = data.slice(0, r);
  var W = 320, H = 170, rowH = Math.floor(H / r);
  var margin = 8;
  var isMatrix = (cfg.F === '3' || cfg.F === '4');
  var font = isMatrix ? "'Silkscreen','Courier New',monospace"
           : (cfg.F === '2' ? 'Arial,Helvetica,sans-serif' : "'Poppins',sans-serif");
  // Ab 4 Zeilen schaltet die Firmware auf kleinere Schriftgrade um. Gross = 1-3.
  var big = (r <= 3);
  var FC_FONTS = isMatrix
    ? { badge: [15, 15], dest: [12, 12], cd: [26, 20], fh: [18, 16], ls: [4, 2],
        badgeH: [38, 26], badgeW: [[38, 54, 70, 84], [28, 38, 50, 60]], cdSpace: [55, 42] }
    : (cfg.F === '2'
        ? { badge: [17, 17], dest: [13, 13], cd: [30, 20], fh: [(cfg.W === '1' ? 22 : 17), 15], ls: [4, 2],
            badgeH: [38, 26], badgeW: [[38, 54, 70, 84], [28, 38, 50, 60]], cdSpace: [55, 42] }
        // Modern in Geraetegroesse (Paul 08.11.2026): Poppins trifft die Breiten der
        // Geraeteschriften bei rund 1,95 Pixel je Punkt. Badge SemiBold 16/10pt, Ziel
        // Medium 12pt / Regular 8pt, Minuten Bold 24pt / SemiBold 16pt. Vorher stand hier
        // alles ein Drittel kleiner, und ein Kaestchen, das am Geraet voll ist, sah leer aus.
        : { badge: [30.7, 19.8], dest: [23.4, 15.4], cd: [46.8, 30.7], fh: [19, 14], ls: [4, 2],
            badgeH: [38, 26], badgeW: [[38, 54, 70, 84], [28, 38, 50, 60]], cdSpace: [55, 42] });
  var fsIdx = big ? 0 : 1;
  var badgeFs = FC_FONTS.badge[fsIdx], destFs = FC_FONTS.dest[fsIdx], cdFs = FC_FONTS.cd[fsIdx];
  // Matrix hat keine fette Variante, Classic bleibt klein bei FreeSans 9pt.
  var destBoldActive = (cfg.W === '1' && !isMatrix && !(cfg.F === '2' && !big));
  var destWeight = destBoldActive ? (big ? 700 : 600) : 400;
  var destFh = FC_FONTS.fh[fsIdx];
  var destLH = destFh + FC_FONTS.ls[fsIdx];
  var badgeWTab = FC_FONTS.badgeW[fsIdx];
  // Wie DisplayFreeColor (calculateBadgeWidth, drawNormalView), Paul 08.11.2026: die
  // Tabelle ist die Mindestbreite. Lange Namen ("RB 5883") bekommen zuerst eine kleinere
  // Schriftstufe, und nur was dann noch nicht passt, ein breiteres Kaestchen. Gerechnet mit
  // den Breiten des GERAETS: die Vorschau schrieb kleiner, und so passte hier, was am Geraet
  // aus dem Kaestchen lief.
  var badgeTab = function (s) { return badgeWTab[Math.max(0, Math.min(3, s.length - 1))]; };
  var badgeRand = big ? 12 : 8;
  var badgeStufen = (isMatrix || cfg.F === '2') ? [null] : (big ? ['pop16', 'pop12', 'pop10'] : ['pop10', 'pop8']);
  var badgeText = function (s, stufe) {
    return isMatrix ? s.length * 12 : (cfg.F === '2' ? dvGeraetBreite('fett12', s) : dvGeraetBreite(stufe, s));
  };
  var badgeStufe = badgeStufen[0];
  for (var bs = 0; bs < badgeStufen.length; bs++) {
    badgeStufe = badgeStufen[bs];
    var passt = data.every(function (dp) {
      var s = String(dp.line || '');
      return badgeText(s, badgeStufe) + badgeRand <= badgeTab(s);
    });
    if (passt) break;
  }
  var badgeWFor = function (ln) {
    var s = String(ln || '');
    return Math.max(badgeTab(s), badgeText(s, badgeStufe) + badgeRand);
  };
  // Badge-Schrift so gross wie am Geraet (im Browser nachgemessen: Poppins SemiBold trifft
  // die Geraetebreiten bei rund 1,95 Pixel je Punkt), damit das Kaestchen hier genauso
  // gefuellt aussieht wie dort.
  if (badgeStufe) badgeFs = { pop16: 30.7, pop12: 23.6, pop10: 19.8, pop8: 16.1 }[badgeStufe];
  var ledCdPx = big ? 4 : 3;
  var maxW = 0;
  data.forEach(function (dp) {
    var w;
    if (cfg.A === '0') w = isMatrix ? dvLedWidth(dp.line, ledCdPx)
                                    : Math.ceil(String(dp.line || '').length * cdFs * 0.62);
    else w = badgeWFor(dp.line);
    if (w > maxW) maxW = w;
  });
  var badgeW = maxW + 4, badgeH = Math.min(FC_FONTS.badgeH[fsIdx], rowH - 6);
  var glowT = isMatrix ? 'text-shadow:0 0 5px #' + cfg.T + ';' : '';
  var html = '';
  data.forEach(function (dep, i) {
    var lc = dvFarbeFuerLinie(cfg.P, dep.line);   // Linie, sonst ihre Gattung ("S*", ab 2.7.3)
    var bBg = (lc && lc.bg) ? '#' + lc.bg : '#' + cfg.H;
    var bTx = (lc && lc.tx) ? '#' + lc.tx : '#' + cfg.V;
    var bOl = lc ? ((lc.ol ? '#' + lc.ol : bBg)) : '#' + cfg.U;
    var showOl = bOl.toLowerCase() !== bBg.toLowerCase();
    var destX = margin + maxW + 12;
    var destW = W - destX - FC_FONTS.cdSpace[fsIdx];
    // Verspaetung: "+X" dicht links neben der Zahl, das Ziel endet 6 px davor
    var plusHtml = '';
    var verz = parseInt(dep.delay, 10) || 0, minuten = parseInt(dep.time, 10);
    if (dsVal(colour, 'd') === 1 && verz > 0 && minuten > 0) {
      var plus = '+' + verz, zahl = String(minuten);
      var zahlW, plusW, plusFs, plusGewicht;
      if (isMatrix) {
        zahlW = zahl.length * (big ? 24 : 18);
        plusW = plus.length * 12;
      } else if (cfg.F === '2') {
        zahlW = dvGeraetBreite(big ? 'fett18' : 'fett12', zahl);
        plusW = dvGeraetBreite(big ? 'fett12' : 'sans9', plus);
        plusFs = big ? 17 : 13; plusGewicht = big ? 700 : 400;
      } else {
        var tab = big ? FC_ZIFFERN.bold24 : FC_ZIFFERN.semi16;
        zahlW = zahl.split('').reduce(function (a, ch) { return a + (tab[ch.charCodeAt(0) - 48] || 0); }, 0);
        plusW = dvGeraetBreite(big ? 'pop12' : 'pop10', plus);
        plusFs = big ? 23.4 : 19.5; plusGewicht = 600;
      }
      var luecke = big ? 6 : 4;
      destW = Math.min(destW, W - margin - zahlW - luecke - plusW - 6 - destX);
      var farbe = fcVerspaetungFarbe(verz, cfg.B, cfg.T);
      plusHtml = '<div style="position:absolute;right:' + (margin + zahlW + luecke) + 'px;top:0;height:' + rowH
               + 'px;display:flex;align-items:center;color:' + farbe + ';font-weight:' + (plusGewicht || 400)
               + ';font-size:' + (plusFs || 16) + 'px;">'
               + (isMatrix ? dvLedTextSvg(plus, 2, farbe, true) : escapeHtmlFt(plus)) + '</div>';
    }
    html += '<div style="position:absolute;left:0;top:' + (i * rowH) + 'px;width:' + W + 'px;height:' + rowH + 'px;">';
    if (cfg.A === '0') {
      html += '<div style="position:absolute;left:' + margin + 'px;top:0;height:' + rowH + 'px;width:' + badgeW
            + 'px;display:flex;align-items:center;color:#' + cfg.T + ';font-weight:700;font-size:' + cdFs + 'px;' + glowT + '">'
            + (isMatrix ? dvLedTextSvg(dep.line, ledCdPx, '#' + cfg.T, true) : escapeHtmlFt(dep.line)) + '</div>';
    } else {
      html += '<div style="position:absolute;left:' + margin + 'px;top:' + Math.round((rowH - badgeH) / 2)
            + 'px;width:' + badgeW + 'px;height:' + badgeH + 'px;background:' + bBg + ';border-radius:6px;'
            + (showOl ? 'box-shadow:inset 0 0 0 2px ' + bOl + ';' : '')
            + 'display:flex;align-items:center;justify-content:center;color:' + bTx + ';font-weight:600;font-size:'
            + badgeFs + 'px;">' + (isMatrix ? dvLedTextSvg(dep.line, 2, bTx, false) : escapeHtmlFt(dep.line)) + '</div>';
    }
    // Ziel: M0 steht auf der oberen von zwei gedachten Zeilen, M1 mittig im Fach.
    var destBox;
    if (cfg.M === '1') {
      destBox = 'top:0;height:' + rowH + 'px;display:flex;align-items:center;';
    } else {
      destBox = 'top:' + Math.max(Math.round((rowH - destLH * 2) / 2), 0) + 'px;height:' + (destLH * 2) + 'px;';
    }
    if (isMatrix) {
      var mLines = dvLedWrap2(dep.dest, Math.max(3, Math.floor(destW / 12)));
      var mOff = Math.max(0, Math.round((destLH - 16) / 2));
      var mInner = mLines.map(function (ml, li) {
        return '<div style="position:absolute;left:0;top:' + (li * destLH + mOff) + 'px;">'
             + dvLedTextSvg(ml, 2, '#' + cfg.T, true) + '</div>';
      }).join('');
      if (cfg.M === '1') {
        var mBlockH = mLines.length * destLH;
        html += '<div style="position:absolute;left:' + destX + 'px;top:' + Math.max(0, Math.round((rowH - mBlockH) / 2))
              + 'px;height:' + mBlockH + 'px;width:' + destW + 'px;">' + mInner + '</div>';
      } else {
        html += '<div style="position:absolute;left:' + destX + 'px;top:'
              + Math.max(Math.round((rowH - destLH * 2) / 2), 0) + 'px;height:' + (destLH * 2)
              + 'px;width:' + destW + 'px;">' + mInner + '</div>';
      }
    } else {
      html += '<div style="position:absolute;left:' + destX + 'px;' + destBox + 'width:' + destW
            + 'px;color:#' + cfg.T + ';font-weight:' + destWeight + ';font-size:' + destFs
            + 'px;line-height:' + destLH + 'px;' + glowT
            + '"><span style="overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;">'
            + escapeHtmlFt(dep.dest) + '</span></div>';
    }
    html += '<div style="position:absolute;right:' + margin + 'px;top:0;height:' + rowH
          + 'px;display:flex;align-items:center;color:#' + cfg.T + ';font-weight:700;font-size:' + cdFs + 'px;' + glowT + '">'
          + (isMatrix ? dvLedTextSvg(String(dep.time), ledCdPx, '#' + cfg.T, true) : dep.time) + '</div>';
    html += plusHtml + '</div>';
  });
  return '<div style="position:relative;width:' + W + 'px;height:' + H + 'px;font-family:' + font
       + ';overflow:hidden;' + dvFreeColorBg(cfg) + '">' + html + '</div>';
}

// ---------- NL (display_nl.cpp, colour 27: die Haltestellen-Anzeiger in den Niederlanden) ----------
// Dunkelblaue Kopfzeile mit Stationsname (Feld '#', bis 32 Zeichen, nach Breite gekuerzt) und Uhr, darunter die
// Spaltenleiste im eingebauten 5x7-Font, dann weisse Zeilen: Linie rechtsbuendig in ihrer
// Spalte (mit Flaeche in der Linienfarbe, Feld u), das Echtzeit-Zeichen ((o)) oder drei
// Punkte, das Ziel und darunter klein "via ..." oder "rit 10:56 vervalt", rechts die
// Minuten mit kleinem "min", bei 0 das Fahrzeug-Symbol.
// Masse, Schriftwechsel und Grundlinien 1:1 aus der Firmware (massFuer, zeichneZeile).

// FreeSans(Ext) am Geraet: die GFX-Fonts sind mit 141 dpi gebaut, ein 9pt-Font hat also
// 9 * 141 / 72 = 17,6 px Kegel. Arial trifft FreeSans metrisch, darum traegt die Webschrift
// genau diese Kegelgroesse und die Versalhoehen stimmen (13 / 17 / 26 px wie am Geraet).
// Der alte Merksatz oben ("FreeSansBold18pt = 26px") setzt die SCHRIFTGROESSE auf die
// Glyphenhoehe und zeichnet damit rund ein Drittel zu klein; hier steht die Rechnung.
var DV_FS_PX   = { sans9: 17.6, fett12: 23.5, fett18: 35.25 };
var DV_FS_CAP  = { sans9: 13, fett12: 17, fett18: 26 };   // Hoehe der '0' (digitCenteredBaseline)
var DV_FS_CAPH = { sans9: 13, fett12: 18, fett18: 27 };   // Hoehe des 'H' (kapitaelchen)
// Unterlaenge je Zeichen 0x20 bis 0x7E, Wert = Zeichen - 48 (Aufbau wie DV_GERAET_BREITE).
// Nur ASCII, genau wie unterlaenge() am Geraet: die Akzente der Ext-Schriften reichen nach
// oben, nicht nach unten.
var DV_FS_UNTER = {
  sans9:  '00002000440030000000000000030000300000000000000001000000000404030000000400400000330000000404440',
  fett12: '00002000440040000000000000040000300000000000000000000000000505050000000500500000550000000505450',
  fett18: '00003000660060000000000000060000500000000000000001000000000707070000000800800000880000000807670'
};
// Grundlinie, auf der die Versalhoehe mittig in [oben, oben + hoehe] steht
function dvFsMitte(schrift, oben, hoehe) { return oben + Math.floor((hoehe + DV_FS_CAP[schrift]) / 2); }
function dvFsUnter(schrift, text) {
  var t = DV_FS_UNTER[schrift], u = 0;
  String(text == null ? '' : text).split('').forEach(function (ch) {
    var i = ch.charCodeAt(0) - 32;
    if (i < 0 || i >= t.length) return;
    u = Math.max(u, t.charCodeAt(i) - 48);
  });
  return u;
}
// Hinten kuerzen wie kuerze() am Geraet, mit Punkt wo das Geraet einen setzt. tft: messen wie
// TFT_eSPI (dvTftBreite), fuer Stellen, an denen die Vorschau aufs Pixel stimmen muss.
function dvFsKuerzen(schrift, text, breite, mitPunkt, tft) {
  var mass = tft ? dvTftBreite : dvGeraetBreite;
  var t = String(text == null ? '' : text), ende = mitPunkt ? '.' : '';
  if (mass(schrift, t) <= breite) return t;
  while (t.length > 1 && mass(schrift, t + ende) > breite) t = t.slice(0, -1);
  return t.replace(/\s+$/, '') + ende;
}
// Was TFT_eSPI fuer das LETZTE Zeichen misst: nicht den Vorschub, sondern xOffset + Breite
// der Glyphe (textWidth in TFT_eSPI.cpp, auch bei Ziffern). Wo das Geraet mit textWidth
// kuerzt oder mittet, passt am Rand darum oft ein Zeichen mehr, als die Vorschub-Summe
// sagt: die NL-Kopfzeile zeigte "Jaarbeurs", das Geraet "Jaarbeursp" (18.11.2026). Werte aus
// FreeSansExt9pt7bGlyphs, Aufbau wie DV_GERAET_BREITE (Zeichen - 48).
var DV_GERAET_LETZT = {
  sans9: '045:9?;3556:3535969999999933:::9A<;<<;:=<38<:><=;=<;;<;@;<;5547:4998995993393>999968599=8885358'
};
function dvTftBreite(schrift, text) {
  var t = String(text == null ? '' : text), l = DV_GERAET_LETZT[schrift];
  if (!t || !l) return dvGeraetBreite(schrift, t);
  var i = t.charCodeAt(t.length - 1) - 32;
  if (i < 0 || i >= l.length) return dvGeraetBreite(schrift, t);
  return dvGeraetBreite(schrift, t.slice(0, -1)) + (l.charCodeAt(i) - 48);
}
// Ein Text auf der Grundlinie. "fett" zeichnet ihn zweimal um 1 px versetzt: die 9pt gibt
// es nur mager, und das Geraet macht daraus genauso sein Halbfett.
function dvFsText(x, base, schrift, farbe, text, anker, fett) {
  var eins = function (dx) {
    return '<text x="' + (x + dx) + '" y="' + base + '" font-size="' + DV_FS_PX[schrift] + '"'
         + ' font-weight="' + (schrift === 'sans9' ? '400' : '700') + '" fill="' + farbe + '"'
         + (anker ? ' text-anchor="' + anker + '"' : '') + '>' + escapeHtmlFt(text) + '</text>';
  };
  return fett ? ('<g>' + eins(0) + eins(1) + '</g>') : eins(0);
}
// Fahrzeug von der Seite wie auf den NL-Anzeigern (bus() in display_nl.cpp): Wagenkasten,
// Fensterband mit breiterer Frontscheibe, zwei Raeder. Tram und Metro tragen oben einen
// Stromabnehmer, der Wagenkasten wird dafuer niedriger. Alles Ganzzahl wie am Geraet.
function dvNlBus(x, y, w, h, kasten, glas, tram) {
  var g = Math.floor, o = '';
  if (tram) {
    var ph = Math.max(2, g(h / 4));
    o += '<path d="M' + (x + g(w / 2) - ph) + ' ' + (y + ph) + 'L' + (x + g(w / 2)) + ' ' + y
       + 'L' + (x + g(w / 2) + ph) + ' ' + (y + ph) + '" stroke="' + kasten + '" stroke-width="1" fill="none"/>'
       + '<rect x="' + (x + g(w / 2) - ph) + '" y="' + y + '" width="' + (2 * ph + 1) + '" height="1" fill="' + kasten + '"/>';
    y += ph;
    h -= ph;
  }
  var rad = Math.max(2, g(h / 5)), kh = h - rad;
  o += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + kh + '" rx="'
     + Math.max(1, g(h / 6)) + '" fill="' + kasten + '"/>';
  var steg = Math.max(1, g(w / 24));
  var fy = y + Math.max(1, g(kh / 6)), fh = Math.max(2, g(kh * 2 / 5));
  var front = Math.max(3, g(w / 6));
  o += '<rect x="' + (x + w - steg - front) + '" y="' + fy + '" width="' + front
     + '" height="' + (fh + Math.max(1, g(kh / 6))) + '" fill="' + glas + '"/>';
  var n = Math.max(2, g((w - front - 3 * steg) / 7));
  var fw = g((w - front - 2 * steg - n * steg) / n);
  var fx = x + steg;
  for (var i = 0; i < n; i++, fx += fw + steg) {
    o += '<rect x="' + fx + '" y="' + fy + '" width="' + fw + '" height="' + fh + '" fill="' + glas + '"/>';
  }
  for (var k = 1; k <= 3; k += 2) {
    var cx = x + g(w * k / 4) + (k === 1 ? 0 : -1), cy = y + kh;
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (rad + 1) + '" fill="' + glas + '"/>';
    o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rad + '" fill="' + kasten + '"/>';
    if (rad >= 3) o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + g(rad / 2) + '" fill="' + glas + '"/>';
  }
  return o;
}
// Fahrzeugart fuer Spaltentitel und Piktogramm: 0 Bus (auch ohne Angabe), 1 Tram, 2 Metro.
// Das Feld heisst in der Vorschau vt, am Geraet vehicleType.
function dvNlFahrzeugArt(dep) {
  var t = String((dep && (dep.vt || dep.vehicleType)) || '').toLowerCase();
  if (t.indexOf('tram') >= 0) return 1;
  if (t.indexOf('metro') >= 0 || t.indexOf('subway') >= 0 || t.indexOf('u-bahn') >= 0) return 2;
  return 0;
}
// Echtzeit "((o))": Punkt mit je zwei Boegen links und rechts. Dieselbe Pixelschleife wie
// am Geraet (echtzeit()), darum sitzt jeder Bogen auf demselben Pixel.
function dvNlEchtzeit(cx, cy, r, farbe) {
  var o = '<circle cx="' + (cx + 0.5) + '" cy="' + (cy + 0.5) + '" r="' + r + '" fill="' + farbe + '"/>';
  var dick = (r >= 2) ? 2 : 1;
  for (var k = 1; k <= 2; k++) {
    var ra = r + 1 + k * (r + 2), hoch = Math.floor(ra * 3 / 4);
    for (var dy = -hoch; dy <= hoch; dy++) {
      var dx = 0;
      while ((dx + 1) * (dx + 1) + dy * dy <= ra * ra) dx++;
      o += '<rect x="' + (cx - dx) + '" y="' + (cy + dy) + '" width="' + dick + '" height="1" fill="' + farbe + '"/>'
         + '<rect x="' + (cx + dx - dick + 1) + '" y="' + (cy + dy) + '" width="' + dick + '" height="1" fill="' + farbe + '"/>';
    }
  }
  return o;
}
// Nur Fahrplan: drei Punkte
function dvNlPunkte(cx, cy, r, farbe) {
  var s = (r >= 2) ? 3 : 2, a = s + (r >= 2 ? 3 : 2), o = '';
  for (var i = -1; i <= 1; i++) {
    o += '<rect x="' + (cx + i * a - Math.floor(s / 2)) + '" y="' + (cy - Math.floor(s / 2))
       + '" width="' + s + '" height="' + s + '" fill="' + farbe + '"/>';
  }
  return o;
}
// massFuer(h): bis 3 Zeilen 18pt / 12pt fett, ab 4 Zeilen 12pt / 9pt halbfett
function dvNlMass(h) {
  if (h >= 40) return { zahl: 'fett18', ziel: 'fett12', zielFett: false,
                        flaecheH: Math.min(40, h - 10), pad: 7, rtR: 2, busW: 40 };
  return { zahl: 'fett12', ziel: 'sans9', zielFett: true,
           flaecheH: Math.max(16, h - 8), pad: 5, rtR: 2, busW: (h >= 32 ? 32 : 28) };
}
function dvNlEchtzeitBreite(m) { return 2 * (m.rtR + 1 + 2 * (m.rtR + 2)) + 1; }
// Der Stationsname der Kopfzeile (Feld '#'). Er steht als Text in den displaysettings,
// nicht als Zahl, darum dsStrVal statt dsVal. Im Konfigurator gewinnt ein offenes
// Eingabefeld, damit man beim Tippen zusieht.
function dvNlKopfText(colour) {
  var el = document.getElementById('ftNlKopf_' + colour);
  if (el) return String(el.value || '');
  if (_awLook && parseInt(_awLook.colour) === parseInt(colour) && _awLook.vals && _awLook.vals['#'] != null) {
    return String(_awLook.vals['#']);
  }
  var v = (typeof dsStrVal === 'function') ? dsStrVal(colour, '#') : undefined;
  return (v == null) ? '' : String(v);
}

// ---------- Stationszeile ueber den Abfahrten (Firmware 2.6.14, Stile 26, 23 und 5) ----------
// Immer invertiert: der Balken traegt die Schriftfarbe des Displays, der Text die Grundfarbe.
// 24 px hoch, volle Breite, Text links bei x=8, zu Langes hart gekuerzt (ohne Punkt).
// Die Zeilen darunter beginnen bei y=24 und teilen sich die restlichen 146 px.
var DV_KOPF_H = 24;
function dvKopfText(colour) { return String(dvNlKopfText(colour) || '').trim(); }
function dvKopfHoehe(colour) { return dvKopfText(colour) ? DV_KOPF_H : 0; }
// Balken mit normaler Schrift (CH/LI in Poppins, DB S-Bahn in Asap Condensed).
function dvKopfBalkenHTML(text, balkenFarbe, textFarbe, font, groesse, gewicht) {
  return '<div style="position:absolute;left:0;top:0;width:320px;height:' + DV_KOPF_H + 'px;'
    + 'background:' + balkenFarbe + ';color:' + textFarbe + ';display:flex;align-items:center;'
    + 'padding:0 8px;overflow:hidden;white-space:nowrap;font-family:' + font + ';'
    + 'font-size:' + groesse + 'px;font-weight:' + gewicht + ';">' + escapeHtmlFt(text) + '</div>';
}

function dvNlHTML(colour, data, rows, previewEl) {
  var NAVY = '#00205b', LEISTE = '#1e6ebe', GRAU = '#464e64', VIA_BLAU = '#0055aa',
      ROT = '#cd0000', ORANGE = '#f5a000', TINTE = '#191919';
  var RAND_L = 4, RAND_R = 5, LUECKE = 6, KOPF_H = 18, LEISTE_H = 11, TOP = KOPF_H + LEISTE_H;
  previewEl.style.background = '#ffffff';
  previewEl.style.backgroundImage = 'none';

  var rowH = Math.floor((170 - TOP) / rows);
  var m = dvNlMass(rowH);
  var zeilen = data.slice(0, rows);
  var echteZeilen = zeilen.filter(function (d) { return d && d.line && !d.uhr; });
  // Feld u: Flaeche in der Linienfarbe an oder aus. Vorgabe an, wie auf dem Utrecht-Foto.
  var flaecheAn = dvSetting(colour, 'ftWienBadges_', 'u', 1) > 0;
  // Eigene Farben des Kunden (c27|P). Ohne Eintrag gilt die Farbe aus dem Feed.
  var eigene = dvEigeneLinienFarben(colour);
  var nullArt = dvSetting(colour, 'ftBlink_', 'o', 0);

  // Linienspalte der Seite: so breit wie die laengste Linie, alle Zeilen buendig.
  // Liniennummern breiter als zwei Ziffern ("350", "N12") nehmen bis 3 Zeilen die kleinere
  // Schrift, sonst frisst die Linienspalte das Ziel.
  var lf = m.zahl, breit = 0;
  for (var stufe = 0; stufe < 2; stufe++) {
    breit = dvGeraetBreite(lf, '00');
    var zweiZiffern = breit;
    echteZeilen.forEach(function (d) { breit = Math.max(breit, dvGeraetBreite(lf, String(d.line))); });
    if (lf === 'fett12' || breit <= zweiZiffern + 2) break;
    lf = 'fett12';
  }
  var lpad = (lf === 'fett12') ? 5 : m.pad;
  var lw = flaecheAn ? Math.max(breit + 2 * lpad, Math.floor(m.flaecheH * 3 / 2)) : breit;
  lw = Math.min(lw, 96);
  var zx = RAND_L + lw + LUECKE + dvNlEchtzeitBreite(m) + LUECKE;

  // Was auf dieser Seite faehrt: Bus, Tram, Metro oder gemischt. Danach richten sich der
  // Titel der Linienspalte und das Piktogramm oben links.
  var art = -1;
  echteZeilen.forEach(function (d) {
    var a = dvNlFahrzeugArt(d);
    art = (art < 0 || art === a) ? a : 3;
  });
  var seitenArt = (art < 0) ? 0 : art;
  var spaltenTitel = ['Bus', 'Tram', 'Metro', 'Lijn'][seitenArt];

  // === Kopfzeile + Spaltenleiste ===
  var uhr = dvClockStr(false);
  var uw = dvTftBreite('sans9', uhr);   // Uhr, Name und Kuerzen gemessen wie am Geraet
  var kBase = dvFsMitte('sans9', 0, KOPF_H);
  var kopfName = String(dvNlKopfText(colour) || '');
  var links = 5 + 22 + 8, rechts = 320 - RAND_R - uw - 8;
  kopfName = dvFsKuerzen('sans9', kopfName, rechts - links - 1, false, true);
  var tw = dvTftBreite('sans9', kopfName);
  var tx = Math.floor((320 - tw) / 2);
  if (tx < links) tx = links;
  if (tx + tw + 1 > rechts) tx = rechts - tw - 1;
  var kopf = '<svg style="position:absolute;left:0;top:0;font-family:' + DV_ARIAL
           + ';shape-rendering:crispEdges;" width="320" height="' + TOP + '" viewBox="0 0 320 ' + TOP + '">'
           + '<rect x="0" y="0" width="320" height="' + KOPF_H + '" fill="' + NAVY + '"/>'
           + '<rect x="0" y="' + KOPF_H + '" width="320" height="' + LEISTE_H + '" fill="' + LEISTE + '"/>'
           + dvNlBus(5, 3, 22, 12, '#ffffff', NAVY, false)
           + '<g shape-rendering="auto">'
           + dvFsText(320 - RAND_R - uw - 1, kBase, 'sans9', '#ffffff', uhr, '', true)
           + (kopfName ? dvFsText(tx, kBase, 'sans9', '#ffffff', kopfName, '', true) : '')
           + '</g></svg>';
  // Spaltenleiste im eingebauten 5x7-Font, ohne LED-Schimmer: am Geraet ist das schlichter Text
  var ly = KOPF_H + Math.floor((LEISTE_H - 7) / 2);
  var leiste = [[RAND_L, spaltenTitel], [zx, 'Richting'], [320 - RAND_R - dvLedWidth('Vertrek', 1) - 1, 'Vertrek']]
    .map(function (p) {
      return '<div style="position:absolute;left:' + p[0] + 'px;top:' + ly + 'px;">'
           + dvLedTextSvg(p[1], 1, '#ffffff', false) + '</div>';
    }).join('');

  // === Zeilen ===
  var R = 320 - RAND_R;
  var minW = dvGeraetBreite('sans9', 'min');
  var unterzeile = rowH >= 34;
  var reihen = zeilen.map(function (dep, i) {
    var inhalt = '';
    if (dep && dep.line && !dep.uhr) {
      var cd = parseInt(dep.time, 10);
      var ausfall = !!dep.cancelled;
      // Echtzeit hat die Vorschau nicht als Feld: ein Beispielwert und eine ruhende Linie
      // sind sicher KEINE Ist-Zeit, alles andere kommt aus den echten Abfahrten.
      var echt = !dep.beispiel && !dep.ruht;
      var lx;   // linke Kante des Zeitblocks
      var zeit = '';
      if (ausfall) {
        if (unterzeile) { zeit = dvNlPunkte(R - 12, Math.floor(rowH / 2), m.rtR, GRAU); lx = R - 24; }
        else {
          lx = R - dvGeraetBreite('sans9', 'vervalt');
          zeit = dvFsText(lx, dvFsMitte('sans9', 0, rowH), 'sans9', ROT, 'vervalt', '', false);
        }
      } else if (cd === 0 && nullArt === 0) {
        // o0: die Vorgabe dieses Stils ist das Fahrzeug-Symbol, fuer alle Fahrzeuge dasselbe.
        // Die Tram-Fassung mit Stromabnehmer ist am Geraet seit 2.6.14 wieder weg (Paul
        // 18.11.2026: "furchtbar, wieder weg"), darum auch hier nicht.
        var bh = Math.floor(m.busW / 2);
        zeit = dvNlBus(R - m.busW, Math.floor((rowH - bh) / 2), m.busW, bh, TINTE, '#ffffff', false);
        lx = R - m.busW;
      } else {
        // o1 laesst die 0 blinken, o2 nimmt sie weg und laesst das Ziel blinken, o3 still
        var txt = isNaN(cd) ? '' : String(cd);
        if (cd === 0 && nullArt === 2) txt = '';
        var zahlR = R - minW - 3;
        var platz1 = Math.max(dvGeraetBreite(m.zahl, '00'), dvGeraetBreite(m.zahl, txt || '0'));
        lx = zahlR - platz1;
        if (txt !== '') {
          var blinkt = (cd === 0 && nullArt === 1) ? ' class="blinkt"' : '';
          zeit = '<g' + blinkt + '>'
               + dvFsText(zahlR, dvFsMitte(m.zahl, 0, rowH), m.zahl, TINTE, txt, 'end', false)
               + dvFsText(R - minW, dvFsMitte(m.zahl, 0, rowH), 'sans9', TINTE, 'min', '', false) + '</g>';
        }
      }
      // Linie: rechtsbuendig in ihrer Spalte, mit oder ohne Flaeche
      var name = dvFsKuerzen(lf, String(dep.line), lw - (flaecheAn ? 2 * lpad : 0), false);
      var linie;
      if (flaecheAn) {
        var bg = dvLineColorCss(dep.lineColor) || ORANGE;
        var fg = dvLineColorCss(dep.lineTextColor);
        // Eigene Farbe schlaegt die Feedfarbe. Nur hier drin, also nur bei eingeschalteter
        // Flaeche: ohne Flaeche steht die Nummer in Tinte da, genau wie am Geraet.
        var eigen = dvFarbeFuerLinie(eigene, dep.line);
        if (eigen) { bg = eigen.bg; fg = eigen.fg; }
        var c = dvHexRgb(bg);
        if (!fg) fg = (c[0] * 299 + c[1] * 587 + c[2] * 114 > 150000) ? TINTE : '#ffffff';
        var by = Math.floor((rowH - m.flaecheH) / 2);
        linie = '<rect x="' + RAND_L + '" y="' + by + '" width="' + lw + '" height="' + m.flaecheH
              + '" fill="' + bg + '"/>';
        // Weisse (oder fast weisse) Linienfarbe verschwaende auf dem weissen Grund: grauer Rand
        if (c[0] >= 232 && c[1] >= 232 && c[2] >= 232) {
          linie += '<rect x="' + (RAND_L + 0.5) + '" y="' + (by + 0.5) + '" width="' + (lw - 1)
                 + '" height="' + (m.flaecheH - 1) + '" fill="none" stroke="' + GRAU + '" stroke-width="1"/>';
        }
        linie += dvFsText(RAND_L + lw - lpad, dvFsMitte(lf, by, m.flaecheH), lf, fg, name, 'end', false);
      } else {
        linie = dvFsText(RAND_L + lw, dvFsMitte(lf, 0, rowH), lf, TINTE, name, 'end', false);
      }
      // Ziel, darunter klein via oder Ausfall. NL-Feeds schreiben den Zwischenhalt oft ins
      // Ziel ("Zuilen via Utrecht CS"): Ziel und via-Zeile wie am Anzeiger trennen, auch
      // wenn fuer die Unterzeile kein Platz ist (dann faellt das via weg).
      var ziel = String(dep.dest || '').replace(/\n/g, ' ').trim();
      // viaMatch des Geraets ist EIN Halt; die Vorschau bekommt die Kette und nimmt den ersten
      var via = String(dep.viaMatch || dep.via || '').split('·')[0].trim();
      var vi = ziel.toLowerCase().indexOf(' via ');
      if (vi > 0) {
        if (!via) via = ziel.slice(vi + 5).trim();
        ziel = ziel.slice(0, vi).trim();
      }
      var unten = '', untenFarbe = VIA_BLAU;
      if (unterzeile) {
        if (ausfall) {
          unten = dep.plan ? ('rit ' + dep.plan + ' vervalt') : 'vervalt';
          untenFarbe = ROT;
        } else if (via) {
          unten = 'via ' + via;
        }
      }
      var platz = lx - 8 - zx;
      var zf = m.ziel, fett = m.zielFett;
      if (dvGeraetBreite(zf, ziel) > platz && zf !== 'sans9') { zf = 'sans9'; fett = true; }
      ziel = dvFsKuerzen(zf, ziel, platz - (fett ? 1 : 0), true);
      var capZ = DV_FS_CAPH[zf], capU = DV_FS_CAPH.sans9, zielBase, untenBase = 0;
      if (unten) {
        var luecke = Math.max((rowH >= 40) ? 5 : 2, dvFsUnter(zf, ziel) + 1);
        zielBase = Math.max(1, Math.floor((rowH - (capZ + luecke + capU)) / 2)) + capZ;
        untenBase = zielBase + luecke + capU;
      } else {
        zielBase = dvFsMitte(zf, 0, rowH);
      }
      var zielBlinkt = (cd === 0 && nullArt === 2) ? ' class="blinkt"' : '';
      var zielHtml = '<g' + zielBlinkt + '>'
                   + dvFsText(zx, zielBase, zf, ausfall ? GRAU : TINTE, ziel, '', fett) + '</g>';
      var untenHtml = unten
        ? dvFsText(zx, untenBase, 'sans9', untenFarbe, dvFsKuerzen('sans9', unten, platz, true), '', false)
        : '';
      // Echtzeit-Zeichen zwischen Linie und Ziel, auf Hoehe der Zielzeile
      var icx = RAND_L + lw + LUECKE + Math.floor(dvNlEchtzeitBreite(m) / 2);
      var icy = zielBase - Math.floor(capZ / 2);
      var icon = (echt && !ausfall) ? dvNlEchtzeit(icx, icy, m.rtR, GRAU) : dvNlPunkte(icx, icy, m.rtR, GRAU);
      // Reihenfolge: Linie, Ziel, via, Zeichen, Zeit. nullBlinken fasst die Zeile nicht an
      // (das letzte Kind ist nie eine blanke Zahl), die Null-Darstellung steht schon drin.
      inhalt = linie + zielHtml + untenHtml + icon + zeit;
    }
    return '<svg style="position:absolute;left:0;top:' + (TOP + i * rowH) + 'px;font-family:' + DV_ARIAL
         + ';shape-rendering:crispEdges;" width="320" height="' + rowH + '" viewBox="0 0 320 ' + rowH + '">'
         + '<rect x="0" y="0" width="320" height="' + rowH + '" fill="#ffffff"/>'
         + '<g shape-rendering="auto">' + inhalt + '</g></svg>';
  }).join('');
  return dvWrap(kopf + leiste + reihen, DV_ARIAL);
}

function dvPreviewHTML(colour, data, rows, previewEl, cfg) {
  switch (colour) {
    case 101: case 102: case 103:
      return dvFreeColorHTML(colour, data, rows, previewEl, cfg);
    case 1: case 3:
      return dvWienHTML(colour, data, rows, previewEl, null);
    case 16:   // Prag / CZ-HU = Wien-Layout in schwarz/weiß (display_czhu.h)
      return dvWienHTML(colour, data, rows, previewEl, { bg: '#000000', text: '#ffffff' });
    case 11: case 12:
      return dvOebbHTML(colour, data, rows, previewEl);
    case 14:
      return dvWestbahnHTML(colour, data, rows, previewEl);
    case 2: case 15: case 18: case 21: case 23:
      return dvMatrixHTML(colour, data, rows, previewEl);
    case 22:
      return dvMvgHTML(colour, data, rows, previewEl);
    case 26:
      return dvChliHTML(colour, data, rows, previewEl);
    case 27:
      return dvNlHTML(colour, data, rows, previewEl);
    case 28:
      return dvVollfarbigHTML(colour, data, rows, previewEl);
    case 5:
      return dvSBerlinHTML(colour, data, rows, previewEl);
    case 6:
      return dvDbFernHTML(colour, data, rows, previewEl);
    case 24:
      return dvPaperWhiteHTML(colour, data, rows, previewEl);
    case 8:
      return dvSalzburgHTML(colour, data, rows, previewEl);
    case 13:
      return dvGrazHTML(colour, data, rows, previewEl);
    case 25:
      return dvSbbHTML(colour, data, rows, previewEl);
    case 4:
      return dvWlbHTML(colour, data, rows, previewEl);
    case 9:
      return dvParisHTML(colour, data, rows, previewEl);
    case 7:
    case 19: case 20:
      return dvBodoHTML(colour, data, rows, previewEl);
    case 10:
      return dvStrabaHTML(colour, data, rows, previewEl);
    default:
      return '';
  }
}

// ==================== VORSCHAU-GALERIE (?vorschau) ====================
// Eine Seite mit ALLEN Display-Nachbildungen auf einen Blick (Paul 20.09.2026):
// catchit-cities.html?vorschau (auch #vorschau oder ?galerie). Nutzt dieselben
// Renderer wie das Feintuning (dvPreviewHTML / fcDevicePreviewHTML) mit den
// Beispieldaten aus DV_DEMO_DATA, rein lesend, ändert keine Konfiguration.
