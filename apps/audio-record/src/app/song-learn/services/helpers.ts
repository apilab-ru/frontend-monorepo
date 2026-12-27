interface LevenshteinCosts {
  replace?: number;
  replaceCase?: number;
  insert?: number;
  remove?: number;
}

/**
 * @param s1 Source string
 * @param s2 String to compare with
 * @param costs Operation costs { [replace], [replaceCase], [insert], [remove] }
 * @return Levenshtein distance
 */
export function levenshtein(s1: string, s2: string, costs: LevenshteinCosts = {}): number {
  const l1 = s1.length;
  const l2 = s2.length;
  const cr = costs.replace || 1;
  const cri = costs.replaceCase || costs.replace || 1;
  const ci = costs.insert || 1;
  const cd = costs.remove || 1;
  const cutHalf = Math.max(l1, l2);
  const minCost = Math.min(cd, ci, cr);
  const minD = Math.max(minCost, (l1 - l2) * cd);
  const minI = Math.max(minCost, (l2 - l1) * ci);
  const buf: number[] = new Array(cutHalf * 2 - 1);
  let flip = cutHalf;

  for (let i = 0; i <= l2; ++i) {
    buf[i] = i * minD;
  }

  for (let i = 0; i < l1; ++i, flip = cutHalf - flip) {
    const ch = s1[i];
    const chl = ch.toLowerCase();

    buf[flip] = (i + 1) * minI;

    let ii = flip;
    let ii2 = cutHalf - flip;

    for (let j = 0; j < l2; ++j, ++ii, ++ii2) {
      const cost = ch === s2[j] ? 0 : chl === s2[j].toLowerCase() ? cri : cr;

      buf[ii + 1] = Math.min(buf[ii2 + 1] + cd, buf[ii] + ci, buf[ii2] + cost);
    }
  }

  return buf[l2 + cutHalf - flip];
}

export function clearLine(line: string): string {
  return line.replace(/([^A-Za-z\s']*)/g, '').trim();
}
