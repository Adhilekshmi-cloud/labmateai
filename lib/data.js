export const experiments = [
  {
    id: 'exp-1',
    experimentNumber: 1,
    title: 'Find Maximum Element in Array',
    aim: 'To write a C program to find the maximum element in an array of integers.',
    language: 'c',
    difficulty: 'easy',
    code: `#include <stdio.h>

int main() {
    int arr[100], n, i, max;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter %d elements:\\n", n);
    for(i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }

    max = arr[0];
    for(i = 1; i < n; i++) {
        if(arr[i] > max) {
            max = arr[i];
        }
    }

    printf("Maximum element = %d\\n", max);
    return 0;
}`,
    algorithm: [
      'Start',
      'Declare array arr[100], variables n, i, max',
      'Read the number of elements n',
      'Read n elements into the array using a loop',
      'Set max = arr[0]',
      'Loop from i = 1 to n-1',
      'If arr[i] > max, then update max = arr[i]',
      'Print the maximum element',
      'Stop'
    ],
    memorySkeleton: [
      'declare vars (arr, n, i, max)',
      'input n → number of elements',
      'loop: input array elements',
      'max = arr[0] → assume first is max',
      'loop compare: if arr[i] > max → update',
      'print max'
    ],
    revisionSummary: 'Iterate through array comparing each element with current max, update when larger found.',
    commonMistakes: [
      'Starting max comparison loop from 0 instead of 1',
      'Not initializing max = arr[0] before loop',
      'Using wrong format specifier in scanf/printf',
      'Off-by-one error in loop condition (using <= instead of <)'
    ],
    fillBlanks: [
      { id: 'fb1-1', template: 'for(i = 0; i < ____; i++)', answer: 'n', hint: 'Total number of elements', difficulty: 'easy' },
      { id: 'fb1-2', template: 'scanf("____", &arr[i]);', answer: '%d', hint: 'Integer format specifier', difficulty: 'easy' },
      { id: 'fb1-3', template: 'if(arr[i] > ____)', answer: 'max', hint: 'Variable storing current maximum', difficulty: 'easy' },
      { id: 'fb1-4', template: '____ = arr[0];', answer: 'max', hint: 'Initialize with first element', difficulty: 'medium' },
      { id: 'fb1-5', template: 'for(i = ____; i < n; i++)', answer: '1', hint: 'Start from second element since first is already max', difficulty: 'medium' },
      { id: 'fb1-6', template: 'int arr[____], n, i, max;', answer: '100', hint: 'Array size declaration', difficulty: 'hard' },
    ],
    codeBlocks: [
      { id: 'cb1-1', code: '#include <stdio.h>', correctOrder: 1 },
      { id: 'cb1-2', code: 'int main() {', correctOrder: 2 },
      { id: 'cb1-3', code: '    int arr[100], n, i, max;', correctOrder: 3 },
      { id: 'cb1-4', code: '    printf("Enter number of elements: ");\n    scanf("%d", &n);', correctOrder: 4 },
      { id: 'cb1-5', code: '    for(i = 0; i < n; i++) {\n        scanf("%d", &arr[i]);\n    }', correctOrder: 5 },
      { id: 'cb1-6', code: '    max = arr[0];', correctOrder: 6 },
      { id: 'cb1-7', code: '    for(i = 1; i < n; i++) {\n        if(arr[i] > max) {\n            max = arr[i];\n        }\n    }', correctOrder: 7 },
      { id: 'cb1-8', code: '    printf("Maximum element = %d\\n", max);', correctOrder: 8 },
      { id: 'cb1-9', code: '    return 0;\n}', correctOrder: 9 },
    ],
    buggyCode: {
      code: `#include <stdio.h>

int main() {
    int arr[100], n, i, max;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter %d elements:\\n", n);
    for(i = 0; i <= n; i++) {
        scanf("%d", &arr[i])
    }

    max = 0;
    for(i = 0; i < n; i++) {
        if(arr[i] < max) {
            max = arr[i];
        }
    }

    printf("Maximum element = %d\\n", max);
    return 0;
}`,
      bugs: [
        { line: 10, description: 'Off-by-one error: i <= n should be i < n', fix: 'for(i = 0; i < n; i++)' },
        { line: 11, description: 'Missing semicolon after scanf', fix: 'scanf("%d", &arr[i]);' },
        { line: 14, description: 'max initialized to 0 instead of arr[0]', fix: 'max = arr[0];' },
        { line: 16, description: 'Wrong comparison: < should be >', fix: 'if(arr[i] > max)' },
      ]
    },
    vivaQuestions: [
      { q: 'What is the time complexity of finding maximum in an array?', a: 'O(n) — we traverse the array once.' },
      { q: 'Why do we initialize max with arr[0]?', a: 'To have a valid starting comparison value from the array itself.' },
      { q: 'What happens if array has all negative numbers and max starts at 0?', a: 'The algorithm would incorrectly return 0, which is not in the array.' },
      { q: 'Can we use a pointer to traverse the array instead?', a: 'Yes, using pointer arithmetic: *(arr+i) instead of arr[i].' },
      { q: 'What is the space complexity?', a: 'O(1) auxiliary space — only uses a few extra variables.' },
    ],
    hardwareComponents: [],
    connectionSteps: [],
  },
  {
    id: 'exp-2',
    experimentNumber: 2,
    title: 'Binary Search Implementation',
    aim: 'To write a Python program to implement binary search on a sorted list.',
    language: 'python',
    difficulty: 'medium',
    code: `def binary_search(arr, target):
    low = 0
    high = len(arr) - 1

    while low <= high:
        mid = (low + high) // 2

        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1

    return -1

numbers = [2, 5, 8, 12, 16, 23, 38, 45, 67, 78]
target = int(input("Enter number to search: "))
result = binary_search(numbers, target)

if result != -1:
    print(f"Element found at index {result}")
else:
    print("Element not found")`,
    algorithm: [
      'Start',
      'Set low = 0, high = length - 1',
      'While low <= high, repeat steps 4-7',
      'Calculate mid = (low + high) // 2',
      'If arr[mid] == target, return mid',
      'If arr[mid] < target, set low = mid + 1',
      'If arr[mid] > target, set high = mid - 1',
      'If loop ends without finding, return -1',
      'Stop'
    ],
    memorySkeleton: [
      'low = 0, high = len-1',
      'while low <= high',
      'mid = (low + high) // 2',
      'if match → return mid',
      'if less → low = mid + 1',
      'if more → high = mid - 1',
      'return -1 if not found'
    ],
    revisionSummary: 'Divide sorted array in half repeatedly, compare middle element with target to narrow search range.',
    commonMistakes: [
      'Using low < high instead of low <= high',
      'Setting low = mid or high = mid instead of mid±1 (infinite loop)',
      'Forgetting the array must be sorted',
      'Integer overflow in (low + high) for very large arrays'
    ],
    fillBlanks: [
      { id: 'fb2-1', template: 'high = len(arr) - ____', answer: '1', hint: 'Last valid index', difficulty: 'easy' },
      { id: 'fb2-2', template: 'mid = (low + high) // ____', answer: '2', hint: 'Divide by what to find middle?', difficulty: 'easy' },
      { id: 'fb2-3', template: 'while low ____ high:', answer: '<=', hint: 'Continue while range is valid', difficulty: 'medium' },
      { id: 'fb2-4', template: 'low = mid + ____', answer: '1', hint: 'Move past the middle', difficulty: 'medium' },
      { id: 'fb2-5', template: 'return ____', answer: '-1', hint: 'Value when element not found', difficulty: 'easy' },
    ],
    codeBlocks: [
      { id: 'cb2-1', code: 'def binary_search(arr, target):', correctOrder: 1 },
      { id: 'cb2-2', code: '    low = 0\n    high = len(arr) - 1', correctOrder: 2 },
      { id: 'cb2-3', code: '    while low <= high:', correctOrder: 3 },
      { id: 'cb2-4', code: '        mid = (low + high) // 2', correctOrder: 4 },
      { id: 'cb2-5', code: '        if arr[mid] == target:\n            return mid', correctOrder: 5 },
      { id: 'cb2-6', code: '        elif arr[mid] < target:\n            low = mid + 1', correctOrder: 6 },
      { id: 'cb2-7', code: '        else:\n            high = mid - 1', correctOrder: 7 },
      { id: 'cb2-8', code: '    return -1', correctOrder: 8 },
    ],
    buggyCode: {
      code: `def binary_search(arr, target):
    low = 0
    high = len(arr)

    while low < high:
        mid = (low + high) / 2

        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid
        else:
            high = mid

    return -1`,
      bugs: [
        { line: 3, description: 'high should be len(arr) - 1', fix: 'high = len(arr) - 1' },
        { line: 5, description: 'Should be low <= high to include single element', fix: 'while low <= high:' },
        { line: 6, description: 'Use integer division // not /', fix: 'mid = (low + high) // 2' },
        { line: 11, description: 'low = mid causes infinite loop, should be mid + 1', fix: 'low = mid + 1' },
        { line: 13, description: 'high = mid causes infinite loop, should be mid - 1', fix: 'high = mid - 1' },
      ]
    },
    vivaQuestions: [
      { q: 'What is the time complexity of binary search?', a: 'O(log n) — the search space halves each iteration.' },
      { q: 'Why must the array be sorted?', a: 'Binary search relies on ordering to eliminate half the elements.' },
      { q: 'What is the difference between linear and binary search?', a: 'Linear is O(n) and works on unsorted; binary is O(log n) but requires sorted data.' },
      { q: 'What happens with duplicate elements?', a: 'It returns one of the duplicates, not necessarily the first occurrence.' },
    ],
    hardwareComponents: [],
    connectionSteps: [],
  },
  {
    id: 'exp-3',
    experimentNumber: 3,
    title: 'LED Blink with Push Button',
    aim: 'To interface an LED and push button with Arduino and control LED blinking using the button.',
    language: 'arduino',
    difficulty: 'easy',
    code: `const int ledPin = 13;
const int buttonPin = 2;
int buttonState = 0;

void setup() {
    pinMode(ledPin, OUTPUT);
    pinMode(buttonPin, INPUT);
    Serial.begin(9600);
}

void loop() {
    buttonState = digitalRead(buttonPin);

    if (buttonState == HIGH) {
        digitalWrite(ledPin, HIGH);
        Serial.println("LED ON");
        delay(500);
        digitalWrite(ledPin, LOW);
        Serial.println("LED OFF");
        delay(500);
    } else {
        digitalWrite(ledPin, LOW);
    }
}`,
    algorithm: [
      'Start',
      'Define LED pin (13) and Button pin (2)',
      'Set LED pin as OUTPUT and Button pin as INPUT',
      'Read the button state using digitalRead',
      'If button pressed (HIGH), blink LED with 500ms delay',
      'If button not pressed, keep LED off',
      'Repeat continuously',
      'Stop'
    ],
    memorySkeleton: [
      'define pins: LED=13, Button=2',
      'setup: pinMode OUTPUT/INPUT',
      'loop: read buttonState',
      'if HIGH → blink (HIGH, delay, LOW, delay)',
      'else → LED LOW'
    ],
    revisionSummary: 'Read button state with digitalRead, toggle LED with digitalWrite and delay when pressed.',
    commonMistakes: [
      'Forgetting to set pinMode in setup()',
      'Using wrong pin mode (INPUT vs OUTPUT)',
      'Missing pull-down resistor for button',
      'Forgetting delay() causing imperceptible blink'
    ],
    fillBlanks: [
      { id: 'fb3-1', template: 'pinMode(ledPin, ____);', answer: 'OUTPUT', hint: 'LED sends signal out', difficulty: 'easy' },
      { id: 'fb3-2', template: 'pinMode(buttonPin, ____);', answer: 'INPUT', hint: 'Button receives signal', difficulty: 'easy' },
      { id: 'fb3-3', template: 'buttonState = ____(buttonPin);', answer: 'digitalRead', hint: 'Function to read pin state', difficulty: 'medium' },
      { id: 'fb3-4', template: 'if (buttonState == ____)', answer: 'HIGH', hint: 'Pressed state constant', difficulty: 'easy' },
      { id: 'fb3-5', template: '____(ledPin, HIGH);', answer: 'digitalWrite', hint: 'Function to write to pin', difficulty: 'medium' },
    ],
    codeBlocks: [
      { id: 'cb3-1', code: 'const int ledPin = 13;\nconst int buttonPin = 2;\nint buttonState = 0;', correctOrder: 1 },
      { id: 'cb3-2', code: 'void setup() {', correctOrder: 2 },
      { id: 'cb3-3', code: '    pinMode(ledPin, OUTPUT);\n    pinMode(buttonPin, INPUT);', correctOrder: 3 },
      { id: 'cb3-4', code: '    Serial.begin(9600);\n}', correctOrder: 4 },
      { id: 'cb3-5', code: 'void loop() {\n    buttonState = digitalRead(buttonPin);', correctOrder: 5 },
      { id: 'cb3-6', code: '    if (buttonState == HIGH) {\n        digitalWrite(ledPin, HIGH);\n        delay(500);\n        digitalWrite(ledPin, LOW);\n        delay(500);', correctOrder: 6 },
      { id: 'cb3-7', code: '    } else {\n        digitalWrite(ledPin, LOW);\n    }\n}', correctOrder: 7 },
    ],
    buggyCode: {
      code: `const int ledPin = 13;
const int buttonPin = 2;
int buttonState = 0;

void setup() {
    pinMode(ledPin, INPUT);
    pinMode(buttonPin, OUTPUT);
}

void loop() {
    buttonState = analogRead(buttonPin);

    if (buttonState = HIGH) {
        digitalRead(ledPin, HIGH);
        delay(500);
    } else {
        digitalWrite(ledPin, LOW);
    }
}`,
      bugs: [
        { line: 6, description: 'LED should be OUTPUT, not INPUT', fix: 'pinMode(ledPin, OUTPUT);' },
        { line: 7, description: 'Button should be INPUT, not OUTPUT', fix: 'pinMode(buttonPin, INPUT);' },
        { line: 11, description: 'Should use digitalRead not analogRead for digital button', fix: 'buttonState = digitalRead(buttonPin);' },
        { line: 13, description: 'Assignment = instead of comparison ==', fix: 'if (buttonState == HIGH)' },
        { line: 14, description: 'Should be digitalWrite, not digitalRead', fix: 'digitalWrite(ledPin, HIGH);' },
      ]
    },
    vivaQuestions: [
      { q: 'What is the purpose of pinMode()?', a: 'It configures a pin as INPUT or OUTPUT.' },
      { q: 'Why do we need a pull-down resistor with a push button?', a: 'To ensure the pin reads LOW when button is not pressed, avoiding floating values.' },
      { q: 'What is the difference between digitalRead and analogRead?', a: 'digitalRead returns HIGH/LOW; analogRead returns 0-1023 from analog pins.' },
      { q: 'What does delay(500) do?', a: 'Pauses program execution for 500 milliseconds.' },
      { q: 'Why is pin 13 commonly used for LED?', a: 'Arduino boards have a built-in LED connected to pin 13.' },
    ],
    hardwareComponents: ['Arduino Uno', 'LED (Red)', 'Push Button', '220Ω Resistor', '10kΩ Resistor', 'Breadboard', 'Jumper Wires'],
    connectionSteps: [
      { from: 'Arduino Pin 13', to: '220Ω Resistor (one end)', description: 'Connect digital pin 13 to resistor' },
      { from: '220Ω Resistor (other end)', to: 'LED Anode (+)', description: 'Connect resistor to LED long leg' },
      { from: 'LED Cathode (-)', to: 'Arduino GND', description: 'Connect LED short leg to ground' },
      { from: 'Arduino Pin 2', to: 'Push Button (one leg)', description: 'Connect digital pin 2 to button' },
      { from: 'Push Button (other leg)', to: 'Arduino 5V', description: 'Connect other button leg to 5V' },
      { from: 'Arduino Pin 2', to: '10kΩ Resistor → GND', description: 'Pull-down resistor from pin 2 to ground' },
    ],
  },
  {
    id: 'exp-4',
    experimentNumber: 4,
    title: 'Bubble Sort Implementation',
    aim: 'To write a Java program to implement Bubble Sort algorithm.',
    language: 'java',
    difficulty: 'medium',
    code: `import java.util.Scanner;

public class BubbleSort {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter number of elements: ");
        int n = sc.nextInt();
        int[] arr = new int[n];

        System.out.println("Enter elements:");
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }

        System.out.print("Sorted array: ");
        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + " ");
        }
        sc.close();
    }
}`,
    algorithm: [
      'Start',
      'Read number of elements n',
      'Read n elements into array',
      'Outer loop: i from 0 to n-2',
      'Inner loop: j from 0 to n-i-2',
      'If arr[j] > arr[j+1], swap them',
      'Swap using temp variable',
      'Print sorted array',
      'Stop'
    ],
    memorySkeleton: [
      'input n, create array',
      'outer loop: i → 0 to n-2',
      'inner loop: j → 0 to n-i-2',
      'if arr[j] > arr[j+1] → swap',
      'swap: temp = a, a = b, b = temp',
      'print sorted array'
    ],
    revisionSummary: 'Compare adjacent elements and swap if out of order; repeat n-1 passes, each pass bubbles largest to end.',
    commonMistakes: [
      'Wrong inner loop bound: using n-1 instead of n-i-1',
      'Forgetting temp variable during swap',
      'Using wrong comparison for ascending/descending',
      'Off-by-one in outer loop condition'
    ],
    fillBlanks: [
      { id: 'fb4-1', template: 'for (int i = 0; i < n - ____; i++)', answer: '1', hint: 'Outer loop runs n-1 times', difficulty: 'medium' },
      { id: 'fb4-2', template: 'for (int j = 0; j < n - i - ____; j++)', answer: '1', hint: 'Inner loop shrinks each pass', difficulty: 'hard' },
      { id: 'fb4-3', template: 'if (arr[j] > arr[j + ____])', answer: '1', hint: 'Compare with next element', difficulty: 'easy' },
      { id: 'fb4-4', template: 'int ____ = arr[j];', answer: 'temp', hint: 'Temporary variable for swap', difficulty: 'easy' },
      { id: 'fb4-5', template: 'arr[j] = arr[____];', answer: 'j + 1', hint: 'Assign next element value', difficulty: 'medium' },
    ],
    codeBlocks: [
      { id: 'cb4-1', code: 'import java.util.Scanner;', correctOrder: 1 },
      { id: 'cb4-2', code: 'public class BubbleSort {\n    public static void main(String[] args) {', correctOrder: 2 },
      { id: 'cb4-3', code: '        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] arr = new int[n];', correctOrder: 3 },
      { id: 'cb4-4', code: '        for (int i = 0; i < n; i++) {\n            arr[i] = sc.nextInt();\n        }', correctOrder: 4 },
      { id: 'cb4-5', code: '        for (int i = 0; i < n - 1; i++) {\n            for (int j = 0; j < n - i - 1; j++) {', correctOrder: 5 },
      { id: 'cb4-6', code: '                if (arr[j] > arr[j + 1]) {\n                    int temp = arr[j];\n                    arr[j] = arr[j + 1];\n                    arr[j + 1] = temp;\n                }', correctOrder: 6 },
      { id: 'cb4-7', code: '            }\n        }', correctOrder: 7 },
      { id: 'cb4-8', code: '        for (int i = 0; i < n; i++) {\n            System.out.print(arr[i] + " ");\n        }\n        sc.close();\n    }\n}', correctOrder: 8 },
    ],
    buggyCode: {
      code: `import java.util.Scanner;

public class BubbleSort {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];

        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n - 1; j++) {
                if (arr[j] < arr[j + 1]) {
                    arr[j] = arr[j + 1];
                    arr[j + 1] = arr[j];
                }
            }
        }

        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + " ");
        }
    }
}`,
      bugs: [
        { line: 13, description: 'Outer loop should be i < n-1', fix: 'for (int i = 0; i < n - 1; i++)' },
        { line: 14, description: 'Inner loop should be j < n-i-1 for optimization', fix: 'for (int j = 0; j < n - i - 1; j++)' },
        { line: 15, description: 'For ascending sort, use > not <', fix: 'if (arr[j] > arr[j + 1])' },
        { line: 16, description: 'Missing temp variable — swap overwrites value', fix: 'int temp = arr[j]; arr[j] = arr[j+1]; arr[j+1] = temp;' },
      ]
    },
    vivaQuestions: [
      { q: 'What is the time complexity of Bubble Sort?', a: 'O(n²) in worst and average case, O(n) in best case with optimization.' },
      { q: 'Is Bubble Sort stable?', a: 'Yes, equal elements maintain their relative order.' },
      { q: 'How can you optimize Bubble Sort?', a: 'Add a flag to detect if no swaps occurred in a pass — array is already sorted.' },
      { q: 'Why is it called Bubble Sort?', a: 'Larger elements "bubble up" to the end of the array with each pass.' },
    ],
    hardwareComponents: [],
    connectionSteps: [],
  }
];

export const hardwareConnections = [
  {
    id: 'hw-1',
    title: 'LED Circuit with Arduino',
    components: [
      { id: 'arduino', name: 'Arduino Uno', type: 'board', x: 50, y: 50 },
      { id: 'resistor', name: '220Ω Resistor', type: 'component', x: 250, y: 100 },
      { id: 'led', name: 'Red LED', type: 'component', x: 400, y: 100 },
    ],
    correctConnections: [
      { from: 'arduino-pin13', to: 'resistor-in', label: 'Pin 13 → Resistor' },
      { from: 'resistor-out', to: 'led-anode', label: 'Resistor → LED Anode' },
      { from: 'led-cathode', to: 'arduino-gnd', label: 'LED Cathode → GND' },
    ],
    errors: [
      { type: 'missing-resistor', message: 'Without a resistor, excess current will burn the LED!' },
      { type: 'wrong-polarity', message: 'LED is connected in reverse — current cannot flow through.' },
      { type: 'wrong-pin', message: 'Connect to a digital pin, not an analog pin for on/off control.' },
    ]
  },
  {
    id: 'hw-2',
    title: 'Push Button with Pull-down Resistor',
    components: [
      { id: 'arduino', name: 'Arduino Uno', type: 'board', x: 50, y: 50 },
      { id: 'button', name: 'Push Button', type: 'component', x: 250, y: 80 },
      { id: 'resistor', name: '10kΩ Resistor', type: 'component', x: 250, y: 200 },
    ],
    correctConnections: [
      { from: 'arduino-5v', to: 'button-in', label: '5V → Button' },
      { from: 'button-out', to: 'arduino-pin2', label: 'Button → Pin 2' },
      { from: 'arduino-pin2', to: 'resistor-in', label: 'Pin 2 → Resistor' },
      { from: 'resistor-out', to: 'arduino-gnd', label: 'Resistor → GND' },
    ],
    errors: [
      { type: 'no-pulldown', message: 'Without pull-down resistor, pin floats and reads random values!' },
      { type: 'vcc-gnd-short', message: 'Short circuit! Button connects VCC directly to GND.' },
    ]
  }
];

export const quickRevisionData = {
  title: 'Night Before Exam — Quick Revision',
  tips: [
    'Focus on memory skeletons, not full code',
    'Review common mistakes for each experiment',
    'Practice fill-in-the-blanks for syntax recall',
    'Go through viva questions once',
    'Test yourself with reconstruction mode',
  ],
};
