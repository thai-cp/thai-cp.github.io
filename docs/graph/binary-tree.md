---
title: Binary Tree
author: Tossaporn Saengja
---

## คำอธิบาย

**Tree** คือโครงสร้างข้อมูลแบบลำดับชั้น (hierarchical) ต่างจาก array, linked list, stack และ queue ที่เป็นเชิงเส้น **Binary tree** คือ tree ที่แต่ละ node มีลูกได้ไม่เกินสองตัว เรียกว่า **left child** และ **right child**

<figure markdown="span">
  ![Binary tree: L และ R เป็นลูกซ้ายและลูกขวาของ root](../assets/diagrams/binary-tree.svg){ .diagram }
  <figcaption>Binary tree: L และ R เป็นลูกซ้ายและลูกขวาของ root</figcaption>
</figure>

## คำศัพท์

           j        <-- root (depth 0)
         /   \
        f     k     <-- depth 1
       / \     \
      a   h     z   <-- leaves (depth 2)

- **root**: node บนสุด ไม่มี parent (`j`)
- **parent** / **child**: `f` เป็น parent ของ `a` และ `a` เป็น child ของ `f`
- **leaf**: node ที่ไม่มีลูก (`a`, `h`, `z`)
- **subtree**: node หนึ่งพร้อมลูกหลานทั้งหมดของมัน
- **depth** ของ node: จำนวน edge จาก root ถึง node นั้น
- **height** ของ tree: depth ที่มากที่สุด (tree ด้านบนสูง 2)

## Complete binary tree

คือ tree ที่ทุกชั้นเต็ม ยกเว้นชั้นล่างสุดซึ่งเติมจากซ้ายไปขวา จะได้ใช้ในบท [Heap](../data-structures/heap.md)

## เมื่อไรใช้ tree

- ข้อมูลที่มีลำดับชั้น เช่น ระบบไฟล์ ผังองค์กร
- เมื่อรวมกับการจัดเรียงบางอย่าง เช่น BST หรือ heap จะค้นหา เพิ่ม และลบได้ใน $O(\log n)$
- โจทย์กราฟจำนวนมากเป็น tree (กราฟ connected ที่ไม่มี cycle)

## การเก็บ binary tree

### ด้วย pointer

```cpp
struct Node {
    int data;
    Node* left = nullptr;
    Node* right = nullptr;
};

Node* root = new Node{1};
root->left = new Node{2};
root->right = new Node{3};
root->left->left = new Node{4};
/*
        1
      /   \
     2     3
    /
   4
*/
```

### ด้วย array ของลูก (นิยมในการแข่งขัน)

โจทย์มักให้ node เป็นหมายเลข $1..n$ พร้อมลูกซ้ายและขวา เก็บใน array ได้ทันที (0 = ไม่มีลูก)

```cpp
int L[N], R[N];  // L[u], R[u] = ลูกซ้าย/ขวาของ u
```

## Traversal

การเยี่ยมทุก node ด้วย recursion มีสามแบบ ต่างกันที่จังหวะประมวลผล node เทียบกับลูก (pre = ก่อน, in = ระหว่าง, post = หลัง) ส่วนแบบที่สี่คือ level order ไล่ทีละชั้นด้วย queue

| ชื่อ          | ลำดับ           | ผลกับ tree ตัวอย่าง (1, 2, 3, 4) ด้านบน |
|-------------|----------------|-------------------------------------|
| Preorder    | node, ซ้าย, ขวา | `1 2 4 3`                           |
| Inorder     | ซ้าย, node, ขวา | `4 2 1 3`                           |
| Postorder   | ซ้าย, ขวา, node | `4 2 3 1`                           |
| Level order | ทีละชั้น (BFS)    | `1 2 3 4`                           |

```cpp
void preorder(Node* t) {
    if (t == nullptr) return;
    cout << t->data << ' ';
    preorder(t->left);
    preorder(t->right);
}
// inorder และ postorder สลับตำแหน่งบรรทัด cout
```

ลองดู traversal ทั้งสี่แบบทีละ node ได้ใน widget ของบท [Binary Search Tree](binary-search-tree.md)

## คำนวณค่าด้วย recursion

หลายคำถามเกี่ยวกับ tree ตอบได้จากคำตอบของ subtree ซ้ายและขวา

```cpp
int size(Node* t) {    // จำนวน node
    if (t == nullptr) return 0;
    return 1 + size(t->left) + size(t->right);
}

int height(Node* t) {  // ความสูง (tree ว่าง = -1, node เดียว = 0)
    if (t == nullptr) return -1;
    return 1 + max(height(t->left), height(t->right));
}
```

ทั้งสองฟังก์ชันเยี่ยมทุก node ครั้งเดียว จึงเป็น $O(n)$

## Tree ที่มีลูกกี่ตัวก็ได้

โจทย์หลายข้อไม่จำกัดจำนวนลูก ให้เก็บเป็นกราฟแล้วใช้ DFS จากบท [Graph Traversal](../dsa-basic/graph-traversal.md) ได้เลย

## โจทย์ฝึกฝน (Practice Problems)

- [Subordinates](https://cses.fi/problemset/task/1674)
- [เมืองหลวง (Capital)](https://programming.in.th/tasks/1111)
- [Tree Format Conversion](https://programming.in.th/tasks/tumso15_treeformat)
- [Tree Diameter](https://cses.fi/problemset/task/1131)
- [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/)
- [Binary Tree Inorder Traversal](https://leetcode.com/problems/binary-tree-inorder-traversal/)
- [Tree Distances I](https://cses.fi/problemset/task/1132)
- [CF 580C: Kefa and Park](https://codeforces.com/problemset/problem/580/C)
- [EDPC P: Independent Set](https://atcoder.jp/contests/dp/tasks/dp_p)
- [Binary Tree Maximum Path Sum](https://leetcode.com/problems/binary-tree-maximum-path-sum/)

## ที่มา

เนื้อหาจาก [คู่มือโอลิมปิกคอมพิวเตอร์: Binary Tree](https://tossatree.com/cp-website/2004_binary-tree.html) โดย Tossaporn Saengja ใช้สัญญาอนุญาต [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
