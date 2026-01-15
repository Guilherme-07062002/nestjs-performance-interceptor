import { parentPort } from "worker_threads";

// Function to calculate Fibonacci number
function calculate(n: number): Promise<{ result: number }> {
        if (n <= 1) {
            return Promise.resolve({ result: n });
        }
        return calculate(n - 1).then(async (res1) => {
            return calculate(n - 2).then(res2 => {
                return { result: res1.result + res2.result };
            });
        });
    }

// Event listener for messages from the main thread
parentPort?.on('message', ({ n, id }) => {
  calculate(n).then(result => {
    // Send the result back to the main thread
    parentPort.postMessage({ result, id });
  });
});