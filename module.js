const fs = require("fs");
const path = require("path");

class PersistentPriorityQueue {
    constructor(filePath = "./data/queue.json") {
        this.filePath = path.resolve(filePath);

        this.items = new Map();
        this.minHeap = [];
        this.maxHeap = [];

        this.load();
    }

    load() {
        if (!fs.existsSync(this.filePath)) {
            return;
        }

        const data = fs.readFileSync(this.filePath, "utf-8");

        if (!data.trim()) {
            return;
        }

        const savedData = JSON.parse(data);

        this.items = new Map(savedData.items || []);
        this.minHeap = savedData.minHeap || [];
        this.maxHeap = savedData.maxHeap || [];
    }

    save() {
        const directory = path.dirname(this.filePath);

        if (!fs.existsSync(directory)) {
            fs.mkdirSync(directory, { recursive: true });
        }

        const data = {
            items: Array.from(this.items.entries()),
            minHeap: this.minHeap,
            maxHeap: this.maxHeap
        };

        fs.writeFileSync(
            this.filePath,
            JSON.stringify(data, null, 2),
            "utf-8"
        );
    }

    insert(id, value, priority) {
        if (this.items.has(id)) {
            throw new Error("Item with this id already exists");
        }

        const item = {
            id,
            value,
            priority
        };

        this.items.set(id, item);

        this.minHeap.push(item);
        this.maxHeap.push(item);

        this.minHeapifyUp(this.minHeap.length - 1);
        this.maxHeapifyUp(this.maxHeap.length - 1);

        this.save();

        return item;
    }

    minHeapifyUp(index) {
        while (index > 0) {
            const parent = Math.floor((index - 1) / 2);

            if (
                this.minHeap[parent].priority <=
                this.minHeap[index].priority
            ) {
                break;
            }

            [this.minHeap[parent], this.minHeap[index]] =
                [this.minHeap[index], this.minHeap[parent]];

            index = parent;
        }
    }

    maxHeapifyUp(index) {
        while (index > 0) {
            const parent = Math.floor((index - 1) / 2);

            if (
                this.maxHeap[parent].priority >=
                this.maxHeap[index].priority
            ) {
                break;
            }

            [this.maxHeap[parent], this.maxHeap[index]] =
                [this.maxHeap[index], this.maxHeap[parent]];

            index = parent;
        }
    }

    rebuildHeaps() {
        this.minHeap = Array.from(this.items.values());
        this.maxHeap = Array.from(this.items.values());

        for (let i = Math.floor(this.minHeap.length / 2) - 1; i >= 0; i--) {
            this.minHeapifyDown(i);
        }

        for (let i = Math.floor(this.maxHeap.length / 2) - 1; i >= 0; i--) {
            this.maxHeapifyDown(i);
        }
    }

    minHeapifyDown(index) {
        const length = this.minHeap.length;

        while (true) {
            let smallest = index;
            const left = 2 * index + 1;
            const right = 2 * index + 2;

            if (
                left < length &&
                this.minHeap[left].priority <
                    this.minHeap[smallest].priority
            ) {
                smallest = left;
            }

            if (
                right < length &&
                this.minHeap[right].priority <
                    this.minHeap[smallest].priority
            ) {
                smallest = right;
            }

            if (smallest === index) {
                break;
            }

            [this.minHeap[index], this.minHeap[smallest]] =
                [this.minHeap[smallest], this.minHeap[index]];

            index = smallest;
        }
    }

    maxHeapifyDown(index) {
        const length = this.maxHeap.length;

        while (true) {
            let largest = index;
            const left = 2 * index + 1;
            const right = 2 * index + 2;

            if (
                left < length &&
                this.maxHeap[left].priority >
                    this.maxHeap[largest].priority
            ) {
                largest = left;
            }

            if (
                right < length &&
                this.maxHeap[right].priority >
                    this.maxHeap[largest].priority
            ) {
                largest = right;
            }

            if (largest === index) {
                break;
            }

            [this.maxHeap[index], this.maxHeap[largest]] =
                [this.maxHeap[largest], this.maxHeap[index]];

            index = largest;
        }
    }

    extract_min() {
        if (this.items.size === 0) {
            return null;
        }

        const item = this.minHeap[0];

        this.items.delete(item.id);
        this.rebuildHeaps();
        this.save();

        return item;
    }

    extract_max() {
        if (this.items.size === 0) {
            return null;
        }

        const item = this.maxHeap[0];

        this.items.delete(item.id);
        this.rebuildHeaps();
        this.save();

        return item;
    }

    peek() {
        if (this.items.size === 0) {
            return null;
        }

        return this.minHeap[0];
    }

    update(id, newValue, newPriority) {
        if (!this.items.has(id)) {
            return null;
        }

        const item = this.items.get(id);

        item.value = newValue;
        item.priority = newPriority;

        this.items.set(id, item);

        this.rebuildHeaps();
        this.save();

        return item;
    }

    delete(id) {
        if (!this.items.has(id)) {
            return null;
        }

        const item = this.items.get(id);

        this.items.delete(id);
        this.rebuildHeaps();
        this.save();

        return item;
    }

    is_empty() {
        return this.items.size === 0;
    }
}

module.exports = PersistentPriorityQueue;