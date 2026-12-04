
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
      }
    ]
  }
};
