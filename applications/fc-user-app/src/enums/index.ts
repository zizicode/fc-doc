export const TradingCountries = {
    // América del Norte y LATAM
    MEXICO: 'Mexico',
    BRAZIL: 'Brazil',
    ARGENTINA: 'Argentina',
    COLOMBIA: 'Colombia',
    CHILE: 'Chile',
    PERU: 'Peru',
    DOMINICAN_REPUBLIC: 'Dominican Republic',
  
    // Europa Occidental
    UK: 'United Kingdom',
    GERMANY: 'Germany',
    FRANCE: 'France',
    SPAIN: 'Spain',
    ITALY: 'Italy',
    SWITZERLAND: 'Switzerland',
    NETHERLANDS: 'Netherlands',
    SWEDEN: 'Sweden',
    POLAND: 'Poland',
  
    // Europa del Este y Asia Central
    RUSSIA: 'Russia',
    UKRAINE: 'Ukraine',
    TURKEY: 'Turkey',
  
    // Asia destacados
    JAPAN: 'Japan',
    SOUTH_KOREA: 'South Korea',
    INDIA: 'India',
  
    // Oceanía
    AUSTRALIA: 'Australia',
  } as const;
  
  export type TradingCountry = keyof typeof TradingCountries;
  