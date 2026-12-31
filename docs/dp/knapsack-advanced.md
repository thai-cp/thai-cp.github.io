---
title: Advanced Knapsack
author: Pasit Sangprachathanarak
---

ควรอ่าน [Knapsack](knapsack.md) มาก่อน

## [Bounded Knapsack](https://cses.fi/problemset/task/1159)

ของแบบที่ $i$ มีอยู่ $k_i$ ชิ้น (หนัก $w_i$ มูลค่า $v_i$ เท่ากันทุกชิ้น) วิธีตรงที่สุดคือแตกเป็นของ $k_i$ ชิ้นแล้วทำ 0/1 knapsack แต่จะใช้เวลา $\mathcal{O}(W \sum k_i)$ ซึ่งช้าเกินไปเมื่อ $k_i$ ใหญ่

### Binary splitting

ไม่ต้องแตกเป็นทีละชิ้น ให้มัดเป็นกองขนาด $1, 2, 4, 8, \dots$ และกองสุดท้ายเป็นเศษที่เหลือ เช่น $k = 13$ แบ่งเป็น $1, 2, 4, 6$ เลือกกองต่าง ๆ รวมกันจะได้ทุกจำนวนตั้งแต่ 0 ถึง 13 พอดี

ของแต่ละแบบจึงเหลือประมาณ $\log_2 k_i$ กอง แล้วทำ 0/1 knapsack กับกองพวกนี้

```cpp
vector<long long> dp(W + 1, 0);
for (int i = 1; i <= n; i++){
    int left = k[i];
    for (int size = 1; left > 0; size *= 2){
        int take = min(size, left);
        left -= take;
        long long weight = 1LL * take * w[i];
        long long value = 1LL * take * v[i];
        for (long long c = W; c >= weight; c--){
            dp[c] = max(dp[c], dp[c - weight] + value);
        }
    }
}
```

Time complexity $\mathcal{O}(W \sum \log k_i)$ เขียนสั้นและเร็วพอสำหรับโจทย์ส่วนใหญ่

### Sliding window

ทำให้เร็วขึ้นอีกได้จนตัว $\log$ หายไป สังเกตว่า `dp[c]` อ่านได้แค่จากช่องที่เศษของ $c$ หารด้วย $w_i$ เท่ากัน ให้ $c = r + t w_i$ โดย $0 \le r < w_i$ จะได้

$$
\text{new}[r + t w_i] = \max_{t - k_i \le j \le t} \big( \text{old}[r + j w_i] - j v_i \big) + t v_i
$$

ค่าในวงเล็บขึ้นกับ $j$ อย่างเดียว ส่วนช่วงของ $j$ เลื่อนไปทางขวาทีละหนึ่ง จึงเป็นโจทย์หาค่ามากสุดใน sliding window ใช้ [deque](../dsa-basic/queue.md) แบบ monotonic ได้

```cpp
vector<long long> dp(W + 1, 0); 
for (int i = 1; i <= n; i++){
    for (int r = 0; r < w[i] && r <= W; r++){
        deque<pair<int, long long>> dq;  // {j, old[r + j*w] - j*v}
        for (int t = 0; r + 1LL * t * w[i] <= W; t++){
            int c = r + t * w[i];
            long long key = dp[c] - 1LL * t * v[i];  // อ่านก่อนเขียนทับ
            while (!dq.empty() && dq.back().second <= key) dq.pop_back();
            dq.push_back({t, key});
            if (dq.front().first < t - k[i]) dq.pop_front();
            dp[c] = dq.front().second + 1LL * t * v[i];
        }
    }
}
```

แต่ละช่องเข้าและออก deque ไม่เกินอย่างละครั้ง time complexity จึงเป็น $\mathcal{O}(nW)$

## [Group Knapsack](https://leetcode.com/problems/maximum-value-of-k-coins-from-piles/)

ของถูกแบ่งเป็นกลุ่ม แต่ละกลุ่มหยิบได้ **ไม่เกินหนึ่งชิ้น** ให้ loop ความจุอยู่นอก loop ของในกลุ่ม ของในกลุ่มเดียวกันจะแข่งกันเพื่อช่อง `dp[c]` เดียว และอ่านจากค่าก่อนเริ่มกลุ่มนี้ทั้งหมด

```cpp
// groups[g] = รายการ {น้ำหนัก, มูลค่า} ของกลุ่ม g
vector<long long> dp(W + 1, 0);
for (auto &group : groups){
    for (int c = W; c >= 0; c--){
        for (auto &[weight, value] : group){
            if (c >= weight) dp[c] = max(dp[c], dp[c - weight] + value);
        }
    }
}
```

ถ้าสลับให้ loop ของอยู่นอก จะกลายเป็น 0/1 knapsack ธรรมดา คือหยิบหลายชิ้นจากกลุ่มเดียวกันได้

Time complexity $\mathcal{O}(W \times \text{จำนวนของทั้งหมด})$

## [Multiple State DP](https://leetcode.com/problems/ones-and-zeroes/)

ถ้าของแต่ละชิ้นกินทรัพยากรสองอย่าง เช่น น้ำหนัก $a_i$ ไม่เกิน $A$ และปริมาตร $b_i$ ไม่เกิน $B$ ก็เพิ่มมิติของ state อีกหนึ่ง

```cpp
vector<vector<long long>> dp(A + 1, vector<long long>(B + 1, 0));
for (int i = 1; i <= n; i++){
    for (int x = A; x >= a[i]; x--){
        for (int y = B; y >= b[i]; y--){
            dp[x][y] = max(dp[x][y], dp[x - a[i]][y - b[i]] + v[i]);
        }
    }
}
cout << dp[A][B];
```

Time complexity $\mathcal{O}(nAB)$ เทคนิคนี้ใช้กับเงื่อนไข "หยิบได้ไม่เกิน $K$ ชิ้น" ได้ด้วย โดยให้จำนวนชิ้นเป็นความจุอีกแบบ

## [Knapsack on tree](https://codeforces.com/problemset/problem/815/C)

มี tree ที่แต่ละ vertex มีมูลค่า เลือก $K$ vertex ให้มูลค่ารวมมากที่สุด โดยถ้าเลือก vertex ใด ต้องเลือก parent ของมันด้วย (ควรอ่าน [Graph Traversal](../graph/graph-traversal.md) มาก่อน)

1. **State**: `dp[u][j]` = มูลค่ามากสุดเมื่อเลือก $j$ vertex จาก subtree ของ $u$ โดยเลือก $u$ ด้วย
2. **Transition**: รวมลูก $v$ เข้ามาทีละตัว โดยแบ่งว่าเอา $a$ vertex จากส่วนที่รวมแล้ว และ $b$ vertex จาก subtree ของ $v$
3. **Base case**: `dp[u][0] = 0` และ `dp[u][1] = val[u]`
4. **Answer**: `dp[root][K]`

การรวมลูกแต่ละตัวคือ group knapsack โดย subtree ของลูกเป็นหนึ่งกลุ่ม เลือก $b$ ได้ค่าเดียว

```cpp
void dfs(int u){
    sz[u] = 1;
    dp[u].assign(K + 1, LLONG_MIN / 2);
    dp[u][0] = 0;
    dp[u][1] = val[u];
    for (int v : child[u]){
        dfs(v);
        for (int a = min(sz[u], K); a >= 1; a--){
            for (int b = 1; b <= min(sz[v], K - a); b++){
                dp[u][a + b] = max(dp[u][a + b], dp[u][a] + dp[v][b]);
            }
        }
        sz[u] += sz[v];
    }
}
```

loop ของ `a` และ `b` จำกัดด้วยขนาด subtree ที่รวมแล้ว แต่ละคู่ vertex จึงถูกนับครั้งเดียวตอนที่สอง subtree มาเจอกัน time complexity รวมทั้ง tree เป็น $\mathcal{O}(nK)$

## Fractional Knapsack

ถ้า **หั่นของได้** เช่น ทองแท่งหรือข้าวสาร ให้เรียงตามมูลค่าต่อน้ำหนักจากมากไปน้อย แล้วหยิบไปเรื่อย ๆ จนเต็ม ชิ้นสุดท้ายหั่นเอาเท่าที่ใส่ได้ ใช้เวลา $\mathcal{O}(n \log n)$

วิธีนี้เป็น [Greedy](../misc/greedy.md) และใช้กับ 0/1 knapsack ไม่ได้ ดูตัวอย่างต้นหน้า [Knapsack](knapsack.md) ที่หยิบชิ้นคุ้มสุดก่อนแล้วได้คำตอบแย่กว่า

## โจทย์ฝึกฝน (Practice Problems)

### Bounded Knapsack

- [Book Shop II](https://cses.fi/problemset/task/1159)
- [NOI 2018: Knapsack](https://oj.uz/problem/view/NOI18_knapsack)
- [EDPC M: Candies](https://atcoder.jp/contests/dp/tasks/dp_m) (นับจำนวนวิธี ใช้ [prefix sum](../dsa-basic/prefix-sum.md) แทน deque)

### Group และหลายมิติ

- [Maximum Value of K Coins From Piles](https://leetcode.com/problems/maximum-value-of-k-coins-from-piles/)
- [Number of Dice Rolls With Target Sum](https://leetcode.com/problems/number-of-dice-rolls-with-target-sum/)
- [Ones and Zeroes](https://leetcode.com/problems/ones-and-zeroes/)
- [USACO Gold: Exercise](http://www.usaco.org/index.php?page=viewproblem2&cpid=1043)

### Knapsack บน tree

- [CF 815C: Karen and Supermarket](https://codeforces.com/problemset/problem/815/C)
- [สลับลำดับตัวเลขจากต้นไม้](https://programming.in.th/tasks/o60_may11_treeinversion)

### Advanced

- [AtCoder ABC321 F: Subset Sum Queries](https://atcoder.jp/contests/abc321/tasks/abc321_f)
- [USACO Gold: Talent Show](http://www.usaco.org/index.php?page=viewproblem2&cpid=839)
- [USACO Gold: Cow Poetry](http://www.usaco.org/index.php?page=viewproblem2&cpid=897)
- [CF 837D: Round Subset](https://codeforces.com/contest/837/problem/D)
- [CEOI 2018: Cloud Computing](https://oj.uz/problem/view/CEOI18_clo)
