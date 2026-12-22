---
title: Heap
author: Tossaporn Saengja
---

## คำอธิบาย

Binary heap คือ [binary tree](../graph/binary-tree.md) ที่มีคุณสมบัติสองข้อ

1. **Complete binary tree**: ทุกชั้นเต็มยกเว้นชั้นล่างสุด ซึ่งเติมจากซ้ายไปขวา
2. **Heap property**: ใน **min-heap** ทุก node มีค่า $\leq$ ลูกของตัวเอง ค่าน้อยสุดจึงอยู่ที่ root เสมอ (**max-heap** กลับกัน ค่ามากสุดอยู่ที่ root)

Heap **ไม่ได้เรียงทั้งหมด** รู้แค่ว่า root เป็นค่าน้อยสุด ซึ่งพอสำหรับงานที่ต้องดึงค่าน้อยสุดออกซ้ำ ๆ และทำให้ทุก operation เร็ว

<figure markdown="span">
  ![Min-heap และการเก็บใน array ทีละชั้นจากซ้ายไปขวา](../assets/diagrams/heap.svg){ .diagram }
  <figcaption>Min-heap และการเก็บใน array ทีละชั้นจากซ้ายไปขวา</figcaption>
</figure>

## เก็บใน array

เพราะเป็น complete tree จึงเก็บใน array ได้พอดีโดยไม่มีช่องว่าง เรียงทีละชั้นจากซ้ายไปขวา ถ้าเริ่ม index ที่ 0

- ลูกซ้ายของ $i$ คือ $2i + 1$ และลูกขวาคือ $2i + 2$
- parent ของ $i$ คือ $\left\lfloor \frac{i - 1}{2} \right\rfloor$

Heap ที่มี $n$ node สูงประมาณ $\log_{2}n$ ชั้น การเพิ่มและลบเดินขึ้นหรือลงแค่เส้นทางเดียว จึงใช้เวลา $O(\log n)$

## Operations (min-heap)

### Insert: sift up

ใส่ค่าใหม่ที่ช่องท้ายสุดของ array (รักษาความเป็น complete tree) แล้ว **ลอยขึ้น** (sift up): ถ้าน้อยกว่า parent ให้สลับ ทำซ้ำจนไม่น้อยกว่า parent หรือถึง root

### Extract min: sift down

นำ root ออก แล้วย้ายตัวสุดท้ายขึ้นมาเป็น root แทน จากนั้น **จมลง** (sift down): สลับกับ **ลูกที่น้อยกว่า** ถ้าลูกนั้นน้อยกว่าตัวเอง ทำซ้ำจนไม่มีลูกที่น้อยกว่า

ต้องสลับกับลูกที่ **น้อยกว่า** เพราะตัวนั้นจะขึ้นมาเป็น parent ของอีกลูกหนึ่ง ถ้าเลือกลูกที่มากกว่าจะผิด heap property

ลอง insert ค่าต่าง ๆ และ extract min แล้วกด “ขั้นถัดไป” เพื่อดูการสลับทีละขั้น สังเกตว่าตำแหน่งใน tree และใน array ตรงกันอย่างไร

<div class="widget" data-widget="heap"><noscript>เปิด JavaScript เพื่อใช้งานแบบฝึกโต้ตอบนี้</noscript></div>

| Operation                            | เวลา                     |
|--------------------------------------|--------------------------|
| ดูค่าน้อยสุด (`top`)                     | $O(1)$                   |
| insert (`push`)                      | $O(\log n)$ |
| extract min (`pop`)                  | $O(\log n)$ |

## Implementation

```cpp
vector<int> h;  // min-heap, index เริ่มที่ 0

void push(int x) {
    h.push_back(x);
    int i = h.size() - 1;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (h[p] <= h[i]) break;
        swap(h[p], h[i]);  // sift up
        i = p;
    }
}

int pop() {            // คืนและลบค่าน้อยสุด (สมมติว่า heap ไม่ว่าง)
    int top = h[0];
    h[0] = h.back();
    h.pop_back();
    int i = 0, n = h.size();
    while (true) {
        int l = 2 * i + 1, r = 2 * i + 2, c = i;
        if (l < n && h[l] < h[c]) c = l;
        if (r < n && h[r] < h[c]) c = r;  // c = ตัวที่น้อยสุดในสามตัว
        if (c == i) break;
        swap(h[i], h[c]);  // sift down
        i = c;
    }
    return top;
}
```

## Heap sort

Push ทุกค่าลง heap แล้ว pop ออกทีละตัว จะได้ค่าเรียงจากน้อยไปมาก ใช้เวลา $O(n\log n)$

## ใช้ใน STL

ในการแข่งขันใช้ `priority_queue` ซึ่งเป็น heap สำเร็จรูป (ค่าเริ่มต้นเป็น max-heap) รายละเอียดอยู่ในบท [Priority Queue](priority-queue.md)

```cpp
priority_queue<int> maxHeap;
priority_queue<int, vector<int>, greater<int>> minHeap;
```

## โจทย์ฝึกฝน (Practice Problems)

- [Room Allocation](https://cses.fi/problemset/task/1164)
- [Machine](https://programming.in.th/tasks/1021)

## ที่มา

เนื้อหาจาก [คู่มือโอลิมปิกคอมพิวเตอร์: Heap](https://tossatree.com/cp-website/2008_heap.html) โดย Tossaporn Saengja ใช้สัญญาอนุญาต [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
