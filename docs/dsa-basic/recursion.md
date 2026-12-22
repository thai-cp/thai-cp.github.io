---
title: Recursion
author: Tossaporn Saengja
---

## แนวคิด

Recursion คือการแก้ปัญหาโดยให้ฟังก์ชัน **เรียกตัวเอง** กับปัญหาที่เล็กลง ทุก recursive function ต้องมีสองส่วน

- **Base case**: ปัญหาที่เล็กพอจะตอบได้ทันทีโดยไม่ต้องเรียกตัวเองอีก
- **Recursive case**: ย่อยปัญหาให้เล็กลง เรียกตัวเองแก้ปัญหาที่เล็กกว่า แล้วนำคำตอบมารวมกัน

```cpp
int solve(int n) {
    if (n <= 1) {           // base case
        return ...;
    }
    return ... solve(n - 1) ...;  // recursive case: n ต้องเล็กลงทุกครั้ง
}
```

เคล็ดลับในการคิดคือ **เชื่อใจ recursive call**: ให้สมมติว่า `solve(n - 1)` ตอบถูกแล้ว แล้วถามตัวเองแค่ว่า “ถ้ารู้คำตอบของปัญหาที่เล็กกว่า จะได้คำตอบของ $n$ อย่างไร” ไม่ต้องไล่ทุกชั้นในหัว

## Factorial

$$n! = \begin{cases}
1 & \text{ if }n \leq 1 \\
n \times (n - 1)! & \text{ otherwise}
\end{cases}$$

```cpp
#include <bits/stdc++.h>
using namespace std;

int factorial(int n) {
    if (n <= 1) return 1;            // base case
    return n * factorial(n - 1);     // recursive case
}

int main() {
    cout << factorial(4);  // 24
}
```

ลำดับการทำงานของ `factorial(4)` จะลงไปจนถึง base case ก่อน แล้วค่อยคูณกลับขึ้นมา

    factorial(4) = 4 * factorial(3)
                 = 4 * (3 * factorial(2))
                 = 4 * (3 * (2 * factorial(1)))
                 = 4 * (3 * (2 * 1))
                 = 24

ระหว่างนั้น call stack ลึกสุด 4 ชั้น: `factorial(4) → factorial(3) → factorial(2) → factorial(1)`

ระวัง: factorial โตเร็วมาก `int` เก็บได้ถึงแค่ $12!$ และ `long long` เก็บได้ถึง $20!$ โจทย์จึงมักให้ตอบเป็นเศษจากการหารด้วย $10^{9} + 7$

## Fibonacci

$$f(n) = \begin{cases}
n & \text{ if }n \leq 1 \\
f(n - 1) + f(n - 2) & \text{ otherwise}
\end{cases}$$

ลำดับคือ $0,1,1,2,3,5,8,13,\cdots$

```cpp
int fib(int n) {
    if (n <= 1) return n;              // base case
    return fib(n - 1) + fib(n - 2);    // recursive case เรียกตัวเองสองครั้ง
}

int main() {
    cout << fib(4);  // 3
}
```

ฟังก์ชันนี้เรียกตัวเอง **สองครั้ง** การเรียกจึงแตกกิ่งเป็นต้นไม้ (call tree) และมีการคำนวณ `fib` ของค่าเดิมซ้ำหลายรอบ

ลองกด “ถัดไป” เพื่อดูการเรียกทีละครั้ง กล่องสีแดงคือการคำนวณซ้ำ จากนั้นเปิด “ใช้ memoization” แล้วสังเกตว่าต้นไม้เล็กลงแค่ไหน และลองเปลี่ยนเป็น `factorial` เพื่อเทียบกับฟังก์ชันที่เรียกตัวเองครั้งเดียว

<div class="widget" data-widget="recursion-tree"><noscript>เปิด JavaScript เพื่อใช้งานแบบฝึกโต้ตอบนี้</noscript></div>

## Complexity Analysis

เวลาที่ใช้ $\approx$ (จำนวนครั้งที่เรียกฟังก์ชัน) $\times$ (งานที่ทำในแต่ละครั้งไม่นับการเรียกย่อย)

| ฟังก์ชัน | จำนวนการเรียก | Time |
|----|----|----|
| `factorial(n)` | $n$ | $O(n)$|
| `fib(n)` | โตประมาณ $1.6^{n}$ | $O(2^{n})$|
| `fib(n)` + memoization | $2n - 1$ | $O(n)$|

`fib(40)` แบบไม่จำคำตอบเรียกฟังก์ชันกว่า 300 ล้านครั้ง การจำคำตอบที่เคยคำนวณ (memoization) คือจุดเริ่มต้นของ [Dynamic Programming](../dp/intro.md)

## Complete search

Recursion เหมาะกับการลองทุกความเป็นไปได้ (complete search) โดยตัดสินใจทีละตำแหน่ง

**โจทย์**: พิมพ์ลำดับยาว $n$ ทั้งหมดที่แต่ละตัวมีค่า $0$ ถึง $r - 1$

- **State**: `d` = จำนวนตำแหน่งที่เติมแล้ว
- **Base case**: `d == n` แปลว่าได้ลำดับครบ ให้พิมพ์ออกมา
- **Recursive case**: ลองใส่ทุกค่าที่ตำแหน่ง `d` แล้วเรียก `gen(d + 1)`

```cpp
#include <bits/stdc++.h>
using namespace std;

int n = 3, r = 3;
int a[10];

void gen(int d) {
    if (d == n) {  // base case: ได้ลำดับครบ n ตัว
        for (int i = 0; i < n; i++) cout << a[i] << ' ';
        cout << '\n';
        return;
    }
    for (int v = 0; v < r; v++) {
        a[d] = v;    // เลือก
        gen(d + 1);  // ตัดสินใจตำแหน่งถัดไป
    }
}

int main() { gen(0); }
```

ผลลัพธ์มี $3^{3} = 27$ บรรทัด

    0 0 0
    0 0 1
    ...
    2 2 2

### ไม่มี base case หรือปัญหาไม่เล็กลง

ฟังก์ชันจะเรียกตัวเองไม่รู้จบจน call stack เต็ม (stack overflow)

```cpp
int factorial(int n) { return n * factorial(n - 1); }  // ไม่มี base case
```

จะเกิด error เช่น

    "./a.out" terminated by signal SIGSEGV (Address boundary error)

ถึงโค้ดจะถูก แต่ถ้าเรียกซ้อนกันหลักแสนถึงล้านชั้นก็อาจ stack overflow ได้ กรณีนี้ให้เปลี่ยนไปใช้ loop

## โจทย์แนะนำ

- ลำดับยาว 5 ที่แต่ละหลักมีค่าไม่เกิน 6 โดยเพิ่มเงื่อนไขทีละข้อ
    - ตัวเลขก่อนหน้าต้องน้อยกว่าหรือเท่ากับตัวถัดไป
    - ตัวเลขห้ามซ้ำ
- กลับข้อความ (reverse string) โดยไม่ใช้ loop
    - กลับทั้งข้อความ เช่น `iamastring` เป็น `gnirtsamai`
    - กลับเฉพาะภายในคำที่คั่นด้วยเว้นวรรค เช่น `i am a string` เป็น `i ma a gnirts`

!problems [prog-0019, prog-0039]

## โจทย์ฝึกฝน (Practice Problems)

- [Tower of Hanoi](https://cses.fi/problemset/task/2165)
- [Apple Division](https://cses.fi/problemset/task/1623)
- [Domino (TOI6)](https://programming.in.th/tasks/toi6_domino)
- [Sport (TOI8)](https://programming.in.th/tasks/toi8_sport)

## ที่มา

เนื้อหาจาก [คู่มือโอลิมปิกคอมพิวเตอร์: Recursion](https://tossatree.com/cp-website/1004_recursion.html) โดย Tossaporn Saengja ใช้สัญญาอนุญาต [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
