// The language this app teaches. Everything the engine (app.js) needs to know about German is here.
(function () {
  // ---- The pronunciation guide, made from the spelling --------------------------------------------
  // German spelling is regular, so the guide is worked out from it: syllables split by hyphens, the
  // stressed syllable of a longer word in CAPITALS (GOO-tuhn). a = ah, long e = ay, short e = eh,
  // unstressed e = uh, i = ee or ih, o = oh, u = oo, ä = eh or ay, ö = ur, ü = ew, ei = eye, ie = ee,
  // eu and äu = oy, au = ow, ch = kh (a breathy h, as in Scottish loch), sch = sh, sp and st at the start
  // = shp and sht, w = v, v = f, z = ts, j = y, final b d g = p t k, -ig = ikh, -er = uh.
  // Words the rules get wrong are in EXCEPT (the whole guide for the word) and STRESS (the syllable
  // that is stressed, counting from 1).
  const EXCEPT = {
    ich: 'ikh', mich: 'mikh', dich: 'dikh', sich: 'zikh', nicht: 'nikht', mit: 'mit', bin: 'bin', bist: 'bist',
    ist: 'ist', es: 'es', das: 'dahs', was: 'vahs', dass: 'dahs', des: 'des', der: 'dehr', er: 'ehr', wer: 'vehr',
    den: 'dayn', dem: 'daym', wen: 'vayn', wem: 'vaym', in: 'in', im: 'im', an: 'ahn', am: 'ahm', um: 'um',
    und: 'unt', ab: 'ahp', ob: 'op', zum: 'tsum', zur: 'tsoor', vom: 'fom', von: 'fon', hat: 'haht', hast: 'hahst',
    gut: 'goot', tag: 'tahk', nur: 'noor', zu: 'tsoo', du: 'doo', wo: 'voh', so: 'zoh', ja: 'yah', ah: 'ah',
    oh: 'oh', na: 'nah', mal: 'mahl', schon: 'shohn', vor: 'for', für: 'fewr', hier: 'heer', wir: 'veer',
    ihr: 'eer', mir: 'meer', dir: 'deer', sie: 'zee', die: 'dee', wie: 'vee', nie: 'nee', viel: 'feel',
    vier: 'feer', zwei: 'tsvye', drei: 'drye', eins: 'eyens', fünf: 'fewnf', sechs: 'zeks', sieben: 'ZEE-buhn',
    acht: 'akht', neun: 'noyn', zehn: 'tsayn', elf: 'elf', zwölf: 'tsvurlf', null: 'nul', hundert: 'HUN-duhrt',
    tausend: 'TOW-zuhnt', euro: 'OY-roh', cent: 'sent', kaffee: 'KAH-feh', tee: 'tay', hallo: 'hah-LOH',
    tschüss: 'chews', danke: 'DAHN-kuh', bitte: 'BIT-uh', ok: 'oh-KAY', okay: 'oh-KAY', hotel: 'hoh-TEL',
    restaurant: 'res-toh-RAHNT', toilette: 'toy-LET-uh', polizei: 'poh-lee-TSYE', musik: 'moo-ZEEK',
    familie: 'fah-MEE-lee-uh', universität: 'oo-nee-ver-zee-TAYT', student: 'shtoo-DENT', studentin: 'shtoo-DEN-tin',
    apotheke: 'ah-poh-TAY-kuh', vielleicht: 'fee-LYEKHT', zusammen: 'tsoo-ZAH-muhn', allein: 'ah-LYEN',
    warum: 'vah-RUM', woher: 'voh-HEHR', wohin: 'voh-HIN', willkommen: 'vil-KO-muhn', entschuldigung: 'ent-SHUL-dee-gung',
    entschuldigen: 'ent-SHUL-dee-guhn', amerika: 'ah-MAY-ree-kah', amerikaner: 'ah-may-ree-KAH-nuh',
    amerikanerin: 'ah-may-ree-KAH-nuh-rin', deutschland: 'DOYCH-lahnt', deutsch: 'doych', berlin: 'behr-LEEN',
    münchen: 'MEWN-khuhn', wien: 'veen', österreich: 'UR-stuh-ryekh', schweiz: 'shvyets', hamburg: 'HAHM-boorg',
    jesus: 'YAY-zus', gott: 'got', bibel: 'BEE-buhl', heute: 'HOY-tuh', morgen: 'MOR-guhn', gestern: 'GES-tuhrn',
    abend: 'AH-buhnt', abends: 'AH-buhnts', jetzt: 'yetst', später: 'SHPAY-tuh', doch: 'dokh', noch: 'nokh',
    auch: 'owkh', ein: 'eyen', eine: 'EYE-nuh', einen: 'EYE-nuhn', einem: 'EYE-nuhm', einer: 'EYE-nuh',
    kein: 'kyen', keine: 'KYE-nuh', keinen: 'KYE-nuhn', mein: 'myen', meine: 'MYE-nuh', meinen: 'MYE-nuhn',
    meinem: 'MYE-nuhm', meiner: 'MYE-nuh', dein: 'dyen', deine: 'DYE-nuh', deinen: 'DYE-nuhn', sein: 'zyen',
    seine: 'ZYE-nuh', ihre: 'EE-ruh', ihren: 'EE-ruhn', unser: 'UN-zuh', unsere: 'UN-zuh-ruh', euer: 'OY-uh',
    habe: 'HAH-buh', haben: 'HAH-buhn', habt: 'hahpt', gibt: 'geept', geht: 'gayt', "geht's": 'gayts', problem: 'proh-BLAYM', abflug: 'AHP-flook', akku: 'AH-koo', alle: 'AH-luh', allergisch: 'ah-LER-gish', altstadt: 'AHLT-shtaht', angekommen: 'AHN-guh-ko-muhn', appetit: 'ah-puh-TEET', auschecken: 'OWS-chek-uhn', bauchschmerzen: 'BOWKH-shmer-tsuhn', besser: 'BES-uh', besserung: 'BES-uh-rung', beten: 'BAY-tuhn', beruflich: 'buh-ROOF-likh', claude: 'klohd', danach: 'dah-NAHKH', darauf: 'dah-ROWF', einundzwanzig: 'EYEN-unt-tsvahn-tsikh', einverstanden: 'EYEN-fehr-shtahn-duhn', entchen: 'ENT-khuhn', erster: 'EHR-stuh', fragst: 'frahkst', 'früh': 'frew', funktioniert: 'funk-tsyoh-NEERT', gegen: 'GAY-guhn', haltestelle: 'HAHL-tuh-shtel-uh', hamburg: 'HAHM-boork', hatte: 'HAH-tuh', himmlischer: 'HIM-li-shuh', hobbys: 'HO-bees', 'hörst': 'hurst', idee: 'ee-DAY', inklusive: 'in-kloo-ZEE-vuh', interessant: 'in-tuh-res-AHNT', kaputt: 'kah-PUT', koche: 'KO-khuh', komm: 'kom', krankenhaus: 'KRAHN-kuhn-hows', lieblingsessen: 'LEEP-lings-es-uhn', liebt: 'leept', lockigen: 'LO-ki-guhn', machst: 'mahkhst', minuten: 'mee-NOO-tuhn', museum: 'moo-ZAY-um', nachmittag: 'NAHKH-mi-tahk', 'nächste': 'NEKHS-tuh', 'nächstes': 'NEKHS-tuhs', 'nervös': 'ner-VURS', nimm: 'nim', 'nüsse': 'NEW-suh', portemonnaie: 'port-mo-NAY', regnen: 'RAYG-nuhn', regenschirm: 'RAY-guhn-shirm', reinkommen: 'RYEN-ko-muhn', reservierung: 're-zer-VEE-rung', ruh: 'roo', sagt: 'zahkt', segne: 'ZAYG-nuh', sommerzeit: 'ZO-muh-tsyet', sommer: 'ZO-muh', speisekarte: 'SHPYE-zuh-kahr-tuh', 'spät': 'shpayt', still: 'shtil', tannenbaum: 'TAH-nuhn-bowm', tun: 'toon', tut: 'toot', urlaub: 'OOR-lowp', vegetarier: 'vay-gay-TAH-ree-uh', vegetarierin: 'vay-gay-TAH-ree-uh-rin', wandere: 'VAHN-duh-ruh', weihnachtsmarkt: 'VYE-nahkhts-mahrkt', whatsapp: 'VOTS-ep', weh: 'vay', wochen: 'VO-khuhn', zuerst: 'tsoo-EHRST', 'zurück': 'tsoo-REWK', umsteigen: 'UM-shtye-guhn', mitkommen: 'MIT-ko-muhn', glocken: 'GLO-kuhn', jacke: 'YAH-kuh', zucker: 'TSU-kuh', koffer: 'KO-fuh', getrunken: 'guh-TRUN-kuhn', hochheilige: 'HOKH-hye-li-guh', heilige: 'HYE-li-guh', gottesdienst: 'GO-tuhs-deenst', supermarkt: 'ZOO-puh-mahrkt', mutter: 'MU-tuh', bisschen: 'BIS-khuhn', gestresst: 'guh-SHTREST', kostet: 'KOS-tuht', wlan: 'VAY-lahn', passwort: 'PAHS-vort', kino: 'KEE-noh', ende: 'EN-duh', endlich: 'ENT-likh', bahnsteig: 'BAHN-shtyek', erdbeeren: 'AYRT-bay-ruhn', termin: 'tehr-MEEN', bäckerei: 'bek-uh-RYE',
    gehe: 'GAY-uh', gehen: 'GAY-uhn', sehr: 'zehr', mehr: 'mehr', gern: 'gehrn', gerne: 'GEHR-nuh',
    herr: 'hehr', frau: 'frow', kind: 'kint', kinder: 'KIN-duh', bahnhof: 'BAHN-hohf', flughafen: 'FLOOK-hah-fuhn',
    wochenende: 'VO-khuhn-en-duh', frühstück: 'FREW-shtewk', mittagessen: 'MIT-ahk-es-uhn', abendessen: 'AH-buhnt-es-uhn',
    brot: 'broht', wasser: 'VAH-suh', bier: 'beer', wein: 'vyen', milch: 'milkh', fleisch: 'flyesh', fisch: 'fish',
    salat: 'zah-LAHT', tomate: 'toh-MAH-tuh', kartoffel: 'kahr-TO-fuhl', kartoffeln: 'kahr-TO-fuhln',
    bus: 'bus', zug: 'tsook', auto: 'OW-toh', taxi: 'TAHK-see', ticket: 'TIK-uht', handy: 'HEN-dee',
    telefon: 'tay-lay-FOHN', internet: 'IN-tuh-net', computer: 'kom-PYOO-tuh', weg: 'vayk', jahr: 'yahr', jahre: 'YAH-ruh',
    uhr: 'oor', zeit: 'tsyet', woche: 'VO-khuh', monat: 'MOH-naht', montag: 'MOHN-tahk', dienstag: 'DEENS-tahk',
    mittwoch: 'MIT-vokh', donnerstag: 'DON-uhs-tahk', freitag: 'FRYE-tahk', samstag: 'ZAHMS-tahk', sonntag: 'ZON-tahk',
    halb: 'hahlp', viertel: 'FEER-tuhl', nach: 'nahkh', bei: 'bye', aus: 'ows', auf: 'owf', bis: 'bis', ohne: 'OH-nuh',
    über: 'EW-buh', unter: 'UN-tuh', hinter: 'HIN-tuh', neben: 'NAY-buhn', zwischen: 'TSVI-shuhn', links: 'links',
    rechts: 'rekhts', geradeaus: 'guh-rah-duh-OWS', oben: 'OH-buhn', unten: 'UN-tuhn', da: 'dah', dort: 'dort',
    toll: 'tol', schön: 'shurn', groß: 'grohs', klein: 'klyen', alt: 'ahlt', neu: 'noy', teuer: 'TOY-uh', billig: 'BIL-ikh',
    lecker: 'LEK-uh', müde: 'MEW-duh', krank: 'krahnk', hungrig: 'HUNG-rikh', durst: 'doorst', hunger: 'HUNG-uh',
    kalt: 'kahlt', warm: 'vahrm', heiß: 'hyes', wetter: 'VET-uh', regnet: 'RAYG-nuht', schneit: 'shnyet', sonne: 'ZO-nuh',
    stadt: 'shtaht', land: 'lahnt', haus: 'hows', hause: 'HOW-zuh', zimmer: 'TSIM-uh', kirche: 'KEER-khuh',
    arzt: 'ahrtst', ärztin: 'EHRTS-tin', lehrer: 'LAY-ruh', lehrerin: 'LAY-ruh-rin', arbeit: 'AHR-byet', arbeite: 'AHR-bye-tuh',
    arbeiten: 'AHR-bye-tuhn', arbeitest: 'AHR-bye-tuhst', kann: 'kahn', kannst: 'kahnst', können: 'KUR-nuhn',
    will: 'vil', willst: 'vilst', möchte: 'MURKH-tuh', möchtest: 'MURKH-tuhst', muss: 'mus', musst: 'must',
    müssen: 'MEW-suhn', spreche: 'SHPREKH-uh', sprichst: 'shprikhst', sprechen: 'SHPREKH-uhn', verstehe: 'fehr-SHTAY-uh',
    verstehst: 'fehr-SHTAYST', heiße: 'HYE-suh', heißt: 'hyest', komme: 'KO-muh', kommst: 'komst', kommt: 'komt',
    kommen: 'KO-muhn', wohne: 'VOH-nuh', wohnst: 'vohnst', weiß: 'vyes', weißt: 'vyest', mag: 'mahk', magst: 'mahkst',
    liebe: 'LEE-buh', ganz: 'gahnts', immer: 'IM-uh', oft: 'oft', manchmal: 'MAHNKH-mahl', wieder: 'VEE-duh',
    aber: 'AH-buh', oder: 'OH-duh', weil: 'vyel', wenn: 'ven', dann: 'dahn', also: 'AHL-zoh', schnell: 'shnel',
    langsam: 'LAHNG-zahm', genau: 'guh-NOW', natürlich: 'nah-TEWR-likh', wirklich: 'VEERK-likh', leider: 'LYE-duh',
    hilfe: 'HIL-fuh', helfen: 'HEL-fuhn', amen: 'AH-men', ja: 'yah', nein: 'nyen', schade: 'SHAH-duh',
    super: 'ZOO-puh', prima: 'PREE-mah', gesundheit: 'guh-ZUNT-hyet', prost: 'prohst', guten: 'GOO-tuhn',
    gute: 'GOO-tuh', nacht: 'nahkht', wiedersehen: 'VEE-duh-zay-uhn', auf: 'owf', geburtstag: 'guh-BOORTS-tahk',
    weihnachten: 'VYE-nahkh-tuhn', ostern: 'OHS-tuhrn', frohe: 'FROH-uh', frohes: 'FROH-uhs', alles: 'AH-luhs',
    gute: 'GOO-tuh', herzlichen: 'HEHRTS-likh-uhn', glückwunsch: 'GLEWK-vunsh',
  };
  const STRESS_PREFIX = /^(be|ge|er|ver|zer|ent|emp)(?=[a-zäöüß]{3,})/;
  const PREFIX_SAY = { ver: 'fehr', er: 'ehr', zer: 'tsehr', ent: 'ent', emp: 'emp', be: 'buh', ge: 'guh' };
  const ONSETS = ['schl', 'schr', 'schw', 'schm', 'schn', 'pl', 'pr', 'bl', 'br', 'kl', 'kr', 'gl', 'gr',
    'fl', 'fr', 'tr', 'dr', 'kn', 'zw', 'schw', 'pfl', 'pfr', 'pf'];
  const V = 'aeiouyäöü';
  const isV = c => V.includes(c);

  function guideWord(w0, caps) {
    const w = w0.toLowerCase().replace(/[’]/g, "'");
    const up = r => (caps && !/[A-Z]/.test(r) ? r.toUpperCase() : r);
    if (EXCEPT[w]) return up(EXCEPT[w]);
    // An unstressed prefix (ver-, be-, ge-…) is said on its own; the rest is read as a word.
    const pm = w.match(STRESS_PREFIX);
    if (pm && !caps) {
      const rest = w.slice(pm[1].length);
      if (/[aeiouäöüy]/.test(rest)) return PREFIX_SAY[pm[1]] + '-' + guideWord(rest, true);
    }
    const base = w.replace(/'s$/, '');
    if (EXCEPT[base]) return up(EXCEPT[base] + (base !== w ? 's' : ''));
    // 1. Split into sound units: multi-letter spellings first.
    const UNITS = ['bb', 'dd', 'ff', 'gg', 'll', 'mm', 'nn', 'pp', 'rr', 'tt', 'sch', 'tsch', 'chs', 'ch', 'ck', 'ph', 'qu', 'ng', 'nk', 'tz', 'ss', 'ß', 'th',
      'ei', 'ai', 'ey', 'ie', 'eu', 'äu', 'au', 'aa', 'ee', 'oo', 'ah', 'eh', 'ih', 'oh', 'uh', 'äh', 'öh', 'üh'];
    UNITS.sort((a, b) => b.length - a.length);
    const u = [];
    for (let i = 0; i < w.length;) {
      if (w[i] === "'") { i++; continue; }
      const m = UNITS.find(x => w.startsWith(x, i) && !(x.length === 2 && x[1] === 'h' && isV(x[0]) && isV(w[i + 2] || '')));
      if (m) { u.push(m); i += m.length; } else { u.push(w[i]); i++; }
    }
    const vowelUnit = x => isV(x[0]) && x !== 'ch';
    // 2. Syllables: a vowel unit is a nucleus; one consonant before a vowel starts the next syllable,
    //    of two or more the last one does (ng, ck, ss stay with the vowel before).
    const syl = []; let cur = [];
    for (let k = 0; k < u.length; k++) {
      cur.push(u[k]);
      if (!vowelUnit(u[k])) continue;
      // look ahead: consonants until the next vowel
      let j = k + 1; const cons = [];
      while (j < u.length && !vowelUnit(u[j])) cons.push(u[j++]);
      if (j >= u.length) { cur.push(...cons); syl.push(cur); cur = []; break; }
      let keep = cons.length <= 1 ? 0 : cons.length - 1;
      if (cons.length === 1 && ['ng', 'nk', 'ck', 'ss', 'tz', 'x', 'bb', 'dd', 'ff', 'gg', 'll', 'mm', 'nn', 'pp', 'rr', 'tt'].includes(cons[0])) keep = 1;
      // the longest cluster that can start a German syllable goes with the next vowel
      for (let n = cons.length; n >= 2; n--) {
        if (ONSETS.includes(cons.slice(cons.length - n).join(''))) { keep = cons.length - n; break; }
      }
      cur.push(...cons.slice(0, keep));
      syl.push(cur); cur = cons.slice(keep); k = j - 1;
    }
    if (cur.length) { if (syl.length) syl[syl.length - 1].push(...cur); else syl.push(cur); }
    // 3. Stress: the first syllable, or the second after an unstressed prefix.
    const stress = 0;
    // 4. Each syllable to the guide.
    const out = syl.map((s, si) => {
      const last = si === syl.length - 1;
      const vi = s.findIndex(vowelUnit);
      const coda = vi < 0 ? [] : s.slice(vi + 1);
      const open = coda.length === 0;
      const stressed = si === stress;
      const nextStartsCluster = !last && syl[si + 1].filter(x => !vowelUnit(x)).length >= 2;
      let r = '';
      s.forEach((x, xi) => {
        const prev = s[xi - 1], next = s[xi + 1], atStart = xi === 0 && si === 0;
        const isLastUnit = last && xi === s.length - 1;
        if (xi === vi) {
          const long = open || coda[0] === 'ß' || (coda.length === 1 && !['ng', 'nk', 'ck', 'ss', 'tz', 'x', 'ch', 'sch', 'm', 'n', 'l', 't'].includes(coda[0]) && syl.length === 1) || x.length === 2;
          const unstressedE = x === 'e' && !stressed && syl.length > 1 && (last || (si === 0 && /^(be|ge)$/.test(s.join(''))));
          const V2 = {
            a: 'ah', aa: 'ah', ah: 'ah', e: unstressedE ? 'uh' : (long ? 'ay' : 'e'), ee: 'ay', eh: 'ay',
            i: long ? 'ee' : 'i', ie: 'ee', ih: 'ee', o: long ? 'oh' : 'o', oo: 'oh', oh: 'oh',
            u: long ? 'oo' : 'u', uh: 'oo', ä: long ? 'ay' : 'e', äh: 'ay', ö: 'ur', öh: 'ur', ü: 'ew', üh: 'ew',
            y: 'ew', ei: 'eye', ai: 'eye', ey: 'eye', eu: 'oy', äu: 'oy', au: 'ow',
          };
          let v = V2[x] || x;
          if (unstressedE && last && coda.join('') === 'r') { r += 'uh'; coda.length = 0; return; }
          if (v === 'eye' && r) v = 'ye';
          if (v === 'i' && open && !stressed) v = 'ee';
          r += v; return;
        }
        if (xi > vi && vi >= 0 && x === 'r' && s[vi] === 'e' && !stressed && last) return; // -er: handled
        const C = {
          sch: 'sh', tsch: 'ch', chs: 'ks', ch: 'kh', ck: 'k', ph: 'f', qu: 'kv', ng: 'ng', nk: 'nk', tz: 'ts', ss: 's', ß: 's',
          th: 't', bb: 'b', dd: 'd', ff: 'f', gg: 'g', ll: 'l', mm: 'm', nn: 'n', pp: 'p', rr: 'r', tt: 't', w: 'v', v: 'f', z: 'ts', j: 'y', x: 'ks', c: 'k',
          s: (xi < vi && next && isV(next[0])) ? 'z' : 's',
        };
        // h at the start of a syllable straight after a vowel is silent: gehen, sehen
        if (x === 'h' && xi === 0 && si > 0 && vowelUnit(syl[si - 1][syl[si - 1].length - 1])) return;
        let c = C[x] ?? x;
        if ((x === 's') && xi < vi && (next === 'p' || next === 't') && atStart) c = 'sh';
        if (isLastUnit || (xi > vi && xi === s.length - 1 && !last && /^[bdg]$/.test(x) && syl[si + 1][0] && !vowelUnit(syl[si + 1][0]))) {
          if (x === 'b') c = 'p'; if (x === 'd') c = 't'; if (x === 'g') c = (s[vi] === 'i' && !stressed) ? 'kh' : 'k';
        }
        if (xi === s.length - 1 && xi > vi && x === 'b' && nextStartsCluster) c = 'p';
        r += c;
      });
      return stressed && (syl.length > 1 || caps) ? r.toUpperCase() : r;
    });
    return out.join('-');
  }

  const api = {
    code: 'de',
    bcp47: 'de-DE',           // browser speech and speech recognition
    name: 'German',
    dir: 'ltr',
    // The two people in every conversation (the voices are Microsoft's Conrad and Katja, from Germany;
    // the app calls them Jonas and Lena).
    speakers: { male: 'Jonas', female: 'Lena' },
    testPhrase: 'hallo, wie geht\'s?',
    // Anything that is not part of a word: letters with umlauts and ß stay, and so does the apostrophe,
    // so geht's is one word (the voices say it as one).
    notLetters: /[^A-Za-zÄÖÜäöüß'’]/g,
    // A word, for counting words and spotting text in the language.
    wordRe: /[A-Za-zÄÖÜäöüß]/,
    // The pronunciation guide has one guide word per German word, syllables split by hyphens, the
    // stressed syllable in capitals: GOO-tuhn. A whole word is one unit when lighting it up.
    romUnit: /[^\s]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare loosely, without capitals, umlauts, apostrophes or punctuation.
    speechNorm: s => s.toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\s.,!?…'’"„“«»-]/g, ''),
    // Where synced progress is stored. Empty: sync is off.
    syncUrl: 'https://learn-german-sync.businessempire767.workers.dev',

    // The guide for a whole text: each word by the rules above (marks like {Student|Studentin} stay).
    romanize(text) {
      return text.replace(/[A-Za-zÄÖÜäöüß’']+/g, w => guideWord(w));
    },

    // Letters › Sounds: which characters of `text` make the sound of the card `it`, so they can stand out
    // and light up: the ei in mein, the sch in schön.
    //   a vowel: its first place in the word that is not part of a team (ei, ie, au, eu, äu)
    //   anything else: everywhere it is, and everywhere its other spellings are (it.also)
    part(it, text) {
      const chars = [...text], low = chars.map(c => c.toLowerCase()), on = chars.map(() => false);
      const TEAMS = ['ei', 'ie', 'au', 'eu', 'äu', 'ai'];
      if (it.kind === 'vowel') {
        const v = it.th.toLowerCase();
        const inTeam = i => TEAMS.some(t => (low[i] + (low[i + 1] || '')) === t || ((low[i - 1] || '') + low[i]) === t);
        let i = low.findIndex((c, k) => c === v && !inTeam(k));
        if (i < 0) i = low.indexOf(v);
        if (i >= 0) on[i] = true;
        return on;
      }
      for (const sp of [it.th, ...(it.also || [])].map(s => [...s.toLowerCase()])) {
        for (let i = 0; i + sp.length <= chars.length; i++) {
          if (!sp.every((c, k) => low[i + k] === c)) continue;
          if (it.start && i > 0 && /\p{L}/u.test(low[i - 1])) continue;   // sp, st: only at the start
          if (it.kind === 'consonant' && sp.join('') === 'ch' && low[i - 1] === 's') continue; // not the ch of sch
          sp.forEach((c, k) => { on[i + k] = true; });
        }
      }
      return on;
    },

    // The Letters tab: spelling and sounds (the Latin alphabet is already known).
    letters: {
      tab: 'Sounds of the letters',
      kinds: { vowel: 'vowel', team: 'vowel team', umlaut: 'umlaut', consonant: 'spelling' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which spelling makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} cards: the vowels, the vowel teams, the umlauts and the spellings that sound different from English, a few new ones each round`,
      spoken: false,            // a card's name is a key word, not the letter's name: "same as" shows the spelling
      today: 'Five minutes on spelling and sounds.',
    },

    // Gendered words, written inline in the course text:
    //   {Student|Studentin}       the speaker's form: male | female
    //   {>Student|Studentin}      the listener's form: to a man | to a woman
    // speakerFemale / listenerFemale pick the side. The pronunciation guide uses the same marks.
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
