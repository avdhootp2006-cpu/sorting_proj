<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sorting Algorithm Visualizer</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: rgba(255, 255, 255, 0.95);
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
            overflow: hidden;
        }

        .header {
            background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }

        .header h1 {
            font-size: 2.5rem;
            margin-bottom: 10px;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
        }

        .header p {
            font-size: 1.1rem;
            opacity: 0.9;
        }

        .content {
            padding: 40px;
        }

        .input-section {
            background: #f8f9ff;
            border-radius: 15px;
            padding: 30px;
            margin-bottom: 30px;
            border: 2px solid #e1e8ff;
        }

        .input-group {
            margin-bottom: 20px;
        }

        label {
            display: block;
            margin-bottom: 8px;
            font-weight: 600;
            color: #333;
            font-size: 1.1rem;
        }

        input[type="text"], select {
            width: 100%;
            padding: 15px;
            border: 2px solid #ddd;
            border-radius: 10px;
            font-size: 1rem;
            transition: border-color 0.3s ease;
        }

        input[type="text"]:focus, select:focus {
            outline: none;
            border-color: #4facfe;
            box-shadow: 0 0 0 3px rgba(79, 172, 254, 0.1);
        }

        .button-group {
            display: flex;
            gap: 15px;
            flex-wrap: wrap;
        }

        button {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            padding: 15px 30px;
            border-radius: 10px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        button:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }

        button:active {
            transform: translateY(0);
        }

        button:disabled {
            opacity: 0.6;
            cursor: not-allowed;
        }

        .generate-btn {
            background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
        }

        .clear-btn {
            background: linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%);
        }

        .output-section {
            background: #fff;
            border-radius: 15px;
            padding: 30px;
            border: 2px solid #e1e8ff;
            min-height: 200px;
        }

        .array-display {
            margin: 20px 0;
        }

        .pass-container {
            background: #f8f9ff;
            border-radius: 10px;
            padding: 20px;
            margin: 15px 0;
            border-left: 4px solid #4facfe;
            animation: fadeIn 0.5s ease-in;
        }

        .pass-title {
            font-weight: 700;
            color: #333;
            margin-bottom: 15px;
            font-size: 1.1rem;
        }

        .pass-description {
            color: #666;
            margin-bottom: 15px;
            font-style: italic;
        }

        .array-row {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            align-items: center;
        }

        .array-element {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 10px 15px;
            border-radius: 8px;
            font-weight: 600;
            min-width: 50px;
            text-align: center;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            transition: all 0.3s ease;
        }

        .array-element:hover {
            transform: scale(1.05);
        }

        .comparing {
            background: linear-gradient(135deg, #ff9a56 0%, #ff6b95 100%) !important;
            animation: pulse 1s ease-in-out infinite;
        }

        .swapping {
            background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%) !important;
            animation: bounce 0.8s ease-in-out;
        }

        .sorted {
            background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%) !important;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }

        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            25% { transform: translateY(-10px); }
            75% { transform: translateY(-5px); }
        }

        .algorithm-info {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 20px;
            border-radius: 10px;
            margin: 20px 0;
        }

        .complexity-info {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
            margin-top: 15px;
        }

        .complexity-item {
            background: rgba(255, 255, 255, 0.1);
            padding: 10px;
            border-radius: 8px;
        }

        .loading {
            display: inline-block;
            width: 20px;
            height: 20px;
            border: 3px solid #f3f3f3;
            border-top: 3px solid #4facfe;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin-right: 10px;
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        .error {
            color: #e74c3c;
            background: #ffeaa7;
            padding: 15px;
            border-radius: 8px;
            margin: 15px 0;
            border-left: 4px solid #e74c3c;
        }

        .progress-bar {
            width: 100%;
            height: 4px;
            background: #eee;
            border-radius: 2px;
            margin: 20px 0;
            overflow: hidden;
        }

        .progress-fill {
            height: 100%;
            background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
            transition: width 0.3s ease;
        }

        @media (max-width: 768px) {
            .header h1 {
                font-size: 2rem;
            }
            
            .content {
                padding: 20px;
            }
            
            .button-group {
                flex-direction: column;
            }
            
            button {
                width: 100%;
            }

            .array-element {
                min-width: 40px;
                padding: 8px 12px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🎯 Sorting Algorithm Visualizer</h1>
            <p>Watch how different sorting algorithms work step by step</p>
        </div>
        
        <div class="content">
            <div class="input-section">
                <div class="input-group">
                    <label for="numbersInput">Enter numbers (comma-separated):</label>
                    <input type="text" id="numbersInput" placeholder="e.g., 64, 34, 25, 12, 22, 11, 90" value="64, 34, 25, 12, 22, 11, 90">
                </div>
                
                <div class="input-group">
                    <label for="algorithmSelect">Choose sorting algorithm:</label>
                    <select id="algorithmSelect">
                        <option value="bubble">Bubble Sort</option>
                        <option value="selection">Selection Sort</option>
                        <option value="insertion">Insertion Sort</option>
                        <option value="merge">Merge Sort</option>
                        <option value="quick">Quick Sort</option>
                        <option value="shell">Shell Sort</option>
                        <option value="radix">Radix Sort</option>
                    </select>
                </div>
                
                <div class="button-group">
                    <button onclick="startSorting()" id="sortBtn">🚀 Start Sorting</button>
                    <button onclick="generateRandomArray()" class="generate-btn" id="generateBtn">🎲 Generate Random Array</button>
                    <button onclick="clearOutput()" class="clear-btn" id="clearBtn">🧹 Clear Output</button>
                </div>
            </div>
            
            <div class="output-section" id="outputSection">
                <h3>📊 Sorting Visualization</h3>
                <p>Select an algorithm and click "Start Sorting" to see the step-by-step process.</p>
            </div>
        </div>
    </div>

    <script>
        // Sorting Algorithm Implementations
        class SortingVisualizer {
            constructor() {
                this.steps = [];
                this.currentStep = 0;
            }

            // Bubble Sort
            bubbleSort(arr) {
                this.steps = [];
                const n = arr.length;
                let tempArr = [...arr];
                
                this.steps.push({
                    pass: 0,
                    array: [...tempArr],
                    description: "Initial array",
                    comparing: [],
                    swapping: []
                });

                for (let i = 0; i < n - 1; i++) {
                    let swapped = false;
                    for (let j = 0; j < n - i - 1; j++) {
                        this.steps.push({
                            pass: i + 1,
                            array: [...tempArr],
                            description: `Pass ${i + 1}: Comparing ${tempArr[j]} and ${tempArr[j + 1]}`,
                            comparing: [j, j + 1],
                            swapping: []
                        });

                        if (tempArr[j] > tempArr[j + 1]) {
                            [tempArr[j], tempArr[j + 1]] = [tempArr[j + 1], tempArr[j]];
                            swapped = true;
                            this.steps.push({
                                pass: i + 1,
                                array: [...tempArr],
                                description: `Pass ${i + 1}: Swapped ${tempArr[j + 1]} and ${tempArr[j]}`,
                                comparing: [],
                                swapping: [j, j + 1]
                            });
                        }
                    }
                    if (!swapped) break;
                }

                this.steps.push({
                    pass: "Final",
                    array: [...tempArr],
                    description: "Array is now sorted!",
                    comparing: [],
                    swapping: [],
                    sorted: true
                });

                return this.steps;
            }

            // Selection Sort
            selectionSort(arr) {
                this.steps = [];
                const n = arr.length;
                let tempArr = [...arr];
                
                this.steps.push({
                    pass: 0,
                    array: [...tempArr],
                    description: "Initial array",
                    comparing: [],
                    swapping: []
                });

                for (let i = 0; i < n - 1; i++) {
                    let minIdx = i;
                    
                    this.steps.push({
                        pass: i + 1,
                        array: [...tempArr],
                        description: `Pass ${i + 1}: Finding minimum from position ${i}`,
                        comparing: [i],
                        swapping: []
                    });

                    for (let j = i + 1; j < n; j++) {
                        this.steps.push({
                            pass: i + 1,
                            array: [...tempArr],
                            description: `Pass ${i + 1}: Comparing ${tempArr[minIdx]} with ${tempArr[j]}`,
                            comparing: [minIdx, j],
                            swapping: []
                        });

                        if (tempArr[j] < tempArr[minIdx]) {
                            minIdx = j;
                        }
                    }

                    if (minIdx !== i) {
                        [tempArr[i], tempArr[minIdx]] = [tempArr[minIdx], tempArr[i]];
                        this.steps.push({
                            pass: i + 1,
                            array: [...tempArr],
                            description: `Pass ${i + 1}: Swapped ${tempArr[minIdx]} with ${tempArr[i]}`,
                            comparing: [],
                            swapping: [i, minIdx]
                        });
                    }
                }

                this.steps.push({
                    pass: "Final",
                    array: [...tempArr],
                    description: "Array is now sorted!",
                    comparing: [],
                    swapping: [],
                    sorted: true
                });

                return this.steps;
            }

            // Insertion Sort
            insertionSort(arr) {
                this.steps = [];
                let tempArr = [...arr];
                
                this.steps.push({
                    pass: 0,
                    array: [...tempArr],
                    description: "Initial array",
                    comparing: [],
                    swapping: []
                });

                for (let i = 1; i < tempArr.length; i++) {
                    let key = tempArr[i];
                    let j = i - 1;

                    this.steps.push({
                        pass: i,
                        array: [...tempArr],
                        description: `Pass ${i}: Inserting ${key} into sorted portion`,
                        comparing: [i],
                        swapping: []
                    });

                    while (j >= 0 && tempArr[j] > key) {
                        this.steps.push({
                            pass: i,
                            array: [...tempArr],
                            description: `Pass ${i}: Moving ${tempArr[j]} to the right`,
                            comparing: [j, j + 1],
                            swapping: []
                        });

                        tempArr[j + 1] = tempArr[j];
                        j--;

                        this.steps.push({
                            pass: i,
                            array: [...tempArr],
                            description: `Pass ${i}: Shifted elements`,
                            comparing: [],
                            swapping: [j + 2]
                        });
                    }
                    tempArr[j + 1] = key;

                    this.steps.push({
                        pass: i,
                        array: [...tempArr],
                        description: `Pass ${i}: Placed ${key} in correct position`,
                        comparing: [],
                        swapping: [j + 1]
                    });
                }

                this.steps.push({
                    pass: "Final",
                    array: [...tempArr],
                    description: "Array is now sorted!",
                    comparing: [],
                    swapping: [],
                    sorted: true
                });

                return this.steps;
            }

            // Quick Sort
            quickSort(arr) {
                this.steps = [];
                let tempArr = [...arr];
                
                this.steps.push({
                    pass: 0,
                    array: [...tempArr],
                    description: "Initial array",
                    comparing: [],
                    swapping: []
                });

                this.quickSortHelper(tempArr, 0, tempArr.length - 1, 1);

                this.steps.push({
                    pass: "Final",
                    array: [...tempArr],
                    description: "Array is now sorted!",
                    comparing: [],
                    swapping: [],
                    sorted: true
                });

                return this.steps;
            }

            quickSortHelper(arr, low, high, passNum) {
                if (low < high) {
                    let pi = this.partition(arr, low, high, passNum);
                    this.quickSortHelper(arr, low, pi - 1, passNum + 1);
                    this.quickSortHelper(arr, pi + 1, high, passNum + 1);
                }
            }

            partition(arr, low, high, passNum) {
                let pivot = arr[high];
                let i = low - 1;

                this.steps.push({
                    pass: passNum,
                    array: [...arr],
                    description: `Pass ${passNum}: Pivot is ${pivot}`,
                    comparing: [high],
                    swapping: []
                });

                for (let j = low; j < high; j++) {
                    this.steps.push({
                        pass: passNum,
                        array: [...arr],
                        description: `Pass ${passNum}: Comparing ${arr[j]} with pivot ${pivot}`,
                        comparing: [j, high],
                        swapping: []
                    });

                    if (arr[j] < pivot) {
                        i++;
                        if (i !== j) {
                            [arr[i], arr[j]] = [arr[j], arr[i]];
                            
                            this.steps.push({
                                pass: passNum,
                                array: [...arr],
                                description: `Pass ${passNum}: Swapped ${arr[j]} and ${arr[i]}`,
                                comparing: [],
                                swapping: [i, j]
                            });
                        }
                    }
                }
                
                [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
                
                this.steps.push({
                    pass: passNum,
                    array: [...arr],
                    description: `Pass ${passNum}: Placed pivot in correct position`,
                    comparing: [],
                    swapping: [i + 1, high]
                });

                return i + 1;
            }

            // Shell Sort
            shellSort(arr) {
                this.steps = [];
                let tempArr = [...arr];
                const n = tempArr.length;
                
                this.steps.push({
                    pass: 0,
                    array: [...tempArr],
                    description: "Initial array",
                    comparing: [],
                    swapping: []
                });

                let passNum = 1;
                for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
                    this.steps.push({
                        pass: passNum,
                        array: [...tempArr],
                        description: `Pass ${passNum}: Using gap = ${gap}`,
                        comparing: [],
                        swapping: []
                    });

                    for (let i = gap; i < n; i++) {
                        let temp = tempArr[i];
                        let j;
                        
                        for (j = i; j >= gap && tempArr[j - gap] > temp; j -= gap) {
                            this.steps.push({
                                pass: passNum,
                                array: [...tempArr],
                                description: `Pass ${passNum}: Moving ${tempArr[j - gap]} (gap=${gap})`,
                                comparing: [j, j - gap],
                                swapping: []
                            });

                            tempArr[j] = tempArr[j - gap];
                            
                            this.steps.push({
                                pass: passNum,
                                array: [...tempArr],
                                description: `Pass ${passNum}: Shifted element`,
                                comparing: [],
                                swapping: [j, j - gap]
                            });
                        }
                        tempArr[j] = temp;
                    }
                    passNum++;
                }

                this.steps.push({
                    pass: "Final",
                    array: [...tempArr],
                    description: "Array is now sorted!",
                    comparing: [],
                    swapping: [],
                    sorted: true
                });

                return this.steps;
            }

            // Radix Sort
            radixSort(arr) {
                this.steps = [];
                let tempArr = [...arr];
                
                this.steps.push({
                    pass: 0,
                    array: [...tempArr],
                    description: "Initial array",
                    comparing: [],
                    swapping: []
                });

                const max = Math.max(...tempArr);
                let passNum = 1;

                for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
                    this.steps.push({
                        pass: passNum,
                        array: [...tempArr],
                        description: `Pass ${passNum}: Sorting by digit at position ${exp}`,
                        comparing: [],
                        swapping: []
                    });

                    tempArr = this.countingSortForRadix(tempArr, exp, passNum);
                    passNum++;
                }

                this.steps.push({
                    pass: "Final",
                    array: [...tempArr],
                    description: "Array is now sorted!",
                    comparing: [],
                    swapping: [],
                    sorted: true
                });

                return this.steps;
            }

            countingSortForRadix(arr, exp, passNum) {
                const n = arr.length;
                const output = new Array(n);
                const count = new Array(10).fill(0);

                for (let i = 0; i < n; i++) {
                    count[Math.floor(arr[i] / exp) % 10]++;
                }

                for (let i = 1; i < 10; i++) {
                    count[i] += count[i - 1];
                }

                for (let i = n - 1; i >= 0; i--) {
                    output[count[Math.floor(arr[i] / exp) % 10] - 1] = arr[i];
                    count[Math.floor(arr[i] / exp) % 10]--;
                }

                for (let i = 0; i < n; i++) {
                    arr[i] = output[i];
                }

                this.steps.push({
                    pass: passNum,
                    array: [...arr],
                    description: `Pass ${passNum}: After sorting by digit at position ${exp}`,
                    comparing: [],
                    swapping: []
                });

                return arr;
            }

            // Merge Sort
            mergeSort(arr) {
                this.steps = [];
                let tempArr = [...arr];
                
                this.steps.push({
                    pass: 0,
                    array: [...tempArr],
                    description: "Initial array",
                    comparing: [],
                    swapping: []
                });

                this.mergeSortHelper(tempArr, 0, tempArr.length - 1, 1);

                this.steps.push({
                    pass: "Final",
                    array: [...tempArr],
                    description: "Array is now sorted!",
                    comparing: [],
                    swapping: [],
                    sorted: true
                });

                return this.steps;
            }

            mergeSortHelper(arr, left, right, passNum) {
                if (left < right) {
                    const mid = Math.floor((left + right) / 2);
                    
                    this.steps.push({
                        pass: passNum,
                        array: [...arr],
                        description: `Pass ${passNum}: Dividing array from ${left} to ${right}`,
                        comparing: Array.from({length: right - left + 1}, (_, i) => left + i),
                        swapping: []
                    });

                    this.mergeSortHelper(arr, left, mid, passNum + 1);
                    this.mergeSortHelper(arr, mid + 1, right, passNum + 1);
                    this.merge(arr, left, mid, right, passNum);
                }
            }

            merge(arr, left, mid, right, passNum) {
                const leftArr = arr.slice(left, mid + 1);
                const rightArr = arr.slice(mid + 1, right + 1);
                
                let i = 0, j = 0, k = left;

                this.steps.push({
                    pass: passNum,
                    array: [...arr],
                    description: `Pass ${passNum}: Merging subarrays`,
                    comparing: Array.from({length: right - left + 1}, (_, idx) => left + idx),
                    swapping: []
                });

                while (i < leftArr.length && j < rightArr.length) {
                    if (leftArr[i] <= rightArr[j]) {
                        arr[k] = leftArr[i];
                        i++;
                    } else {
                        arr[k] = rightArr[j];
                        j++;
                    }
                    k++;
                }

                while (i < leftArr.length) {
                    arr[k] = leftArr[i];
                    i++;
                    k++;
                }

                while (j < rightArr.length) {
                    arr[k] = rightArr[j];
                    j++;
                    k++;
                }

                this.steps.push({
                    pass: passNum,
                    array: [...arr],
                    description: `Pass ${passNum}: Merged subarrays`,
                    comparing: [],
                    swapping: Array.from({length: right - left + 1}, (_, idx) => left + idx)
                });
            }
        }

        const visualizer = new SortingVisualizer();

        function parseInput() {
            const input = document.getElementById('numbersInput').value.trim();
            if (!input) {
                throw new Error('Please enter some numbers');
            }
            
            const numbers = input.split(',').map(n => {
                const num = parseInt(n.trim());
                if (isNaN(num)) {
                    throw new Error(`"${n.trim()}" is not a valid number`);
                }
                return num;
            });

            if (numbers.length < 2) {
                throw new Error('Please enter at least 2 numbers');
            }

            if (numbers.length > 20) {
                throw new Error('Please enter at most 20 numbers for better visualization');
            }

            return numbers;
        }

        function getAlgorithmInfo(algorithm) {
            const info = {
                bubble: {
                    name: "Bubble Sort",
                    description: "Repeatedly steps through the list, compares adjacent elements and swaps them if they're in wrong order.",
                    timeComplexity: "O(n²)",
                    spaceComplexity: "O(1)",
                    stable: "Yes"
                },
                selection: {
                    name: "Selection Sort",
                    description: "Finds the minimum element and places it at the beginning, then repeats for the rest.",
                    timeComplexity: "O(n²)",
                    spaceComplexity: "O(1)",
                    stable: "No"
                },
                insertion: {
                    name: "Insertion Sort",
                    description: "Builds the final sorted array one item at a time by inserting each element in its proper place.",
                    timeComplexity: "O(n²)",
                    spaceComplexity: "O(1)",
                    stable: "Yes"
                },
                merge: {
                    name: "Merge Sort",
                    description: "Divides array into halves, sorts them separately, then merges the sorted halves.",
                    timeComplexity: "O(n log n)",
                    spaceComplexity: "O(n)",
                    stable: "Yes"
                },
                quick: {
                    name: "Quick Sort",
                    description: "Picks a pivot element and partitions array around it, then recursively sorts subarrays.",
                    timeComplexity: "O(n log n) avg, O(n²) worst",
                    spaceComplexity: "O(log n)",
                    stable: "No"
                },
                shell: {
                    name: "Shell Sort",
                    description: "Generalization of insertion sort that allows exchange of far apart elements.",
                    timeComplexity: "O(n log n) to O(n²)",
                    spaceComplexity: "O(1)",
                    stable: "No"
                },
                radix: {
                    name: "Radix Sort",
                    description: "Sorts integers by processing digits from least to most significant.",
                    timeComplexity: "O(nk) where k is digits",
                    spaceComplexity: "O(n + k)",
                    stable: "Yes"
                }
            };
            return info[algorithm];
        }

        function displayStep(step, stepIndex, totalSteps) {
            const passContainer = document.createElement('div');
            passContainer.className = 'pass-container';

            const passTitle = document.createElement('div');
            passTitle.className = 'pass-title';
            passTitle.textContent = `Step ${stepIndex + 1}/${totalSteps} - ${step.pass !== "Final" ? `Pass ${step.pass}` : "Final Result"}`;

            const passDescription = document.createElement('div');
            passDescription.className = 'pass-description';
            passDescription.textContent = step.description;

            const arrayRow = document.createElement('div');
            arrayRow.className = 'array-row';

            step.array.forEach((num, index) => {
                const element = document.createElement('div');
                element.className = 'array-element';
                element.textContent = num;

                // Apply styling based on element state
                if (step.comparing && step.comparing.includes(index)) {
                    element.classList.add('comparing');
                } else if (step.swapping && step.swapping.includes(index)) {
                    element.classList.add('swapping');
                } else if (step.sorted) {
                    element.classList.add('sorted');
                }

                arrayRow.appendChild(element);
            });

            passContainer.appendChild(passTitle);
            passContainer.appendChild(passDescription);
            passContainer.appendChild(arrayRow);

            return passContainer;
        }

        async function startSorting() {
            try {
                const numbers = parseInput();
                const algorithm = document.getElementById('algorithmSelect').value;
                const outputSection = document.getElementById('outputSection');
                const sortBtn = document.getElementById('sortBtn');
                const generateBtn = document.getElementById('generateBtn');
                const clearBtn = document.getElementById('clearBtn');

                // Disable buttons and show loading
                sortBtn.innerHTML = '<span class="loading"></span>Sorting...';
                sortBtn.disabled = true;
                generateBtn.disabled = true;
                clearBtn.disabled = true;

                // Clear previous output
                outputSection.innerHTML = '';

                // Show algorithm info
                const algorithmInfo = getAlgorithmInfo(algorithm);
                outputSection.innerHTML = `
                    <div class="algorithm-info">
                        <h3>🔍 ${algorithmInfo.name}</h3>
                        <p>${algorithmInfo.description}</p>
                        <div class="complexity-info">
                            <div class="complexity-item">
                                <strong>Time Complexity:</strong><br>${algorithmInfo.timeComplexity}
                            </div>
                            <div class="complexity-item">
                                <strong>Space Complexity:</strong><br>${algorithmInfo.spaceComplexity}
                            </div>
                            <div class="complexity-item">
                                <strong>Stable:</strong><br>${algorithmInfo.stable}
                            </div>
                        </div>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" id="progressFill" style="width: 0%"></div>
                    </div>
                `;

                // Get sorting steps
                let steps;
                switch (algorithm) {
                    case 'bubble':
                        steps = visualizer.bubbleSort(numbers);
                        break;
                    case 'selection':
                        steps = visualizer.selectionSort(numbers);
                        break;
                    case 'insertion':
                        steps = visualizer.insertionSort(numbers);
                        break;
                    case 'merge':
                        steps = visualizer.mergeSort(numbers);
                        break;
                    case 'quick':
                        steps = visualizer.quickSort(numbers);
                        break;
                    case 'shell':
                        steps = visualizer.shellSort(numbers);
                        break;
                    case 'radix':
                        steps = visualizer.radixSort(numbers);
                        break;
                    default:
                        throw new Error('Invalid algorithm selected');
                }

                // Display steps with animation
                const progressFill = document.getElementById('progressFill');
                
                for (let i = 0; i < steps.length; i++) {
                    const stepElement = displayStep(steps[i], i, steps.length);
                    outputSection.appendChild(stepElement);
                    
                    // Update progress bar
                    const progress = ((i + 1) / steps.length) * 100;
                    progressFill.style.width = `${progress}%`;
                    
                    // Scroll to the latest step
                    stepElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    
                    // Add delay between steps for better visualization
                    if (i < steps.length - 1) {
                        await new Promise(resolve => setTimeout(resolve, 800));
                    }
                }

                // Show completion message
                const completionMsg = document.createElement('div');
                completionMsg.innerHTML = `
                    <div class="algorithm-info" style="background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%); margin-top: 20px;">
                        <h3>✅ Sorting Complete!</h3>
                        <p>The array has been successfully sorted using ${algorithmInfo.name}.</p>
                        <p><strong>Total Steps:</strong> ${steps.length}</p>
                    </div>
                `;
                outputSection.appendChild(completionMsg);

            } catch (error) {
                const outputSection = document.getElementById('outputSection');
                outputSection.innerHTML = `
                    <div class="error">
                        <strong>Error:</strong> ${error.message}
                    </div>
                    <h3>📊 Sorting Visualization</h3>
                    <p>Please fix the error and try again.</p>
                `;
            } finally {
                // Re-enable buttons
                const sortBtn = document.getElementById('sortBtn');
                const generateBtn = document.getElementById('generateBtn');
                const clearBtn = document.getElementById('clearBtn');
                
                sortBtn.innerHTML = '🚀 Start Sorting';
                sortBtn.disabled = false;
                generateBtn.disabled = false;
                clearBtn.disabled = false;
            }
        }

        function generateRandomArray() {
            const size = Math.floor(Math.random() * 10) + 5; // 5-14 elements
            const numbers = [];
            
            for (let i = 0; i < size; i++) {
                numbers.push(Math.floor(Math.random() * 100) + 1); // 1-100
            }
            
            document.getElementById('numbersInput').value = numbers.join(', ');
        }

        function clearOutput() {
            const outputSection = document.getElementById('outputSection');
            outputSection.innerHTML = `
                <h3>📊 Sorting Visualization</h3>
                <p>Select an algorithm and click "Start Sorting" to see the step-by-step process.</p>
            `;
        }

        // Add keyboard support
        document.getElementById('numbersInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                startSorting();
            }
        });

        // Initialize with random array on page load
        window.addEventListener('load', function() {
            generateRandomArray();
        });

        // Add input validation
        document.getElementById('numbersInput').addEventListener('input', function(e) {
            const value = e.target.value;
            // Remove any non-numeric characters except commas, spaces, and minus signs
            const cleanValue = value.replace(/[^0-9,\s-]/g, '');
            if (cleanValue !== value) {
                e.target.value = cleanValue;
            }
        });

        // Prevent form submission if wrapped in a form
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
                e.preventDefault();
            }
        });
    </script>
</body>
</html>