- Use Bit Manipulation technique
- Concept: add `n`'s least significant bit to res
    - `(res << 1)`... ex1. 101 -> 1010, ex2. 11 -> 110
    - `(n & 1)`... ex1. 2(10) & 1 -> 0, ex2. 3(11) & 1 -> 1
    - `n >>= 1`... ex1. 4(100) -> 10, ex2. 5(101) -> 10

```py
class Solution:
    def reverseBits(self, n: int) -> int:
        res = 0
        for i in range(32):
            res = (res << 1) | (n & 1)
            n >>= 1
        return res
```