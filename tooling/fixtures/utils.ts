import {clsx,type ClassValue} from 'clsx'
import {twMerge} from 'tailwind-merge'

// Host utility for the original shadcn demo, only used by the validation workspace.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
