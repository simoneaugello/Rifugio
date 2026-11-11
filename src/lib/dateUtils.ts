export const calculateAge = (birthDate: string | null | undefined): string | null => {
  if (!birthDate) return null;
  const birth = new Date(birthDate);
  if (isNaN(birth.getTime())) return null;
  
  const now = new Date();
  let years = now.getFullYear() - birth.getFullYear();
  let months = now.getMonth() - birth.getMonth();
  
  if (months < 0 || (months === 0 && now.getDate() < birth.getDate())) {
    years--;
    months += 12;
  }
  
  if (years >= 1) {
    const yearLabel = years === 1 ? '1 anno' : `${years} anni`;
    if (months <= 0) return yearLabel;
    const monthLabel = months === 1 ? '1 mese' : `${months} mesi`;
    return `${yearLabel} e ${monthLabel}`;
  } else if (months >= 1) {
    return `${months} ${months === 1 ? 'mese' : 'mesi'}`;
  } else {
    const days = Math.floor((now.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    if (days <= 0) return 'Appena nato';
    return `${days} ${days === 1 ? 'giorno' : 'giorni'}`;
  }
};
