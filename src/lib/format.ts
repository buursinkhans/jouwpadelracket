export const formatEur = (value: number) => `€ ${value.toFixed(2).replace('.', ',')}`;

/** 2026-12-24 becomes 24-12-2026. */
export const formatDate = (iso: string) => iso.split('-').reverse().join('-');
