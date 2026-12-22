---
title: Hash Table
author: Tossaporn Saengja & Pasit Sangprachathanarak
---

## แนวคิด

Array เข้าถึงช่องที่ $i$ ได้ใน $O(1)$ แต่ index ต้องเป็นจำนวนเต็มขนาดเล็ก ถ้าอยากใช้ชื่อคนหรือเลข 13 หลักเป็น index จะทำอย่างไร

**Hash table** แก้ปัญหานี้ด้วย **hash function** ซึ่งแปลง key ใด ๆ เป็นหมายเลขช่องของ array แล้วเก็บข้อมูลไว้ที่ช่องนั้น จึงค้นหา เพิ่ม และลบคู่ key-value ได้เฉลี่ย $O(1)$

<figure markdown="span">
  ![Hash table แบบ chaining: key ที่ได้ช่องเดียวกันถูกเก็บต่อกันเป็น list](../assets/diagrams/hash-table.svg){ .diagram }
  <figcaption>Hash table แบบ chaining: key ที่ได้ช่องเดียวกันถูกเก็บต่อกันเป็น list</figcaption>
</figure>

การหาช่องมีสองขั้นตอน

    hash  = hash_function(key)    // แปลง key เป็นจำนวนเต็ม
    index = hash % array_size     // จำกัดให้อยู่ในช่วง 0 ถึง array_size - 1

hash function ที่ดีต้องมีสองคุณสมบัติ

- **Deterministic**: key เดิมต้องได้ค่าเดิมทุกครั้ง ไม่เช่นนั้นจะหาข้อมูลที่เคยเก็บไว้ไม่เจอ (จึงสุ่มค่าใหม่ทุกครั้งที่เรียกไม่ได้)
- **กระจายดี**: key ที่ต่างกันควรกระจายไปทั่วทุกช่อง ไม่กองอยู่ไม่กี่ช่อง

## แปลงข้อความเป็นตัวเลข

วิธีที่นิยมคือ **polynomial hashing** เลือกค่าคงที่ $A$ กับจำนวนช่อง $B$ แล้วอ่านข้อความทีละตัวอักษร

    ค่าใหม่ = (ค่าเดิม * A + รหัส ASCII ของตัวอักษร) % B

ตัวอย่าง: คำว่า `ALLEY` เมื่อ $A = 3$ และ $B = 97$ เริ่มจากค่า 0

| ตัวอักษร | รหัส ASCII | คำนวณ | ค่าที่ได้ |
| --- | --- | --- | --- |
| A | 65 | (0 × 3 + 65) % 97 | 65 |
| L | 76 | (65 × 3 + 76) % 97 | 77 |
| L | 76 | (77 × 3 + 76) % 97 | 16 |
| E | 69 | (16 × 3 + 69) % 97 | 20 |
| Y | 89 | (20 × 3 + 89) % 97 | 52 |

`ALLEY` จึงอยู่ช่องที่ 52

การคูณด้วย $A$ ทำให้ลำดับตัวอักษรมีผล ถ้าแค่บวกรหัสรวมกัน `ab` กับ `ba` จะได้ค่าเท่ากันเสมอ

## ตัวอย่างโปรแกรม

```cpp
#include <bits/stdc++.h>

using namespace std;

const int A = 3;
const int B = 97;

string hash_table[B];

int hash_function(string s) {
    int sm = 0;
    for (auto x : s) {
        sm *= A;
        sm += int(x);
        sm %= B;
    }
    return sm;
}

int main() {
    string s = "ALLEY";
    printf("Hash value of %s is %d\n", s.c_str(), hash_function(s));
    hash_table[hash_function(s)] = s;
}
```

ได้ output แบบนี้

    Hash value of ALLEY is 52

## Collision

บางครั้ง key สองตัวก็ได้ช่องเดียวกัน เรียกว่า **collision** เช่น ถ้าตารางมี 7 ช่องและใช้ `key % 7` ทั้ง 7 และ 14 จะได้ช่อง 0 เหมือนกัน

แล้วจะเก็บทั้งสองตัวอย่างไร มีสองวิธีหลัก

- **Separate chaining**: ให้ช่องหนึ่งเก็บได้หลายตัว ตัวที่มาทีหลังก็ต่อท้ายไว้ในช่องเดิม
- **Linear probing**: ให้ช่องหนึ่งเก็บได้ตัวเดียว ถ้าช่องไม่ว่างก็ขยับไปดูช่องถัดไป จนกว่าจะเจอช่องว่าง

ตอนค้นหาก็ทำแบบเดียวกัน แบบแรกไล่ดูทุกตัวในช่อง แบบที่สองดูทีละช่องจนเจอ key หรือเจอช่องว่าง

ลองเลือกตัวอย่าง “ชนกันเยอะ” ใน widget แล้วสลับดูทั้งสองวิธี

<div class="widget" data-widget="hash-table"><noscript>เปิด JavaScript เพื่อใช้งานแบบฝึกโต้ตอบนี้</noscript></div>

ยิ่งชนกันเยอะก็ยิ่งต้องไล่ดูหลายตัว จึงช้าลง hash table ที่ดีเลยต้องกระจาย key ให้ทั่ว และมีช่องมากพอ

## Hash table ใน STL

```cpp
unordered_map<string, int> cnt;
cnt["apple"]++;
cout << cnt.count("apple");  // 1

unordered_set<int> seen;
seen.insert(42);
```

ใช้งานเหมือน `map` และ `set` แต่ไม่เรียงลำดับและเร็วกว่า เฉลี่ย $O(1)$ ต่อครั้ง แต่ในกรณีที่เกิด Collision จะทำให้แต่ละ operation ช้าถึง $O(n)$

## โจทย์ฝึกฝน (Practice Problems)

- [Sum of Two Values](https://cses.fi/problemset/task/1640)
- [Playlist](https://cses.fi/problemset/task/1141)

## ที่มา

เนื้อหาจาก [คู่มือโอลิมปิกคอมพิวเตอร์: Hash Table](https://tossatree.com/cp-website/2011_hash-table.html) โดย Tossaporn Saengja ใช้สัญญาอนุญาต [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
