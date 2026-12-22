---
title: Interval DP
author: Tossaporn Saengja & Pasit Sangprachathanarak
---

ควรอ่าน [Introduction to DP](intro.md) และ [Prefix Sum](../dsa-basic/prefix-sum.md) มาก่อน

## หลักการ

ใช้เมื่อปัญหาย่อยคือ **ช่วง** $[l, r]$ ของ array และปัญหาใหญ่สร้างจากช่วงที่สั้นกว่า

ช่วงยาวต้องใช้คำตอบของช่วงสั้น จึงต้องเติมตาราง **ตามความยาวของช่วง** จากสั้นไปยาว loop นอกสุดเลยเป็นความยาว `len` ไม่ใช่ `l`

ถ้าเห็นโจทย์แบบนี้ให้นึกถึง interval DP

- รวมของที่อยู่ติดกัน หรือตัดของออกเป็นสองส่วนไปเรื่อย ๆ
- $n$ ไม่ใหญ่ มักอยู่ที่หลักร้อย

## โจทย์

มีหิน $n$ กองเรียงกัน กองที่ $i$ มี $a_i$ ก้อน แต่ละครั้งเลือกสองกองที่ **ติดกัน** มารวมเป็นกองเดียว เสียแรงเท่ากับจำนวนหินของกองหลังรวม ต้องการรวมจนเหลือกองเดียวโดยเสียแรงน้อยที่สุด

เช่น `4 1 2 3` เสียแรงน้อยสุด 19 โดยรวม $1 + 2 = 3$ แล้ว $3 + 3 = 6$ แล้ว $4 + 6 = 10$

แทนที่จะคิดว่ารวมคู่ไหนก่อน ให้ถามว่า **การรวมครั้งสุดท้ายคืออะไร** ก่อนจะเหลือกองเดียวต้องมีสองกอง กองซ้ายมาจากช่วง $[l, k]$ กองขวามาจากช่วง $[k+1, r]$ เราไม่รู้ว่า $k$ อยู่ตรงไหน ก็ลองให้หมดทุกจุด

1. **State**: `dp[l][r]` = แรงน้อยสุดที่รวมกอง $l$ ถึง $r$ เป็นกองเดียว
2. **Transition**: ลองทุก $k$ แล้วเอาค่าที่น้อยที่สุดของ `dp[l][k] + dp[k+1][r]` จากนั้นบวกจำนวนหินทั้งหมดตั้งแต่กอง $l$ ถึง $r$
3. **Base case**: `dp[i][i] = 0` กองเดียวไม่ต้องรวม
4. **Answer**: `dp[0][n-1]`

ผลรวมของช่วงใช้บ่อย เตรียม prefix sum ไว้ก่อนจะได้ไม่ต้องบวกใหม่ทุกครั้ง

```cpp
vector<long long> pre(n + 1, 0);
for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];

vector<vector<long long>> dp(n, vector<long long>(n, 0));
for (int len = 2; len <= n; len++) {
    for (int l = 0; l + len - 1 < n; l++) {
        int r = l + len - 1;
        dp[l][r] = LLONG_MAX;
        for (int k = l; k < r; k++) {  // จุดแบ่งของการรวมครั้งสุดท้าย
            dp[l][r] = min(dp[l][r], dp[l][k] + dp[k + 1][r]);
        }
        dp[l][r] += pre[r + 1] - pre[l];
    }
}
cout << dp[0][n - 1];
```

มีประมาณ $n^2$ ช่วง แต่ละช่วงลองจุดแบ่งได้ไม่เกิน $n$ จุด จึงใช้เวลา $O(n^3)$

## ข้อผิดพลาดที่พบบ่อย

- **วน `l` กับ `r` จากน้อยไปมากทั้งคู่**: ตอนคำนวณ `dp[l][r]` ช่วง `dp[l+1][r]` ยังไม่ได้คำนวณ ให้วนตามความยาวแทน
- **ลืม base case ของช่วงยาว 1** ค่าเริ่มต้นของแต่ละโจทย์ไม่เหมือนกัน

## โจทย์ฝึกฝน (Practice Problems)

- [A-Point](https://programming.in.th/tasks/codecube_025)
- [Money Guessing Game](https://programming.in.th/tasks/o60_may08_guesscost)
- [Removal Game](https://cses.fi/problemset/task/1097)
- [EDPC L: Deque](https://atcoder.jp/contests/dp/tasks/dp_l)
- [EDPC N: Slimes](https://atcoder.jp/contests/dp/tasks/dp_n)
- [Rectangle Cutting](https://cses.fi/problemset/task/1744)
- [Burst Balloons](https://leetcode.com/problems/burst-balloons/)
- [CF 607B: Zuma](https://codeforces.com/problemset/problem/607/B)
- [Empty String](https://cses.fi/problemset/task/1080)
- [CF 149D: Coloring Brackets](https://codeforces.com/problemset/problem/149/D)

## ที่มา

แนวคิดหลักมาจาก [คู่มือโอลิมปิกคอมพิวเตอร์: Dynamic Programming ขั้นสูง](https://tossatree.com/cp-website/4000_dp.html) โดย Tossaporn Saengja ใช้สัญญาอนุญาต [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) (จัดรูปแบบใหม่) ส่วนหัวข้ออื่นเขียนโดย Pasit Sangprachathanarak
