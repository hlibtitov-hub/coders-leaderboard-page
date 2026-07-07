// Dummy data used across the application until the backend is implemented.

export const CATEGORIES = ['Data structure', 'Graphs', 'Databases', 'Algorithms', 'Stacks']

export const CHALLENGES = [
  {
    id: 145,
    title: 'Two-sum',
    description: `
### Problem Statement:

Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`. You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.

### Example:

Input: \`nums = [2,7,11,15]\`, \`target = 9\`

Output: \`[0,1]\`

Explanation: \`nums[0] + nums[1] = 2 + 7 = 9\`, so the answer is \`[0,1]\`.

### Constraints:

- \`2 <= nums.length <= 10^4\`
- \`-10^9 <= nums[i] <= 10^9\`
- \`-10^9 <= target <= 10^9\`
- Only one valid answer exists.

### Approach:

A brute force approach involves iterating through the array and checking every pair of elements to see if their sum equals the target. However, this approach would have a time complexity of O(n^2). A more efficient approach involves using a hash table (or dictionary in Python) to store the indices of the elements as we iterate through the array. This way, we can check if the complement of the current element (target - current element) exists in the hash table in constant time, reducing the time complexity to O(n).
`,
    category: 'Data structure',
    difficulty: 'Easy',
    status: 'Completed',
    solutionRate: '45%',
    maintainer: 'Goerge Harvy',
    tests: [
      { id: 1, inputText: 'nums = [2, 7, 11, 15], target = 9', outputText: '[0, 1]' },
      { id: 2, inputText: 'nums = [3, 2, 4], target = 6', outputText: '[1, 2]' },
    ],
  },
  {
    id: 146,
    title: 'Fibonatci series',
    description: `
### Problem Statement:

Given a number \`n\`, return the \`n\`-th number of the Fibonacci series. The Fibonacci series is a sequence where each number is the sum of the two preceding ones, starting from \`0\` and \`1\`.

### Example:

Input: \`n = 6\`

Output: \`8\`

Explanation: The series is \`0, 1, 1, 2, 3, 5, 8\`, so the 6th number is \`8\`.

### Constraints:

- \`0 <= n <= 30\`
`,
    category: 'Data structure',
    difficulty: 'Moderate',
    status: 'Attempted',
    solutionRate: '45%',
    maintainer: 'Goerge Harvy',
    tests: [
      { id: 1, inputText: 'n = 6', outputText: '8' },
      { id: 2, inputText: 'n = 10', outputText: '55' },
    ],
  },
  {
    id: 147,
    title: 'Skyline problem',
    description: `
### Problem Statement:

A city's skyline is the outer contour of the silhouette formed by all the buildings in that city when viewed from a distance. Given the locations and heights of all the buildings, return the skyline formed by these buildings collectively.

### Example:

Input: \`buildings = [[2,9,10],[3,7,15],[5,12,12]]\`

Output: \`[[2,10],[3,15],[7,12],[12,0]]\`

### Constraints:

- \`1 <= buildings.length <= 10^4\`
`,
    category: 'Data structure',
    difficulty: 'Moderate',
    status: 'Pending',
    solutionRate: '45%',
    maintainer: 'Goerge Harvy',
    tests: [
      { id: 1, inputText: 'buildings = [[2,9,10],[3,7,15],[5,12,12]]', outputText: '[[2,10],[3,15],[7,12],[12,0]]' },
    ],
  },
]

export const TRENDING_CATEGORIES = [
  { category: 'Graphs', count: 100 },
  { category: 'Stacks', count: 45 },
  { category: 'Algorthims', count: 20 },
  { category: 'Databases', count: 3 },
]

export const TOP_CODERS = [
  {
    id: 101,
    first_name: 'Alice',
    last_name: 'Johnson',
    avatar_url: 'https://i.pravatar.cc/150?img=1',
    score: 350,
  },
  {
    id: 102,
    first_name: 'Bob',
    last_name: 'Smith',
    avatar_url: 'https://i.pravatar.cc/150?img=2',
    score: 320,
  },
  {
    id: 103,
    first_name: 'Emily',
    last_name: 'Davis',
    avatar_url: 'https://i.pravatar.cc/150?img=5',
    score: 290,
  },
  {
    id: 104,
    first_name: 'Michael',
    last_name: 'Brown',
    avatar_url: 'https://i.pravatar.cc/150?img=4',
    score: 270,
  },
]

export const LEADERBOARD = [
  {
    rank: 1,
    first_name: 'John',
    last_name: 'Doe',
    score: 400,
    solved_challenges: 150,
  },
  {
    rank: 2,
    first_name: 'Alice',
    last_name: 'Smith',
    score: 350,
    solved_challenges: 140,
  },
  {
    rank: 3,
    first_name: 'Emma',
    last_name: 'Johnson',
    score: 320,
    solved_challenges: 135,
  },
]

// Deterministic pseudo-random submissions data for the profile heatmap (last year).
export function generateHeatmapData() {
  const data = []
  const today = new Date()
  for (let i = 364; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    // simple deterministic "randomness"
    const seed = (d.getDate() * 31 + d.getMonth() * 12 + d.getDay() * 7) % 37
    if (seed % 4 === 0) {
      const y = d.getFullYear()
      const m = String(d.getMonth() + 1).padStart(2, '0')
      const day = String(d.getDate()).padStart(2, '0')
      data.push({ date: `${y}/${m}/${day}`, count: (seed % 6) + 1 })
    }
  }
  return data
}
