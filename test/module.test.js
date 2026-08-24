const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");

const PersistentPriorityQueue = require("../module");

const testFile = "./data/test-queue.json";

function createQueue() {
    if (fs.existsSync(testFile)) {
        fs.unlinkSync(testFile);
    }

    return new PersistentPriorityQueue(testFile);
}

test("insert and peek should return minimum priority item", () => {
    const queue = createQueue();

    queue.insert("1", "Task A", 5);
    queue.insert("2", "Task B", 2);
    queue.insert("3", "Task C", 8);

    const result = queue.peek();

    assert.strictEqual(result.id, "2");
    assert.strictEqual(result.priority, 2);
});

test("extract_min should remove minimum priority item", () => {
    const queue = createQueue();

    queue.insert("1", "Task A", 5);
    queue.insert("2", "Task B", 2);
    queue.insert("3", "Task C", 8);

    const result = queue.extract_min();

    assert.strictEqual(result.id, "2");
    assert.strictEqual(queue.peek().id, "1");
});

test("extract_max should remove maximum priority item", () => {
    const queue = createQueue();

    queue.insert("1", "Task A", 5);
    queue.insert("2", "Task B", 2);
    queue.insert("3", "Task C", 8);

    const result = queue.extract_max();

    assert.strictEqual(result.id, "3");
    assert.strictEqual(queue.peek().id, "2");
});

test("update should change value and priority", () => {
    const queue = createQueue();

    queue.insert("1", "Task A", 5);
    queue.insert("2", "Task B", 2);

    const result = queue.update("1", "Updated Task", 1);

    assert.strictEqual(result.value, "Updated Task");
    assert.strictEqual(result.priority, 1);
    assert.strictEqual(queue.peek().id, "1");
});

test("delete should remove an item", () => {
    const queue = createQueue();

    queue.insert("1", "Task A", 5);
    queue.insert("2", "Task B", 2);

    const result = queue.delete("2");

    assert.strictEqual(result.id, "2");
    assert.strictEqual(queue.peek().id, "1");
});

test("is_empty should return true for empty queue", () => {
    const queue = createQueue();

    assert.strictEqual(queue.is_empty(), true);

    queue.insert("1", "Task A", 5);

    assert.strictEqual(queue.is_empty(), false);
});

test("data should persist after creating a new queue instance", () => {
    const queue1 = createQueue();

    queue1.insert("1", "Task A", 5);
    queue1.insert("2", "Task B", 2);

    const queue2 = new PersistentPriorityQueue(testFile);

    assert.strictEqual(queue2.peek().id, "2");
    assert.strictEqual(queue2.peek().priority, 2);
});