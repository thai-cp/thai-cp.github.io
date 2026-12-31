---
title: Prefix Sum
author: Neighborhood's Cat
---

Prefix Sum คือโครงสร้างข้อมูลที่ช่วยให้เราคำนวณผลรวมของช่วง (Range Sum Query) ได้อย่างรวดเร็ว โดยใช้เวลา $\mathcal{O}(1)$ ต่อการตอบคำถาม หลังจากที่เราเตรียมข้อมูลเสร็จในเวลา $\mathcal{O}(n)$.

## ตัวอย่างโจทย์

กำหนดให้มีจำนวนเต็ม $n$ ตัว และมีการถาม $q$ ครั้ง โดยแต่ละครั้งจะถามว่า ผลรวมของตัวเลขตั้งแต่ตำแหน่ง $l$ ถึง $r$ มีค่าเท่าไร

### Input

```
8
1 4 7 6 3 9 5 2
3
1 3
2 6
1 8
```

### Output

```
12
29
37
```

## วิธีการแก้ปัญหา

1. ขั้นตอนแรกสร้างอาเรย์ `prefix[]` ที่เก็บผลรวมสะสม เพื่อใช้สำหรับตอบคำถาม โดยจะทำการสร้างอะเรย์ขึ้นมาจำนวน $n+1$ ช่อง เพื่อเก็บผลรวมของข้อมูลนำเข้าจากตำแหน่งที่ $1$ ไปถึงตำแหน่งที่ $k$ มีขั้นตอนดังนี้
    - กำหนด `prefix[0] = 0`
    - สำหรับ $1 \le k \le N$

        $\text{prefix}[k] = \sum_{i=1}^{k}\text{arr}[i] = \text{prefix}[k-1] + \text{arr}[k]$

        โดยขั้นตอนนี้ สามารถทำได้โดยการนำค่าของผลรวมช่องก่อนหน้า $\text{prefix}[k-1]$ มารวมกับ $\text{arr}[k]$ ซึ่งขั้นตอนนี้จะใช้เวลา $\mathcal{O}(n)$

   ### ตัวอย่างข้อมูลนำเข้าดังนี้

    จากค่า arr ดังกล่าว เราสามารถสร้าง Array สำหรับ Prefix Sum ได้ดังนี้

    | index   | 0 | 1 | 2 | 3  | 4  | 5  | 6  | 7  | 8  |
    |---------|---|---|---|----|----|----|----|----|----|
    | arr     | 0 | 1 | 4 | 7  | 6  | 3  | 9  | 5  | 2  |
    | prefix  | 0 | 1 | 5 | 12 | 18 | 21 | 30 | 35 | 37 |

    เช่น การคำนวน $\text{prefix}[3] = \text{prefix}[2] + \text{arr}[2] = 5 + 7 = 12$

2. เมื่อเราคำนวณออกมาแล้ว เราสามารถอบคำถามผลรวมตั้งแต่ $l$ ถึง $r$ ได้โดย

    $\sum_{i=l}^{r}\text{arr}[i] = \text{prefix}[r] - \text{prefix}[l-1]$

    เราสามารถนำมาลบกันได้ เนื่องจากว่าเราต้องการผลรวมแค่ $l$ ถึง $r$ แต่ $\text{prefix}[r]$ คือผลรวมตั้งแต่ $\text{arr}[1]$ ถึง $\text{arr}[r]$ เราจึงต้องลบค่า $\text{arr}[1]$ ถึง $\text{arr}[l-1]$ ซึ่งก็คือ $\text{prefix}[l-1]$ นั่นเอง

## โค้ดตัวอย่าง

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(){
   ios::sync_with_stdio(false);
   cin.tie(nullptr);

   int n;
   cin >> n;
   vector<long long> a(n+1, 0), prefix(n+1, 0);
   for (int i = 1; i <= n; i++){
       cin >> a[i];
       prefix[i] = prefix[i-1] + a[i];
   }

   int q;
   cin >> q;
   while (q--){
       int l, r;
       cin >> l >> r;
       cout << prefix[r] - prefix[l-1] << "\n";
   }
}
```

## Prefix Sum 2 มิติ

ถ้าข้อมูลเป็นตาราง และถามผลรวมของสี่เหลี่ยมตั้งแต่แถว $r_1$ ถึง $r_2$ คอลัมน์ $c_1$ ถึง $c_2$ ให้ `p[r][c]` เป็นผลรวมของสี่เหลี่ยมตั้งแต่มุม $(1, 1)$ ถึง $(r, c)$

### สร้างตาราง

เอาสี่เหลี่ยมด้านบนบวกด้านซ้าย ส่วนมุมซ้ายบนถูกนับสองครั้งจึงต้องลบออกหนึ่งครั้ง

$$
p[r][c] = a[r][c] + p[r-1][c] + p[r][c-1] - p[r-1][c-1]
$$

### ตอบคำถาม

เอาสี่เหลี่ยมใหญ่ ลบส่วนที่อยู่เหนือและส่วนที่อยู่ซ้าย แล้วบวกมุมที่ถูกลบซ้ำกลับ

$$
\text{sum} = p[r_2][c_2] - p[r_1-1][c_2] - p[r_2][c_1-1] + p[r_1-1][c_1-1]
$$

ตัวอย่าง

| `a` | 1 | 2 | 3 | | `p` | 1 | 2 | 3 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 2 | 3 | | 1 | 1 | 3 | 6 |
| 2 | 4 | 5 | 6 | | 2 | 5 | 12 | 21 |
| 3 | 7 | 8 | 9 | | 3 | 12 | 27 | 45 |

ผลรวมแถว 2 ถึง 3 คอลัมน์ 2 ถึง 3 คือ $45 - 6 - 12 + 1 = 28$ ตรงกับ $5 + 6 + 8 + 9$

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(){
    int n, m, q;
    cin >> n >> m >> q;
    // แถวและคอลัมน์ที่ 0 เป็น 0 ไว้ จะได้ไม่ต้องเช็คขอบ
    vector<vector<long long>> p(n + 1, vector<long long>(m + 1, 0));
    for (int r = 1; r <= n; r++){
        for (int c = 1; c <= m; c++){
            long long x;
            cin >> x;
            p[r][c] = x + p[r - 1][c] + p[r][c - 1] - p[r - 1][c - 1];
        }
    }
    while (q--){
        int r1, c1, r2, c2;
        cin >> r1 >> c1 >> r2 >> c2;
        cout << p[r2][c2] - p[r1 - 1][c2] - p[r2][c1 - 1] + p[r1 - 1][c1 - 1] << "\n";
    }
}
```

สร้างตารางใช้ $\mathcal{O}(nm)$ หลังจากนั้นตอบได้คำถามละ $\mathcal{O}(1)$

## โจทย์เพิ่มเติม

- [Static Range Sum Queries](https://cses.fi/problemset/task/1646)
- [Factory](https://programming.in.th/tasks/1024)
- [กุญแจ (2 มิติ)](https://programming.in.th/tasks/1077)
- [Forest Queries (2 มิติ)](https://cses.fi/problemset/task/1652)
- [CF 295A: Greg and Array (difference array)](https://codeforces.com/problemset/problem/295/A)
- [Subarray Divisibility](https://cses.fi/problemset/task/1662)
- [CF 466C: Number of Ways](https://codeforces.com/problemset/problem/466/C)
- [CF 816B: Karen and Coffee](https://codeforces.com/problemset/problem/816/B)
