---
title: Shortest Path
author: Pasit Sangprachathanarak
---

Shortest path algorithm เป็นวิธีหาทางที่สั้นที่สุด เช่น จากบ้านไปโรงเรียนควรไปทางไหนถึงจะใช้เวลาน้อยที่สุด

เราแทนสถานที่ด้วย vertex และแทนถนนด้วย edge (เส้นเชื่อม) ตัวเลขบนเส้นเรียกว่าน้ำหนัก จะเป็นระยะทาง เวลา หรือค่าเดินทางก็ได้ "ทางสั้นที่สุด" คือทางที่บวกน้ำหนักแล้วได้น้อยที่สุด โดยในบทนี้กำหนดให้ $n$ คือจำนวน vertex $m$ คือจำนวน edge และ $w$ เป็นนํ้าหนักของ edge

ถ้าทุกเส้นยาวเท่ากัน สามารถใช้ [BFS](graph-traversal.md) ได้เลย แต่ถ้ายาวไม่เท่ากัน BFS จะตอบผิดได้

```mermaid
graph LR
    0((0)) -->|3| 1((1))
    0 -->|9| 2((2))
    1 -->|2| 2
    2 -->|6| 3((3))
```

BFS นับแค่จำนวนเส้น จึงเลือกทาง $0 \to 2$ ซึ่งยาว 9 แต่ทางอ้อม $0 \to 1 \to 2$ ยาวแค่ 5

ทุกวิธีในบทนี้ใช้ความคิดเดียวกันคือ กำหนดให้ `dist[v]` เป็นระยะจาก vertex เริ่มต้นไป vertex `v` ที่สั้นที่สุด **เท่าที่เจอตอนนี้** ถ้าเจอทางใหม่ที่ผ่าน vertex `u` แล้วสั้นกว่า ก็จดค่าใหม่ทับ

```cpp
if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
```

`w` คือน้ำหนักของเส้นจาก `u` ไป `v` เราจะเรียกขั้นตอนนี้ว่า **relax**

ตอนเริ่มต้น ระยะของ vertex เริ่มต้นเป็น 0 ส่วน vertex อื่นยังไม่รู้ จึงใส่เลขที่ใหญ่มากไว้ก่อน เรียกว่า `INF`

## Dijkstra's algorithm

หาระยะจาก Vertex เริ่มต้นไปทุก Vertex โดยจะใช้ได้เมื่อ **ไม่มีน้ำหนักติดลบ** เท่านั้น

### Dijkstra using queue

วิธีที่ง่ายที่สุดคือใช้ `queue` แบบเดียวกับ BFS เริ่มจากใส่ vertex เริ่มต้นลงคิว แล้วทำซ้ำจนคิวว่าง

1. ดึง vertex หน้าคิวออกมา เรียกว่า $u$
2. **relax** เพื่อนบ้านของทุก vertex $v$ ที่มี edge ออกจาก $u$ ถ้า `dist[v]` ลดลงและ $v$ ไม่ได้อยู่ในคิว ก็ใส่ $v$ ลงคิว

ที่ต่างจาก BFS คือ vertex ที่เคยดึงออกไปแล้วกลับเข้าคิวได้อีก เพราะถ้าเจอทางที่สั้นกว่า เพื่อนบ้านของมันก็ต้องคิดใหม่

```cpp
#include <bits/stdc++.h>
using namespace std;
const long long INF = 1e18;

int main(){
    int n, m;
    cin >> n >> m;

    // adj[u] เก็บ {ปลายทาง, น้ำหนัก} ของถนนที่ออกจาก u
    vector<vector<pair<int, long long>>> adj(n + 1);
    while (m--){
        int u, v;
        long long w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
    }
    
    vector<long long> dist(n + 1, INF);
    dist[1] = 0;

    queue<int> q;                        // vertex ที่รอให้อัปเดตเพื่อนบ้าน
    vector<bool> inqueue(n + 1, false);  // กันไม่ให้อยู่ในคิวซ้ำ
    q.push(1);
    inqueue[1] = true;

    while (!q.empty()){
        int u = q.front();
        q.pop();
        inqueue[u] = false;
        for (auto [v, w] : adj[u]){
            if (dist[u] + w < dist[v]){  // อัปเดตระยะ
                dist[v] = dist[u] + w;
                if (!inqueue[v]){        // ระยะเปลี่ยน ต้องกลับมาดูใหม่
                    q.push(v);
                    inqueue[v] = true;
                }
            }
        }
    }
    for (int i = 1; i <= n; i++) cout << dist[i] << " ";
}
```

วิธีนี้ตอบถูก แต่ vertex หนึ่งอาจถูกดึงออกมาหลายรอบ กรณีแย่ที่สุดแต่ละ vertex เข้าคิวได้ถึงประมาณ $n$ รอบ จึงใช้เวลา $\mathcal{O}(nm)$

### Too slow?

เวลาที่เสียไปมาจากการดึง vertex ที่ `dist` ยังไม่ใช่ค่าจริง พอเจอทางที่สั้นกว่าทีหลังก็ต้องทำซ้ำ ถ้าเลือกตัวที่ได้ค่าจริงแล้วเสมอ แต่ละ vertex ก็ทำแค่ครั้งเดียว นี่คือ Dijkstra ซึ่งทำซ้ำสองขั้นนี้

1. เลือก vertex ที่มี `dist` น้อยที่สุดที่ยังไม่เคยโดนเลือก โดยเรียกว่า vertex $u$
2. อัปเดตระยะของเพื่อนบ้านทุก vertex $v$ ที่มี edge ออกจาก $u$

vertex ที่เลือกได้ระยะที่ถูกต้องแล้ว เพราะทางอื่นต้องอ้อมผ่าน vertex ที่ไกลเท่ากันหรือไกลกว่า แล้วยังต้องบวกเพิ่มอีก จึงสั้นกว่านี้ไม่ได้

ลองทำกับกราฟข้างบน

| รอบ   | vertex ที่เลือก | `dist` ของ 0, 1, 2, 3 |
|-------|-------------|-----------------------|
| เริ่ม | -           | 0, INF, INF, INF      |
| 1     | 0           | 0, 3, 9, INF          |
| 2     | 1           | 0, 3, 5, INF          |
| 3     | 2           | 0, 3, 5, 11           |
| 4     | 3           | 0, 3, 5, 11           |

กด “ขั้นถัดไป” เพื่อดูการเลือก vertex และการอัปเดตระยะทีละเส้น

<div class="widget" data-widget="dijkstra"><noscript>เปิด JavaScript เพื่อใช้งานแบบฝึกโต้ตอบนี้</noscript></div>

### Dijkstra using array

ขั้นที่ 1 ทำแบบตรง ๆ ได้ คือไล่ดูทุก vertex แล้วจำตัวที่ `dist` น้อยที่สุดไว้ โดยมี array `used` จดว่าตัวไหนโดนเลือกไปแล้ว โปรแกรมนี้รับข้อมูลและพิมพ์คำตอบเหมือนแบบ `queue`

```cpp
#include <bits/stdc++.h>
using namespace std;
const long long INF = 1e18;

int main(){
    int n, m;
    cin >> n >> m;
    vector<vector<pair<int,long long>>> adj(n + 1);
    while (m--){
        int u, v;
        long long w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
    }
    vector<long long> dist(n + 1, INF);
    dist[1] = 0;
    vector<bool> used(n + 1, false);
    for (int round = 0; round < n; round++){
        int u = -1;
        for (int i = 1; i <= n; i++){
            if (!used[i] && (u == -1 || dist[i] < dist[u])) 
                u = i;
        }
        if (dist[u] == INF) break; 
        used[u] = true;
        for (auto [v, w] : adj[u]){
            if (dist[u] + w < dist[v]) 
                dist[v] = dist[u] + w;
        }
    }

    for (int i = 1; i <= n; i++) cout << dist[i] << " ";
    cout << "\n";
}
```

เลือก vertex ไม่เกิน $n$ รอบ แต่ละรอบไล่ดู $n$ ตัว และดู edge ทุกเส้นรวมกัน $m$ ครั้ง จึงใช้เวลา $\mathcal{O}(n^2 + m)$

### Dijkstra using priority queue

ส่วนที่ช้าคือการหา $u$ เพราะต้องไล่ดูทั้ง $n$ ตัวเพื่อหาตัวที่น้อยที่สุดแค่ตัวเดียว เราจึงใช้ [priority queue](../data-structures/priority-queue.md) ซึ่งหยิบค่าที่น้อยที่สุดให้ได้เร็ว โดยเก็บเป็น `{ระยะ, vertex}` ใช้เวลา $\mathcal{O}((n + m) \log n)$

มีสองเรื่องที่ต้องระวังตอนเขียน

- `priority_queue` ของ C++ ปกติจะหยิบค่า **มาก** ที่สุดก่อน จึงต้องใส่ `greater<>` เพื่อให้หยิบค่าน้อยก่อน
- vertex เดียวกันอาจอยู่ในคิวหลายครั้ง ถ้าหยิบได้ค่าเก่าก็ข้ามไป (`if (d != dist[u]) continue;`)

โปรแกรมนี้รับข้อมูลและพิมพ์คำตอบเหมือนสองแบบก่อนหน้า

```cpp
#include <bits/stdc++.h>
using namespace std;
const long long INF = 1e18;

int main(){
    int n, m;
    cin >> n >> m;
    vector<vector<pair<int,long long>>> adj(n + 1);
    while (m--){
        int u, v;
        long long w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
    }
    vector<long long> dist(n + 1, INF);
    priority_queue<pair<long long,int>,vector<pair<long long,int>>,greater<>> pq;
    dist[1] = 0;
    pq.push({0, 1});
    while (!pq.empty()){
        auto [d, u] = pq.top();
        pq.pop();
        if (d != dist[u]) continue;  
        for (auto [v, w] : adj[u]){
            if (dist[u] + w < dist[v]){
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }

    for (int i = 1; i <= n; i++) cout << dist[i] << " ";
    cout << "\n";
}
```

ระยะรวมอาจใหญ่เกินกว่าที่ `int` เก็บได้ จึงใช้ `long long`

??? tip "อยากรู้ว่าต้องเดินผ่าน vertex ไหนบ้าง"
    ทุกครั้งที่อัปเดต `dist[v]` ให้จดไว้ด้วยว่ามาจาก vertex ไหน คือ `par[v] = u` พอเสร็จแล้วเริ่มจากปลายทาง ไล่ย้อนตาม `par` จนถึง vertex เริ่มต้น แล้วกลับลำดับ

??? question "ทำไมมีน้ำหนักติดลบแล้ว Dijkstra ใช้ไม่ได้"
    สมมติมีเส้น $s \to a$ หนัก 2, $s \to b$ หนัก 3 และ $b \to a$ หนัก $-2$

    Dijkstra เลือก $a$ ที่ระยะ 2 ก่อน และคิดว่าได้คำตอบแล้ว แต่จริง ๆ ไปทาง $b$ ได้ระยะ $3 - 2 = 1$ ซึ่งสั้นกว่า

## Bellman-Ford algorithm

ใช้ได้แม้มีน้ำหนักติดลบ โดยการอัปเดตระยะด้วย **ทุกเส้น** แล้วทำซ้ำ $n - 1$ รอบ

!!! info "ทำไมต้อง $n - 1$ รอบ"
    ทางที่สั้นที่สุดไม่เดินผ่าน vertex เดิมซ้ำ จึงใช้เส้นไม่เกิน $n - 1$ เส้น และแต่ละรอบจะได้คำตอบถูกต้องเพิ่มไปอีกอย่างน้อยหนึ่งเส้นของทางนั้น

```mermaid
graph LR
    0((0)) -->|3| 1((1))
    0 -->|6| 2((2))
    1 -->|2| 2
    1 -->|8| 4((4))
    2 -->|1| 4
    2 -->|1| 3((3))
```

สมมติว่าแต่ละรอบดูเส้นตามลำดับ $2 \to 3$, $2 \to 4$, $1 \to 4$, $1 \to 2$, $0 \to 2$, $0 \to 1$

| รอบ   | `dist` ของ 0, 1, 2, 3, 4 |
|-------|--------------------------|
| เริ่ม | 0, INF, INF, INF, INF    |
| 1     | 0, 3, 6, INF, INF        |
| 2     | 0, 3, 5, 7, 7            |
| 3     | 0, 3, 5, 6, 6            |
| 4     | 0, 3, 5, 6, 6            |

ลองกดดูทีละเส้นได้ด้านล่าง และเปลี่ยนเป็นกราฟที่มีวงติดลบได้

<div class="widget" data-widget="bellman-ford"><noscript>เปิด JavaScript เพื่อใช้งานแบบฝึกโต้ตอบนี้</noscript></div>

รอบที่ 4 ไม่มีอะไรเปลี่ยนแล้ว โค้ดด้านล่างจึงหยุดได้เลยเมื่อเจอรอบแบบนี้

```cpp
struct Edge { int u, v; long long w; };  // เส้นจาก u ไป v หนัก w
vector<Edge> edges;

vector<long long> dist(n, INF);
dist[s] = 0;                             // s คือ vertex เริ่มต้น
for (int round = 0; round < n - 1; round++){
    bool changed = false;
    for (auto [u, v, w] : edges){
        if (dist[u] != INF && dist[u] + w < dist[v]){
            dist[v] = dist[u] + w;
            changed = true;
        }
    }
    if (!changed) break; 
}
```

เวลาที่ใช้คือ $\mathcal{O}(nm)$

ต้องเช็ก `dist[u] != INF` ด้วย คือถ้ายังไปไม่ถึง `u` ก็ยังเอา `u` ไปอัปเดต vertex อื่นไม่ได้

### Negative cycle

ถ้ามีทางวนกลับมาที่เดิมแล้วน้ำหนักรวมติดลบ ยิ่งวนระยะก็ยิ่งลด จึงไม่มีคำตอบว่าสั้นที่สุดเท่าไร

```mermaid
graph LR
    0((0)) -->|3| 1((1))
    1 -->|2| 2((2))
    2 -->|-10| 0
    2 -->|1| 3((3))
```

วน $0 \to 1 \to 2 \to 0$ หนึ่งรอบ ได้ $3 + 2 - 10 = -5$

วิธีตรวจคือ หลังทำครบแล้ว ลองอัปเดตอีกหนึ่งรอบ ถ้ายังมีระยะที่ลดได้อีก แปลว่ามีวงติดลบ

```cpp
bool negcycle = false;
for (auto [u, v, w] : edges){
    if (dist[u] != INF && dist[u] + w < dist[v]) negcycle = true;
}
```

วิธีนี้เจอเฉพาะวงที่เดินจาก vertex เริ่มต้นไปถึงได้ ถ้าอยากหาวงที่อยู่ตรงไหนก็ได้ ให้เริ่มด้วย `dist = 0` ทุก vertex

## Floyd-Warshall algorithm

หาระยะสั้นที่สุดของ **ทุกคู่ vertex** ในครั้งเดียว โดยเก็บคำตอบเป็นตาราง `d[i][j]` คือระยะจาก `i` ไป `j`

ความคิดคือ ลองให้แวะ vertex `k` ทีละ vertex ถ้าเดิน `i` ไป `k` แล้วต่อไป `j` สั้นกว่าทางที่มีอยู่ ก็ใช้ทางใหม่

```cpp
// เริ่มต้น: d[i][i] = 0, มีเส้น u ไป v ให้ d[u][v] = w, ช่องอื่น = INF
for (int k = 0; k < n; k++)          // vertex ที่แวะ
    for (int i = 0; i < n; i++)      // vertex เริ่มต้น
        for (int j = 0; j < n; j++)  // ปลายทาง
            if (d[i][k] != INF && d[k][j] != INF)
                d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
```

loop ของ `k` ต้องอยู่ **นอกสุด** ถ้าสลับไปไว้ข้างใน คำตอบจะผิด ถ้ามีหลายเส้นระหว่าง vertex คู่เดียวกัน ให้เก็บเส้นที่สั้นที่สุด

จากกราฟแรกของบทนี้ ตารางตอนเริ่มต้นคือ

| จาก \ ไป | 0   | 1   | 2   | 3   |
|-----------|-----|-----|-----|-----|
| 0         | 0   | 3   | 9   | INF |
| 1         | INF | 0   | 2   | INF |
| 2         | INF | INF | 0   | 6   |
| 3         | INF | INF | INF | 0   |

พอลองแวะครบทุก vertex จะได้

| จาก \ ไป | 0   | 1   | 2   | 3   |
|-----------|-----|-----|-----|-----|
| 0         | 0   | 3   | 5   | 11  |
| 1         | INF | 0   | 2   | 8   |
| 2         | INF | INF | 0   | 6   |
| 3         | INF | INF | INF | 0   |

ดูตารางค่อย ๆ เปลี่ยนได้ด้านล่าง ช่องที่กำลังคิดจะมีกรอบ พร้อมกับสองช่องที่เอามาบวกกัน

<div class="widget" data-widget="floyd-warshall"><noscript>เปิด JavaScript เพื่อใช้งานแบบฝึกโต้ตอบนี้</noscript></div>

เวลาที่ใช้คือ $\mathcal{O}(n^3)$ จึงเหมาะกับ $n$ ไม่เกินประมาณ 500 ใช้กับน้ำหนักติดลบได้ และถ้าจบแล้วมี `d[i][i] < 0` แปลว่ามีวงติดลบ

## เลือกใช้อะไรดี

| โจทย์เป็นแบบไหน                 | ใช้            | เวลา               |
|---------------------------------|----------------|--------------------|
| ทุกเส้นยาวเท่ากัน               | BFS            | $\mathcal{O}(n + m)$         |
| ไม่มีค่าติดลบ เริ่มจาก vertex เดียว  | Dijkstra using pq      | $\mathcal{O}((n + m)\log n)$ |
| เหมือนข้อบน แต่ $m$ ใกล้เคียง $n^2$          | Dijkstra using array | $\mathcal{O}(n^2 + m)$ |
| มีค่าติดลบ                      | Bellman-Ford   | $\mathcal{O}(nm)$            |
| ถามหลายคู่ vertex และ $n$ เล็ก      | Floyd-Warshall | $\mathcal{O}(n^3)$           |

## Shortest Path With State

บางโจทย์รู้แค่ว่าตอนนี้อยู่ vertex ไหนยังไม่พอ เช่น เรามีคูปองลดครึ่งราคา ใช้กับถนนเส้นไหนก็ได้ **หนึ่งครั้ง** อยากเดินทางจาก 1 ไป $n$ ให้ถูกที่สุด

จะหาทางที่ถูกที่สุดก่อนแล้วค่อยใช้คูปองไม่ได้ ลองดูสองทางนี้

| ทาง | ราคาแต่ละเส้น | ราคารวม | หลังใช้คูปอง |
|-----|---------------|---------|--------------|
| A   | 5, 5          | 10      | 8            |
| B   | 12            | 12      | 6            |

ตอนยังไม่ลด ทาง A ถูกกว่า แต่พอใช้คูปองแล้ว ทาง B ถูกกว่า

วิธีคือจำ **state** เพิ่มอีกอย่าง ว่าใช้คูปองไปแล้วหรือยัง เหมือนมีแผนที่สองชั้น ชั้น 0 คือยังไม่ใช้ ชั้น 1 คือใช้แล้ว ถนน $u \to v$ ราคา $w$ จะเดินได้สามแบบ

- จากชั้น 0 ไปชั้น 0 จ่าย $w$ (เก็บคูปองไว้)
- จากชั้น 0 ไปชั้น 1 จ่าย $\lfloor w / 2 \rfloor$ (ใช้คูปองกับเส้นนี้)
- จากชั้น 1 ไปชั้น 1 จ่าย $w$ (คูปองหมดแล้ว)

ในโค้ดก็แค่เปลี่ยนจาก `dist[v]` เป็น `dist[v][used]` แล้วทำ Dijkstra เหมือนเดิม คำตอบคือค่าที่น้อยกว่าระหว่าง `dist[n][0]` กับ `dist[n][1]`

### คูปองใช้ได้สองครั้ง

สมมติว่าใช้ได้สองครั้ง ครั้งแรกลด 50% ครั้งที่สองลด 25% ก็จำว่าใช้ไปแล้วกี่ครั้ง (0, 1 หรือ 2) กลายเป็นแผนที่สามชั้น

```cpp
#include <bits/stdc++.h>
using namespace std;
const long long INF = 1e18;

int main(){
    int n, m;
    cin >> n >> m;
    vector<vector<pair<int,long long>>> adj(n + 1);
    while (m--){
        int u, v;
        long long w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
    }
    vector<vector<long long>> dist(n + 1, {INF, INF, INF});
    using State = tuple<long long, int, int>;  // {ระยะ, vertex, used} 
    priority_queue<State, vector<State>, greater<>> pq;

    auto update = [&](int v, int used, long long d){
        if (d < dist[v][used]){
            dist[v][used] = d;
            pq.push({d, v, used});
        }
    };
    update(1, 0, 0);
    while (!pq.empty()){
        auto [d, u, used] = pq.top();
        pq.pop();
        if (d != dist[u][used]) continue;
        for (auto [v, w] : adj[u]){
            update(v, used, d + w);                         // จ่ายเต็ม
            if (used == 0) update(v, 1, d + w / 2);         // ลด 50%
            if (used == 1) update(v, 2, d + (w - w / 4));   // ลด 25%
        }
    }
    cout << min({dist[n][0], dist[n][1], dist[n][2]});
}
```

โค้ดนี้ใช้ส่วนลดตามลำดับที่เดินผ่าน คือเส้นที่ลด 50% ต้องมาก่อนเส้นที่ลด 25% ถ้าโจทย์ให้เลือกได้ว่าจะใช้ใบไหนก่อน ต้องจำด้วยว่าใช้ใบไหนไปแล้ว

## โจทย์ฝึกฝน (Practice Problems)

เรียงจากง่ายไปยาก ลองทำตามลำดับได้

- [Message Route](https://cses.fi/problemset/task/1667)
- [Shortest Routes I](https://cses.fi/problemset/task/1671)
- [OTOG 811](https://api.otog.in.th/problem/doc/811)
- [สั่งแกรป](https://api.otog.in.th/problem/doc/766)
- [เมืองหลวง (Capital)](https://programming.in.th/tasks/1111)
- [Network Delay Time](https://leetcode.com/problems/network-delay-time/)
- [Shortest Routes II](https://cses.fi/problemset/task/1672)
- [High Score](https://cses.fi/problemset/task/1673)
- [Cycle Finding](https://cses.fi/problemset/task/1197)
- [Flight Discount](https://cses.fi/problemset/task/1195)
- [codecube_228](https://programming.in.th/tasks/codecube_228)

## อ่านเพิ่มเติม

- [VisuAlgo: Single-Source Shortest Paths](https://visualgo.net/en/sssp) (มีภาพเคลื่อนไหวให้ลองกด)
- [CP-Algorithms: Dijkstra](https://cp-algorithms.com/graph/dijkstra.html) (ภาษาอังกฤษ)
