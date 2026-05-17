import codesJson from './data/codes.json'

export type ChiroIcd10Code = {
  /** The ICD-10-CM code (e.g. "M99.03", "S33.5XXA"). */
  code: string
  /** Full official description from ICD-10-CM. */
  description: string
  /** Loose category for grouping (e.g. "spine_dysfunction", "injury_sprain"). */
  category: string
  /** Anatomic region (e.g. "lumbar", "cervical"). */
  region: string
  /** True if Medicare reimburses for chiropractic care under this diagnosis. */
  medicareCovered: boolean
  /**
   * True if Medicare requires the AT (active treatment) modifier on CPT
   * codes when billing this diagnosis. Only relevant for Medicare claims;
   * other payers do not use the AT modifier.
   */
  atModifierRequired: boolean
  /** True if this is a billable code (some parent codes are not). */
  billable: boolean
  /** Optional clinical or billing notes. */
  notes?: string
}

/** The full list of curated chiropractic ICD-10 codes. */
export const codes: ChiroIcd10Code[] = codesJson as ChiroIcd10Code[]

/** Look up a single code by its ICD-10 string. Case-insensitive. */
export function getByCode(code: string): ChiroIcd10Code | undefined {
  const norm = code.trim().toUpperCase()
  return codes.find((c) => c.code === norm)
}

/** All codes in a given anatomic region (e.g. "lumbar", "cervical"). */
export function getByRegion(region: string): ChiroIcd10Code[] {
  const norm = region.trim().toLowerCase()
  return codes.filter((c) => c.region === norm)
}

/** All codes in a given category (e.g. "spine_dysfunction", "injury_sprain"). */
export function getByCategory(category: string): ChiroIcd10Code[] {
  const norm = category.trim().toLowerCase()
  return codes.filter((c) => c.category === norm)
}

/** All codes flagged as Medicare-covered for chiropractic services. */
export function getMedicareCovered(): ChiroIcd10Code[] {
  return codes.filter((c) => c.medicareCovered)
}

/** All codes that require the AT modifier when billed to Medicare. */
export function getAtModifierRequired(): ChiroIcd10Code[] {
  return codes.filter((c) => c.atModifierRequired)
}

/** All billable codes — excludes deprecated or parent-only entries. */
export function getBillable(): ChiroIcd10Code[] {
  return codes.filter((c) => c.billable)
}

/** Distinct list of all regions present in the dataset. */
export function listRegions(): string[] {
  return Array.from(new Set(codes.map((c) => c.region))).sort()
}

/** Distinct list of all categories present in the dataset. */
export function listCategories(): string[] {
  return Array.from(new Set(codes.map((c) => c.category))).sort()
}
