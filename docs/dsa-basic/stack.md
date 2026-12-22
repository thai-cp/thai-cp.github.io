---
title: Stack 
author: Nagorn Phongphasura
level:
---

ลองนึกสถานการณ์ขึ้นมาว่า คุณต้องการโครงสร้างข้อมูลหนึ่ง ที่สามารถเก็บข้อมูลเข้าไป แล้วดึงตัวที่เก็บล่าสุดออกมา เหมือนกับการวางจานซ้อนทับกันกองหนึ่ง คุณสามารถแก้ไขปัญหานี้ได้ด้วยการใช้สิ่งที่เรียกว่า **Stack**

## Stack

**Stack** ใน C++ จะถูก include อยู่ใน library `<stack>` ซึ่ง Stack มีการทำงานแบบ "Last In First Out" (LIFO) นั่นคือ ช่องที่เรานำข้อมูลมาใส่ จะเป็นช่องเดียวกันกับทางที่เราดึงข้อมูลออกมา ซึ่งทั้งการเพิ่มข้อมูล การเอาข้อมูลออก และการเรียกข้อมูลตัวแรก จะใช้ Time Complexity เพียง $O(1)$

### Operations

- Initialization

    ```cpp
    // ประกาศ
    struct node {
        int data;
        node* next;
    };
    
    int main() {
        node* stack = nullptr;
    }
    ```

- `push()`: ใช้ในการเพิ่มข้อมูลเข้า Stack

    ```cpp
    // นำค่าใหม่ใส่ใน Stack
    void push(node* &stack, int val) {
        node* newNode = new node();
        newNode->data = val;
        newNode->next = stack;
        stack = newNode;
    }
    ```

- `pop()`: ใช้ในการนำข้อมูลออกจาก Stack

    ```cpp
    // pop ตัวบนสุดทิ้ง
    void pop(node* &stack) {
        if (stack == nullptr) return;
        node* temp = stack;
        stack = stack->next;
        delete temp;
    }
    ```

- `top()`: ใช้ในการเรียกค่าตัวบนของ Stack

    ```cpp
    // เรียกค่าบนสุดใน Stack
    int top(node* stack) {
        if (stack == nullptr) {
            cout << "Stack is empty!" << endl;
            return -1;
        }
        return stack->data;
    }
    ```

- `empty()`: ใช้ในการตรวจสอบว่า Stack ว่างหรือไม่

    ```cpp
    // ตรวจสอบว่า Stack ว่างหรือไม่
    bool empty(node* stack) {
        return stack == nullptr;
    }
    ```

- ตัวอย่างการใช้งาน

    ```cpp
    #include <iostream>

    using namespace std;

    // ประกาศ
    struct node {
        int data;
        node* next;
    };

    // นำค่าใหม่ใส่ใน Stack
    void push(node* &stack, int val) {
        node* newNode = new node();
        newNode->data = val;
        newNode->next = stack;
        stack = newNode;
    }

    // pop ตัวบนสุดทิ้ง
    void pop(node* &stack) {
        if (stack == nullptr) return;
        node* temp = stack;
        stack = stack->next;
        delete temp;
    }

    // เรียกค่าตัวบนสุดใน Stack
    int top(node* stack) {
        if (stack == nullptr) {
            cout << "Stack is empty!" << endl;
            return -1;
        }
        return stack->data;
    }

    // ตรวจสอบว่า Stack ว่างหรือไม่
    bool empty(node* stack) {
        return stack == nullptr;
    }

    int main() {
        node* stack = nullptr;

        push(stack, 10);
        push(stack, 20);
        push(stack, 30);

        cout << "Stack top: " << top(stack) << endl;
        pop(stack);
        cout << "Stack top after pop: " << top(stack) << endl;
    }
    ```

## STL

C++ มี Stack ที่มีการทำงานเหมือนกันกับที่เราเขียนข้างต้น แต่สามารถใช้งานได้ง่ายกว่ามาก โดยสามารถ include จาก library `<stack>` ได้เลย

### Operations

- Initialization

    ```cpp
    #include <stack>

    using namespace std;

    int main() {
        stack<int> st;
    }
    ```

- `push()`: ใช้ในการเพิ่มข้อมูลเข้า Stack

    ```cpp
    st.push(10);
    st.push(20);
    st.push(30);
    ```

- `pop()`: ใช้ในการนำข้อมูลออกจาก Stack

    ```cpp
    st.pop(); // นำข้อมูลตัวบนสุดออก
    ```

- `top()`: ใช้ในการเรียกค่าตัวบนของ Stack

    ```cpp
    int topValue = st.top(); // เรียกค่าตัวบนสุด
    ```

- `empty()`: ใช้ในการตรวจสอบว่า Stack ว่างหรือไม่

    ```cpp
    if (st.empty()) {
        cout << "Stack is empty!" << endl;
    }
    ```

- `size()`: ใช้ในการเช็คจำนวนข้อมูลใน Stack

    ```cpp
    int stackSize = st.size();
    ```

- ตัวอย่างการใช้งาน

    ```cpp
    #include <iostream>
    #include <stack>

    using namespace std;

    int main() {
        stack<int> st;

        st.push(10);
        st.push(20);
        st.push(30);

        cout << "Stack top: " << st.top() << endl;
        
        st.pop();
        
        cout << "Stack top after pop: " << st.top() << endl;
        cout << "Stack size: " << st.size() << endl;
        
        if (!st.empty()) {
            cout << "Stack is not empty!" << endl;
        }

        return 0;
    }
    ```

## ลองเล่น

ลองใส่ค่าชุดเดียวกันลงทั้ง stack และ queue แล้วกด pop เพื่อเทียบว่าแต่ละตัวนำค่าใดออก

<div class="widget" data-widget="stack-queue"><noscript>เปิด JavaScript เพื่อใช้งานแบบฝึกโต้ตอบนี้</noscript></div>

## การประยุกต์ใช้

### ตรวจวงเล็บ

ข้อความ `{[()()]}` มีวงเล็บถูกต้องหรือไม่ อ่านทีละตัว ถ้าเป็นวงเล็บเปิดให้ push ถ้าเป็นวงเล็บปิดต้องคู่กับตัวบนสุดของ stack แล้ว pop เมื่ออ่านจบ stack ต้องว่าง (เลือกโหมด “ตรวจวงเล็บด้วย stack” ใน widget ด้านบนเพื่อดูทีละขั้น)

```cpp
bool valid(const string& s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') {
            st.push(c);
        } else {
            if (st.empty()) return false;
            char open = st.top();
            st.pop();
            if ((c == ')' && open != '(') || (c == ']' && open != '[') ||
                (c == '}' && open != '{')) return false;
        }
    }
    return st.empty();
}
```

## โจทย์

- [สามวงเล็บ (threeparen)](https://programming.in.th/tasks/1121)
- [เติมวงเล็บ](https://programming.in.th/tasks/1169)
- [มาซู่ (mazu)](https://programming.in.th/tasks/1069)

**ฝึกเพิ่ม**

- [Nearest Smaller Values](https://cses.fi/problemset/task/1645)
- [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/)
- [Min Stack](https://leetcode.com/problems/min-stack/)
- [Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/)
- [Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/)
- [Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/)
- [CF 5C: Longest Regular Bracket Sequence](https://codeforces.com/problemset/problem/5/C)

## ที่มา

widget และหัวข้อการประยุกต์ใช้ มาจาก [คู่มือโอลิมปิกคอมพิวเตอร์: Stack & Queue](https://tossatree.com/cp-website/2010_stack-queue.html) โดย Tossaporn Saengja ใช้สัญญาอนุญาต [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) (คัดมาบางส่วนและจัดรูปแบบใหม่)
