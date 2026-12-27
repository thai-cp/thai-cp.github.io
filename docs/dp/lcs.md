---
title: Longest Common Subsequence (LCS)
author: Pasit Sangprachathanarak
---

ควรอ่าน [Introduction to DP](intro.md) มาก่อน

## [โจทย์](https://cses.fi/problemset/task/3403)

ให้ข้อความ $a$ และ $b$ หา subsequence ที่ยาวที่สุดที่อยู่ในทั้งสองข้อความ (subsequence คือการเลือกบางตัวโดยคงลำดับเดิม ไม่จำเป็นต้องติดกัน)

ตัวอย่าง: `ABCB` กับ `BDCB` มี LCS คือ `BCB` ยาว 3

ข้อความมีสองอัน state จึงต้องบอกว่าดูไปถึงไหนแล้วทั้งสองฝั่ง

1. **State**: `dp[i][j]` = ความยาว LCS ของ $i$ ตัวแรกของ $a$ กับ $j$ ตัวแรกของ $b$
2. **Transition**: ดูตัวสุดท้ายของทั้งสองฝั่ง
    - ตรงกัน: จับคู่กันได้เลย ได้ `dp[i-1][j-1] + 1`
    - ไม่ตรงกัน: มีอย่างน้อยหนึ่งตัวที่ไม่ได้ใช้ ลองทิ้งทีละฝั่ง ได้ `max(dp[i-1][j], dp[i][j-1])`
3. **Base case**: `dp[0][j] = dp[i][0] = 0` เพราะข้อความว่างไม่มีอะไรให้จับคู่
4. **Answer**: `dp[n][m]` เมื่อ $n$ และ $m$ คือความยาวของ $a$ และ $b$

ตารางของตัวอย่าง แถวคือ `ABCB` คอลัมน์คือ `BDCB`

| | ว่าง | `B` | `D` | `C` | `B` |
| --- | --- | --- | --- | --- | --- |
| ว่าง | 0 | 0 | 0 | 0 | 0 |
| `A` | 0 | 0 | 0 | 0 | 0 |
| `B` | 0 | 1 | 1 | 1 | 1 |
| `C` | 0 | 1 | 1 | 2 | 2 |
| `B` | 0 | 1 | 1 | 2 | 3 |

แต่ละช่องใช้แค่ช่องบน ช่องซ้าย และช่องทแยงซ้ายบน เติมจากบนลงล่าง ซ้ายไปขวาก็พอ ใช้เวลา $\mathcal{O}(nm)$

```cpp
int n = a.size(), m = b.size();
vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));
for (int i = 1; i <= n; i++){
    for (int j = 1; j <= m; j++){
        if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
        else dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
    }
}
cout << dp[n][m];
```

`dp` นับจำนวนตัวอักษร แต่ `a` และ `b` เริ่ม index ที่ 0 ตัวที่ $i$ จึงเป็น `a[i - 1]` จุดนี้พลาดกันบ่อย

## [โจทย์ต่อยอด](https://atcoder.jp/contests/dp/tasks/dp_f)

ถ้าโจทย์ถามตัวข้อความด้วย ให้เริ่มจากช่อง `dp[n][m]` แล้วเดินย้อนกลับ

- ตัวอักษรตรงกัน: เก็บตัวนั้นไว้ แล้วเดินทแยงขึ้นซ้าย
- ไม่ตรงกัน: เดินไปช่องบนหรือช่องซ้ายที่มีค่ามากกว่า

เราเก็บจากตัวท้ายมาตัวหน้า เสร็จแล้วต้องกลับข้อความด้วย

```cpp
string lcs;
int i = n, j = m;
while (i > 0 && j > 0){
    if (a[i - 1] == b[j - 1]){
        lcs += a[i - 1];
        i--, j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
    else j--;
}
reverse(lcs.begin(), lcs.end());
```

## โจทย์ฝึกฝน (Practice Problems)

- [Longest Common Subsequence](https://cses.fi/problemset/task/3403)
- [EDPC F: LCS](https://atcoder.jp/contests/dp/tasks/dp_f)
- [Edit Distance](https://cses.fi/problemset/task/1639)
- [Delete Operation for Two Strings](https://leetcode.com/problems/delete-operation-for-two-strings/)
- [Distinct Subsequences](https://leetcode.com/problems/distinct-subsequences/)
- [CF Gym 102951C: LCS on Permutations](https://codeforces.com/gym/102951/problem/C)
