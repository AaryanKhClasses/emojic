# emojic
emojic is a tiny esoteric programming language written in **TypeScript**, designed for fun, experimentation, and weirdness.

Programs are written entirely using **emojis**, including numbers, operators, loops, and I/O.

This repository contains the **emojic** interpreter, CLI tool, and example programs.

## Features
1. Emoji-based syntax
2. Stack-based execution model
3. Loops, arithmetic, strings, printing
4. CLI utility
5. Extendable & hackable interpreter
6. **Written fully in TypeScript**

## Installation
To install the emojic CLI tool globally, run:

```bash
git clone https://github.com/AaryanKhClasses/emojic
cd emojic
npm install
npm run build
npm link
```

This makes the emojic command available globally:
```bash
emojic <file.emojic>
```

## Language Technical Overview
emojic is a **stack-based** language and all operations work on the stack.

### Numbers:
Use emoji digits:
```
0️⃣ 1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣ 6️⃣ 7️⃣ 8️⃣ 9️⃣
```
Multiple digits can be combined to form larger numbers:
```
1️⃣2️⃣3️⃣  =>  123
```

### Stack Operations:
| Emoji | Operation |
| ----- | --------- |
| 📥 | Push to stack |
| 📤 | Print (non-destructive peek) |
| 🔁 | Duplicate top element |
| 🔄 | Swap top 2 elements |
| 🎉 | Pop / discard top element |

### Arithmetic Operations:
| Emoji | Operation |
| ----- | --------- |
| ➕ | Addition |
| ➖ | Subtraction |
| ✖️ | Multiplication |
| ➗ | Division |

All binary ops pop two values from the stack.

### Loops:
```
🔂
    ... body ...
🔚
```
Executes while top of stack is not equal to 0.

### Strings:
Use the delimiter emojis to create strings:
```
🗣️Hello World!🗣️
```

### No-Strings Mode:
Add `🚫🗣️` at the beginning of your `.emojic` file to disable string literals.

If you try to use `🗣️` in no-strings mode, you'll get an error:
```
Error: Cannot print strings in 🚫🗣️ mode
```

## Contributing
This was just a one-day fun project, but feel free to open issues or PRs if you want to add features or fix bugs! Fork the repo, make your changes, and submit a pull request.

Current Ideas in my mind:
- Add ASCII printing
- Add an official REPL
- Add a Playground website
- Add some more example programs

## License
The project is licensed under the GNU GPL-v3.0 License. See the [LICENSE](LICENSE) file for details.

&copy; 2025, [AaryanKh](https://github.com/AaryanKhClasses)
