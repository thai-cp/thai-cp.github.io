---
title: Knapsack
author: Tossaporn Saengja
---

ควรอ่าน [Introduction to DP](intro.md) มาก่อน

## [โจทย์](https://atcoder.jp/contests/dp/tasks/dp_d)

มีของ $n$ ชิ้น ชิ้นที่ $i$ หนัก $w_i$ มีมูลค่า $v_i$ ใส่กระเป๋าที่รับน้ำหนักได้ $W$ ให้มูลค่ารวมมากที่สุด แต่ละชิ้นเลือกได้ครั้งเดียว จึงเรียกว่า **0/1 knapsack** (ไม่หยิบก็หยิบ)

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
vector<vector<int>> dp(n + 1, vector<int>(W + 1, 0));
for (int i = 1; i <= n; i++) {
    for (int c = 0; c <= W; c++) {
        dp[i][c] = dp[i - 1][c];  // ไม่หยิบชิ้นที่ i
        if (c >= w[i]) {          // หยิบชิ้นที่ i
            dp[i][c] = max(dp[i][c], dp[i - 1][c - w[i]] + v[i]);
        }
    }
}
cout << dp[n][W];
```

ตารางมีประมาณ $n \times W$ ช่อง แต่ละช่องเทียบแค่สองทาง จึงใช้เวลา $O(nW)$

## โจทย์ฝึกฝน (Practice Problems)

- [EDPC D: Knapsack 1](https://atcoder.jp/contests/dp/tasks/dp_d)
- [Subset Sum: Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/)
- [Target Sum](https://leetcode.com/problems/target-sum/)
- [EDPC E: Knapsack 2](https://atcoder.jp/contests/dp/tasks/dp_e)
- [Two Sets II](https://cses.fi/problemset/task/1093)
- [NOI 2018 Knapsack](https://oj.uz/problem/view/NOI18_knapsack)
- [Book Shop](https://cses.fi/problemset/task/1158)
- [Money Sums](https://cses.fi/problemset/task/1745)

## ที่มา

แนวคิด 0/1 knapsack มาจาก [คู่มือโอลิมปิกคอมพิวเตอร์: Dynamic Programming ขั้นสูง](https://tossatree.com/cp-website/4000_dp.html) โดย Tossaporn Saengja ใช้สัญญาอนุญาต [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
