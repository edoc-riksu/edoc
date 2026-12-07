
export const APPROACH = {
  python: {
    name: "Python",
    course: ["Setting course for Python…", "Sensors show rocks ahead.", "Brace for the approach."],
    encounters: [
      {
        id: "py-001",
        title: "Sum of Two Integers",
        blurb:
          "Read two integers from standard input and print their sum.",
        concept: {
          id: "input-output",
          name: "input/output",
          note: "Read input, process values, and print the result."
        },
        rock: 0,
        starterCode:
          "# Read two integers separated by a space.\n# Print their sum.\n\n# Write your code here\n",
        example: "Input: 2 3 → Output: 5",
        constraints: [
          "Read both integers from one line",
          "Print the sum, not just calculate it"
        ],
        tests: [
          {
            description: "Input 2 3 should produce 5",
            input: "2 3",
            expectedOutput: "5"
          },
          {
            description: "Input 10 -4 should produce 6",
            input: "10 -4",
            expectedOutput: "6"
          }
        ],
        hints: [
          "Read a line using input().",
          "Use map(int, input().split()) to parse both numbers.",
          "a, b = map(int, input().split()); print(a + b)"
        ],
        explanation:
          "Read the two values as integers, add them, and print the result.",
        solution:
          "a, b = map(int, input().split())\nprint(a + b)"
      },
      {
        id: "py-002",
        title: "Print Numbers 1 to N",
        blurb:
          "Read a positive integer N and print every integer from 1 through N on its own line.",
        concept: {
          id: "loops",
          name: "loops",
          note: "Repeat an action for a sequence of values."
        },
        rock: 1,
        starterCode:
          "# Read a positive integer N.\n# Print numbers from 1 through N.\n\n# Write your code here\n",
        example: "Input: 3 → Output: 1, 2, 3 (each on a new line)",
        constraints: [
          "Include N itself",
          "Print each number on a separate line"
        ],
        tests: [
          {
            description: "Input 3 should print 1 through 3",
            input: "3",
            expectedOutput: "1\n2\n3"
          },
          {
            description: "Input 1 should print 1",
            input: "1",
            expectedOutput: "1"
          }
        ],
        hints: [
          "Use a loop to count from 1 to N.",
          "Python's range excludes its ending value.",
          "for i in range(1, int(input()) + 1): print(i)"
        ],
        explanation:
          "Use range(1, N + 1) to include N. Print each number inside the loop.",
        solution:
          "for i in range(1, int(input()) + 1):\n    print(i)"
      },
      {
        id: "py-003",
        title: "Even or Odd",
        blurb:
          "Read an integer and print Even if it is even, or Odd if it is odd.",
        concept: {
          id: "conditionals",
          name: "conditionals",
          note: "Choose an action based on a condition."
        },
        rock: 2,
        starterCode:
          "# Read an integer.\n# Print Even or Odd.\n\n# Write your code here\n",
        example: "Input: 4 → Output: Even",
        constraints: [
          "Handle positive, negative, and zero values",
          "Print exactly Even or Odd"
        ],
        tests: [
          {
            description: "Input 4 should produce Even",
            input: "4",
            expectedOutput: "Even"
          },
          {
            description: "Input 7 should produce Odd",
            input: "7",
            expectedOutput: "Odd"
          }
        ],
        hints: [
          "Check whether the number is divisible by 2.",
          "The modulo operator % gives the remainder.",
          "n = int(input()); print('Even' if n % 2 == 0 else 'Odd')"
        ],
        explanation:
          "An integer is even when n % 2 equals zero; otherwise, it is odd.",
        solution:
          "n = int(input())\nprint('Even' if n % 2 == 0 else 'Odd')"
      },
      {
        id: "py-004",
        title: "Sum of N Numbers",
        blurb:
          "Read a positive integer N, then read a second line with N integers separated by spaces. Print their sum.",
        concept: {
          id: "loops",
          name: "loops",
          note: "Repeat an action for a sequence of values."
        },
        rock: 3,
        starterCode:
          "# Read N, then read N integers from the next line.\n# Print their sum.\n\n# Write your code here\n",
        example: "Input: 3, then 1 2 3 → Output: 6",
        constraints: [
          "Read N first, then the N numbers on the next line",
          "Convert every value to an integer before summing"
        ],
        tests: [
          {
            description: "Input 3 then 1 2 3 should produce 6",
            input: "3\n1 2 3",
            expectedOutput: "6"
          },
          {
            description: "Input 1 then 10 should produce 10",
            input: "1\n10",
            expectedOutput: "10"
          }
        ],
        hints: [
          "Think about reading N first, then a separate line holding N numbers together.",
          "input().split() on the second line gives you a list of strings - convert each to int, then use sum() or a loop with a running total.",
          "n = int(input()); nums = map(int, input().split()); print(sum(nums))"
        ],
        explanation:
          "Read N, then read the second line and split it into N integers. Convert each to int and sum them.",
        solution:
          "n = int(input())\nnums = map(int, input().split())\nprint(sum(nums))"
      },
      {
        id: "py-005",
        title: "Largest of Three",
        blurb:
          "Given three integers on a single line of input, separated by spaces, print the largest of the three.",
        concept: {
          id: "conditionals",
          name: "conditionals",
          note: "Choose an action based on a condition."
        },
        rock: 4,
        starterCode:
          "# Read three integers from a single line of input, separated by spaces.\n# Print the largest one.\n\n# Write your code here\n",
        example: "Input: 3 7 5 → Output: 7",
        constraints: [
          "Read all three integers from one line",
          "Handle ties and negative numbers correctly"
        ],
        tests: [
          {
            description: "Input 3 7 5 should produce 7",
            input: "3 7 5",
            expectedOutput: "7"
          },
          {
            description: "Input 9 2 4 should produce 9",
            input: "9 2 4",
            expectedOutput: "9"
          }
        ],
        hints: [
          "Think about comparing the three numbers two at a time, or using a built-in that finds the biggest of several values.",
          "Python's max() function can take three arguments directly: max(a, b, c).",
          "a, b, c = map(int, input().split()); print(max(a, b, c))"
        ],
        explanation:
          "Read the three integers and use max() to find the largest, then print it.",
        solution:
          "a, b, c = map(int, input().split())\nprint(max(a, b, c))"
      },
      {
        id: "py-006",
        title: "Count Vowels",
        blurb:
          "Given a single line of lowercase text, print how many of its characters are vowels (a, e, i, o, u).",
        concept: {
          id: "loops",
          name: "loops",
          note: "Repeat an action for a sequence of values."
        },
        rock: 5,
        starterCode:
          "# Read a line of lowercase text.\n# Print how many of its characters are vowels (a, e, i, o, u).\n\n# Write your code here\n",
        example: "Input: hello world → Output: 3",
        constraints: [
          "Count every vowel occurrence, not just the distinct letters",
          "Treat a, e, i, o, u as the only vowels"
        ],
        tests: [
          {
            description: "Input hello world should produce 3",
            input: "hello world",
            expectedOutput: "3"
          },
          {
            description: "Input sky should produce 0",
            input: "sky",
            expectedOutput: "0"
          }
        ],
        hints: [
          "Think about checking each character of the line one at a time and keeping a running count.",
          "Loop over the string directly (for ch in line), and check whether each character is a, e, i, o, or u.",
          "line = input(); print(sum(1 for ch in line if ch in 'aeiou'))"
        ],
        explanation:
          "Loop over each character in the line and count how many are in the set a, e, i, o, u.",
        solution:
          "line = input()\nprint(sum(1 for ch in line if ch in 'aeiou'))"
      },
      {
        id: "py-007",
        title: "Fizz Buzz",
        blurb:
          "Given a positive integer N, print the numbers from 1 to N, one per line. For multiples of 3 print \"Fizz\", for multiples of 5 print \"Buzz\", and for multiples of both print \"FizzBuzz\".",
        concept: {
          id: "loops",
          name: "loops",
          note: "Repeat an action for a sequence of values."
        },
        rock: 6,
        starterCode:
          "# Read a positive integer N.\n# Print 1 to N, one per line, replacing multiples of 3 with \"Fizz\",\n# multiples of 5 with \"Buzz\", and multiples of both with \"FizzBuzz\".\n\n# Write your code here\n",
        example: "Input: 5 → Output: 1, 2, Fizz, 4, Buzz (each on a new line)",
        constraints: [
          "Check divisible by both 3 and 5 before checking either alone",
          "Print each result on its own line"
        ],
        tests: [
          {
            description: "Input 5 should print 1, 2, Fizz, 4, Buzz",
            input: "5",
            expectedOutput: "1\n2\nFizz\n4\nBuzz"
          },
          {
            description: "Input 15 should include FizzBuzz for 15",
            input: "15",
            expectedOutput: "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz"
          }
        ],
        hints: [
          "Think about checking \"both 3 and 5\" before checking either one alone.",
          "Check divisibility by 15 first (both 3 and 5), then 3, then 5, then fall back to the number itself - order matters.",
          "for i in range(1, int(input()) + 1):\n    if i % 15 == 0: print('FizzBuzz')\n    elif i % 3 == 0: print('Fizz')\n    elif i % 5 == 0: print('Buzz')\n    else: print(i)"
        ],
        explanation:
          "Loop from 1 to N. Check divisibility by 15 first, then 3, then 5, printing FizzBuzz, Fizz, or Buzz accordingly, and the number itself otherwise.",
        solution:
          "for i in range(1, int(input()) + 1):\n    if i % 15 == 0:\n        print('FizzBuzz')\n    elif i % 3 == 0:\n        print('Fizz')\n    elif i % 5 == 0:\n        print('Buzz')\n    else:\n        print(i)"
      },
      {
        id: "py-008",
        title: "Digit Sum",
        blurb:
          "Given a non-negative integer N, print the sum of its digits.",
        concept: {
          id: "arithmetic",
          name: "arithmetic",
          note: "Calculate with numbers using operators like + - * / and %."
        },
        rock: 7,
        starterCode:
          "# Read a non-negative integer N.\n# Print the sum of its digits.\n\n# Write your code here\n",
        example: "Input: 4096 → Output: 19",
        constraints: [
          "Use integer division and modulo, not /",
          "Handle 0 and single-digit numbers correctly"
        ],
        tests: [
          {
            description: "Input 123 should produce 6",
            input: "123",
            expectedOutput: "6"
          },
          {
            description: "Input 4096 should produce 19",
            input: "4096",
            expectedOutput: "19"
          }
        ],
        hints: [
          "Think about how to pull a number apart one digit at a time, and when to stop.",
          "In a while loop, n % 10 gives the last digit and n // 10 drops it. Add the last digit each time until n reaches 0. Reading the input as text and adding int() of each character works too.",
          "print(sum(int(d) for d in input().strip()))"
        ],
        explanation:
          "Take the last digit with n % 10 and remove it with n // 10, adding each digit to a running total until nothing is left — or treat the input as text and sum int() of each character.",
        solution:
          "line = input().strip()\nprint(sum(int(d) for d in line))"
      },
      {
        id: "py-009",
        title: "Largest in a List",
        blurb:
          "Read a positive integer N, then a second line with N integers separated by spaces. Print the largest of them.",
        concept: {
          id: "loops",
          name: "loops",
          note: "Repeat an action for a sequence of values."
        },
        rock: 8,
        starterCode:
          "# The first line is N, the count of numbers.\n# The second line holds N integers separated by spaces.\n# Print the largest one.\n\n# Write your code here\n",
        example: "Input: 3, then 4 9 2 → Output: 9",
        constraints: [
          "Read N first, then the N numbers on the next line",
          "Compare the values as numbers, not text"
        ],
        tests: [
          {
            description: "Input 3 then 4 9 2 should produce 9",
            input: "3\n4 9 2",
            expectedOutput: "9"
          },
          {
            description: "Input 5 then 10 3 7 10 1 should produce 10",
            input: "5\n10 3 7 10 1",
            expectedOutput: "10"
          }
        ],
        hints: [
          "Keep track of the biggest value you have seen so far as you look at each number in turn.",
          "Convert every value with int() first. Start your largest-so-far at the first number, not at 0 (that breaks when every number is negative), then loop over the rest and replace it whenever you see a bigger one.",
          "input()\nprint(max(map(int, input().split())))"
        ],
        explanation:
          "Read N, then read the second line and use max() to find the largest value among the N integers.",
        solution:
          "input()\nprint(max(map(int, input().split())))"
      },
      {
        id: "py-010",
        title: "Prime Check",
        blurb:
          "Given an integer N, print \"Prime\" if N is a prime number and \"Not prime\" otherwise.",
        concept: {
          id: "loops",
          name: "loops",
          note: "Repeat an action for a sequence of values."
        },
        rock: 9,
        starterCode:
          "# Read an integer N.\n# Print \"Prime\" if N is prime, otherwise \"Not prime\".\n\n# Write your code here\n",
        example: "Input: 7 → Output: Prime",
        constraints: [
          "1 is not prime, but 2 is",
          "Check divisors up to and including the square root of N"
        ],
        tests: [
          {
            description: "Input 7 should produce Prime",
            input: "7",
            expectedOutput: "Prime"
          },
          {
            description: "Input 9 should produce Not prime",
            input: "9",
            expectedOutput: "Not prime"
          }
        ],
        hints: [
          "Think about what makes a number not prime, and which of the smallest numbers are special cases.",
          "Numbers below 2 are not prime. Otherwise, loop d from 2 while d * d <= N: if N % d == 0 for any d, it is not prime. Testing d * d <= N (rather than stopping just below the square root) makes sure perfect squares are caught, and it is fast enough for large N.",
          "n = int(input()); print('Prime' if n > 1 and all(n % d for d in range(2, int(n ** 0.5) + 1)) else 'Not prime')"
        ],
        explanation:
          "A number is prime when it has no divisors other than 1 and itself. Check divisibility by every number from 2 up to and including its square root.",
        solution:
          "n = int(input())\nprint('Prime' if n > 1 and all(n % d for d in range(2, int(n ** 0.5) + 1)) else 'Not prime')"
      },
      {
        id: "py-012",
        title: "Reverse a Number",
        blurb:
          "Read one integer, which may be negative. Print its digits in reverse order, keeping the minus sign at the front if the number is negative.",
        concept: {
          id: "arithmetic",
          name: "arithmetic",
          note: "Calculate with numbers using operators like + - * / and %."
        },
        rock: 10,
        starterCode:
          "# Read one integer (it may be negative).\n# Print its digits in reverse order. Keep the minus sign at the front.\n\n# Write your code here\n",
        example: "Input: 123 → Output: 321",
        constraints: [
          "Keep the minus sign at the front of the answer, not the end",
          "Zeros at the end of the input disappear from the front of the output"
        ],
        tests: [
          {
            description: "Input 123 should produce 321",
            input: "123",
            expectedOutput: "321"
          },
          {
            description: "Input -450 should produce -54",
            input: "-450",
            expectedOutput: "-54"
          }
        ],
        hints: [
          "Deal with the minus sign separately from the digits: note whether the number is negative, then reverse only the number without its sign.",
          "Take digits off the end with % 10 and // 10, and build the answer with result = result * 10 + digit. Because you are building a number, zeros that end up at the front vanish by themselves. Put the minus sign back at the end.",
          "n = int(input())\nsign = -1 if n < 0 else 1\nn = abs(n)\nresult = 0\nwhile n > 0:\n    result = result * 10 + n % 10\n    n //= 10\nprint(sign * result)"
        ],
        explanation:
          "Pull digits off the end with n % 10 and n // 10, building the reversed number as you go with result = result * 10 + digit. Track the sign separately and multiply it back in at the end — building a number instead of text also makes trailing zeros vanish from the front on their own.",
        solution:
          "n = int(input())\nsign = -1 if n < 0 else 1\nn = abs(n)\nresult = 0\nwhile n > 0:\n    result = result * 10 + n % 10\n    n //= 10\nprint(sign * result)"
      },
      {
        id: "py-013",
        title: "Palindrome Check",
        blurb:
          "Read one word made of lowercase letters. Print Yes if it reads the same forwards and backwards, otherwise print No.",
        concept: {
          id: "conditionals",
          name: "conditionals",
          note: "Choose an action based on a condition."
        },
        rock: 11,
        starterCode:
          "# Read one word (lowercase letters only).\n# Print Yes if it is the same forwards and backwards, otherwise No.\n\n# Write your code here\n",
        example: "Input: level → Output: Yes",
        constraints: [
          "Every pair of letters, counting in from both ends, has to match",
          "A single-letter word counts as a palindrome"
        ],
        tests: [
          {
            description: "Input level should produce Yes",
            input: "level",
            expectedOutput: "Yes"
          },
          {
            description: "Input plane should produce No",
            input: "plane",
            expectedOutput: "No"
          }
        ],
        hints: [
          "Compare the word with itself from the other end: the first letter has to match the last, the second has to match the second from the end, and so on.",
          "Keep two positions, one at the front and one at the back, and move them towards each other in a loop. Stop when they meet or cross. If any pair of letters differs, the word is not a palindrome.",
          "word = input()\nleft = 0\nright = len(word) - 1\nsame = True\nwhile left < right:\n    if word[left] != word[right]:\n        same = False\n    left += 1\n    right -= 1\nprint(\"Yes\" if same else \"No\")"
        ],
        explanation:
          "Compare characters from both ends moving inward until they meet — checking only the first and last letter isn't enough, every pair has to match for the word to be a palindrome.",
        solution:
          "word = input()\nleft = 0\nright = len(word) - 1\nsame = True\nwhile left < right:\n    if word[left] != word[right]:\n        same = False\n    left += 1\n    right -= 1\nprint(\"Yes\" if same else \"No\")"
      },
      {
        id: "py-011",
        title: "Second Largest",
        blurb:
          "Read a positive integer N, then a second line with N integers. Print the largest value that is smaller than the maximum, or \"None\" if there isn't one.",
        concept: {
          id: "conditionals",
          name: "conditionals",
          note: "Choose an action based on a condition."
        },
        rock: 12,
        starterCode:
          "# The first line is N, the count of numbers.\n# The second line holds N integers separated by spaces.\n# Print the largest value that is smaller than the maximum,\n# or \"None\" if there isn't one.\n\n# Write your code here\n",
        example: "Input: 4, then 5 9 9 3 → Output: 5",
        constraints: [
          "Repeats of the largest value don't count as the second largest",
          "Print None when there's no second distinct value"
        ],
        tests: [
          {
            description: "Input 4 then 5 9 9 3 should produce 5",
            input: "4\n5 9 9 3",
            expectedOutput: "5"
          },
          {
            description: "Input 3 then 7 7 7 should produce None",
            input: "3\n7 7 7",
            expectedOutput: "None"
          }
        ],
        hints: [
          "Repeats of the largest value do not count as a second largest. Think about removing repeats first.",
          "Turn the numbers into a set to drop repeats, then sort it. If only one distinct value is left, the answer is None; otherwise it is the second value from the top.",
          "input()\nvalues = sorted(set(map(int, input().split())))\nprint(values[-2] if len(values) > 1 else 'None')"
        ],
        explanation:
          "Drop duplicate values with a set, sort what's left, and take the second-from-top value — or None if only one distinct value remains.",
        solution:
          "input()\nvalues = sorted(set(map(int, input().split())))\nprint(values[-2] if len(values) > 1 else 'None')"
      },
      {
        id: "py-018",
        title: "Count Divisors",
        blurb:
          "Read one positive integer N. Print how many positive whole numbers divide N exactly, with no remainder.",
        concept: {
          id: "loops",
          name: "loops",
          note: "Repeat an action for a sequence of values."
        },
        rock: 13,
        starterCode:
          "# Read one positive integer N.\n# Print how many positive whole numbers divide N with no remainder.\n\n# Write your code here\n",
        example: "Input: 12 → Output: 6",
        constraints: [
          "Count both 1 and N itself",
          "A perfect square's square-root divisor is still counted only once"
        ],
        tests: [
          {
            description: "Input 12 should produce 6",
            input: "12",
            expectedOutput: "6"
          },
          {
            description: "Input 7 should produce 2",
            input: "7",
            expectedOutput: "2"
          }
        ],
        hints: [
          "Think about which numbers could possibly divide N, and how you can test one candidate at a time.",
          "Loop through every candidate from 1 up to N itself, and count the ones that leave no remainder when they divide N. The % operator gives the remainder.",
          "n = int(input())\ncount = 0\nfor d in range(1, n + 1):\n    if n % d == 0:\n        count += 1\nprint(count)"
        ],
        explanation:
          "Count every whole number from 1 up to and including N that leaves no remainder when it divides N — a common slip is stopping the loop one short, which misses N itself.",
        solution:
          "n = int(input())\ncount = 0\nfor d in range(1, n + 1):\n    if n % d == 0:\n        count += 1\nprint(count)"
      },
      {
        id: "py-019",
        title: "Greatest Common Divisor",
        blurb:
          "Read two positive integers on one line, separated by a space. Print their greatest common divisor: the largest whole number that divides both of them exactly.",
        concept: {
          id: "loops",
          name: "loops",
          note: "Repeat an action for a sequence of values."
        },
        rock: 14,
        starterCode:
          "# Read two positive integers on one line, separated by a space.\n# Print the largest number that divides both exactly.\n\n# Write your code here\n",
        example: "Input: 12 18 → Output: 6",
        constraints: [
          "The answer divides both numbers exactly",
          "The smaller input is the answer only when it also divides the larger one"
        ],
        tests: [
          {
            description: "Input 12 18 should produce 6",
            input: "12 18",
            expectedOutput: "6"
          },
          {
            description: "Input 7 5 should produce 1",
            input: "7 5",
            expectedOutput: "1"
          }
        ],
        hints: [
          "Think about the numbers that divide both inputs with no remainder. The answer is the biggest of them.",
          "Start from the smaller of the two numbers and count down. The first number that divides both with no remainder is the answer.",
          "a, b = map(int, input().split())\nd = min(a, b)\nwhile a % d != 0 or b % d != 0:\n    d -= 1\nprint(d)"
        ],
        explanation:
          "Starting from the smaller input and counting down, the first candidate that divides both numbers exactly is their greatest common divisor.",
        solution:
          "a, b = map(int, input().split())\nd = min(a, b)\nwhile a % d != 0 or b % d != 0:\n    d -= 1\nprint(d)"
      },
      {
        id: "py-014",
        title: "Run-Length Encoding",
        blurb:
          "Given one line of lowercase letters, compress it by writing each run of the same letter in a row as the letter followed by how many times it repeats.",
        concept: {
          id: "loops",
          name: "loops",
          note: "Repeat an action for a sequence of values."
        },
        rock: 15,
        starterCode:
          "# Read one line of lowercase letters.\n# Print each run of repeated letters as the letter and its count,\n# e.g. aaabccdd -> a3b1c2d2.\n\n# Write your code here\n",
        example: "Input: aaabccdd → Output: a3b1c2d2",
        constraints: [
          "A letter that comes back later starts a new run",
          "Write out the final run after the last letter, not just the ones before it"
        ],
        tests: [
          {
            description: "Input aaabccdd should produce a3b1c2d2",
            input: "aaabccdd",
            expectedOutput: "a3b1c2d2"
          },
          {
            description: "Input abc should produce a1b1c1",
            input: "abc",
            expectedOutput: "a1b1c1"
          }
        ],
        hints: [
          "Walk through the text keeping track of the current letter and how many times it has repeated in a row.",
          "Loop over the letters with a counter. When the letter changes, write out the previous letter and its count, then start a new count. Write out the last run after the loop ends.",
          "s = input().strip()\nout, i = '', 0\nwhile i < len(s):\n    j = i\n    while j < len(s) and s[j] == s[i]:\n        j += 1\n    out += s[i] + str(j - i)\n    i = j\nprint(out)"
        ],
        explanation:
          "Count runs of the same letter in a row, not totals for the whole text — a letter that appears again later starts a brand new run, and the final run still needs writing out after the loop ends.",
        solution:
          "s = input().strip()\nout, i = '', 0\nwhile i < len(s):\n    j = i\n    while j < len(s) and s[j] == s[i]:\n        j += 1\n    out += s[i] + str(j - i)\n    i = j\nprint(out)"
      },
      {
        id: "py-015",
        title: "Longest Increasing Run",
        blurb:
          "The first line of input is a positive integer N. The second line holds N integers. Print the length of the longest unbroken run of numbers where each one is strictly bigger than the one before it.",
        concept: {
          id: "loops",
          name: "loops",
          note: "Repeat an action for a sequence of values."
        },
        rock: 16,
        starterCode:
          "# The first line is N, the count of numbers.\n# The second line holds N integers separated by spaces.\n# Print the length of the longest strictly increasing run of neighbours.\n\n# Write your code here\n",
        example: "Input: 5, then 1 2 5 3 4 → Output: 3",
        constraints: [
          "Two equal numbers in a row end a run",
          "A single number is a run of length 1"
        ],
        tests: [
          {
            description: "Input 5 then 1 2 5 3 4 should produce 3",
            input: "5\n1 2 5 3 4",
            expectedOutput: "3"
          },
          {
            description: "Input 4 then 7 7 7 7 should produce 1",
            input: "4\n7 7 7 7",
            expectedOutput: "1"
          }
        ],
        hints: [
          "Look at each number next to the one before it, and keep a running length of the current climb.",
          "Loop from the second number on. If it is bigger than the one before it, the current run grows by one; otherwise a new run starts at length 1. Keep the best length seen and update it after every number.",
          "input()\nv = list(map(int, input().split()))\nbest = cur = 1\nfor i in range(1, len(v)):\n    cur = cur + 1 if v[i] > v[i - 1] else 1\n    best = max(best, cur)\nprint(best)"
        ],
        explanation:
          "The run must be strictly increasing and unbroken — two equal numbers in a row end it — and the best length has to be updated after every number so a run that lasts to the end is still counted.",
        solution:
          "input()\nv = list(map(int, input().split()))\nbest = cur = 1\nfor i in range(1, len(v)):\n    cur = cur + 1 if v[i] > v[i - 1] else 1\n    best = max(best, cur)\nprint(best)"
      },
      {
        id: "py-016",
        title: "Balanced Brackets",
        blurb:
          "Given one line made only of the brackets ( ) [ ] { }, print \"Balanced\" if every opening bracket is closed by the matching kind of bracket in the right order, and \"Not balanced\" otherwise.",
        concept: {
          id: "conditionals",
          name: "conditionals",
          note: "Choose an action based on a condition."
        },
        rock: 17,
        starterCode:
          "# Read one line of brackets: ( ) [ ] { }\n# Print \"Balanced\" or \"Not balanced\".\n\n# Write your code here\n",
        example: "Input: ([]{}) → Output: Balanced",
        constraints: [
          "Each closing bracket must match the most recently opened one, of the same kind",
          "Nothing may be left open at the end"
        ],
        tests: [
          {
            description: "Input ([]{}) should produce Balanced",
            input: "([]{})",
            expectedOutput: "Balanced"
          },
          {
            description: "Input (] should produce Not balanced",
            input: "(]",
            expectedOutput: "Not balanced"
          }
        ],
        hints: [
          "Think about which opening bracket each closing bracket has to match, and in what order brackets close.",
          "Keep a list of the opening brackets that are not closed yet. For an opening bracket, append it. For a closing one, the list must not be empty and its last item must be the matching opener; then remove it. At the end the list must be empty.",
          "pairs = {')': '(', ']': '[', '}': '{'}\nstack = []\nok = True\nfor c in input().strip():\n    if c in '([{':\n        stack.append(c)\n    elif not stack or stack.pop() != pairs[c]:\n        ok = False\n        break\nprint('Balanced' if ok and not stack else 'Not balanced')"
        ],
        explanation:
          "Equal numbers of opening and closing brackets are not enough — each closing bracket must match the most recent still-open bracket of the same kind, and nothing may be left open at the end.",
        solution:
          "pairs = {')': '(', ']': '[', '}': '{'}\nstack = []\nok = True\nfor c in input().strip():\n    if c in '([{':\n        stack.append(c)\n    elif not stack or stack.pop() != pairs[c]:\n        ok = False\n        break\nprint('Balanced' if ok and not stack else 'Not balanced')"
      },
      {
        id: "py-017",
        title: "Prime Factors",
        blurb:
          "Given an integer N, print its prime factors from smallest to largest, separated by spaces, repeating a factor as many times as it divides N.",
        concept: {
          id: "arithmetic",
          name: "arithmetic",
          note: "Calculate with numbers using operators like + - * / and %."
        },
        rock: 18,
        starterCode:
          "# Read an integer N.\n# Print its prime factors in increasing order, separated by spaces,\n# e.g. 12 -> 2 2 3.\n\n# Write your code here\n",
        example: "Input: 12 → Output: 2 2 3",
        constraints: [
          "Repeat a factor as many times as it divides N",
          "Only try divisors up to the square root of what's left of N"
        ],
        tests: [
          {
            description: "Input 12 should produce 2 2 3",
            input: "12",
            expectedOutput: "2 2 3"
          },
          {
            description: "Input 7 should produce 7",
            input: "7",
            expectedOutput: "7"
          }
        ],
        hints: [
          "Try dividing by the smallest possible factor first, and keep dividing by it for as long as it goes in.",
          "Start d at 2. While d * d <= N: if N % d == 0, record d and set N = N // d (staying on the same d); otherwise move d up by one. When the loop ends, if N is still above 1, it is a prime factor too.",
          "n = int(input())\nfactors, d = [], 2\nwhile d * d <= n:\n    while n % d == 0:\n        factors.append(d)\n        n //= d\n    d += 1\nif n > 1:\n    factors.append(n)\nprint(*factors)"
        ],
        explanation:
          "Divide out each factor as many times as it goes in before moving to the next candidate, and remember that whatever is left above 1 after the loop is a prime factor too.",
        solution:
          "n = int(input())\nfactors, d = [], 2\nwhile d * d <= n:\n    while n % d == 0:\n        factors.append(d)\n        n //= d\n    d += 1\nif n > 1:\n    factors.append(n)\nprint(*factors)"
      },
      {
        id: "py-020",
        title: "Collatz Steps",
        blurb:
          "Read one positive integer N. Repeat these rules until the number becomes 1: if it is even, halve it; if it is odd, multiply it by 3 and add 1. Print how many steps it took.",
        concept: {
          id: "loops",
          name: "loops",
          note: "Repeat an action for a sequence of values."
        },
        rock: 19,
        starterCode:
          "# Read one positive integer N.\n# Apply the even/odd rules until the number is 1, and print the number of steps.\n\n# Write your code here\n",
        example: "Input: 6 → Output: 8",
        constraints: [
          "A starting number of 1 needs 0 steps",
          "Use whole-number division when halving, so the number stays an integer"
        ],
        tests: [
          {
            description: "Input 6 should produce 8",
            input: "6",
            expectedOutput: "8"
          },
          {
            description: "Input 1 should produce 0",
            input: "1",
            expectedOutput: "0"
          }
        ],
        hints: [
          "Each step depends on whether the current number is even or odd, and you do not know in advance how many steps there will be.",
          "Use a loop that keeps going while the number is not 1. Inside it, use % to test for even or odd, change the number, and add one to a step counter.",
          "n = int(input())\nsteps = 0\nwhile n != 1:\n    if n % 2 == 0:\n        n //= 2\n    else:\n        n = 3 * n + 1\n    steps += 1\nprint(steps)"
        ],
        explanation:
          "Keep applying the rule until the number reaches 1, counting every change including the last one — and start the counter at 0, since a starting number of 1 needs no steps at all.",
        solution:
          "n = int(input())\nsteps = 0\nwhile n != 1:\n    if n % 2 == 0:\n        n //= 2\n    else:\n        n = 3 * n + 1\n    steps += 1\nprint(steps)"
      },
      {
        id: "py-051",
        title: "Greet by Name",
        blurb:
          "Write a function greet(name) that returns the word Hello, a comma, a space, the name and an exclamation mark. The code at the bottom reads a name, calls your function and prints what it returns.",
        concept: {
          id: "functions",
          name: "functions",
          note: "Package steps into a reusable block that takes inputs and returns a result."
        },
        rock: 2,
        starterCode:
          "def greet(name):\n    # Write your code here\n    pass\n\n\nprint(greet(input()))\n",
        example: "Input: Maya → Output: Hello, Maya!",
        constraints: [
          "Return the greeting from the function; printing happens outside it",
          "Format exactly as Hello, Name! — comma, one space, then the exclamation mark"
        ],
        tests: [
          {
            description: "Input Maya should produce Hello, Maya!",
            input: "Maya",
            expectedOutput: "Hello, Maya!"
          },
          {
            description: "Input Sam Lee should produce Hello, Sam Lee!",
            input: "Sam Lee",
            expectedOutput: "Hello, Sam Lee!"
          }
        ],
        hints: [
          "A function hands a value back to whoever called it. Think about what text it has to hand back here, and which keyword does the handing back.",
          "Join the pieces of text together with + and use return so the caller receives the result. If the function only prints, the line at the bottom prints None as well.",
          "def greet(name):\n    return \"Hello, \" + name + \"!\"\n\n\nprint(greet(input()))"
        ],
        explanation:
          "The function has to return the greeting, not print it: the line at the bottom prints whatever comes back, so a function that prints on its own shows None as well. Check the comma after the greeting word, the single space, and the exclamation mark directly after the name.",
        solution:
          "def greet(name):\n    return \"Hello, \" + name + \"!\"\n\n\nprint(greet(input()))"
      },
      {
        id: "py-052",
        title: "Square It",
        blurb:
          "Write a function square(n) that returns n multiplied by itself. The code at the bottom reads an integer, calls your function and prints the result. The number can be negative.",
        concept: {
          id: "functions",
          name: "functions",
          note: "Package steps into a reusable block that takes inputs and returns a result."
        },
        rock: 0,
        starterCode:
          "def square(n):\n    # Write your code here\n    pass\n\n\nprint(square(int(input())))\n",
        example: "Input: 7 → Output: 49",
        constraints: [
          "Return the squared value; do not print inside the function",
          "Negative inputs must also work correctly"
        ],
        tests: [
          {
            description: "Input 7 should produce 49",
            input: "7",
            expectedOutput: "49"
          },
          {
            description: "Input -3 should produce 9",
            input: "-3",
            expectedOutput: "9"
          }
        ],
        hints: [
          "Squaring a number means multiplying it by itself. The function has to give the answer back to the caller.",
          "Use return with a multiplication. Think about what a minus times a minus gives, because the input can be negative.",
          "def square(n):\n    return n * n\n\n\nprint(square(int(input())))"
        ],
        explanation:
          "Return the number multiplied by itself, so the answer is never negative, even for a negative input. Check that the function returns a number rather than printing it, and that zero and one still work.",
        solution:
          "def square(n):\n    return n * n\n\n\nprint(square(int(input())))"
      },
      {
        id: "py-053",
        title: "The Bigger One",
        blurb:
          "Write a function bigger(a, b) that returns the larger of two integers. If they are equal, return that value. The code at the bottom reads two integers on one line, calls your function and prints the result.",
        concept: {
          id: "functions",
          name: "functions",
          note: "Package steps into a reusable block that takes inputs and returns a result."
        },
        rock: 1,
        starterCode:
          "def bigger(a, b):\n    # Write your code here\n    pass\n\n\na, b = map(int, input().split())\nprint(bigger(a, b))\n",
        example: "Input: 3 9 → Output: 9",
        constraints: [
          "Return the larger value; when the two are equal, return that shared value",
          "Parse both integers from the single input line before calling the function"
        ],
        tests: [
          {
            description: "Input 3 9 should produce 9",
            input: "3 9",
            expectedOutput: "9"
          },
          {
            description: "Input 8 2 should produce 8",
            input: "8 2",
            expectedOutput: "8"
          }
        ],
        hints: [
          "Compare the two numbers inside the function and decide which one to hand back. Think about what should happen when they are equal.",
          "Use an if statement with a return on each path. Make sure every path through the function returns something, including the case where the numbers are equal.",
          "def bigger(a, b):\n    if a >= b:\n        return a\n    return b\n\n\na, b = map(int, input().split())\nprint(bigger(a, b))"
        ],
        explanation:
          "Return the larger number, not both and not the smaller one. Make sure the function still returns something when the two numbers are equal, and remember that when both are negative the larger one is the one closest to zero.",
        solution:
          "def bigger(a, b):\n    if a >= b:\n        return a\n    return b\n\n\na, b = map(int, input().split())\nprint(bigger(a, b))"
      },
      {
        id: "py-054",
        title: "Is It Even?",
        blurb:
          "Write a function is_even(n) that returns True when n is even and False when it is odd. Zero and negative numbers count too. The code at the bottom reads an integer, calls your function and prints what it returns.",
        concept: {
          id: "functions",
          name: "functions",
          note: "Package steps into a reusable block that takes inputs and returns a result."
        },
        rock: 2,
        starterCode:
          "def is_even(n):\n    # Write your code here\n    pass\n\n\nprint(is_even(int(input())))\n",
        example: "Input: 10 → Output: True",
        constraints: [
          "Return an actual boolean (True/False), not the string \"True\"/\"False\"",
          "Zero counts as even; negative numbers must be handled too"
        ],
        tests: [
          {
            description: "Input 10 should produce True",
            input: "10",
            expectedOutput: "True"
          },
          {
            description: "Input 7 should produce False",
            input: "7",
            expectedOutput: "False"
          }
        ],
        hints: [
          "A whole number is even when dividing it by 2 leaves nothing over. Which operator gives you what is left over?",
          "The remainder operator % gives what is left after a division. Compare the result with zero. A comparison is already a True or False value, so the function can return it directly.",
          "def is_even(n):\n    return n % 2 == 0\n\n\nprint(is_even(int(input())))"
        ],
        explanation:
          "Return the value True or False, not a number or text. The remainder test works for zero and for negative numbers too, so do not ask for the number to be positive.",
        solution:
          "def is_even(n):\n    return n % 2 == 0\n\n\nprint(is_even(int(input())))"
      },
      {
        id: "py-055",
        title: "Factorial",
        blurb:
          "Write a function factorial(n) that returns the factorial of n: the product of all whole numbers from 1 up to n. The factorial of 0 is 1. The code at the bottom reads n (from 0 to 12), calls your function and prints the result.",
        concept: {
          id: "functions",
          name: "functions",
          note: "Package steps into a reusable block that takes inputs and returns a result."
        },
        rock: 0,
        starterCode:
          "def factorial(n):\n    # Write your code here\n    pass\n\n\nprint(factorial(int(input())))\n",
        example: "Input: 5 → Output: 120",
        constraints: [
          "Return the result; the factorial of 0 is 1",
          "n can be as large as 12, so the result will be larger than a single digit"
        ],
        tests: [
          {
            description: "Input 5 should produce 120",
            input: "5",
            expectedOutput: "120"
          },
          {
            description: "Input 3 should produce 6",
            input: "3",
            expectedOutput: "6"
          }
        ],
        hints: [
          "Start from a result of 1 and multiply it by each whole number up to n in turn. Think about what should come back when there is nothing to multiply.",
          "Use a loop, or let the function call itself with a smaller number. Either way, decide the answer for the smallest case first and make sure it is 1 and not 0.",
          "def factorial(n):\n    result = 1\n    for i in range(2, n + 1):\n        result *= i\n    return result\n\n\nprint(factorial(int(input())))"
        ],
        explanation:
          "Start the result at 1, not 0, or every answer will be 0. The factorial of 0 and of 1 are both 1, so make sure your loop or your recursion handles them without crashing. Include n itself in the product and print only the number.",
        solution:
          "def factorial(n):\n    result = 1\n    for i in range(2, n + 1):\n        result *= i\n    return result\n\n\nprint(factorial(int(input())))"
      },
      {
        id: "py-056",
        title: "A Default Greeting",
        blurb:
          "The code at the bottom reads one line: either a name alone, or a name and a greeting word separated by a space. It calls greet with one or two arguments. Change greet so the greeting is an optional second parameter that defaults to Hello, and make it return the greeting, a comma, a space, the name and an exclamation mark.",
        concept: {
          id: "functions",
          name: "functions",
          note: "Package steps into a reusable block that takes inputs and returns a result."
        },
        rock: 1,
        starterCode:
          "def greet(name):\n    # Add an optional second parameter called greeting, with the default Hello.\n    # Write your code here\n    pass\n\n\nparts = input().split()\nif len(parts) == 1:\n    print(greet(parts[0]))\nelse:\n    print(greet(parts[0], parts[1]))\n",
        example: "Input: Maya → Output: Hello, Maya!",
        constraints: [
          "Give greeting a default value of \"Hello\" so calling with one argument still works",
          "When only a name is given, split() produces one item — handle both cases"
        ],
        tests: [
          {
            description: "Input Maya should produce Hello, Maya!",
            input: "Maya",
            expectedOutput: "Hello, Maya!"
          },
          {
            description: "Input Maya Welcome should produce Welcome, Maya!",
            input: "Maya Welcome",
            expectedOutput: "Welcome, Maya!"
          }
        ],
        hints: [
          "A parameter can be given a value in advance, so the caller is allowed to leave it out. Look at how the code at the bottom calls your function in each of the two cases.",
          "Write the optional parameter in the def line with an equals sign and its default value. Inside the function, build the text the same way whichever value the greeting has.",
          "def greet(name, greeting=\"Hello\"):\n    return greeting + \", \" + name + \"!\"\n\n\nparts = input().split()\nif len(parts) == 1:\n    print(greet(parts[0]))\nelse:\n    print(greet(parts[0], parts[1]))"
        ],
        explanation:
          "Both kinds of call have to work: with one argument the function uses its default greeting, and with two it uses the greeting it was given. If the second parameter has no default, the one-argument call crashes. Keep the comma after the greeting and the exclamation mark after the name.",
        solution:
          "def greet(name, greeting=\"Hello\"):\n    return greeting + \", \" + name + \"!\"\n\n\nparts = input().split()\nif len(parts) == 1:\n    print(greet(parts[0]))\nelse:\n    print(greet(parts[0], parts[1]))"
      },
      {
        id: "py-057",
        title: "Count the Vowels",
        blurb:
          "Write a function count_vowels(text) that returns how many vowels (a, e, i, o and u) the text contains. Capital vowels count too, and y is not a vowel. The code at the bottom reads one line of text, calls your function and prints the result.",
        concept: {
          id: "functions",
          name: "functions",
          note: "Package steps into a reusable block that takes inputs and returns a result."
        },
        rock: 2,
        starterCode:
          "def count_vowels(text):\n    # Write your code here\n    pass\n\n\nprint(count_vowels(input()))\n",
        example: "Input: Hello World → Output: 3",
        constraints: [
          "Count a, e, i, o, u in both upper and lower case",
          "y is never a vowel, even though it sometimes acts like one in English"
        ],
        tests: [
          {
            description: "Input Hello World should produce 3",
            input: "Hello World",
            expectedOutput: "3"
          },
          {
            description: "Input sky should produce 0",
            input: "sky",
            expectedOutput: "0"
          }
        ],
        hints: [
          "Go through the text one character at a time and count only the ones that are vowels. Think about capital letters.",
          "A loop with a counter works. For each character, ask whether it is one of the vowels. Change the text to a single case first so you do not have to check both.",
          "def count_vowels(text):\n    total = 0\n    for ch in text.lower():\n        if ch in \"aeiou\":\n            total += 1\n    return total\n\n\nprint(count_vowels(input()))"
        ],
        explanation:
          "Count every vowel, each time it appears, including capital letters, and leave y alone. Start the counter at zero so text with no vowels gives 0, and make sure the function returns the total rather than the first match.",
        solution:
          "def count_vowels(text):\n    total = 0\n    for ch in text.lower():\n        if ch in \"aeiou\":\n            total += 1\n    return total\n\n\nprint(count_vowels(input()))"
      },
      {
        id: "py-058",
        title: "Smallest, Largest and Total",
        blurb:
          "Write a function stats(numbers) that takes a list of integers and returns three values: the smallest, the largest and the total, in that order. The code at the bottom reads one line of integers, calls your function and prints the three values on one line separated by spaces.",
        concept: {
          id: "functions",
          name: "functions",
          note: "Package steps into a reusable block that takes inputs and returns a result."
        },
        rock: 0,
        starterCode:
          "def stats(numbers):\n    # Write your code here\n    return 0, 0, 0\n\n\nnumbers = list(map(int, input().split()))\nlow, high, total = stats(numbers)\nprint(low, high, total)\n",
        example: "Input: 4 9 1 → Output: 1 9 14",
        constraints: [
          "Return all three values from one function call, in the order smallest, largest, total",
          "Print the three returned values separated by spaces, not commas"
        ],
        tests: [
          {
            description: "Input 4 9 1 should produce 1 9 14",
            input: "4 9 1",
            expectedOutput: "1 9 14"
          },
          {
            description: "Input 7 7 should produce 7 7 14",
            input: "7 7",
            expectedOutput: "7 7 14"
          }
        ],
        hints: [
          "A function can hand back more than one value at once. Think about what you need to find in the list, and in which order the caller expects the answers.",
          "Put the values after return, separated by commas, and the caller unpacks them in that same order. Python can already find the smallest, the largest and the total of a whole list for you.",
          "def stats(numbers):\n    return min(numbers), max(numbers), sum(numbers)\n\n\nnumbers = list(map(int, input().split()))\nlow, high, total = stats(numbers)\nprint(low, high, total)"
        ],
        explanation:
          "Return the three values in the order smallest, largest, total: the code at the bottom unpacks them in that order, so swapping two would print the right numbers under the wrong names. A list with a single number has that number as its smallest, its largest and its total. If every number is negative, the largest one is still the one closest to zero.",
        solution:
          "def stats(numbers):\n    return min(numbers), max(numbers), sum(numbers)\n\n\nnumbers = list(map(int, input().split()))\nlow, high, total = stats(numbers)\nprint(low, high, total)"
      },
      {
        id: "py-059",
        title: "Largest Shared Divisor",
        blurb:
          "Write a function gcd(a, b) that returns the greatest common divisor of two positive integers: the largest number that divides both of them exactly. The code at the bottom reads two integers on one line, calls your function and prints the result.",
        concept: {
          id: "functions",
          name: "functions",
          note: "Package steps into a reusable block that takes inputs and returns a result."
        },
        rock: 1,
        starterCode:
          "def gcd(a, b):\n    # Write your code here\n    pass\n\n\na, b = map(int, input().split())\nprint(gcd(a, b))\n",
        example: "Input: 12 18 → Output: 6",
        constraints: [
          "Both inputs are positive, so you don't need to handle zero or negatives",
          "Keep reducing the pair until one of them divides the other exactly"
        ],
        tests: [
          {
            description: "Input 12 18 should produce 6",
            input: "12 18",
            expectedOutput: "6"
          },
          {
            description: "Input 7 5 should produce 1",
            input: "7 5",
            expectedOutput: "1"
          }
        ],
        hints: [
          "The answer can never be bigger than the smaller of the two numbers. Think of a way to test candidates, or a way to make the problem smaller step by step.",
          "Euclid's idea: the answer for a and b is the same as the answer for b and the remainder of a divided by b. Repeat until the remainder is zero. A loop or a function that calls itself both work.",
          "def gcd(a, b):\n    while b:\n        a, b = b, a % b\n    return a\n\n\na, b = map(int, input().split())\nprint(gcd(a, b))"
        ],
        explanation:
          "Find the largest number that divides both, not the smallest one that does and not their product. If one number divides the other the answer is the smaller number, and if the two are equal it is that number. Repeating the step of replacing the pair by the second number and the remainder, until the remainder is zero, covers every case.",
        solution:
          "def gcd(a, b):\n    while b:\n        a, b = b, a % b\n    return a\n\n\na, b = map(int, input().split())\nprint(gcd(a, b))"
      },
      {
        id: "py-060",
        title: "Fibonacci Number",
        blurb:
          "The Fibonacci sequence starts 0, 1 and then every number is the sum of the two before it: 0, 1, 1, 2, 3, 5, 8, and so on. Write a function fib(n) that returns the n-th number, counting from 0, so fib(0) is 0 and fib(1) is 1. The code at the bottom reads n (from 0 to 25), calls your function and prints the result.",
        concept: {
          id: "functions",
          name: "functions",
          note: "Package steps into a reusable block that takes inputs and returns a result."
        },
        rock: 2,
        starterCode:
          "def fib(n):\n    # Write your code here\n    pass\n\n\nprint(fib(int(input())))\n",
        example: "Input: 6 → Output: 8",
        constraints: [
          "Counting starts at 0: fib(0) is 0 and fib(1) is 1",
          "n can be as large as 25, so an efficient approach avoids recomputing the same value many times"
        ],
        tests: [
          {
            description: "Input 6 should produce 8",
            input: "6",
            expectedOutput: "8"
          },
          {
            description: "Input 10 should produce 55",
            input: "10",
            expectedOutput: "55"
          }
        ],
        hints: [
          "Each number depends on the two before it. Decide the first two answers by hand, then think about how to get any later one from earlier ones.",
          "Keep the previous two numbers in two variables and update both in a loop, or have the function call itself for the two smaller positions. Either way the first two cases have to be handled on their own.",
          "def fib(n):\n    a, b = 0, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a\n\n\nprint(fib(int(input())))"
        ],
        explanation:
          "Count from zero: the first number is 0, so the answer for position 1 is 1 and for position 2 it is also 1. A version that starts from 1 and 1 is shifted by one place and is wrong for every input. Make sure the smallest positions are handled without crashing, and print only the number.",
        solution:
          "def fib(n):\n    a, b = 0, 1\n    for _ in range(n):\n        a, b = b, a + b\n    return a\n\n\nprint(fib(int(input())))"
      },
      {
        id: "py-061",
        title: "Swap Two Values",
        blurb:
          "Read two integers a and b on one line. Swap them with a single tuple assignment, with no third variable, then print a and b separated by a space.",
        concept: {
          id: "tuples",
          name: "tuples",
          note: "Group a fixed set of values together, and unpack them into separate names."
        },
        rock: 0,
        starterCode:
          "a, b = map(int, input().split())\n\n# Swap a and b in one line, without a third variable.\n# Write your code here\n\nprint(a, b)\n",
        example: "Input: 3 8 → Output: 8 3",
        constraints: [
          "Use one tuple assignment line; do not introduce a third variable",
          "Print a and b in their new, swapped order"
        ],
        tests: [
          {
            description: "Input 3 8 should produce 8 3",
            input: "3 8",
            expectedOutput: "8 3"
          },
          {
            description: "Input -1 4 should produce 4 -1",
            input: "-1 4",
            expectedOutput: "4 -1"
          }
        ],
        hints: [
          "Python can assign to several names in a single line. Think about what happens to the old values when both names get their new values at the same moment.",
          "Put both names on the left of the equals sign, separated by a comma, and the two new values on the right in the swapped order. The whole right side is worked out before anything is assigned.",
          "a, b = map(int, input().split())\n\na, b = b, a\n\nprint(a, b)"
        ],
        explanation:
          "Both numbers must trade places, so the first number printed is the old b and the second is the old a. Assigning one name from the other first loses the original value, so use one tuple assignment, and print a before b after the swap.",
        solution:
          "a, b = map(int, input().split())\n\na, b = b, a\n\nprint(a, b)"
      },
      {
        id: "py-062",
        title: "First and Last",
        blurb:
          "Read integers separated by spaces on one line; they are stored in a tuple. Print the first item and the last item, separated by a space. If there is only one number, print it twice.",
        concept: {
          id: "tuples",
          name: "tuples",
          note: "Group a fixed set of values together, and unpack them into separate names."
        },
        rock: 1,
        starterCode:
          "numbers = tuple(map(int, input().split()))\n\n# Print the first item and the last item, separated by a space.\n# Write your code here\n",
        example: "Input: 4 8 15 16 → Output: 4 16",
        constraints: [
          "A tuple with only one number should print that number twice",
          "Use indexing (including negative indexing) rather than assuming how many numbers there are"
        ],
        tests: [
          {
            description: "Input 4 8 15 16 should produce 4 16",
            input: "4 8 15 16",
            expectedOutput: "4 16"
          },
          {
            description: "Input 9 2 should produce 9 2",
            input: "9 2",
            expectedOutput: "9 2"
          }
        ],
        hints: [
          "Items in a tuple are numbered from zero, and negative numbers count from the end. Think about which two positions you need.",
          "The first item is at position 0 and the last is at position -1, which works for any length. Print both together, first one first.",
          "numbers = tuple(map(int, input().split()))\n\nprint(numbers[0], numbers[-1])"
        ],
        explanation:
          "Find the last item with position -1 instead of working out the length, so it works for one number as well as for many. With a single number the first and the last item are the same, so it is printed twice. The first item is printed before the last.",
        solution:
          "numbers = tuple(map(int, input().split()))\n\nprint(numbers[0], numbers[-1])"
      },
      {
        id: "py-063",
        title: "Count a Value",
        blurb:
          "The first line holds integers separated by spaces; they are stored in a tuple. The second line holds one integer. Print how many times it appears in the tuple, and 0 if it never does.",
        concept: {
          id: "tuples",
          name: "tuples",
          note: "Group a fixed set of values together, and unpack them into separate names."
        },
        rock: 2,
        starterCode:
          "numbers = tuple(map(int, input().split()))\ntarget = int(input())\n\n# Print how many times target appears in numbers.\n# Write your code here\n",
        example: "Input: 3 1 3 2 3 then 3 → Output: 3",
        constraints: [
          "The target can appear zero times — print 0 in that case",
          "Count exact matches only, not near matches"
        ],
        tests: [
          {
            description: "Input 3 1 3 2 3 then 3 should produce 3",
            input: "3 1 3 2 3\n3",
            expectedOutput: "3"
          },
          {
            description: "Input 4 4 then 9 should produce 0",
            input: "4 4\n9",
            expectedOutput: "0"
          }
        ],
        hints: [
          "A tuple can answer questions about itself through its own methods. Look for one that counts.",
          "Tuples have a method called count. It takes a value and returns how many times that value appears, and it gives 0 when the value is not there.",
          "numbers = tuple(map(int, input().split()))\ntarget = int(input())\n\nprint(numbers.count(target))"
        ],
        explanation:
          "Count every appearance of the value, not only whether it is there, and give 0 when it is missing. Compare numbers with numbers: the tuple holds integers, so the value you look for must be an integer too.",
        solution:
          "numbers = tuple(map(int, input().split()))\ntarget = int(input())\n\nprint(numbers.count(target))"
      },
      {
        id: "py-064",
        title: "Position of a Value",
        blurb:
          "The first line holds different integers separated by spaces; they are stored in a tuple. The second line holds one of them. Print its position, counting from 0.",
        concept: {
          id: "tuples",
          name: "tuples",
          note: "Group a fixed set of values together, and unpack them into separate names."
        },
        rock: 0,
        starterCode:
          "numbers = tuple(map(int, input().split()))\ntarget = int(input())\n\n# Print the position of target in numbers, counting from 0.\n# Write your code here\n",
        example: "Input: 10 20 30 then 20 → Output: 1",
        constraints: [
          "Positions are counted from 0, not from 1",
          "All numbers on the first line are different, so there is exactly one position to find"
        ],
        tests: [
          {
            description: "Input 10 20 30 then 20 should produce 1",
            input: "10 20 30\n20",
            expectedOutput: "1"
          },
          {
            description: "Input 8 6 4 2 then 8 should produce 0",
            input: "8 6 4 2\n8",
            expectedOutput: "0"
          }
        ],
        hints: [
          "Every item in a tuple has a position, starting at zero. Think about asking the tuple where a value lives.",
          "Tuples have a method that returns the position of the first item equal to a value. You give it the value you are looking for.",
          "numbers = tuple(map(int, input().split()))\ntarget = int(input())\n\nprint(numbers.index(target))"
        ],
        explanation:
          "Positions start at 0, so the first item is at position 0, not 1. Print the position, not the value you searched for, and make sure the value is read as an integer so it matches the items in the tuple.",
        solution:
          "numbers = tuple(map(int, input().split()))\ntarget = int(input())\n\nprint(numbers.index(target))"
      },
      {
        id: "py-065",
        title: "Closest to the Origin",
        blurb:
          "The first line holds n, the number of points. Each of the next n lines holds two integers x and y. Print the point closest to the origin, as x y. Compare x * x + y * y; there is no need for a square root. If two points are equally close, print the one that came first.",
        concept: {
          id: "tuples",
          name: "tuples",
          note: "Group a fixed set of values together, and unpack them into separate names."
        },
        rock: 1,
        starterCode:
          "n = int(input())\npoints = []\nfor _ in range(n):\n    x, y = map(int, input().split())\n    points.append((x, y))\n\n# Print the point closest to the origin, as: x y\n# Write your code here\n",
        example: "Input: 3 then 3 4 then -1 2 then 5 0 → Output: -1 2",
        constraints: [
          "Compare using x*x + y*y; there's no need for a square root",
          "On a tie, keep the point that appeared first in the input"
        ],
        tests: [
          {
            description: "Input 3 then 3 4 then -1 2 then 5 0 should produce -1 2",
            input: "3\n3 4\n-1 2\n5 0",
            expectedOutput: "-1 2"
          },
          {
            description: "Input 2 then 0 0 then 1 1 should produce 0 0",
            input: "2\n0 0\n1 1",
            expectedOutput: "0 0"
          }
        ],
        hints: [
          "Each point is a pair of numbers kept together as a tuple. Think about how to tell which pair is nearest the origin, and about which one to keep when two are equally near.",
          "Use the built-in that finds the smallest item, and tell it how to score each point with a key. Score a point by x times x plus y times y, so a negative coordinate counts the same as a positive one.",
          "n = int(input())\npoints = []\nfor _ in range(n):\n    x, y = map(int, input().split())\n    points.append((x, y))\n\nbest = min(points, key=lambda p: p[0] * p[0] + p[1] * p[1])\nprint(best[0], best[1])"
        ],
        explanation:
          "Measure every point by x squared plus y squared, so a negative coordinate counts the same as a positive one, and keep the first point when two are equally close. Print the point itself, as two numbers separated by a space, not its distance.",
        solution:
          "n = int(input())\npoints = []\nfor _ in range(n):\n    x, y = map(int, input().split())\n    points.append((x, y))\n\nbest = min(points, key=lambda p: p[0] * p[0] + p[1] * p[1])\nprint(best[0], best[1])"
      },
      {
        id: "py-066",
        title: "Sort by Score",
        blurb:
          "The first line holds n. Each of the next n lines holds a name (one word) and an integer score. Print the names, one per line, with the highest score first. When two scores are equal, put the names in alphabetical order.",
        concept: {
          id: "tuples",
          name: "tuples",
          note: "Group a fixed set of values together, and unpack them into separate names."
        },
        rock: 2,
        starterCode:
          "n = int(input())\nplayers = []\nfor _ in range(n):\n    name, score = input().split()\n    players.append((name, int(score)))\n\n# Print the names, one per line: highest score first, ties in alphabetical order.\n# Write your code here\n",
        example: "Input: 3 then ana 5 then ben 9 then cy 5 → Output: ben then ana then cy",
        constraints: [
          "Sort by score from highest to lowest",
          "When scores tie, break the tie by name in alphabetical order"
        ],
        tests: [
          {
            description: "Input 3 then ana 5 then ben 9 then cy 5 should produce ben then ana then cy",
            input: "3\nana 5\nben 9\ncy 5",
            expectedOutput: "ben\nana\ncy"
          },
          {
            description: "Input 2 then zed 1 then amy 1 should produce amy then zed",
            input: "2\nzed 1\namy 1",
            expectedOutput: "amy\nzed"
          }
        ],
        hints: [
          "Each player is a name and a score kept together. Sorting needs one rule for the order and a second rule for players with equal scores.",
          "Sort with a key that is itself a tuple: tuples are compared item by item, and the second item only matters when the first ones are equal. To put the highest score first, make the score negative inside the key.",
          "n = int(input())\nplayers = []\nfor _ in range(n):\n    name, score = input().split()\n    players.append((name, int(score)))\n\nfor name, score in sorted(players, key=lambda p: (-p[1], p[0])):\n    print(name)"
        ],
        explanation:
          "The highest score goes first, and players with the same score must be in alphabetical order. A sort by score alone leaves tied players in the order they were typed. Print only the names, one per line.",
        solution:
          "n = int(input())\nplayers = []\nfor _ in range(n):\n    name, score = input().split()\n    players.append((name, int(score)))\n\nfor name, score in sorted(players, key=lambda p: (-p[1], p[0])):\n    print(name)"
      },
      {
        id: "py-067",
        title: "Smallest Pair",
        blurb:
          "The first line holds n. Each of the next n lines holds two integers a and b. Python compares two pairs one item at a time, starting with the first. Print the smallest pair as a b: the pair with the smallest a, and among pairs with that same a, the smallest b.",
        concept: {
          id: "tuples",
          name: "tuples",
          note: "Group a fixed set of values together, and unpack them into separate names."
        },
        rock: 0,
        starterCode:
          "n = int(input())\npairs = []\nfor _ in range(n):\n    a, b = map(int, input().split())\n    pairs.append((a, b))\n\n# Print the smallest pair, as: a b\n# Write your code here\n",
        example: "Input: 3 then 3 5 then 2 9 then 2 4 → Output: 2 4",
        constraints: [
          "Compare the first number of each pair first, and only compare the second number when the first numbers are equal",
          "Print both numbers of the winning pair separated by a space"
        ],
        tests: [
          {
            description: "Input 3 then 3 5 then 2 9 then 2 4 should produce 2 4",
            input: "3\n3 5\n2 9\n2 4",
            expectedOutput: "2 4"
          },
          {
            description: "Input 2 then 1 1 then 1 2 should produce 1 1",
            input: "2\n1 1\n1 2",
            expectedOutput: "1 1"
          }
        ],
        hints: [
          "Pairs can be compared with each other, just like numbers. Think about what it means for one pair to be smaller than another.",
          "Python compares two tuples item by item: the first items first, and the second items only if the first ones are equal. The built-in that finds the smallest item can use that directly.",
          "n = int(input())\npairs = []\nfor _ in range(n):\n    a, b = map(int, input().split())\n    pairs.append((a, b))\n\nsmallest = min(pairs)\nprint(smallest[0], smallest[1])"
        ],
        explanation:
          "The smallest pair is decided by a first, and b only matters when two pairs have the same a. Picking by a alone returns whichever of those pairs came first, and picking by b alone ignores a. Print both numbers of the winning pair, in their original order, separated by a space.",
        solution:
          "n = int(input())\npairs = []\nfor _ in range(n):\n    a, b = map(int, input().split())\n    pairs.append((a, b))\n\nsmallest = min(pairs)\nprint(smallest[0], smallest[1])"
      },
      {
        id: "py-068",
        title: "Rotate a Tuple",
        blurb:
          "The first line holds integers separated by spaces; they are stored in a tuple. The second line holds k. Move the first k items to the end, keeping their order, and print the result on one line separated by spaces. k can be bigger than the number of items; going all the way around changes nothing.",
        concept: {
          id: "tuples",
          name: "tuples",
          note: "Group a fixed set of values together, and unpack them into separate names."
        },
        rock: 1,
        starterCode:
          "numbers = tuple(map(int, input().split()))\nk = int(input())\n\n# Print the tuple with its first k items moved to the end.\n# Write your code here\n",
        example: "Input: 1 2 3 4 5 then 2 → Output: 3 4 5 1 2",
        constraints: [
          "k can be larger than the number of items — wrapping all the way around changes nothing",
          "Keep the order of the moved items the same, just relocated to the end"
        ],
        tests: [
          {
            description: "Input 1 2 3 4 5 then 2 should produce 3 4 5 1 2",
            input: "1 2 3 4 5\n2",
            expectedOutput: "3 4 5 1 2"
          },
          {
            description: "Input 6 7 then 1 should produce 7 6",
            input: "6 7\n1",
            expectedOutput: "7 6"
          }
        ],
        hints: [
          "Slicing works on tuples just like on lists, and two tuples can be joined with a plus sign. Think about which part has to move to the end.",
          "Cut the tuple at position k: the part from k onward comes first, then the part before k. If k can be bigger than the length, reduce it with the remainder operator first.",
          "numbers = tuple(map(int, input().split()))\nk = int(input())\n\nk = k % len(numbers)\nrotated = numbers[k:] + numbers[:k]\nprint(*rotated)"
        ],
        explanation:
          "Rotating left by k means the item at position k becomes the first item. If k is as big as the length or bigger, going around fully changes nothing, so use k modulo the length. Print the items on one line separated by single spaces, without brackets or commas.",
        solution:
          "numbers = tuple(map(int, input().split()))\nk = int(input())\n\nk = k % len(numbers)\nrotated = numbers[k:] + numbers[:k]\nprint(*rotated)"
      },
      {
        id: "py-069",
        title: "Run-Length Pairs",
        blurb:
          "Read one line of lowercase letters. Split it into runs, where a run is the same letter repeated in a row, and describe each run as a pair (letter, count). Print the pairs on one line as the letter followed by its count, separated by spaces. The same letter later in the text starts a new run.",
        concept: {
          id: "tuples",
          name: "tuples",
          note: "Group a fixed set of values together, and unpack them into separate names."
        },
        rock: 2,
        starterCode:
          "text = input()\npairs = []\n\n# Build the list of (letter, count) pairs, one for each run of the same letter.\n# Then print them as: a3 b1 c2 d2\n# Write your code here\n",
        example: "Input: aaabccdd → Output: a3 b1 c2 d2",
        constraints: [
          "A new run starts whenever the letter changes, even if that same letter appeared earlier",
          "Print each pair as the letter immediately followed by its count, with no separator between them"
        ],
        tests: [
          {
            description: "Input aaabccdd should produce a3 b1 c2 d2",
            input: "aaabccdd",
            expectedOutput: "a3 b1 c2 d2"
          },
          {
            description: "Input zzz should produce z3",
            input: "zzz",
            expectedOutput: "z3"
          }
        ],
        hints: [
          "Walk through the letters one at a time and compare each with the one before it. A pair is finished when the letter changes.",
          "Keep a list of pairs. For each letter, either add one to the count of the last pair, when it is the same letter, or start a new pair with a count of 1. A tuple cannot be changed, so replace the last pair with a new one.",
          "text = input()\npairs = []\n\nfor ch in text:\n    if pairs and pairs[-1][0] == ch:\n        pairs[-1] = (ch, pairs[-1][1] + 1)\n    else:\n        pairs.append((ch, 1))\nprint(*[letter + str(count) for letter, count in pairs])"
        ],
        explanation:
          "Each run of the same letter is its own pair, and the same letter appearing again later starts a new pair, so a text like abcab has five pairs, not three. Every pair is printed with its count, even when the count is 1, and the pairs keep the order in which the runs appear.",
        solution:
          "text = input()\npairs = []\n\nfor ch in text:\n    if pairs and pairs[-1][0] == ch:\n        pairs[-1] = (ch, pairs[-1][1] + 1)\n    else:\n        pairs.append((ch, 1))\nprint(*[letter + str(count) for letter, count in pairs])"
      },
      {
        id: "py-070",
        title: "Leaderboard Ranks",
        blurb:
          "The first line holds n. Each of the next n lines holds a name (one word) and an integer score. Print one line per player as rank name score, with the highest score first and equal scores in alphabetical order of name. Players with the same score share a rank, and the next rank skips ahead: 1, 2, 2, 4.",
        concept: {
          id: "tuples",
          name: "tuples",
          note: "Group a fixed set of values together, and unpack them into separate names."
        },
        rock: 0,
        starterCode:
          "n = int(input())\nplayers = []\nfor _ in range(n):\n    name, score = input().split()\n    players.append((name, int(score)))\n\n# Print one line per player: rank name score\n# Write your code here\n",
        example: "Input: 4 then ana 90 then ben 80 then cy 80 then dee 70 → Output: 1 ana 90 then 2 ben 80 then 2 cy 80 then 4 dee 70",
        constraints: [
          "Equal scores share the same rank, and the next distinct rank skips ahead to account for the tie",
          "Sort equal scores alphabetically by name before assigning ranks"
        ],
        tests: [
          {
            description: "Input 4 then ana 90 then ben 80 then cy 80 then dee 70 should produce 1 ana 90 then 2 ben 80 then 2 cy 80 then 4 dee 70",
            input: "4\nana 90\nben 80\ncy 80\ndee 70",
            expectedOutput: "1 ana 90\n2 ben 80\n2 cy 80\n4 dee 70"
          },
          {
            description: "Input 2 then zed 5 then amy 5 should produce 1 amy 5 then 1 zed 5",
            input: "2\nzed 5\namy 5",
            expectedOutput: "1 amy 5\n1 zed 5"
          }
        ],
        hints: [
          "Sort first, then hand out ranks while walking through the sorted players. Players with equal scores must get equal ranks.",
          "Sort with a key that is a tuple of the negative score and then the name. While going through the sorted list, remember the previous score: when the score changes, the rank becomes the player's position in the list, otherwise it stays the same.",
          "n = int(input())\nplayers = []\nfor _ in range(n):\n    name, score = input().split()\n    players.append((name, int(score)))\n\nordered = sorted(players, key=lambda p: (-p[1], p[0]))\nrank = 0\nprevious = None\nfor position, (name, score) in enumerate(ordered, start=1):\n    if score != previous:\n        rank = position\n        previous = score\n    print(rank, name, score)"
        ],
        explanation:
          "Equal scores share one rank, and the next different score takes the place it would have had if nobody had tied, so after two players share rank 2 the next one is rank 4, not 3. Players with the same score appear in alphabetical order. Print the rank, the name and the score on one line, separated by spaces.",
        solution:
          "n = int(input())\nplayers = []\nfor _ in range(n):\n    name, score = input().split()\n    players.append((name, int(score)))\n\nordered = sorted(players, key=lambda p: (-p[1], p[0]))\nrank = 0\nprevious = None\nfor position, (name, score) in enumerate(ordered, start=1):\n    if score != previous:\n        rank = position\n        previous = score\n    print(rank, name, score)"
      },
      {
        id: "py-071",
        title: "Count Distinct",
        blurb:
          "Read integers separated by spaces on one line. Print how many different values they contain.",
        concept: {
          id: "sets",
          name: "sets",
          note: "Store unique values with fast membership checks and whole-collection comparisons."
        },
        rock: 1,
        starterCode:
          "numbers = list(map(int, input().split()))\n\n# Print how many different values there are.\n# Write your code here\n",
        example: "Input: 4 7 4 1 7 → Output: 3",
        constraints: [
          "Count each value once no matter how many times it repeats",
          "The order of the input does not affect the count"
        ],
        tests: [
          {
            description: "Input 4 7 4 1 7 should produce 3",
            input: "4 7 4 1 7",
            expectedOutput: "3"
          },
          {
            description: "Input 2 2 2 should produce 1",
            input: "2 2 2",
            expectedOutput: "1"
          }
        ],
        hints: [
          "Some values appear more than once, but each different value should be counted only once. Think about a collection that never keeps duplicates.",
          "A set keeps just one copy of each value. Turn the numbers into a set, then count how many items it holds.",
          "numbers = list(map(int, input().split()))\n\nprint(len(set(numbers)))"
        ],
        explanation:
          "Count each different value once, however many times it appears: the same value twice still counts as one. Negative numbers and zero count as values too, and a single number gives 1. Print only the count.",
        solution:
          "numbers = list(map(int, input().split()))\n\nprint(len(set(numbers)))"
      },
      {
        id: "py-072",
        title: "Sorted Distinct",
        blurb:
          "Read integers separated by spaces on one line. Print the different values in increasing order, separated by spaces.",
        concept: {
          id: "sets",
          name: "sets",
          note: "Store unique values with fast membership checks and whole-collection comparisons."
        },
        rock: 2,
        starterCode:
          "numbers = list(map(int, input().split()))\n\n# Print each different value once, smallest first.\n# Write your code here\n",
        example: "Input: 4 7 4 1 7 → Output: 1 4 7",
        constraints: [
          "Print each value only once, even if it appeared many times",
          "Print the values in increasing numeric order, not input order"
        ],
        tests: [
          {
            description: "Input 4 7 4 1 7 should produce 1 4 7",
            input: "4 7 4 1 7",
            expectedOutput: "1 4 7"
          },
          {
            description: "Input 3 3 should produce 3",
            input: "3 3",
            expectedOutput: "3"
          }
        ],
        hints: [
          "Two separate jobs: duplicates must go, and what is left must be in increasing order. Different tools do each job.",
          "Turn the numbers into a set to drop the duplicates. A set does not promise any order, so sort what comes out. Print the items on one line separated by spaces.",
          "numbers = list(map(int, input().split()))\n\nprint(*sorted(set(numbers)))"
        ],
        explanation:
          "Each value appears once, in increasing order, and negative numbers come before zero. A set on its own does not promise any order, so sort it before printing, and sort numbers as numbers, not as text. Print the numbers on one line separated by single spaces.",
        solution:
          "numbers = list(map(int, input().split()))\n\nprint(*sorted(set(numbers)))"
      },
      {
        id: "py-073",
        title: "Shared Numbers",
        blurb:
          "Read two lines of integers. Print the numbers that appear on both lines, each once, in increasing order, separated by spaces. If there are none, print none.",
        concept: {
          id: "sets",
          name: "sets",
          note: "Store unique values with fast membership checks and whole-collection comparisons."
        },
        rock: 0,
        starterCode:
          "first = set(map(int, input().split()))\nsecond = set(map(int, input().split()))\n\n# Print the numbers that are on both lines, smallest first, or none.\n# Write your code here\n",
        example: "Input: 1 2 3 4 then 3 4 5 6 → Output: 3 4",
        constraints: [
          "Print each shared value only once, even if it repeats on either line",
          "Print \"none\" (lowercase) when there is no overlap"
        ],
        tests: [
          {
            description: "Input 1 2 3 4 then 3 4 5 6 should produce 3 4",
            input: "1 2 3 4\n3 4 5 6",
            expectedOutput: "3 4"
          },
          {
            description: "Input 7 8 then 1 2 should produce none",
            input: "7 8\n1 2",
            expectedOutput: "none"
          }
        ],
        hints: [
          "Only numbers that are on both lines count. Think about a collection operation that keeps what two collections have in common.",
          "Turn each line into a set. Two sets can be combined so that only the items present in both remain. Sort the result before printing, and handle the empty case on its own.",
          "first = set(map(int, input().split()))\nsecond = set(map(int, input().split()))\n\nresult = sorted(first & second)\nif result:\n    print(*result)\nelse:\n    print(\"none\")"
        ],
        explanation:
          "Keep only numbers that appear on both lines, each once, in increasing order. When nothing is shared the program must print the word none, in lower case, rather than an empty line. Numbers repeated on one line still count once.",
        solution:
          "first = set(map(int, input().split()))\nsecond = set(map(int, input().split()))\n\nresult = sorted(first & second)\nif result:\n    print(*result)\nelse:\n    print(\"none\")"
      },
      {
        id: "py-074",
        title: "Only in the First",
        blurb:
          "Read two lines of integers. Print the numbers that appear on the first line but not on the second, each once, in increasing order, separated by spaces. If there are none, print none.",
        concept: {
          id: "sets",
          name: "sets",
          note: "Store unique values with fast membership checks and whole-collection comparisons."
        },
        rock: 1,
        starterCode:
          "first = set(map(int, input().split()))\nsecond = set(map(int, input().split()))\n\n# Print the numbers that are on the first line only, smallest first, or none.\n# Write your code here\n",
        example: "Input: 1 2 3 4 then 3 4 5 6 → Output: 1 2",
        constraints: [
          "A value that appears on both lines should not be printed",
          "Print \"none\" when every value from the first line also appears on the second"
        ],
        tests: [
          {
            description: "Input 1 2 3 4 then 3 4 5 6 should produce 1 2",
            input: "1 2 3 4\n3 4 5 6",
            expectedOutput: "1 2"
          },
          {
            description: "Input 8 9 then 8 9 10 should produce none",
            input: "8 9\n8 9 10",
            expectedOutput: "none"
          }
        ],
        hints: [
          "The order of the two lines matters here: you want what the first line has and the second does not. Think about taking one collection away from another.",
          "Turn each line into a set. One set can be subtracted from another, leaving only the items that are not in the second. Sort the result, and handle the empty case on its own.",
          "first = set(map(int, input().split()))\nsecond = set(map(int, input().split()))\n\nresult = sorted(first - second)\nif result:\n    print(*result)\nelse:\n    print(\"none\")"
        ],
        explanation:
          "Keep the numbers from the first line that are missing from the second, each once, in increasing order. Numbers that appear only on the second line do not count. When nothing is left the program must print the word none rather than an empty line.",
        solution:
          "first = set(map(int, input().split()))\nsecond = set(map(int, input().split()))\n\nresult = sorted(first - second)\nif result:\n    print(*result)\nelse:\n    print(\"none\")"
      },
      {
        id: "py-075",
        title: "First Repeat",
        blurb:
          "Read integers separated by spaces on one line. Going from left to right, print the first value that has already appeared earlier in the line. If no value repeats, print none.",
        concept: {
          id: "sets",
          name: "sets",
          note: "Store unique values with fast membership checks and whole-collection comparisons."
        },
        rock: 2,
        starterCode:
          "numbers = list(map(int, input().split()))\nseen = set()\n\n# Print the first value that was already seen, or none.\n# Write your code here\n",
        example: "Input: 7 3 8 3 7 → Output: 3",
        constraints: [
          "Scan left to right and report the first value that has already been seen before it",
          "Print \"none\" if no value repeats anywhere in the line"
        ],
        tests: [
          {
            description: "Input 7 3 8 3 7 should produce 3",
            input: "7 3 8 3 7",
            expectedOutput: "3"
          },
          {
            description: "Input 1 2 3 should produce none",
            input: "1 2 3",
            expectedOutput: "none"
          }
        ],
        hints: [
          "You are looking for the moment a number shows up for the second time while reading from the left. Think about remembering what you have already seen.",
          "Go through the numbers one at a time with a set of values seen so far. If the current number is already in the set, that is the answer and you can stop. Otherwise add it to the set.",
          "numbers = list(map(int, input().split()))\nseen = set()\n\nanswer = \"none\"\nfor n in numbers:\n    if n in seen:\n        answer = n\n        break\n    seen.add(n)\nprint(answer)"
        ],
        explanation:
          "The answer is the first number, reading left to right, that has already appeared before, not the number that is repeated most or the one that first appeared earliest. Stop at the first repeat, and print the word none if no number repeats.",
        solution:
          "numbers = list(map(int, input().split()))\nseen = set()\n\nanswer = \"none\"\nfor n in numbers:\n    if n in seen:\n        answer = n\n        break\n    seen.add(n)\nprint(answer)"
      },
      {
        id: "py-076",
        title: "Pangram Check",
        blurb:
          "Read one line of text. Print Yes if it contains every letter from a to z at least once, ignoring capital letters and anything that is not a letter. Otherwise print No.",
        concept: {
          id: "sets",
          name: "sets",
          note: "Store unique values with fast membership checks and whole-collection comparisons."
        },
        rock: 0,
        starterCode:
          "text = input()\n\n# Print Yes if every letter a to z appears, otherwise No.\n# Write your code here\n",
        example: "Input: The quick brown fox jumps over the lazy dog → Output: Yes",
        constraints: [
          "Ignore letter case and ignore any character that isn't a letter",
          "All 26 letters from a to z must appear at least once for the answer to be Yes"
        ],
        tests: [
          {
            description: "Input The quick brown fox jumps over the lazy dog should produce Yes",
            input: "The quick brown fox jumps over the lazy dog",
            expectedOutput: "Yes"
          },
          {
            description: "Input Hello world should produce No",
            input: "Hello world",
            expectedOutput: "No"
          }
        ],
        hints: [
          "You only care about which different letters appear, not how often. Think about a collection of the letters seen so far.",
          "Build a set of the letters in the text after changing it to one case, and skip anything that is not a letter. There are 26 letters in the alphabet, so compare the size of the set with that.",
          "text = input()\n\nletters = {ch for ch in text.lower() if \"a\" <= ch <= \"z\"}\nprint(\"Yes\" if len(letters) == 26 else \"No\")"
        ],
        explanation:
          "Capital and small letters count as the same letter, and spaces, digits and punctuation are not letters, so they must not be counted. The answer is Yes only when all 26 different letters appear. Print Yes or No exactly like that, with a capital first letter.",
        solution:
          "text = input()\n\nletters = {ch for ch in text.lower() if \"a\" <= ch <= \"z\"}\nprint(\"Yes\" if len(letters) == 26 else \"No\")"
      },
      {
        id: "py-077",
        title: "In Exactly One",
        blurb:
          "Read two lines of integers. Print the numbers that appear on exactly one of the two lines, not on both, each once, in increasing order, separated by spaces. If there are none, print none.",
        concept: {
          id: "sets",
          name: "sets",
          note: "Store unique values with fast membership checks and whole-collection comparisons."
        },
        rock: 1,
        starterCode:
          "first = set(map(int, input().split()))\nsecond = set(map(int, input().split()))\n\n# Print the numbers on exactly one line, smallest first, or none.\n# Write your code here\n",
        example: "Input: 1 2 3 4 then 3 4 5 6 → Output: 1 2 5 6",
        constraints: [
          "A value on both lines should be excluded, even though it appears twice combined",
          "Print \"none\" when every value appears on both lines (or there are no values at all)"
        ],
        tests: [
          {
            description: "Input 1 2 3 4 then 3 4 5 6 should produce 1 2 5 6",
            input: "1 2 3 4\n3 4 5 6",
            expectedOutput: "1 2 5 6"
          },
          {
            description: "Input 5 6 then 5 6 should produce none",
            input: "5 6\n5 6",
            expectedOutput: "none"
          }
        ],
        hints: [
          "A number qualifies when it is on one line or the other, but not on both. Think about which collection operation drops what the two have in common.",
          "Turn each line into a set. There is an operation that keeps the items that are in exactly one of two sets. Sort the result, and handle the empty case on its own.",
          "first = set(map(int, input().split()))\nsecond = set(map(int, input().split()))\n\nresult = sorted(first ^ second)\nif result:\n    print(*result)\nelse:\n    print(\"none\")"
        ],
        explanation:
          "Keep a number only if it is on exactly one of the two lines. Numbers on both lines are dropped, and numbers repeated on one line still count once. Print the answer in increasing order, or the word none when nothing is left.",
        solution:
          "first = set(map(int, input().split()))\nsecond = set(map(int, input().split()))\n\nresult = sorted(first ^ second)\nif result:\n    print(*result)\nelse:\n    print(\"none\")"
      },
      {
        id: "py-078",
        title: "Subset Check",
        blurb:
          "Read two lines of integers, A and then B. Repeated values do not matter. Print equal if A and B hold the same values; subset if every value of A is in B and B has others as well; superset if every value of B is in A and A has others as well; and neither in any other case.",
        concept: {
          id: "sets",
          name: "sets",
          note: "Store unique values with fast membership checks and whole-collection comparisons."
        },
        rock: 2,
        starterCode:
          "first = set(map(int, input().split()))\nsecond = set(map(int, input().split()))\n\n# Print equal, subset, superset or neither.\n# Write your code here\n",
        example: "Input: 1 2 then 1 2 3 → Output: subset",
        constraints: [
          "Repeated values within a line don't matter, only which values are present",
          "Check equal first, then subset, then superset, since only one label can apply"
        ],
        tests: [
          {
            description: "Input 1 2 then 1 2 3 should produce subset",
            input: "1 2\n1 2 3",
            expectedOutput: "subset"
          },
          {
            description: "Input 5 6 then 6 should produce superset",
            input: "5 6\n6",
            expectedOutput: "superset"
          }
        ],
        hints: [
          "Sets can be compared with each other, much as numbers can. Think about what 'is inside' and 'has the same items' mean for two collections, and check the exact-match case first.",
          "Turn both lines into sets. Comparing two sets with equals checks for identical contents, and the less-than and greater-than comparisons check for a strict subset or superset. Test equal before the others.",
          "first = set(map(int, input().split()))\nsecond = set(map(int, input().split()))\n\nif first == second:\n    print(\"equal\")\nelif first < second:\n    print(\"subset\")\nelif first > second:\n    print(\"superset\")\nelse:\n    print(\"neither\")"
        ],
        explanation:
          "Repeated numbers do not matter, so compare the different values only. Check for equal first, because identical sets are neither a strict subset nor a strict superset. Comparing sizes alone is not enough: two sets of different sizes can still share nothing, or only some values.",
        solution:
          "first = set(map(int, input().split()))\nsecond = set(map(int, input().split()))\n\nif first == second:\n    print(\"equal\")\nelif first < second:\n    print(\"subset\")\nelif first > second:\n    print(\"superset\")\nelse:\n    print(\"neither\")"
      },
      {
        id: "py-079",
        title: "Longest Consecutive Run",
        blurb:
          "Read integers separated by spaces on one line; repeats are possible. Print the length of the longest run of consecutive whole numbers that all appear in the line, in any order.",
        concept: {
          id: "sets",
          name: "sets",
          note: "Store unique values with fast membership checks and whole-collection comparisons."
        },
        rock: 0,
        starterCode:
          "numbers = list(map(int, input().split()))\n\n# Print the length of the longest run of consecutive numbers.\n# Write your code here\n",
        example: "Input: 100 4 200 1 3 2 → Output: 4",
        constraints: [
          "The numbers don't need to appear in order in the input — only consecutive numeric value matters",
          "A single number with no neighbors still counts as a run of length 1"
        ],
        tests: [
          {
            description: "Input 100 4 200 1 3 2 should produce 4",
            input: "100 4 200 1 3 2",
            expectedOutput: "4"
          },
          {
            description: "Input 8 8 should produce 1",
            input: "8 8",
            expectedOutput: "1"
          }
        ],
        hints: [
          "A run needs every number between its first and last value to be present. Think about how to look a number up very quickly, and about which numbers can be the start of a run.",
          "Put the numbers in a set, so repeats disappear and lookups are quick. A number starts a run when the number one below it is not in the set. From a start, keep stepping up while the next number is in the set, and remember the longest run.",
          "numbers = list(map(int, input().split()))\n\nvalues = set(numbers)\nbest = 0\nfor v in values:\n    if v - 1 not in values:\n        length = 1\n        while v + length in values:\n            length += 1\n        best = max(best, length)\nprint(best)"
        ],
        explanation:
          "Only numbers that follow each other with no gaps count: a gap of even one number ends the run. Repeated values count once, and the order in which the numbers were typed does not matter. The longest run might not be the one at the smallest number. A single number is a run of length 1.",
        solution:
          "numbers = list(map(int, input().split()))\n\nvalues = set(numbers)\nbest = 0\nfor v in values:\n    if v - 1 not in values:\n        length = 1\n        while v + length in values:\n            length += 1\n        best = max(best, length)\nprint(best)"
      },
      {
        id: "py-080",
        title: "Unique Pairs",
        blurb:
          "The first line holds n. Each of the next n lines holds two integers. Two pairs are the same if they hold the same two numbers in either order, so 3 5 and 5 3 are the same pair. Print how many different pairs there are.",
        concept: {
          id: "sets",
          name: "sets",
          note: "Store unique values with fast membership checks and whole-collection comparisons."
        },
        rock: 1,
        starterCode:
          "n = int(input())\npairs = []\nfor _ in range(n):\n    a, b = map(int, input().split())\n    pairs.append((a, b))\n\n# Print how many different pairs there are, ignoring the order inside a pair.\n# Write your code here\n",
        example: "Input: 3 then 1 2 then 2 1 then 3 3 → Output: 2",
        constraints: [
          "Treat a pair and its reverse (3 5 vs 5 3) as the same pair",
          "A pair with the same number twice (like 3 3) is still a valid, single pair"
        ],
        tests: [
          {
            description: "Input 3 then 1 2 then 2 1 then 3 3 should produce 2",
            input: "3\n1 2\n2 1\n3 3",
            expectedOutput: "2"
          },
          {
            description: "Input 1 then 4 9 should produce 1",
            input: "1\n4 9",
            expectedOutput: "1"
          }
        ],
        hints: [
          "Two pairs are the same when they hold the same numbers, whichever way round. Decide on one standard way to write each pair, so that equal pairs look identical.",
          "Turn each pair into a form where the order of its two numbers no longer matters, such as a sorted tuple, and put those into a set. The size of the set is the answer.",
          "n = int(input())\npairs = []\nfor _ in range(n):\n    a, b = map(int, input().split())\n    pairs.append((a, b))\n\nprint(len({tuple(sorted(p)) for p in pairs}))"
        ],
        explanation:
          "A pair and its reverse are the same pair, so they count once, while a pair of two equal numbers is still a valid pair that counts. Count different pairs, not different numbers and not the number of lines read. Print only the count.",
        solution:
          "n = int(input())\npairs = []\nfor _ in range(n):\n    a, b = map(int, input().split())\n    pairs.append((a, b))\n\nprint(len({tuple(sorted(p)) for p in pairs}))"
      },
      {
        id: "py-081",
        title: "Look It Up",
        blurb:
          "The dictionary ages already holds the ages of four people: ana is 31, ben is 27, cy is 45 and dee is 19. Read a name and print that person's age. If the name is not in the dictionary, print unknown. Capital and small letters make different names.",
        concept: {
          id: "dictionaries",
          name: "dictionaries",
          note: "Pair keys with values and look values up by their key."
        },
        rock: 2,
        starterCode:
          "ages = {\"ana\": 31, \"ben\": 27, \"cy\": 45, \"dee\": 19}\nname = input()\n\n# Print the age, or unknown if the name is not in the dictionary.\n# Write your code here\n",
        example: "Input: ben → Output: 27",
        constraints: [
          "Print \"unknown\" exactly for any name not in the dictionary",
          "Names are case-sensitive: Ana and ana are different keys"
        ],
        tests: [
          {
            description: "Input ben should produce 27",
            input: "ben",
            expectedOutput: "27"
          },
          {
            description: "Input eve should produce unknown",
            input: "eve",
            expectedOutput: "unknown"
          }
        ],
        hints: [
          "A dictionary finds a value from its key. Think about what should happen when the key is missing.",
          "Square brackets with a missing key stop the program with an error. The get method returns a value you choose when the key is missing, so give it the word to print.",
          "ages = {\"ana\": 31, \"ben\": 27, \"cy\": 45, \"dee\": 19}\nname = input()\n\nprint(ages.get(name, \"unknown\"))"
        ],
        explanation:
          "Look the name up exactly as typed: capital and small letters make different keys. For a name that is not there, print the word unknown, not an error and not None. Print only the age.",
        solution:
          "ages = {\"ana\": 31, \"ben\": 27, \"cy\": 45, \"dee\": 19}\nname = input()\n\nprint(ages.get(name, \"unknown\"))"
      },
      {
        id: "py-082",
        title: "Phone Book",
        blurb:
          "The first line holds n. The next n lines each hold a name and a phone number, separated by a space. One more line then holds a name to look up. Print that name's number, or not found if the name is not in the book. If a name appears more than once, the last number wins.",
        concept: {
          id: "dictionaries",
          name: "dictionaries",
          note: "Pair keys with values and look values up by their key."
        },
        rock: 0,
        starterCode:
          "n = int(input())\nlines = [input().split() for _ in range(n)]\nquery = input()\n\n# Build a dictionary from lines, then print the number for query, or not found.\n# Write your code here\n",
        example: "Input: 2 then ana 555 then ben 777 then ben → Output: 777",
        constraints: [
          "When a name appears more than once, only its last number should be kept",
          "Print \"not found\" exactly when the queried name isn't in the book"
        ],
        tests: [
          {
            description: "Input 2 then ana 555 then ben 777 then ben should produce 777",
            input: "2\nana 555\nben 777\nben",
            expectedOutput: "777"
          },
          {
            description: "Input 1 then ana 555 then cy should produce not found",
            input: "1\nana 555\ncy",
            expectedOutput: "not found"
          }
        ],
        hints: [
          "A dictionary is a good fit: names are the keys and numbers are the values. Think about what happens when the same key is stored twice.",
          "Go through the lines and store each number under its name; storing under an existing key replaces the old value. When looking up, use the method that lets you choose what to return for a missing key.",
          "n = int(input())\nlines = [input().split() for _ in range(n)]\nquery = input()\n\nbook = {}\nfor name, number in lines:\n    book[name] = number\nprint(book.get(query, \"not found\"))"
        ],
        explanation:
          "Store each number under its name, so a later line for the same name replaces the earlier number. Keep the numbers as text: a number that starts with a zero must print with that zero. For a name that is not in the book, print not found exactly like that.",
        solution:
          "n = int(input())\nlines = [input().split() for _ in range(n)]\nquery = input()\n\nbook = {}\nfor name, number in lines:\n    book[name] = number\nprint(book.get(query, \"not found\"))"
      },
      {
        id: "py-083",
        title: "Count Entries",
        blurb:
          "The first line holds n. The next n lines each hold a key and a value, separated by a space. Store them in a dictionary, where a key that comes again replaces its old value. Print how many entries the dictionary ends up with.",
        concept: {
          id: "dictionaries",
          name: "dictionaries",
          note: "Pair keys with values and look values up by their key."
        },
        rock: 1,
        starterCode:
          "n = int(input())\nlines = [input().split() for _ in range(n)]\n\n# Store the pairs in a dictionary, then print how many entries it has.\n# Write your code here\n",
        example: "Input: 3 then a 1 then b 2 then a 3 → Output: 2",
        constraints: [
          "A key seen again replaces the old value rather than adding a new entry",
          "Count the number of distinct keys left, not the number of lines read"
        ],
        tests: [
          {
            description: "Input 3 then a 1 then b 2 then a 3 should produce 2",
            input: "3\na 1\nb 2\na 3",
            expectedOutput: "2"
          },
          {
            description: "Input 1 then z 9 should produce 1",
            input: "1\nz 9",
            expectedOutput: "1"
          }
        ],
        hints: [
          "Each key can be stored only once, however many times it comes up. Think about what the dictionary does when a key already exists.",
          "Store every line with the key in square brackets: an existing key keeps its place and just gets a new value. The built-in len gives the number of entries.",
          "n = int(input())\nlines = [input().split() for _ in range(n)]\n\nentries = {}\nfor key, value in lines:\n    entries[key] = value\nprint(len(entries))"
        ],
        explanation:
          "A key that comes again replaces its old entry instead of adding a new one, so the answer is the number of different keys, not the number of lines. Do not count values: different keys can share a value. Print only the count.",
        solution:
          "n = int(input())\nlines = [input().split() for _ in range(n)]\n\nentries = {}\nfor key, value in lines:\n    entries[key] = value\nprint(len(entries))"
      },
      {
        id: "py-084",
        title: "Total of Values",
        blurb:
          "The first line holds n. The next n lines each hold a key and an integer value, separated by a space. Store them in a dictionary, where a key that comes again replaces its old value. Print the sum of the values left in the dictionary.",
        concept: {
          id: "dictionaries",
          name: "dictionaries",
          note: "Pair keys with values and look values up by their key."
        },
        rock: 2,
        starterCode:
          "n = int(input())\nlines = [input().split() for _ in range(n)]\n\n# Store the pairs in a dictionary, then print the sum of its values.\n# Write your code here\n",
        example: "Input: 3 then a 5 then b 2 then a 1 → Output: 3",
        constraints: [
          "A repeated key replaces its value, so only the last value for that key should be summed",
          "Sum only the values that remain in the dictionary after all replacements"
        ],
        tests: [
          {
            description: "Input 3 then a 5 then b 2 then a 1 should produce 3",
            input: "3\na 5\nb 2\na 1",
            expectedOutput: "3"
          },
          {
            description: "Input 1 then q 8 should produce 8",
            input: "1\nq 8",
            expectedOutput: "8"
          }
        ],
        hints: [
          "Only the final value of each key counts. Think about what the dictionary keeps when a key is stored twice.",
          "Store each line under its key, turning the value into an integer, so later lines replace earlier ones. A dictionary can hand you all of its values at once, and the built-in sum adds them.",
          "n = int(input())\nlines = [input().split() for _ in range(n)]\n\nentries = {}\nfor key, value in lines:\n    entries[key] = int(value)\nprint(sum(entries.values()))"
        ],
        explanation:
          "When a key comes again its old value is replaced, so the old value must not be counted: add up the values left in the dictionary, not the values on every line. Turn the values into integers before adding, and remember that negative values count too.",
        solution:
          "n = int(input())\nlines = [input().split() for _ in range(n)]\n\nentries = {}\nfor key, value in lines:\n    entries[key] = int(value)\nprint(sum(entries.values()))"
      },
      {
        id: "py-085",
        title: "Word Count",
        blurb:
          "Read one line of words separated by spaces. Print each different word with how many times it appears, one per line as word count, in alphabetical order. Capital letters make different words, so The and the are two words.",
        concept: {
          id: "dictionaries",
          name: "dictionaries",
          note: "Pair keys with values and look values up by their key."
        },
        rock: 0,
        starterCode:
          "words = input().split()\n\n# Print each different word and its count, in alphabetical order.\n# Write your code here\n",
        example: "Input: b a b → Output: a 1 then b 2",
        constraints: [
          "Capital and lowercase letters make different words (The and the are separate)",
          "Print the words in alphabetical order, one per line, as word count"
        ],
        tests: [
          {
            description: "Input b a b should produce a 1 then b 2",
            input: "b a b",
            expectedOutput: "a 1\nb 2"
          },
          {
            description: "Input to be to should produce be 1 then to 2",
            input: "to be to",
            expectedOutput: "be 1\nto 2"
          }
        ],
        hints: [
          "Each different word needs its own counter. Think about a collection that connects a word to a number.",
          "Use a dictionary with the words as keys and the counts as values; read the current count, add one, and store it back. A dictionary has no order you can rely on for output, so sort the keys before printing.",
          "words = input().split()\n\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1\nfor w in sorted(counts):\n    print(w, counts[w])"
        ],
        explanation:
          "Count every occurrence, keeping capital and small letters apart, and print each word once with its count, as the word followed by the number. The lines must be in alphabetical order, not in the order the words first appeared, and not by how common they are.",
        solution:
          "words = input().split()\n\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1\nfor w in sorted(counts):\n    print(w, counts[w])"
      },
      {
        id: "py-086",
        title: "Most Common Word",
        blurb:
          "Read one line of words separated by spaces. Print the word that appears most often. If several words tie for the most, print the one that comes first in alphabetical order.",
        concept: {
          id: "dictionaries",
          name: "dictionaries",
          note: "Pair keys with values and look values up by their key."
        },
        rock: 1,
        starterCode:
          "words = input().split()\n\n# Print the most common word; on a tie, the alphabetically first.\n# Write your code here\n",
        example: "Input: b a b a c → Output: a",
        constraints: [
          "On a tie for the highest count, print whichever word comes first alphabetically",
          "Count every occurrence of a word, including repeats"
        ],
        tests: [
          {
            description: "Input b a b a c should produce a",
            input: "b a b a c",
            expectedOutput: "a"
          },
          {
            description: "Input hello hello world should produce hello",
            input: "hello hello world",
            expectedOutput: "hello"
          }
        ],
        hints: [
          "First find out how often each word appears, then pick the winner. Think about what to do when two words appear equally often.",
          "Count the words with a dictionary. Find the highest count, collect the words that have it, and pick the alphabetically smallest of those.",
          "words = input().split()\n\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1\nbest = max(counts.values())\nprint(min(w for w in counts if counts[w] == best))"
        ],
        explanation:
          "The word that appears most often wins, and when words tie the alphabetically first one is printed, not the one typed first. Print the word itself, not how many times it appears, and do not pick by word length or by alphabet alone.",
        solution:
          "words = input().split()\n\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1\nbest = max(counts.values())\nprint(min(w for w in counts if counts[w] == best))"
      },
      {
        id: "py-087",
        title: "Group by Length",
        blurb:
          "Read one line of words separated by spaces. Group the words by their length. Print one line per length, from the shortest to the longest, as the length, a colon, and then the words of that length in the order they were typed, separated by spaces. A word that appears twice is listed twice.",
        concept: {
          id: "dictionaries",
          name: "dictionaries",
          note: "Pair keys with values and look values up by their key."
        },
        rock: 2,
        starterCode:
          "words = input().split()\n\n# Print one line per word length, shortest first: 2: to be or to\n# Write your code here\n",
        example: "Input: to be or not to → Output: 2: to be or to then 3: not",
        constraints: [
          "Order the lengths from shortest to longest",
          "Within a length group, keep the words in the order they were typed, including duplicates"
        ],
        tests: [
          {
            description: "Input to be or not to should produce 2: to be or to then 3: not",
            input: "to be or not to",
            expectedOutput: "2: to be or to\n3: not"
          },
          {
            description: "Input a bb should produce 1: a then 2: bb",
            input: "a bb",
            expectedOutput: "1: a\n2: bb"
          }
        ],
        hints: [
          "Words of the same length belong together, and each length needs its own list. Think about a collection whose keys are lengths.",
          "Use a dictionary whose keys are lengths and whose values are lists of words. For each word, add it to the list for its length, creating the list the first time. Go through the keys in increasing order when printing.",
          "words = input().split()\n\ngroups = {}\nfor w in words:\n    groups.setdefault(len(w), []).append(w)\nfor length in sorted(groups):\n    print(str(length) + \":\", *groups[length])"
        ],
        explanation:
          "Group by length, list the words in the order they were typed, and keep repeated words. The lines go from the shortest length to the longest, not in the order the lengths first appeared. Write each line as the length, a colon, a space and the words.",
        solution:
          "words = input().split()\n\ngroups = {}\nfor w in words:\n    groups.setdefault(len(w), []).append(w)\nfor length in sorted(groups):\n    print(str(length) + \":\", *groups[length])"
      },
      {
        id: "py-088",
        title: "Merge Inventories",
        blurb:
          "Two stores list their stock. The first line holds n, followed by n lines of an item and a quantity for store A. Then a line holds m, followed by m lines of an item and a quantity for store B. Add up the quantities of every item, including items that appear several times in the same store. Print each item with its total, one per line as item quantity, in alphabetical order of the item.",
        concept: {
          id: "dictionaries",
          name: "dictionaries",
          note: "Pair keys with values and look values up by their key."
        },
        rock: 0,
        starterCode:
          "n = int(input())\nstore_a = [input().split() for _ in range(n)]\nm = int(input())\nstore_b = [input().split() for _ in range(m)]\n\n# Print every item with its total quantity, in alphabetical order.\n# Write your code here\n",
        example: "Input: 2 then apple 3 then pear 2 then 2 then apple 4 then fig 1 → Output: apple 7 then fig 1 then pear 2",
        constraints: [
          "Add quantities together rather than overwriting, even for repeats within the same store",
          "Print every item from both stores combined, in alphabetical order of the item name"
        ],
        tests: [
          {
            description: "Input 2 then apple 3 then pear 2 then 2 then apple 4 then fig 1 should produce apple 7 then fig 1 then pear 2",
            input: "2\napple 3\npear 2\n2\napple 4\nfig 1",
            expectedOutput: "apple 7\nfig 1\npear 2"
          },
          {
            description: "Input 1 then a 1 then 1 then b 2 should produce a 1 then b 2",
            input: "1\na 1\n1\nb 2",
            expectedOutput: "a 1\nb 2"
          }
        ],
        hints: [
          "Both stores feed one running total per item. Think about a collection that remembers a total for each item name.",
          "Go through the lines of both stores with one dictionary: the new total for an item is its old total, or 0 if it is new, plus the quantity. Turn quantities into integers, and sort the keys before printing.",
          "n = int(input())\nstore_a = [input().split() for _ in range(n)]\nm = int(input())\nstore_b = [input().split() for _ in range(m)]\n\ntotals = {}\nfor item, qty in store_a + store_b:\n    totals[item] = totals.get(item, 0) + int(qty)\nfor item in sorted(totals):\n    print(item, totals[item])"
        ],
        explanation:
          "Add the quantities instead of replacing them: the same item may appear in both stores and several times inside one store, and every line counts. Items found in only one store still belong in the output. Print one line per item as the name and its total, in alphabetical order.",
        solution:
          "n = int(input())\nstore_a = [input().split() for _ in range(n)]\nm = int(input())\nstore_b = [input().split() for _ in range(m)]\n\ntotals = {}\nfor item, qty in store_a + store_b:\n    totals[item] = totals.get(item, 0) + int(qty)\nfor item in sorted(totals):\n    print(item, totals[item])"
      },
      {
        id: "py-089",
        title: "Two Sum",
        blurb:
          "The first line holds integers separated by spaces. The second line holds a target. Exactly one pair of different positions i and j, with i smaller than j, has numbers[i] + numbers[j] equal to the target. Print i and j separated by a space, counting positions from 0.",
        concept: {
          id: "dictionaries",
          name: "dictionaries",
          note: "Pair keys with values and look values up by their key."
        },
        rock: 1,
        starterCode:
          "numbers = list(map(int, input().split()))\ntarget = int(input())\n\n# Print the two positions i and j, as: i j\n# Write your code here\n",
        example: "Input: 2 7 11 15 then 9 → Output: 0 1",
        constraints: [
          "There is exactly one valid pair of positions, so you can stop once it's found",
          "Print the earlier position first, then the later one"
        ],
        tests: [
          {
            description: "Input 2 7 11 15 then 9 should produce 0 1",
            input: "2 7 11 15\n9",
            expectedOutput: "0 1"
          },
          {
            description: "Input 5 1 4 then 9 should produce 0 2",
            input: "5 1 4\n9",
            expectedOutput: "0 2"
          }
        ],
        hints: [
          "For each number, the partner it needs is fixed by the target. Think about how to find out quickly whether that partner has already been seen, and where.",
          "Go through the numbers once with a dictionary from each value seen so far to its position. For each number, look up the target minus that number before storing the number itself.",
          "numbers = list(map(int, input().split()))\ntarget = int(input())\n\nseen = {}\nfor j, n in enumerate(numbers):\n    if target - n in seen:\n        print(seen[target - n], j)\n        break\n    seen[n] = j"
        ],
        explanation:
          "Print positions, counting from 0, not the numbers themselves, with the earlier position first. A position cannot be used twice, so check for the partner before storing the current number. The two numbers do not have to be neighbours, and they may be equal as long as they sit at different positions.",
        solution:
          "numbers = list(map(int, input().split()))\ntarget = int(input())\n\nseen = {}\nfor j, n in enumerate(numbers):\n    if target - n in seen:\n        print(seen[target - n], j)\n        break\n    seen[n] = j"
      },
      {
        id: "py-090",
        title: "Anagram Groups",
        blurb:
          "Read one line of words separated by spaces. Words belong to the same group when they use exactly the same letters, like listen and silent. Print one line per group: the words of the group in alphabetical order, separated by spaces, with each different word listed only once. Print the groups in alphabetical order of their first word.",
        concept: {
          id: "dictionaries",
          name: "dictionaries",
          note: "Pair keys with values and look values up by their key."
        },
        rock: 2,
        starterCode:
          "words = input().split()\n\n# Print one line per group of anagrams.\n# Write your code here\n",
        example: "Input: listen silent enlist google gogole → Output: enlist listen silent then gogole google",
        constraints: [
          "Two words are anagrams only if they use exactly the same letters the same number of times",
          "Print each group's words in alphabetical order, and print the groups in alphabetical order of their first word"
        ],
        tests: [
          {
            description: "Input listen silent enlist google gogole should produce enlist listen silent then gogole google",
            input: "listen silent enlist google gogole",
            expectedOutput: "enlist listen silent\ngogole google"
          },
          {
            description: "Input one two three should produce one then three then two",
            input: "one two three",
            expectedOutput: "one\nthree\ntwo"
          }
        ],
        hints: [
          "Words that are anagrams of each other look the same once their letters are put in order. Think about using that ordered form as the label of a group.",
          "Use a dictionary whose keys are the sorted letters of a word and whose values are lists of the words with those letters. Remove repeated words first, sort each list, then sort the lines before printing.",
          "words = input().split()\n\ngroups = {}\nfor w in set(words):\n    groups.setdefault(\"\".join(sorted(w)), []).append(w)\nlines = [\" \".join(sorted(g)) for g in groups.values()]\nfor line in sorted(lines):\n    print(line)"
        ],
        explanation:
          "Two words are in one group when they have the same letters in any order, so use the word's sorted letters as the group label. List each different word once, sort the words inside each group, and print the groups ordered by their first word, not in the order they were typed.",
        solution:
          "words = input().split()\n\ngroups = {}\nfor w in set(words):\n    groups.setdefault(\"\".join(sorted(w)), []).append(w)\nlines = [\" \".join(sorted(g)) for g in groups.values()]\nfor line in sorted(lines):\n    print(line)"
      },
      {
        id: "py-091",
        title: "Safe Number",
        blurb:
          "Read one line. If it is a whole number, print that number; otherwise print invalid. A whole number may start with a minus or a plus sign.",
        concept: {
          id: "errors",
          name: "errors",
          note: "Handle bad or unexpected input without letting the program crash."
        },
        rock: 0,
        starterCode:
          "text = input()\n\n# Print the whole number, or invalid if the text is not a whole number.\n# Write your code here\n",
        example: "Input: 12 → Output: 12",
        constraints: [
          "A leading + or - sign is still a valid whole number",
          "Print \"invalid\" exactly for anything that isn't a whole number, instead of letting the program crash"
        ],
        tests: [
          {
            description: "Input 12 should produce 12",
            input: "12",
            expectedOutput: "12"
          },
          {
            description: "Input twelve should produce invalid",
            input: "twelve",
            expectedOutput: "invalid"
          }
        ],
        hints: [
          "Turning text into a whole number fails with an error when the text is not a whole number. Think about how to catch that error instead of letting the program stop.",
          "Put the conversion inside try, and catch ValueError with except to give the fallback word.",
          "text = input()\n\ntry:\n    print(int(text))\nexcept ValueError:\n    print(\"invalid\")"
        ],
        explanation:
          "Convert the line to a whole number and show the number itself, so a plus sign or leading zeros disappear. Text that is not a whole number, such as a decimal, two numbers or words, gets the word invalid in small letters. The program must never stop with an error.",
        solution:
          "text = input()\n\ntry:\n    print(int(text))\nexcept ValueError:\n    print(\"invalid\")"
      },
      {
        id: "py-092",
        title: "Divide Safely",
        blurb:
          "Read two integers a and b on one line. Print a divided by b, rounded down to a whole number. If b is 0, print cannot divide instead of crashing.",
        concept: {
          id: "errors",
          name: "errors",
          note: "Handle bad or unexpected input without letting the program crash."
        },
        rock: 1,
        starterCode:
          "a, b = map(int, input().split())\n\n# Print a divided by b rounded down, or cannot divide when b is 0.\n# Write your code here\n",
        example: "Input: 9 3 → Output: 3",
        constraints: [
          "Round the division down, like Python's // operator does",
          "Catch division by zero and print \"cannot divide\" instead of crashing"
        ],
        tests: [
          {
            description: "Input 9 3 should produce 3",
            input: "9 3",
            expectedOutput: "3"
          },
          {
            description: "Input 4 0 should produce cannot divide",
            input: "4 0",
            expectedOutput: "cannot divide"
          }
        ],
        hints: [
          "Dividing by zero stops the program with an error. Think about how to catch that error and print a message instead.",
          "Put the division inside try and catch ZeroDivisionError with except. The double slash operator divides and rounds down.",
          "a, b = map(int, input().split())\n\ntry:\n    print(a // b)\nexcept ZeroDivisionError:\n    print(\"cannot divide\")"
        ],
        explanation:
          "Divide with the double slash so the result is a whole number rounded down, which for negative results means the smaller whole number, not toward zero. Dividing by zero must print cannot divide in small letters instead of crashing, and zero divided by a normal number is just zero.",
        solution:
          "a, b = map(int, input().split())\n\ntry:\n    print(a // b)\nexcept ZeroDivisionError:\n    print(\"cannot divide\")"
      },
      {
        id: "py-093",
        title: "Pick a Position",
        blurb:
          "The first line holds some words separated by spaces. The second line holds a position, counting from 0, which is never negative. Print the word at that position. If the list has no word at that position, print out of range.",
        concept: {
          id: "errors",
          name: "errors",
          note: "Handle bad or unexpected input without letting the program crash."
        },
        rock: 2,
        starterCode:
          "words = input().split()\nposition = int(input())\n\n# Print the word at the position, or out of range.\n# Write your code here\n",
        example: "Input: red green blue then 1 → Output: green",
        constraints: [
          "The position is never negative, but it can still be beyond the end of the list",
          "Print \"out of range\" exactly when there's no word at that position"
        ],
        tests: [
          {
            description: "Input red green blue then 1 should produce green",
            input: "red green blue\n1",
            expectedOutput: "green"
          },
          {
            description: "Input red green then 5 should produce out of range",
            input: "red green\n5",
            expectedOutput: "out of range"
          }
        ],
        hints: [
          "Asking a list for a position that does not exist raises an error. Think about which error that is and how to catch it.",
          "Wrap the lookup in try and catch IndexError, then give the fallback text in the except part.",
          "words = input().split()\nposition = int(input())\n\ntry:\n    print(words[position])\nexcept IndexError:\n    print(\"out of range\")"
        ],
        explanation:
          "Positions count from 0, so a list of three words has positions 0, 1 and 2 and nothing at position 3. Print the word when it exists; otherwise print out of range in small letters, not the last word and not an error.",
        solution:
          "words = input().split()\nposition = int(input())\n\ntry:\n    print(words[position])\nexcept IndexError:\n    print(\"out of range\")"
      },
      {
        id: "py-094",
        title: "Always Say Done",
        blurb:
          "Read one line. If it is a whole number, print ok and the number, separated by a space. Otherwise print bad input. Either way, finish by printing done on its own line.",
        concept: {
          id: "errors",
          name: "errors",
          note: "Handle bad or unexpected input without letting the program crash."
        },
        rock: 0,
        starterCode:
          "text = input()\n\n# Print ok and the number, or bad input, and always finish with done.\n# Write your code here\n",
        example: "Input: 5 → Output: ok 5 then done",
        constraints: [
          "Print \"done\" on the final line no matter which branch was taken",
          "Only one of \"ok ...\" or \"bad input\" should be printed before it, never both"
        ],
        tests: [
          {
            description: "Input 5 should produce ok 5 then done",
            input: "5",
            expectedOutput: "ok 5\ndone"
          },
          {
            description: "Input hello should produce bad input then done",
            input: "hello",
            expectedOutput: "bad input\ndone"
          }
        ],
        hints: [
          "Some code has to run whether or not an error happened. Python has a block made for exactly that.",
          "After try and except, add a finally block, which runs in both cases. An else block runs only when no error happened.",
          "text = input()\n\ntry:\n    n = int(text)\nexcept ValueError:\n    print(\"bad input\")\nelse:\n    print(\"ok\", n)\nfinally:\n    print(\"done\")"
        ],
        explanation:
          "Print ok and the number when the line is a whole number, and bad input when it is not. In both cases the last line is done. The number is printed as a number, so leading zeros disappear, and a decimal is not a whole number.",
        solution:
          "text = input()\n\ntry:\n    n = int(text)\nexcept ValueError:\n    print(\"bad input\")\nelse:\n    print(\"ok\", n)\nfinally:\n    print(\"done\")"
      },
      {
        id: "py-095",
        title: "Sum the Valid Ones",
        blurb:
          "Read one line of tokens separated by spaces. Add up the tokens that are whole numbers (a minus or plus sign is allowed) and count the tokens that are not. Print the total, a space, and the number of skipped tokens.",
        concept: {
          id: "errors",
          name: "errors",
          note: "Handle bad or unexpected input without letting the program crash."
        },
        rock: 1,
        starterCode:
          "tokens = input().split()\n\n# Print the total of the whole numbers and how many tokens were skipped.\n# Write your code here\n",
        example: "Input: 3 x 4 → Output: 7 1",
        constraints: [
          "A token with a leading + or - sign still counts as a whole number",
          "Print the total first, then the count of skipped tokens, separated by a space"
        ],
        tests: [
          {
            description: "Input 3 x 4 should produce 7 1",
            input: "3 x 4",
            expectedOutput: "7 1"
          },
          {
            description: "Input 5 5.5 should produce 5 1",
            input: "5 5.5",
            expectedOutput: "5 1"
          }
        ],
        hints: [
          "Check each token on its own, so one bad token does not spoil the rest. Think about how to try a conversion without stopping the program.",
          "Inside the loop, try the conversion and add the number to the total; in the except part, count a skipped token instead.",
          "tokens = input().split()\n\ntotal = 0\nskipped = 0\nfor t in tokens:\n    try:\n        total += int(t)\n    except ValueError:\n        skipped += 1\nprint(total, skipped)"
        ],
        explanation:
          "Add up only the tokens that are whole numbers, including negative ones and ones with a plus sign. Everything else counts as skipped, including decimals and text that only looks like a number. Go on to the next token after a bad one. Print the total, a space and the skipped count.",
        solution:
          "tokens = input().split()\n\ntotal = 0\nskipped = 0\nfor t in tokens:\n    try:\n        total += int(t)\n    except ValueError:\n        skipped += 1\nprint(total, skipped)"
      },
      {
        id: "py-096",
        title: "Check Each Age",
        blurb:
          "The first line holds n. The next n lines each hold an age. For each line print one word: ok if it is a whole number from 0 to 120 (both included), out of range if it is a whole number outside that, and invalid if it is not a whole number at all.",
        concept: {
          id: "errors",
          name: "errors",
          note: "Handle bad or unexpected input without letting the program crash."
        },
        rock: 2,
        starterCode:
          "n = int(input())\nlines = [input() for _ in range(n)]\n\n# Print ok, invalid or out of range for each line.\n# Write your code here\n",
        example: "Input: 2 then 30 then old → Output: ok then invalid",
        constraints: [
          "Check whether it's a whole number at all before checking whether it's in range",
          "The range 0 to 120 is inclusive on both ends"
        ],
        tests: [
          {
            description: "Input 2 then 30 then old should produce ok then invalid",
            input: "2\n30\nold",
            expectedOutput: "ok\ninvalid"
          },
          {
            description: "Input 2 then 130 then 5 should produce out of range then ok",
            input: "2\n130\n5",
            expectedOutput: "out of range\nok"
          }
        ],
        hints: [
          "Three outcomes are possible and they need different checks. First deal with text that is not a number, then with numbers outside the limits.",
          "Catch ValueError around the conversion and go on to the next line there. Once the conversion worked, compare the number with the limits, both of them included.",
          "n = int(input())\nlines = [input() for _ in range(n)]\n\nfor text in lines:\n    try:\n        age = int(text)\n    except ValueError:\n        print(\"invalid\")\n        continue\n    if 0 <= age <= 120:\n        print(\"ok\")\n    else:\n        print(\"out of range\")"
        ],
        explanation:
          "Each line gets exactly one word. Text that is not a whole number, including decimals and things like a number with an e, is invalid. A whole number from 0 up to and including 120 is ok, and any other whole number, even a negative one, is out of range. Both ends of the range are allowed.",
        solution:
          "n = int(input())\nlines = [input() for _ in range(n)]\n\nfor text in lines:\n    try:\n        age = int(text)\n    except ValueError:\n        print(\"invalid\")\n        continue\n    if 0 <= age <= 120:\n        print(\"ok\")\n    else:\n        print(\"out of range\")"
      },
      {
        id: "py-097",
        title: "Cash Machine",
        blurb:
          "The first line holds a balance and the second line holds withdrawals separated by spaces. Go through the withdrawals in order. If a withdrawal is more than the current balance, print denied and keep the balance. Otherwise take the money out and print the new balance. Taking out exactly the whole balance is allowed.",
        concept: {
          id: "errors",
          name: "errors",
          note: "Handle bad or unexpected input without letting the program crash."
        },
        rock: 0,
        starterCode:
          "balance = int(input())\namounts = list(map(int, input().split()))\n\n# Print the new balance after each withdrawal, or denied.\n# Write your code here\n",
        example: "Input: 100 then 30 50 40 → Output: 70 then 20 then denied",
        constraints: [
          "Withdrawing the exact remaining balance is allowed and should succeed",
          "Once a withdrawal is denied, the balance stays unchanged for the next one"
        ],
        tests: [
          {
            description: "Input 100 then 30 50 40 should produce 70 then 20 then denied",
            input: "100\n30 50 40",
            expectedOutput: "70\n20\ndenied"
          },
          {
            description: "Input 5 then 6 should produce denied",
            input: "5\n6",
            expectedOutput: "denied"
          }
        ],
        hints: [
          "Refusing a withdrawal can be done by raising an error and catching it where the withdrawal is made. Think about what must stay unchanged when it is refused.",
          "Write a function that raises ValueError when the amount is more than the balance. Call it inside try, show the new balance when it works, and give the refusal in the except part.",
          "balance = int(input())\namounts = list(map(int, input().split()))\n\ndef withdraw(balance, amount):\n    if amount > balance:\n        raise ValueError(\"insufficient funds\")\n    return balance - amount\n\nfor amount in amounts:\n    try:\n        balance = withdraw(balance, amount)\n        print(balance)\n    except ValueError:\n        print(\"denied\")"
        ],
        explanation:
          "A withdrawal that is more than the balance is denied and the balance stays as it was, so the next withdrawal starts from the unchanged balance. Taking out exactly the whole balance is allowed. Go on with the next withdrawal after a denied one, and print the balance that is left after each good one.",
        solution:
          "balance = int(input())\namounts = list(map(int, input().split()))\n\ndef withdraw(balance, amount):\n    if amount > balance:\n        raise ValueError(\"insufficient funds\")\n    return balance - amount\n\nfor amount in amounts:\n    try:\n        balance = withdraw(balance, amount)\n        print(balance)\n    except ValueError:\n        print(\"denied\")"
      },
      {
        id: "py-098",
        title: "Parse the Pairs",
        blurb:
          "The first line holds n. The next n lines each hold a pair written as key=value, with no spaces. For each line, if it has exactly one equals sign, print the key, then -> with a space on each side, then the value. If it has no equals sign or more than one, print bad line.",
        concept: {
          id: "errors",
          name: "errors",
          note: "Handle bad or unexpected input without letting the program crash."
        },
        rock: 1,
        starterCode:
          "n = int(input())\nlines = [input() for _ in range(n)]\n\n# Print key -> value for each good line, or bad line.\n# Write your code here\n",
        example: "Input: 2 then name=Ana then oops → Output: name -> Ana then bad line",
        constraints: [
          "A line must have exactly one equals sign to be valid; zero or more than one means \"bad line\"",
          "Put exactly one space on each side of the arrow in the output"
        ],
        tests: [
          {
            description: "Input 2 then name=Ana then oops should produce name -> Ana then bad line",
            input: "2\nname=Ana\noops",
            expectedOutput: "name -> Ana\nbad line"
          },
          {
            description: "Input 1 then k=v should produce k -> v",
            input: "1\nk=v",
            expectedOutput: "k -> v"
          }
        ],
        hints: [
          "Splitting a line at the equals sign gives a list of parts, and unpacking it into two names only works with exactly two parts. Think about what Python does otherwise.",
          "Unpack the result of split into a key and a value inside try; any other number of parts raises ValueError, which you can catch to give the fallback.",
          "n = int(input())\nlines = [input() for _ in range(n)]\n\nfor line in lines:\n    try:\n        key, value = line.split(\"=\")\n        print(key, \"->\", value)\n    except ValueError:\n        print(\"bad line\")"
        ],
        explanation:
          "A line is good only when the equals sign splits it into exactly two parts. Lines with no equals sign, or with more than one, print bad line. Good lines print the key, an arrow made of a dash and a greater-than sign, and the value, with one space around the arrow.",
        solution:
          "n = int(input())\nlines = [input() for _ in range(n)]\n\nfor line in lines:\n    try:\n        key, value = line.split(\"=\")\n        print(key, \"->\", value)\n    except ValueError:\n        print(\"bad line\")"
      },
      {
        id: "py-099",
        title: "Safe Calculator",
        blurb:
          "The first line holds n. The next n lines each hold a calculation written as a, an operator and b, separated by spaces, where the operator is one of + - * /. The slash means division rounded down to a whole number. Print the result of each line. If a line has a problem, print one message instead, using the first problem found in this order: not exactly three words gives error: bad expression; a or b not a whole number gives error: bad number; an operator that is not one of the four gives error: bad operator; dividing by zero gives error: division by zero.",
        concept: {
          id: "errors",
          name: "errors",
          note: "Handle bad or unexpected input without letting the program crash."
        },
        rock: 2,
        starterCode:
          "n = int(input())\nlines = [input() for _ in range(n)]\n\n# Print the result of each line, or the message for its first problem.\n# Write your code here\n",
        example: "Input: 2 then 6 * 7 then 5 / 0 → Output: 42 then error: division by zero",
        constraints: [
          "Check the listed problems in order, and stop at the first one that applies",
          "Division uses floor division (rounds down), matching Python's //"
        ],
        tests: [
          {
            description: "Input 2 then 6 * 7 then 5 / 0 should produce 42 then error: division by zero",
            input: "2\n6 * 7\n5 / 0",
            expectedOutput: "42\nerror: division by zero"
          },
          {
            description: "Input 1 then 2 + x should produce error: bad number",
            input: "1\n2 + x",
            expectedOutput: "error: bad number"
          }
        ],
        hints: [
          "There are four kinds of problem, and some lines have more than one at once, so the order of the checks matters. Re-read the order given in the problem.",
          "Write a function that raises ValueError with the right message for each wrong format, in the required order. Catch ZeroDivisionError separately, and show the message of the other errors.",
          "n = int(input())\nlines = [input() for _ in range(n)]\n\ndef calc(line):\n    parts = line.split()\n    if len(parts) != 3:\n        raise ValueError(\"bad expression\")\n    try:\n        a = int(parts[0])\n        b = int(parts[2])\n    except ValueError:\n        raise ValueError(\"bad number\")\n    op = parts[1]\n    if op not in (\"+\", \"-\", \"*\", \"/\"):\n        raise ValueError(\"bad operator\")\n    if op == \"+\":\n        return a + b\n    if op == \"-\":\n        return a - b\n    if op == \"*\":\n        return a * b\n    return a // b\n\nfor line in lines:\n    try:\n        print(calc(line))\n    except ZeroDivisionError:\n        print(\"error: division by zero\")\n    except ValueError as error:\n        print(\"error:\", error)"
        ],
        explanation:
          "Check each line in this order: three words, whole numbers, a known operator, division by zero. The first problem found decides the message, so a line with a bad operator and a zero divisor reports the operator. Division rounds down, which for negative results means the smaller whole number. Every message starts with error and a colon.",
        solution:
          "n = int(input())\nlines = [input() for _ in range(n)]\n\ndef calc(line):\n    parts = line.split()\n    if len(parts) != 3:\n        raise ValueError(\"bad expression\")\n    try:\n        a = int(parts[0])\n        b = int(parts[2])\n    except ValueError:\n        raise ValueError(\"bad number\")\n    op = parts[1]\n    if op not in (\"+\", \"-\", \"*\", \"/\"):\n        raise ValueError(\"bad operator\")\n    if op == \"+\":\n        return a + b\n    if op == \"-\":\n        return a - b\n    if op == \"*\":\n        return a * b\n    return a // b\n\nfor line in lines:\n    try:\n        print(calc(line))\n    except ZeroDivisionError:\n        print(\"error: division by zero\")\n    except ValueError as error:\n        print(\"error:\", error)"
      },
      {
        id: "py-100",
        title: "Retry Until Valid",
        blurb:
          "Keep reading lines until one holds a whole number from 1 to 100 (both included). Print got, that number, after, the count of bad tries before it, and bad tries, all separated by single spaces. A bad try is any earlier line that is not a whole number or is outside the range. If the lines run out before a good number appears, print gave up after, the count of bad tries, and bad tries. Stop reading as soon as a good number is found.",
        concept: {
          id: "errors",
          name: "errors",
          note: "Handle bad or unexpected input without letting the program crash."
        },
        rock: 0,
        starterCode:
          "# Keep reading lines with input() until a number from 1 to 100 shows up.\n# Write your code here\n",
        example: "Input: abc then 0 then 5 → Output: got 5 after 2 bad tries",
        constraints: [
          "Stop reading as soon as a valid number (1 to 100 inclusive) appears — don't keep reading after that",
          "If the lines run out with no valid number found, report how many bad tries happened before giving up"
        ],
        tests: [
          {
            description: "Input abc then 0 then 5 should produce got 5 after 2 bad tries",
            input: "abc\n0\n5",
            expectedOutput: "got 5 after 2 bad tries"
          },
          {
            description: "Input x then 200 should produce gave up after 2 bad tries",
            input: "x\n200",
            expectedOutput: "gave up after 2 bad tries"
          }
        ],
        hints: [
          "You do not know how many lines there will be. Reading past the last line raises an error, and some lines are not numbers at all.",
          "Use a loop that never ends by itself and leave it with break. Catch EOFError around reading and ValueError around converting, and count a try as bad when the number is outside the range as well.",
          "bad = 0\nwhile True:\n    try:\n        line = input()\n    except EOFError:\n        print(\"gave up after\", bad, \"bad tries\")\n        break\n    try:\n        n = int(line)\n    except ValueError:\n        bad += 1\n        continue\n    if 1 <= n <= 100:\n        print(\"got\", n, \"after\", bad, \"bad tries\")\n        break\n    bad += 1"
        ],
        explanation:
          "Keep reading until a number from 1 to 100 shows up; both ends count. Everything before it, including numbers outside the range and decimals, is a bad try. If the lines run out first, say you gave up and how many bad tries there were. Stop reading once the number is found, so later lines are never looked at.",
        solution:
          "bad = 0\nwhile True:\n    try:\n        line = input()\n    except EOFError:\n        print(\"gave up after\", bad, \"bad tries\")\n        break\n    try:\n        n = int(line)\n    except ValueError:\n        bad += 1\n        continue\n    if 1 <= n <= 100:\n        print(\"got\", n, \"after\", bad, \"bad tries\")\n        break\n    bad += 1"
      }
    ]
  }
};
