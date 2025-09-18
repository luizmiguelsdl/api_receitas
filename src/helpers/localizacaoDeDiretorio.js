import path from "path"
import { fileURLToPath } from "node:url"
import { existsSync,unlinkSync } from "node:fs"
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export const importacoes  = {
    __dirname,
    __filename,
    existsSync,
    unlinkSync
}