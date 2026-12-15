export function photoLabel(count: number, isEnglish: boolean) {
  if (isEnglish) return `${count} ${count === 1 ? "photo" : "photos"}`;
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} fotografije`;
  }
  return `${count} fotografija`;
}

export function cityLabel(count: number, isEnglish: boolean) {
  if (isEnglish) return count === 1 ? "town" : "towns";
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return "grad";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "grada";
  return "gradova";
}
