## 1928. Minimum Cost to Reach Destination in Time
https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time   
Difficulty: Hard  
Type; Dijkstra  
Time Complexity: O(E log n)
Space Complexity: O(n)

※ Not sure about Space complexity, I did `min_fee = [[float('inf')] * (maxTime + 1) for _ in range(n)]`

- Use Dijkstra's algorithm
- Once hit to the end node, return the fee which is guaranteed to be minimum cost

**`min_fee`**  
We can visit the same node multiple times, but we need to make it optimized.  
Track `new_fee` for each loop, the variable contain the lowest cost of the path (x -> y)
If visiting the same node again and the current fee is greater than before, just skip.

```py
from collections import defaultdict
import heapq

class Solution:
    def minCost(self, maxTime: int, edges: List[List[int]], passingFees: List[int]) -> int:
        n = len(passingFees)
        end = n - 1
        graph = defaultdict(list)
        for edge in edges:
            x, y, t = edge
            graph[x].append((y, t))
            graph[y].append((x, t))
        # graph = {0: [(1, 10), (3, 1)], 1: [(0, 10), (2, 10)], 2: [(1, 10), (5, 10)],
        #          5: [(2, 10), (4, 15)], 3: [(0, 1), (4, 10)], 4: [(3, 10), (5, 15)]})

        heap = [(passingFees[0], 0, 0)] # fee, time, node
        min_fee = [[float('inf')] * (maxTime + 1) for _ in range(n)] # min_fee[node][time]
        while heap:
            fee, time, node = heapq.heappop(heap)
            if node == end:
                return fee
            for n_node, n_time in graph[node]:
                new_time = time + n_time
                # Skip if hit to maxTime
                if new_time > maxTime:
                    continue
                new_fee = fee + passingFees[n_node]
                # Skip if fee at the path is greater than before
                if min_fee[n_node][new_time] <= new_fee:
                    continue
                # Update fee for the path
                min_fee[n_node][new_time] = new_fee
                heapq.heappush(heap, (new_fee, new_time, n_node))

        return -1
```

## Link
https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/solutions/6915381/python-dijkstra-dp-tc-oe-log-n-sc-on-by-mdq82