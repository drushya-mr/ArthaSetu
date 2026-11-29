/* Flexible command parser. Turns number words (Kannada/English) into digits, then finds intent, amount, quantity, item, customer. */
(function (g) {
  const KN = "ಒಂದು:1 ಎರಡು:2 ಮೂರು:3 ನಾಲ್ಕು:4 ಐದು:5 ಆರು:6 ಏಳು:7 ಎಂಟು:8 ಒಂಬತ್ತು:9 ಹತ್ತು:10 ಇಪ್ಪತ್ತು:20 ಮೂವತ್ತು:30 ನಲವತ್ತು:40 ಐವತ್ತು:50 ಅರವತ್ತು:60 ಎಪ್ಪತ್ತು:70 ಎಂಬತ್ತು:80 ತೊಂಬತ್ತು:90 ನೂರು:100 ಇನ್ನೂರು:200 ಮುನ್ನೂರು:300 ನಾನೂರು:400 ಐನೂರು:500 ಆರುನೂರು:600 ಏಳುನೂರು:700 ಎಂಟುನೂರು:800 ಒಂಬೈನೂರು:900 ಸಾವಿರ:1000"
    .split(" ").map(p => p.split(":")).sort((a, b) => b[0].length - a[0].length);
  const EN = { one:1, two:2, three:3, four:4, five:5, six:6, seven:7, eight:8, nine:9, ten:10, twenty:20, thirty:30, forty:40, fifty:50, sixty:60, seventy:70, eighty:80, ninety:90 };
  const ENW = Object.keys(EN).join("|");
  function normalize(t) {
    let s = String(t || "").replace(/[೦-೯]/g, c => "೦೧೨೩೪೫೬೭೮೯".indexOf(c)).replace(/₹|\brs\.?/gi, " ").replace(/(\d),(\d{3})/g, "$1$2");
    KN.forEach(([w, v]) => { s = s.split(w).join(" " + v + " "); });
    s = s.replace(/(\d+)\s+1000\b/g, (m, a) => String(a * 1000));
    s = s.replace(new RegExp("\\b(" + ENW + ")\\s+(hundred|thousand)\\b", "gi"), (m, a, b) => " " + EN[a.toLowerCase()] * (b.toLowerCase() === "hundred" ? 100 : 1000) + " ");
    s = s.replace(/\b(hundred|thousand)\b/gi, (m, a) => (a || m).toLowerCase() === "hundred" ? " 100 " : " 1000 ");
    s = s.replace(new RegExp("\\b(" + ENW + ")\\b", "gi"), (m, a) => " " + EN[a.toLowerCase()] + " ");
    return s;
  }
  const UNIT = /\b(kg|kgs|kilo|kilos|kilogram|kilograms|packet|packets|liter|litre|liters|litres|dozen|piece|pieces)\b|ಕೆಜಿ|ಕೇಜಿ|ಲೀಟರ್|ಪ್ಯಾಕೆಟ್|ಡಜನ್/i;
  const STOCKVERB = /\b(bought|brought|purchased|added|add|sold)\b|ತಂದೆ|ತಂದಿದ್ದೇನೆ|ಖರೀದಿಸಿದೆ|ಮಾರಿದೆ|ಸೇರಿಸು/i;
  const SKIP = /^(ಇವತ್ತು|ಇಂದು|ನಿನ್ನೆ|ನಾಳೆ|ನಾನು|ನನಗೆ)$/;
  function parse(text) {
    const raw = String(text || "").trim(), norm = normalize(raw), lower = norm.toLowerCase();
    const intent = g.ArthaLexicon.findIntent(lower);
    const numbers = [...norm.matchAll(/\d+(?:\.\d+)?/g)].map(m => Number(m[0]));
    const item = g.ArthaLexicon.findItem(lower);
    let customerMatch = raw.match(/\b(?:to|for|from)\s+([A-Za-z][A-Za-z\s]{1,24})/i) || raw.match(/^([A-Za-z][A-Za-z\s]{1,24}?)\s+(?:gave|paid|borrowed|owes)\b/i) || raw.match(/([\u0C80-\u0CFF]{2,20})\s*(?:ಗೆ|ಇಂದ|ರಿಂದ)/);
    if (!customerMatch && (intent === "credit" || intent === "repayment")) {
      const k = norm.match(/^\s*([\u0C80-\u0CFF]{2,20})\s+\d/);
      if (k && !SKIP.test(k[1])) customerMatch = k;
    }
    const qty = item && numbers.length && (UNIT.test(lower) || STOCKVERB.test(lower)) ? numbers[0] : null;
    const amount = !numbers.length ? null : (qty !== null && numbers.length === 1 ? null : numbers[numbers.length - 1]);
    return { raw, intent, amount, quantity: qty, item, customer: customerMatch ? customerMatch[1].trim().replace(/\s+(rupees?|ರೂಪಾಯಿ).*$/i, "") : null };
  }
  g.ArthaParser = { parse, normalize };
})(window);
