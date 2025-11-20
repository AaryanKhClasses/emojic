#! /usr/bin/env node

import fs from "fs"
import path from "path"
import { runSource } from "."

async function main() {
    const args = process.argv.slice(2)
    if(args.length === 0) {
        console.log("Usage: emojic <file.emojic>")
        process.exit(1)
    }

    const filePath = path.resolve(process.cwd(), args[0])
    if(!fs.existsSync(filePath)) {
        console.error(`File not found: ${filePath}`)
        process.exit(1)
    }

    const src = fs.readFileSync(filePath, "utf-8")
    const res = await runSource(src)
    if(res.output.length > 0) console.log(res.output.join(''))
}

main().catch(err => {
    console.error("Error:", err)
    process.exit(1)
})
