---
title: Introduction to DP
author: Tossaporn Saengja & Pasit Sangprachathanarak
---

## หลักการ

Dynamic programming (DP) คือการแก้ปัญหาใหญ่จากคำตอบของปัญหาย่อย (subproblem) โดย **จำคำตอบของแต่ละปัญหาย่อยไว้** เพื่อจะได้ไม่ต้องคำนวณซ้ำ

ปัญหาที่ใช้ DP ได้มักมีสองคุณสมบัติ

- คำตอบของปัญหาใหญ่สร้างได้จากคำตอบของปัญหาย่อย (optimal substructure)
- ปัญหาย่อยเดิมถูกถามซ้ำหลายครั้ง จึงคุ้มที่จะจำไว้ (overlapping subproblems)

โจทย์ DP ส่วนใหญ่ถามหนึ่งในสองแบบ

- หาคำตอบที่ดีที่สุด (optimal) เช่น ใช้เหรียญน้อยที่สุด
- นับจำนวนวิธี (counting) เช่น วิธีทอนเงิน

## จาก recursion สู่ DP: Fibonacci

ลำดับ Fibonacci คือ $1,1,2,3,5,8,13,\cdots$ โดย $f(n) = f(n - 1) + f(n - 2)$

ถ้าเขียน recursion ตรง ๆ จะเรียก `fib(n - 2)` ซ้ำหลายรอบมาก เช่น `fib(5)` เรียก `fib(3)` สองครั้ง และ `fib(2)` สามครั้ง จำนวนการเรียกฟังก์ชันจึงโตแบบ $O(2^{n})$

```cpp
long long fib(int n) {
    if (n <= 2) return 1;
    return fib(n - 1) + fib(n - 2);  // คำนวณ subproblem เดิมซ้ำ
}
```

### Top-down (memoization)

เก็บคำตอบที่เคยคำนวณไว้ใน array แล้วตอบทันทีเมื่อถูกถามซ้ำ แต่ละ $n$ คำนวณจริงเพียงครั้งเดียว จึงเหลือ $O(n)$

```cpp
long long memo[91];  // 0 = ยังไม่เคยคำนวณ

long long fib(int n) {
    if (n <= 2) return 1;
    if (memo[n] != 0) return memo[n];
    return memo[n] = fib(n - 1) + fib(n - 2);
}
```

### Bottom-up (tabulation)

เติมตารางจากปัญหาเล็กไปใหญ่ด้วย loop ไม่ต้องใช้ recursion โดย Bottom-up มักจะเร็วกว่าเล็กน้อย

```cpp
long long dp[91];
dp[1] = dp[2] = 1;
for (int i = 3; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
}
```

ในการแข่งขันนิยมเขียนแบบ bottom-up แต่ top-down มักคิดง่ายกว่าเมื่อเพิ่งเริ่มออกแบบ state

## วิธีการออกแบบ DP

1. **State**: `dp[i]` หมายถึงอะไร
2. **Transition**: คำนวณ `dp[i]` จาก state ที่เล็กกว่าอย่างไร
3. **Base case**: state ที่รู้คำตอบแน่นอน
4. **Answer และลำดับการคำนวณ**: คำตอบอยู่ที่ state ไหน และต้องเติมตารางตามลำดับใด

Time complexity โดยประมาณคือ (จำนวน state) $\times$ (เวลาต่อหนึ่ง transition)

## [Coin Change](https://cses.fi/problemset/task/1634)

มีเหรียญมูลค่า $c_{1},c_{2},\cdots,c_{k}$ แต่ละแบบใช้ได้ไม่จำกัด ต้องการทอนเงิน $n$ บาทโดยใช้เหรียญ **น้อยที่สุด**

ในบท [Greedy](../misc/greedy.md) เราหยิบเหรียญมูลค่ามากที่สุดก่อน ซึ่งใช้ได้กับเหรียญไทย แต่ถ้าเหรียญเป็น $\{ 1,3,4\}$ และ $n = 6$

- Greedy: $4 + 1 + 1$ ใช้ 3 เหรียญ
- คำตอบจริง: $3 + 3$ ใช้ 2 เหรียญ

การเลือกที่ดูดีที่สุด (หยิบ 4) ทำให้คำตอบรวมแย่ลง เราจึงต้องลองทุกทางเลือก แล้วใช้ DP จำผลไว้

1. **State**: `dp[i]` = จำนวนเหรียญน้อยที่สุดที่ใช้ทอนเงิน $i$ บาท
2. **Transition**: เหรียญสุดท้ายที่ใช้ต้องเป็นเหรียญใดเหรียญหนึ่ง ถ้าเหรียญสุดท้ายคือ $c$ ที่เหลือคือการทอน $i - c$ ให้ดีที่สุด จึงได้ `dp[i] = dp[i-c] + 1` ลองทุกเหรียญที่ไม่เกิน $i$ แล้วเอาค่าน้อยที่สุด
3. **Base case**: `dp[0] = 0` และถ้าทอนไม่ได้ให้ `dp[i]` เป็น $\infty$
4. **Answer**: `dp[n]` โดยเติมจาก $i = 1$ ขึ้นไป

ผลลัพธ์เมื่อเหรียญเป็น $\{ 1,3,4\}$

| $i$     | 0   | 1   | 2   | 3   | 4   | 5   | 6   | 7   | 8   | 9   | 10  |
|---------|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|-----|
| `dp[i]` | 0   | 1   | 2   | 1   | 1   | 2   | 2   | 2   | 2   | 3   | 3   |

ลองเติมตารางเองทีละช่องด้านล่าง เพื่อทายค่าแต่ละช่องก่อนดูเฉลย และลองเปลี่ยนชุดเหรียญเพื่อหาตัวอย่างที่ greedy ผิด

<div class="widget" data-widget="coin-change"><noscript>เปิด JavaScript เพื่อใช้งานแบบฝึกโต้ตอบนี้</noscript></div>

```cpp
const int INF = 1e9;
vector<int> dp(n + 1, INF);
dp[0] = 0;
for (int i = 1; i <= n; i++) {
    for (int c : coins) {
        if (c <= i && dp[i - c] != INF) {
            dp[i] = min(dp[i], dp[i - c] + 1);
        }
    }
}
cout << (dp[n] == INF ? -1 : dp[n]);
```

Time complexity $O(nk)$ เพราะมี $n$ state และแต่ละ state ลอง $k$ เหรียญ

## [Coin Combination](https://cses.fi/problemset/task/1635)

ถ้าเปลี่ยนคำถามเป็น “หยิบเหรียญทีละเหรียญให้รวมได้ $n$ มีกี่แบบ” ก็ใช้โครงเดิม แค่เปลี่ยนจากหาค่าน้อยสุดเป็น **บวกทุกทางเลือก** และเริ่มที่ `dp[0] = 1`

```cpp
vector<long long> dp(n + 1, 0);
dp[0] = 1;
for (int i = 1; i <= n; i++) {
    for (int c : coins) {
        if (c <= i) dp[i] = (dp[i] + dp[i - c]) % MOD;
    }
}
```

จำนวนวิธีมักใหญ่มาก โจทย์จึงให้ตอบเป็นเศษจากการหารด้วย `MOD` เช่น $10^{9} + 7$

## [Grid paths](https://cses.fi/problemset/task/1638)

นับจำนวนทางเดินจากมุมซ้ายบนไปมุมขวาล่างของตาราง $n \times n$ โดยเดินได้แค่ขวาหรือลง และห้ามผ่านช่องที่เป็น `*`

1. **State**: `dp[r][c]` = จำนวนทางจาก $(0, 0)$ ถึง $(r, c)$
2. **Transition**: มาถึง $(r, c)$ ได้จากบนหรือซ้ายเท่านั้น จึงได้ `dp[r][c] = dp[r-1][c] + dp[r][c-1]`
3. **Base case**: `dp[0][0] = 1` (ถ้าไม่ใช่ `*`)
4. **Answer**: `dp[n-1][n-1]` เติมตารางจากแถวบนลงล่าง ซ้ายไปขวา

```cpp
dp[0][0] = (grid[0][0] == '.');
for (int r = 0; r < n; r++) {
    for (int c = 0; c < n; c++) {
        if (grid[r][c] == '*') { dp[r][c] = 0; continue; }
        if (r > 0) dp[r][c] = (dp[r][c] + dp[r - 1][c]) % MOD;
        if (c > 0) dp[r][c] = (dp[r][c] + dp[r][c - 1]) % MOD;
    }
}
```

Time complexity $O(n^{2})$

## บทถัดไป

DP แบบอื่น ๆ ใช้สี่ขั้นตอนเดียวกันนี้ ต่างกันแค่ state

- [Knapsack](knapsack.md): เลือกของใส่กระเป๋า
- [LCS](lcs.md): เทียบข้อความสองอัน
- [LIS](lis.md): ลำดับที่เพิ่มขึ้นเรื่อย ๆ
- [Interval DP](interval.md): คำตอบของช่วงใน array

## ข้อผิดพลาดที่พบบ่อย

- **State ไม่ชัด**: ถ้าอธิบาย `dp[i]` เป็นประโยคไม่ได้ มักจะเขียน transition ผิด
- **ลืม base case** หรือกำหนด base case ผิด เช่น `dp[0] = 0` กับ `dp[0] = 1` ให้ความหมายต่างกันมาก
- **INF overflow**: ถ้าใช้ `INT_MAX` เป็น $\infty$ แล้วบวก 1 จะกลายเป็นค่าติดลบ ใช้ `1e9` และเช็คก่อนบวก
- **ลำดับการเติมตารางผิด**: ต้องคำนวณ state ที่ต้องใช้ก่อนเสมอ
- **ขนาด array**: state `0..n` ต้องใช้ขนาด $n + 1$
- **ลืม mod** ในโจทย์นับจำนวนวิธี ทำให้ overflow

## เพิ่มเติม

- [An Introduction to Dynamic Programming](http://tcpc.me/2019/01/28/an-introduction-to-dynamic-programming.html) (aquablitz11)
- [Dynamic Programming](https://github.com/nattee/ioi-training-note/blob/main/Dynamic%20Programming/01-dynamic%20programming.pdf) (Aj. Nattee)

## โจทย์ฝึกฝน (Practice Problems)

- [Dice Combinations](https://cses.fi/problemset/task/1633)
- [Minimizing Coins](https://cses.fi/problemset/task/1634)
- [Coin Combinations I](https://cses.fi/problemset/task/1635)
- [Removing Digits](https://cses.fi/problemset/task/1637)
- [Grid Paths I](https://cses.fi/problemset/task/1638)
- [Nugget Number](https://programming.in.th/tasks/1003)
- [Go to School (TOI10)](https://programming.in.th/tasks/toi10_goschool)

**ฝึกเพิ่ม**

- [EDPC A: Frog 1](https://atcoder.jp/contests/dp/tasks/dp_a)
- [EDPC B: Frog 2](https://atcoder.jp/contests/dp/tasks/dp_b)
- [EDPC C: Vacation](https://atcoder.jp/contests/dp/tasks/dp_c)
- [EDPC H: Grid 1](https://atcoder.jp/contests/dp/tasks/dp_h)
- [Coin Combinations II](https://cses.fi/problemset/task/1636)
- [Array Description](https://cses.fi/problemset/task/1746)
- [House Robber](https://leetcode.com/problems/house-robber/)
- [Decode Ways](https://leetcode.com/problems/decode-ways/)
- [Maximum Subarray Sum](https://cses.fi/problemset/task/1643)
- [CF 455A: Boredom](https://codeforces.com/problemset/problem/455/A)
- [EDPC I: Coins](https://atcoder.jp/contests/dp/tasks/dp_i)
- [EDPC J: Sushi](https://atcoder.jp/contests/dp/tasks/dp_j)
- [EDPC K: Stones](https://atcoder.jp/contests/dp/tasks/dp_k)
- [Counting Towers](https://cses.fi/problemset/task/2413)
- [Counting Numbers](https://cses.fi/problemset/task/2220)

## ที่มา

เนื้อหาจาก [คู่มือโอลิมปิกคอมพิวเตอร์: Dynamic Programming](https://tossatree.com/cp-website/3003_dynamic-programming.html) และหัวข้อ Grid paths จาก[บท Dynamic Programming ขั้นสูง](https://tossatree.com/cp-website/4000_dp.html) โดย Tossaporn Saengja ใช้สัญญาอนุญาต [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) (จัดรูปแบบใหม่ เพิ่มลิงก์และโจทย์จาก programming.in.th)
