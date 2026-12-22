---
title: Longest Increasing Subsequence (LIS)
author: Tossaporn Saengja
---

ควรอ่าน [Introduction to DP](intro.md) และ [Binary Search](../dsa-basic/binary-search.md) มาก่อน

## [โจทย์](https://cses.fi/problemset/task/1145)

ให้ array $a$ จงหาความยาวของ subsequence ที่เพิ่มขึ้นเท่านั้น (strictly increasing) ที่ยาวที่สุด Subsequence คือการเลือกบางตัวโดยคงลำดับเดิมและไม่จำเป็นต้องติดกัน

ตัวอย่าง `1 5 3 2 8 9 3 6` มี LIS ยาว 4 เช่น `1 5 8 9` หรือ `1 2 3 6`

## วิธี $O(n^{2})$

1. **State**: `dp[i]` = ความยาว LIS ที่ **ลงท้ายด้วย** `a[i]` พอดี
2. **Transition**: ดูทุกตัวที่อยู่ก่อนหน้าและมีค่าน้อยกว่า `a[i]` แล้วต่อท้ายตัวที่ `dp[j]` มากที่สุด ได้ `dp[i] = dp[j] + 1` (ถ้าไม่มีตัวให้ต่อ `dp[i] = 1`)
3. **Answer**: ค่ามากที่สุดใน `dp` ไม่ใช่ `dp[n-1]` เพราะ LIS อาจไม่ได้จบที่ตัวสุดท้าย

| $i$         | 0   | 1   | 2   | 3   | 4   | 5   | 6   | 7   |
|-------------|-----|-----|-----|-----|-----|-----|-----|-----|
| `a[i]`      | 1   | 5   | 3   | 2   | 8   | 9   | 3   | 6   |
| `dp[i]`     | 1   | 2   | 2   | 2   | 3   | 4   | 3   | 4   |

```cpp
vector<int> dp(n, 1);
for (int i = 0; i < n; i++) {
    for (int j = 0; j < i; j++) {
        if (a[j] < a[i]) dp[i] = max(dp[i], dp[j] + 1);
    }
}
cout << *max_element(dp.begin(), dp.end());
```

## วิธี $O(n\log n)$

วิธีแรกช้าเกินไปเมื่อ $n$ ถึงหลักแสน วิธีนี้เร็วกว่าด้วย array ชื่อ `tail`

`tail` จำว่า ลำดับเพิ่มขึ้นที่ยาว 1, 2, 3, ... จบด้วยค่า **น้อยที่สุด** เท่าไร ยิ่งจบด้วยค่าน้อย ก็ยิ่งหาตัวมาต่อได้ง่าย

อ่าน $x$ ทีละตัว

- ถ้า $x$ มากกว่าทุกตัวใน `tail` ให้ใส่ต่อท้าย LIS ยาวขึ้น 1
- ถ้าไม่ใช่ ให้เอา $x$ ไปแทนตัวแรกที่มากกว่าหรือเท่ากับ $x$

| อ่าน $x$ | `tail` หลังอัปเดต |
|---------|-----------------|
| 1       | `1`             |
| 5       | `1 5`           |
| 3       | `1 3`           |
| 2       | `1 2`           |
| 8       | `1 2 8`         |
| 9       | `1 2 8 9`       |
| 3       | `1 2 3 9`       |
| 6       | `1 2 3 6`       |

คำตอบคือจำนวนตัวใน `tail` = 4 ค่าใน `tail` อาจไม่ใช่ LIS จริง ใช้ได้แค่ความยาว

`tail` เรียงจากน้อยไปมากเสมอ จึงหาตำแหน่งที่จะแทนด้วย `lower_bound` (binary search) ได้

```cpp
vector<int> tail;
for (int x : a) {
    auto it = lower_bound(tail.begin(), tail.end(), x);
    if (it == tail.end()) tail.push_back(x);
    else *it = x;
}
cout << tail.size();
```

## เพิ่มเติม

- [Longest Increasing Subsequence](https://cp-algorithms.com/sequences/longest_increasing_subsequence.html) (CP-Algorithms)

## โจทย์ฝึกฝน (Practice Problems)

- [Increasing Subsequence](https://cses.fi/problemset/task/1145)
- [ต้นไม้ (Tree)](https://programming.in.th/tasks/1151)
- [Towers](https://cses.fi/problemset/task/1073)
- [Largest Divisible Subset](https://leetcode.com/problems/largest-divisible-subset/)
- [Russian Doll Envelopes](https://leetcode.com/problems/russian-doll-envelopes/)
- [CF 340D: Bubble Sort Graph](https://codeforces.com/problemset/problem/340/D)
- [CF 10D: LCIS](https://codeforces.com/problemset/problem/10/D)
- [EDPC Q: Flowers](https://atcoder.jp/contests/dp/tasks/dp_q)
- [ABC360 G: Suitable Edit for LIS](https://atcoder.jp/contests/abc360/tasks/abc360_g)

## ที่มา

เนื้อหาจาก [คู่มือโอลิมปิกคอมพิวเตอร์: Dynamic Programming](https://tossatree.com/cp-website/3003_dynamic-programming.html) โดย Tossaporn Saengja ใช้สัญญาอนุญาต [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
