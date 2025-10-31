export const goContent = {
  chapters: [
    {
      id: 1,
      title: 'Introduction to Go',
      icon: '🚀',
      description: 'Start your Go journey! Learn what Go is, why it matters, and set up your first project.',
      lessons: [
        {
          id: 'intro-1',
          title: 'What is Go?',
          content: `Go (Golang) is a modern programming language created at Google in 2009. It's designed to be simple, fast, and efficient - perfect for beginners!

**Why Learn Go?**
• Simple and easy to learn
• Great for building web servers and APIs
• Excellent concurrency support
• Used by Google, Docker, Kubernetes
• Growing job market demand`,
          codeExample: {
            code: `// Your first Go program!
package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
}`,
            explanation: 'Every Go program starts with a package declaration. The main package is special - it tells Go this is an executable program, not a library.'
          }
        },
        {
          id: 'intro-2',
          title: 'Setting Up',
          content: `Let's get your Go development environment ready!

**Installation Steps:**
1. Download Go from https://golang.org/
2. Install the Go compiler
3. Verify with: \`go version\`
4. Choose an editor (VS Code recommended)`,
          codeExample: {
            code: `// Create a new project
$ mkdir my-go-project
$ cd my-go-project
$ go mod init my-go-project

// This creates a go.mod file
// that tracks your project dependencies`,
            explanation: 'Go modules help organize your code and manage dependencies. Think of it like a package.json in Node.js!'
          }
        },
        {
          id: 'intro-3',
          title: 'Running Go Code',
          content: `There are two ways to run Go code:

**1. Compile and Run:**
\`go build\` creates an executable file

**2. Run Directly:**
\`go run\` compiles and runs in one step

For learning, we'll use \`go run\` - it's faster!`,
          codeExample: {
            code: `// Save this as hello.go
package main

import "fmt"

func main() {
    fmt.Println("Welcome to Go!")
}

// Run it:
$ go run hello.go
// Output: Welcome to Go!`,
            explanation: 'The go run command is perfect for quick testing. It compiles your code in memory and runs it immediately!'
          }
        }
      ]
    },
    {
      id: 2,
      title: 'Data Types & Variables',
      icon: '📦',
      description: 'Master the building blocks of Go - learn about numbers, strings, booleans, and how to store data.',
      lessons: [
        {
          id: 'data-1',
          title: 'Variables',
          content: `Variables are containers for storing data. In Go, there are several ways to declare them!

**Three Ways to Declare:**
1. \`var name string\` - explicit type
2. \`var name = "value"\` - type inference
3. \`name := "value"\` - short declaration (most common)`,
          codeExample: {
            code: `package main

import "fmt"

func main() {
    // Method 1: Explicit type
    var name string
    name = "Alice"
    
    // Method 2: Type inference
    var age = 25
    
    // Method 3: Short declaration
    city := "New York"
    
    fmt.Println(name, age, city)
}`,
            explanation: 'The := operator is Go\'s shortcut! It declares and assigns in one line. You\'ll use this most often.'
          }
        },
        {
          id: 'data-2',
          title: 'Number Types',
          content: `Go has different number types for different needs:

**Integers:**
• \`int\` - whole numbers (most common)
• \`int8, int16, int32, int64\` - specific sizes

**Floating Point:**
• \`float32, float64\` - decimal numbers`,
          codeExample: {
            code: `package main

import "fmt"

func main() {
    // Integers
    age := 25
    count := 100
    
    // Decimals
    price := 19.99
    temperature := -3.5
    
    // Math operations
    total := price * float64(count)
    
    fmt.Println("Age:", age)
    fmt.Println("Total:", total)
}`,
            explanation: 'Notice float64(count)? That\'s type conversion! Go requires explicit conversion between number types for safety.'
          }
        },
        {
          id: 'data-3',
          title: 'Strings & Booleans',
          content: `**Strings** store text and must use double quotes.
**Booleans** are true/false values.

**String Operations:**
• \`len(s)\` - get length
• \`s[0]\` - access character
• \`+\` - concatenate strings`,
          codeExample: {
            code: `package main

import "fmt"

func main() {
    // Strings
    firstName := "Go"
    lastName := "Lang"
    fullName := firstName + " " + lastName
    
    fmt.Println(fullName)        // Go Lang
    fmt.Println(len(fullName))   // 7
    
    // Booleans
    isLearning := true
    isExpert := false
    
    fmt.Println("Learning?", isLearning)
}`,
            explanation: 'Strings in Go are immutable - once created, they can\'t be changed. You create new strings instead!'
          }
        },
        {
          id: 'data-4',
          title: 'Constants',
          content: `Constants are variables that never change. Use them for fixed values!

**Why use constants?**
• Makes code safer
• Shows intent clearly
• Better performance`,
          codeExample: {
            code: `package main

import "fmt"

func main() {
    // Constants
    const Pi = 3.14159
    const AppName = "Go Learning"
    const MaxUsers = 100
    
    // You can't change constants!
    // Pi = 3.14  // This would error!
    
    radius := 5.0
    area := Pi * radius * radius
    
    fmt.Println("Area:", area)
}`,
            explanation: 'Use const for values that should never change, like pi, configuration values, or limits!'
          }
        }
      ]
    },
    {
      id: 3,
      title: 'Operators & Expressions',
      icon: '🔢',
      description: 'Do math, compare values, and make logical decisions with operators.',
      lessons: [
        {
          id: 'ops-1',
          title: 'Math Operators',
          content: `Go supports all basic math operations:

• \`+\` Addition
• \`-\` Subtraction
• \`*\` Multiplication
• \`/\` Division
• \`%\` Remainder (modulo)`,
          codeExample: {
            code: `package main

import "fmt"

func main() {
    a := 10
    b := 3
    
    fmt.Println("Add:", a + b)      // 13
    fmt.Println("Subtract:", a - b) // 7
    fmt.Println("Multiply:", a * b) // 30
    fmt.Println("Divide:", a / b)   // 3
    fmt.Println("Remainder:", a % b)// 1
    
    // Increment/Decrement
    a++  // a = a + 1
    b--  // b = b - 1
    fmt.Println("After:", a, b)    // 11, 2
}`,
            explanation: 'The % operator gives you the remainder. It\'s super useful for checking if numbers are even/odd!'
          }
        },
        {
          id: 'ops-2',
          title: 'Comparison Operators',
          content: `Compare values and get true/false results:

• \`==\` Equal to
• \`!=\` Not equal to
• \`>\` Greater than
• \`<\` Less than
• \`>=\` Greater or equal
• \`<=\` Less or equal`,
          codeExample: {
            code: `package main

import "fmt"

func main() {
    age := 20
    minAge := 18
    
    canVote := age >= minAge
    isTeenager := age >= 13 && age <= 19
    
    fmt.Println("Can vote?", canVote)        // true
    fmt.Println("Is teenager?", isTeenager)  // false
    
    // String comparison
    name1 := "Alice"
    name2 := "Bob"
    
    fmt.Println("Same name?", name1 == name2) // false
}`,
            explanation: 'Comparison operators always return boolean values (true or false). Perfect for making decisions!'
          }
        },
        {
          id: 'ops-3',
          title: 'Logical Operators',
          content: `Combine multiple conditions:

• \`&&\` AND - both must be true
• \`||\` OR - at least one must be true
• \`!\` NOT - flips true/false`,
          codeExample: {
            code: `package main

import "fmt"

func main() {
    age := 25
    hasLicense := true
    
    // AND: both conditions must be true
    canDrive := age >= 18 && hasLicense
    fmt.Println("Can drive?", canDrive) // true
    
    // OR: at least one must be true
    isStudent := false
    isSenior := false
    getsDiscount := isStudent || isSenior
    fmt.Println("Gets discount?", getsDiscount) // false
    
    // NOT: flips the value
    isNotStudent := !isStudent
    fmt.Println("Not a student?", isNotStudent) // true
}`,
            explanation: 'Think of && as "both must be true" and || as "either can be true". The ! operator flips the value!'
          }
        }
      ]
    },
    {
      id: 4,
      title: 'Control Flow',
      icon: '🔀',
      description: 'Make decisions and repeat actions with if statements, loops, and switch cases.',
      lessons: [
        {
          id: 'control-1',
          title: 'If Statements',
          content: `Make decisions in your code!

**Syntax:**
\`\`\`
if condition {
    // code runs if true
} else {
    // code runs if false
}\`\`\``,
          codeExample: {
            code: `package main

import "fmt"

func main() {
    age := 20
    
    if age >= 18 {
        fmt.Println("You're an adult!")
    } else {
        fmt.Println("You're a minor")
    }
    
    // Multiple conditions
    score := 85
    
    if score >= 90 {
        fmt.Println("Grade: A")
    } else if score >= 80 {
        fmt.Println("Grade: B")
    } else if score >= 70 {
        fmt.Println("Grade: C")
    } else {
        fmt.Println("Grade: F")
    }
}`,
            explanation: 'If statements let your code make decisions! The condition must be a boolean (true/false).'
          }
        },
        {
          id: 'control-2',
          title: 'For Loops',
          content: `Repeat code multiple times!

**Three styles:**
1. Classic: \`for i := 0; i < 10; i++\`
2. While-style: \`for condition\`
3. Infinite: \`for\` (use with break)`,
          codeExample: {
            code: `package main

import "fmt"

func main() {
    // Classic for loop
    for i := 1; i <= 5; i++ {
        fmt.Println("Count:", i)
    }
    
    // While-style loop
    count := 0
    for count < 3 {
        fmt.Println("Count:", count)
        count++
    }
    
    // Loop with break
    for i := 0; i < 10; i++ {
        if i == 5 {
            break  // Exit loop
        }
        fmt.Println(i)
    }
}`,
            explanation: 'For is Go\'s only loop keyword! But it\'s flexible enough to handle all looping needs.'
          }
        },
        {
          id: 'control-3',
          title: 'Switch Statements',
          content: `Cleaner than many if-else statements!

**Benefits:**
• More readable
• No break needed
• Can switch on any type`,
          codeExample: {
            code: `package main

import "fmt"

func main() {
    day := "Monday"
    
    switch day {
    case "Monday":
        fmt.Println("Start of work week")
    case "Friday":
        fmt.Println("Almost weekend!")
    case "Saturday", "Sunday":
        fmt.Println("Weekend!")
    default:
        fmt.Println("Midweek day")
    }
    
    // Switch without condition
    age := 25
    switch {
    case age < 18:
        fmt.Println("Minor")
    case age >= 18 && age < 65:
        fmt.Println("Adult")
    default:
        fmt.Println("Senior")
    }
}`,
            explanation: 'Switch is perfect when checking one value against many options. Unlike other languages, Go doesn\'t need break!'
          }
        }
      ]
    },
    {
      id: 5,
      title: 'Functions',
      icon: '⚡',
      description: 'Create reusable code blocks, accept parameters, and return values.',
      lessons: [
        {
          id: 'func-1',
          title: 'Basic Functions',
          content: `Functions organize code into reusable blocks!

**Syntax:**
\`\`\`
func name(parameters) returnType {
    // code
    return value
}\`\`\``,
          codeExample: {
            code: `package main

import "fmt"

// Simple function
func greet() {
    fmt.Println("Hello!")
}

// Function with parameters
func greetPerson(name string) {
    fmt.Println("Hello,", name)
}

// Function with return value
func add(a int, b int) int {
    return a + b
}

func main() {
    greet()
    greetPerson("Alice")
    
    result := add(5, 3)
    fmt.Println("Sum:", result)
}`,
            explanation: 'Functions help you avoid repeating code. Write it once, use it many times!'
          }
        },
        {
          id: 'func-2',
          title: 'Multiple Return Values',
          content: `Go functions can return multiple values - super useful!

**Common pattern:**
Return result and error together`,
          codeExample: {
            code: `package main

import (
    "fmt"
    "errors"
)

// Return multiple values
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("cannot divide by zero")
    }
    return a / b, nil
}

func getFullName() (string, string) {
    return "John", "Doe"
}

func main() {
    // Handle both return values
    result, err := divide(10, 2)
    if err != nil {
        fmt.Println("Error:", err)
    } else {
        fmt.Println("Result:", result)
    }
    
    firstName, lastName := getFullName()
    fmt.Println(firstName, lastName)
}`,
            explanation: 'Multiple returns are perfect for error handling! Return the result and any error that occurred.'
          }
        },
        {
          id: 'func-3',
          title: 'Variadic Functions',
          content: `Accept unlimited parameters of the same type!

**Use case:**
Functions like sum, average, concatenate`,
          codeExample: {
            code: `package main

import "fmt"

// Variadic function (unlimited parameters)
func sum(numbers ...int) int {
    total := 0
    for _, num := range numbers {
        total += num
    }
    return total
}

func printNames(greeting string, names ...string) {
    for _, name := range names {
        fmt.Printf("%s, %s!\\n", greeting, name)
    }
}

func main() {
    // Call with any number of arguments
    fmt.Println(sum(1, 2, 3))           // 6
    fmt.Println(sum(1, 2, 3, 4, 5))     // 15
    
    printNames("Hello", "Alice", "Bob", "Charlie")
}`,
            explanation: 'The ...Type syntax means "zero or more of this type". Inside the function, it becomes a slice!'
          }
        }
      ]
    },
    {
      id: 6,
      title: 'Arrays & Slices',
      icon: '📚',
      description: 'Store and manage collections of data efficiently.',
      lessons: [
        {
          id: 'array-1',
          title: 'Arrays',
          content: `Arrays store fixed-size collections of the same type.

**Key points:**
• Fixed size (can't grow)
• Zero-indexed
• Fast access by index`,
          codeExample: {
            code: `package main

import "fmt"

func main() {
    // Declare array
    var numbers [5]int
    numbers[0] = 10
    numbers[1] = 20
    
    fmt.Println(numbers) // [10 20 0 0 0]
    
    // Declare with values
    fruits := [3]string{"Apple", "Banana", "Orange"}
    fmt.Println(fruits)
    
    // Array length
    fmt.Println("Length:", len(fruits))
    
    // Access elements
    fmt.Println("First:", fruits[0])
    fmt.Println("Last:", fruits[len(fruits)-1])
}`,
            explanation: 'Arrays are great when you know the exact size. The [5]int means "array of exactly 5 integers".'
          }
        },
        {
          id: 'array-2',
          title: 'Slices',
          content: `Slices are dynamic arrays - they can grow!

**Why use slices?**
• Flexible size
• Most common in Go
• Built-in append function`,
          codeExample: {
            code: `package main

import "fmt"

func main() {
    // Create slice
    numbers := []int{1, 2, 3}
    fmt.Println(numbers)
    
    // Append elements
    numbers = append(numbers, 4, 5)
    fmt.Println(numbers) // [1 2 3 4 5]
    
    // Make a slice with capacity
    fruits := make([]string, 0, 5)
    fruits = append(fruits, "Apple")
    fruits = append(fruits, "Banana")
    
    fmt.Println("Fruits:", fruits)
    fmt.Println("Length:", len(fruits))
    fmt.Println("Capacity:", cap(fruits))
}`,
            explanation: 'Slices are way more flexible than arrays! They\'re what you\'ll use 95% of the time.'
          }
        },
        {
          id: 'array-3',
          title: 'Slice Operations',
          content: `Common operations on slices:

• Slicing: \`slice[start:end]\`
• Iterating: \`range\`
• Copying: \`copy()\``,
          codeExample: {
            code: `package main

import "fmt"

func main() {
    numbers := []int{0, 1, 2, 3, 4, 5}
    
    // Slicing
    fmt.Println(numbers[1:4])  // [1 2 3]
    fmt.Println(numbers[:3])   // [0 1 2]
    fmt.Println(numbers[3:])   // [3 4 5]
    
    // Iterate with range
    for i, num := range numbers {
        fmt.Printf("Index %d: %d\\n", i, num)
    }
    
    // Copy slice
    copied := make([]int, len(numbers))
    copy(copied, numbers)
    copied[0] = 99
    
    fmt.Println("Original:", numbers)
    fmt.Println("Copied:", copied)
}`,
            explanation: 'Range is perfect for iterating! It gives you both the index and value. Use _ if you don\'t need one.'
          }
        }
      ]
    },
    {
      id: 7,
      title: 'Maps',
      icon: '🗺️',
      description: 'Store key-value pairs for fast lookups and flexible data structures.',
      lessons: [
        {
          id: 'map-1',
          title: 'Introduction to Maps',
          content: `Maps store key-value pairs (like dictionaries in Python).

**When to use:**
• Need fast lookups
• Store settings/config
• Count occurrences`,
          codeExample: {
            code: `package main

import "fmt"

func main() {
    // Create map
    ages := make(map[string]int)
    ages["Alice"] = 25
    ages["Bob"] = 30
    
    fmt.Println(ages) // map[Alice:25 Bob:30]
    
    // Declare with values
    scores := map[string]int{
        "Math":    95,
        "Science": 88,
        "History": 92,
    }
    
    fmt.Println("Math score:", scores["Math"])
    
    // Check if key exists
    score, exists := scores["English"]
    if exists {
        fmt.Println("English:", score)
    } else {
        fmt.Println("English: not found")
    }
}`,
            explanation: 'Maps are super fast for lookups! Use them when you need to find values by a unique key.'
          }
        },
        {
          id: 'map-2',
          title: 'Map Operations',
          content: `Common map operations:

• Add: \`map[key] = value\`
• Delete: \`delete(map, key)\`
• Check: \`value, ok := map[key]\`
• Iterate: \`range\``,
          codeExample: {
            code: `package main

import "fmt"

func main() {
    users := map[string]string{
        "admin": "password123",
        "user1": "pass456",
    }
    
    // Add new entry
    users["user2"] = "newpass"
    
    // Delete entry
    delete(users, "user1")
    
    // Iterate over map
    for username, password := range users {
        fmt.Printf("%s: %s\\n", username, password)
    }
    
    // Safe lookup
    if password, exists := users["admin"]; exists {
        fmt.Println("Admin password:", password)
    }
}`,
            explanation: 'Always check if a key exists before using its value! The second return value tells you if the key was found.'
          }
        }
      ]
    },
    {
      id: 8,
      title: 'Structs',
      icon: '🏗️',
      description: 'Create custom types to model real-world objects and organize data.',
      lessons: [
        {
          id: 'struct-1',
          title: 'Defining Structs',
          content: `Structs group related data together.

**Use cases:**
• Model real objects (Person, Product)
• API responses
• Configuration`,
          codeExample: {
            code: `package main

import "fmt"

// Define a struct
type Person struct {
    Name    string
    Age     int
    Email   string
    IsAdmin bool
}

func main() {
    // Create struct instance
    person1 := Person{
        Name:    "Alice",
        Age:     25,
        Email:   "alice@example.com",
        IsAdmin: false,
    }
    
    fmt.Println(person1)
    fmt.Println("Name:", person1.Name)
    
    // Short way
    person2 := Person{"Bob", 30, "bob@example.com", true}
    fmt.Println(person2)
}`,
            explanation: 'Structs are like blueprints! They define what data an object should have.'
          }
        },
        {
          id: 'struct-2',
          title: 'Methods',
          content: `Add functions to your structs!

**Syntax:**
\`\`\`
func (receiver Type) methodName() {
    // method body
}\`\`\``,
          codeExample: {
            code: `package main

import "fmt"

type Rectangle struct {
    Width  float64
    Height float64
}

// Method on Rectangle
func (r Rectangle) Area() float64 {
    return r.Width * r.Height
}

func (r Rectangle) Perimeter() float64 {
    return 2 * (r.Width + r.Height)
}

// Method that modifies (pointer receiver)
func (r *Rectangle) Scale(factor float64) {
    r.Width *= factor
    r.Height *= factor
}

func main() {
    rect := Rectangle{Width: 10, Height: 5}
    
    fmt.Println("Area:", rect.Area())
    fmt.Println("Perimeter:", rect.Perimeter())
    
    rect.Scale(2)
    fmt.Println("After scaling:", rect)
}`,
            explanation: 'Methods are functions attached to structs. Use pointer receivers (*Type) when you want to modify the struct!'
          }
        }
      ]
    },
    {
      id: 9,
      title: 'Error Handling',
      icon: '⚠️',
      description: 'Handle errors gracefully and write robust Go programs.',
      lessons: [
        {
          id: 'error-1',
          title: 'The Error Type',
          content: `Go doesn't have try-catch. Instead, functions return errors!

**Pattern:**
Return (result, error)`,
          codeExample: {
            code: `package main

import (
    "errors"
    "fmt"
)

func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("division by zero")
    }
    return a / b, nil
}

func main() {
    // Always check errors!
    result, err := divide(10, 2)
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    fmt.Println("Result:", result)
    
    // This will error
    result, err = divide(10, 0)
    if err != nil {
        fmt.Println("Error:", err)
    }
}`,
            explanation: 'Always check if err != nil after calling a function that returns an error. It\'s the Go way!'
          }
        },
        {
          id: 'error-2',
          title: 'Custom Errors',
          content: `Create your own error types for better error handling!

**Benefits:**
• More descriptive
• Can add context
• Type-specific handling`,
          codeExample: {
            code: `package main

import "fmt"

// Custom error type
type ValidationError struct {
    Field   string
    Message string
}

func (e *ValidationError) Error() string {
    return fmt.Sprintf("%s: %s", e.Field, e.Message)
}

func validateAge(age int) error {
    if age < 0 {
        return &ValidationError{
            Field:   "age",
            Message: "cannot be negative",
        }
    }
    if age > 150 {
        return &ValidationError{
            Field:   "age",
            Message: "unrealistic value",
        }
    }
    return nil
}

func main() {
    if err := validateAge(-5); err != nil {
        fmt.Println("Validation error:", err)
    }
}`,
            explanation: 'Custom errors let you add more information about what went wrong. Very useful for validation!'
          }
        }
      ]
    },
    {
      id: 10,
      title: 'Next Steps',
      icon: '🎓',
      description: 'You\'ve learned the basics! Here\'s what to explore next.',
      lessons: [
        {
          id: 'next-1',
          title: 'Continue Learning',
          content: `**Advanced Topics to Explore:**

1. **Goroutines & Concurrency**
   - Write concurrent programs
   - Handle multiple tasks at once

2. **Packages & Modules**
   - Organize large projects
   - Use third-party libraries

3. **Testing**
   - Write unit tests
   - Table-driven tests

4. **Web Development**
   - Build REST APIs
   - Handle HTTP requests

5. **Database**
   - Connect to SQL databases
   - Use ORMs

**Resources:**
• Official Go Tour: tour.golang.org
• Go by Example: gobyexample.com
• Effective Go: golang.org/doc/effective_go`,
          codeExample: {
            code: `// Simple HTTP server example
package main

import (
    "fmt"
    "net/http"
)

func handler(w http.ResponseWriter, r *http.Request) {
    fmt.Fprintf(w, "Hello, Go Web!")
}

func main() {
    http.HandleFunc("/", handler)
    fmt.Println("Server starting on :8080")
    http.ListenAndServe(":8080", nil)
}`,
            explanation: 'This is a taste of what\'s next! Go makes it easy to build web servers and APIs.'
          }
        }
      ]
    }
  ]
};