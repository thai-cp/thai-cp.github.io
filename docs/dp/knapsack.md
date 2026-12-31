---
title: Knapsack
author: Tossaporn Saengja & Pasit Sangprachathanarak
---

ควรอ่าน [Introduction to DP](intro.md) มาก่อน

โจทย์ knapsack ทุกแบบมีโครงเดียวกัน คือเลือกของโดยที่น้ำหนักรวมต้องไม่เกินความจุ หน้านี้รวมแบบพื้นฐานที่เจอบ่อย ส่วนแบบที่ซับซ้อนขึ้นอยู่ใน [Advanced Knapsack](knapsack-advanced.md)

## [0/1 Knapsack](https://atcoder.jp/contests/dp/tasks/dp_d)

มีของ $n$ ชิ้น ชิ้นที่ $i$ หนัก $w_i$ มีมูลค่า $v_i$ ใส่กระเป๋าที่รับน้ำหนักได้ $W$ ให้มูลค่ารวมมากที่สุด แต่ละชิ้นเลือกได้ครั้งเดียว จึงเรียกว่า **0/1 knapsack** (หยิบหรือไม่หยิบ)

ตัวอย่าง: กระเป๋ารับได้ $W = 6$ มีของ 3 ชิ้น

| ชิ้นที่ | น้ำหนัก | มูลค่า |
| --- | --- | --- |
| 1 | 4 | 40 |
| 2 | 3 | 27 |
| 3 | 3 | 25 |

ลองหยิบชิ้นที่คุ้มที่สุดต่อน้ำหนักก่อน ชิ้นที่ 1 คุ้มสุด (น้ำหนักละ 10) แต่พอหยิบไปแล้ว ที่เหลืออีก 2 หน่วยก็ใส่อะไรไม่ได้เลย ได้มูลค่าแค่ 40 ส่วนคำตอบที่ดีที่สุดคือหยิบชิ้นที่ 2 กับ 3 ได้ 52

หยิบชิ้นไหนก็กระทบที่ว่างของชิ้นที่เหลือ เราจึงต้องลองทั้งหยิบและไม่หยิบ แล้วให้ DP จำผลไว้

1. **State**: `dp[i][c]` = มูลค่ามากสุดเมื่อพิจารณาของ $i$ ชิ้นแรก และน้ำหนักรวมไม่เกิน $c$
2. **Transition**: ชิ้นที่ $i$ มีสองทางเลือก เอาค่าที่มากกว่า
    - ไม่หยิบ: ได้ `dp[i-1][c]`
    - หยิบ (ต้องมี $c \ge w_i$): ได้ `dp[i-1][c - w_i] + v_i`
3. **Base case**: `dp[0][c] = 0`
4. **Answer**: `dp[n][W]`

ตารางของตัวอย่างด้านบน

| ของที่พิจารณาแล้ว | $c=0$ ถึง $2$ | $c=3$ | $c=4$ | $c=5$ | $c=6$ |
| --- | --- | --- | --- | --- | --- |
| ยังไม่มี | 0 | 0 | 0 | 0 | 0 |
| ชิ้นที่ 1 | 0 | 0 | 40 | 40 | 40 |
| ชิ้นที่ 1-2 | 0 | 27 | 40 | 40 | 40 |
| ชิ้นที่ 1-3 | 0 | 27 | 40 | 40 | 52 |

ช่องสุดท้ายมาจาก $\max(40,\ 27 + 25) = 52$ คือหยิบชิ้นที่ 3 แล้วใช้ที่ว่างอีก 3 หน่วยกับชิ้นที่ 2

```cpp
// w และ v ใช้ index 1..n
vector<vector<long long>> dp(n + 1, vector<long long>(W + 1, 0));
for (int i = 1; i <= n; i++){
    for (int c = 0; c <= W; c++){
        dp[i][c] = dp[i - 1][c];  // ไม่หยิบชิ้นที่ i
        if (c >= w[i]){          // หยิบชิ้นที่ i
            dp[i][c] = max(dp[i][c], dp[i - 1][c - w[i]] + v[i]);
        }
    }
}
cout << dp[n][W];
```

ตารางมีประมาณ $n \times W$ ช่อง แต่ละช่องเทียบแค่สองทาง จึงใช้เวลา $\mathcal{O}(nW)$

มูลค่ารวมอาจเกินขอบเขตของ `int` เช่นใน EDPC D ที่ของ 100 ชิ้นมีมูลค่าชิ้นละได้ถึง $10^{9}$ จึงต้องใช้ `long long`

## ลดเหลือ array 1 มิติ

แถว `i` อ่านค่าจากแถว `i-1` แถวเดียว จึงไม่ต้องเก็บทั้งตาราง ใช้ `dp[c]` แถวเดียวแล้วเขียนทับไปทีละชิ้นได้ memory จะลดจาก $\mathcal{O}(nW)$ เหลือ $\mathcal{O}(W)$

```cpp
vector<long long> dp(W + 1, 0);
for (int i = 1; i <= n; i++){
    for (int c = W; c >= w[i]; c--){  // ไล่จากมากไปน้อย
        dp[c] = max(dp[c], dp[c - w[i]] + v[i]);
    }
}
cout << dp[W];
```

ลำดับของ loop `c` สำคัญมาก ตอนคำนวณ `dp[c]` เราต้องการให้ `dp[c - w[i]]` ยังเป็นค่า **ก่อน** พิจารณาชิ้นที่ `i` พอไล่จากมากไปน้อย ช่องทางซ้ายยังไม่ถูกเขียนทับ ของแต่ละชิ้นจึงถูกใช้ได้ครั้งเดียว

ถ้าไล่จากน้อยไปมาก ดูของชิ้นที่ 2 (หนัก 3 มูลค่า 27) จะได้ `dp[3] = 27` ก่อน แล้ว `dp[6] = dp[3] + 27 = 54` เท่ากับหยิบชิ้นเดิมสองครั้ง

ลองเลือกทิศของ loop ด้านล่าง แล้วดูว่าช่องไหนหยิบของชิ้นเดิมซ้ำ

<div class="widget" data-widget="knapsack-1d"><noscript>เปิด JavaScript เพื่อใช้งานแบบฝึกโต้ตอบนี้</noscript></div>

## [Knapsack 2](https://atcoder.jp/contests/dp/tasks/dp_e)

โจทย์เดียวกับ 0/1 knapsack แต่ constraint เปลี่ยน

| | $n$ | $W$ | $w_i$ | $v_i$ |
| --- | --- | --- | --- | --- |
| Knapsack 1 (EDPC D) | $\le 100$ | $\le 10^{5}$ | $\le W$ | $\le 10^{9}$ |
| Knapsack 2 (EDPC E) | $\le 100$ | $\le 10^{9}$ | $\le W$ | $\le 10^{3}$ |

ข้อนี้ $nW$ อาจถึง $10^{11}$ สร้าง `dp[c]` ไม่ได้ แต่มูลค่าเล็กมาก มูลค่ารวม $V = \sum v_i$ ไม่เกิน $100 \times 10^{3} = 10^{5}$ จึงสลับหน้าที่กัน เอา **มูลค่าเป็น index** แล้วเก็บ **น้ำหนักเป็นค่า** ใน array

จากเดิมที่ถามว่า "น้ำหนักเท่านี้ ได้มูลค่ามากสุดเท่าไร" ก็ถามกลับว่า "อยากได้มูลค่าเท่านี้ ต้องแบกน้ำหนักน้อยสุดเท่าไร" ของที่เบากว่าแต่มูลค่าเท่ากันดีกว่าเสมอ เราจึงเก็บแค่ค่าน้อยสุดพอ

1. **State**: `light[s]` = น้ำหนักรวมน้อยที่สุดที่ทำมูลค่า $s$ พอดีได้
2. **Transition**: ไม่หยิบชิ้นที่ $i$ ได้ `light[s]` เดิม หยิบได้ `light[s - v_i] + w_i` เอาค่าที่น้อยกว่า
3. **Base case**: `light[0] = 0` ช่องอื่นเป็น $\infty$
4. **Answer**: $s$ ที่มากที่สุดซึ่ง `light[s]` $\le W$

ตัวอย่าง: $W = 10^{9}$ มีของ 3 ชิ้น

| ชิ้นที่ | น้ำหนัก | มูลค่า |
| --- | --- | --- |
| 1 | $6 \times 10^{8}$ | 3 |
| 2 | $5 \times 10^{8}$ | 2 |
| 3 | $4 \times 10^{8}$ | 2 |

ค่าในตาราง `light` (หน่วยเป็น $10^{8}$)

| ของที่พิจารณาแล้ว | $s=0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ยังไม่มี | 0 | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ |
| ชิ้นที่ 1 | 0 | $\infty$ | $\infty$ | 6 | $\infty$ | $\infty$ | $\infty$ | $\infty$ |
| ชิ้นที่ 1-2 | 0 | $\infty$ | 5 | 6 | $\infty$ | 11 | $\infty$ | $\infty$ |
| ชิ้นที่ 1-3 | 0 | $\infty$ | 4 | 6 | 9 | 10 | $\infty$ | 15 |

ความจุคือ 10 หน่วย ช่องขวาสุดที่ค่าไม่เกิน 10 คือ $s = 5$ (หยิบชิ้นที่ 1 กับ 3) คำตอบจึงเป็น 5

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(){
    int n;
    long long W;
    cin >> n >> W;

    vector<long long> w(n);
    vector<int> v(n);
    int V = 0;
    for (int i = 0; i < n; i++){
        cin >> w[i] >> v[i];
        V += v[i];
    }

    vector<long long> dp(V + 1, LLONG_MAX / 2);
    dp[0] = 0;
    for (int i = 0; i < n; i++){
        for (int s = V; s >= v[i]; s--){  // ไล่จากมากไปน้อย เพราะหยิบได้ชิ้นละครั้ง
            dp[s] = min(dp[s], dp[s - v[i]] + w[i]);
        }
    }

    int best = 0;
    for (int s = 0; s <= V; s++){
        if (dp[s] <= W) best = s;
    }
    cout << best;
}
```

Time complexity $\mathcal{O}(nV)$ และ memory $\mathcal{O}(V)$

ก่อนเลือก state ให้ดู constraint ว่าตัวไหนเล็ก ถ้า $W$ เล็กใช้แบบ Knapsack 1 ถ้ามูลค่ารวมเล็กใช้แบบ Knapsack 2

## [Unbounded Knapsack](https://www.geeksforgeeks.org/problems/rod-cutting0840/1)

ถ้าของแต่ละแบบหยิบได้ **ไม่จำกัดจำนวนครั้ง** การใช้ชิ้นเดิมซ้ำก็คือสิ่งที่เราต้องการ จึงกลับทิศ loop ให้ไล่จากน้อยไปมาก

```cpp
vector<long long> dp(W + 1, 0);
for (int i = 1; i <= n; i++){
    for (int c = w[i]; c <= W; c++){  // ไล่จากน้อยไปมาก
        dp[c] = max(dp[c], dp[c - w[i]] + v[i]);
    }
}
cout << dp[W];
```

ของชุดเดียวกับตัวอย่างแรก ถ้าหยิบซ้ำได้คำตอบจะเป็น 54 (ชิ้นที่ 2 สองครั้ง) time complexity ยังเป็น $\mathcal{O}(nW)$

## Subset Sum

ถ้าโจทย์ถามแค่ว่า "เลือกของให้น้ำหนักรวมเป็น $s$ พอดีได้ไหม" ก็ไม่ต้องมีมูลค่า ให้ `can[s]` เป็น `true` เมื่อทำผลรวม $s$ ได้ โครงเดิมแค่เปลี่ยน `max` เป็น "หรือ"

```cpp
vector<bool> can(W + 1, false);
can[0] = true;
for (int i = 1; i <= n; i++){
    for (int s = W; s >= w[i]; s--){
        if (can[s - w[i]]) can[s] = true;
    }
}
```

## นับจำนวนวิธี

เปลี่ยน `max` เป็น **บวก** และเริ่มที่ `ways[0] = 1` เช่น นับจำนวน subset ที่ผลรวมเป็น $W$ พอดี

```cpp
vector<long long> ways(W + 1, 0);
ways[0] = 1;
for (int i = 1; i <= n; i++){
    for (int s = W; s >= w[i]; s--){
        ways[s] = (ways[s] + ways[s - w[i]]) % MOD;
    }
}
```

เมื่อของใช้ซ้ำได้ ต้องดูด้วยว่าโจทย์ **สนใจลำดับ** ไหม เช่น เหรียญ $\{1, 2\}$ ทอน 3 บาท

=== "ไม่สนใจลำดับ (2 วิธี)"

    `1+1+1` และ `1+2` ให้ loop เหรียญอยู่นอก เหรียญแต่ละแบบจะถูกเพิ่มเข้ามาตามลำดับเดียวเสมอ

    ```cpp
    for (int coin : coins){
        for (int s = coin; s <= n; s++){
            ways[s] = (ways[s] + ways[s - coin]) % MOD;
        }
    }
    ```

=== "สนใจลำดับ (3 วิธี)"

    `1+1+1`, `1+2` และ `2+1` ให้ loop ผลรวมอยู่นอก ทุกผลรวมจะได้ลองเหรียญสุดท้ายทุกแบบ

    ```cpp
    for (int s = 1; s <= n; s++){
        for (int coin : coins){
            if (coin <= s) ways[s] = (ways[s] + ways[s - coin]) % MOD;
        }
    }
    ```

## พอดี กับ ไม่เกิน

ตัวอย่างด้านบนให้ `dp` เริ่มที่ 0 ทุกช่อง ความหมายคือน้ำหนักรวม **ไม่เกิน** $c$ ถ้าโจทย์บังคับให้น้ำหนักรวม **เท่ากับ** $c$ พอดี ต้องให้ช่องอื่นนอกจาก `dp[0]` เริ่มจากค่าที่แปลว่าทำไม่ได้

| โจทย์ถาม | `dp[0]` | ช่องอื่น | รวมทางเลือกด้วย |
| --- | --- | --- | --- |
| มูลค่ามากสุด น้ำหนักไม่เกิน $c$ | 0 | 0 | `max` |
| มูลค่ามากสุด น้ำหนัก $c$ พอดี | 0 | $-\infty$ | `max` |
| จำนวนของน้อยสุด น้ำหนัก $c$ พอดี | 0 | $\infty$ | `min` |
| ทำน้ำหนัก $c$ ได้ไหม | `true` | `false` | หรือ |
| มีกี่วิธี | 1 | 0 | บวก |

แถว "จำนวนของน้อยสุด" คือโจทย์ Coin Change ใน [Introduction to DP](intro.md)

## หาว่าหยิบชิ้นไหนบ้าง

ใช้ตาราง 2 มิติแล้วย้อนรอยจากช่องคำตอบ ถ้า `dp[i][c]` ต่างจาก `dp[i-1][c]` แปลว่าต้องหยิบชิ้นที่ `i`

```cpp
vector<int> chosen;
int c = W;
for (int i = n; i >= 1; i--){
    if (dp[i][c] != dp[i - 1][c]){
        chosen.push_back(i);
        c -= w[i];
    }
}
```

array 1 มิติย้อนรอยแบบนี้ไม่ได้ เพราะค่าของชิ้นก่อนหน้าถูกเขียนทับไปแล้ว

## เพิ่มเติม

- [Knapsack DP](https://usaco.guide/gold/knapsack) (USACO Guide)

## โจทย์ฝึกฝน (Practice Problems)

### 0/1 Knapsack

- [EDPC D: Knapsack 1](https://atcoder.jp/contests/dp/tasks/dp_d)
- [EDPC E: Knapsack 2](https://atcoder.jp/contests/dp/tasks/dp_e)
- [Book Shop](https://cses.fi/problemset/task/1158)
- [Woody](https://programming.in.th/tasks/tocpc_woody) (สองเงื่อนไข ดู [Advanced Knapsack](knapsack-advanced.md))
- [ประติมากรรม (TOI20)](https://programming.in.th/tasks/toi20_sculpture)

### Unbounded Knapsack

- [Rod Cutting](https://www.geeksforgeeks.org/problems/rod-cutting0840/1)
- [Minimizing Coins](https://cses.fi/problemset/task/1634)
- [Coin Change](https://leetcode.com/problems/coin-change/)
- [Coin Combinations I](https://cses.fi/problemset/task/1635) (สนใจลำดับ)
- [Coin Combinations II](https://cses.fi/problemset/task/1636) (ไม่สนใจลำดับ)
- [Coin Change II](https://leetcode.com/problems/coin-change-ii/)
- [COI COIN Change](https://programming.in.th/tasks/codecube_120)

### Subset Sum

- [Money Sums](https://cses.fi/problemset/task/1745)
- [Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/)
- [Target Sum](https://leetcode.com/problems/target-sum/)
- [Two Sets II](https://cses.fi/problemset/task/1093)
- [ร้านสะดวกซื้อ (Convenience Store)](https://programming.in.th/tasks/codecube_048)
- [Pangpu](https://programming.in.th/tasks/1150)
- [USACO Gold: Fruit Feast](http://www.usaco.org/index.php?page=viewproblem2&cpid=574)
- [CF 687C: The Values You Can Make](https://codeforces.com/contest/687/problem/C)
- [New Year Party](https://programming.in.th/tasks/codecube_136)
