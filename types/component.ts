
export interface Table {
  data: PlaceholderData[]
  sortKey: keyof PlaceholderData | ''
  sortOrder: 'asc' | 'desc' | ''
}
