import { Token } from "./lexer"

export type ASTNode =
    | { type: 'Push', value: number }
    | { type: 'Pop' }
    | { type: 'Add' }
    | { type: 'Sub' }
    | { type: 'Mul' }
    | { type: 'Div' }
    | { type: 'Dup' }
    | { type: 'Swap' }
    | { type: 'Print' }
    | { type: 'String', value: string }
    | { type: 'Loop', body: ASTNode[] }

export function parse(tokens: Token[]): ASTNode[] {
    let i = 0
    function parseBlock(): ASTNode[] {
        const nodes: ASTNode[] = []
    
        while(i < tokens.length) {
            const token = tokens[i]
            if(token.type === 'LOOP_BEGIN') {
                i++
                const body = parseBlock()
                nodes.push({ type: 'Loop', body })
                continue
            }
            if(token.type === 'LOOP_END') {
                i++
                return nodes
            }
            if(token.type === 'PUSH') {
                const next = tokens[i + 1]
                if(!next || next.type !== 'NUMBER') throw new Error('Expected number after PUSH')
                nodes.push({ type: 'Push', value: next.value })
                i += 2
                continue
            }
            nodes.push(tokenToNode(token))
            i++
        }
        return nodes
    }
    return parseBlock()
}

function tokenToNode(token: Token): ASTNode {
    switch(token.type) {
        case 'NUMBER': return { type: 'Push', value: token.value }
        case 'POP': return { type: 'Pop' }
        case 'ADD': return { type: 'Add' }
        case 'SUB': return { type: 'Sub' }
        case 'MUL': return { type: 'Mul' }
        case 'DIV': return { type: 'Div' }
        case 'DUP': return { type: 'Dup' }
        case 'SWAP': return { type: 'Swap' }
        case 'PRINT': return { type: 'Print' }
        case 'STRING': return { type: 'String', value: token.value }
        default: throw new Error(`Unexpected token type: ${token.type}`)
    }
}
