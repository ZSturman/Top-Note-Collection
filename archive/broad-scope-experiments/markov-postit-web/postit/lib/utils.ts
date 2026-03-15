import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import {getErrorMessage} from "./errorMessages"
import { TServerPostit, TPostit } from "./types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export { getErrorMessage }

export function sortPostits(postits: Array<TServerPostit>) {
  return postits.sort((a, b) => {
    if ((a.dateUpdated ?? 0) < (b.dateUpdated ?? 0)) return 1
    if ((a.dateUpdated ?? 0) > (b.dateUpdated ?? 0)) return -1
    return 0
  })
}
