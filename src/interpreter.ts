import { ASTNode } from "./parser"

export type RunResult = {
    output: string[]
    stack: number[]
}

export class Interpreter {
    stack: number[] = []
    output: string[] = []

    run(nodes: ASTNode[]): RunResult {
        for(const node of nodes) this.evalNode(node)
        return { output: this.output, stack: this.stack }
    }

    evalNode(node: ASTNode) {
        switch(node.type) {
            case 'Push':
                this.stack.push(node.value)
                break
            case 'Pop':
                this.pop()
                break
            case 'Add': {
                const b = this.pop()
                const a = this.pop()
                this.stack.push(a + b)
                break
            }
            case 'Sub': {
                const b = this.pop()
                const a = this.pop()
                this.stack.push(a - b)
                break
            }
            case 'Mul': {
                const b = this.pop()
                const a = this.pop()
                this.stack.push(a * b)
                break
            }
            case 'Div': {
                const b = this.pop()
                const a = this.pop()
                this.stack.push(Math.floor(a / b))
                break
            }
            case 'Dup': {
                const val = this.peek()
                this.stack.push(val)
                break
            }
            case 'Swap': {
                const a = this.pop()
                const b = this.pop()
                this.stack.push(a, b)
                break
            }
            case 'Print': {
                const val = this.peek()
                this.output.push(val.toString())
                break
            }
            case 'String':
                this.output.push(node.value)
                break
            case 'Loop':
                this.execLoop(node.body)
                break
            default:
                const never: never = node
                throw new Error(`Unhandled AST node type: ${(never as any).type}`)
        }
    }

    execLoop(body: ASTNode[]) {
        while(this.peek() !== 0) {
            for(const node of body) this.evalNode(node)
        }
    }

    pop(): number {
        const val = this.stack.pop()
        if(val === undefined) throw new Error('Stack underflow')
        return val
    }

    peek(): number {
        const val = this.stack[this.stack.length - 1]
        if(val === undefined) throw new Error('Stack underflow')
        return val
    }
}
