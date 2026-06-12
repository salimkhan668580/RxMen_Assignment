import { useMemo } from 'react'
import { listItems } from '@/data/listItems'

export function useListItems() {
  return useMemo(() => listItems, [])
}
