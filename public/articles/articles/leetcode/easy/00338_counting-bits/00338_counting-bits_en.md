- Use bitwise technique
- `ans = [0] * (n + 1)`: store answer (list)
- `ans[i >> 1]`:
    - `>> 1`: Same as `// 2` but a bit faster
    - This reuses the count of 1s from i without the lowest bit
    Ex. 5(101) >> 1 -> 2(10)
    Ex. 5(110) >> 1 -> 3(11)

- `(i & 1)`:
    - Compare `i`s lowest bitwise and 1
    Ex. 5(101) & 1(001) -> 001
    Ex. 6(110) & 1(001) -> 000

```py
class Solution:
    def countBits(self, n: int) -> List[int]:    
        ans = [0] * (n + 1)
        # Start loop from 1 (ans[0] must be 0)
        for i in range(1, n + 1):
            ans[i] = ans[i >> 1] + (i & 1)
        return ans
```

# Complexity
- Time complexity: O(n)
- Space complexity: O(n)

# Link
https://leetcode.com/problems/counting-bits/solutions/6935386/python-bit-manipulation-tc-on-sc-on-by-j-po5e