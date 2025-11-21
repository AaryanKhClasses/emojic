export type Token =
    | { type: 'NUMBER', value: number }
    | { type: 'STRING', value: string }
    | { type: 'PUSH' }
    | { type: 'POP' }
    | { type: 'ADD' }
    | { type: 'SUB' }
    | { type: 'MUL' }
    | { type: 'DIV' }
    | { type: 'DUP' }
    | { type: 'SWAP' }
    | { type: 'PRINT' }
    | { type: 'LOOP_BEGIN' }
    | { type: 'LOOP_END' }

export type LexResult = {
    tokens: Token[]
    noStringsMode: boolean
}

const DIGIT_MAP: Record<string, string> = {
    '0️⃣': '0', '0⃠': '0',
    '1️⃣': '1', '1⃠': '1',
    '2️⃣': '2', '2⃠': '2',
    '3️⃣': '3', '3⃠': '3',
    '4️⃣': '4', '4⃠': '4',
    '5️⃣': '5', '5⃠': '5',
    '6️⃣': '6', '6⃠': '6',
    '7️⃣': '7', '7⃠': '7',
    '8️⃣': '8', '8⃠': '8',
    '9️⃣': '9', '9⃠': '9',
}

const SINGLE_TOKENS: Record<string, Token> = {
    '📥': { type: 'PUSH' },
    '📤': { type: 'PRINT' },
    '🎉': { type: 'POP' },
    '➕': { type: 'ADD' },
    '➖': { type: 'SUB' },
    '✖️': { type: 'MUL' },
    '➗': { type: 'DIV' },
    '🔁': { type: 'DUP' },
    '🔄': { type: 'SWAP' },
    '🔂': { type: 'LOOP_BEGIN' },
    '🔚': { type: 'LOOP_END' },
}

const STRING_DELIMITER = '🗣️'

function readDigit(src: string, i: number): { digit: string | null, size: number } {
    const threeChar = src.slice(i, i + 3)
    if(DIGIT_MAP[threeChar]) return { digit: DIGIT_MAP[threeChar], size: 3 }
    const twoChar = src.slice(i, i + 2)
    if(DIGIT_MAP[twoChar]) return { digit: DIGIT_MAP[twoChar], size: 2 }
    const oneChar = src[i]
    if(DIGIT_MAP[oneChar]) return { digit: DIGIT_MAP[oneChar], size: 1 }
    return { digit: null, size: 0 }
}

const NO_STRINGS_MODE = '🚫🗣️'

export function lex(source: string): LexResult {
    let noStringsMode = false
    if(source.startsWith(NO_STRINGS_MODE)) {
        noStringsMode = true
        source = source.slice(NO_STRINGS_MODE.length)
    }
    
    const tokens: Token[] = []
    let i = 0
    while(i < source.length) {
        const char = source[i]

        // Whitespace - Ignore
        if(/\s/.test(char)) {
            i++
            continue
        }

        // Strings
        if(source.startsWith(STRING_DELIMITER, i)) {
            if(noStringsMode) throw new Error('Cannot print strings in 🚫🗣️  mode')
            i += STRING_DELIMITER.length
            let str = ''
            while(i < source.length && !source.startsWith(STRING_DELIMITER, i)) {
                str += source[i]
                i++
            }
            if(!source.startsWith(STRING_DELIMITER, i)) throw new Error('Unterminated string literal')
            i += STRING_DELIMITER.length
            tokens.push({ type: 'STRING', value: str })
            continue
        }

        // Numbers
        const { digit, size } = readDigit(source, i)
        if(digit !== null) {
            let numStr = digit
            i += size
            while(true) {
                const next = readDigit(source, i)
                if(next.digit === null) break
                numStr += next.digit
                i += next.size
            }
            tokens.push({ type: 'NUMBER', value: parseInt(numStr, 10) })
            continue
        }

        // Single-character tokens
        const twoCharToken = source.slice(i, i + 2)
        if(SINGLE_TOKENS[char]) {
            tokens.push(SINGLE_TOKENS[char])
            i++
            continue
        }
        if(SINGLE_TOKENS[twoCharToken]) {
            tokens.push(SINGLE_TOKENS[twoCharToken])
            i += 2
            continue
        }
        throw new Error(`Unexpected character at index ${i}: '${char}'`)
    }
    return { tokens, noStringsMode }
}
