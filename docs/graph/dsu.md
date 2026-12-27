---
title: Disjoint Set Union
author: Pasit Sangprachathanarak
---

สมมติว่ามีคน $n$ คน แล้วมีคำสั่งอยู่สองแบบ

1. กำหนดว่าคน $u$ กับคน $v$ ต้องอยู่กลุ่มเดียวกัน
2. ถามว่าตอนนี้ $u$ กับ $v$ อยู่กลุ่มเดียวกันหรือเปล่า

กำหนดให้คนเป็น vertex และการจับกลุ่มคือการลาก edge เราจะ [DFS หรือ BFS](graph-traversal.md) ใหม่ทุกครั้งที่ถูกถามเพื่อหาคำตอบได้ แต่จะใช้เวลา $\mathcal{O}(n + m)$

**Disjoint Set Union** (หรือเรียกว่า DSU หรือ Union-Find Disjoint Set) ทำโจทย์ประเภทนี้ได้เร็วขึ้นมาก โดยมีฟังค์ชั่นหลักดังนี้

- `find(x)` ถามว่าใครเป็นหัวหน้ากลุ่มของ `x`
- `unite(a, b)` รวมกลุ่มของ `a` กับกลุ่มของ `b`

อยากรู้ว่า $u$ กับ $v$ อยู่กลุ่มเดียวกันไหม ก็แค่ดูว่าหัวหน้าเป็นคนเดียวกันหรือเปล่า คือ `find(u) == find(v)`

โดยแต่ละคนจำแค่คนเดียว คือคนที่อยู่เหนือตัวเองขึ้นไป (เรียกว่า parent) เก็บไว้ใน `par[x]` ส่วนหัวหน้ากลุ่มจะชี้หาตัวเอง

```mermaid
graph BT
    0((0)) --> 1((1))
    1 --> 2((2))
    3((3)) --> 1
    4((4)) --> 3
```

รูปแบบนี้เรียกว่าต้นไม้ (tree) โดย vertex บนสุดเรียกว่า root ในรูปทั้ง 5 คนอยู่กลุ่มเดียวกัน และมี 2 เป็นหัวหน้า

| x        | 0 | 1 | 2 | 3 | 4 |
|----------|---|---|---|---|---|
| `par[x]` | 1 | 2 | 2 | 1 | 3 |

อีกตัวอย่างหนึ่งมีสองกลุ่ม กลุ่มแรกคือ 0, 1, 2 มี 2 เป็นหัวหน้า กลุ่มที่สองคือ 3, 4 มี 3 เป็นหัวหน้า

```mermaid
graph BT
    0((0)) --> 1((1))
    1 --> 2((2))
    4((4)) --> 3((3))
```

| x        | 0 | 1 | 2 | 3 | 4 |
|----------|---|---|---|---|---|
| `par[x]` | 1 | 2 | 2 | 3 | 3 |

ตอนเริ่มต้นทุกคนอยู่คนเดียว จึงเป็นหัวหน้าของตัวเอง คือ `par[i] = i`

## Algorithm

### Find

ถามคนข้างบนต่อไปเรื่อย ๆ จนเจอคนที่ชี้หาตัวเอง

```cpp
int find(int x){
    if(par[x] == x) return x;
    return find(par[x]);
}
```

ถ้า `x` เป็นหัวหน้าก็ตอบ `x` ไม่อย่างนั้นหัวหน้าของ `x` ซึ่งคือหัวหน้าของ `par[x]`

เวลาที่ใช้เท่ากับจำนวนขั้นที่ต้องไต่จาก `x` ขึ้นไปถึง root ซึ่งต้นไม้เราอาจมีหน้าตาแบบนี้

```mermaid
graph BT
    0((0)) --> 1((1))
    1 --> 2((2))
    2 --> 3((3))
    3 --> 4((4))
```

`find(0)` ต้องไต่ $0 \to 1 \to 2 \to 3 \to 4$ ถ้ามี $n$ คนก็ต้องไต่ $n - 1$ ขั้น จึงเป็น $\mathcal{O}(n)$ ถ้าถาม $q$ ครั้งจะใช้เวลา $\mathcal{O}(nq)$ ซึ่งค่อนข้างช้า

#### Path compression

ไหน ๆ ก็ไต่ไปจนรู้แล้วว่าหัวหน้าคือใคร ก็ให้ทุกคนที่ไต่ผ่านชี้ตรงไปหาหัวหน้าเลย แก้โค้ดแค่จุดเดียว คือเก็บคำตอบกลับลง `par[x]`

```cpp
int find(int x){
    if(par[x] == x) return x;
    return par[x] = find(par[x]);
}
```

ตอน recursion ย้อนกลับลงมา `par[x]` ของทุกคนบนทางจะถูกเปลี่ยนเป็นหัวหน้า จากเส้นยาวเมื่อกี้ หลังเรียก `find(0)` ครั้งเดียว ต้นไม้จะแบนลงแบบนี้

```mermaid
graph BT
    0((0)) --> 4((4))
    1((1)) --> 4
    2((2)) --> 4
    3((3)) --> 4
```

ครั้งแรกยังช้าเท่าเดิม แต่รอบต่อไปของทุกคนบนทางนั้นเหลือขั้นเดียว เมื่อเฉลี่ยทุกคำสั่งแล้ว ใช้ path compression อย่างเดียวก็เหลือครั้งละ $\mathcal{O}(\log n)$

### Unite

หาหัวหน้าของทั้งสองกลุ่ม แล้วให้หัวหน้าคนหนึ่งไปอยู่ใต้อีกคน ถ้าหัวหน้าเป็นคนเดียวกันอยู่แล้วก็ไม่ต้องทำอะไร

```cpp
void unite(int a, int b){
    a = find(a), b = find(b);
    if(a == b) return;
    par[b] = a;
}
```

โค้ดนี้ให้หัวหน้าของ `a` อยู่ข้างบนเสมอ โดยไม่ดูว่ากลุ่มไหนใหญ่กว่า ถ้าเจอคำสั่ง `unite(1, 0)`, `unite(2, 1)`, `unite(3, 2)`, `unite(4, 3)` กลุ่มใหญ่จะถูกเอาไปต่อใต้คนคนเดียวซ้ำ ๆ จนได้เส้นยาวแบบในรูปข้างบน

#### Union by size

ให้กลุ่มเล็กไปต่อใต้กลุ่มใหญ่แทน เราจึงเก็บจำนวนคนของแต่ละกลุ่มไว้ใน `sz` ด้วย โดยตอนเริ่มต้นทุกกลุ่มมี `sz` เป็น 1

```cpp
void unite(int a, int b){
    a = find(a), b = find(b);
    if(a == b) return;
    if(sz[a] < sz[b]) swap(a, b);
    par[b] = a;
    sz[a] += sz[b];
}
```

??? note "union by rank"
    แทนที่จะนับจำนวนคน เราเก็บ `rnk` ซึ่งเป็นค่าประมาณความสูงของต้นไม้ (เริ่มที่ 0) แล้วเอาต้นที่เตี้ยกว่าไปต่อใต้ต้นที่สูงกว่า ค่านี้จะเพิ่มก็ต่อเมื่อสองต้นสูงเท่ากัน

    ```cpp
    void unite(int a, int b){
        a = find(a), b = find(b);
        if(a == b) return;
        if(rnk[a] < rnk[b]) swap(a, b);
        par[b] = a;
        if(rnk[a] == rnk[b]) rnk[a]++;
    }
    ```

    เร็วเท่ากับ union by size

ลองดูตัวอย่างที่มีคน 0 ถึง 6 (ถ้าสองกลุ่มใหญ่เท่ากัน โค้ดนี้ให้หัวหน้ากลุ่มของ `a` อยู่ข้างบน)

| คำสั่ง        | `par[0..6]`           | จำนวนกลุ่ม |
|---------------|-----------------------|------------|
| เริ่มต้น      | 0, 1, 2, 3, 4, 5, 6   | 7          |
| `unite(0, 1)` | 0, 0, 2, 3, 4, 5, 6   | 6          |
| `unite(2, 3)` | 0, 0, 2, 2, 4, 5, 6   | 5          |
| `unite(1, 3)` | 0, 0, 0, 2, 4, 5, 6   | 4          |
| `unite(4, 2)` | 0, 0, 0, 2, 0, 5, 6   | 3          |

<div class="widget" data-widget="dsu"><noscript>เปิด JavaScript เพื่อใช้งานแบบฝึกโต้ตอบนี้</noscript></div>

### Time complexity

ถ้าใช้ทั้ง Path Compression และ Union by size แต่ละคำสั่งจะเร็วมาก จนเฉลี่ยได้ว่าแต่ละ operation ใช้เวลา $\mathcal{O}(1)$

ค่าจริงคือ $\mathcal{O}(\alpha(n))$ โดยเฉลี่ย โดย $\alpha(n)$ เป็น inverse Ackermann function

## โปรแกรมเต็ม

โปรแกรมนี้แก้โจทย์ตอนต้น บรรทัดแรกรับ `n q` (จำนวนคนและจำนวนคำสั่ง) แล้วรับคำสั่งบรรทัดละ `t u v` ถ้า `t` เป็น 1 ให้รวมกลุ่ม ถ้าเป็น 2 ให้ตอบว่าอยู่กลุ่มเดียวกันหรือไม่

```cpp
#include <bits/stdc++.h>
using namespace std;

vector<int> par, sz;

int find(int x){
    if(par[x] == x) return x;
    return par[x] = find(par[x]);
}

void unite(int a, int b){
    a = find(a), b = find(b);
    if(a == b) return;
    if(sz[a] < sz[b]) swap(a, b);
    par[b] = a;
    sz[a] += sz[b];
}

int main(){
    int n, q;
    cin >> n >> q;
    par.resize(n + 1);
    sz.assign(n + 1, 1);
    for(int i = 0; i <= n; i++) par[i] = i;
    while(q--){
        int t, u, v;
        cin >> t >> u >> v;
        if(t == 1) unite(u, v);
        else{
            if(find(u) == find(v)) cout << "YES";
            else cout << "NO";
            cout << '\n';
        }
    }
}
```

## โจทย์ฝึกฝน (Practice Problems)

- [Building Roads](https://cses.fi/problemset/task/1666)
- [Road Construction](https://cses.fi/problemset/task/1676)
- [สงครามของนายพล (general)](https://programming.in.th/tasks/1092)
- [Road Reparation](https://cses.fi/problemset/task/1675)
- [ARC065 B: Connectivity](https://atcoder.jp/contests/arc065/tasks/arc065_b)
- [ABC120 D: Decayed Bridges](https://atcoder.jp/contests/abc120/tasks/abc120_d)

## อ่านเพิ่มเติม

- [VisuAlgo: Union-Find](https://visualgo.net/en/ufds)
