class Node {
    constructor(data, left = null, right = null) {
        this.data = data;
        this.left = left;
        this.right = right;
    }
}

class Tree {
    constructor(array) {
        const sortedUnique = [...new Set(array)].sort((a, b) => a - b);
        this.root = this.buildTree(sortedUnique);
    }

    buildTree(array) {
        if (!array.length) return null;
        const mid = Math.floor(array.length / 2);
        const node = new Node(array[mid]);
        node.left = this.buildTree(array.slice(0, mid));
        node.right = this.buildTree(array.slice(mid + 1));
        return node;
    }

    insert(value) {
        const insertRec = (node, value) => {
            if (!node) return new Node(value);
            if (value < node.data) node.left = insertRec(node.left, value);
            else if (value > node.data) node.right = insertRec(node.right, value);
            return node; // ignore if there is a value already
        };
        this.root = insertRec(this.root, value);
    }
}

Tree.prototype.inOrderForEach = function(callback) {
    if (!callback) throw new Error("Callback is required");

    const traverse = (node) => {
        if (!node) return;
        traverse(node.left);
        callback(node);
        traverse(node.right);
    };

    traverse(this.root);
};

Tree.prototype.preOrderForEach = function(callback) {
    if (!callback) throw new Error("Callback is required");

    const traverse = (node) => {
        if (!node) return;
        callback(node);
        traverse(node.left);
        traverse(node.right);
    };

    traverse(this.root);
};

Tree.prototype.postOrderForEach = function(callback) {
    if (!callback) throw new Error("Callback is required");

    const traverse = (node) => {
        if (!node) return;
        traverse(node.left);
        traverse(node.right);
        callback(node);
    };

    traverse(this.root);
};

const prettyPrint = (node, prefix = '', isLeft = true) => {
    if (!node) return;
    if (node.right) prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
    if (node.left) prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
};

const numbers = [7, 3, 9, 1, 5, 8, 10, 2, 4, 6];
const tree = new Tree(numbers);

console.log("\nIn-order:");
tree.inOrderForEach(node => console.log(node.data));

console.log("\nPre-order:");
tree.preOrderForEach(node => console.log(node.data));

console.log("\nPost-order:");
tree.postOrderForEach(node => console.log(node.data));

tree.insert(11);
tree.insert(0);

prettyPrint(tree.root);
