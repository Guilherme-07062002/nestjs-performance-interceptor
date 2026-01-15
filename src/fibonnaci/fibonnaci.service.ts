export class FibonnaciService {
    async calculate(n: number): Promise<{ result: number }> {
        if (n <= 1) {
            return Promise.resolve({ result: n });
        }
        return this.calculate(n - 1).then(async (res1) => {
            return this.calculate(n - 2).then(res2 => {
                return { result: res1.result + res2.result };
            });
        });
    }
}