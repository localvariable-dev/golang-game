import type { Badge, Chapter, PlayerProgress, RankTier } from '../types';

export const CHAPTERS: Chapter[] = [
  {
    id: 'hello-gopheria',
    number: 1,
    title: 'Hello, Gopheria',
    regionName: 'The Emerald Meadow',
    subtitle: 'Master packages, printing, variables, and Go’s clean type system.',
    accentColor: '#34D399',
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
    title: 'The Function Sanctum',
    regionName: 'Astral Tower',
    subtitle: 'Wield multiple return values, variadic parameters, pointers, and methods.',
    accentColor: '#A78BFA',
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
        id: 'go-4-3',
        chapterId: 'function-sanctum',
        number: '4.3',
        title: 'The Memory Crystal',
        xp: 40,
        lore: 'Go passes arguments by value (copies). To heal a hero’s real HP, you need a pointer to their memory address!',
        concept:
          'Use `&x` to get a pointer to `x` (`*int`), and `*p` inside the function to dereference and modify the original value.',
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
        chapterId: 'function-sanctum',
        number: '4.4',
        title: 'Boss: Guild Methods',
        xp: 50,
        isBoss: true,
        lore: 'Bind behavior directly to your Hero struct with a pointer receiver method.',
        concept:
          'A **method** is a function with a special receiver argument between `func` and the method name: `func (g *Gopher) LevelUp()`.',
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
    id: 'concurrency-spire',
    number: 5,
    title: 'The Concurrency Spire',
    regionName: 'Cloudspire Peak',
    subtitle: 'Unleash Go’s superpower: lightweight goroutines, channels, and select.',
    accentColor: '#00ADD8',
    exercises: [
      {
        id: 'go-5-1',
        chapterId: 'concurrency-spire',
        number: '5.1',
        title: 'Shadow Clones',
        xp: 40,
        lore: 'At the peak of Cloudspire, you learn to split your spirit into lightweight goroutines.',
        concept:
          'Prefix any function call with `go` to run it concurrently in a goroutine. Use `sync.WaitGroup` so `main()` waits for goroutines to finish before exiting.',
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
        id: 'go-5-2',
        chapterId: 'concurrency-spire',
        number: '5.2',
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
        chapterId: 'concurrency-spire',
        number: '5.3',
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
        chapterId: 'concurrency-spire',
        number: '5.4',
        title: 'Final Boss: The Select Oracle',
        xp: 75,
        isBoss: true,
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
    ],
  },
  {
    id: 'effective-idioms',
    number: 6,
    title: 'Effective Go: Idioms',
    regionName: 'The Gofmt Scriptorium',
    subtitle: 'Write idiomatic Go: MixedCaps naming, defer LIFO stacks, new vs make, and panic recovery.',
    accentColor: '#F472B6',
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
    id: 'interfaces-embedding',
    number: 7,
    title: 'Interfaces & Embedding',
    regionName: 'The Trait Pavilion',
    subtitle: 'Master Go’s implicit interfaces, type switches, struct embedding, and error values.',
    accentColor: '#FB923C',
    exercises: [
      {
        id: 'go-7-1',
        chapterId: 'interfaces-embedding',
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
        id: 'go-7-2',
        chapterId: 'interfaces-embedding',
        number: '7.2',
        title: 'Type Switches',
        xp: 45,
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
      {
        id: 'go-7-3',
        chapterId: 'interfaces-embedding',
        number: '7.3',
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
        chapterId: 'interfaces-embedding',
        number: '7.4',
        title: 'Boss: Custom Error Values',
        xp: 65,
        isBoss: true,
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
    ],
  },
  {
    id: 'modern-generics',
    number: 8,
    title: 'Modern Go & Generics',
    regionName: 'Type-Safe Observatory',
    subtitle: 'Write reusable generic functions, type constraints, Stringers, and concurrent fan-out.',
    accentColor: '#2DD4BF',
    exercises: [
      {
        id: 'go-8-1',
        chapterId: 'modern-generics',
        number: '8.1',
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
        number: '8.2',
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
        id: 'go-8-3',
        chapterId: 'modern-generics',
        number: '8.3',
        title: 'The Stringer Interface',
        xp: 50,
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
        id: 'go-8-4',
        chapterId: 'modern-generics',
        number: '8.4',
        title: 'Final Boss: Concurrent Fan-Out',
        xp: 80,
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
];

export const ALL_EXERCISES = CHAPTERS.flatMap((c) => c.exercises);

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
    isUnlocked: (p: PlayerProgress) =>
      CHAPTERS[0].exercises.every((e) => p.completedIds.includes(e.id)),
  },
  {
    id: 'citadel-guardian',
    title: 'Control Master',
    description: 'Complete all 4 quests in Chapter 2: The Control Citadel.',
    icon: 'shield',
    color: '#38BDF8',
    isUnlocked: (p: PlayerProgress) =>
      CHAPTERS[1].exercises.every((e) => p.completedIds.includes(e.id)),
  },
  {
    id: 'data-smith',
    title: 'Data Smith',
    description: 'Complete all 4 quests in Chapter 3: The Data Forge.',
    icon: 'anvil',
    color: '#F59E0B',
    isUnlocked: (p: PlayerProgress) =>
      CHAPTERS[2].exercises.every((e) => p.completedIds.includes(e.id)),
  },
  {
    id: 'pointer-wizard',
    title: 'Pointer Wizard',
    description: 'Complete all 4 quests in Chapter 4: The Function Sanctum.',
    icon: 'wand',
    color: '#A78BFA',
    isUnlocked: (p: PlayerProgress) =>
      CHAPTERS[3].exercises.every((e) => p.completedIds.includes(e.id)),
  },
  {
    id: 'concurrency-commander',
    title: 'Concurrency Commander',
    description: 'Conquer goroutines, channels, and select in Chapter 5.',
    icon: 'bolt',
    color: '#00ADD8',
    isUnlocked: (p: PlayerProgress) =>
      CHAPTERS[4].exercises.every((e) => p.completedIds.includes(e.id)),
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
    id: 'idiom-scribe',
    title: 'Idiom Scribe',
    description: 'Complete Chapter 6: Effective Go Idioms & Lifecycle.',
    icon: 'scroll',
    color: '#F472B6',
    isUnlocked: (p: PlayerProgress) =>
      CHAPTERS[5].exercises.every((e) => p.completedIds.includes(e.id)),
  },
  {
    id: 'interface-architect',
    title: 'Interface Architect',
    description: 'Master implicit interfaces, embedding, and errors in Chapter 7.',
    icon: 'layers',
    color: '#FB923C',
    isUnlocked: (p: PlayerProgress) =>
      CHAPTERS[6].exercises.every((e) => p.completedIds.includes(e.id)),
  },
  {
    id: 'generic-sage',
    title: 'Generic Sage',
    description: 'Complete Chapter 8: Modern Go & Generics.',
    icon: 'prism',
    color: '#2DD4BF',
    isUnlocked: (p: PlayerProgress) =>
      CHAPTERS[7].exercises.every((e) => p.completedIds.includes(e.id)),
  },
  {
    id: 'grand-gopher',
    title: 'Grandmaster of Go',
    description: 'Complete every single quest across all 8 regions of Gopheria.',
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
    fmt.Println("Welcome to the Codédex Go Sandbox!")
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
];
