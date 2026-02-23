/**
 * Simple Love Algorithm based on name matching
 */
export const calculateNameMatch = (name1, name2) => {
  const combined = (name1 + name2).toLowerCase().replace(/\s/g, '');
  let count = 0;
  for (let i = 0; i < combined.length; i++) {
    count += combined.charCodeAt(i);
  }
  // Deterministic but feels random-ish
  const result = (count % 41) + 60; // Range 60-100 for better "fun" factor
  return Math.min(result, 100);
};

export const zodiacSigns = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

const zodiacCompatibilityMatrix = {
  "Aries": ["Leo", "Sagittarius", "Gemini", "Libra"],
  "Taurus": ["Virgo", "Capricorn", "Cancer", "Scorpio"],
  "Gemini": ["Libra", "Aquarius", "Aries", "Leo"],
  "Cancer": ["Scorpio", "Pisces", "Taurus", "Virgo"],
  "Leo": ["Aries", "Sagittarius", "Gemini", "Libra"],
  "Virgo": ["Taurus", "Capricorn", "Cancer", "Scorpio"],
  "Libra": ["Gemini", "Aquarius", "Aries", "Leo"],
  "Scorpio": ["Cancer", "Pisces", "Taurus", "Virgo"],
  "Sagittarius": ["Aries", "Leo", "Libra", "Gemini"],
  "Capricorn": ["Taurus", "Virgo", "Cancer", "Scorpio"],
  "Aquarius": ["Gemini", "Libra", "Aries", "Leo"],
  "Pisces": ["Scorpio", "Cancer", "Capricorn", "Taurus"]
};

export const calculateZodiacMatch = (sign1, sign2) => {
  if (sign1 === sign2) return 95;
  if (zodiacCompatibilityMatrix[sign1].includes(sign2)) {
    return 85 + (Math.floor(Math.random() * 10)); // 85-95
  }
  return 65 + (Math.floor(Math.random() * 20)); // 65-85
};

export const calculateFlamesMatch = (name1, name2) => {
  let n1 = name1.toLowerCase().replace(/\s/g, '').split('');
  let n2 = name2.toLowerCase().replace(/\s/g, '').split('');

  n1.forEach((char, i) => {
    const index = n2.indexOf(char);
    if (index !== -1) {
      n1[i] = null;
      n2[index] = null;
    }
  });

  const count = n1.filter(c => c !== null).length + n2.filter(c => c !== null).length;

  if (count === 0) return "S"; // Siblings for exact same name

  let flames = ['F', 'L', 'A', 'M', 'E', 'S'];
  let curr = 0;

  while (flames.length > 1) {
    curr = (curr + count - 1) % flames.length;
    flames.splice(curr, 1);
  }

  return flames[0];
};

export const flamesMap = {
  'F': { label: 'Friends', emoji: '🤝', color: '#4CAF50' },
  'L': { label: 'Lovers', emoji: '❤️', color: '#E91E63' },
  'A': { label: 'Affection', emoji: '🥰', color: '#FF9800' },
  'M': { label: 'Marriage', emoji: '💍', color: '#9C27B0' },
  'E': { label: 'Enemies', emoji: '👿', color: '#3F51B5' },
  'S': { label: 'Siblings', emoji: '👫', color: '#795548' }
};

export const getLoveSummary = (percentage) => {
  if (percentage >= 90) return "A Match Made in Heaven! ✨";
  if (percentage >= 80) return "The Spark is Real! 🔥";
  if (percentage >= 70) return "You've Got Potential! ❤️";
  if (percentage >= 60) return "Cute Connection! 😊";
  return "Friendzone Alert? 🧊";
};
