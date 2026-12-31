---
title: Minimum Spanning Tree
author: Pasit Sangprachathanarak
---

ควรอ่าน [Disjoint Set Union](dsu.md) มาก่อน

มีหมู่บ้าน $n$ แห่ง กับถนนที่สร้างได้ $m$ สาย แต่ละสายมีค่าสร้าง ต้องเลือกสร้างถนนให้ทุกหมู่บ้านเดินทางถึงกันได้ โดยเสียเงินรวมน้อยที่สุด

ถ้ามองเป็นกราฟ เราต้องเลือก edge ให้ทุก vertex เชื่อมถึงกัน และผลรวม weight น้อยที่สุด

- **Spanning tree** คือชุดของ edge ที่เชื่อมทุก vertex เข้าด้วยกันโดยไม่มี cycle ถ้ามี $n$ vertex จะใช้ $n - 1$ edge พอดี
- **Minimum Spanning Tree (MST)** คือ spanning tree ที่ผลรวม weight น้อยที่สุด

คำตอบต้องเป็น tree เพราะถ้า weight ไม่ติดลบ แล้วชุดที่เลือกมี cycle อยู่ เราตัดออกหนึ่งเส้นใน cycle นั้นได้โดยทุกจุดยังถึงกัน และเงินรวมไม่เพิ่ม

## ตัวอย่าง

```mermaid
graph LR
    1((1)) ---|4| 2((2))
    1 ---|1| 3((3))
    2 ---|2| 3
    2 ---|5| 4((4))
    3 ---|6| 4
    4 ---|3| 5((5))
    3 ---|10| 5
```

MST ของกราฟนี้คือ edge `1-3`, `2-3`, `4-5` และ `2-4` มี weight รวม $1 + 2 + 3 + 5 = 11$

## Kruskal's Algorithm

เรียง edge ทั้งหมดจาก weight น้อยไปมาก แล้วหยิบทีละเส้น ถ้าปลายทั้งสองข้างยังอยู่คนละกลุ่มก็เอาเส้นนั้น ถ้าอยู่กลุ่มเดียวกันแล้วก็ข้ามไป เพราะจะทำให้เกิด cycle

ถามว่าอยู่กลุ่มเดียวกันไหมและการรวมกลุ่มใช้ [DSU](dsu.md)

| edge | weight | ผล | จำนวนกลุ่มที่เหลือ |
| --- | --- | --- | --- |
| `1-3` | 1 | เอา | 4 |
| `2-3` | 2 | เอา | 3 |
| `4-5` | 3 | เอา | 2 |
| `1-2` | 4 | ข้าม (1 กับ 2 ถึงกันแล้ว) | 2 |
| `2-4` | 5 | เอา | 1 |

เลือกครบ $n - 1 = 4$ เส้นแล้ว ที่เหลือไม่ต้องดู

??? note "ทำไมหยิบเส้นที่ถูกที่สุดก่อนถึงถูกต้อง"
    สมมติว่าตอนนี้ Kruskal จะหยิบเส้น $e$ ซึ่งเชื่อมสองกลุ่มที่ยังแยกกันอยู่ และมี MST ที่ไม่ใช้ $e$

    ถ้าเติม $e$ เข้าไปใน tree นั้นจะเกิด cycle หนึ่งวง ใน cycle ต้องมีอีกเส้น $f$ ที่ออกจากกลุ่มของปลายข้างหนึ่งของ $e$ เหมือนกัน เส้น $f$ ยังไม่ถูกตัดสิน จึงมี weight ไม่น้อยกว่า $e$

    เอา $f$ ออกแล้วใช้ $e$ แทน จะยังเป็น spanning tree และ weight รวมไม่เพิ่ม ดังนั้นมี MST ที่ใช้ $e$ เสมอ

input บรรทัดแรกคือ `n m` ตามด้วย `u v w` จำนวน $m$ บรรทัด vertex มีหมายเลข $1$ ถึง $n$

```cpp
#include <bits/stdc++.h>
using namespace std;

vector<int> par, sz;

int find(int x){
    if(par[x] == x) return x;
    return par[x] = find(par[x]);
}

bool unite(int a, int b){
    a = find(a), b = find(b);
    if(a == b) return false;
    if(sz[a] < sz[b]) swap(a, b);
    par[b] = a;
    sz[a] += sz[b];
    return true;
}

int main(){
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> edges(m);          // {weight, u, v}
    for(auto &[w, u, v] : edges) cin >> u >> v >> w;
    sort(edges.begin(), edges.end());

    par.resize(n + 1);
    sz.assign(n + 1, 1);
    for(int i = 0; i < n; i++) par[i] = i;

    long long total = 0;
    int used = 0;
    for(auto [w, u, v] : edges){
        if(unite(u, v)){
            total += w;
            used++;
        }
    }
    if(used == n - 1) cout << total << '\n';
    else cout << "IMPOSSIBLE\n"; //Disconnected Graph        
}
```

ใช้เวลา $\mathcal{O}(m \log m)$ จากการ [sort](../dsa-basic/sorting.md)

## Prim's Algorithm

อีกวิธีคือ span ออกจาก vertex เดียว โดยทุกครั้งเลือก edge ที่ถูกที่สุดซึ่งต่อจากต้นไม้ออกไปหา vertex ที่ยังไม่อยู่ในต้นไม้

เริ่มจาก 1 ในตัวอย่าง จะได้ `1-3` (1), `3-2` (2), `2-4` (5), `4-5` (3) รวม 11 เท่ากับ Kruskal

เราเก็บ `best[v]` เป็นราคาถูกที่สุดในการต่อ `v` เข้ากับต้นไม้ตอนนี้ แต่ละรอบวนหา vertex นอกต้นไม้ที่ `best` น้อยสุด เอาเข้าต้นไม้ แล้วอัปเดต `best` ของตัวที่เหลือ ทำ $n$ รอบ รอบละ $\mathcal{O}(n)$ รวมเป็น $\mathcal{O}(n^2)$

วิธีนี้เหมาะกับโจทย์ที่ให้พิกัดของจุดมาแล้วต่อคู่ไหนก็ได้ จำนวน edge จะเป็นประมาณ $n^2 / 2$ เราคำนวณราคาตอนใช้ได้เลย ไม่ต้องสร้าง edge ทั้งหมด

ตัวอย่างนี้รับพิกัด $n$ จุด ค่าต่อสองจุดคือ $|x_1 - x_2| + |y_1 - y_2|$

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(){
    int n;
    cin >> n;
    vector<long long> x(n), y(n);
    for(int i = 0; i < n; i++) cin >> x[i] >> y[i];

    vector<long long> best(n, LLONG_MAX);
    vector<bool> vis(n, false);
    best[0] = 0;

    long long total = 0;
    for(int round = 0; round < n; round++){
        int u = -1;
        for(int v = 0; v < n; v++){
            if(!vis[v] && (u == -1 || best[v] < best[u])) u = v;
        }
        vis[u] = true;
        total += best[u];
        for(int v = 0; v < n; v++){
            if(!vis[v]) best[v] = min(best[v], llabs(x[u] - x[v]) + llabs(y[u] - y[v]));
        }
    }
    cout << total << '\n';
}
```

## โจทย์ฝึกฝน (Practice Problems)

- [Road Reparation](https://cses.fi/problemset/task/1675)
- [สถานที่ศักดิ์สิทธิ์ (TOI11)](https://programming.in.th/tasks/toi11_place)
- [ท่อน้ำ (TOI12)](https://programming.in.th/tasks/toi12_pipe)
- [เกินความจำเป็น (overtree)](https://programming.in.th/tasks/1082)
- [Trail Maintenance (IOI 2003)](https://programming.in.th/tasks/2038)
- [งบประมาณปรับปรุงเส้นทาง (TOI15)](https://programming.in.th/tasks/toi15_budget)
- [CF 1513D: GCD and MST](https://codeforces.com/problemset/problem/1513/D)

## อ่านเพิ่มเติม

- [VisuAlgo: MST](https://visualgo.net/en/mst) (มีภาพเคลื่อนไหวให้ลองกด)
- [CP-Algorithms: Kruskal](https://cp-algorithms.com/graph/mst_kruskal.html) (ภาษาอังกฤษ)
