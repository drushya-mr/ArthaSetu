/* ArthaSetu central vocabulary: Kannada, English and common Kanglish terms. */
(function (g) {
  const groups = {
    goal: ["ಲಾಭ ಬೇಕು","ಲಾಭ ಗುರಿ","profit target","profit goal","want to earn","daily goal"],
    sale: ["ವ್ಯಾಪಾರ","vyapara","selling","ಸೇಲ್","sale","sales","sold"," ಮಾರಾಟ","ಮಾರಾಟ"," ಮಾರಿದೆ"," ಮಾರಾಟವಾಯಿತು","business","income","ಬಿಸಿನೆಸ್"," ಮಾರಿದೆನು"],
    expense: ["expense","expenses","spent","cost","ಖರ್ಚು","ವೆಚ್ಚ","ಖರ್ಚಾಯಿತು","ಖರೀದಿ ಖರ್ಚು"],
    credit: ["credit","loan","borrow","ಬಾಕಿ","ಸಾಲ","ಉಧಾರಿ","ಕೊಡಬೇಕು","owes","udhaar","ಉದ್ರಿ"],
    repayment: ["ಕೊಟ್ಟ","repayment","paid back","returned","received","gave","paid","ಕೊಟ್ಟರು","ತೀರಿಸಿದ","ವಾಪಸ್","ಹಿಂತಿರುಗಿಸಿದ","ಪಾವತಿ"],
    stock: ["stock","inventory","ಮಾಲು","ಸ್ಟಾಕ್","ದಾಸ್ತಾನು","ಉಳಿದಿದೆ","ಎಷ್ಟು ಇದೆ"],
    query: ["ಲೆಕ್ಕ","summary","how much","ಎಷ್ಟು","what is","show","ತೋರಿಸು"]
  };
  const aliases = {
    tomato:["tomato","tomatoes","ಟೊಮೇಟೊ","ಟೊಮ್ಯಾಟೊ"], onion:["onion","ಈರುಳ್ಳಿ"], potato:["potato","ಆಲೂಗಡ್ಡೆ"],
    rice:["rice","ಅಕ್ಕಿ"], milk:["milk","ಹಾಲು"], sugar:["sugar","ಸಕ್ಕರೆ"], oil:["oil","cooking oil","ಎಣ್ಣೆ"],
    dal:["dal","ಬೇಳೆ"], tea:["tea","tea powder","ಟೀ ಪುಡಿ"], egg:["egg","eggs","ಮೊಟ್ಟೆ"], bread:["bread","ಬ್ರೆಡ್"]
  };
  g.ArthaLexicon = {
    groups, aliases,
    findIntent(s) {
      const t = String(s).toLowerCase();
      for (const [intent, words] of Object.entries(groups)) if (words.some(w => t.includes(w.toLowerCase()))) return intent;
      return null;
    },
    findItem(s) {
      const t = String(s).toLowerCase();
      for (const [id, words] of Object.entries(aliases)) if (words.some(w => t.includes(w.toLowerCase()))) return id;
      return null;
    }
  };
})(window);
