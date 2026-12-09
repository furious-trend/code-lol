// agent-notes: { ctx: "W3Schools-aligned Expert C++ lessons covering User Input, OOP, Constructors, Encapsulation, Inheritance, Polymorphism, Files, Exceptions, and STL", deps: ["./types"], state: "active", last: "antigravity@2026-12-09" }
import { Lesson } from './types';

export const cppExpertLessons: Lesson[] = [
  {
    id: 21,
    chapter: "Chapter 6: C++ Input & OOP",
    tier: "Expert",
    title: "C++ User Input (cin) & References",
    sticker: "⌨️",
    codeExample: "#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 10;\n    int &ref = x;\n    ref = 25;\n    // cin >> x; // reads keyboard input\n    cout << \"Value: \" << x << endl;\n    return 0;\n}",
    expectedOutput: "Value: 25",
    gifKeyword: "keyboard",
    miniQuizQuestion: {
      question: "Which operator is used with cin to read input in C++?",
      options: ["<<", ">>", "::", "&"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Read input from keyboard", code: "int age;\ncout << \"Enter age: \";\ncin >> age;" },
      { explanation: "Create a reference alias", code: "string food = \"Pizza\";\nstring &meal = food;" }
    ],
    biteSized: {
      meaning: "cin uses the extraction operator >> to read user input, while references (&ref) create an alias pointing to the exact same variable.",
      funnyEgTamil: "cout << veliya anuppum; cin >> ulla vaangum! Arrow direction-a gavanama paaru.",
      funnyEgGeneral: "cout << sends data out; cin >> pulls data in."
    }
  },
  {
    id: 22,
    chapter: "Chapter 6: C++ Input & OOP",
    tier: "Expert",
    title: "C++ Classes, Objects & Constructors",
    sticker: "🏛️",
    codeExample: "#include <iostream>\nusing namespace std;\n\nclass Car {\npublic:\n    string brand;\n    Car(string b) { brand = b; }\n    void honk() { cout << brand << \" says Beep!\" << endl; }\n};\n\nint main() {\n    Car myCar(\"Ford\");\n    myCar.honk();\n    return 0;\n}",
    expectedOutput: "Ford says Beep!",
    gifKeyword: "car",
    miniQuizQuestion: {
      question: "What is the return type of a C++ constructor?",
      options: ["void", "int", "None", "The class itself"],
      correctAnswerIndex: 2
    },
    examples: [
      { explanation: "Define a class with public method", code: "class Dog { public: void bark() { cout << \"Woof\"; } };" }
    ],
    biteSized: {
      meaning: "A class is an OOP blueprint, an object is an instance, and a constructor automatically initializes fields when the object is created.",
      funnyEgTamil: "Class dhaan biryani recipe book; Object dhaan un plate-la irukkura hot biryani!",
      funnyEgGeneral: "Class is the recipe; Object is the cake; Constructor bakes it on creation."
    }
  },
  {
    id: 23,
    chapter: "Chapter 6: C++ Input & OOP",
    tier: "Expert",
    title: "C++ Encapsulation & Inheritance",
    sticker: "🧬",
    codeExample: "#include <iostream>\nusing namespace std;\n\nclass Vehicle {\npublic:\n    void honk() { cout << \"Tuut, tuut!\" << endl; }\n};\nclass Car : public Vehicle {\nprivate:\n    int speed = 120;\npublic:\n    int getSpeed() { return speed; }\n};\n\nint main() {\n    Car c;\n    c.honk();\n    cout << c.getSpeed() << endl;\n    return 0;\n}",
    expectedOutput: "Tuut, tuut!\n120",
    gifKeyword: "dna",
    miniQuizQuestion: {
      question: "Which access specifier hides internal data inside a C++ class?",
      options: ["public", "private", "global", "open"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Encapsulation hides sensitive fields under 'private:' with public getters/setters, while inheritance reuses parent code via ': public Base'.",
      funnyEgTamil: "ATM cash box private; PIN pottu get/set panra button mattum public!",
      funnyEgGeneral: "Hide data with private, share traits with inheritance."
    }
  },
  {
    id: 24,
    chapter: "Chapter 6: C++ Input & OOP",
    tier: "Expert",
    title: "Polymorphism & Virtual Functions",
    sticker: "🎭",
    codeExample: "#include <iostream>\nusing namespace std;\n\nclass Animal {\npublic:\n    virtual void sound() { cout << \"Generic sound\" << endl; }\n};\n\nclass Dog : public Animal {\npublic:\n    void sound() override { cout << \"Woof\" << endl; }\n};\n\nint main() {\n    Animal* a = new Dog();\n    a->sound();\n    delete a;\n    return 0;\n}",
    expectedOutput: "Woof",
    gifKeyword: "mask",
    miniQuizQuestion: {
      question: "Why do we use the `virtual` keyword?",
      options: ["To prevent memory leaks", "To allow late binding / dynamic overriding", "To make it faster", "To hide the function"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "Allowing a function to behave differently based on the actual object type at runtime.",
      funnyEgTamil: "Orey horn button dhaan: bike-la amukkuna 'pee-pee', lorry-la amukkuna 'paaaam'!",
      funnyEgGeneral: "Pressing the same 'Play' button but hearing different behavior per class."
    }
  },
  {
    id: 25,
    chapter: "Chapter 7: Files, Exceptions & Memory",
    tier: "Expert",
    title: "C++ Files (fstream) & Exceptions",
    sticker: "📁",
    codeExample: "#include <iostream>\n#include <fstream>\nusing namespace std;\n\nint main() {\n    try {\n        int age = 15;\n        if (age < 18) { throw 403; }\n    } catch (int code) {\n        cout << \"Access denied - Code: \" << code << endl;\n    }\n    return 0;\n}",
    expectedOutput: "Access denied - Code: 403",
    gifKeyword: "shield",
    miniQuizQuestion: {
      question: "Which C++ header provides ofstream and ifstream for reading and writing files?",
      options: ["<iostream>", "<fstream>", "<file>", "<cstdio>"],
      correctAnswerIndex: 1
    },
    examples: [
      { explanation: "Write to a file with ofstream", code: "ofstream MyFile(\"notes.txt\");\nMyFile << \"Hello Files!\";\nMyFile.close();" }
    ],
    biteSized: {
      meaning: "Use <fstream> (ofstream/ifstream) for file I/O, and try/throw/catch blocks to handle runtime errors cleanly.",
      funnyEgTamil: "Problem vandha 'throw' panni 'catch' block-la safe-ah pudichikalam!",
      funnyEgGeneral: "throw raises an alarm; catch handles it without crashing."
    }
  },
  {
    id: 26,
    chapter: "Chapter 7: Files, Exceptions & Memory",
    tier: "Expert",
    title: "Smart Pointers & Operator Overloading",
    sticker: "🧠",
    codeExample: "#include <iostream>\n#include <memory>\nusing namespace std;\n\nint main() {\n    unique_ptr<int> ptr = make_unique<int>(10);\n    cout << *ptr << endl;\n    return 0;\n}",
    expectedOutput: "10",
    gifKeyword: "smart",
    miniQuizQuestion: {
      question: "Which smart pointer allows shared ownership of an object?",
      options: ["unique_ptr", "shared_ptr", "weak_ptr", "auto_ptr"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "RAII smart pointers (unique_ptr, shared_ptr) automatically free heap memory when leaving scope.",
      funnyEgTamil: "Automatic robot vandhu clean panni scope mudinjadhum memory free panra luxury maari!",
      funnyEgGeneral: "A roommate who always cleans up automatically."
    }
  },
  {
    id: 27,
    chapter: "Chapter 8: C++ STL Containers",
    tier: "Expert",
    title: "Vectors, Stacks & Queues",
    sticker: "📦",
    codeExample: "#include <iostream>\n#include <vector>\n#include <stack>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {1, 2, 3};\n    nums.push_back(4);\n    stack<string> s;\n    s.push(\"First\");\n    s.push(\"Top\");\n    cout << nums.size() << \" | \" << s.top() << endl;\n    return 0;\n}",
    expectedOutput: "4 | Top",
    gifKeyword: "stretching",
    miniQuizQuestion: {
      question: "Which order does a C++ std::stack follow?",
      options: ["FIFO (First In First Out)", "LIFO (Last In First Out)", "Random", "Sorted"],
      correctAnswerIndex: 1
    },
    biteSized: {
      meaning: "vector is a dynamic resizing array, stack is LIFO (plate stack), and queue is FIFO (ticket line).",
      funnyEgTamil: "Biryani plate stack maari: last-la vacha plate dhaan first edukka mudiyum (LIFO)!",
      funnyEgGeneral: "Vectors grow dynamically; stacks pop from the top; queues serve from the front."
    }
  }
];
