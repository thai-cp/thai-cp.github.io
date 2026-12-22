---
title: Priority Queue
author: Tossaporn Saengja
---

## คำอธิบาย

- Priority queue คล้าย queue แต่สมาชิกแต่ละตัวมี **priority** และตัวที่ priority สูงสุดจะถูกนำออกก่อนเสมอ ไม่ว่าจะเข้ามาเมื่อไร
- ถ้า priority เท่ากัน STL **ระบุไม่ได้** ว่าตัวไหนออกก่อน

<figure markdown="span">
  ![B ถูกนำออกก่อน เพราะมี priority สูงสุด (p=8) แม้ไม่ได้เข้ามาก่อน](../assets/diagrams/priority-queue.svg){ .diagram }
  <figcaption>B ถูกนำออกก่อน เพราะมี priority สูงสุด (p=8) แม้ไม่ได้เข้ามาก่อน</figcaption>
</figure>

## Operations

- `insert(item, priority)`: เพิ่มสมาชิกพร้อมระบุ priority
- `getHighestPriority()`: คืนค่าสมาชิกที่มี priority สูงสุด
- `deleteHighestPriority()`: นำออกสมาชิกที่มี priority สูงสุด

## Implementation

- ภายในคือ [**heap**](heap.md)  ทุก operation จึงเป็น $O(\log n)$
- ใช้ `priority_queue` ของ STL ได้เลย

โดยปกติ `priority_queue<int>` ใน C++ เป็น max-heap คือค่ามากที่สุดอยู่ด้านบน ถ้าต้องการ min-heap ให้ใช้ `greater<int>`

| operation  | STL    | time complexity          |
|------------|--------|--------------------------|
| เพิ่มข้อมูล    | `push` | $O(\log n)$ |
| ดูค่าบนสุด    | `top`  | $O(1)$                   |
| ลบค่าบนสุด   | `pop`  | $O(\log n)$ |
| จำนวนสมาชิก | `size` | $O(1)$                   |

## ตัวอย่าง (STL)

```cpp
#include <bits/stdc++.h>

using namespace std;

int main() {
    priority_queue<int, vector<int>, greater<int>> q;
    q.push(3);
    q.push(2);
    q.push(15);
    q.push(5);
    q.push(4);
    q.push(45);
    printf("top %d\n", q.top());
    q.pop();
    printf("top %d\n", q.top());
    q.pop();
    printf("top %d\n", q.top());
    return 0;
}
```

ตัวอย่างด้านบนเป็น min-heap เพราะใช้ `greater<int>` ดังนั้น `top()` จะคืนค่าที่น้อยที่สุด ได้ผลลัพธ์

    top 2
    top 3
    top 4

## ใช้กับ pair

```cpp
priority_queue<
    pair<int, int>,
    vector<pair<int, int>>,
    greater<pair<int, int>>
> pq;

pq.push({first, second});
```

เมื่อใช้ pair การเปรียบเทียบจะดูสมาชิกตัวแรกก่อน ถ้าเท่ากันจึงดูสมาชิกตัวที่สอง

## โจทย์ฝึกฝน (Practice Problems)

- [Room Allocation](https://cses.fi/problemset/task/1164)
- [Machine](https://programming.in.th/tasks/1021)
- [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/)
- [Task Scheduler](https://leetcode.com/problems/task-scheduler/)
- [Flight Discount (Dijkstra)](https://cses.fi/problemset/task/1195)
- [Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/)
- [IPO](https://leetcode.com/problems/ipo/)

## ที่มา

เนื้อหาจาก [คู่มือโอลิมปิกคอมพิวเตอร์: Priority Queue](https://tossatree.com/cp-website/2006_priority-queue.html) โดย Tossaporn Saengja ใช้สัญญาอนุญาต [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) (จัดรูปแบบใหม่ เพิ่มลิงก์และโจทย์จาก programming.in.th)
