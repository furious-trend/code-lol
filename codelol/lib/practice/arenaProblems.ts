// agent-notes: { ctx: "LeetCode/HackerRank-style Arena problems for Data Structures, Algorithms, and Databases (SQL) with concept teaching, templates, and test cases (no answer reveal)", deps: [], state: "active", last: "antigravity@2026-12-10" }

import { QUESTION_BANK_700 } from './questionBank';
import { buildArenaProblemFromBank } from './bankBuilder';

export type ArenaCategory =
  | 'Data Structures'
  | 'Algorithms'
  | 'Debugging'
  | 'Interview Prep'
  | 'Math & Number Theory'
  | 'Logic & Puzzles'
  | 'Databases';
export type ArenaDsaLanguage = 'python' | 'javascript' | 'c' | 'cpp' | 'java';

export interface ArenaTestCase {
  label: string;
  inputDisplay: string;
  expectedDisplay: string;
  pyCall?: string;
  jsCall?: string;
  expectedJson?: unknown;
  cAssert?: string;
  javaAssert?: string;
}

export interface ArenaProblem {
  id: string;
  number: number;
  title: string;
  category: ArenaCategory;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
  topic: string;
  conceptLesson: {
    summary: string;
    summaryTamil?: string;
    summaryTanglish?: string;
    keyIdea: string;
    keyIdeaTamil?: string;
    keyIdeaTanglish?: string;
    complexity: string;
    pitfall: string;
    pitfallTamil?: string;
    pitfallTanglish?: string;
  };
  statement: string;
  examples: Array<{ input: string; output: string; explanation?: string }>;
  constraints: string[];
  hints: string[];
  // For DSA problems
  starterTemplates?: Record<ArenaDsaLanguage, string>;
  sampleCases: ArenaTestCase[];
  hiddenCases: ArenaTestCase[];
  // For SQL / Database problems
  schemaSql?: string;
  starterSql?: string;
  expectedSqlRows?: unknown[][];
  expectedHiddenSqlRows?: unknown[][];
  expectedSqlQuery?: string;
  hiddenSchemaSql?: string;
}

export const CORE_ARENA_PROBLEMS: ArenaProblem[] = [
  // ─── DATA STRUCTURES ─────────────────────────────────────────────────────────
  {
    id: 'ds-two-sum',
    number: 1,
    title: 'Two Sum Index Pair',
    category: 'Data Structures',
    topic: 'Arrays & Hash Maps',
    conceptLesson: {
      summary:
        'A Hash Map (dict in Python, object/Map in JS) stores key → value pairs with O(1) average lookup time, turning an O(n²) nested loop into a single O(n) pass.',
      keyIdea:
        'As you scan each number x at index i, compute complement = target - x. Check if complement is already in your hash map before inserting x → i.',
      complexity: 'Target: O(n) Time | O(n) Space',
      pitfall: 'Do not reuse the same element twice (check the map before adding the current index).',
    },
    statement:
      'Given an array of integers `nums` and an integer `target`, return the indices `[i, j]` (`i < j`) of the two numbers such that they add up to `target`. You may assume each input has exactly one valid pair.',
    examples: [
      { input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]', explanation: 'nums[0] + nums[1] == 2 + 7 == 9' },
      { input: 'nums = [3, 2, 4], target = 6', output: '[1, 2]' },
    ],
    constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i], target <= 10^9', 'Exactly one valid answer exists'],
    hints: [
      'Brute force checks every pair (i, j) in O(n²). Can you remember numbers you have already seen?',
      'Store each visited value as the key and its index as the value in a dictionary / Map.',
      'For each index i, look up (target - nums[i]) in your map.',
    ],
    starterTemplates: {
      python: `def two_sum(nums, target):\n    # TODO: Use a dictionary to find indices [i, j]\n    pass\n`,
      javascript: `function twoSum(nums, target) {\n  // TODO: Use a Map or object to return [i, j]\n}\n`,
      c: `#include <stdio.h>\n\nvoid solve(int nums[], int n, int target) {\n    // TODO: Print the two indices as "i j"\n}\n\nint main() {\n    int nums[] = {2, 7, 11, 15};\n    solve(nums, 4, 9);\n    return 0;\n}\n`,
      cpp: `#include <iostream>\nusing namespace std;\n\nvoid solve(int nums[], int n, int target) {\n    // TODO: Print the two indices as "i j"\n}\n\nint main() {\n    int nums[] = {2, 7, 11, 15};\n    solve(nums, 4, 9);\n    return 0;\n}\n`,
      java: `public class Main {\n    static void solve(int[] nums, int target) {\n        // TODO: Print the two indices as "i j"\n    }\n    public static void main(String[] args) {\n        int[] nums = {2, 7, 11, 15};\n        solve(nums, 9);\n    }\n}\n`,
    },
    sampleCases: [
      {
        label: 'Case 1',
        inputDisplay: 'nums = [2, 7, 11, 15], target = 9',
        expectedDisplay: '[0, 1]',
        pyCall: 'two_sum([2, 7, 11, 15], 9)',
        jsCall: 'twoSum([2, 7, 11, 15], 9)',
        expectedJson: [0, 1],
      },
      {
        label: 'Case 2',
        inputDisplay: 'nums = [3, 2, 4], target = 6',
        expectedDisplay: '[1, 2]',
        pyCall: 'two_sum([3, 2, 4], 6)',
        jsCall: 'twoSum([3, 2, 4], 6)',
        expectedJson: [1, 2],
      },
    ],
    hiddenCases: [
      {
        label: 'Case 3 (Duplicates)',
        inputDisplay: 'nums = [3, 3], target = 6',
        expectedDisplay: '[0, 1]',
        pyCall: 'two_sum([3, 3], 6)',
        jsCall: 'twoSum([3, 3], 6)',
        expectedJson: [0, 1],
      },
      {
        label: 'Case 4 (Negatives)',
        inputDisplay: 'nums = [-3, 4, 3, 90], target = 0',
        expectedDisplay: '[0, 2]',
        pyCall: 'two_sum([-3, 4, 3, 90], 0)',
        jsCall: 'twoSum([-3, 4, 3, 90], 0)',
        expectedJson: [0, 2],
      },
    ],
  },
  {
    id: 'ds-valid-parentheses',
    number: 2,
    title: 'Valid Parentheses',
    category: 'Data Structures',
    topic: 'Stacks (LIFO)',
    conceptLesson: {
      summary:
        'A Stack follows Last-In, First-Out (LIFO): the most recently opened bracket must be the very first one closed.',
      keyIdea:
        'Push opening brackets onto a stack. When you see a closing bracket, check that the stack is non-empty and its top matches the opening pair.',
      complexity: 'Target: O(n) Time | O(n) Space',
      pitfall: 'Remember to check that the stack is completely empty at the end (e.g. "(" alone is invalid).',
    },
    statement:
      'Given a string `s` containing only `(`, `)`, `{`, `}`, `[`, and `]`, return `true` (`True` in Python) if the input string has valid, properly nested brackets, or `false` (`False`) otherwise.',
    examples: [
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' },
    ],
    constraints: ['1 <= s.length <= 10^4', 's consists only of parentheses characters'],
    hints: [
      'Use a list/array as a stack with push (append) and pop.',
      'Create a small map from closing bracket -> matching opening bracket.',
      'If a closing bracket appears when the stack is empty or the top does not match, return false immediately.',
    ],
    starterTemplates: {
      python: `def is_valid(s):\n    # TODO: Use a stack (list) to validate brackets\n    pass\n`,
      javascript: `function isValid(s) {\n  // TODO: Use a stack (array) to validate brackets\n}\n`,
      c: `#include <stdio.h>\n\nint main() {\n    // TODO: Validate "()[]{}" and print 1 for valid or 0 for invalid\n    return 0;\n}\n`,
      cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: Validate "()[]{}" and print 1 for valid or 0 for invalid\n    return 0;\n}\n`,
      java: `public class Main {\n    public static void main(String[] args) {\n        // TODO: Validate "()[]{}" and print true or false\n    }\n}\n`,
    },
    sampleCases: [
      { label: 'Case 1', inputDisplay: 's = "()[]{}"', expectedDisplay: 'true', pyCall: 'is_valid("()[]{}")', jsCall: 'isValid("()[]{}")', expectedJson: true },
      { label: 'Case 2', inputDisplay: 's = "(]"', expectedDisplay: 'false', pyCall: 'is_valid("(]")', jsCall: 'isValid("(]")', expectedJson: false },
    ],
    hiddenCases: [
      { label: 'Case 3 (Nested)', inputDisplay: 's = "{[()]}"', expectedDisplay: 'true', pyCall: 'is_valid("{[()]}")', jsCall: 'isValid("{[()]}")', expectedJson: true },
      { label: 'Case 4 (Unclosed)', inputDisplay: 's = "((("', expectedDisplay: 'false', pyCall: 'is_valid("(((")', jsCall: 'isValid("(((")', expectedJson: false },
    ],
  },
  {
    id: 'ds-contains-duplicate',
    number: 3,
    title: 'Contains Duplicate',
    category: 'Data Structures',
    topic: 'Sets & Hashing',
    conceptLesson: {
      summary:
        'A Set automatically stores only unique values and supports O(1) membership checks (`in` in Python, `.has()` in JS).',
      keyIdea:
        'Either insert elements into a Set one-by-one and return true on collision, or compare `len(set(nums)) != len(nums)`.',
      complexity: 'Target: O(n) Time | O(n) Space',
      pitfall: 'Sorting first works in O(n log n), while a Set solves it in O(n).',
    },
    statement: 'Given an integer array `nums`, return `true` if any value appears at least twice in the array, and `false` if every element is distinct.',
    examples: [
      { input: 'nums = [1, 2, 3, 1]', output: 'true' },
      { input: 'nums = [1, 2, 3, 4]', output: 'false' },
    ],
    constraints: ['1 <= nums.length <= 10^5'],
    hints: [
      'Track numbers you have already seen in a Set.',
      'If the current number is already in the Set, you found a duplicate!',
    ],
    starterTemplates: {
      python: `def contains_duplicate(nums):\n    # TODO: Return True if any value appears twice\n    pass\n`,
      javascript: `function containsDuplicate(nums) {\n  // TODO: Return true if any value appears twice\n}\n`,
      c: `#include <stdio.h>\n\nint main() {\n    // TODO: Check {1, 2, 3, 1} for duplicates and print 1 or 0\n    return 0;\n}\n`,
      cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: Check {1, 2, 3, 1} for duplicates and print 1 or 0\n    return 0;\n}\n`,
      java: `public class Main {\n    public static void main(String[] args) {\n        // TODO: Check {1, 2, 3, 1} for duplicates and print true or false\n    }\n}\n`,
    },
    sampleCases: [
      { label: 'Case 1', inputDisplay: 'nums = [1, 2, 3, 1]', expectedDisplay: 'true', pyCall: 'contains_duplicate([1, 2, 3, 1])', jsCall: 'containsDuplicate([1, 2, 3, 1])', expectedJson: true },
      { label: 'Case 2', inputDisplay: 'nums = [1, 2, 3, 4]', expectedDisplay: 'false', pyCall: 'contains_duplicate([1, 2, 3, 4])', jsCall: 'containsDuplicate([1, 2, 3, 4])', expectedJson: false },
    ],
    hiddenCases: [
      { label: 'Case 3 (Single)', inputDisplay: 'nums = [42]', expectedDisplay: 'false', pyCall: 'contains_duplicate([42])', jsCall: 'containsDuplicate([42])', expectedJson: false },
      { label: 'Case 4 (Negatives)', inputDisplay: 'nums = [-5, 0, 5, -5]', expectedDisplay: 'true', pyCall: 'contains_duplicate([-5, 0, 5, -5])', jsCall: 'containsDuplicate([-5, 0, 5, -5])', expectedJson: true },
    ],
  },
  {
    id: 'ds-reverse-array',
    number: 4,
    title: 'Reverse Array In-Place',
    category: 'Data Structures',
    topic: 'Two Pointers',
    conceptLesson: {
      summary:
        'Two Pointers place one index at the start (`left = 0`) and one at the end (`right = n - 1`), moving inward while swapping.',
      keyIdea: 'Swap `arr[left]` and `arr[right]`, then do `left += 1` and `right -= 1` while `left < right`.',
      complexity: 'Target: O(n) Time | O(1) Space',
      pitfall: 'Stop when `left >= right`—if you go all the way to the end you will swap everything back!',
    },
    statement: 'Given an array `nums`, reverse its elements in-place and return the reversed array.',
    examples: [
      { input: 'nums = [1, 2, 3, 4, 5]', output: '[5, 4, 3, 2, 1]' },
      { input: 'nums = [10, 20]', output: '[20, 10]' },
    ],
    constraints: ['0 <= nums.length <= 10^4'],
    hints: [
      'Initialize left = 0 and right = len(nums) - 1.',
      'Loop while left < right, swapping the two positions.',
    ],
    starterTemplates: {
      python: `def reverse_array(nums):\n    # TODO: Reverse nums in-place using two pointers and return nums\n    pass\n`,
      javascript: `function reverseArray(nums) {\n  // TODO: Reverse nums in-place using two pointers and return nums\n}\n`,
      c: `#include <stdio.h>\n\nint main() {\n    int nums[] = {1, 2, 3, 4, 5};\n    // TODO: Reverse in-place and print elements\n    return 0;\n}\n`,
      cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int nums[] = {1, 2, 3, 4, 5};\n    // TODO: Reverse in-place and print elements\n    return 0;\n}\n`,
      java: `public class Main {\n    public static void main(String[] args) {\n        int[] nums = {1, 2, 3, 4, 5};\n        // TODO: Reverse in-place and print elements\n    }\n}\n`,
    },
    sampleCases: [
      { label: 'Case 1', inputDisplay: 'nums = [1, 2, 3, 4, 5]', expectedDisplay: '[5, 4, 3, 2, 1]', pyCall: 'reverse_array([1, 2, 3, 4, 5])', jsCall: 'reverseArray([1, 2, 3, 4, 5])', expectedJson: [5, 4, 3, 2, 1] },
      { label: 'Case 2', inputDisplay: 'nums = [10, 20]', expectedDisplay: '[20, 10]', pyCall: 'reverse_array([10, 20])', jsCall: 'reverseArray([10, 20])', expectedJson: [20, 10] },
    ],
    hiddenCases: [
      { label: 'Case 3 (Single)', inputDisplay: 'nums = [7]', expectedDisplay: '[7]', pyCall: 'reverse_array([7])', jsCall: 'reverseArray([7])', expectedJson: [7] },
      { label: 'Case 4 (Empty)', inputDisplay: 'nums = []', expectedDisplay: '[]', pyCall: 'reverse_array([])', jsCall: 'reverseArray([])', expectedJson: [] },
    ],
  },

  // ─── ALGORITHMS ──────────────────────────────────────────────────────────────
  {
    id: 'algo-binary-search',
    number: 5,
    title: 'Binary Search',
    category: 'Algorithms',
    topic: 'Divide & Conquer',
    conceptLesson: {
      summary:
        'Binary Search cuts a sorted array in half at every step, finding any target in O(log n) instead of O(n).',
      keyIdea:
        'Maintain `low` and `high`. Check `mid = (low + high) // 2`. If `nums[mid] < target`, search the right half (`low = mid + 1`); if greater, search the left half (`high = mid - 1`).',
      complexity: 'Target: O(log n) Time | O(1) Space',
      pitfall: 'Use `while low <= high` (not `<`), otherwise you miss single-element ranges.',
    },
    statement: 'Given a sorted integer array `nums` in ascending order and a `target`, return the index of `target` if found, or `-1` if it is not present.',
    examples: [
      { input: 'nums = [-1, 0, 3, 5, 9, 12], target = 9', output: '4' },
      { input: 'nums = [-1, 0, 3, 5, 9, 12], target = 2', output: '-1' },
    ],
    constraints: ['1 <= nums.length <= 10^4', 'nums is sorted in strictly ascending order'],
    hints: [
      'Start with low = 0 and high = len(nums) - 1.',
      'Compare nums[mid] with target and discard half of the remaining elements each iteration.',
    ],
    starterTemplates: {
      python: `def binary_search(nums, target):\n    # TODO: Return index of target or -1 in O(log n)\n    pass\n`,
      javascript: `function binarySearch(nums, target) {\n  // TODO: Return index of target or -1 in O(log n)\n}\n`,
      c: `#include <stdio.h>\n\nint main() {\n    int nums[] = {-1, 0, 3, 5, 9, 12};\n    // TODO: Print index of 9\n    return 0;\n}\n`,
      cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int nums[] = {-1, 0, 3, 5, 9, 12};\n    // TODO: Print index of 9\n    return 0;\n}\n`,
      java: `public class Main {\n    public static void main(String[] args) {\n        int[] nums = {-1, 0, 3, 5, 9, 12};\n        // TODO: Print index of 9\n    }\n}\n`,
    },
    sampleCases: [
      { label: 'Case 1', inputDisplay: 'nums = [-1,0,3,5,9,12], target = 9', expectedDisplay: '4', pyCall: 'binary_search([-1,0,3,5,9,12], 9)', jsCall: 'binarySearch([-1,0,3,5,9,12], 9)', expectedJson: 4 },
      { label: 'Case 2', inputDisplay: 'nums = [-1,0,3,5,9,12], target = 2', expectedDisplay: '-1', pyCall: 'binary_search([-1,0,3,5,9,12], 2)', jsCall: 'binarySearch([-1,0,3,5,9,12], 2)', expectedJson: -1 },
    ],
    hiddenCases: [
      { label: 'Case 3 (First)', inputDisplay: 'nums = [5, 10, 15], target = 5', expectedDisplay: '0', pyCall: 'binary_search([5, 10, 15], 5)', jsCall: 'binarySearch([5, 10, 15], 5)', expectedJson: 0 },
      { label: 'Case 4 (Single)', inputDisplay: 'nums = [4], target = 4', expectedDisplay: '0', pyCall: 'binary_search([4], 4)', jsCall: 'binarySearch([4], 4)', expectedJson: 0 },
    ],
  },
  {
    id: 'algo-sliding-window',
    number: 6,
    title: 'Max Sum Subarray of Size K',
    category: 'Algorithms',
    topic: 'Sliding Window',
    conceptLesson: {
      summary:
        'A Sliding Window reuses the sum from the previous window instead of re-adding all `k` elements from scratch.',
      keyIdea:
        'Compute the sum of the first `k` elements. Then for each step `i >= k`, add `nums[i]` and subtract `nums[i - k]`.',
      complexity: 'Target: O(n) Time | O(1) Space',
      pitfall: 'Track `max_sum` starting from the very first window, not `0` (in case all numbers are negative).',
    },
    statement: 'Given an integer array `nums` and an integer `k`, return the maximum sum of any contiguous subarray of length `k`.',
    examples: [
      { input: 'nums = [2, 1, 5, 1, 3, 2], k = 3', output: '9', explanation: 'Subarray [5, 1, 3] has sum 9.' },
      { input: 'nums = [2, 3, 4, 1, 5], k = 2', output: '7' },
    ],
    constraints: ['1 <= k <= nums.length <= 10^5'],
    hints: [
      'Sum the first k items first.',
      'Slide one index right: windowSum += nums[i] - nums[i - k].',
    ],
    starterTemplates: {
      python: `def max_subarray_k(nums, k):\n    # TODO: Return maximum sum of any contiguous subarray of size k\n    pass\n`,
      javascript: `function maxSubarrayK(nums, k) {\n  // TODO: Return maximum sum of any contiguous subarray of size k\n}\n`,
      c: `#include <stdio.h>\n\nint main() {\n    int nums[] = {2, 1, 5, 1, 3, 2};\n    // TODO: Print max sum for k = 3\n    return 0;\n}\n`,
      cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int nums[] = {2, 1, 5, 1, 3, 2};\n    // TODO: Print max sum for k = 3\n    return 0;\n}\n`,
      java: `public class Main {\n    public static void main(String[] args) {\n        int[] nums = {2, 1, 5, 1, 3, 2};\n        // TODO: Print max sum for k = 3\n    }\n}\n`,
    },
    sampleCases: [
      { label: 'Case 1', inputDisplay: 'nums = [2,1,5,1,3,2], k = 3', expectedDisplay: '9', pyCall: 'max_subarray_k([2,1,5,1,3,2], 3)', jsCall: 'maxSubarrayK([2,1,5,1,3,2], 3)', expectedJson: 9 },
      { label: 'Case 2', inputDisplay: 'nums = [2,3,4,1,5], k = 2', expectedDisplay: '7', pyCall: 'max_subarray_k([2,3,4,1,5], 2)', jsCall: 'maxSubarrayK([2,3,4,1,5], 2)', expectedJson: 7 },
    ],
    hiddenCases: [
      { label: 'Case 3 (All Negatives)', inputDisplay: 'nums = [-4, -2, -8, -1], k = 2', expectedDisplay: '-6', pyCall: 'max_subarray_k([-4, -2, -8, -1], 2)', jsCall: 'maxSubarrayK([-4, -2, -8, -1], 2)', expectedJson: -6 },
    ],
  },
  {
    id: 'algo-climbing-stairs',
    number: 7,
    title: 'Climbing Stairs (DP)',
    category: 'Algorithms',
    topic: 'Dynamic Programming',
    conceptLesson: {
      summary:
        'Dynamic Programming breaks a big problem into overlapping subproblems and builds the answer from small base cases upward.',
      keyIdea:
        'To reach step `n`, you must come from step `n - 1` (1 step) or step `n - 2` (2 steps), so `ways(n) = ways(n - 1) + ways(n - 2)`.',
      complexity: 'Target: O(n) Time | O(1) Space',
      pitfall: 'Plain recursion without memoization takes O(2^n) and times out on larger `n`.',
    },
    statement: 'You are climbing a staircase with `n` steps. Each time you can climb either `1` or `2` steps. Return the number of distinct ways you can reach the top.',
    examples: [
      { input: 'n = 2', output: '2', explanation: '1+1 or 2' },
      { input: 'n = 3', output: '3', explanation: '1+1+1, 1+2, or 2+1' },
    ],
    constraints: ['1 <= n <= 45'],
    hints: [
      'Base cases: for n=1 there is 1 way; for n=2 there are 2 ways.',
      'Use two rolling variables `prev` and `curr` in a loop from 3 to n.',
    ],
    starterTemplates: {
      python: `def climb_stairs(n):\n    # TODO: Return distinct ways to climb n steps\n    pass\n`,
      javascript: `function climbStairs(n) {\n  // TODO: Return distinct ways to climb n steps\n}\n`,
      c: `#include <stdio.h>\n\nint main() {\n    // TODO: Compute ways for n = 5 and print it\n    return 0;\n}\n`,
      cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: Compute ways for n = 5 and print it\n    return 0;\n}\n`,
      java: `public class Main {\n    public static void main(String[] args) {\n        // TODO: Compute ways for n = 5 and print it\n    }\n}\n`,
    },
    sampleCases: [
      { label: 'Case 1', inputDisplay: 'n = 2', expectedDisplay: '2', pyCall: 'climb_stairs(2)', jsCall: 'climbStairs(2)', expectedJson: 2 },
      { label: 'Case 2', inputDisplay: 'n = 3', expectedDisplay: '3', pyCall: 'climb_stairs(3)', jsCall: 'climbStairs(3)', expectedJson: 3 },
    ],
    hiddenCases: [
      { label: 'Case 3', inputDisplay: 'n = 5', expectedDisplay: '8', pyCall: 'climb_stairs(5)', jsCall: 'climbStairs(5)', expectedJson: 8 },
      { label: 'Case 4', inputDisplay: 'n = 10', expectedDisplay: '89', pyCall: 'climb_stairs(10)', jsCall: 'climbStairs(10)', expectedJson: 89 },
    ],
  },
  {
    id: 'algo-valid-palindrome',
    number: 8,
    title: 'Valid Palindrome',
    category: 'Algorithms',
    topic: 'Strings & Two Pointers',
    conceptLesson: {
      summary:
        'A palindrome reads the same forwards and backwards after normalizing case and ignoring non-alphanumeric characters.',
      keyIdea:
        'Clean/lowercase the string (or skip non-alphanumeric chars with two pointers `l` and `r`) and verify `s[l] == s[r]` until pointers meet.',
      complexity: 'Target: O(n) Time | O(1) or O(n) Space',
      pitfall: 'Do not forget to ignore spaces and punctuation, and compare case-insensitively.',
    },
    statement: 'Given a string `s`, return `true` if it is a palindrome after converting uppercase letters to lowercase and removing all non-alphanumeric characters, or `false` otherwise.',
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: 'true' },
      { input: 's = "race a car"', output: 'false' },
    ],
    constraints: ['1 <= s.length <= 2 * 10^5'],
    hints: [
      'Filter characters so only letters and digits remain, and lowercase them.',
      'Compare the cleaned string against its reverse (or use two pointers).',
    ],
    starterTemplates: {
      python: `def is_palindrome(s):\n    # TODO: Normalize alphanumeric chars and check if palindrome\n    pass\n`,
      javascript: `function isPalindrome(s) {\n  // TODO: Normalize alphanumeric chars and check if palindrome\n}\n`,
      c: `#include <stdio.h>\n\nint main() {\n    // TODO: Check palindrome and print 1 or 0\n    return 0;\n}\n`,
      cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    // TODO: Check palindrome and print 1 or 0\n    return 0;\n}\n`,
      java: `public class Main {\n    public static void main(String[] args) {\n        // TODO: Check palindrome and print true or false\n    }\n}\n`,
    },
    sampleCases: [
      { label: 'Case 1', inputDisplay: 's = "A man, a plan, a canal: Panama"', expectedDisplay: 'true', pyCall: 'is_palindrome("A man, a plan, a canal: Panama")', jsCall: 'isPalindrome("A man, a plan, a canal: Panama")', expectedJson: true },
      { label: 'Case 2', inputDisplay: 's = "race a car"', expectedDisplay: 'false', pyCall: 'is_palindrome("race a car")', jsCall: 'isPalindrome("race a car")', expectedJson: false },
    ],
    hiddenCases: [
      { label: 'Case 3 (Space)', inputDisplay: 's = " "', expectedDisplay: 'true', pyCall: 'is_palindrome(" ")', jsCall: 'isPalindrome(" ")', expectedJson: true },
    ],
  },

  // ─── DATABASES (SQL) ─────────────────────────────────────────────────────────
  {
    id: 'db-high-salary',
    number: 9,
    title: 'High-Salary Employees',
    category: 'Databases',
    topic: 'SQL SELECT & WHERE',
    conceptLesson: {
      summary:
        'SQL `SELECT` chooses which columns to return, `FROM` picks the table, `WHERE` filters rows, and `ORDER BY` sorts the final result.',
      keyIdea:
        'Combine `SELECT name, salary FROM Employees WHERE salary >= 80000 ORDER BY salary DESC;`',
      complexity: 'SQL Pattern: SELECT + WHERE + ORDER BY',
      pitfall: 'Always include `ORDER BY` when test cases expect a deterministic row order.',
    },
    statement:
      'Table `Employees(id INT, name TEXT, dept TEXT, salary INT)`.\n\nWrite a SQL query to return the `name` and `salary` of every employee earning **at least 80000**, ordered by `salary` descending.',
    examples: [
      {
        input: 'Employees: (1, Asha, Eng, 95000), (2, Ravi, Sales, 60000), (3, Leo, Eng, 82000)',
        output: '[["Asha", 95000], ["Leo", 82000]]',
      },
    ],
    constraints: ['Engine: SQLite (runs natively in-browser)', 'Return columns: name, salary'],
    hints: [
      'Filter rows with WHERE salary >= 80000.',
      'Sort highest salary first using ORDER BY salary DESC.',
    ],
    schemaSql: `
      CREATE TABLE Employees (id INT, name TEXT, dept TEXT, salary INT);
      INSERT INTO Employees VALUES (1, 'Asha', 'Eng', 95000), (2, 'Ravi', 'Sales', 60000), (3, 'Leo', 'Eng', 82000);
    `,
    hiddenSchemaSql: `
      CREATE TABLE Employees (id INT, name TEXT, dept TEXT, salary INT);
      INSERT INTO Employees VALUES (1, 'Asha', 'Eng', 95000), (2, 'Ravi', 'Sales', 60000), (3, 'Leo', 'Eng', 82000), (4, 'Maya', 'HR', 80000);
    `,
    starterSql: `-- Write your SQL query to return name and salary for salary >= 80000\nSELECT name, salary\nFROM Employees\n-- TODO: Add WHERE and ORDER BY\n;\n`,
    expectedSqlRows: [['Asha', 95000], ['Leo', 82000]],
    expectedHiddenSqlRows: [['Asha', 95000], ['Leo', 82000], ['Maya', 80000]],
    sampleCases: [{ label: 'Sample Table', inputDisplay: '3 Employees', expectedDisplay: '[["Asha", 95000], ["Leo", 82000]]' }],
    hiddenCases: [{ label: 'Boundary (salary = 80000)', inputDisplay: '4 Employees', expectedDisplay: '[["Asha", 95000], ["Leo", 82000], ["Maya", 80000]]' }],
  },
  {
    id: 'db-dept-aggregation',
    number: 10,
    title: 'Department Headcount (GROUP BY)',
    category: 'Databases',
    topic: 'SQL Aggregation & GROUP BY',
    conceptLesson: {
      summary:
        '`GROUP BY` collapses rows sharing the same value into summary buckets so aggregate functions like `COUNT(*)`, `SUM()`, and `AVG()` can compute per-group metrics.',
      keyIdea:
        'Group by `dept`, compute `COUNT(*)`, and use `HAVING COUNT(*) >= 2` to filter groups (not `WHERE`, which filters individual rows before grouping).',
      complexity: 'SQL Pattern: GROUP BY + COUNT(*) + HAVING',
      pitfall: 'Filtering on `COUNT(*)` must go in `HAVING`, never in `WHERE`.',
    },
    statement:
      'Table `Employees(id INT, name TEXT, dept TEXT, salary INT)`.\n\nWrite a SQL query to return `(dept, COUNT(*))` for every department that has **at least 2 employees**, ordered by `dept` ascending.',
    examples: [
      {
        input: 'Employees in Eng (2), Sales (1), Ops (2)',
        output: '[["Eng", 2], ["Ops", 2]]',
      },
    ],
    constraints: ['Return columns: dept, count', 'Order by dept ASC'],
    hints: [
      'Use SELECT dept, COUNT(*) FROM Employees GROUP BY dept.',
      'Add HAVING COUNT(*) >= 2 ORDER BY dept ASC.',
    ],
    schemaSql: `
      CREATE TABLE Employees (id INT, name TEXT, dept TEXT, salary INT);
      INSERT INTO Employees VALUES (1, 'Asha', 'Eng', 95000), (2, 'Leo', 'Eng', 82000), (3, 'Ravi', 'Sales', 60000), (4, 'Nia', 'Ops', 70000), (5, 'Sam', 'Ops', 72000);
    `,
    hiddenSchemaSql: `
      CREATE TABLE Employees (id INT, name TEXT, dept TEXT, salary INT);
      INSERT INTO Employees VALUES (1, 'Asha', 'Eng', 95000), (2, 'Leo', 'Eng', 82000), (3, 'Kai', 'Eng', 85000), (4, 'Ravi', 'Sales', 60000), (5, 'Nia', 'Ops', 70000), (6, 'Sam', 'Ops', 72000);
    `,
    starterSql: `-- Return dept and employee count for departments with >= 2 employees\nSELECT dept, COUNT(*)\nFROM Employees\n-- TODO: Add GROUP BY, HAVING, and ORDER BY\n;\n`,
    expectedSqlRows: [['Eng', 2], ['Ops', 2]],
    expectedHiddenSqlRows: [['Eng', 3], ['Ops', 2]],
    sampleCases: [{ label: 'Sample Table', inputDisplay: '5 Employees', expectedDisplay: '[["Eng", 2], ["Ops", 2]]' }],
    hiddenCases: [{ label: 'Larger Eng Team', inputDisplay: '6 Employees', expectedDisplay: '[["Eng", 3], ["Ops", 2]]' }],
  },
  {
    id: 'db-inner-join',
    number: 11,
    title: 'Employees & Department Names (JOIN)',
    category: 'Databases',
    topic: 'SQL INNER JOIN',
    conceptLesson: {
      summary:
        '`INNER JOIN` combines rows from two normalized tables wherever a foreign key matches a primary key (`Employees.dept_id = Departments.id`).',
      keyIdea:
        'Join `Employees e` with `Departments d` on `e.dept_id = d.id` and select `e.name, d.dept_name`.',
      complexity: 'SQL Pattern: INNER JOIN ... ON ...',
      pitfall: 'Always qualify column names with table aliases (`e.id`, `d.id`) when both tables have an `id` column.',
    },
    statement:
      'Tables:\n- `Employees(id INT, name TEXT, dept_id INT)`\n- `Departments(id INT, dept_name TEXT)`\n\nWrite a SQL query returning `(name, dept_name)` for each employee, ordered by `e.id` ascending.',
    examples: [
      {
        input: 'Employees: (1, Asha, 10), (2, Ravi, 20) | Departments: (10, Engineering), (20, Design)',
        output: '[["Asha", "Engineering"], ["Ravi", "Design"]]',
      },
    ],
    constraints: ['Return columns: name, dept_name', 'Order by Employees.id ASC'],
    hints: [
      'Use FROM Employees e INNER JOIN Departments d ON e.dept_id = d.id.',
      'Select e.name, d.dept_name and ORDER BY e.id ASC.',
    ],
    schemaSql: `
      CREATE TABLE Employees (id INT, name TEXT, dept_id INT);
      CREATE TABLE Departments (id INT, dept_name TEXT);
      INSERT INTO Departments VALUES (10, 'Engineering'), (20, 'Design');
      INSERT INTO Employees VALUES (1, 'Asha', 10), (2, 'Ravi', 20);
    `,
    hiddenSchemaSql: `
      CREATE TABLE Employees (id INT, name TEXT, dept_id INT);
      CREATE TABLE Departments (id INT, dept_name TEXT);
      INSERT INTO Departments VALUES (10, 'Engineering'), (20, 'Design'), (30, 'Data');
      INSERT INTO Employees VALUES (1, 'Asha', 10), (2, 'Ravi', 20), (3, 'Zoe', 30);
    `,
    starterSql: `-- Join Employees and Departments to return (name, dept_name)\nSELECT e.name, d.dept_name\nFROM Employees e\n-- TODO: Add INNER JOIN ... ON ... and ORDER BY\n;\n`,
    expectedSqlRows: [['Asha', 'Engineering'], ['Ravi', 'Design']],
    expectedHiddenSqlRows: [['Asha', 'Engineering'], ['Ravi', 'Design'], ['Zoe', 'Data']],
    sampleCases: [{ label: 'Sample Join', inputDisplay: '2 Employees, 2 Depts', expectedDisplay: '[["Asha", "Engineering"], ["Ravi", "Design"]]' }],
    hiddenCases: [{ label: '3rd Department', inputDisplay: '3 Employees, 3 Depts', expectedDisplay: '[["Asha", "Engineering"], ["Ravi", "Design"], ["Zoe", "Data"]]' }],
  },
  {
    id: 'db-top-scores',
    number: 12,
    title: 'Top 2 Leaderboard Scores',
    category: 'Databases',
    topic: 'SQL ORDER BY & LIMIT',
    conceptLesson: {
      summary:
        '`ORDER BY col DESC LIMIT n` is the classic SQL pattern for top-N queries and leaderboards.',
      keyIdea: 'Sort by `score DESC` (break ties with `username ASC`) and keep only the top 2 rows using `LIMIT 2`.',
      complexity: 'SQL Pattern: ORDER BY ... DESC LIMIT 2',
      pitfall: 'Forgetting `DESC` sorts lowest scores first (ascending is the SQL default).',
    },
    statement:
      'Table `Players(username TEXT, score INT)`.\n\nWrite a SQL query to return `(username, score)` of the **top 2 highest-scoring players** (break ties by `username ASC`).',
    examples: [
      {
        input: 'Players: (zoe, 120), (amy, 250), (leo, 200)',
        output: '[["amy", 250], ["leo", 200]]',
      },
    ],
    constraints: ['Return at most 2 rows', 'Columns: username, score'],
    hints: [
      'Order by score DESC, username ASC.',
      'Add LIMIT 2 at the end.',
    ],
    schemaSql: `
      CREATE TABLE Players (username TEXT, score INT);
      INSERT INTO Players VALUES ('zoe', 120), ('amy', 250), ('leo', 200);
    `,
    hiddenSchemaSql: `
      CREATE TABLE Players (username TEXT, score INT);
      INSERT INTO Players VALUES ('zoe', 120), ('amy', 250), ('leo', 250), ('kai', 180);
    `,
    starterSql: `-- Return the top 2 (username, score) rows\nSELECT username, score\nFROM Players\n-- TODO: Add ORDER BY and LIMIT 2\n;\n`,
    expectedSqlRows: [['amy', 250], ['leo', 200]],
    expectedHiddenSqlRows: [['amy', 250], ['leo', 250]],
    sampleCases: [{ label: 'Sample Leaderboard', inputDisplay: '3 Players', expectedDisplay: '[["amy", 250], ["leo", 200]]' }],
    hiddenCases: [{ label: 'Tie-Breaker', inputDisplay: '4 Players (250 tie)', expectedDisplay: '[["amy", 250], ["leo", 250]]' }],
  },
];

export const ARENA_PROBLEMS: ArenaProblem[] =
  QUESTION_BANK_700.map(buildArenaProblemFromBank);
