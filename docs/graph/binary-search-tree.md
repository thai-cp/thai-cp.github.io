---
title: Binary Search Tree
author: Tossaporn Saengja
---

## คำอธิบาย

Binary search tree (BST) คือ binary tree ที่ทุก node มีคุณสมบัติ

- ทุกค่าใน **subtree ซ้าย** น้อยกว่าค่าของ node
- ทุกค่าใน **subtree ขวา** มากกว่าค่าของ node

คุณสมบัตินี้ทำให้ค้นหาได้เหมือน binary search: ที่แต่ละ node รู้ทันทีว่าค่าที่หาต้องอยู่ฝั่งไหน จึงตัดอีกฝั่งทิ้งได้ทั้งหมด

<figure markdown="span">
  ![ใน BST ทุกค่าฝั่ง L ต้องน้อยกว่า root และทุกค่าฝั่ง R ต้องมากกว่า root](../assets/diagrams/binary-tree.svg){ .diagram }
  <figcaption>ใน BST ทุกค่าฝั่ง L ต้องน้อยกว่า root และทุกค่าฝั่ง R ต้องมากกว่า root</figcaption>
</figure>

## Operations

### Search

เริ่มที่ root ถ้าค่าที่หาน้อยกว่าให้ไปทางซ้าย มากกว่าไปทางขวา เท่ากันคือเจอ ถ้าเดินถึงช่องว่างแปลว่าไม่มี

### Insert

เดินแบบเดียวกับ search จนถึงช่องว่าง แล้วใส่ node ใหม่ตรงนั้น

### Delete

หา node ที่จะลบก่อน แล้วแบ่งเป็นสามกรณี

1. **เป็นใบ (leaf)**: ลบได้เลย
2. **มีลูกเดียว**: ให้ลูกขึ้นมาแทนที่
3. **มีสองลูก**: นำค่าน้อยสุดของ subtree ขวามาแทน (เดินขวาหนึ่งครั้งแล้วซ้ายจนสุด) แล้วลบ node ที่ย้ายค่ามา

### Traversal

**Inorder traversal** (ซ้าย, node, ขวา) ของ BST ให้ค่าที่ **เรียงจากน้อยไปมาก** เสมอ

ลอง insert, search และ delete (ลองลบ 50 ซึ่งมีสองลูก) แล้วกด “ขั้นถัดไป” เพื่อดูเส้นทางที่เดิน จากนั้นเลือกตัวอย่าง “ใส่ค่าที่เรียงแล้ว” เพื่อดูว่า tree เสียรูปอย่างไร

<div class="widget" data-widget="bst"><noscript>เปิด JavaScript เพื่อใช้งานแบบฝึกโต้ตอบนี้</noscript></div>

## ความเร็วขึ้นกับความสูง

ทุก operation เดินจาก root ลงไปหนึ่งเส้นทาง จึงใช้เวลา $O(h)$ เมื่อ $h$ คือความสูงของ tree

- ถ้า tree **สมดุล** (balanced) $h \approx \log_{2}n$ ทุก operation เป็น $O(\log n)$
- ถ้าใส่ค่าที่ **เรียงแล้ว** เช่น 10, 20, 30, … ทุกค่าจะต่อไปทางขวาเรื่อย ๆ จน tree กลายเป็นเส้นตรง $h = n - 1$ ทุก operation ช้าเป็น $O(n)$

[`set` และ `map`](../data-structures/set-map.md) ใน STL เป็น BST ที่ปรับตัวเองให้สมดุลเสมอ ในการแข่งขันจึงแทบไม่ต้องเขียน BST เอง

## Implementation

```cpp
struct Node {
    int key;
    Node* left = nullptr;
    Node* right = nullptr;
};

Node* insert(Node* t, int x) {  // คืน root ใหม่ของ subtree
    if (t == nullptr) return new Node{x};
    if (x < t->key) t->left = insert(t->left, x);
    else if (x > t->key) t->right = insert(t->right, x);
    return t;  // x ซ้ำ: ไม่ใส่
}

bool contains(Node* t, int x) {
    while (t != nullptr) {
        if (x == t->key) return true;
        t = (x < t->key) ? t->left : t->right;
    }
    return false;
}

void inorder(Node* t) {
    if (t == nullptr) return;
    inorder(t->left);
    cout << t->key << ' ';
    inorder(t->right);
}

int main() {
    Node* root = nullptr;
    for (int x : {50, 30, 70, 20, 40, 60, 80}) root = insert(root, x);
    inorder(root);  // 20 30 40 50 60 70 80
    cout << '\n' << contains(root, 40) << contains(root, 45);  // 10
}
```

## โจทย์ฝึกฝน (Practice Problems)

- [Concert Tickets](https://cses.fi/problemset/task/1091)
- [Search in a Binary Search Tree](https://leetcode.com/problems/search-in-a-binary-search-tree/)
- [Insert into a Binary Search Tree](https://leetcode.com/problems/insert-into-a-binary-search-tree/)
- [Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/)
- [Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/)
- [Delete Node in a BST](https://leetcode.com/problems/delete-node-in-a-bst/)

## ที่มา

เนื้อหาจาก [คู่มือโอลิมปิกคอมพิวเตอร์: Binary Search Tree](https://tossatree.com/cp-website/2003_binary-search-tree.html) โดย Tossaporn Saengja ใช้สัญญาอนุญาต [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
