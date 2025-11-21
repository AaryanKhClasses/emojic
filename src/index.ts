import { Interpreter, RunResult } from "./interpreter"
import { lex } from "./lexer"
import { parse } from "./parser"

export async function runSource(source: string): Promise<RunResult> {
    const { tokens } = lex(source)
    const ast = parse(tokens)
    const vm = new Interpreter()
    return vm.run(ast)
}
