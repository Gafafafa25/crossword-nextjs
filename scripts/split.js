import { join, dirname } from "path"
import {existsSync, readFileSync} from "node:fs"
import {mkdir, writeFile} from "node:fs/promises"
import {fileURLToPath} from "node:url";


const scriptPath = fileURLToPath(import.meta.url)
const scriptDir = dirname(scriptPath)

async function sortWords() {
    const src = readFileSync(join(scriptDir, "russian_nouns.txt"), "utf8")

    const uploadsDir = join(process.cwd(), "public", "words")

    if (!existsSync(uploadsDir)) {
        await mkdir(uploadsDir, {recursive: true})
    }

    const groups = {}

    for (const line of src.split("\n")) {
        const word = line.trim()
        if (!word) continue

        const len = word.length

        //(groups[len] ||= []).push(word) - аналогия записи:
        groups[len] = groups[len] || []
        groups[len].push(word)
    }

    for (const [len, words] of Object.entries(groups)) {
        const filepath = join(uploadsDir, `${len}_letters.txt`)
        await writeFile(filepath, words.join("\n"), "utf8")
        console.log(`${len} букв: ${words.length} слов -> ${filepath}`)
    }
}

sortWords()