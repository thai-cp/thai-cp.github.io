---
title: Grid DP
author: Pasit Sangprachathanarak
---

ควรอ่าน [Introduction to DP](intro.md) มาก่อน

## [House robber](https://leetcode.com/problems/house-robber/)

มีจำนวนเต็มไม่ติดลบ $n$ ตัว เลือกมาให้ผลรวมมากที่สุด โดย **ห้ามเลือกสองตัวที่อยู่ติดกัน**

การหยิบตัวที่มากที่สุดก่อนใช้ไม่ได้ เช่น `4 5 4` ถ้าหยิบ 5 จะหยิบ 4 ทั้งสองตัวไม่ได้ ได้แค่ 5 ส่วนคำตอบจริงคือ $4 + 4 = 8$

1. **State**: `dp[i]` = ผลรวมมากสุดเมื่อพิจารณา $i$ ตัวแรก
2. **Transition**: ตัวที่ $i$ มีสองทางเลือก
    - ข้าม: ได้ `dp[i-1]`
    - หยิบ: ตัวที่ $i-1$ หยิบไม่ได้แล้ว ได้ `dp[i-2] + a[i]`
3. **Base case**: `dp[0] = 0` และ `dp[1] = a[1]`
4. **Answer**: `dp[n]`

| $i$ | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| `a[i]` | | 2 | 7 | 9 | 3 | 1 |
| `dp[i]` | 0 | 2 | 7 | 11 | 11 | 12 |

```cpp
// a ใช้ index 1..n
vector<long long> dp(n + 1, 0);
dp[1] = a[1];
for (int i = 2; i <= n; i++){
    dp[i] = max(dp[i - 1], dp[i - 2] + a[i]);
}
cout << dp[n];
```

Time complexity $\mathcal{O}(n)$ ความคิด "หยิบหรือข้าม" แบบนี้คือแกนเดียวกับ [0/1 Knapsack](knapsack.md)

## [Maximum Subarray Sum](https://cses.fi/problemset/task/1643)

ให้จำนวนเต็ม $n$ ตัว (ติดลบได้) หาผลรวมมากที่สุดของช่วงที่ **อยู่ติดกัน** และมีอย่างน้อยหนึ่งตัว

ลองทุกช่วงด้วย [prefix sum](../dsa-basic/prefix-sum.md) จะใช้ $\mathcal{O}(n^{2})$ ซึ่งช้าเกินไปเมื่อ $n = 2 \times 10^{5}$

1. **State**: `best[i]` = ผลรวมมากสุดของช่วงที่ **จบที่ตัวที่ $i$ พอดี**
2. **Transition**: ช่วงที่จบที่ $i$ มีสองแบบ คือเริ่มใหม่ที่ $i$ หรือต่อจากช่วงที่จบที่ $i-1$ จึงได้ `best[i] = max(a[i], best[i-1] + a[i])`
3. **Base case**: `best[0] = a[0]`
4. **Answer**: ค่ามากที่สุดใน `best` เพราะช่วงคำตอบจบที่ตำแหน่งไหนก็ได้

| `a[i]` | -2 | 1 | -3 | 4 | -1 | 2 | 1 | -5 | 4 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `best[i]` | -2 | 1 | -2 | 4 | 3 | 5 | 6 | 1 | 5 |

คำตอบคือ 6 จากช่วง `4 -1 2 1`

`best[i]` ใช้แค่ค่าก่อนหน้าตัวเดียว จึงเก็บในตัวแปรได้ วิธีนี้เรียกว่า **Kadane's algorithm**

```cpp
long long best = a[0], ans = a[0];
for (int i = 1; i < n; i++){
    best = max(a[i], best + a[i]);
    ans = max(ans, best);
}
cout << ans;
```

Time complexity $\mathcal{O}(n)$

!!! warning "ระวังกรณีติดลบทั้งหมด"
    ถ้าเริ่ม `answer = 0` จะได้คำตอบ 0 ซึ่งมาจากช่วงว่าง โจทย์ที่บังคับให้เลือกอย่างน้อยหนึ่งตัวต้องเริ่มด้วย `a[0]`

## เส้นทางคะแนนมากสุดในตาราง

มีตาราง $n \times m$ แต่ละช่องมีคะแนน บางช่องเป็นกำแพง (`X`) เดินจากมุมซ้ายบนไปมุมขวาล่างโดยเดินได้แค่ **ขวา** หรือ **ลง** ให้ผลรวมคะแนนมากที่สุด

```text
 3   1   2   4
 2   X   8   1
 5   3   X   2
 1   4   2   3
```

การเลือกช่องถัดไปที่คะแนนมากกว่าไปเรื่อย ๆ อาจพาไปทางที่เสียช่องคะแนนสูงข้างหน้า หรือไปเจอกำแพง จึงต้องใช้ DP

1. **State**: `dp[r][c]` = คะแนนรวมมากสุดเมื่อเดินมาถึงช่อง $(r, c)$
2. **Transition**: มาถึง $(r, c)$ ได้จากบนหรือซ้าย จึงได้ `dp[r][c] = max(dp[r-1][c], dp[r][c-1]) + score[r][c]`
3. **Base case**: `dp[0][0] = score[0][0]` ส่วนกำแพงและช่องที่ไปไม่ถึงให้เป็น $-\infty$
4. **Answer**: `dp[n-1][m-1]`

ตาราง `dp` ของตัวอย่าง (`-` คือไปไม่ถึง)

| | $c=0$ | $c=1$ | $c=2$ | $c=3$ |
| --- | --- | --- | --- | --- |
| $r=0$ | 3 | 4 | 6 | 10 |
| $r=1$ | 5 | - | 14 | 15 |
| $r=2$ | 10 | 13 | - | 17 |
| $r=3$ | 11 | 17 | 19 | 22 |

```cpp
// score[r][c] คือคะแนน ส่วน wall[r][c] เป็น true เมื่อเป็นกำแพง
const long long NONE = LLONG_MIN;  // ไปไม่ถึง
vector<vector<long long>> dp(n, vector<long long>(m, NONE));
for (int r = 0; r < n; r++){
    for (int c = 0; c < m; c++){
        if (wall[r][c]) continue;
        if (r == 0 && c == 0){
            dp[r][c] = score[r][c];
            continue;
        }
        long long from = NONE;
        if (r > 0) from = max(from, dp[r - 1][c]);
        if (c > 0) from = max(from, dp[r][c - 1]);
        if (from != NONE) dp[r][c] = from + score[r][c];
    }
}
```

ต้องเช็ค `from != NONE` ก่อนบวก ไม่งั้นช่องที่ไปไม่ถึงจะได้ค่าแปลก ๆ แล้วดูเหมือนไปถึงได้

Time complexity $\mathcal{O}(nm)$

### หาเส้นทางที่เดิน

เริ่มจากช่องสุดท้าย แล้วย้อนไปหาช่องก่อนหน้าที่ `dp` มากกว่า เราได้ก้าวจากท้ายมาหน้า จึงต้องกลับลำดับ

```cpp
if (dp[n - 1][m - 1] == NONE) cout << "IMPOSSIBLE";
else {
    string path;
    int r = n - 1, c = m - 1;
    while (r > 0 || c > 0){
        if (r > 0 && (c == 0 || dp[r - 1][c] >= dp[r][c - 1])){
            path += 'D';
            r--;
        } else {
            path += 'R';
            c--;
        }
    }
    reverse(path.begin(), path.end());
    cout << dp[n - 1][m - 1] << "\n" << path;
}
```

ตัวอย่างนี้ได้ 22 จากเส้นทาง `DDRDRR`

## โจทย์ฝึกฝน (Practice Problems)

### Array

- [EDPC A: Frog 1](https://atcoder.jp/contests/dp/tasks/dp_a)
- [House Robber](https://leetcode.com/problems/house-robber/)
- [CF 455A: Boredom](https://codeforces.com/problemset/problem/455/A)

### Maximum Subarray

- [Maximum Subarray Sum](https://cses.fi/problemset/task/1643)
- [CF 1285B: Just Eat It!](https://codeforces.com/problemset/problem/1285/B)
- [CF 1373D: Maximum Sum on Even Positions](https://codeforces.com/problemset/problem/1373/D)
- [Maximum Subarray Sum II](https://cses.fi/problemset/task/1644) (จำกัดความยาวช่วง)

### Grid

- [EDPC H: Grid 1](https://atcoder.jp/contests/dp/tasks/dp_h)
- [Grid Paths I](https://cses.fi/problemset/task/1638)
- [Unique Paths II](https://leetcode.com/problems/unique-paths-ii/)
- [Minimum Path Sum](https://leetcode.com/problems/minimum-path-sum/) (เปลี่ยน `max` เป็น `min`)

### Advanced

- [Array Description](https://cses.fi/problemset/task/1746)
