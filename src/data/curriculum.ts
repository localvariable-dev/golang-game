import type { Badge, Chapter, PlayerProgress, RankTier } from '../types';

const RAW_CHAPTERS: Chapter[] = [
  {
    id: 'hello-gopheria',
    number: 1,
    title: 'Hello, Gopheria',
    regionName: 'The Emerald Meadow',
    subtitle: 'Master packages, printing, variables, and Go’s clean type system.',
    accentColor: '#34D399',
    track: 'foundations',
    difficulty: 'Beginner',
    exercises: [
      {
        id: 'go-1-1',
        chapterId: 'hello-gopheria',
        number: '1.1',
        title: 'First Spell',
        xp: 25,
        lore: 'You awaken in the Emerald Meadow of Gopheria. Every Go program begins with a package declaration and a main function—your first incantation.',
        concept:
          'Every executable Go program starts in `package main` and runs `func main()`. To print text to the terminal, import the standard library `fmt` package and call `fmt.Println(...)`.',
        codeExample: `package main

import "fmt"

func main() {
    fmt.Println("Greetings, traveler!")
}`,
        instructions: [
          'Keep `package main` and `import "fmt"` intact.',
          'Call `fmt.Println` inside `main()` to print `Hello, Gopheria!` exactly.',
        ],
        starterCode: `package main

import "fmt"

func main() {
    // Cast your first Go spell below:
    
}
`,
        solutionCode: `package main

import "fmt"

func main() {
    fmt.Println("Hello, Gopheria!")
}
`,
        hint: 'Use `fmt.Println("Hello, Gopheria!")` inside `func main()`.',
        validate: (stdout, code) => {
          const hasPrintln = /fmt\.Println\s*\(/.test(code);
          const hasExactOutput = stdout.trim() === 'Hello, Gopheria!';
          return {
            passed: hasPrintln && hasExactOutput,
            checks: [
              { label: 'Uses fmt.Println()', ok: hasPrintln },
              { label: 'Outputs "Hello, Gopheria!"', ok: hasExactOutput },
            ],
          };
        },
      },
      {
        id: 'go-1-2',
        chapterId: 'hello-gopheria',
        number: '1.2',
        title: 'Rune Inscriptions',
        xp: 25,
        lore: 'Before entering the village, you must engrave your name and starting level onto your guild pass.',
        concept:
          'Inside functions, Go gives you the short variable declaration operator `:=`. It declares and infers the variable type in one step without needing `var`.',
        codeExample: `hero := "Byte"
hp := 100
fmt.Println(hero, hp)`,
        instructions: [
          'Declare a variable `heroName` using `:=` with any string name.',
          'Declare a variable `level` using `:=` set to `1`.',
          'Print both using `fmt.Println(heroName, level)`.',
        ],
        starterCode: `package main

import "fmt"

func main() {
    // Declare heroName and level using :=
    
}
`,
        solutionCode: `package main

import "fmt"

func main() {
    heroName := "Gopher"
    level := 1
    fmt.Println(heroName, level)
}
`,
        hint: 'Write `heroName := "Gopher"` and `level := 1`, then `fmt.Println(heroName, level)`.',
        validate: (stdout, code) => {
          const hasShortDecl = /heroName\s*:=/.test(code) && /level\s*:=/.test(code);
          const hasLevelOne = /\b1\b/.test(stdout.trim());
          const nonEmpty = stdout.trim().split(/\s+/).length >= 2;
          return {
            passed: hasShortDecl && hasLevelOne && nonEmpty,
            checks: [
              { label: 'Uses := for heroName and level', ok: hasShortDecl },
              { label: 'Prints heroName and level 1', ok: hasLevelOne && nonEmpty },
            ],
          };
        },
      },
      {
        id: 'go-1-3',
        chapterId: 'hello-gopheria',
        number: '1.3',
        title: 'Elemental Types',
        xp: 30,
        lore: 'The meadow alchemist asks you to record your potion’s potency and readiness in the ledger.',
        concept:
          'Go is statically typed. Common primitive types are `string`, `int`, `float64`, and `bool`. Use `fmt.Printf` with verbs like `%s`, `%d`, `%.1f`, and `%t` for formatted output.',
        codeExample: `fmt.Printf("Name: %s | Potency: %.1f | Ready: %t\\n", "Elixir", 9.5, true)`,
        instructions: [
          'Create `potion := "Mana"`, `potency := 12.5`, and `ready := true`.',
          'Use `fmt.Printf` to print `Potion: Mana | Potency: 12.5 | Ready: true`.',
        ],
        starterCode: `package main

import "fmt"

func main() {
    potion := "Mana"
    potency := 12.5
    ready := true

    // Format and print with fmt.Printf
    
}
`,
        solutionCode: `package main

import "fmt"

func main() {
    potion := "Mana"
    potency := 12.5
    ready := true

    fmt.Printf("Potion: %s | Potency: %.1f | Ready: %t\n", potion, potency, ready)
}
`,
        hint: 'Try `fmt.Printf("Potion: %s | Potency: %.1f | Ready: %t\\n", potion, potency, ready)`.',
        validate: (stdout, code) => {
          const usesPrintf = /fmt\.Printf\s*\(/.test(code);
          const expected = 'Potion: Mana | Potency: 12.5 | Ready: true';
          const matchesOutput = stdout.trim() === expected;
          return {
            passed: usesPrintf && matchesOutput,
            checks: [
              { label: 'Uses fmt.Printf()', ok: usesPrintf },
              { label: `Outputs "${expected}"`, ok: matchesOutput },
            ],
          };
        },
      },
      {
        id: 'go-1-4',
        chapterId: 'hello-gopheria',
        number: '1.4',
        title: 'Boss: The Village Gatekeeper',
        xp: 50,
        isBoss: true,
        lore: 'The Gatekeeper demands a toll of 35 gold coins before opening the road to Ironwatch Keep. Calculate your remaining gold!',
        concept:
          'Use `const` for values that never change during execution. Arithmetic in Go (`+`, `-`, `*`, `/`, `%`) requires operands of the same numeric type.',
        codeExample: `const tax = 10
remaining := gold - tax`,
        instructions: [
          'Define `const toll = 35`.',
          'Start with `gold := 120` and subtract `toll`.',
          'Print `Remaining gold: 85`.',
        ],
        starterCode: `package main

import "fmt"

func main() {
    // Define const toll and calculate remaining gold
    gold := 120
    
}
`,
        solutionCode: `package main

import "fmt"

func main() {
    const toll = 35
    gold := 120
    remaining := gold - toll
    fmt.Printf("Remaining gold: %d\n", remaining)
}
`,
        hint: 'Declare `const toll = 35`, compute `remaining := gold - toll`, and print `Remaining gold: 85`.',
        validate: (stdout, code) => {
          const hasConst = /const\s+toll\s*=\s*35/.test(code);
          const hasOutput = stdout.trim() === 'Remaining gold: 85';
          return {
            passed: hasConst && hasOutput,
            checks: [
              { label: 'Declares const toll = 35', ok: hasConst },
              { label: 'Outputs "Remaining gold: 85"', ok: hasOutput },
            ],
          };
        },
      },
    ],
  },
  {
    id: 'control-citadel',
    number: 2,
    title: 'The Control Citadel',
    regionName: 'Ironwatch Keep',
    subtitle: 'Command program flow with if/else, switch statements, and Go’s single for loop.',
    accentColor: '#38BDF8',
    track: 'foundations',
    difficulty: 'Beginner',
    exercises: [
      {
        id: 'go-2-1',
        chapterId: 'control-citadel',
        number: '2.1',
        title: 'The Forked Path',
        xp: 25,
        lore: 'A rickety rope bridge spans the chasm. Only travelers with at least 50 stamina can cross safely.',
        concept:
          'In Go, `if` conditions do not use parentheses `()`, but curly braces `{}` are always required. You can even declare a short variable inside the `if` header.',
        codeExample: `if hp > 0 {
    fmt.Println("Still standing!")
} else {
    fmt.Println("Need rest!")
}`,
        instructions: [
          'Check if `stamina >= 50`.',
          'If true, print `Cross the bridge!`. Otherwise, print `Rest at camp.`.',
          'Keep `stamina := 65` so the hero crosses.',
        ],
        starterCode: `package main

import "fmt"

func main() {
    stamina := 65

    // Write your if / else statement below:
    
}
`,
        solutionCode: `package main

import "fmt"

func main() {
    stamina := 65

    if stamina >= 50 {
        fmt.Println("Cross the bridge!")
    } else {
        fmt.Println("Rest at camp.")
    }
}
`,
        hint: 'Write `if stamina >= 50 { fmt.Println("Cross the bridge!") } else { fmt.Println("Rest at camp.") }`.',
        validate: (stdout, code) => {
          const hasIfElse = /\bif\b/.test(code) && /\belse\b/.test(code);
          const hasOut = stdout.trim() === 'Cross the bridge!';
          return {
            passed: hasIfElse && hasOut,
            checks: [
              { label: 'Uses if / else branching', ok: hasIfElse },
              { label: 'Outputs "Cross the bridge!"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-2-2',
        chapterId: 'control-citadel',
        number: '2.2',
        title: 'The Guild Board',
        xp: 30,
        lore: 'At the Citadel’s Guild Board, each adventurer class receives a distinct weapon.',
        concept:
          'Go’s `switch` statement does NOT fall through by default—no `break` keyword is needed! Each `case` stops automatically when matched.',
        codeExample: `switch role {
case "knight":
    fmt.Println("Iron Sword")
default:
    fmt.Println("Wooden Staff")
}`,
        instructions: [
          'Use a `switch` on `class := "gopher"`.',
          'Add cases for `"gopher"` (`"Binary Hammer"`), `"mage"` (`"Arcane Staff"`), and `default` (`"Traveler Dagger"`).',
        ],
        starterCode: `package main

import "fmt"

func main() {
    class := "gopher"

    // Switch on class below:
    
}
`,
        solutionCode: `package main

import "fmt"

func main() {
    class := "gopher"

    switch class {
    case "gopher":
        fmt.Println("Binary Hammer")
    case "mage":
        fmt.Println("Arcane Staff")
    default:
        fmt.Println("Traveler Dagger")
    }
}
`,
        hint: 'Use `switch class { case "gopher": fmt.Println("Binary Hammer") ... }`.',
        validate: (stdout, code) => {
          const hasSwitch = /\bswitch\s+class\b/.test(code) && /\bdefault:/.test(code);
          const hasOut = stdout.trim() === 'Binary Hammer';
          return {
            passed: hasSwitch && hasOut,
            checks: [
              { label: 'Uses switch with default case', ok: hasSwitch },
              { label: 'Outputs "Binary Hammer"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-2-3',
        chapterId: 'control-citadel',
        number: '2.3',
        title: 'Training Loop',
        xp: 30,
        lore: 'Inside the courtyard, you must strike the training dummy 5 times in a row.',
        concept:
          'Go has only ONE looping keyword: `for`. It handles C-style loops (`for i := 1; i <= 5; i++`), while-style loops (`for x < 10`), and infinite loops (`for {}`).',
        codeExample: `for i := 1; i <= 3; i++ {
    fmt.Println("Step", i)
}`,
        instructions: [
          'Write a `for` loop from `i := 1` to `i <= 5`.',
          'Print `Strike 1` through `Strike 5` on separate lines.',
        ],
        starterCode: `package main

import "fmt"

func main() {
    // Loop from 1 to 5:
    
}
`,
        solutionCode: `package main

import "fmt"

func main() {
    for i := 1; i <= 5; i++ {
        fmt.Println("Strike", i)
    }
}
`,
        hint: 'Use `for i := 1; i <= 5; i++ { fmt.Println("Strike", i) }`.',
        validate: (stdout, code) => {
          const hasFor = /\bfor\s+i\s*:=/.test(code);
          const expected = 'Strike 1\nStrike 2\nStrike 3\nStrike 4\nStrike 5';
          const matches = stdout.trim() === expected;
          return {
            passed: hasFor && matches,
            checks: [
              { label: 'Uses a for loop', ok: hasFor },
              { label: 'Prints Strike 1 through Strike 5', ok: matches },
            ],
          };
        },
      },
      {
        id: 'go-2-4',
        chapterId: 'control-citadel',
        number: '2.4',
        title: 'Boss: FizzBuzz Dragon',
        xp: 50,
        isBoss: true,
        lore: 'The FizzBuzz Dragon guards the Citadel vault! Chant the sequence from 1 to 15 to lull it to sleep.',
        concept:
          'Combine `for` loops with `if / else if / else` and the modulo operator `%` to check divisibility.',
        codeExample: `if i%15 == 0 {
    fmt.Println("FizzBuzz")
}`,
        instructions: [
          'Loop `i` from `1` to `15` inclusive.',
          'Print `"FizzBuzz"` if divisible by 3 and 5, `"Fizz"` if divisible by 3, `"Buzz"` if divisible by 5, otherwise print `i`.',
        ],
        starterCode: `package main

import "fmt"

func main() {
    for i := 1; i <= 15; i++ {
        // Defeat the FizzBuzz Dragon:
        
    }
}
`,
        solutionCode: `package main

import "fmt"

func main() {
    for i := 1; i <= 15; i++ {
        if i%15 == 0 {
            fmt.Println("FizzBuzz")
        } else if i%3 == 0 {
            fmt.Println("Fizz")
        } else if i%5 == 0 {
            fmt.Println("Buzz")
        } else {
            fmt.Println(i)
        }
    }
}
`,
        hint: 'Check `i%15 == 0` first, then `i%3 == 0`, then `i%5 == 0`, else `fmt.Println(i)`.',
        validate: (stdout) => {
          const expected = [
            '1', '2', 'Fizz', '4', 'Buzz',
            'Fizz', '7', '8', 'Fizz', 'Buzz',
            '11', 'Fizz', '13', '14', 'FizzBuzz',
          ].join('\n');
          const matches = stdout.trim() === expected;
          return {
            passed: matches,
            checks: [
              { label: 'Prints 15 lines in exact FizzBuzz order', ok: matches },
            ],
          };
        },
      },
    ],
  },
  {
    id: 'data-forge',
    number: 3,
    title: 'The Data Forge',
    regionName: 'Emberpeak Smithy',
    subtitle: 'Craft dynamic slices, iterate with range, index maps, and forge custom structs.',
    accentColor: '#F59E0B',
    track: 'foundations',
    difficulty: 'Beginner',
    exercises: [
      {
        id: 'go-3-1',
        chapterId: 'data-forge',
        number: '3.1',
        title: 'Inventory Bag',
        xp: 30,
        lore: 'Your leather satchel needs to hold gear dynamically as you loot dungeons.',
        concept:
          'Unlike fixed-size arrays, a Go **slice** (`[]T`) can grow dynamically with the built-in `append(slice, item)` function.',
        codeExample: `bag := []string{"Torch", "Rope"}
bag = append(bag, "Compass")`,
        instructions: [
          'Start with `bag := []string{"Sword", "Potion"}`.',
          'Use `append` to add `"Shield"` to `bag`.',
          'Print `bag` and `len(bag)`.',
        ],
        starterCode: `package main

import "fmt"

func main() {
    bag := []string{"Sword", "Potion"}

    // Append "Shield" and print bag + length
    
}
`,
        solutionCode: `package main

import "fmt"

func main() {
    bag := []string{"Sword", "Potion"}
    bag = append(bag, "Shield")
    fmt.Println(bag, len(bag))
}
`,
        hint: 'Assign `bag = append(bag, "Shield")`, then `fmt.Println(bag, len(bag))`.',
        validate: (stdout, code) => {
          const usesAppend = /append\s*\(/.test(code);
          const hasOut = stdout.includes('Sword') && stdout.includes('Shield') && stdout.includes('3');
          return {
            passed: usesAppend && hasOut,
            checks: [
              { label: 'Uses append()', ok: usesAppend },
              { label: 'Prints updated slice with length 3', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-3-2',
        chapterId: 'data-forge',
        number: '3.2',
        title: 'Ranging the Armory',
        xp: 30,
        lore: 'Count the total power of all enchanted gems in your chest.',
        concept:
          'Use `for index, value := range slice` to iterate over slices cleanly. If you do not need the index, replace it with the blank identifier `_`.',
        codeExample: `for _, v := range nums {
    total += v
}`,
        instructions: [
          'Iterate over `gems := []int{10, 25, 15, 50}` using `range`.',
          'Sum all values into `total` and print `Total power: 100`.',
        ],
        starterCode: `package main

import "fmt"

func main() {
    gems := []int{10, 25, 15, 50}
    total := 0

    // Sum gems using range
    
}
`,
        solutionCode: `package main

import "fmt"

func main() {
    gems := []int{10, 25, 15, 50}
    total := 0

    for _, g := range gems {
        total += g
    }
    fmt.Printf("Total power: %d\n", total)
}
`,
        hint: 'Write `for _, g := range gems { total += g }`, then print `Total power: 100`.',
        validate: (stdout, code) => {
          const usesRange = /\brange\s+gems\b/.test(code);
          const hasOut = stdout.trim() === 'Total power: 100';
          return {
            passed: usesRange && hasOut,
            checks: [
              { label: 'Uses for ... range gems', ok: usesRange },
              { label: 'Outputs "Total power: 100"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-3-3',
        chapterId: 'data-forge',
        number: '3.3',
        title: 'Potion Ledger',
        xp: 35,
        lore: 'The Emberpeak quartermaster tracks stock using key-value ledgers.',
        concept:
          'A `map[KeyType]ValueType` stores unordered key-value pairs. You can initialize one with a map literal `map[string]int{"Healing": 4}`.',
        codeExample: `stock := map[string]int{
    "Arrows": 20,
}
stock["Bombs"] = 3`,
        instructions: [
          'Create `potions := map[string]int{"Healing": 3, "Mana": 5}`.',
          'Add `"Stamina": 2` to the map.',
          'Print `potions["Healing"]` and `potions["Stamina"]`.',
        ],
        starterCode: `package main

import "fmt"

func main() {
    // Create the potions map and add Stamina
    
}
`,
        solutionCode: `package main

import "fmt"

func main() {
    potions := map[string]int{
        "Healing": 3,
        "Mana":    5,
    }
    potions["Stamina"] = 2
    fmt.Println(potions["Healing"], potions["Stamina"])
}
`,
        hint: 'Initialize `potions := map[string]int{"Healing": 3, "Mana": 5}`, set `potions["Stamina"] = 2`, and print `3 2`.',
        validate: (stdout, code) => {
          const hasMap = /map\[string\]int/.test(code);
          const hasOut = stdout.trim() === '3 2';
          return {
            passed: hasMap && hasOut,
            checks: [
              { label: 'Declares map[string]int', ok: hasMap },
              { label: 'Outputs "3 2"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-3-4',
        chapterId: 'data-forge',
        number: '3.4',
        title: 'Boss: Hero Blueprint',
        xp: 50,
        isBoss: true,
        lore: 'Forge a custom data blueprint for every adventurer in Gopheria!',
        concept:
          'Go does not have classes; instead it uses `struct` types to group fields together cleanly.',
        codeExample: `type Item struct {
    Name  string
    Value int
}
sword := Item{Name: "Excalibur", Value: 500}`,
        instructions: [
          'Define `type Hero struct` with `Name string` and `HP int`.',
          'Create `h := Hero{Name: "Gopher", HP: 120}`.',
          'Print `Gopher has 120 HP`.',
        ],
        starterCode: `package main

import "fmt"

// Define Hero struct here

func main() {
    // Instantiate Hero and print stats
    
}
`,
        solutionCode: `package main

import "fmt"

type Hero struct {
    Name string
    HP   int
}

func main() {
    h := Hero{Name: "Gopher", HP: 120}
    fmt.Printf("%s has %d HP\n", h.Name, h.HP)
}
`,
        hint: 'Define `type Hero struct { Name string; HP int }`, create `h := Hero{Name: "Gopher", HP: 120}`, and use `fmt.Printf`.',
        validate: (stdout, code) => {
          const hasStruct = /type\s+Hero\s+struct/.test(code);
          const hasOut = stdout.trim() === 'Gopher has 120 HP';
          return {
            passed: hasStruct && hasOut,
            checks: [
              { label: 'Defines Hero struct', ok: hasStruct },
              { label: 'Outputs "Gopher has 120 HP"', ok: hasOut },
            ],
          };
        },
      },
    ],
  },
  {
    id: 'function-sanctum',
    number: 4,
    title: 'Functions & Closures',
    regionName: 'Astral Tower',
    subtitle: 'Master multiple return values, variadic parameters, and first-class closures.',
    accentColor: '#A78BFA',
    track: 'foundations',
    difficulty: 'Beginner',
    exercises: [
      {
        id: 'go-4-1',
        chapterId: 'function-sanctum',
        number: '4.1',
        title: 'Dual Runes',
        xp: 35,
        lore: 'In Go, functions can return more than one value—most famously a result alongside an error or remainder.',
        concept:
          'List multiple return types in parentheses after the parameter list: `func divide(a, b int) (int, int)`.',
        codeExample: `func swap(a, b string) (string, string) {
    return b, a
}`,
        instructions: [
          'Write `func divide(a, b int) (int, int)` returning `a / b, a % b`.',
          'Call `q, r := divide(17, 5)` in `main()` and print `q, r`.',
        ],
        starterCode: `package main

import "fmt"

// Write divide(a, b int) (int, int)

func main() {
    // Call divide(17, 5) and print quotient and remainder
    
}
`,
        solutionCode: `package main

import "fmt"

func divide(a, b int) (int, int) {
    return a / b, a % b
}

func main() {
    q, r := divide(17, 5)
    fmt.Println(q, r)
}
`,
        hint: 'Define `func divide(a, b int) (int, int) { return a / b, a % b }`.',
        validate: (stdout, code) => {
          const hasFunc = /func\s+divide\s*\(/.test(code);
          const hasOut = stdout.trim() === '3 2';
          return {
            passed: hasFunc && hasOut,
            checks: [
              { label: 'Defines divide() with 2 return values', ok: hasFunc },
              { label: 'Outputs "3 2"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-4-2',
        chapterId: 'function-sanctum',
        number: '4.2',
        title: 'Variadic Echo',
        xp: 35,
        lore: 'Summon a spell that accepts any number of damage runes at once.',
        concept:
          'Prefix the final parameter type with `...` to make a **variadic function**. Inside the function, it behaves like a slice `[]int`.',
        codeExample: `func sum(nums ...int) int {
    total := 0
    for _, n := range nums {
        total += n
    }
    return total
}`,
        instructions: [
          'Write `func sumAll(nums ...int) int`.',
          'Call `sumAll(4, 8, 15, 16)` in `main()` and print the result (`43`).',
        ],
        starterCode: `package main

import "fmt"

// Write sumAll(nums ...int) int

func main() {
    fmt.Println(sumAll(4, 8, 15, 16))
}
`,
        solutionCode: `package main

import "fmt"

func sumAll(nums ...int) int {
    total := 0
    for _, n := range nums {
        total += n
    }
    return total
}

func main() {
    fmt.Println(sumAll(4, 8, 15, 16))
}
`,
        hint: 'Loop over `nums` with `range` and return `total`.',
        validate: (stdout, code) => {
          const hasVariadic = /\.\.\.int/.test(code);
          const hasOut = stdout.trim() === '43';
          return {
            passed: hasVariadic && hasOut,
            checks: [
              { label: 'Uses variadic ...int parameter', ok: hasVariadic },
              { label: 'Outputs "43"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-4-3c',
        chapterId: 'function-sanctum',
        number: '4.3',
        title: 'Boss: Function Closures',
        xp: 45,
        isBoss: true,
        lore: 'Functions in Go are first-class values—a function can return another function that remembers its own state!',
        concept:
          'A **closure** is a function value that references variables from outside its body, preserving them across calls.',
        codeExample: `func counter() func() int {
    n := 0
    return func() int {
        n++
        return n
    }
}`,
        instructions: [
          'Write `func makeCounter() func() int` that increments and returns an internal `count` each time it is called.',
          'Call `next := makeCounter()` twice in `main()` and print `1 2`.',
        ],
        starterCode: `package main

import "fmt"

func makeCounter() func() int {
    // Return a closure that increments count
    return func() int { return 0 }
}

func main() {
    next := makeCounter()
    fmt.Println(next(), next())
}
`,
        solutionCode: `package main

import "fmt"

func makeCounter() func() int {
    count := 0
    return func() int {
        count++
        return count
    }
}

func main() {
    next := makeCounter()
    fmt.Println(next(), next())
}
`,
        hint: 'Declare `count := 0` before `return func() int { count++; return count }`.',
        validate: (stdout, code) => {
          const hasClosure = /return\s+func\s*\(\s*\)\s*int/.test(code);
          const hasOut = stdout.trim() === '1 2';
          return {
            passed: hasClosure && hasOut,
            checks: [
              { label: 'Returns an inner func() int closure', ok: hasClosure },
              { label: 'Outputs "1 2"', ok: hasOut },
            ],
          };
        },
      },
    ],
  },
  {
    id: 'pointers-methods',
    number: 5,
    title: 'Pointers & Methods',
    regionName: 'Crystal Vault',
    subtitle: 'Understand memory addresses (& and *), pass-by-pointer mutation, and struct methods.',
    accentColor: '#818CF8',
    track: 'foundations',
    difficulty: 'Beginner',
    exercises: [
      {
        id: 'go-5-0',
        chapterId: 'pointers-methods',
        number: '5.1',
        title: 'Address & Dereference',
        xp: 35,
        lore: 'Before mutating a hero’s stats in place, learn how `&` takes a memory address and `*` reads the value at that address.',
        concept:
          'A pointer holds the memory address of a value. `&x` creates a `*int` pointer to `x`, and `*p` reads or writes the underlying `int`.',
        codeExample: `x := 10
p := &x
*p = 20 // x is now 20`,
        instructions: [
          'Take a pointer `p := &gold` where `gold := 50`.',
          'Update `*p = 99` and print `gold` (`99`).',
        ],
        starterCode: `package main

import "fmt"

func main() {
    gold := 50
    // Create p := &gold, set *p = 99, and print gold
    
}
`,
        solutionCode: `package main

import "fmt"

func main() {
    gold := 50
    p := &gold
    *p = 99
    fmt.Println(gold)
}
`,
        hint: 'Write `p := &gold`, then `*p = 99`, then `fmt.Println(gold)`.',
        validate: (stdout, code) => {
          const usesPtr = /&gold/.test(code) && /\*p\s*=/.test(code);
          const hasOut = stdout.trim() === '99';
          return {
            passed: usesPtr && hasOut,
            checks: [
              { label: 'Uses &gold and *p dereference', ok: usesPtr },
              { label: 'Outputs "99"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-4-3',
        chapterId: 'pointers-methods',
        number: '5.2',
        title: 'The Memory Crystal',
        xp: 40,
        lore: 'Go passes arguments by value (copies). To heal a hero’s real HP, pass a pointer into your function!',
        concept:
          'Passing `&hp` to `func heal(hp *int, amount int)` lets the function modify the caller’s variable directly.',
        codeExample: `func boost(score *int) {
    *score += 10
}`,
        instructions: [
          'Write `func heal(hp *int, amount int)` that adds `amount` to `*hp`.',
          'Call `heal(&hp, 25)` on `hp := 60` and print `hp` (`85`).',
        ],
        starterCode: `package main

import "fmt"

// Write heal(hp *int, amount int)

func main() {
    hp := 60
    // Call heal(&hp, 25) and print hp
    
}
`,
        solutionCode: `package main

import "fmt"

func heal(hp *int, amount int) {
    *hp += amount
}

func main() {
    hp := 60
    heal(&hp, 25)
    fmt.Println(hp)
}
`,
        hint: 'Inside `heal`, write `*hp += amount`. In `main()`, pass `&hp`.',
        validate: (stdout, code) => {
          const usesPointer = /\*int/.test(code) && /&hp/.test(code);
          const hasOut = stdout.trim() === '85';
          return {
            passed: usesPointer && hasOut,
            checks: [
              { label: 'Uses *int pointer and &hp address', ok: usesPointer },
              { label: 'Outputs "85"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-4-4',
        chapterId: 'pointers-methods',
        number: '5.3',
        title: 'Boss: Guild Methods',
        xp: 50,
        isBoss: true,
        lore: 'Bind behavior directly to your Hero struct with a pointer receiver method.',
        concept:
          'A **method** is a function with a receiver argument between `func` and the method name: `func (g *Gopher) LevelUp()`. Use a pointer receiver whenever the method mutates the struct.',
        codeExample: `func (p *Player) GainXP(n int) {
    p.XP += n
}`,
        instructions: [
          'Add a pointer receiver method `func (g *Gopher) LevelUp()` that increments `g.Level` by `1`.',
          'Create `g := Gopher{Name: "Pixel", Level: 1}`, call `g.LevelUp()`, and print `Pixel is now level 2`.',
        ],
        starterCode: `package main

import "fmt"

type Gopher struct {
    Name  string
    Level int
}

// Add LevelUp() pointer receiver method

func main() {
    g := Gopher{Name: "Pixel", Level: 1}
    g.LevelUp()
    fmt.Printf("%s is now level %d\n", g.Name, g.Level)
}
`,
        solutionCode: `package main

import "fmt"

type Gopher struct {
    Name  string
    Level int
}

func (g *Gopher) LevelUp() {
    g.Level++
}

func main() {
    g := Gopher{Name: "Pixel", Level: 1}
    g.LevelUp()
    fmt.Printf("%s is now level %d\n", g.Name, g.Level)
}
`,
        hint: 'Write `func (g *Gopher) LevelUp() { g.Level++ }`.',
        validate: (stdout, code) => {
          const hasReceiver = /func\s*\(\s*\w+\s*\*Gopher\s*\)\s*LevelUp/.test(code);
          const hasOut = stdout.trim() === 'Pixel is now level 2';
          return {
            passed: hasReceiver && hasOut,
            checks: [
              { label: 'Defines *Gopher pointer receiver method', ok: hasReceiver },
              { label: 'Outputs "Pixel is now level 2"', ok: hasOut },
            ],
          };
        },
      },
    ],
  },
  {
    id: 'goroutines-sync',
    number: 9,
    title: 'Goroutines & Synchronization',
    regionName: 'Cloudspire Base',
    subtitle: 'Launch concurrent goroutines, wait with sync.WaitGroup, and protect shared state with sync.RWMutex.',
    accentColor: '#00ADD8',
    track: 'idiomatic',
    difficulty: 'Intermediate',
    exercises: [
      {
        id: 'go-5-1',
        chapterId: 'goroutines-sync',
        number: '9.1',
        title: 'Shadow Clones',
        xp: 40,
        lore: 'At the base of Cloudspire, you learn to split your spirit into lightweight goroutines.',
        concept:
          'Prefix any function call with `go` to run it concurrently in a goroutine. Use `sync.WaitGroup` so `main()` waits for goroutines to finish before exiting, and `defer wg.Done()` (from Ch. 6!) to guarantee the counter decrements when the goroutine returns.',
        codeExample: `var wg sync.WaitGroup
wg.Add(1)
go func() {
    defer wg.Done()
    fmt.Println("Running!")
}()
wg.Wait()`,
        instructions: [
          'Use `var wg sync.WaitGroup` and `wg.Add(1)`.',
          'Launch a goroutine (`go func() { ... }()`) that calls `defer wg.Done()` and prints `Clone ready!`.',
          'Call `wg.Wait()` in `main()`.',
        ],
        starterCode: `package main

import (
    "fmt"
    "sync"
)

func main() {
    var wg sync.WaitGroup
    wg.Add(1)

    // Launch your goroutine below:
    

    wg.Wait()
}
`,
        solutionCode: `package main

import (
    "fmt"
    "sync"
)

func main() {
    var wg sync.WaitGroup
    wg.Add(1)

    go func() {
        defer wg.Done()
        fmt.Println("Clone ready!")
    }()

    wg.Wait()
}
`,
        hint: 'Write `go func() { defer wg.Done(); fmt.Println("Clone ready!") }()`.',
        validate: (stdout, code) => {
          const hasGoroutine = /\bgo\s+func\s*\(/.test(code);
          const hasOut = stdout.trim() === 'Clone ready!';
          return {
            passed: hasGoroutine && hasOut,
            checks: [
              { label: 'Launches a goroutine with go func()', ok: hasGoroutine },
              { label: 'Outputs "Clone ready!"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-11-2',
        chapterId: 'goroutines-sync',
        number: '9.2',
        title: 'Thread-Safe Store (RWMutex)',
        xp: 55,
        lore: 'Concurrent goroutines reading and writing the same map will panic unless protected by `sync.RWMutex`!',
        concept:
          'Wrap writes with `mu.Lock()` / `defer mu.Unlock()` and concurrent reads with `mu.RLock()` / `defer mu.RUnlock()`.',
        codeExample: `func (s *Store) Get(k string) int {
    s.mu.RLock()
    defer s.mu.RUnlock()
    return s.data[k]
}`,
        docUrl: 'https://go.dev/doc/effective_go#concurrency',
        docLabel: 'Effective Go: Synchronization',
        instructions: [
          'Guard `Add` with `s.mu.Lock()` / `defer s.mu.Unlock()`.',
          'Guard `Get` with `s.mu.RLock()` / `defer s.mu.RUnlock()`.',
          'Add `"Gopher": 150` and print `store.Get("Gopher")`.',
        ],
        starterCode: `package main

import (
    "fmt"
    "sync"
)

type ScoreStore struct {
    mu   sync.RWMutex
    data map[string]int
}

func (s *ScoreStore) Add(name string, pts int) {
    // Lock, update s.data[name], and Unlock
    
}

func (s *ScoreStore) Get(name string) int {
    // RLock, read s.data[name], and RUnlock
    return 0
}

func main() {
    store := &ScoreStore{data: make(map[string]int)}
    store.Add("Gopher", 150)
    fmt.Println(store.Get("Gopher"))
}
`,
        solutionCode: `package main

import (
    "fmt"
    "sync"
)

type ScoreStore struct {
    mu   sync.RWMutex
    data map[string]int
}

func (s *ScoreStore) Add(name string, pts int) {
    s.mu.Lock()
    defer s.mu.Unlock()
    s.data[name] += pts
}

func (s *ScoreStore) Get(name string) int {
    s.mu.RLock()
    defer s.mu.RUnlock()
    return s.data[name]
}

func main() {
    store := &ScoreStore{data: make(map[string]int)}
    store.Add("Gopher", 150)
    fmt.Println(store.Get("Gopher"))
}
`,
        hint: 'Use `s.mu.Lock(); defer s.mu.Unlock()` in `Add` and `s.mu.RLock(); defer s.mu.RUnlock()` in `Get`.',
        validate: (stdout, code) => {
          const usesRW = /s\.mu\.Lock\(\)/.test(code) && /s\.mu\.RLock\(\)/.test(code);
          const hasOut = stdout.trim() === '150';
          return {
            passed: usesRW && hasOut,
            checks: [
              { label: 'Uses Lock() for writes and RLock() for reads', ok: usesRW },
              { label: 'Outputs "150"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-9-3w',
        chapterId: 'goroutines-sync',
        number: '9.3',
        title: 'Boss: Parallel Workers',
        xp: 60,
        isBoss: true,
        lore: 'Combine `sync.WaitGroup` and `ScoreStore` to run 3 concurrent workers updating shared state safely!',
        concept:
          'Pass the loop variable `i` as a parameter to `go func(id int) { ... }(i)` and call `wg.Add(3)` before launching.',
        codeExample: `for i := 1; i <= 3; i++ {
    wg.Add(1)
    go func(id int) {
        defer wg.Done()
        store.Add("xp", 10)
    }(i)
}`,
        instructions: [
          'Launch 3 goroutines with `wg.Add(1)` and `defer wg.Done()`, each calling `store.Add("total", 10)`.',
          'Call `wg.Wait()` and print `store.Get("total")` (`30`).',
        ],
        starterCode: `package main

import (
    "fmt"
    "sync"
)

type SafeTotal struct {
    mu   sync.Mutex
    data map[string]int
}

func (s *SafeTotal) Add(k string, v int) {
    s.mu.Lock()
    defer s.mu.Unlock()
    s.data[k] += v
}

func main() {
    var wg sync.WaitGroup
    s := &SafeTotal{data: make(map[string]int)}

    // Launch 3 goroutines adding 10 each, then wg.Wait()
    

    fmt.Println(s.data["total"])
}
`,
        solutionCode: `package main

import (
    "fmt"
    "sync"
)

type SafeTotal struct {
    mu   sync.Mutex
    data map[string]int
}

func (s *SafeTotal) Add(k string, v int) {
    s.mu.Lock()
    defer s.mu.Unlock()
    s.data[k] += v
}

func main() {
    var wg sync.WaitGroup
    s := &SafeTotal{data: make(map[string]int)}

    for i := 0; i < 3; i++ {
        wg.Add(1)
        go func() {
            defer wg.Done()
            s.Add("total", 10)
        }()
    }
    wg.Wait()

    fmt.Println(s.data["total"])
}
`,
        hint: 'Loop `for i := 0; i < 3; i++`, call `wg.Add(1)`, launch `go func() { defer wg.Done(); s.Add("total", 10) }()`, then `wg.Wait()`.',
        validate: (stdout, code) => {
          const hasLoopAndWg = /\bgo\s+func/.test(code) && /wg\.Wait\(\)/.test(code);
          const hasOut = stdout.trim() === '30';
          return {
            passed: hasLoopAndWg && hasOut,
            checks: [
              { label: 'Spawns goroutines synchronized with wg.Wait()', ok: hasLoopAndWg },
              { label: 'Outputs "30"', ok: hasOut },
            ],
          };
        },
      },
    ],
  },
  {
    id: 'channels-select',
    number: 10,
    title: 'Channels & Select',
    regionName: 'Cloudspire Peak',
    subtitle: 'Share memory by communicating using unbuffered channels, buffered pipelines, and select.',
    accentColor: '#0EA5E9',
    track: 'idiomatic',
    difficulty: 'Intermediate',
    exercises: [
      {
        id: 'go-5-2',
        chapterId: 'channels-select',
        number: '10.1',
        title: 'Crystal Conduit',
        xp: 40,
        lore: 'Goroutines communicate safely without shared memory bugs by passing messages through channels.',
        concept:
          'Create a channel with `ch := make(chan string)`. Send with `ch <- value` and receive with `msg := <-ch`.',
        codeExample: `ch := make(chan string)
go func() { ch <- "ping" }()
fmt.Println(<-ch)`,
        instructions: [
          'Create `ch := make(chan string)`.',
          'In a goroutine, send `"Signal Received"` into `ch`.',
          'Receive from `ch` in `main()` and print it.',
        ],
        starterCode: `package main

import "fmt"

func main() {
    ch := make(chan string)

    // Send "Signal Received" in a goroutine, then receive & print
    
}
`,
        solutionCode: `package main

import "fmt"

func main() {
    ch := make(chan string)

    go func() {
        ch <- "Signal Received"
    }()

    msg := <-ch
    fmt.Println(msg)
}
`,
        hint: 'Launch `go func() { ch <- "Signal Received" }()`, then `fmt.Println(<-ch)`.',
        validate: (stdout, code) => {
          const hasChan = /make\s*\(\s*chan\s+string\s*\)/.test(code) && /<-/.test(code);
          const hasOut = stdout.trim() === 'Signal Received';
          return {
            passed: hasChan && hasOut,
            checks: [
              { label: 'Uses chan string with <- operator', ok: hasChan },
              { label: 'Outputs "Signal Received"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-5-3',
        chapterId: 'channels-select',
        number: '10.2',
        title: 'Buffered Pipeline',
        xp: 45,
        lore: 'Queue multiple energy packets into a buffered channel, seal it, and drain every packet.',
        concept:
          'A buffered channel `make(chan int, 3)` holds up to 3 values without blocking. Call `close(ch)` when done sending so `for v := range ch` knows when to stop.',
        codeExample: `jobs := make(chan int, 2)
jobs <- 1
jobs <- 2
close(jobs)
for j := range jobs {
    fmt.Println(j)
}`,
        instructions: [
          'Create `ch := make(chan int, 3)`.',
          'Send `10`, `20`, `30` into `ch`, then `close(ch)`.',
          'Use `for v := range ch` to print each number.',
        ],
        starterCode: `package main

import "fmt"

func main() {
    ch := make(chan int, 3)

    // Send 10, 20, 30, close(ch), and range over ch
    
}
`,
        solutionCode: `package main

import "fmt"

func main() {
    ch := make(chan int, 3)
    ch <- 10
    ch <- 20
    ch <- 30
    close(ch)

    for v := range ch {
        fmt.Println(v)
    }
}
`,
        hint: 'Send `ch <- 10`, `ch <- 20`, `ch <- 30`, call `close(ch)`, then `for v := range ch { fmt.Println(v) }`.',
        validate: (stdout, code) => {
          const hasClose = /close\s*\(\s*ch\s*\)/.test(code);
          const hasOut = stdout.trim() === '10\n20\n30';
          return {
            passed: hasClose && hasOut,
            checks: [
              { label: 'Closes the buffered channel', ok: hasClose },
              { label: 'Prints 10, 20, 30', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-5-4',
        chapterId: 'channels-select',
        number: '10.3',
        title: 'The Select Oracle',
        xp: 60,
        lore: 'Two portals open at once! Use Go’s `select` statement to capture the first message that arrives.',
        concept:
          '`select` lets a goroutine wait on multiple channel operations, executing whichever case is ready first.',
        codeExample: `select {
case a := <-ch1:
    fmt.Println(a)
case b := <-ch2:
    fmt.Println(b)
}`,
        instructions: [
          'Use `select` to listen on both `fast` and `slow` channels.',
          'Print whichever message arrives first (`"Fast portal won!"`).',
        ],
        starterCode: `package main

import (
    "fmt"
    "time"
)

func main() {
    fast := make(chan string)
    slow := make(chan string)

    go func() {
        time.Sleep(10 * time.Millisecond)
        fast <- "Fast portal won!"
    }()

    go func() {
        time.Sleep(80 * time.Millisecond)
        slow <- "Slow portal won!"
    }()

    // Use select to receive from whichever channel is ready first:
    
}
`,
        solutionCode: `package main

import (
    "fmt"
    "time"
)

func main() {
    fast := make(chan string)
    slow := make(chan string)

    go func() {
        time.Sleep(10 * time.Millisecond)
        fast <- "Fast portal won!"
    }()

    go func() {
        time.Sleep(80 * time.Millisecond)
        slow <- "Slow portal won!"
    }()

    select {
    case msg := <-fast:
        fmt.Println(msg)
    case msg := <-slow:
        fmt.Println(msg)
    }
}
`,
        hint: 'Write `select { case msg := <-fast: fmt.Println(msg); case msg := <-slow: fmt.Println(msg) }`.',
        validate: (stdout, code) => {
          const hasSelect = /\bselect\s*\{/.test(code);
          const hasOut = stdout.trim() === 'Fast portal won!';
          return {
            passed: hasSelect && hasOut,
            checks: [
              { label: 'Uses select statement', ok: hasSelect },
              { label: 'Captures "Fast portal won!"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-8-4',
        chapterId: 'channels-select',
        number: '10.4',
        title: 'Boss: Concurrent Fan-Out',
        xp: 75,
        isBoss: true,
        lore: 'Embody Go’s famous proverb from Effective Go: "Do not communicate by sharing memory; instead, share memory by communicating."',
        concept:
          'Spawn multiple goroutines that compute values and send results over a shared channel, then aggregate them in `main()`.',
        codeExample: `ch := make(chan int, 3)
for i := 1; i <= 3; i++ {
    go func(n int) { ch <- n * n }(i)
}`,
        docUrl: 'https://go.dev/doc/effective_go#concurrency',
        docLabel: 'Effective Go: Concurrency',
        instructions: [
          'Spawn 3 goroutines for `i := 1; i <= 3; i++`, each sending `i * i` into `ch`.',
          'Receive 3 values from `ch`, sum them (`1 + 4 + 9 = 14`), and print `Total: 14`.',
        ],
        starterCode: `package main

import "fmt"

func main() {
    ch := make(chan int, 3)

    // Launch 3 goroutines sending i*i into ch, then sum 3 results
    
}
`,
        solutionCode: `package main

import "fmt"

func main() {
    ch := make(chan int, 3)

    for i := 1; i <= 3; i++ {
        go func(n int) {
            ch <- n * n
        }(i)
    }

    total := 0
    for i := 0; i < 3; i++ {
        total += <-ch
    }
    fmt.Printf("Total: %d\n", total)
}
`,
        hint: 'Pass `i` as an argument `go func(n int) { ch <- n * n }(i)`, then loop 3 times adding `<-ch` to `total`.',
        validate: (stdout, code) => {
          const hasGoAndChan = /\bgo\s+func/.test(code) && /<-/.test(code);
          const hasOut = stdout.trim() === 'Total: 14';
          return {
            passed: hasGoAndChan && hasOut,
            checks: [
              { label: 'Uses goroutines and channel communication', ok: hasGoAndChan },
              { label: 'Outputs "Total: 14"', ok: hasOut },
            ],
          };
        },
      },
    ],
  },
  {
    id: 'effective-idioms',
    number: 6,
    title: 'Effective Go: Idioms',
    regionName: 'The Gofmt Scriptorium',
    subtitle: 'Write idiomatic Go: MixedCaps naming, defer LIFO stacks, new vs make, and panic recovery.',
    accentColor: '#F472B6',
    track: 'idiomatic',
    difficulty: 'Intermediate',
    exercises: [
      {
        id: 'go-6-1',
        chapterId: 'effective-idioms',
        number: '6.1',
        title: 'Naming & Getters',
        xp: 35,
        lore: 'In the Scriptorium, scribes follow Effective Go naming rules: MixedCaps, exported capitals, and clean getters without "Get".',
        concept:
          'Effective Go recommends `MixedCaps` instead of underscores, and naming getters `Owner()` rather than `GetOwner()`. Exported identifiers begin with an uppercase letter.',
        codeExample: `func (b *Banner) Owner() string {
    return b.owner
}
func (b *Banner) SetOwner(name string) {
    b.owner = name
}`,
        docUrl: 'https://go.dev/doc/effective_go#getters',
        docLabel: 'Effective Go: Getters',
        instructions: [
          'Add `Owner() string` and `SetOwner(name string)` methods to `GuildPass` (do not use `GetOwner`).',
          'Set the owner to `"Gopher"` and print `pass.Owner()`.',
        ],
        starterCode: `package main

import "fmt"

type GuildPass struct {
    owner string
}

// Add Owner() string and SetOwner(name string) methods

func main() {
    pass := GuildPass{owner: "Guest"}
    pass.SetOwner("Gopher")
    fmt.Println(pass.Owner())
}
`,
        solutionCode: `package main

import "fmt"

type GuildPass struct {
    owner string
}

func (g *GuildPass) Owner() string {
    return g.owner
}

func (g *GuildPass) SetOwner(name string) {
    g.owner = name
}

func main() {
    pass := GuildPass{owner: "Guest"}
    pass.SetOwner("Gopher")
    fmt.Println(pass.Owner())
}
`,
        hint: 'Define `func (g *GuildPass) Owner() string` and `func (g *GuildPass) SetOwner(name string)`.',
        validate: (stdout, code) => {
          const hasMethods =
            /func\s*\([^)]+\)\s*Owner\s*\(\s*\)\s*string/.test(code) &&
            /func\s*\([^)]+\)\s*SetOwner\s*\(/.test(code);
          const noGetPrefix = !/GetOwner/.test(code);
          const hasOut = stdout.trim() === 'Gopher';
          return {
            passed: hasMethods && noGetPrefix && hasOut,
            checks: [
              { label: 'Defines Owner() and SetOwner() without Get prefix', ok: hasMethods && noGetPrefix },
              { label: 'Outputs "Gopher"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-6-2',
        chapterId: 'effective-idioms',
        number: '6.2',
        title: 'The Defer Stack',
        xp: 40,
        lore: 'Torches must be extinguished in reverse order as you exit the archive.',
        concept:
          '`defer` schedules a call to run right before the surrounding function returns. Multiple deferred calls execute in **LIFO (Last-In, First-Out)** order.',
        codeExample: `defer fmt.Println("First deferred (runs last)")
defer fmt.Println("Second deferred (runs first)")`,
        docUrl: 'https://go.dev/doc/effective_go#defer',
        docLabel: 'Effective Go: Defer',
        instructions: [
          'Defer three `fmt.Println` calls in order: `"First"`, `"Second"`, `"Third"`.',
          'Because `defer` is LIFO, the output must be `Third`, then `Second`, then `First`.',
        ],
        starterCode: `package main

import "fmt"

func main() {
    // Defer First, Second, Third in that order
    
}
`,
        solutionCode: `package main

import "fmt"

func main() {
    defer fmt.Println("First")
    defer fmt.Println("Second")
    defer fmt.Println("Third")
}
`,
        hint: 'Write `defer fmt.Println("First")`, `defer fmt.Println("Second")`, `defer fmt.Println("Third")`.',
        validate: (stdout, code) => {
          const deferCount = (code.match(/\bdefer\b/g) || []).length >= 3;
          const hasOut = stdout.trim() === 'Third\nSecond\nFirst';
          return {
            passed: deferCount && hasOut,
            checks: [
              { label: 'Uses 3 defer statements', ok: deferCount },
              { label: 'Prints Third, Second, First (LIFO)', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-6-3',
        chapterId: 'effective-idioms',
        number: '6.3',
        title: 'Allocation: new vs make',
        xp: 40,
        lore: 'Allocate memory like a true Go craftsman by choosing between `new` and `make`.',
        concept:
          '`new(T)` allocates zeroed storage for `T` and returns `*T`. `make(T, args)` initializes slices, maps, and channels and returns an initialized value of type `T` (not a pointer).',
        codeExample: `ptr := new(int)       // *int pointing to 0
buf := make([]int, 0, 5) // len 0, cap 5`,
        docUrl: 'https://go.dev/doc/effective_go#allocation_new',
        docLabel: 'Effective Go: Allocation',
        instructions: [
          'Allocate `p := new(int)` and `s := make([]int, 0, 5)`.',
          'Print `*p`, `len(s)`, and `cap(s)` (`0 0 5`).',
        ],
        starterCode: `package main

import "fmt"

func main() {
    // Use new(int) and make([]int, 0, 5)
    
}
`,
        solutionCode: `package main

import "fmt"

func main() {
    p := new(int)
    s := make([]int, 0, 5)
    fmt.Println(*p, len(s), cap(s))
}
`,
        hint: 'Write `p := new(int)`, `s := make([]int, 0, 5)`, and `fmt.Println(*p, len(s), cap(s))`.',
        validate: (stdout, code) => {
          const usesNewMake = /new\s*\(\s*int\s*\)/.test(code) && /make\s*\(\s*\[\]int/.test(code);
          const hasOut = stdout.trim() === '0 0 5';
          return {
            passed: usesNewMake && hasOut,
            checks: [
              { label: 'Uses both new(int) and make([]int, ...)', ok: usesNewMake },
              { label: 'Outputs "0 0 5"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-6-4',
        chapterId: 'effective-idioms',
        number: '6.4',
        title: 'Boss: Panic & Recover',
        xp: 60,
        isBoss: true,
        lore: 'A division-by-zero curse threatens to crash the Scriptorium! Catch the panic with `recover()` inside a `defer`.',
        concept:
          'When `panic` is called, deferred functions still run. Calling `recover()` inside a `defer` captures the panic value and restores normal execution.',
        codeExample: `defer func() {
    if r := recover(); r != nil {
        fmt.Println("Recovered:", r)
    }
}()`,
        docUrl: 'https://go.dev/doc/effective_go#recover',
        docLabel: 'Effective Go: Recover',
        instructions: [
          'Inside `safeDivide(a, b int)`, add a `defer func()` that calls `recover()` and prints `Recovered from panic` if `r != nil`.',
          'Call `safeDivide(10, 0)` in `main()` so the program exits cleanly.',
        ],
        starterCode: `package main

import "fmt"

func safeDivide(a, b int) {
    // Add defer + recover() here

    fmt.Println(a / b)
}

func main() {
    safeDivide(10, 0)
    fmt.Println("Still alive!")
}
`,
        solutionCode: `package main

import "fmt"

func safeDivide(a, b int) {
    defer func() {
        if r := recover(); r != nil {
            fmt.Println("Recovered from panic")
        }
    }()
    fmt.Println(a / b)
}

func main() {
    safeDivide(10, 0)
    fmt.Println("Still alive!")
}
`,
        hint: 'Add `defer func() { if r := recover(); r != nil { fmt.Println("Recovered from panic") } }()` at the top of `safeDivide`.',
        validate: (stdout, code) => {
          const usesRecover = /\bdefer\b/.test(code) && /\brecover\s*\(\s*\)/.test(code);
          const hasOut = stdout.trim() === 'Recovered from panic\nStill alive!';
          return {
            passed: usesRecover && hasOut,
            checks: [
              { label: 'Uses defer with recover()', ok: usesRecover },
              { label: 'Recovers and prints "Still alive!"', ok: hasOut },
            ],
          };
        },
      },
    ],
  },
  {
    id: 'interfaces-switches',
    number: 7,
    title: 'Interfaces & Type Switches',
    regionName: 'The Trait Pavilion',
    subtitle: 'Master Go’s implicit interfaces, fmt.Stringer, and runtime type switches.',
    accentColor: '#FB923C',
    track: 'idiomatic',
    difficulty: 'Intermediate',
    exercises: [
      {
        id: 'go-7-1',
        chapterId: 'interfaces-switches',
        number: '7.1',
        title: 'Implicit Interfaces',
        xp: 40,
        lore: 'In Go, you never declare that a type implements an interface—if it has the methods, it belongs to the guild.',
        concept:
          'Interfaces in Go are satisfied **implicitly**. Any type that defines all methods listed in an interface automatically implements it.',
        codeExample: `type Speaker interface {
    Speak() string
}`,
        docUrl: 'https://go.dev/doc/effective_go#interfaces',
        docLabel: 'Effective Go: Interfaces',
        instructions: [
          'Define `type Describer interface { Describe() string }`.',
          'Add `func (p Potion) Describe() string` returning `"Restores 50 HP"`.',
          'Pass `Potion{}` into `announce(d Describer)` and print the result.',
        ],
        starterCode: `package main

import "fmt"

type Describer interface {
    Describe() string
}

type Potion struct{}

// Implement Describe() string on Potion

func announce(d Describer) {
    fmt.Println(d.Describe())
}

func main() {
    announce(Potion{})
}
`,
        solutionCode: `package main

import "fmt"

type Describer interface {
    Describe() string
}

type Potion struct{}

func (p Potion) Describe() string {
    return "Restores 50 HP"
}

func announce(d Describer) {
    fmt.Println(d.Describe())
}

func main() {
    announce(Potion{})
}
`,
        hint: 'Add `func (p Potion) Describe() string { return "Restores 50 HP" }`.',
        validate: (stdout, code) => {
          const hasMethod = /func\s*\(\s*\w+\s+Potion\s*\)\s*Describe\s*\(\s*\)\s*string/.test(code);
          const hasOut = stdout.trim() === 'Restores 50 HP';
          return {
            passed: hasMethod && hasOut,
            checks: [
              { label: 'Potion implements Describer implicitly', ok: hasMethod },
              { label: 'Outputs "Restores 50 HP"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-8-3',
        chapterId: 'interfaces-switches',
        number: '7.2',
        title: 'The Stringer Interface',
        xp: 45,
        lore: 'Teach `fmt.Println` how to display your custom `Rune` type automatically.',
        concept:
          'Effective Go highlights `fmt.Stringer`: if a type implements `String() string`, the `fmt` package uses it whenever printing that value.',
        codeExample: `func (r Rune) String() string {
    return fmt.Sprintf("[%s +%d]", r.Name, r.Power)
}`,
        docUrl: 'https://go.dev/doc/effective_go#printing',
        docLabel: 'Effective Go: Printing',
        instructions: [
          'Implement `func (r Rune) String() string` on `Rune`.',
          'Return `fmt.Sprintf("Rune(%s:%d)", r.Name, r.Power)` so `fmt.Println(r)` prints `Rune(Spark:99)`.',
        ],
        starterCode: `package main

import "fmt"

type Rune struct {
    Name  string
    Power int
}

// Implement String() string on Rune

func main() {
    r := Rune{Name: "Spark", Power: 99}
    fmt.Println(r)
}
`,
        solutionCode: `package main

import "fmt"

type Rune struct {
    Name  string
    Power int
}

func (r Rune) String() string {
    return fmt.Sprintf("Rune(%s:%d)", r.Name, r.Power)
}

func main() {
    r := Rune{Name: "Spark", Power: 99}
    fmt.Println(r)
}
`,
        hint: 'Add `func (r Rune) String() string { return fmt.Sprintf("Rune(%s:%d)", r.Name, r.Power) }`.',
        validate: (stdout, code) => {
          const hasStringer = /func\s*\(\s*\w+\s+Rune\s*\)\s*String\s*\(\s*\)\s*string/.test(code);
          const hasOut = stdout.trim() === 'Rune(Spark:99)';
          return {
            passed: hasStringer && hasOut,
            checks: [
              { label: 'Implements fmt.Stringer on Rune', ok: hasStringer },
              { label: 'Outputs "Rune(Spark:99)"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-7-2',
        chapterId: 'interfaces-switches',
        number: '7.3',
        title: 'Boss: Type Switches',
        xp: 50,
        isBoss: true,
        lore: 'A shapeshifting artifact enters the Pavilion. Inspect its dynamic type at runtime.',
        concept:
          'A **type switch** (`switch v := x.(type)`) inspects the concrete type held inside an interface value (`any` / `interface{}`).',
        codeExample: `switch v := x.(type) {
case int:
    fmt.Printf("int: %d\\n", v)
case string:
    fmt.Printf("string: %s\\n", v)
}`,
        docUrl: 'https://go.dev/doc/effective_go#type_switch',
        docLabel: 'Effective Go: Type Switch',
        instructions: [
          'Complete `inspect(x any)` using `switch v := x.(type)`.',
          'Print `Number: <v>` for `int`, `Text: <v>` for `string`, and `Unknown` for `default`.',
        ],
        starterCode: `package main

import "fmt"

func inspect(x any) {
    // Use switch v := x.(type)
    
}

func main() {
    inspect(42)
    inspect("Rune")
    inspect(true)
}
`,
        solutionCode: `package main

import "fmt"

func inspect(x any) {
    switch v := x.(type) {
    case int:
        fmt.Printf("Number: %d\n", v)
    case string:
        fmt.Printf("Text: %s\n", v)
    default:
        fmt.Println("Unknown")
    }
}

func main() {
    inspect(42)
    inspect("Rune")
    inspect(true)
}
`,
        hint: 'Write `switch v := x.(type)` with `case int:`, `case string:`, and `default:`.',
        validate: (stdout, code) => {
          const hasTypeSwitch = /\.\s*\(\s*type\s*\)/.test(code);
          const hasOut = stdout.trim() === 'Number: 42\nText: Rune\nUnknown';
          return {
            passed: hasTypeSwitch && hasOut,
            checks: [
              { label: 'Uses .(type) switch', ok: hasTypeSwitch },
              { label: 'Prints Number: 42, Text: Rune, Unknown', ok: hasOut },
            ],
          };
        },
      },
    ],
  },
  {
    id: 'embedding-errors',
    number: 8,
    title: 'Embedding & Error Values',
    regionName: 'The Bastion of Trust',
    subtitle: 'Compose structs with embedding, craft custom error types, and check sentinel errors with errors.Is.',
    accentColor: '#FB7185',
    track: 'idiomatic',
    difficulty: 'Intermediate',
    exercises: [
      {
        id: 'go-7-3',
        chapterId: 'embedding-errors',
        number: '8.1',
        title: 'Struct Embedding',
        xp: 45,
        lore: 'Go favors composition over inheritance. Embed `Stats` directly inside `Knight`!',
        concept:
          'When you embed a struct without a field name inside another struct, its fields and methods are **promoted** directly to the outer struct.',
        codeExample: `type Engine struct { Power int }
type Car struct {
    Engine // embedded
}
c := Car{Engine: Engine{Power: 200}}
fmt.Println(c.Power)`,
        docUrl: 'https://go.dev/doc/effective_go#embedding',
        docLabel: 'Effective Go: Embedding',
        instructions: [
          'Embed `Stats` inside `Knight` (without giving it a field name).',
          'Access `k.HP` directly and call `k.Banner()` in `main()`.',
        ],
        starterCode: `package main

import "fmt"

type Stats struct {
    HP int
}

func (s Stats) Banner() {
    fmt.Printf("HP=%d\n", s.HP)
}

type Knight struct {
    Name string
    // Embed Stats here
}

func main() {
    k := Knight{Name: "Arthur", Stats: Stats{HP: 150}}
    fmt.Print(k.Name, " ")
    k.Banner()
}
`,
        solutionCode: `package main

import "fmt"

type Stats struct {
    HP int
}

func (s Stats) Banner() {
    fmt.Printf("HP=%d\n", s.HP)
}

type Knight struct {
    Name string
    Stats
}

func main() {
    k := Knight{Name: "Arthur", Stats: Stats{HP: 150}}
    fmt.Print(k.Name, " ")
    k.Banner()
}
`,
        hint: 'Add `Stats` on its own line inside `type Knight struct { ... }`.',
        validate: (stdout, code) => {
          const hasEmbed = /type\s+Knight\s+struct\s*\{[\s\S]*\bStats\b/.test(code);
          const hasOut = stdout.trim() === 'Arthur HP=150';
          return {
            passed: hasEmbed && hasOut,
            checks: [
              { label: 'Embeds Stats in Knight', ok: hasEmbed },
              { label: 'Promotes Banner() and prints "Arthur HP=150"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-7-4',
        chapterId: 'embedding-errors',
        number: '8.2',
        title: 'Custom Error Values',
        xp: 50,
        lore: 'Errors are values in Go! Forge a custom `QuestError` type that satisfies the built-in `error` interface.',
        concept:
          'Any type with an `Error() string` method implements Go’s built-in `error` interface. Functions return `(result, error)` and callers check `if err != nil`.',
        codeExample: `type NotFoundError struct{ Item string }
func (e NotFoundError) Error() string {
    return "missing: " + e.Item
}`,
        docUrl: 'https://go.dev/doc/effective_go#errors',
        docLabel: 'Effective Go: Errors',
        instructions: [
          'Implement `func (e QuestError) Error() string` returning `fmt.Sprintf("Code %d: %s", e.Code, e.Msg)`.',
          'Call `enterDungeon(1)` in `main()`, check `if err != nil`, and print `err`.',
        ],
        starterCode: `package main

import "fmt"

type QuestError struct {
    Code int
    Msg  string
}

// Implement Error() string on QuestError

func enterDungeon(level int) error {
    if level < 5 {
        return QuestError{Code: 403, Msg: "Level too low"}
    }
    return nil
}

func main() {
    if err := enterDungeon(1); err != nil {
        fmt.Println(err)
    }
}
`,
        solutionCode: `package main

import "fmt"

type QuestError struct {
    Code int
    Msg  string
}

func (e QuestError) Error() string {
    return fmt.Sprintf("Code %d: %s", e.Code, e.Msg)
}

func enterDungeon(level int) error {
    if level < 5 {
        return QuestError{Code: 403, Msg: "Level too low"}
    }
    return nil
}

func main() {
    if err := enterDungeon(1); err != nil {
        fmt.Println(err)
    }
}
`,
        hint: 'Add `func (e QuestError) Error() string { return fmt.Sprintf("Code %d: %s", e.Code, e.Msg) }`.',
        validate: (stdout, code) => {
          const hasErrorMethod = /func\s*\(\s*\w+\s+QuestError\s*\)\s*Error\s*\(\s*\)\s*string/.test(code);
          const hasOut = stdout.trim() === 'Code 403: Level too low';
          return {
            passed: hasErrorMethod && hasOut,
            checks: [
              { label: 'QuestError implements error interface', ok: hasErrorMethod },
              { label: 'Outputs "Code 403: Level too low"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-8-3e',
        chapterId: 'embedding-errors',
        number: '8.3',
        title: 'Boss: Sentinel & Wrapped Errors',
        xp: 60,
        isBoss: true,
        lore: 'Wrap errors with `%w` to preserve context while still matching sentinel errors using `errors.Is`.',
        concept:
          'Use `fmt.Errorf("context: %w", err)` to wrap an error, and `errors.Is(err, ErrLocked)` to check for it reliably.',
        codeExample: `var ErrLocked = errors.New("door locked")
wrapped := fmt.Errorf("vault: %w", ErrLocked)
if errors.Is(wrapped, ErrLocked) { ... }`,
        docUrl: 'https://go.dev/doc/effective_go#errors',
        docLabel: 'Effective Go: Error Wrapping',
        instructions: [
          'Wrap `ErrLocked` in `openVault()` using `fmt.Errorf("vault: %w", ErrLocked)`.',
          'Check `errors.Is(err, ErrLocked)` in `main()` and print `Locked out!`.',
        ],
        starterCode: `package main

import (
    "errors"
    "fmt"
)

var ErrLocked = errors.New("door locked")

func openVault() error {
    // Wrap ErrLocked using %w
    return ErrLocked
}

func main() {
    err := openVault()
    if errors.Is(err, ErrLocked) {
        fmt.Println("Locked out!")
    }
}
`,
        solutionCode: `package main

import (
    "errors"
    "fmt"
)

var ErrLocked = errors.New("door locked")

func openVault() error {
    return fmt.Errorf("vault: %w", ErrLocked)
}

func main() {
    err := openVault()
    if errors.Is(err, ErrLocked) {
        fmt.Println("Locked out!")
    }
}
`,
        hint: 'Return `fmt.Errorf("vault: %w", ErrLocked)` from `openVault()`.',
        validate: (stdout, code) => {
          const wrapsErr = /%w/.test(code) && /errors\.Is/.test(code);
          const hasOut = stdout.trim() === 'Locked out!';
          return {
            passed: wrapsErr && hasOut,
            checks: [
              { label: 'Wraps ErrLocked with %w and checks errors.Is', ok: wrapsErr },
              { label: 'Outputs "Locked out!"', ok: hasOut },
            ],
          };
        },
      },
    ],
  },
  {
    id: 'modern-generics',
    number: 11,
    title: 'Modern Go & Generics',
    regionName: 'Type-Safe Observatory',
    subtitle: 'Write reusable generic functions, type constraints, Stringers, and concurrent fan-out.',
    accentColor: '#2DD4BF',
    track: 'idiomatic',
    difficulty: 'Intermediate',
    exercises: [
      {
        id: 'go-8-1',
        chapterId: 'modern-generics',
        number: '11.1',
        title: 'Generic Functions',
        xp: 45,
        lore: 'At the Observatory, you craft a single telescope function that works on slices of any type.',
        concept:
          'Go 1.18+ supports **type parameters** in square brackets: `func First[T any](items []T) T`. Type inference lets you call `First(names)` without specifying `[string]`.',
        codeExample: `func Identity[T any](v T) T {
    return v
}`,
        docUrl: 'https://go.dev/doc/tutorial/generics',
        docLabel: 'Go Docs: Generics Tutorial',
        instructions: [
          'Write `func First[T any](items []T) T` returning `items[0]`.',
          'Call `First` on both `[]string{"Go", "Rust"}` and `[]int{100, 200}` and print them.',
        ],
        starterCode: `package main

import "fmt"

// Write generic First[T any](items []T) T

func main() {
    langs := []string{"Go", "Rust"}
    scores := []int{100, 200}
    fmt.Println(First(langs), First(scores))
}
`,
        solutionCode: `package main

import "fmt"

func First[T any](items []T) T {
    return items[0]
}

func main() {
    langs := []string{"Go", "Rust"}
    scores := []int{100, 200}
    fmt.Println(First(langs), First(scores))
}
`,
        hint: 'Write `func First[T any](items []T) T { return items[0] }`.',
        validate: (stdout, code) => {
          const hasGeneric = /func\s+First\s*\[\s*T\s+any\s*\]/.test(code);
          const hasOut = stdout.trim() === 'Go 100';
          return {
            passed: hasGeneric && hasOut,
            checks: [
              { label: 'Defines generic First[T any]', ok: hasGeneric },
              { label: 'Outputs "Go 100"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-8-2',
        chapterId: 'modern-generics',
        number: '11.2',
        title: 'Type Constraints',
        xp: 50,
        lore: 'Restrict a generic sum function to numeric types using union constraints.',
        concept:
          'You can constrain type parameters with `comparable` (for map keys) and type unions like `int64 | float64`.',
        codeExample: `func SumNumbers[K comparable, V int64 | float64](m map[K]V) V {
    var s V
    for _, v := range m { s += v }
    return s
}`,
        docUrl: 'https://go.dev/doc/tutorial/generics',
        docLabel: 'Go Docs: Type Constraints',
        instructions: [
          'Write `func SumNumbers[K comparable, V int64 | float64](m map[K]V) V`.',
          'Sum `ints` and `floats` in `main()` and print `42 15.5`.',
        ],
        starterCode: `package main

import "fmt"

// Write SumNumbers[K comparable, V int64 | float64](m map[K]V) V

func main() {
    ints := map[string]int64{"a": 20, "b": 22}
    floats := map[string]float64{"x": 10.5, "y": 5.0}
    fmt.Println(SumNumbers(ints), SumNumbers(floats))
}
`,
        solutionCode: `package main

import "fmt"

func SumNumbers[K comparable, V int64 | float64](m map[K]V) V {
    var sum V
    for _, v := range m {
        sum += v
    }
    return sum
}

func main() {
    ints := map[string]int64{"a": 20, "b": 22}
    floats := map[string]float64{"x": 10.5, "y": 5.0}
    fmt.Println(SumNumbers(ints), SumNumbers(floats))
}
`,
        hint: 'Declare `var sum V`, loop `for _, v := range m { sum += v }`, and `return sum`.',
        validate: (stdout, code) => {
          const hasConstraint = /comparable/.test(code) && /int64\s*\|\s*float64/.test(code);
          const hasOut = stdout.trim() === '42 15.5';
          return {
            passed: hasConstraint && hasOut,
            checks: [
              { label: 'Uses comparable and int64 | float64 constraint', ok: hasConstraint },
              { label: 'Outputs "42 15.5"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-11-3g',
        chapterId: 'modern-generics',
        number: '11.3',
        title: 'Boss: Generic Filter',
        xp: 65,
        isBoss: true,
        lore: 'Combine generics with first-class functions (from Ch. 4!) to filter any slice cleanly.',
        concept:
          'A generic higher-order function `Filter[T any](items []T, keep func(T) bool) []T` works for numbers, strings, or structs.',
        codeExample: `evens := Filter(nums, func(n int) bool { return n%2 == 0 })`,
        docUrl: 'https://go.dev/doc/tutorial/generics',
        docLabel: 'Go Docs: Generics',
        instructions: [
          'Write `func Filter[T any](items []T, keep func(T) bool) []T`.',
          'Filter `[]int{1, 2, 3, 4, 5, 6}` for even numbers and print `[2 4 6]`.',
        ],
        starterCode: `package main

import "fmt"

// Write Filter[T any](items []T, keep func(T) bool) []T

func main() {
    nums := []int{1, 2, 3, 4, 5, 6}
    evens := Filter(nums, func(n int) bool { return n%2 == 0 })
    fmt.Println(evens)
}
`,
        solutionCode: `package main

import "fmt"

func Filter[T any](items []T, keep func(T) bool) []T {
    var out []T
    for _, item := range items {
        if keep(item) {
            out = append(out, item)
        }
    }
    return out
}

func main() {
    nums := []int{1, 2, 3, 4, 5, 6}
    evens := Filter(nums, func(n int) bool { return n%2 == 0 })
    fmt.Println(evens)
}
`,
        hint: 'Loop over `items` with `range`, and if `keep(item)` is true, `out = append(out, item)`.',
        validate: (stdout, code) => {
          const hasGeneric = /func\s+Filter\s*\[\s*T\s+any\s*\]/.test(code);
          const hasOut = stdout.trim() === '[2 4 6]';
          return {
            passed: hasGeneric && hasOut,
            checks: [
              { label: 'Defines generic Filter[T any]', ok: hasGeneric },
              { label: 'Outputs "[2 4 6]"', ok: hasOut },
            ],
          };
        },
      },
    ],
  },
  {
    id: 'http-json-craft',
    number: 12,
    title: 'HTTP & JSON Craft',
    regionName: 'The Gateway Harbor',
    subtitle: 'Build REST handlers, encode/decode JSON with struct tags, and route with Go 1.22+ ServeMux.',
    accentColor: '#60A5FA',
    track: 'web',
    difficulty: 'Web Dev',
    exercises: [
      {
        id: 'go-9-1',
        chapterId: 'http-json-craft',
        number: '12.1',
        title: 'JSON Marshaling',
        xp: 50,
        lore: 'At Gateway Harbor, API responses travel as compact JSON payloads.',
        concept:
          'Use `encoding/json` with struct tags like `` `json:"name"` `` to control JSON field names. `json.Marshal` serializes a struct into `[]byte`.',
        codeExample: `type Item struct {
    ID   int    \`json:"id"\`
    Name string \`json:"name"\`
}
data, _ := json.Marshal(Item{ID: 1, Name: "Key"})`,
        docUrl: 'https://go.dev/doc/tutorial/web-service-gin',
        docLabel: 'Go Docs: RESTful API & JSON',
        instructions: [
          'Define `HeroDTO` with `Name string` (`json:"name"`) and `Level int` (`json:"level"`).',
          'Marshal `HeroDTO{Name: "Gopher", Level: 9}` with `json.Marshal` and print `string(b)`.',
        ],
        starterCode: `package main

import (
    "encoding/json"
    "fmt"
)

type HeroDTO struct {
    // Add Name and Level with json struct tags
}

func main() {
    h := HeroDTO{Name: "Gopher", Level: 9}
    b, err := json.Marshal(h)
    if err != nil {
        panic(err)
    }
    fmt.Println(string(b))
}
`,
        solutionCode: `package main

import (
    "encoding/json"
    "fmt"
)

type HeroDTO struct {
    Name  string \`json:"name"\`
    Level int    \`json:"level"\`
}

func main() {
    h := HeroDTO{Name: "Gopher", Level: 9}
    b, err := json.Marshal(h)
    if err != nil {
        panic(err)
    }
    fmt.Println(string(b))
}
`,
        hint: 'Add Name string `json:"name"` and Level int `json:"level"` inside HeroDTO.',
        validate: (stdout, code) => {
          const hasTags = /json:"name"/.test(code) && /json:"level"/.test(code);
          const hasOut = stdout.trim() === '{"name":"Gopher","level":9}';
          return {
            passed: hasTags && hasOut,
            checks: [
              { label: 'Defines json:"name" and json:"level" struct tags', ok: hasTags },
              { label: 'Outputs {"name":"Gopher","level":9}', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-9-2',
        chapterId: 'http-json-craft',
        number: '12.2',
        title: 'JSON Decoding & Validation',
        xp: 50,
        lore: 'Incoming client payloads must be decoded and validated before touching your domain logic.',
        concept:
          '`json.NewDecoder(r).Decode(&dst)` streams JSON from any `io.Reader` (such as `r.Body`) into a Go struct.',
        codeExample: `var req CreateOrder
if err := json.NewDecoder(body).Decode(&req); err != nil {
    return err
}`,
        docUrl: 'https://go.dev/doc/tutorial/web-service-gin',
        docLabel: 'Go Docs: Decoding JSON',
        instructions: [
          'Decode `payload` using `json.NewDecoder(strings.NewReader(payload)).Decode(&req)`.',
          'Print `fmt.Printf("Quest: %s (%d XP)\\n", req.Title, req.XP)`.',
        ],
        starterCode: `package main

import (
    "encoding/json"
    "fmt"
    "strings"
)

type CreateQuest struct {
    Title string \`json:"title"\`
    XP    int    \`json:"xp"\`
}

func main() {
    payload := \`{"title":"Build API","xp":100}\`
    var req CreateQuest

    // Decode payload into req and print formatted output
    
}
`,
        solutionCode: `package main

import (
    "encoding/json"
    "fmt"
    "strings"
)

type CreateQuest struct {
    Title string \`json:"title"\`
    XP    int    \`json:"xp"\`
}

func main() {
    payload := \`{"title":"Build API","xp":100}\`
    var req CreateQuest

    if err := json.NewDecoder(strings.NewReader(payload)).Decode(&req); err != nil {
        panic(err)
    }
    fmt.Printf("Quest: %s (%d XP)\n", req.Title, req.XP)
}
`,
        hint: 'Call `json.NewDecoder(strings.NewReader(payload)).Decode(&req)` and check `err != nil`.',
        validate: (stdout, code) => {
          const usesDecoder = /json\.NewDecoder/.test(code);
          const hasOut = stdout.trim() === 'Quest: Build API (100 XP)';
          return {
            passed: usesDecoder && hasOut,
            checks: [
              { label: 'Uses json.NewDecoder()', ok: usesDecoder },
              { label: 'Outputs "Quest: Build API (100 XP)"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-9-3',
        chapterId: 'http-json-craft',
        number: '12.3',
        title: 'HTTP Handlers & httptest',
        xp: 55,
        lore: 'Test your HTTP handlers in milliseconds without binding a TCP port using `net/http/httptest`.',
        concept:
          '`httptest.NewRecorder()` acts as an in-memory `http.ResponseWriter` so you can test handlers instantly without starting a real server. Always set `w.Header().Set("Content-Type", "application/json")` BEFORE calling `w.WriteHeader(status)`.',
        codeExample: `rec := httptest.NewRecorder()
req := httptest.NewRequest(http.MethodGet, "/health", nil)
handler(rec, req)`,
        docUrl: 'https://go.dev/doc/articles/wiki/',
        docLabel: 'Go Docs: Writing Web Applications',
        instructions: [
          'In `healthHandler`, set `Content-Type` to `application/json`, write status `http.StatusCreated` (201), and write `{"status":"ok"}`.',
          'Invoke it with `httptest.NewRecorder()` and print `rec.Code` and `rec.Body.String()`.',
        ],
        starterCode: `package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

func healthHandler(w http.ResponseWriter, r *http.Request) {
    // Set header, status 201, and write {"status":"ok"}
    
}

func main() {
    rec := httptest.NewRecorder()
    req := httptest.NewRequest(http.MethodPost, "/health", nil)
    healthHandler(rec, req)
    fmt.Println(rec.Code, rec.Body.String())
}
`,
        solutionCode: `package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

func healthHandler(w http.ResponseWriter, r *http.Request) {
    w.Header().Set("Content-Type", "application/json")
    w.WriteHeader(http.StatusCreated)
    w.Write([]byte(\`{"status":"ok"}\`))
}

func main() {
    rec := httptest.NewRecorder()
    req := httptest.NewRequest(http.MethodPost, "/health", nil)
    healthHandler(rec, req)
    fmt.Println(rec.Code, rec.Body.String())
}
`,
        hint: 'Set w.Header().Set("Content-Type", "application/json"), call w.WriteHeader(http.StatusCreated), and w.Write([]byte(`{"status":"ok"}`)).',
        validate: (stdout, code) => {
          const hasHeaderAndStatus =
            /Header\(\)\.Set/.test(code) && /StatusCreated/.test(code);
          const hasOut = stdout.trim() === '201 {"status":"ok"}';
          return {
            passed: hasHeaderAndStatus && hasOut,
            checks: [
              { label: 'Sets Content-Type header and StatusCreated', ok: hasHeaderAndStatus },
              { label: 'Outputs \'201 {"status":"ok"}\'', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-9-4',
        chapterId: 'http-json-craft',
        number: '12.4',
        title: 'Boss: Go 1.22+ Method Routing',
        xp: 70,
        isBoss: true,
        lore: 'Modern Go’s standard `http.ServeMux` supports HTTP method matching and `{id}` path parameters out of the box!',
        concept:
          'Register routes like `mux.HandleFunc("GET /heroes/{id}", fn)` and extract path wildcards with `r.PathValue("id")`.',
        codeExample: `mux := http.NewServeMux()
mux.HandleFunc("GET /users/{id}", func(w http.ResponseWriter, r *http.Request) {
    id := r.PathValue("id")
    fmt.Fprintf(w, "user=%s", id)
})`,
        docUrl: 'https://go.dev/doc/articles/wiki/',
        docLabel: 'Go Docs: net/http ServeMux',
        instructions: [
          'Register `"GET /heroes/{id}"` on `mux := http.NewServeMux()`.',
          'Read `id := r.PathValue("id")` and write `Hero ID: <id>` to `w`.',
          'Test with `GET /heroes/42` via `httptest` and print `rec.Body.String()`.',
        ],
        starterCode: `package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

func main() {
    mux := http.NewServeMux()

    // Register "GET /heroes/{id}" using r.PathValue("id")
    

    rec := httptest.NewRecorder()
    req := httptest.NewRequest(http.MethodGet, "/heroes/42", nil)
    mux.ServeHTTP(rec, req)
    fmt.Println(rec.Body.String())
}
`,
        solutionCode: `package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

func main() {
    mux := http.NewServeMux()

    mux.HandleFunc("GET /heroes/{id}", func(w http.ResponseWriter, r *http.Request) {
        id := r.PathValue("id")
        fmt.Fprintf(w, "Hero ID: %s", id)
    })

    rec := httptest.NewRecorder()
    req := httptest.NewRequest(http.MethodGet, "/heroes/42", nil)
    mux.ServeHTTP(rec, req)
    fmt.Println(rec.Body.String())
}
`,
        hint: 'Use `mux.HandleFunc("GET /heroes/{id}", func(w http.ResponseWriter, r *http.Request) { fmt.Fprintf(w, "Hero ID: %s", r.PathValue("id")) })`.',
        validate: (stdout, code) => {
          const hasRoute = /"GET \/heroes\/\{id\}"/.test(code) && /PathValue\s*\(\s*"id"\s*\)/.test(code);
          const hasOut = stdout.trim() === 'Hero ID: 42';
          return {
            passed: hasRoute && hasOut,
            checks: [
              { label: 'Uses Go 1.22+ "GET /heroes/{id}" and r.PathValue', ok: hasRoute },
              { label: 'Outputs "Hero ID: 42"', ok: hasOut },
            ],
          };
        },
      },
    ],
  },
  {
    id: 'middleware-templates',
    number: 13,
    title: 'Middleware & Templates',
    regionName: 'The Proxy Citadel',
    subtitle: 'Wrap handlers with composable middleware and render XSS-safe HTML with html/template.',
    accentColor: '#C084FC',
    track: 'web',
    difficulty: 'Web Dev',
    exercises: [
      {
        id: 'go-10-1',
        chapterId: 'middleware-templates',
        number: '13.1',
        title: 'HTTP Middleware Pattern',
        xp: 55,
        lore: 'Every request entering the Proxy Citadel passes through composable middleware layers.',
        concept:
          'Standard Go middleware is a function taking `http.Handler` and returning `http.Handler`. Wrapping your closure in `http.HandlerFunc(...)` gives it a `ServeHTTP` method so it satisfies `http.Handler` implicitly (just like Ch. 7 interfaces!).',
        codeExample: `func logger(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("X-Trace", "1")
        next.ServeHTTP(w, r)
    })
}`,
        docUrl: 'https://go.dev/doc/articles/wiki/',
        docLabel: 'Go Docs: Handler Composition',
        instructions: [
          'Complete `withGuildHeader(next http.Handler) http.Handler` to set header `X-Guild` to `Gopheria`.',
          'Call `next.ServeHTTP(w, r)` and print `rec.Header().Get("X-Guild")` + `rec.Body.String()`.',
        ],
        starterCode: `package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

func withGuildHeader(next http.Handler) http.Handler {
    // Return http.HandlerFunc setting X-Guild: Gopheria
    return next
}

func main() {
    base := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        w.Write([]byte("OK"))
    })

    rec := httptest.NewRecorder()
    req := httptest.NewRequest(http.MethodGet, "/", nil)
    withGuildHeader(base).ServeHTTP(rec, req)
    fmt.Println(rec.Header().Get("X-Guild"), rec.Body.String())
}
`,
        solutionCode: `package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

func withGuildHeader(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("X-Guild", "Gopheria")
        next.ServeHTTP(w, r)
    })
}

func main() {
    base := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        w.Write([]byte("OK"))
    })

    rec := httptest.NewRecorder()
    req := httptest.NewRequest(http.MethodGet, "/", nil)
    withGuildHeader(base).ServeHTTP(rec, req)
    fmt.Println(rec.Header().Get("X-Guild"), rec.Body.String())
}
`,
        hint: 'Return `http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) { w.Header().Set("X-Guild", "Gopheria"); next.ServeHTTP(w, r) })`.',
        validate: (stdout, code) => {
          const hasMiddleware = /next\.ServeHTTP\s*\(\s*w\s*,\s*r\s*\)/.test(code);
          const hasOut = stdout.trim() === 'Gopheria OK';
          return {
            passed: hasMiddleware && hasOut,
            checks: [
              { label: 'Calls next.ServeHTTP(w, r) inside middleware', ok: hasMiddleware },
              { label: 'Outputs "Gopheria OK"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-10-3',
        chapterId: 'middleware-templates',
        number: '13.2',
        title: 'XSS-Safe html/template',
        xp: 60,
        lore: 'The Citadel renders user-submitted guild titles—`html/template` automatically escapes dangerous `<script>` tags!',
        concept:
          'Unlike `text/template`, Go’s `html/template` is context-aware and escapes HTML characters (`<`, `>`) to prevent Cross-Site Scripting (XSS).',
        codeExample: `tmpl := template.Must(template.New("p").Parse("<h1>{{.}}</h1>"))
tmpl.Execute(&buf, "<script>alert(1)</script>")`,
        docUrl: 'https://go.dev/doc/articles/wiki/',
        docLabel: 'Go Docs: html/template',
        instructions: [
          'Parse `"<p>{{.}}</p>"` using `template.New("badge").Parse(...)`.',
          'Execute it with `"<script>xss</script>"` into `var buf bytes.Buffer` and print `buf.String()`.',
        ],
        starterCode: `package main

import (
    "bytes"
    "fmt"
    "html/template"
)

func main() {
    var buf bytes.Buffer
    // Parse "<p>{{.}}</p>" and execute with "<script>xss</script>"
    
    fmt.Println(buf.String())
}
`,
        solutionCode: `package main

import (
    "bytes"
    "fmt"
    "html/template"
)

func main() {
    var buf bytes.Buffer
    tmpl := template.Must(template.New("badge").Parse("<p>{{.}}</p>"))
    if err := tmpl.Execute(&buf, "<script>xss</script>"); err != nil {
        panic(err)
    }
    fmt.Println(buf.String())
}
`,
        hint: 'Use `tmpl := template.Must(template.New("badge").Parse("<p>{{.}}</p>"))` and `tmpl.Execute(&buf, "<script>xss</script>")`.',
        validate: (stdout, code) => {
          const usesHtmlTemplate = /html\/template/.test(code) && /\.Execute\s*\(/.test(code);
          const hasOut = stdout.trim() === '<p>&lt;script&gt;xss&lt;/script&gt;</p>';
          return {
            passed: usesHtmlTemplate && hasOut,
            checks: [
              { label: 'Uses html/template Execute()', ok: usesHtmlTemplate },
              { label: 'Escapes <script> to &lt;script&gt;', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-13-3m',
        chapterId: 'middleware-templates',
        number: '13.3',
        title: 'Boss: Auth Guard Middleware',
        xp: 65,
        isBoss: true,
        lore: 'Protect private routes by rejecting requests that lack a valid `X-API-Key` header before reaching the handler!',
        concept:
          'Middleware can short-circuit a request by writing `http.StatusUnauthorized` (401) and returning early without calling `next.ServeHTTP`.',
        codeExample: `if r.Header.Get("X-API-Key") != "secret" {
    http.Error(w, "unauthorized", http.StatusUnauthorized)
    return
}`,
        docUrl: 'https://go.dev/doc/articles/wiki/',
        docLabel: 'Go Docs: Middleware Guards',
        instructions: [
          'In `requireKey`, return `401` (`http.StatusUnauthorized`) if `r.Header.Get("X-API-Key") != "gopher-key"`.',
          'Otherwise call `next.ServeHTTP(w, r)`. Print status codes for unauthenticated (`401`) and authenticated (`200`) requests.',
        ],
        starterCode: `package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

func requireKey(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        // Reject with 401 if X-API-Key != "gopher-key"
        
        next.ServeHTTP(w, r)
    })
}

func main() {
    h := requireKey(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        w.WriteHeader(http.StatusOK)
    }))

    r1 := httptest.NewRecorder()
    h.ServeHTTP(r1, httptest.NewRequest(http.MethodGet, "/", nil))

    r2 := httptest.NewRecorder()
    req2 := httptest.NewRequest(http.MethodGet, "/", nil)
    req2.Header.Set("X-API-Key", "gopher-key")
    h.ServeHTTP(r2, req2)

    fmt.Println(r1.Code, r2.Code)
}
`,
        solutionCode: `package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

func requireKey(next http.Handler) http.Handler {
    return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        if r.Header.Get("X-API-Key") != "gopher-key" {
            w.WriteHeader(http.StatusUnauthorized)
            return
        }
        next.ServeHTTP(w, r)
    })
}

func main() {
    h := requireKey(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        w.WriteHeader(http.StatusOK)
    }))

    r1 := httptest.NewRecorder()
    h.ServeHTTP(r1, httptest.NewRequest(http.MethodGet, "/", nil))

    r2 := httptest.NewRecorder()
    req2 := httptest.NewRequest(http.MethodGet, "/", nil)
    req2.Header.Set("X-API-Key", "gopher-key")
    h.ServeHTTP(r2, req2)

    fmt.Println(r1.Code, r2.Code)
}
`,
        hint: 'Check `if r.Header.Get("X-API-Key") != "gopher-key" { w.WriteHeader(http.StatusUnauthorized); return }`.',
        validate: (stdout, code) => {
          const hasGuard = /StatusUnauthorized/.test(code);
          const hasOut = stdout.trim() === '401 200';
          return {
            passed: hasGuard && hasOut,
            checks: [
              { label: 'Checks X-API-Key and returns StatusUnauthorized', ok: hasGuard },
              { label: 'Outputs "401 200"', ok: hasOut },
            ],
          };
        },
      },
    ],
  },
  {
    id: 'context-timeouts',
    number: 14,
    title: 'Request Context & Timeouts',
    regionName: 'The Chronos Gate',
    subtitle: 'Propagate request-scoped values with context.WithValue and enforce deadlines with context.WithTimeout.',
    accentColor: '#38BDF8',
    track: 'web',
    difficulty: 'Web Dev',
    exercises: [
      {
        id: 'go-10-2',
        chapterId: 'context-timeouts',
        number: '14.1',
        title: 'Request Context Values',
        xp: 55,
        lore: 'Attach a request-scoped trace ID to `r.Context()` so downstream handlers can read it safely.',
        concept:
          'Use a private key type (to avoid collisions) with `context.WithValue(r.Context(), key, val)` and `r.WithContext(ctx)`.',
        codeExample: `type ctxKey string
const traceKey ctxKey = "trace"
ctx := context.WithValue(r.Context(), traceKey, "req-99")`,
        docUrl: 'https://go.dev/doc/',
        docLabel: 'Go Docs: context package',
        instructions: [
          'Create `ctx := context.WithValue(req.Context(), reqIDKey, "req-777")`.',
          'Pass `req.WithContext(ctx)` into `handler` and print `req-777`.',
        ],
        starterCode: `package main

import (
    "context"
    "fmt"
    "net/http"
    "net/http/httptest"
)

type ctxKey string

const reqIDKey ctxKey = "reqID"

func handler(w http.ResponseWriter, r *http.Request) {
    id, _ := r.Context().Value(reqIDKey).(string)
    fmt.Fprint(w, id)
}

func main() {
    req := httptest.NewRequest(http.MethodGet, "/", nil)
    // Attach req-777 to context and call handler(rec, req.WithContext(ctx))
    rec := httptest.NewRecorder()
    
    fmt.Println(rec.Body.String())
}
`,
        solutionCode: `package main

import (
    "context"
    "fmt"
    "net/http"
    "net/http/httptest"
)

type ctxKey string

const reqIDKey ctxKey = "reqID"

func handler(w http.ResponseWriter, r *http.Request) {
    id, _ := r.Context().Value(reqIDKey).(string)
    fmt.Fprint(w, id)
}

func main() {
    req := httptest.NewRequest(http.MethodGet, "/", nil)
    rec := httptest.NewRecorder()
    ctx := context.WithValue(req.Context(), reqIDKey, "req-777")
    handler(rec, req.WithContext(ctx))
    fmt.Println(rec.Body.String())
}
`,
        hint: 'Write `ctx := context.WithValue(req.Context(), reqIDKey, "req-777")` and `handler(rec, req.WithContext(ctx))`.',
        validate: (stdout, code) => {
          const usesCtx = /context\.WithValue/.test(code) && /WithContext/.test(code);
          const hasOut = stdout.trim() === 'req-777';
          return {
            passed: usesCtx && hasOut,
            checks: [
              { label: 'Uses context.WithValue and req.WithContext', ok: usesCtx },
              { label: 'Outputs "req-777"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-10-4',
        chapterId: 'context-timeouts',
        number: '14.2',
        title: 'Graceful Timeouts',
        xp: 65,
        lore: 'A slow upstream database must never hang your web server! Enforce a deadline with `context.WithTimeout`.',
        concept:
          '`ctx, cancel := context.WithTimeout(context.Background(), d)` cancels `ctx.Done()` after `d`. Always `defer cancel()` to avoid leaking timers.',
        codeExample: `select {
case res := <-work:
    fmt.Println(res)
case <-ctx.Done():
    fmt.Println("504 Gateway Timeout")
}`,
        docUrl: 'https://go.dev/doc/',
        docLabel: 'Go Docs: Context Deadlines',
        instructions: [
          'Use `select` to wait on `done` (which takes 80ms) vs `<-ctx.Done()`.',
          'Print `504 Request Timed Out` when the 15ms timeout fires.',
        ],
        starterCode: `package main

import (
    "context"
    "fmt"
    "time"
)

func main() {
    ctx, cancel := context.WithTimeout(context.Background(), 15*time.Millisecond)
    defer cancel()

    done := make(chan string, 1)
    go func() {
        time.Sleep(80 * time.Millisecond)
        done <- "DB OK"
    }()

    // Select between done and <-ctx.Done()
    
}
`,
        solutionCode: `package main

import (
    "context"
    "fmt"
    "time"
)

func main() {
    ctx, cancel := context.WithTimeout(context.Background(), 15*time.Millisecond)
    defer cancel()

    done := make(chan string, 1)
    go func() {
        time.Sleep(80 * time.Millisecond)
        done <- "DB OK"
    }()

    select {
    case res := <-done:
        fmt.Println(res)
    case <-ctx.Done():
        fmt.Println("504 Request Timed Out")
    }
}
`,
        hint: 'Write `select { case res := <-done: fmt.Println(res); case <-ctx.Done(): fmt.Println("504 Request Timed Out") }`.',
        validate: (stdout, code) => {
          const hasCtxDone = /ctx\.Done\s*\(\s*\)/.test(code) && /\bselect\s*\{/.test(code);
          const hasOut = stdout.trim() === '504 Request Timed Out';
          return {
            passed: hasCtxDone && hasOut,
            checks: [
              { label: 'Selects on <-ctx.Done()', ok: hasCtxDone },
              { label: 'Outputs "504 Request Timed Out"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-14-3c',
        chapterId: 'context-timeouts',
        number: '14.3',
        title: 'Boss: Context-Aware Handler',
        xp: 70,
        isBoss: true,
        lore: 'Combine `http.Handler` with `r.Context().Done()` so cancelled client requests stop work immediately!',
        concept:
          'Inside an HTTP handler, `r.Context().Done()` closes if the client disconnects or a timeout middleware cancels the request.',
        codeExample: `select {
case <-r.Context().Done():
    http.Error(w, "cancelled", http.StatusGatewayTimeout)
}`,
        docUrl: 'https://go.dev/doc/',
        docLabel: 'Go Docs: Request Cancellation',
        instructions: [
          'In `slowHandler`, `select` between `time.After(60*time.Millisecond)` and `<-r.Context().Done()`.',
          'When `<-r.Context().Done()` triggers, write `http.StatusGatewayTimeout` (504) and print `504`.',
        ],
        starterCode: `package main

import (
    "context"
    "fmt"
    "net/http"
    "net/http/httptest"
    "time"
)

func slowHandler(w http.ResponseWriter, r *http.Request) {
    // Select between time.After(60*time.Millisecond) and <-r.Context().Done()
    
}

func main() {
    ctx, cancel := context.WithTimeout(context.Background(), 10*time.Millisecond)
    defer cancel()

    req := httptest.NewRequest(http.MethodGet, "/slow", nil).WithContext(ctx)
    rec := httptest.NewRecorder()
    slowHandler(rec, req)
    fmt.Println(rec.Code)
}
`,
        solutionCode: `package main

import (
    "context"
    "fmt"
    "net/http"
    "net/http/httptest"
    "time"
)

func slowHandler(w http.ResponseWriter, r *http.Request) {
    select {
    case <-time.After(60 * time.Millisecond):
        w.WriteHeader(http.StatusOK)
    case <-r.Context().Done():
        w.WriteHeader(http.StatusGatewayTimeout)
    }
}

func main() {
    ctx, cancel := context.WithTimeout(context.Background(), 10*time.Millisecond)
    defer cancel()

    req := httptest.NewRequest(http.MethodGet, "/slow", nil).WithContext(ctx)
    rec := httptest.NewRecorder()
    slowHandler(rec, req)
    fmt.Println(rec.Code)
}
`,
        hint: 'Write `select { case <-time.After(60 * time.Millisecond): w.WriteHeader(http.StatusOK); case <-r.Context().Done(): w.WriteHeader(http.StatusGatewayTimeout) }`.',
        validate: (stdout, code) => {
          const checksCtx = /r\.Context\(\)\.Done\(\)/.test(code) && /StatusGatewayTimeout/.test(code);
          const hasOut = stdout.trim() === '504';
          return {
            passed: checksCtx && hasOut,
            checks: [
              { label: 'Checks r.Context().Done() and returns 504', ok: checksCtx },
              { label: 'Outputs "504"', ok: hasOut },
            ],
          };
        },
      },
    ],
  },
  {
    id: 'production-web',
    number: 15,
    title: 'Production Web Patterns',
    regionName: 'The Microservice Spire',
    subtitle: 'Query filtering, JSON error envelopes, input validation, and full REST services.',
    accentColor: '#FBBF24',
    track: 'web',
    difficulty: 'Web Dev',
    exercises: [
      {
        id: 'go-11-1',
        chapterId: 'production-web',
        number: '15.1',
        title: 'Query Params & Filtering',
        xp: 55,
        lore: 'Clients filter the Guild Roster using URL query strings like `/heroes?role=mage`.',
        concept:
          '`r.URL.Query().Get("key")` safely returns the query parameter value (or `""` if absent) without panicking.',
        codeExample: `role := r.URL.Query().Get("role")`,
        docUrl: 'https://go.dev/doc/tutorial/web-service-gin',
        docLabel: 'Go Docs: Query Parameters',
        instructions: [
          'Read `role := r.URL.Query().Get("role")` inside `listHeroes`.',
          'Filter `roster` by `h.Role == role` (when `role != ""`) and encode the matching slice as JSON.',
        ],
        starterCode: `package main

import (
    "encoding/json"
    "fmt"
    "net/http"
    "net/http/httptest"
)

type Member struct {
    Name string \`json:"name"\`
    Role string \`json:"role"\`
}

var roster = []Member{
    {Name: "Merlin", Role: "mage"},
    {Name: "Arthur", Role: "knight"},
}

func listHeroes(w http.ResponseWriter, r *http.Request) {
    // Filter roster by r.URL.Query().Get("role") and json.NewEncoder(w).Encode(out)
    
}

func main() {
    rec := httptest.NewRecorder()
    req := httptest.NewRequest(http.MethodGet, "/heroes?role=mage", nil)
    listHeroes(rec, req)
    fmt.Print(rec.Body.String())
}
`,
        solutionCode: `package main

import (
    "encoding/json"
    "fmt"
    "net/http"
    "net/http/httptest"
)

type Member struct {
    Name string \`json:"name"\`
    Role string \`json:"role"\`
}

var roster = []Member{
    {Name: "Merlin", Role: "mage"},
    {Name: "Arthur", Role: "knight"},
}

func listHeroes(w http.ResponseWriter, r *http.Request) {
    role := r.URL.Query().Get("role")
    var out []Member
    for _, m := range roster {
        if role == "" || m.Role == role {
            out = append(out, m)
        }
    }
    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(out)
}

func main() {
    rec := httptest.NewRecorder()
    req := httptest.NewRequest(http.MethodGet, "/heroes?role=mage", nil)
    listHeroes(rec, req)
    fmt.Print(rec.Body.String())
}
`,
        hint: 'Read `role := r.URL.Query().Get("role")`, append matching members to `out`, and call `json.NewEncoder(w).Encode(out)`.',
        validate: (stdout, code) => {
          const usesQuery = /r\.URL\.Query\(\)\.Get\s*\(\s*"role"\s*\)/.test(code);
          const hasOut = stdout.trim() === '[{"name":"Merlin","role":"mage"}]';
          return {
            passed: usesQuery && hasOut,
            checks: [
              { label: 'Reads r.URL.Query().Get("role")', ok: usesQuery },
              { label: 'Returns filtered JSON array for mage', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-15-3',
        chapterId: 'production-web',
        number: '15.3',
        title: 'Request Body Validation',
        xp: 60,
        lore: 'Never trust raw client JSON—validate required fields before persisting data.',
        concept:
          'After `json.NewDecoder(r.Body).Decode(&req)`, check domain invariants (such as `strings.TrimSpace(req.Title) == ""`) and return `400 Bad Request` via `writeJSONError`.',
        codeExample: `if strings.TrimSpace(req.Title) == "" {
    http.Error(w, "title required", http.StatusBadRequest)
    return
}`,
        docUrl: 'https://go.dev/doc/tutorial/web-service-gin',
        docLabel: 'Go Docs: Request Validation',
        instructions: [
          'In `createQuest`, return `http.StatusBadRequest` (400) if `strings.TrimSpace(q.Title) == ""`.',
          'Otherwise return `http.StatusCreated` (201). Test empty title vs valid title and print `400 201`.',
        ],
        starterCode: `package main

import (
    "encoding/json"
    "fmt"
    "net/http"
    "net/http/httptest"
    "strings"
)

type QuestInput struct {
    Title string \`json:"title"\`
}

func createQuest(w http.ResponseWriter, r *http.Request) {
    var q QuestInput
    if err := json.NewDecoder(r.Body).Decode(&q); err != nil {
        w.WriteHeader(http.StatusBadRequest)
        return
    }
    // Reject empty Title with http.StatusBadRequest (400)
    
    w.WriteHeader(http.StatusCreated)
}

func main() {
    r1 := httptest.NewRecorder()
    createQuest(r1, httptest.NewRequest(http.MethodPost, "/quests", strings.NewReader(\`{"title":"  "}\`)))

    r2 := httptest.NewRecorder()
    createQuest(r2, httptest.NewRequest(http.MethodPost, "/quests", strings.NewReader(\`{"title":"Go Web"}\`)))

    fmt.Println(r1.Code, r2.Code)
}
`,
        solutionCode: `package main

import (
    "encoding/json"
    "fmt"
    "net/http"
    "net/http/httptest"
    "strings"
)

type QuestInput struct {
    Title string \`json:"title"\`
}

func createQuest(w http.ResponseWriter, r *http.Request) {
    var q QuestInput
    if err := json.NewDecoder(r.Body).Decode(&q); err != nil {
        w.WriteHeader(http.StatusBadRequest)
        return
    }
    if strings.TrimSpace(q.Title) == "" {
        w.WriteHeader(http.StatusBadRequest)
        return
    }
    w.WriteHeader(http.StatusCreated)
}

func main() {
    r1 := httptest.NewRecorder()
    createQuest(r1, httptest.NewRequest(http.MethodPost, "/quests", strings.NewReader(\`{"title":"  "}\`)))

    r2 := httptest.NewRecorder()
    createQuest(r2, httptest.NewRequest(http.MethodPost, "/quests", strings.NewReader(\`{"title":"Go Web"}\`)))

    fmt.Println(r1.Code, r2.Code)
}
`,
        hint: 'Add `if strings.TrimSpace(q.Title) == "" { w.WriteHeader(http.StatusBadRequest); return }`.',
        validate: (stdout, code) => {
          const validatesTitle = /TrimSpace\s*\(\s*q\.Title\s*\)/.test(code);
          const hasOut = stdout.trim() === '400 201';
          return {
            passed: validatesTitle && hasOut,
            checks: [
              { label: 'Validates non-empty q.Title with TrimSpace', ok: validatesTitle },
              { label: 'Outputs "400 201"', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-11-3',
        chapterId: 'production-web',
        number: '15.2',
        title: 'JSON Error Envelope',
        xp: 60,
        lore: 'Consistent APIs return structured JSON errors instead of plain text strings.',
        concept:
          'Extract a reusable `writeJSONError(w http.ResponseWriter, status int, msg string)` helper so every handler returns uniform JSON errors.',
        codeExample: `type apiError struct {
    Error string \`json:"error"\`
}`,
        docUrl: 'https://go.dev/doc/tutorial/web-service-gin',
        docLabel: 'Go Docs: Error Responses',
        instructions: [
          'Implement `writeJSONError(w http.ResponseWriter, status int, msg string)` setting `Content-Type: application/json`, writing `status`, and encoding `{"error": msg}`.',
          'Call it with `http.StatusNotFound` (404) and `"quest not found"`.',
        ],
        starterCode: `package main

import (
    "encoding/json"
    "fmt"
    "net/http"
    "net/http/httptest"
)

type apiError struct {
    Error string \`json:"error"\`
}

func writeJSONError(w http.ResponseWriter, status int, msg string) {
    // Set Content-Type, WriteHeader(status), and encode apiError{Error: msg}
    
}

func main() {
    rec := httptest.NewRecorder()
    writeJSONError(rec, http.StatusNotFound, "quest not found")
    fmt.Print(rec.Code, " ", rec.Body.String())
}
`,
        solutionCode: `package main

import (
    "encoding/json"
    "fmt"
    "net/http"
    "net/http/httptest"
)

type apiError struct {
    Error string \`json:"error"\`
}

func writeJSONError(w http.ResponseWriter, status int, msg string) {
    w.Header().Set("Content-Type", "application/json")
    w.WriteHeader(status)
    json.NewEncoder(w).Encode(apiError{Error: msg})
}

func main() {
    rec := httptest.NewRecorder()
    writeJSONError(rec, http.StatusNotFound, "quest not found")
    fmt.Print(rec.Code, " ", rec.Body.String())
}
`,
        hint: 'Set `w.Header().Set("Content-Type", "application/json")`, call `w.WriteHeader(status)`, and `json.NewEncoder(w).Encode(apiError{Error: msg})`.',
        validate: (stdout, code) => {
          const usesHelper = /w\.WriteHeader\s*\(\s*status\s*\)/.test(code) && /apiError/.test(code);
          const hasOut = stdout.trim() === '404 {"error":"quest not found"}';
          return {
            passed: usesHelper && hasOut,
            checks: [
              { label: 'Writes status code and JSON apiError envelope', ok: usesHelper },
              { label: 'Outputs \'404 {"error":"quest not found"}\'', ok: hasOut },
            ],
          };
        },
      },
      {
        id: 'go-11-4',
        chapterId: 'production-web',
        number: '15.4',
        title: 'Final Boss: Full REST Mini-Service',
        xp: 90,
        isBoss: true,
        lore: 'Ascend to Intermediate Go Web Developer! Wire a complete `POST /quests` and `GET /quests` REST service and test both endpoints.',
        concept:
          'Combine `http.NewServeMux()`, JSON decoding, in-memory slice storage, status codes (`201 Created`, `200 OK`), and `httptest` in one cohesive service.',
        codeExample: `mux.HandleFunc("POST /items", createItem)
mux.HandleFunc("GET /items", listItems)`,
        docUrl: 'https://go.dev/doc/tutorial/web-service-gin',
        docLabel: 'Go Docs: Complete REST Service',
        instructions: [
          'Register `"POST /quests"` (decodes `Quest`, appends to `quests`, returns `201`) and `"GET /quests"` (encodes `quests` as JSON).',
          'Run both requests against `mux` and print `POST=<code1> GET=<body2>`.',
        ],
        starterCode: `package main

import (
    "encoding/json"
    "fmt"
    "net/http"
    "net/http/httptest"
    "strings"
)

type Quest struct {
    Title string \`json:"title"\`
}

func main() {
    var quests []Quest
    mux := http.NewServeMux()

    // Register "POST /quests" and "GET /quests"
    

    // 1. POST /quests
    postRec := httptest.NewRecorder()
    postReq := httptest.NewRequest(http.MethodPost, "/quests", strings.NewReader(\`{"title":"Deploy Go"}\`))
    mux.ServeHTTP(postRec, postReq)

    // 2. GET /quests
    getRec := httptest.NewRecorder()
    getReq := httptest.NewRequest(http.MethodGet, "/quests", nil)
    mux.ServeHTTP(getRec, getReq)

    fmt.Printf("POST=%d GET=%s", postRec.Code, getRec.Body.String())
}
`,
        solutionCode: `package main

import (
    "encoding/json"
    "fmt"
    "net/http"
    "net/http/httptest"
    "strings"
)

type Quest struct {
    Title string \`json:"title"\`
}

func main() {
    var quests []Quest
    mux := http.NewServeMux()

    mux.HandleFunc("POST /quests", func(w http.ResponseWriter, r *http.Request) {
        var q Quest
        if err := json.NewDecoder(r.Body).Decode(&q); err != nil {
            http.Error(w, "bad json", http.StatusBadRequest)
            return
        }
        quests = append(quests, q)
        w.WriteHeader(http.StatusCreated)
    })

    mux.HandleFunc("GET /quests", func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("Content-Type", "application/json")
        json.NewEncoder(w).Encode(quests)
    })

    // 1. POST /quests
    postRec := httptest.NewRecorder()
    postReq := httptest.NewRequest(http.MethodPost, "/quests", strings.NewReader(\`{"title":"Deploy Go"}\`))
    mux.ServeHTTP(postRec, postReq)

    // 2. GET /quests
    getRec := httptest.NewRecorder()
    getReq := httptest.NewRequest(http.MethodGet, "/quests", nil)
    mux.ServeHTTP(getRec, getReq)

    fmt.Printf("POST=%d GET=%s", postRec.Code, getRec.Body.String())
}
`,
        hint: 'In `POST /quests`, decode into `q`, `quests = append(quests, q)`, and `w.WriteHeader(http.StatusCreated)`. In `GET /quests`, `json.NewEncoder(w).Encode(quests)`.',
        validate: (stdout, code) => {
          const hasRoutes = /"POST \/quests"/.test(code) && /"GET \/quests"/.test(code);
          const hasOut = stdout.trim() === 'POST=201 GET=[{"title":"Deploy Go"}]';
          return {
            passed: hasRoutes && hasOut,
            checks: [
              { label: 'Registers POST /quests and GET /quests', ok: hasRoutes },
              { label: 'Outputs \'POST=201 GET=[{"title":"Deploy Go"}]\'', ok: hasOut },
            ],
          };
        },
      },
    ],
  },
];

export const CHAPTERS: Chapter[] = [...RAW_CHAPTERS].sort((a, b) => a.number - b.number);

export const ALL_EXERCISES = CHAPTERS.flatMap((c) => c.exercises);

function isChapterComplete(p: PlayerProgress, chapterId: string): boolean {
  const ch = CHAPTERS.find((c) => c.id === chapterId);
  return ch ? ch.exercises.every((e) => p.completedIds.includes(e.id)) : false;
}

export function getLevelInfo(xp: number): {
  level: number;
  rank: RankTier;
  currentLevelXp: number;
  nextLevelXp: number;
  percent: number;
} {
  // 100 XP per level, capped at level 25 (matching Codédex's 1–25 tier curve)
  const level = Math.min(25, Math.floor(xp / 100) + 1);
  const currentLevelXp = xp % 100;
  const nextLevelXp = 100;
  const percent = level === 25 ? 100 : Math.min(100, Math.round((currentLevelXp / nextLevelXp) * 100));

  let rank: RankTier = 'Bronze';
  if (level >= 21) rank = 'Diamond';
  else if (level >= 16) rank = 'Platinum';
  else if (level >= 11) rank = 'Gold';
  else if (level >= 6) rank = 'Silver';

  return { level, rank, currentLevelXp, nextLevelXp, percent };
}

export const BADGES: Badge[] = [
  {
    id: 'hello-gopher',
    title: 'Hello, Gopher!',
    description: 'Complete your very first Go exercise in Gopheria.',
    icon: 'gopher',
    color: '#00ADD8',
    isUnlocked: (p: PlayerProgress) => p.completedIds.length >= 1,
  },
  {
    id: 'meadow-explorer',
    title: 'Meadow Explorer',
    description: 'Complete all 4 quests in Chapter 1: Hello, Gopheria.',
    icon: 'emerald',
    color: '#34D399',
    isUnlocked: (p: PlayerProgress) => isChapterComplete(p, 'hello-gopheria'),
  },
  {
    id: 'citadel-guardian',
    title: 'Control Master',
    description: 'Complete all 4 quests in Chapter 2: The Control Citadel.',
    icon: 'shield',
    color: '#38BDF8',
    isUnlocked: (p: PlayerProgress) => isChapterComplete(p, 'control-citadel'),
  },
  {
    id: 'data-smith',
    title: 'Data Smith',
    description: 'Complete all 4 quests in Chapter 3: The Data Forge.',
    icon: 'anvil',
    color: '#F59E0B',
    isUnlocked: (p: PlayerProgress) => isChapterComplete(p, 'data-forge'),
  },
  {
    id: 'function-sage',
    title: 'Closure & Function Sage',
    description: 'Complete Chapter 4: Functions & Closures.',
    icon: 'wand',
    color: '#A78BFA',
    isUnlocked: (p: PlayerProgress) => isChapterComplete(p, 'function-sanctum'),
  },
  {
    id: 'pointer-wizard',
    title: 'Pointer Wizard',
    description: 'Master memory addresses and methods in Chapter 5.',
    icon: 'wand',
    color: '#818CF8',
    isUnlocked: (p: PlayerProgress) => isChapterComplete(p, 'pointers-methods'),
  },
  {
    id: 'idiom-scribe',
    title: 'Idiom Scribe',
    description: 'Complete Chapter 6: Effective Go Idioms & Lifecycle.',
    icon: 'scroll',
    color: '#F472B6',
    isUnlocked: (p: PlayerProgress) => isChapterComplete(p, 'effective-idioms'),
  },
  {
    id: 'interface-architect',
    title: 'Interface Architect',
    description: 'Master implicit interfaces, Stringer, and type switches in Chapter 7.',
    icon: 'layers',
    color: '#FB923C',
    isUnlocked: (p: PlayerProgress) => isChapterComplete(p, 'interfaces-switches'),
  },
  {
    id: 'error-sentinel',
    title: 'Error Sentinel',
    description: 'Master struct embedding and error wrapping in Chapter 8.',
    icon: 'shield',
    color: '#FB7185',
    isUnlocked: (p: PlayerProgress) => isChapterComplete(p, 'embedding-errors'),
  },
  {
    id: 'goroutine-tamer',
    title: 'Goroutine Tamer',
    description: 'Synchronize concurrent workers with WaitGroup and RWMutex in Chapter 9.',
    icon: 'bolt',
    color: '#00ADD8',
    isUnlocked: (p: PlayerProgress) => isChapterComplete(p, 'goroutines-sync'),
  },
  {
    id: 'concurrency-commander',
    title: 'Channel Commander',
    description: 'Conquer channels, pipelines, and select in Chapter 10.',
    icon: 'bolt',
    color: '#0EA5E9',
    isUnlocked: (p: PlayerProgress) => isChapterComplete(p, 'channels-select'),
  },
  {
    id: 'bug-squasher',
    title: 'Bug Squasher',
    description: 'Encounter a Go compiler error and keep coding.',
    icon: 'bug',
    color: '#FB7185',
    isUnlocked: (p: PlayerProgress) => p.compilerErrorsSeen >= 1 && p.completedIds.length >= 1,
  },
  {
    id: 'generic-sage',
    title: 'Generic Sage',
    description: 'Complete Chapter 11: Modern Go & Generics.',
    icon: 'prism',
    color: '#2DD4BF',
    isUnlocked: (p: PlayerProgress) => isChapterComplete(p, 'modern-generics'),
  },
  {
    id: 'http-voyager',
    title: 'HTTP Voyager',
    description: 'Complete Chapter 12: HTTP & JSON Craft.',
    icon: 'globe',
    color: '#60A5FA',
    isUnlocked: (p: PlayerProgress) => isChapterComplete(p, 'http-json-craft'),
  },
  {
    id: 'middleware-artisan',
    title: 'Middleware Artisan',
    description: 'Master middleware guards and html/template in Chapter 13.',
    icon: 'filter',
    color: '#C084FC',
    isUnlocked: (p: PlayerProgress) => isChapterComplete(p, 'middleware-templates'),
  },
  {
    id: 'chronos-warden',
    title: 'Chronos Warden',
    description: 'Master request context and timeouts in Chapter 14.',
    icon: 'filter',
    color: '#38BDF8',
    isUnlocked: (p: PlayerProgress) => isChapterComplete(p, 'context-timeouts'),
  },
  {
    id: 'web-architect',
    title: 'Web Architect',
    description: 'Complete Chapter 15: Production Web Patterns.',
    icon: 'server',
    color: '#FBBF24',
    isUnlocked: (p: PlayerProgress) => isChapterComplete(p, 'production-web'),
  },
  {
    id: 'grand-gopher',
    title: 'Grandmaster of Go',
    description: 'Complete every single quest across all 15 regions of Gopheria.',
    icon: 'crown',
    color: '#FBBF24',
    isUnlocked: (p: PlayerProgress) =>
      ALL_EXERCISES.every((e) => p.completedIds.includes(e.id)),
  },
];

export const SANDBOX_TEMPLATES: { id: string; label: string; code: string }[] = [
  {
    id: 'hello',
    label: 'Hello Gopher',
    code: `package main

import "fmt"

func main() {
    fmt.Println("Welcome to the Code-Wild Go Sandbox!")
}
`,
  },
  {
    id: 'goroutines',
    label: 'Goroutines & Channels',
    code: `package main

import (
    "fmt"
    "time"
)

func worker(id int, ch chan string) {
    time.Sleep(time.Duration(id*25) * time.Millisecond)
    ch <- fmt.Sprintf("Worker %d finished", id)
}

func main() {
    ch := make(chan string, 3)
    for i := 1; i <= 3; i++ {
        go worker(i, ch)
    }
    for i := 1; i <= 3; i++ {
        fmt.Println(<-ch)
    }
}
`,
  },
  {
    id: 'structs',
    label: 'Structs & Methods',
    code: `package main

import "fmt"

type Spell struct {
    Name string
    Cost int
}

func (s Spell) Cast() {
    fmt.Printf("Casting %s (-%d Mana)\\n", s.Name, s.Cost)
}

func main() {
    fireball := Spell{Name: "Gopher Beam", Cost: 15}
    fireball.Cast()
}
`,
  },
  {
    id: 'interfaces',
    label: 'Interfaces & Embedding',
    code: `package main

import "fmt"

type Named struct{ Name string }
func (n Named) String() string { return "Hero: " + n.Name }

type Paladin struct{ Named }

func main() {
    p := Paladin{Named: Named{Name: "Gopher"}}
    fmt.Println(p)
}
`,
  },
  {
    id: 'generics',
    label: 'Go Generics',
    code: `package main

import "fmt"

func Filter[T any](items []T, keep func(T) bool) []T {
    var out []T
    for _, item := range items {
        if keep(item) {
            out = append(out, item)
        }
    }
    return out
}

func main() {
    nums := []int{1, 2, 3, 4, 5, 6}
    evens := Filter(nums, func(n int) bool { return n%2 == 0 })
    fmt.Println("Evens:", evens)
}
`,
  },
  {
    id: 'http-json',
    label: 'HTTP JSON + httptest',
    code: `package main

import (
    "encoding/json"
    "fmt"
    "net/http"
    "net/http/httptest"
)

func main() {
    h := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("Content-Type", "application/json")
        json.NewEncoder(w).Encode(map[string]string{"status": "ready"})
    })

    rec := httptest.NewRecorder()
    h.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, "/status", nil))
    fmt.Print(rec.Code, " ", rec.Body.String())
}
`,
  },
  {
    id: 'servemux',
    label: 'Go 1.22+ ServeMux',
    code: `package main

import (
    "fmt"
    "net/http"
    "net/http/httptest"
)

func main() {
    mux := http.NewServeMux()
    mux.HandleFunc("GET /guilds/{name}", func(w http.ResponseWriter, r *http.Request) {
        fmt.Fprintf(w, "Welcome to %s!", r.PathValue("name"))
    })

    rec := httptest.NewRecorder()
    mux.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, "/guilds/Gopheria", nil))
    fmt.Println(rec.Body.String())
}
`,
  },
];
