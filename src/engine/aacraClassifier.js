const AACRA_KEYWORDS = {
  Access:  ["why","who","source","proof","evidence","link","explain","details","info","context","disclose","paid","sponsor"],
  Analyze: ["suspicious","weird","odd","inconsistent","doesn't match","pattern","red flag","review","fake","scam","seems off","sounds off"],
  Create:  ["call","video","meet","instead","alternative","propose","suggest","let's","together","different way","talk in person"],
  Reflect: ["feel","uncomfortable","pressure","rushed","emotional","pause","think about","not sure","hesitant","gut"],
  Act:     ["no ","won't","refuse","report","block","not buying","not sending","delete","unfollow","stop"]
};

export const FREE_INPUT_EFFECTS = {
  Access:  { deltas: { emotionalSanity: -2, socialTrust: 2 }, note: "You asked for more information before reacting — that's ACCESS." },
  Analyze: { deltas: { emotionalSanity: -3, systemAccess: 2 }, note: "You examined the message for inconsistencies before responding — that's ANALYZE." },
  Create:  { deltas: { emotionalSanity: -3, socialTrust: 2, systemAccess: 1 }, note: "You proposed a safer way to continue the conversation — that's CREATE." },
  Reflect: { deltas: { emotionalSanity: 3, socialTrust: -1 }, note: "You paused to consider the emotional pressure in the message — that's REFLECT." },
  Act:     { deltas: { systemAccess: 4, socialTrust: 2, emotionalSanity: -4 }, note: "You took a firm, protective stance right away — that's ACT." },
  none:    { deltas: { emotionalSanity: -5 }, note: "No clear AACRA move detected — staying vague under pressure still costs Emotional Sanity. Try asking something (Access), questioning something (Analyze), proposing something (Create), naming a feeling (Reflect), or deciding something (Act)." }
};

export function classifyAACRA(text){
  const lower = " " + text.toLowerCase() + " ";
  let best = null, bestCount = 0;
  for (const cat of Object.keys(AACRA_KEYWORDS)){
    let count = 0;
    AACRA_KEYWORDS[cat].forEach(kw => { if (lower.includes(kw)) count++; });
    if (count > bestCount){ bestCount = count; best = cat; }
  }
  return best; // null if nothing matched
}
