---
title: Sorting Algorithms
author: Pasit Sangprachathanarak
level: Normal
---

!resources [(Introduction to Sorting, https://usaco.guide/bronze/intro-sorting, USACO), (Sorting, https://usaco.guide/CPH.pdf#page=35, CPH)]

## Sorting Algorithms คืออะไร

Sorting Algorithms หรืออัลกอริทึมการเรียงลำดับข้อมูล
เป็นอัลกอริทึมที่ใช้เรียงลำดับข้อมูลจากมากไปน้อยหรือน้อยไปมากโดยอัลกอริทึมการเรียงลำ
ดับข้อมูลที่ดีควรทำงานในเวลา [$\mathcal{O}(n\log n)$](complexity.md)

## Bubble Sort

การเรียงลำดับข้อมูลแบบ Bubble Sort จะวนซ้ำผ่านแต่ละค่าในอาร์เรย์ เมื่อใดก็ตามที่ค่าสองค่าที่เรียงต่อกันไม่อยู่ในลำดับที่ถูกต้อง  อัลกอริทึมจะสลับค่าเหล่านั้น สังเกตได้ว่าถ้าเกิดวนผ่าน 1 รอบ ค่าด้านขวาของอาร์เรย์จะมีค่ามากสุดเสมอ
เมื่อทำซ้ำ $n$ รอบ จะได้ว่า อาร์เรย์จะเรียงจากน้อยไปมาก

### รูปแบบการใช้งาน

```cpp
for (int i = 0; i < n; i++){
    for (int j = 0; j < n-1; j++){
        if (array[j] > array[j+1]){
            swap(array[j],array[j+1]);
        }
    }
}
```

วนสองชั้นแบบนี้ใช้เวลา $\mathcal{O}(n^2)$ ถ้า $n = 10^5$ จะเป็น $10^{10}$ ครั้ง ช้าเกินไป เราจึงต้องมีวิธีที่เร็วกว่า

### ตัวอย่างการทำงาน Bubble Sort

<div style="margin: 1em 0;">
    <video controls muted loop style="max-width:480px; width:100%; border:1px solid #ccc; border-radius:6px;">
        <source src="../assets/bubble-sort.mp4" type="video/mp4" />
    เบราว์เซอร์ของคุณไม่รองรับการเล่นวิดีโอนี้
    </video>
</div>

!!! info "แหล่งที่มาวิดีโอ"
    วิดีโอตัวอย่างการทำงานของ Bubble Sort นำมาจาก [YouTube (ลิงก์ต้นฉบับ)](https://www.youtube.com/watch?v=0BkoXZBbhfU) เพื่อใช้ประกอบการเรียนรู้

## Merge Sort

ถ้ามีอาร์เรย์สองอันที่เรียงแล้ว เราเอามารวมกันเป็นอันเดียวที่เรียงแล้วได้เร็วมาก แค่ดูตัวหน้าสุดของแต่ละอัน หยิบตัวที่น้อยกว่าออกมา ทำไปจนหมด ใช้เวลาเท่ากับจำนวนตัวทั้งหมด ขั้นตอนนี้เรียกว่า **merge**

Merge Sort ใช้ [recursion](recursion.md) ดังนี้

1. แบ่งอาร์เรย์เป็นครึ่งซ้ายกับครึ่งขวา
2. เรียงแต่ละครึ่งด้วยวิธีเดียวกัน
3. merge สองครึ่งเข้าด้วยกัน

ตัวอย่าง `5 2 4 7 1 3 2 6`

| ขั้น | อาร์เรย์ (แต่ละช่วงใน `[ ]` เรียงแล้ว) |
| --- | --- |
| ช่วงละ 1 | `[5] [2] [4] [7] [1] [3] [2] [6]` |
| merge เป็นช่วงละ 2 | `[2 5] [4 7] [1 3] [2 6]` |
| merge เป็นช่วงละ 4 | `[2 4 5 7] [1 2 3 6]` |
| merge เป็นช่วงละ 8 | `[1 2 2 3 4 5 6 7]` |

```cpp
// เรียง a[l..r) คือรวม l แต่ไม่รวม r
void merge_sort(vector<int> &a, vector<int> &tmp, int l, int r){
    if(r - l <= 1) return;
    int m = (l + r) / 2;
    merge_sort(a, tmp, l, m);
    merge_sort(a, tmp, m, r);

    int i = l, j = m, k = l;
    while(i < m && j < r){
        if(a[i] <= a[j]) tmp[k++] = a[i++];
        else tmp[k++] = a[j++];
    }
    while(i < m) tmp[k++] = a[i++];
    while(j < r) tmp[k++] = a[j++];
    for(k = l; k < r; k++) a[k] = tmp[k];
}
```

เรียกใช้ด้วย `vector<int> tmp(a.size());` แล้ว `merge_sort(a, tmp, 0, a.size());`

อาร์เรย์ถูกแบ่งครึ่งได้ประมาณ $\log_2 n$ ชั้น และแต่ละชั้น merge รวมกัน $n$ ตัว จึงใช้เวลา $\mathcal{O}(n \log n)$ ใช้หน่วยความจำเพิ่ม $\mathcal{O}(n)$

### Inversion count

**Inversion** คือคู่ $i < j$ ที่ $a_i > a_j$ เช่น `3 1 2` มี 2 คู่ คือ (3, 1) กับ (3, 2) จำนวนนี้เท่ากับจำนวนครั้งที่ต้องสลับตัวที่ติดกันเพื่อให้เรียง

นับทีละคู่ใช้ $\mathcal{O}(n^2)$ แต่เรานับระหว่าง merge ได้ ตอนที่หยิบตัวจากครึ่งขวา แปลว่ามันน้อยกว่าตัวที่เหลือในครึ่งซ้ายทุกตัว ซึ่งมี `m - i` ตัว

```cpp
long long count_inversions(vector<int> &a, vector<int> &tmp, int l, int r){
    if(r - l <= 1) return 0;
    int m = (l + r) / 2;
    long long res = count_inversions(a, tmp, l, m) + count_inversions(a, tmp, m, r);

    int i = l, j = m, k = l;
    while(i < m && j < r){
        if(a[i] <= a[j]) tmp[k++] = a[i++];
        else{
            res += m - i;
            tmp[k++] = a[j++];
        }
    }
    while(i < m) tmp[k++] = a[i++];
    while(j < r) tmp[k++] = a[j++];
    for(k = l; k < r; k++) a[k] = tmp[k];
    return res;
}
```

โดยเฉลี่ยใช้เวลา $\mathcal{O}(n \log n)$ แต่ถ้าโชคร้ายได้ pivot เป็นตัวน้อยสุดหรือมากสุดทุกรอบ จะกลายเป็น $\mathcal{O}(n^2)$ การสุ่ม pivot ทำให้กรณีนี้แทบไม่เกิด

## `std::sort`

ตอนแข่งจริงเราไม่ต้องเขียนเอง C++ มี `sort` ให้ใน `<algorithm>` ใช้เวลา $\mathcal{O}(n \log n)$

```cpp
sort(a.begin(), a.end());                    // vector น้อยไปมาก
sort(a.begin(), a.end(), greater<int>());    // มากไปน้อย
sort(arr, arr + n);                          // array ธรรมดา
```

`pair` และ `tuple` จะเรียงตามตัวแรกก่อน ถ้าเท่ากันค่อยดูตัวถัดไป

### เรียงตามเกณฑ์ของเราเอง

ส่งฟังก์ชันเปรียบเทียบเข้าไปได้ ฟังก์ชันนี้ต้องตอบว่า `x` ต้องมา **ก่อน** `y` หรือเปล่า

ตัวอย่าง เรียงนักเรียนตามคะแนนจากมากไปน้อย ถ้าคะแนนเท่ากันเรียงตามชื่อ

```cpp
#include <bits/stdc++.h>
using namespace std;

struct Student{
    string name;
    int score;
};

int main(){
    int n;
    cin >> n;
    vector<Student> s(n);
    for(auto &st : s) cin >> st.name >> st.score;

    sort(s.begin(), s.end(), [](const Student &x, const Student &y){
        if(x.score != y.score) return x.score > y.score;
        return x.name < y.name;
    });

    for(auto &st : s) cout << st.name << ' ' << st.score << '\n';
}
```

!!! warning "ห้ามใช้ `<=` หรือ `>=`"
    ฟังก์ชันเปรียบเทียบต้องตอบ `false` เมื่อสองตัวเท่ากัน ถ้าเขียน `return x.score >= y.score;` โปรแกรมอาจพังหรือเรียงผิด

`sort` ไม่รับประกันว่าตัวที่เท่ากันจะคงลำดับเดิม ถ้าต้องการให้คงลำดับ ใช้ `stable_sort`

## เปรียบเทียบ

| อัลกอริทึม | เฉลี่ย | แย่สุด | หน่วยความจำเพิ่ม | คงลำดับเดิม |
| --- | --- | --- | --- | --- |
| Bubble Sort | $\mathcal{O}(n^2)$ | $\mathcal{O}(n^2)$ | $\mathcal{O}(1)$ | ใช่ |
| Merge Sort | $\mathcal{O}(n \log n)$ | $\mathcal{O}(n \log n)$ | $\mathcal{O}(n)$ | ใช่ |
| `std::sort` | $\mathcal{O}(n \log n)$ | $\mathcal{O}(n \log n)$ | $\mathcal{O}(\log n)$ | ไม่ |

## โจทย์ฝึกฝน (Practice Problems)

เรียงจากง่ายไปยาก

- [Kornislav](https://programming.in.th/tasks/0017)
- [Distinct Numbers](https://cses.fi/problemset/task/1621)
- [Apartments](https://cses.fi/problemset/task/1084)
- [Ferris Wheel](https://cses.fi/problemset/task/1090)
- [Stick Lengths](https://cses.fi/problemset/task/1074)
- [Restaurant Customers](https://cses.fi/problemset/task/1619)
- [Movie Festival](https://cses.fi/problemset/task/1629)
- [Rice](https://programming.in.th/tasks/1030)
- [ระยะห่าง (distance)](https://programming.in.th/tasks/1125)
